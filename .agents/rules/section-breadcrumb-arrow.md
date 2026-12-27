---
trigger: always_on
---

# Reguła okruszków (breadcrumbs) dla nagłówków sekcji i stron

W górnych paskach opisowych (breadcrumbs) każdej sekcji i podstrony w `UNTILTED_HTML` (np. `Foundations` → `Spacing, radius & grids`, `Foundations` → `Colors`, `Base components` → `Buttons`) elementy nadrzędne i podrzędne **zawsze łączy ikona strzałki w prawo `arrows/arrow-right`**:

```html
<span data-icon="arrows/arrow-right" class="size-5 inline-flex items-center justify-center text-neutral-900" aria-hidden="true"></span>
```

- Nigdy nie zostawiaj pustych `<div>`-ów z `outline` wygenerowanych przez wtyczkę Figma to Code jako separatora między nazwą kategorii a nazwą strony/sekcji.
- W nowych i refaktoryzowanych podstronach używaj `data-icon="arrows/arrow-right"` (hydratowane przez `src/icons.js` z `foundations/icons/arrows/arrow-right.svg`).
