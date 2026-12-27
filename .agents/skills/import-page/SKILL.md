---
name: import-page
description: >-
  Fast-track command to import and refactor a Figma-to-Code folder or HTML file
  into UNTILTED_HTML. Trigger whenever the user writes `/import-page <path>`,
  `import-page <path>`, or `dodaj <path>` (e.g., `import-page marketing-components/hero-sections`).
---

# Import Page (`import-page`)

Use this skill when the user provides a short command with a folder or file path, e.g.:
- `import-page marketing-components/hero-sections`
- `import-page marketing-components/pricing-sections`
- `dodaj base-components/breadcrumbs.html`

## Automatic Inference Rules

From the target path `<section>/<page>` (or `<section>/<page>.html`), infer:
1. **Sidebar Group (`ROUTES[].group`)**:
   - `foundations/` -> `"Foundations"`
   - `base-components/` -> `"Base Components"`
   - `shared-assets/` -> `"Shared Assets"`
   - `marketing-components/` -> `"Marketing Components"`
   - Any new top-level folder -> Title Case of folder name (e.g. `application-ui/` -> `"Application UI"`).
2. **Page Item (`id`, `label`)**:
   - Derived from the subfolder or base filename in Title Case (e.g. `hero-sections` -> `id: "hero-sections"`, `label: "Hero Sections"`).
3. **Tabs (`tabs[]`)**:
   - If the target is a **folder** containing multiple `*.html` files: create one tab per `*.html` file (e.g. `hero-headers.html` -> `{ id: "hero-headers", label: "Hero headers", file: "/..." }`). Put `*.notes.html` last as `Notes`.
   - If the target is a **single `.html` file** (plus optional `.<variant>.html` / `.notes.html` siblings): create tabs for the main file and its variants/notes.

## Execution Checklist

Follow `figma-to-untilted-html` (`.agents/skills/figma-to-untilted-html/SKILL.md`) end-to-end without asking unnecessary questions:
1. **Inspect**: List all `*.html`, `*.png`/`*.jpg`, and `*.zip` files in the target path. Run `python3 .agents/skills/figma-to-untilted-html/scripts/audit_figma_html.py <file>` on each HTML file and view companion reference screenshots.
2. **Assets**: Extract any companion `*.zip` into `public/assets/<page>/`. If no images exist for card/hero slots, use `public/assets/avatars-users/` for avatars and clean local SVG illustrations in `public/assets/<page>/` instead of `placehold.co`.
### 3. Map Utility Combinations to Design System Components (`src/styles/components.css`)
Before writing refactored HTML, **analyze the raw HTML structure and inspect `src/styles/components.css`** so you NEVER leave raw Tailwind utility combinations where a design system component already exists:
- **Buttons & CTA links**: Replace `px-* py-* bg-violet-500 rounded-lg shadow-...` with `.btn`, `.btn-sm`–`.btn-2xl`, and `.btn-primary` / `.btn-secondary` / `.btn-tertiary` / `.btn-link-color` / `.btn-link-gray`.
- **Badges & category pills**: Replace `px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-xs ...` with `.badge .badge-pill .badge-sm` (or `.badge-md`/`.badge-lg`) + theme class (`.badge-brand`, `.badge-indigo`, `.badge-pink`, `.badge-blue-light`, `.badge-success`, `.badge-error`, `.badge-gray`, `.badge-modern`).
- **Badge groups** (e.g., `Design` + `8 min read` pill): Use `.badge-group .badge-group-md .badge-group-brand` wrapping an inner `.badge .badge-pill .badge-sm .badge-modern` (or `.badge-brand`) + label text.
- **Avatars**: Replace `size-10 rounded-full object-cover border ...` with `<div class="avatar avatar-md"><img src="..." alt="..." class="avatar-img" /></div>` (`.avatar-xs`–`.avatar-3xl`).
- **Inputs & search bars**: Replace `px-3.5 py-2.5 bg-white rounded-lg border border-neutral-300 shadow-xs ...` with `<div class="input-control input-md px-3.5 gap-2">` + `<input class="input-native" ... />`.
- **Selects**: Use `.select-trigger` for custom/native select controls.
- **Other components**: Reuse `.btn-group`, `.tag-chip` (`.tag-sm`–`.tag-lg`), `.toggle-*`, `.checkbox-*`, `.radio-card`, `.progress-*` whenever matching UI patterns appear in the HTML.

### 4. Refactor HTML
   - Root `<div class="w-[2400px] bg-white flex flex-col">` with `<header>` (breadcrumb with `data-icon="arrows/arrow-right"`, `www.untitledui.com`, `<h1>`, verbatim description, pill `<nav>`) and `<main>` (`<section id="...">`).
   - Strip Figma promotional footer (`"The ultimate Figma UI kit..."`) and `Resources` block.
   - Replace `font-['Inter']`, `size-`, `justify-start` on non-flex/grid, `absolute` positioning, raw hexes, and `shadow-[...]` conflicts with `theme.css` tokens, `components.css` classes, and semantic HTML (`<article>`, `<button>`, `<a>`, `<form>`, `<input>`, `<nav>`).
   - Run `python3 .agents/skills/figma-to-untilted-html/scripts/linkify_domains.py <file>` if prose contains bare URLs.
5. **Register**:
   - Ensure the top-level folder is in `@source` in `src/styles/main.css` and `import.meta.glob` in `src/main.js`.
   - Add the group (if new) and page + tabs to `ROUTES` in `src/main.js`.
   - Add a concise entry to `INDEX.md`.
6. **Verify**: Run `audit_figma_html.py` on the refactored files and `npm run build` to confirm a clean production build.
