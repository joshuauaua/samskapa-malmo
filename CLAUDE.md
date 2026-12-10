# CLAUDE.md

Website for the network Samskapa Malmö: a short landing page plus **Nätverkskartan**, a directory where members list organisations, initiatives and events. Web app. Prototype stage: React + Vite in `app/`, sample data only, deployed from GitHub to Vercel. Planned: Supabase (database, e-mail login link), Cloudflare (DNS, R2 file storage).

## Read before working

1. **[docs/PRD.md](docs/PRD.md)**: what to build and why. Roles, fields, visibility rules, GDPR, Swedish copy. Product decisions come from here.
2. **[docs/TRD.md](docs/TRD.md)**: how it is built. Stack, data model, access rules, known gaps, deployment.
3. **[docs/design-guidelines.md](docs/design-guidelines.md)**: visual rules (draft).

If a task conflicts with the PRD or TRD, stop and ask. Do not quietly pick one. If the PRD has an open question that the task depends on (PRD §9), ask rather than guess. Items marked **Proposed** in the TRD are not decided.

## Commands

All from `app/`:

```bash
npm install
npm run dev      # dev server
npm run build    # production build to app/dist (must pass before a PR)
npm run preview  # serve the built app
```

Vercel CLI, from the repo root: always use `scripts/vercel` (e.g. `scripts/vercel whoami`), never plain `vercel`. It keeps this project's Vercel login in `.vercel-cli/` (gitignored), separate from other projects' accounts.

## Git workflow

- **Never commit or push to `main`, and never merge a PR.** A GitHub ruleset requires a pull request for `main`; only the repo owner can bypass it, and only they merge.

**Default flow for every change request.** Asking for a change to this project is permission to do all of these steps without asking again:

1. **Sync:** `git checkout main && git pull`. If there are uncommitted changes, stop and ask what to do with them first.
2. **Branch:** `git checkout -b <type>/<short-topic>`, where type is `feat`, `fix`, `docs` or `chore`. If the user is continuing work that already has an open PR, keep working on that branch instead.
3. **Change:** make the change and keep the docs in step (see the last point below).
4. **Check:** `npm run build` in `app/` passes, and the affected pages work for visitor, member and admin in `npm run dev`.
5. **Commit and push the branch:** small, clear commits; `git push -u origin <branch>`.
6. **Open a PR** with `gh pr create` against `main` once the change is complete and checked. Give the user the PR link and the Vercel preview URL.

Further changes on the same topic go on the same branch and update the same PR.

Other rules:

- One topic per PR. Describe what changed, why, and how it was checked. Link the PRD or TRD section it implements.
- Two environments, each with its own URL: **Production** (built from `main`) and **Preview** (built from every other branch and PR). The preview build must pass and be checked on its URL before asking for merge. See TRD §9.
- When a change alters product behaviour, update the PRD in the same PR. When it alters the stack, data model or deployment, update the TRD.

## Conventions

- **Language:** code, comments, docs, commits and PRs in English. All UI text in Swedish. Use the PRD appendix copy verbatim; change copy there first.
- Plain JavaScript (JSX), function components and hooks. No TypeScript unless decided in the TRD.
- Domain rules live in `app/src/lib/` (see `posts.js`), not in components. Named constants for PRD numbers (`HIDE_DAYS`, `MAX_CONNECTIONS_SHOWN`).
- Styles go in `app/src/styles.css` using the CSS variables. No raw colour values in components.
- Small, focused dependencies only, with a reason given in the PR.
- Accessibility: labels on all form fields, keyboard usable, visible focus.

## Hard rules

- **No real personal data** in code, sample data, tests, commits, issues or PRs. The repo is public. Use made-up names like "Exempel Exempelsson".
- **No secrets in git.** Keys go in `.env` (ignored) and Vercel environment variables.
- Contact details, the member list and connections are **members only**. Never expose them to visitors, and in the real build enforce it on the server (TRD §5), not only in the UI.
- The admin approves, sends back or removes posts, but **never edits a member's text**.
- Do not rename "Nätverkskartan" or other product terms without a PRD change.
