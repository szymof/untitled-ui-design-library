# Plan dostosowania Tailwind CSS v4 i systemu ikon pod Design System (`UNTILTED_HTML`)

Cel: pełne zsynchronizowanie konfiguracji **Tailwind CSS v4** (`src/styles/theme.css`, `src/styles/main.css`), systemu hydracji ikon (`src/icons.js`) oraz stron w `foundations/` z tokenami i zasobami wyeksportowanymi z Figmy.

---

## 1. Audyt i uzupełnienie tokenów w `src/styles/theme.css` (`@theme`)

### 1.1. Spacing (`--spacing-*`)
Na podstawie `foundations/spacing-radius-grids.containers.html` oraz `foundations/spacing-radius-grids.html` dodać do `@theme` pełną semantyczną skalę odstępów (dzięki temu klasy takie jak `p-xxs`, `gap-md`, `m-xl`, `space-y-4xl` będą miały dokładne wartości z design systemu):
- `--spacing-none: 0rem;` (0px)
- `--spacing-xxs: 0.125rem;` (2px)
- `--spacing-xs: 0.25rem;` (4px)
- `--spacing-sm: 0.375rem;` (6px)
- `--spacing-md: 0.5rem;` (8px)
- `--spacing-lg: 0.75rem;` (12px)
- `--spacing-xl: 1rem;` (16px)
- `--spacing-2xl: 1.25rem;` (20px)
- `--spacing-3xl: 1.5rem;` (24px)
- `--spacing-4xl: 2rem;` (32px)
- `--spacing-5xl: 2.5rem;` (40px)
- `--spacing-6xl: 3rem;` (48px)
- `--spacing-7xl: 4rem;` (64px)
- `--spacing-8xl: 5rem;` (80px)
- `--spacing-9xl: 6rem;` (96px)
- `--spacing-10xl: 8rem;` (128px)
- `--spacing-11xl: 10rem;` (160px)

*(Zweryfikować dokładne wartości każdej pozycji bezpośrednio w `foundations/spacing-radius-grids.containers.html`.)*

### 1.2. Border Radius (`--radius-*`)
- Zweryfikować istniejące tokeny `--radius-none`..`--radius-full` w `src/styles/theme.css` względem `foundations/spacing-radius-grids.radius.html` (np. `rounded-xxs` = `0.125rem`, `rounded-3xl` = `1.25rem` / `20px`).

### 1.3. Kolory (`--color-*`)
- Zweryfikować `foundations/colors.html` i uzupełnić brakujące semantyczne skale kolorów używane w systemie (np. `--color-error-*`, `--color-warning-*`, `--color-success-*` obok `--color-brand-*`).

### 1.4. Typografia (`--text-*`)
- Zweryfikować `foundations/typography.html` względem `--text-display-2xl`..`xs` i `--text-xl`..`xs` (w tym `letter-spacing` i `line-height`).

### 1.5. Effect Styles: Shadows, Focus Rings i Backdrop Blurs
Na podstawie `foundations/effect-styles.html`, `foundations/effect-styles.focus_rings.html` i `foundations/effect-styles.blurs.html`:
- Zweryfikować wszystkie wartości `--shadow-xs`..`--shadow-3xl` (np. `shadow-xl` zgodnie z definicją ze strony Effect Styles).
- Dodać `--shadow-xs-skeuomorphic` (oraz ewentualne warianty `skeuomorphic`).
- Dodać klasy/narzędzia `@utility` w `src/styles/main.css` dla pierścieni fokusu:
  - `focus-ring`, `focus-ring-error`
  - `focus-ring-shadow-xs`, `focus-ring-shadow-sm`, `focus-ring-shadow-xs-skeuomorphic`
  - `focus-ring-error-shadow-xs`, `focus-ring-error-shadow-xs-skeuomorphic`
- Dodać tokeny `--blur-*` (`xs`, `sm`, `md`, `lg`, `xl`) zgodne z `foundations/effect-styles.blurs.html` dla klas `backdrop-blur-*`.

---

## 2. Rozszerzenie `src/icons.js` o wszystkie ikony przez `data-icon`

Obecnie `src/icons.js` obsługuje wyłącznie `/foundations/icons/*/*.svg` przez `data-icon="<kategoria>/<nazwa>"`.

### 2.1. Obsługa wszystkich katalogów ikon
- Rozszerzyć `import.meta.glob` w `src/icons.js` tak, aby `data-icon` obsługiwał również ikony z `public/assets/misc-icons/*/*.svg`:
  - Standardowe ikony UI: `data-icon="<kategoria>/<nazwa>"` (np. `data-icon="arrows/arrow-right"` → `/foundations/icons/arrows/arrow-right.svg`).
  - Ikony Misc: `data-icon="misc/<kategoria>/<nazwa>"` (np. `data-icon="misc/cursors/pointer"`, `data-icon="misc/social-icons/github"`, `data-icon="misc/country-flag-icons/pl"`, `data-icon="misc/app-icons/firefox"`, `data-icon="misc/featured-icons/file-pdf-light"` → `/public/assets/misc-icons/<kategoria>/<nazwa>.svg`).
- Zachować atrybuty dostępności (`aria-hidden="true"` dla dekoracyjnych, zachowanie `aria-label` jeśli jest na elemencie).
- Dla wielokolorowych ikon (np. flagi, ikony aplikacji, płatności) upewnić się, że `hydrateIcons` nie nadpisuje `fill`/`stroke`, a jedynie ustawia `class="size-full"` (lub `class="size-full object-contain"`).
- Zoptymalizować hydrację dla dużych stron (`icons.html` ma 1173 ikon, `misc-icons.country-flags.html` 260, `misc-icons.app.html` 230) — np. cachować wczytane SVG w `Map` oraz opcjonalnie hydrować leniwie przez `IntersectionObserver` lub w paczkach, aby przełączanie zakładek było natychmiastowe.

### 2.2. Użycie `data-icon` na stronach `foundations/`
- Zastąpić osadzone `<svg>` w `foundations/icons.html` oraz `<img src="/assets/misc-icons/...">` w `foundations/misc-icons*.html` elementami `<span data-icon="..." class="size-6 shrink-0 inline-flex items-center justify-center ..." aria-hidden="true"></span>` (lub `size-8` dla `misc-icons`).
- Sprawdzić pozostałe strony `foundations/*.html` i `base-components/*.html`, aby wszystkie strzałki/ikony korzystały z `data-icon`.

---

## 3. Refaktoryzacja klas Tailwind na stronach `foundations/`

- Przeskanować `foundations/*.html` (w tym `icons.html`, `logos.html`, `logos.notes.html`, `misc-icons*.html`, `effect-styles*.html`, `spacing-radius-grids*.html`, `colors*.html`, `typography*.html`) i zastąpić ręczne wartości pikselowe nowymi klasami z `@theme`:
  - `rounded-[20px]` → `rounded-3xl`
  - `text-6xl leading-[72px]` → `text-display-xl`
  - `max-w-[720px]` → `max-w-(--container-paragraph)`
  - `font-['Inter']` → usunąć (dziedziczone z `--font-sans`)
  - Ręczne cienie i odstępy → `shadow-xs`..`shadow-3xl`, `p-xxs`..`p-11xl`, `gap-*`
- Zaktualizować `src/styles/main.css` (selektory normalizujące nagłówki hero, jeśli klasy takie jak `.rounded-\[20px\]` lub `.text-6xl` zostaną zmienione na `.rounded-3xl` / `.text-display-xl`, tak aby wygląd podglądu pozostał spójny).

---

## 4. Weryfikacja końcowa

1. Uruchomić `python3 .agents/skills/figma-to-untilted-html/scripts/audit_figma_html.py` na zmodyfikowanych plikach HTML.
2. Uruchomić `npm run build` i potwierdzić brak błędów kompilacji Vite oraz Tailwind CSS v4.
3. Uruchomić `npm run dev` (lub podgląd w przeglądarce) i zweryfikować:
   - czy `data-icon` poprawnie ładuje zarówno ikony z `Icons`, jak i z `Misc Icons`,
   - czy klasy `p-xxs`, `rounded-3xl`, `shadow-xl`, `focus-ring*`, `backdrop-blur-*`, `text-display-*` generują oczekiwane wartości CSS zgodne ze stronami `Foundations`,
   - czy nie ma błędów w konsoli ani brakujących zasobów (404).
