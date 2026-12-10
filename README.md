# Samskapa Malmö – website and Nätverkskartan

Website for the Samskapa Malmö network: a short landing page about the network, plus **Nätverkskartan**, where members list their own organisations, initiatives and events, which visitors can browse and filter.

The project is at the prototype stage. There is a React prototype in `app/` with sample data. Nothing is stored for real yet.

## What is here

| Path | What it is |
| --- | --- |
| `CLAUDE.md` | Instructions for Claude Code and contributors: read order, commands, git workflow, hard rules. |
| `docs/PRD.md` | Product requirements: roles, features, fields, what is public vs members-only, GDPR, Swedish copy, open questions. |
| `docs/TRD.md` | Technical requirements: stack, code layout, proposed data model, access rules, deployment. |
| `docs/design-guidelines.md` | Design guidelines (draft placeholder). |
| `sketch/Main.dc.html` | Source of the clickable sketch (a Claude Design canvas, so it opens in that viewer rather than as a plain web page). |
| `sketch/canvas.json` | Canvas settings for the sketch. |
| `app/` | React prototype (Vite) built from the sketch. See `app/README.md` for how to run it. |

## Contributing

`main` is protected: work on a branch and open a pull request. Each PR gets a Vercel preview. See `CLAUDE.md`.

## Live versions

The Swedish source documents the PRD is based on:

- Brief: https://claude.ai/artifact/3niKqq71MxZrXkZpUJffxK
- Clickable sketch: https://claude.ai/artifact/KshTK2Gi3hSKqaBjBAepdv
- Working document: https://claude.ai/artifact/YBfwX6gDDvZf16AZDnj2ze

## Stack

Web app: React + Vite, deployed from GitHub to Vercel (https://samskapa-malmo.vercel.app/). Supabase for database and e-mail login (a unique login link, no passwords). Cloudflare for DNS and file storage (R2). Details in `docs/TRD.md`.
