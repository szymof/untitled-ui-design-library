---
name: figma-to-untilted-html
description: >-
  Use this skill when adapting, auditing, refactoring, or integrating raw HTML
  exported from Figma ("Figma to Code: HTML + Tailwind v4") into the
  UNTILTED_HTML repository, or when registering new components/foundations in
  the Vite + Tailwind v4 preview and INDEX.md.
---

# Figma to UNTILTED_HTML

Adapt raw Figma-to-Code HTML + Tailwind v4 exports to the `UNTILTED_HTML` design system, `src/styles/theme.css` tokens, semantic HTML standards, and the Vite preview app.

## Repository Conventions
- **Original exports**: `base-components/*.html` and `foundations/*.html` (with companion `*.notes.html` documentation). Do not overwrite originals unless the user explicitly asks to refactor them in place.
- **Design tokens**: `src/styles/theme.css` (`@theme` block for Tailwind v4).
- **Tailwind entry**: `src/styles/main.css` (uses `@source` to scan HTML fragments).
- **Preview router**: `src/main.js` (`ROUTES` array + `import.meta.glob`).
- **AI index**: `INDEX.md` (concise, token-efficient catalog).

## Workflow

### 1. Audit Raw HTML Without Flooding Context
Figma exports can be 100–500 KB. Run the helper audit script before reading large files in full:

```bash
python3 .agents/skills/figma-to-untilted-html/scripts/audit_figma_html.py <path-to-file.html>
```

Check the output for:
- **Broken Tailwind classes**: incomplete `size-` (missing value).
- **Shadow conflicts**: multiple `shadow-[...]` classes on the same element (in CSS they overwrite `--tw-shadow` instead of stacking).
- **Rigid Figma positioning**: excessive `absolute` + `left-[...px]`/`top-[...px]` and fixed canvas widths like `w-[2400px]`.
- **No-op / hardcoded classes**: `font-['Inter']`, `justify-start` without `flex`/`grid`, arbitrary hexes or `px` values that have tokens.
- **Semantics & a11y**: `<div>`-only markup (0 `<button>`, `<a>`, `<h1>`–`<h6>`), missing `alt` on `<img>`, missing `aria-label` on icon-only buttons, and `<div>`-approximated icons/logos instead of `<svg>`.

### 2. Map to `src/styles/theme.css` Tokens
Replace raw Figma values with project tokens defined in `src/styles/theme.css`:
- **Font**: Remove repeated `font-['Inter']` (inherited from `body` via `--font-sans` or use `font-sans`).
- **Colors**: Use `brand-50`..`brand-950` instead of `#F9F5FF`..`#2C1C5F`, and standard Tailwind v4 color scales.
- **Typography**: Use `text-display-2xl`..`text-display-xs` (for headings) and `text-xl`..`text-xs` (for UI/body).
- **Radius**: Replace `rounded-[10px]`, `rounded-[20px]`, `rounded-[999px]` with `rounded-lg`, `rounded-3xl`, `rounded-full` (aligned with `--radius-*`).
- **Shadows**: Replace stacked `shadow-[...]` classes with `shadow-xs`..`shadow-3xl`.
- **New tokens**: If the export introduces new brand colors, shadows, or scales, add them to `@theme` in `src/styles/theme.css` first.

### 3. Refactor HTML & Layout
When producing clean, usable HTML from a raw export:
1. **Responsive containers (`>= 1280px`, no horizontal overflow)**: Ensure layouts are responsive for desktop viewports `>= 1280px` (mobile adaptation is not required) with no horizontal overflow outside the screen and no horizontal scrollbar. Replace fixed canvas widths (`w-[2400px]`, `w-[466px]`) with `w-full max-w-(--container-desktop)` (`80rem` / `1280px`) or `max-w-(--container-paragraph)` (`45rem` / `720px`).
2. **Flow layout over absolute**: Convert `absolute` + `left-[...px]`/`top-[...px]` positioning into `flex`, `inline-flex`, or `grid` with `gap-*`.
3. **Clean classes**: Strip broken `size-` classes and `justify-start` on non-flex/non-grid elements.
4. **Semantic HTML & a11y**:
   - Use `<button type="button">` for actions and `<a href="...">` for navigation.
   - Use `<h1>`–`<h6>` for headings, `<p>` for prose, `<section>`/`<nav>`/`<header>` for structure.
   - Add `alt="..."` (or `alt=""` if decorative) to every `<img>`.
   - Add `aria-label="..."` to icon-only buttons.
   - Replace `<div>` + `outline` icon/logo approximations with real `<svg>` elements (`aria-hidden="true"` when decorative) or use the repository icon helper: `<span data-icon="<category>/<name>" class="size-5 inline-flex items-center justify-center text-neutral-900" aria-hidden="true"></span>`, which `src/icons.js` (`hydrateIcons`) hydrates from `foundations/icons/<category>/<name>.svg`.
   - **Charts, gauges & data visualizations**: Figma-to-Code exports line charts, concentric activity gauges, and pie/donut charts as `<div>` boxes or stacked `rounded-full` `outline` circles (`0` `<svg>` elements). Always replace them with real `<svg>` elements:
     - **Line charts**: smooth `<path>` curves with color-matched `<linearGradient>` area fills beneath each series (use unique gradient `id`s per `<svg>` so `Duplicate IDs` stays `0`).
     - **Activity gauges & pie/donut charts**: `<circle pathLength="100" transform="rotate(-90 cx cy)">` with `stroke-dasharray` / `stroke-dashoffset`.
   - **Component size modifiers**: Always pair base classes in `src/styles/components.css` with their required size modifier (e.g. `.btn-group .btn-group-md` or `.btn-group-sm`, never bare `.btn-group` alone, which leaves `.btn-group-item` without padding).
   - **Tailwind v4 / `theme.css` layout gotchas**:
     - **Never use `max-w-md` (or `max-w-sm`/`max-w-lg`)**: `src/styles/theme.css` defines `--spacing-md: 0.5rem` (`8px`) etc., which causes `max-w-md` in Tailwind v4 to collapse containers to `8px`. Always use numeric utilities (`max-w-96`, `max-w-112`), explicit bracket widths (`max-w-[448px]`), or `--container-*` tokens (`max-w-(--container-paragraph)`).
     - **Never combine `hidden` with `flex` or `grid` on the same element**: In Tailwind v4, `display: flex`/`grid` overrides `hidden` (`display: none`), leaving toggled panels/banners visible on load. Put `hidden` on an outer wrapper and `flex`/`grid` on an inner child.
     - **`.input-field` in horizontal flex rows**: `.input-field` in `src/styles/components.css` sets `width: 100%`. When placing it beside a button (e.g. email subscribe form), add `flex-1 min-w-0 w-auto` to `.input-field` so it shares space cleanly without squeezing or overlapping siblings.
   - **Section/Page Breadcrumb Rule**: Always connect category and page/section names in top description headers (e.g., `Foundations` → `Spacing, radius & grids`, `Foundations` → `Colors`, `Base components` → `Buttons`) using `<span data-icon="arrows/arrow-right" class="size-5 inline-flex items-center justify-center text-neutral-900" aria-hidden="true"></span>` (never leave Figma `<div>` outline boxes).
   - **Simplified Page Header (matching `icons.html`)**: Strip Figma `Resources` blocks (Figma/YouTube tutorial links) and excessive `gap-32` spacing. Keep only: breadcrumb + `www.untitledui.com` external link, page heading + verbatim original description (never alter description text), and pill `<nav>` links (`<a href="#section-...">`) to page sub-sections when multiple sections exist.
   - **Ignore Figma Promotional Footer**: Strip and ignore all Figma export footer blocks containing `"The ultimate Figma UI kit and React component library"` / `"© 2026 Untitled UI"` — do not carry them over into the preview or refactored components.
   - **Match Exported Images & Reference Screenshots**: Always check for **all** companion reference screenshots (`<page>*.png`/`.jpg`) and image archives (`<page>*.zip`) in the page's folder—including sub-section archives such as `<page>.Grid_layouts.zip` or `<page>.notes.zip`. Extract every `.zip` into `public/assets/<page>/` (so Vite serves them in both `dev` and `dist/` builds under `/assets/<page>/...`), inspect the reference screenshots via `read_file`, and:
     - Replace all `placehold.co` `<img>` placeholders and empty `<div>` image placeholders with real `<img src="/assets/..." alt="..." class="... object-cover">` matching the reference proportions.
     - **Also replace raw Figma-approximated diagram/illustration `<div>` blocks** (e.g., `absolute`-positioned measurement lines, grid overlays, or mockups) whenever the companion `.zip` provides exported images for those exact sections (such as `Desktop.png`, `Tablet.png`, `Mobile.png`, `Container grid layouts.png`). Never skip exported `.zip` assets just because Figma-to-Code emitted `<div>` markup instead of `placehold.co`.
   - **Auto-Link Domain Names & URLs in Text**: Run `python3 .agents/skills/figma-to-untilted-html/scripts/linkify_domains.py <file.html>` (or convert any bare website/domain names in text nodes such as `uicolors.app`, `tailwindshades.com`, `tints.dev`, `tailcolor.com`, `untitledui.com/icons`, etc.) into `<a href="https://..." target="_blank" rel="noopener noreferrer" class="underline hover:text-neutral-900">...</a>`, leaving filenames (`theme.css`, `*.html`) and existing `<a>` tags untouched.

### 4. Register in Preview & `INDEX.md`
When adding a new component or foundation file:
1. If placed outside `base-components/` or `foundations/`, add its folder to `@source` in `src/styles/main.css` and to `import.meta.glob(...)` in `src/main.js`.
2. Add an entry (or `tabs` item) in `ROUTES` inside `src/main.js` (e.g., `Colors` has `Colors`, `Gradients`, `Notes` tabs; single-view pages have `<Page>` and `Notes` tabs).
3. Keep the preview frameless and responsive at `>= 1280px` without horizontal overflow: render a direct `Sidebar | Podgląd` layout with no card/border/padding frame around `#preview-viewport` (so exported Figma backgrounds sit flush next to the sidebar), per-page tabs (`#page-tabs`) below the header, and always-on `Fit` scaling (no `Skala` or navbar `Podgląd/Notatki` controls). `#preview-root` must remain contained inside a sized `overflow-hidden` stage wrapper (`#preview-stage`) with `min-w-0` / `overflow-x-clip` on outer containers so `transform: scale(...)` never inflates layout `scrollWidth`.
4. Keep hero and section description typography uniform across all pages: normalize non-`.relative` Figma artboard roots to `2400px` in `src/styles/main.css` so `fit` scaling produces identical text sizes across `Gradients`, `Typography`, `Colors`, `Spacing`, etc., and ensure hero titles (`--text-display-xl`), hero descriptions (`--text-xl`), sub-section headings (`--text-display-xs`), and sub-section descriptions (`--text-lg`) use consistent `--font-sans` styles.
5. Update `INDEX.md` with the file path, a 2–3 sentence summary (from `*.notes.html` if present), and its readiness status (`Gotowe` vs `Wymaga poprawki`).

### 5. Verify
Run a production build to confirm Vite and `@tailwindcss/vite` compile cleanly:

```bash
npm run build
```
