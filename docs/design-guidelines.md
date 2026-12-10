# Design guidelines

**Status: draft placeholder.** The visual design is not defined yet. Until it is, the clickable sketch (`sketch/Main.dc.html`, live at https://claude.ai/artifact/KshTK2Gi3hSKqaBjBAepdv) and the current styles in `app/src/styles.css` are the reference.

## What exists today

Taken from `app/src/styles.css`. Use the variables, never raw hex values in components.

| Token | Value | Use |
| --- | --- | --- |
| `--green` / `--green-dark` / `--green-soft` | `#0f6b5c` / `#0a4a40` / `#e6f2ee` | Primary colour, buttons, links |
| `--orange` / `--orange-soft` | `#8a4512` / `#fbebdd` | Secondary accent |
| `--ink` / `--text` / `--muted` | `#1c1c1a` / `#3d3c38` / `#5b5a55` | Headings / body text / secondary text |
| `--bg` / `--bg-soft` / `--white` | `#f7f6f2` / `#f1f0ea` / `#ffffff` | Backgrounds |
| `--line` / `--input-line` | `#e4e2da` / `#c9c6bc` | Borders |
| `--red` | `#b3261e` | Errors and destructive actions |
| `--font` | Inter | Body |
| `--font-display` | Space Grotesk | Headings |

## Principles that already apply

- Swedish UI text, short and plain.
- Accessible: sufficient colour contrast, visible focus, labels on every form field, works with keyboard only.
- Works on mobile.
- "Nätverkskartan" is a symbol for overview, not a geographic map.

## To define later

- Logo and brand use (the network's own, and the initiators').
- Type scale, spacing scale, breakpoints.
- Components: buttons, form fields, cards, badges, filters.
- Imagery and illustration.
- Language switcher (English, possibly Arabic, including right-to-left layout).
