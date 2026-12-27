---
name: working-component-examples
description: >-
  Use this skill when building or refactoring component showcase pages in
  UNTILTED_HTML (e.g., buttons, inputs, badges, modals) so each component group
  is clearly separated and includes an interactive "Working Example" below it.
---

# Working Component Examples

Component showcase pages in `UNTILTED_HTML` must not stop at static Figma state matrices ("dead HTML"). Whenever a page presents component variants and states (Default, Hover, Focused, Disabled, Loading, etc.), organize the page into distinct component groups and place a **Working Example** directly beneath each group.

## Core Rules

1. **Separate Distinct Component Groups**
   - Break large combined Figma matrices into clearly labeled, self-contained groups (e.g. `Primary`, `Secondary`, `Tertiary`, `Link color`, `Link gray`, `Primary destructive`, `Close X`, `Utility buttons`, `Social buttons`, `Mobile app store buttons`).
   - Give each group a concise heading (`<h3>`) and clean visual container/divider so a developer can inspect one group at a time.

2. **Clarity & Visual Hierarchy (Readability Rules)**
   - **Aligned Grid Tables with Column Headers:** Never dump 6+ variant columns into an unlabeled `flex-wrap` row. Use fixed CSS Grid columns with an uppercase header row (`text-xs font-semibold uppercase tracking-wider text-neutral-400 border-b border-neutral-200 pb-2`) and subtle row dividers (`border-b border-neutral-100 last:border-b-0`).
   - **Fixed-Width Row Labels:** Always label each row's state, color, or variant in a fixed-width left column (`w-20` / `100px`–`120px`, `text-xs font-medium text-neutral-500`) so the reader can scan vertically and horizontally without guessing.
   - **Max 4–5 Columns per Row:** If a component has more than 4–5 accessory/variant columns, split the matrix into 2 stacked sub-tables (each with its own header row) so nothing wraps unpredictably or overflows horizontally.
   - **Distinct Working Example Strip:** Visually separate the interactive `Working example` at the bottom of each group using a subtle tinted container (`bg-neutral-50 rounded-lg px-4 py-3.5 border border-neutral-200/80`) so it stands out clearly from the static reference rows above.

3. **Add a Functional "Working Example" Under Every Group**
   - Directly beneath each group's state/size matrix, render a **Working Example** strip (`border-t border-neutral-200 pt-4 mt-2`) labeled `Working example`.
   - Every Working Example must be **genuinely functional** across all controls, views, and edge cases—never cosmetic or half-wired:
     - **Hover & Focus**: real `hover:*` utility classes plus `focus-visible:outline-none focus-visible:focus-ring*` (or `focus-visible:focus-ring-error*` for destructive variants) on every interactive element so keyboard navigation (`Tab`) is always visible.
     - **Active / Pressed**: subtle press feedback (`active:scale-[0.99]` or darker shade where appropriate).
     - **Disabled**: include a real `disabled` button (`disabled` attribute + `disabled:*` classes) alongside the active one when the group documents a disabled state.
     - **Multi-view & shared interactions**: when a switcher toggles views (e.g. `Bar` vs `Line` chart), ensure hover/click/`focusin` tooltips, crosshairs, and active states work in **all** views (e.g. a shared interactive overlay above both views), not just the default view.
     - **Dynamic geometry & derived state**: when toggling items/series (`hidden`), recalculate dependent UI immediately—update per-series tooltip rows/totals, hide empty tooltip containers, and recompute edge styling (e.g. re-applying `rounded-t-sm` to the topmost visible segment of a stacked bar).
     - **Reset / Clear controls**: stateful demos (range sliders, gauge rings, pie slice isolators) should include a `Reset` or `Clear selection` button and update dynamic `aria-label` attributes as values change.
     - **Interactive Loading / Feedback**: wire live states with `data-demo-*` attributes handled in `src/main.js` (e.g. `data-demo-loading`, `data-demo-copy`, `data-demo-close`), extracting shared helpers in `src/main.js` rather than duplicating logic across `click`, `mouseover`, and `focusin`.
     - **Dynamic Preview Height (`applyFitScale`)**: `#preview-stage` clips `#preview-root` to the scaled height computed by `applyFitScale()`. Any Working Example interaction that changes content height (toggling `.hidden` panels/banners, switching layout variants, adding/removing rows or messages) must keep `#preview-stage` height in sync (`ResizeObserver` on `#preview-root` or `requestAnimationFrame(applyFitScale)`) so expanded content is never clipped or unscrollable.

4. **HTML & Accessibility Standards**
   - Use semantic `<button type="button">` (or `<a href="...">` for navigation) with `whitespace-nowrap`.
   - Provide `aria-label` on all icon-only buttons and interactive `<svg>` elements (`tabindex="0"`, `role="button"`, plus `Enter`/`Space` handling in `keydown`), and `aria-hidden="true"` on decorative `<svg>` / icon spans.
   - Keep `<script>` tags out of HTML fragments (since `src/main.js` injects fragments via `innerHTML`); use `data-demo-*` attributes handled via event delegation in `src/main.js`.

5. **Verify**
   - Run `python3 .agents/skills/figma-to-untilted-html/scripts/audit_figma_html.py <file.html>` and `npm run build` after updating showcase pages.
   - Verify the Working Example checklist before finishing:
     1. All `.btn-group` / `.btn` / `.badge` / `.input-control` elements have their required size modifiers (e.g. `.btn-group-md`).
     2. All views/tabs/modes in a Working Example are interactive (including `Tab` + `focusin` + `Enter`/`Space`).
     3. Toggling series/items updates tooltips, totals, and edge styling (such as `rounded-t-sm` on the top visible bar segment) with `0` duplicate `id`s.
