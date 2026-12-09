# Samskapa Malmö – website and Nätverkskartan

Website for the Samskapa Malmö network: a short landing page about the network, plus **Nätverkskartan**, where members list their own organisations, initiatives and events, which visitors can browse and filter.

The project is at the prototype stage. There is a React prototype in `app/` with sample data. Nothing is stored for real yet.

## What is here

| Path | What it is |
| --- | --- |
| `docs/brief.md` | The brief (Swedish). Main version: functions, what is public vs members-only, data fields, GDPR, the landing page texts, tech and timeline. |
| `docs/arbetsdokument.md` | Working document (Swedish): open questions, ideas, and the "Genomför" list of changes to apply. |
| `docs/startpunkt.md` | Status and decisions as of 3 December 2026 (Swedish, with an English note). |
| `sketch/Main.dc.html` | Source of the clickable sketch (a Claude Design canvas, so it opens in that viewer rather than as a plain web page). |
| `sketch/canvas.json` | Canvas settings for the sketch. |
| `app/` | React prototype (Vite) built from the sketch. See `app/README.md` for how to run it. |

## Live versions

The files above are snapshots from 6 December 2026. The live versions are:

- Brief: https://claude.ai/artifact/3niKqq71MxZrXkZpUJffxK
- Clickable sketch: https://claude.ai/artifact/KshTK2Gi3hSKqaBjBAepdv
- Working document: https://claude.ai/artifact/YBfwX6gDDvZf16AZDnj2ze

## Planned stack (from the brief)

Supabase for database and login, Vercel or Netlify for hosting. The database has three parts: people (members), posts (organisations, initiatives, events) and connections between them.
