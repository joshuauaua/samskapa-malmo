# TRD: Samskapa Malmö website and Nätverkskartan

Technical requirements: how the product in [PRD.md](PRD.md) is built. The PRD says *what* and *why*. This file says *how*, and records what is decided and what is only proposed.

- **Status:** prototype. Last updated: 10 December 2026.
- Items marked **Proposed** are not decided. Do not build on them without checking with the project owner.

## 1. Current state

| Area | State |
| --- | --- |
| Front end | React 19 + Vite 8 single-page app in `app/`, ported from the clickable sketch |
| Data | Sample data only (`app/src/data/sampleData.js`). Changes are lost on reload. |
| Login | None yet. A prototype bar switches between visitor, member and admin. |
| Routing | A `view` state in `App.jsx`, no real URLs |
| Hosting | Vercel, deployed from GitHub `main`. `vercel.json` at the repo root builds `app/` and serves `app/dist`. Production: https://samskapa-malmo.vercel.app/ |
| Tests, lint, CI | None yet |

## 2. Stack

The product is a **web app** (single-page app in the browser). No native mobile apps.

| Concern | Choice | Status |
| --- | --- | --- |
| Front end | React 19 + Vite, plain JSX (no TypeScript), plain CSS with variables in `app/src/styles.css` | Decided |
| Source control and CI/CD | GitHub. Vercel's GitHub integration deploys `main` to production and every PR to a preview. | Decided (in use) |
| Hosting | Vercel | Decided (in use) |
| Database | Supabase (Postgres, Row Level Security) | Decided |
| Login and auth | Supabase Auth, passwordless e-mail: the user enters their e-mail and gets a unique login link (magic link). No passwords. | Decided |
| DNS | Cloudflare. The domain is managed in Cloudflare and points at Vercel. | Decided (domain not chosen, PRD §9) |
| Blob storage | Cloudflare R2, for files such as images and exports | Decided (what is stored is not defined yet) |
| Server-side code | Needed for anything using secret keys (e.g. signed R2 upload URLs, admin Excel export, notification e-mails). Vercel Functions or Supabase Edge Functions. | Not chosen |
| Transactional e-mail | Login links and notifications need a custom SMTP provider in Supabase; the built-in sender is rate-limited and only for development. | Provider not chosen |
| Data location | Within the EU (Supabase project region and R2 location) | Proposed; depends on who is data controller (PRD §9) |
| Routing | React Router or similar, with real URLs | Proposed |
| Excel export | `.xlsx` generation for admins | Not chosen |
| Node | 20 or later | Decided |

### Architecture

```
Browser (React + Vite SPA, served by Vercel)
  ├── Supabase   Postgres + Auth (magic link) + RLS     ← anon key only
  ├── Cloudflare R2  files, via short-lived signed URLs  ← never R2 keys
  └── server-side functions (Vercel or Supabase)          ← hold secret keys
Cloudflare DNS → Vercel (site)
GitHub → Vercel (production from main, previews from PRs)
```

### Login flow

1. The user enters their e-mail on Gå med or the login page.
2. The app calls Supabase Auth (`signInWithOtp` with an e-mail redirect URL). Supabase e-mails a unique, single-use, time-limited login link.
3. The link returns the user to the app with a session. New users then complete their account (fields, terms and separate consent, PRD §5.1); until that is done they are not members.
4. The allowed redirect URLs in Supabase must include production, the custom domain and Vercel preview URLs.

Keep the stack small. Add a dependency only when it removes real work, and say why in the PR.

## 3. Code layout

```
app/
  index.html
  vite.config.js
  src/
    main.jsx            entry
    App.jsx             top-level state: mode (public|member|admin), view, posts, form
    components/         Header, Footer, Filters, PostCard, PostDetail, PostForm, TypeBadge, PrototypeBar
    views/              StartPage, NetworkMap, Join, Members, MyPages, Admin, Privacy
    lib/posts.js        domain rules: visibility, event hiding, connections, filter and sort
    data/sampleData.js  sample posts, members, connections, option lists, constants
    styles.css          all styles; colours and fonts as CSS variables at the top
vercel.json             Vercel build config (root)
```

Rules:

- Domain rules (who sees what, what is visible, limits) live in `src/lib/`, not in components. Components ask `lib` and render.
- Constants that come from the PRD live in one place and are named: `HIDE_DAYS = 14`, `MAX_CONNECTIONS_SHOWN = 8`. Do not hard-code these numbers elsewhere.
- `PrototypeBar` and the `mode` switch are prototype-only. They are removed when real login exists.

## 4. Data model

Postgres in Supabase. The schema below is **proposed**. Three parts, as in the brief: people, posts, connections. Option lists are tables so the admin can change them without a deploy.

```
members
  id                uuid, = auth.users.id
  name              text, required
  email             text, required, unique
  phone             text
  context           text            -- organisation or context
  about             text            -- about me / what I want to collaborate on
  role              'member' | 'admin'
  terms_accepted_at timestamptz, required
  consent_at        timestamptz, required   -- separate from terms
  confirmed_at      timestamptz             -- last yearly "are your details correct?"
  mailings_opt_out  boolean, default false
  created_at        timestamptz

posts
  id                uuid
  owner_id          uuid -> members.id
  type              'organisation' | 'initiative' | 'event'
  name              text, required
  description       text, required
  org_type          text  -> option list    -- organisations only
  parent_org_id     uuid  -> posts.id       -- initiatives and events, optional
  address           text
  links             text[]                  -- website and social media
  starts_at, ends_at timestamptz            -- events only
  status            'pending' | 'approved' | 'returned' | 'removed'
  admin_comment     text                    -- when returned
  created_at, updated_at timestamptz

post_audiences    (post_id, audience_id)    -- many
post_districts    (post_id, district_id)    -- many; the prototype has only one per post
audiences, org_types, districts             -- option lists, admin-editable

connections
  id                uuid
  from_post_id      uuid -> posts.id
  to_post_id        uuid -> posts.id
  status            'requested' | 'accepted' | 'declined'
  created_at, answered_at
```

Person-to-person connections are a later phase (PRD §5.4) and are left out of the first schema.

## 5. Access rules

These follow PRD §5.7 and must be enforced **on the server** (Row Level Security), not only by hiding things in the UI. The prototype only hides them in the UI.

| Data | Anonymous | Member | Admin |
| --- | --- | --- | --- |
| Approved, visible posts (public fields) | Read | Read | Read |
| Post contact person (owner's name, e-mail, phone) | No | Read | Read |
| Pending, returned, removed posts | No | Own only | Read, change status |
| `members` rows | No | Read name, e-mail, phone, context, about | Read all |
| Terms and consent timestamps | No | Own only | Read |
| Accepted connections | No | Read | Read |
| Insert, update, delete posts | No | Own only; any change sets status back to `pending` | Status and removal only, never the text |
| Option lists | Read | Read | Write |

Expose public post data through a view or RPC that returns only public columns, so contact details can never leak through a `select *`.

## 6. Business rules

Already implemented in `app/src/lib/posts.js`:

- A post is visible on Nätverkskartan when `status` is approved and it is not an event that ended more than `HIDE_DAYS` (14) days ago.
- Connections shown per post: at most `MAX_CONNECTIONS_SHOWN` (8), only visible posts, only accepted connections.
- Filters combine with AND across categories; audiences match if any selected audience matches.
- Sort: A–Ö with Swedish collation (`localeCompare(..., 'sv')`), newest, or event date soonest first.

To build:

- Edits by the owner send the post back to `pending`.
- Admin is notified of new or changed posts (e-mail; mechanism not chosen).
- Connection requests: the other post's owner accepts or declines.
- Yearly confirmation e-mail; hide posts after no reply plus reminder; delete the account later. Periods not decided.
- Account deletion removes personal data. What happens to that member's posts is an open question (PRD §9).
- Excel export for admins.

## 7. Known gaps between the prototype and the PRD

| Gap | Where |
| --- | --- |
| Posts have one district; the PRD allows several | `sampleData.js`, `posts.js` `filterAndSort` |
| The post form only keeps type and name | `components/PostForm.jsx` |
| "Today" is fixed to 2026-12-03 for a stable demo | `sampleData.js` `TODAY` |
| No real URLs; refreshing always opens the start page | `App.jsx` |
| Access rules enforced only in the UI | everywhere |

## 8. Privacy and security requirements

- No real personal data in the repository, in sample data, in test fixtures, or in issues and PRs. The repository is public.
- Secrets (Supabase service-role key, Cloudflare R2 keys, SMTP credentials) go in Vercel environment variables and local `.env` files, never in git. `.env*` is already ignored in `app/.gitignore`.
- Only the Supabase anon key may reach the browser. The service-role key and R2 keys are server-side only.
- Files in R2 are private by default. The browser uploads and downloads through short-lived signed URLs issued by server-side code after checking the user's role. Admin exports contain personal data and must never be public.
- Store data within the EU (proposed; Supabase region and R2 location to be chosen with the data controller).
- Record `terms_accepted_at` and `consent_at` separately.

## 9. Deployment

Two environments, both built by Vercel from GitHub and both with their own URL:

| Environment | Built from | URL |
| --- | --- | --- |
| Production | Every push or merge to `main` | https://samskapa-malmo.vercel.app/ (later the custom domain) |
| Preview | Every push to any other branch, including every pull request | A unique URL per deployment, plus a stable branch URL that always shows the latest commit on that branch. Vercel posts the link on the PR. |

- Preview URLs are **public**: Vercel Authentication is turned off, so anyone with the link can open a preview without a Vercel account. Treat every preview as published, and never put real personal data in it.
- Both environments must build. A PR is not ready to merge if its preview build fails.
- Check the change on the preview URL before merging. Merging is what updates production.
- Environment variables are set per environment in Vercel. Preview must never use production secrets or production data: when Supabase is added, previews point at a separate Supabase project (or a branch) with test data only.
- Supabase Auth must allow login redirects to the production URL, the custom domain and Vercel preview URLs, or e-mail login breaks on previews.
- Vercel project settings: Root Directory `./`, framework Vite. The real build settings are in `vercel.json`, so do not set the Root Directory to `app`.
- DNS is in Cloudflare. When the domain is chosen, add it in Vercel and create the records Vercel asks for in Cloudflare (DNS only, not proxied, so Vercel can issue the certificate).
- When client-side routes are added, add a rewrite to `index.html` in `vercel.json`, otherwise opening a deep link gives a 404.

## 10. Quality bar

Before opening a PR:

- `npm run build` in `app/` passes.
- The change is checked in the browser (`npm run dev`) for the roles it affects: visitor, member, admin.
- UI text is Swedish and matches the PRD appendix where the PRD has the text.
- No new personal data in the diff.

Planned: a linter and a few unit tests for `src/lib/`, and a GitHub Actions check that runs the build on every PR.
