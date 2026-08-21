# Decision Log

A marketing landing page + a clickable in-memory demo, built in Astro and styled with Tailwind CSS v4. This implements the "Decision Log" design pixel-matched from a Claude Design canvas artifact (three artboards: desktop landing, interactive demo, mobile landing).

## Pages

- `src/pages/index.astro` — the landing page. Composes the section components below in order: `Nav`, `Hero`, `ProblemBand`, `RecordFields`, `BeforeAfter`, `HowItWorks`, `CTA`, `Footer`.
- `src/pages/demo.astro` — `/demo`, the "Try Demo" page. A self-contained decision log: add a decision (title/why/date), toggle any card between Active/Superseded, see an empty state and an inline validation error. State lives only in a client-side `<script>` (`define:vars` seeds it from the initial dataset) — nothing persists, refreshing resets it, matching the source brief exactly.

## Components (`src/components/landing/`)

Section components (one per landing-page band): `Nav`, `Hero`, `ProblemBand`, `RecordFields`, `BeforeAfter`, `HowItWorks`, `CTA`, `Footer`.

Shared primitives reused across sections:
- `Badge.astro` — the small pill label with a spark icon (`DECISION RECORD`, `THE PROBLEM`, etc). `tone="light" | "dark"`.
- `Button.astro` — pill CTA link. `variant="primary" | "secondary" | "bright"`, `size="nav" | "lg"`, optional `icon`.
- `StatusPill.astro` — the ACTIVE/SUPERSEDED dot-pill used on every decision card.
- `DecisionCard.astro` — a static decision card mockup. `variant="hero"` (compact, used in the hero product visual) vs `variant="feature"` (larger, with a date · hint footer, used in the before/after band).
- `ChatMessage.astro` — one Slack-style message row in the before/after band's "before" mockup.
- `Logo.astro` — the wordmark. `variant="nav" | "footer"` controls sizing.

The `/demo` page's decision cards are rendered by hand-written template functions inside its own `<script>` (not the `DecisionCard` component), since that list is fully dynamic (add/toggle) and owns its own render loop.

## Design tokens (`src/styles/global.css`)

Colors are defined as Tailwind v4 `@theme` tokens, taken verbatim from the source palette and named by lightness rather than evenly spaced:

- `green-50` … `green-900` — the brand green ramp (`#effef6` → `#02311c`). `green-450` (`#4ca267`) is a deliberate out-of-sequence stop used only for the primary button's hairline border over its fill.
- `ink-50` … `ink-950` — the neutral/gray ramp (`#f9fafb` → `#040711`), used for all body text, borders, and the dark bands.
- `font-sans` (Inter) and `font-display` (Space Grotesk) — Space Grotesk is used for buttons, badges, status pills, and small-caps labels only; everything else is Inter. Loaded via Google Fonts in `Layout.astro`.
- `shadow-hero-sm` / `shadow-hero`, `shadow-panel-sm`, `shadow-list` — the specific multi-layer drop shadows used on decision cards and panels, exactly as authored in the source (mobile vs. desktop use different shadow weights).

## Responsive strategy

Mobile-first Tailwind, matching the two source artboards exactly at their native widths (Mobile 390px, Desktop 1440px) and interpolating a tablet tier in between:

- **Base (< 768px, `md`)** — mirrors the Mobile artboard: single column, stacked CTAs, reduced type scale, some content hidden (e.g. the hero's third decision card, one Slack reply, the "How it works" badge — all dropped on mobile in the source too).
- **`md:` (≥ 768px)** — a light tablet pass: wider padding, nav links reappear, but sections stay single-column until `lg`.
- **`lg:` (≥ 1024px)** — mirrors the Desktop artboard: multi-column grids, side-by-side hero/before-after layouts, full type scale.

When an element must be hidden below `lg` and shown at `lg`, it's wrapped as `<div class="hidden lg:contents"><Component /></div>` rather than passing `hidden lg:flex` straight into a component's own `class` prop. Components like `Badge` and `DecisionCard` already carry their own unconditional `flex`/`inline-flex` base class; handing them a conflicting `hidden` override on the same element makes the CSS cascade outcome depend on Tailwind's internal utility ordering instead of the breakpoint. The `hidden lg:contents` wrapper sidesteps this: it's the only display-related class on that element, so `hidden` (unconditional) vs. `lg:contents` (media-scoped) resolve exactly as intended, and `contents` drops the wrapper from the box tree at `lg` so it never disturbs the parent's flex/grid gap.

## Deployment (GitHub Pages)

This is a GitHub Pages **project site** (`waqarakrambhutta.github.io/decision-log`), not a user site, so every internal link needs the `/decision-log` base path baked in.

- `astro.config.mjs` sets `site: "https://waqarakrambhutta.github.io"` and `base: "/decision-log/"` (trailing slash — `import.meta.env.BASE_URL` does not add one for you, and omitting it silently produces malformed paths like `/decision-log/favicon.svg` → `/decision-logfavicon.svg`).
- Root-relative hrefs are base-aware: `Button.astro` rewrites any `href` starting with `/` to `${BASE_URL}${href.slice(1)}` (anchors like `#how-it-works` and full URLs pass through untouched), and `Layout.astro` / `Logo.astro` prefix the favicon links and home link the same way. Any new root-relative link (a new page, a new asset in `public/`) needs the same treatment — don't hardcode a bare `/path`.
- `.github/workflows/deploy.yml` builds and deploys on every push to `main` using the official `withastro/action` + `actions/deploy-pages`, which needs no secrets — it uses the repo's built-in `GITHUB_TOKEN` and GitHub Pages' native Actions deployment (no `gh-pages` branch).
- One-time repo setup (can't be done from a workflow file): **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
