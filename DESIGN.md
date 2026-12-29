# Design System — Shankharaj Datta (`1SHAMAY1`)

Aesthetic direction: **Engineering Monograph / Technical Datasheet** — restrained, fast, print-inspired static HTML/CSS focused on real artifacts, architecture, and measured benchmarks. Follows the visitor's **device theme** (`prefers-color-scheme: light | dark`) by default with an optional `Auto / Light / Dark` override.

## Color Tokens — Light (Engineering Paper)
- `--bg`: `#f4f2ec` (warm engineering paper)
- `--bg-alt`: `#ece9e0` (subtle surface for code/media frames and table header)
- `--ink`: `#141413` (primary charcoal ink)
- `--ink-muted`: `#52504a` (secondary prose and metadata, WCAG AA+)
- `--ink-faint`: `#5f5c55` (index numerals, uppercase labels, ~5.9:1 on `--bg`)
- `--rule`: `#d4d0c4` (1px hairline dividers)
- `--rule-strong`: `#141413` (section-top accent rules)
- `--accent`: `#b8451e` (single burnt-orange technical accent)
- `--accent-hover`: `#8f3314`
- `--highlight-bg`: `rgba(184, 69, 30, 0.055)` (Velox benchmark row tint)

## Color Tokens — Dark (Matte Charcoal)
- `--bg`: `#141412` (warm matte charcoal — not AI slate `#0a0e1a`)
- `--bg-alt`: `#1e1d1a` (subtle surface for code/media frames and table header)
- `--ink`: `#eceae4` (warm off-white ink)
- `--ink-muted`: `#b5b1a7` (secondary prose and metadata, ~8.4:1 on `--bg`)
- `--ink-faint`: `#989388` (index numerals, uppercase labels, ~5.9:1 on `--bg`)
- `--rule`: `#32302b` (1px hairline dividers)
- `--rule-strong`: `#eceae4` (section-top accent rules)
- `--accent`: `#e07145` (muted copper/burnt-orange accent, ~5.8:1 on `--bg`)
- `--accent-hover`: `#f08b62`
- `--highlight-bg`: `rgba(224, 113, 69, 0.10)` (Velox benchmark row tint)

## Typography
- Headings & body: `IBM Plex Sans` (weights 400, 500, 600, 700), tight tracking (`-0.028em`) on display headings.
- Metadata, indices, stack tags, code, and benchmark tables: `IBM Plex Mono` (weights 400, 500, 600) with `font-variant-numeric: tabular-nums`.
- **Banned fonts:** Inter, Roboto, Arial, Poppins, Space Grotesk, Geist.

## Layout & Spacing
- Single-column editorial spine: `max-width: 980px`, left-aligned throughout.
- Section separation via `1px solid var(--rule-strong)` top hairline + generous vertical rhythm (`3.75rem`).
- Sharp geometry: `border-radius: 2px` on framed media and controls.
- Two-column desktop layout for flagship project entries (prose/specs left, media/data right); stacks cleanly on mobile.

## Explicit Never-Do List (Anti-AI Rules)
- No dark slate / purple / indigo / cyan neon gradients.
- No glowing status pills, backdrop blurs, or drop shadows.
- No uniform rounded card grids with floating icons.
- No emojis in section headings or project titles.
- No typing animations, parallax scrolling, or scroll-triggered `opacity: 0` hide effects.
- No marketing fluff ("seamless", "cutting-edge", "passionate", "unlock").
- No fabricated metrics — every benchmark number, test count, file name, and API symbol is verified against the linked repo.
