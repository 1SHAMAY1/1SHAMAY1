# Design System — Shankharaj Datta (`1SHAMAY1`)

Aesthetic direction: **Engineering Monograph / Technical Datasheet** — restrained, fast, print-inspired static HTML/CSS focused on real artifacts, architecture, and measured benchmarks.

## Color Tokens
- `--bg`: `#f4f2ec` (warm engineering paper)
- `--bg-alt`: `#ece9e0` (subtle surface for code/media frames and table header)
- `--ink`: `#141413` (primary charcoal ink)
- `--ink-muted`: `#52504a` (secondary prose and metadata, WCAG AA contrast on `--bg`)
- `--ink-faint`: `#6f6c64` (index numerals, labels)
- `--rule`: `#d4d0c4` (1px hairline dividers)
- `--rule-strong`: `#141413` (section-top accent rules)
- `--accent`: `#b8451e` (single burnt-orange technical accent)
- `--accent-hover`: `#8f3314`

## Typography
- Headings & body: `IBM Plex Sans` (weights 400, 500, 600, 700), tight tracking (`-0.025em`) on display headings.
- Metadata, indices, stack tags, code, and benchmark tables: `IBM Plex Mono` (weights 400, 500, 600) with `font-variant-numeric: tabular-nums`.
- **Banned fonts:** Inter, Roboto, Arial, Poppins, Space Grotesk, Geist.

## Layout & Spacing
- Single-column editorial spine: `max-width: 980px`, left-aligned throughout.
- Section separation via `1px solid var(--rule-strong)` top hairline + generous vertical rhythm (`4.5rem`).
- Sharp geometry: `border-radius: 2px` on framed media and buttons.
- Two-column desktop layout for flagship project entries (prose/specs left, media/data right); stacks cleanly on mobile.

## Explicit Never-Do List (Anti-AI Rules)
- No dark slate / purple / indigo / cyan neon gradients.
- No glowing status pills, backdrop blurs, or drop shadows.
- No uniform rounded card grids with floating icons.
- No emojis in section headings or project titles.
- No typing animations, parallax scrolling, or scroll-triggered `opacity: 0` hide effects.
- No marketing fluff ("seamless", "cutting-edge", "passionate", "unlock").
- No fabricated metrics — all benchmark numbers and test counts come directly from linked repos.
