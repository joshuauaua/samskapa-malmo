# Samskapa Malmö – React prototype

A React version of the clickable sketch (`../sketch/Main.dc.html`). It does the same things as the sketch, but as a normal web app that can grow into the real site.

Nothing is saved yet. All data is sample data in `src/data/sampleData.js`, and changes disappear when the page is reloaded. The UI text is in Swedish.

## Run it

```bash
cd app
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
```

Requires Node 20 or later.

## Structure

| Path | What it is |
| --- | --- |
| `src/App.jsx` | Top level: who is looking (visitor, member, admin), which page is shown, and the list of posts. |
| `src/components/PrototypeBar.jsx` | Prototype-only bars: link to the brief and the switch between visitor, member and admin. Remove when the real login exists. |
| `src/components/` | Header, footer, filters, post card, post detail, post form, type badge. |
| `src/views/StartPage.jsx` | "Om Samskapa Malmö". Texts come from "Webbtexter till startsidan" in the brief. |
| `src/views/NetworkMap.jsx` | Nätverkskartan: list of organisations, initiatives and events with filters and sorting. |
| `src/views/Join.jsx` | Sign-up: e-mail, personal link (no password), account and terms, first post. |
| `src/views/Members.jsx` | Member list (members only). |
| `src/views/MyPages.jsx` | Own details and own posts: add, edit, delete. |
| `src/views/Admin.jsx` | Approve posts, send back with a comment, or remove. |
| `src/views/Privacy.jsx` | Privacy text (GDPR) and member terms. Both are proposals. |
| `src/lib/posts.js` | Rules for posts: which are visible, event dates, collaborations, filtering and sorting. |
| `src/data/sampleData.js` | Sample posts, members, connections, lists for filters, member terms. |
| `src/styles.css` | All styles. Colours are CSS variables at the top. |

## Rules from the brief that the code follows

- Contact person, collaborations and the member list are only shown to logged-in members.
- A post is only shown after an admin has approved it. The admin does not edit texts.
- Events are hidden two weeks after they took place (`HIDE_DAYS` in `sampleData.js`).
- At most 8 collaborations are shown per post (`MAX_CONNECTIONS_SHOWN`), and only where both sides have said yes.
- Members only see and change their own posts.

## Next steps (not done)

- Database and login (the brief suggests Supabase, with passwordless e-mail login). Replace `sampleData.js` and the state in `App.jsx` with real data.
- Real form fields: the post form only keeps type and name today; the other fields show what the real form should ask for.
- Routing with real URLs (for example React Router) instead of the `view` state.
- Hosting (Vercel or Netlify).

The brief is the main description of what to build: https://claude.ai/artifact/3niKqq71MxZrXkZpUJffxK

## End-to-end tests

Playwright tests in `e2e/` click through the prototype as visitor, member and admin and check the rules above: what visitors may not see, which posts are on Nätverkskartan, the sign-up flow, and approval. They run on desktop and mobile Chrome.

```bash
npx playwright install chromium   # once
npm run test:e2e                  # builds the app and tests it with vite preview
E2E_BASE_URL=https://<preview-url> npm run test:e2e   # test a deployed URL instead
```

CI (`.github/workflows/e2e.yml`) runs them on every pull request and push to `main`, and again against each Vercel Preview and Production deployment when Vercel reports it as ready. The tests rely on the sample data and the fixed `TODAY` in `sampleData.js`; update them when those change.
