# Reguła komponentów Tailwind (`@layer components`), architektury Astro/Vue i dostępności (a11y)

Wszystkie elementy Design Systemu w `UNTILTED_HTML` muszą być zaimplementowane jako modularne klasy w warstwie `@layer components` oraz reużywalne komponenty `.astro` i `.vue` zgodne z `DESIGN_SYSTEM_INVENTORY.md`.

## 1. Modularny CSS w `@layer components`
- Style dzielimy na małe pliki tematyczne importowane w `src/styles/main.css`:
  - `src/styles/foundations/typography.css` — jednoklasowe style typografii (`.heading-2xl`..`.heading-xs`, `.heading-display`, `.body-xl`..`.body-xs`, `.code-md`, `.code-sm`).
  - `src/styles/components/buttons.css`, `badges.css`, `avatars.css`, `forms.css`, `feedback.css`, `overlays.css`, `navigation.css`, `data-display.css`, `media-assets.css`.
- Style muszą korzystać wyłącznie z tokenów zdefiniowanych w `src/styles/theme.css` (`--color-*`, `--shadow-*`, `--radius-*`, `--text-*`, `--spacing-*`).
- Klasa wariantowa komponentu musi zawierać wszystkie stany interaktywne (`:hover:not(:disabled)`, `:focus-visible`, `:active:not(:disabled)`, `:disabled`), a dla statycznych macierzy prezentacyjnych może wspierać klasy podglądu (`.is-hover`, `.is-focused`).

## 2. Konwencja `.astro` vs `.vue`
- **`.astro`**: komponenty statyczne/prezentacyjne i natywne kontrolki HTML (`Icon`, `Button`, `Badge`, `Avatar`, `Checkbox`, `Radio`, `Toggle`, `Input`, `Textarea`, `Tag`, `Tooltip`, `ProgressBar`, `ProgressCircle`, `Banner`, `Alert`, `Breadcrumbs`, `CardHeader`, `CodeSnippet`, `EmptyState`, `Metric`, `PageHeader`, `SectionHeader`, `SectionFooter`, `BlogCard`, itp.).
- **`.vue`**: komponenty z reaktywnym stanem klienta, wyszukiwaniem, drag & drop lub złożoną obsługą klawiatury (`Dropdown`, `Select`, `Slider`, `OtpInput`, `VideoPlayer`, `CommandMenu`, `DatePicker`, `Calendar`, `FileUpload`, `Modal`, `SlideoutMenu`, `Table`, `Tabs`, `TreeView`, `Charts`, `Messaging`, `ActivityFeed`, `Pagination`).
- Każdy komponent posiada jawny interfejs `Props` w TypeScript, obsługuje warianty/rozmiary oraz `class` (merge klas) i sloty.

## 3. Obowiązek kompozycji komponentów
- Komponenty muszą używać siebie nawzajem zamiast duplikować kod HTML/SVG:
  - `Button` używa `Icon`; `Badge` i `Tag` używają `Icon`, `Avatar`, `CloseButton`; `Dropdown` i `Select` używają `Button`/`Input`/`Tag`/`Avatar`/`Icon`;
  - `Application Components` składają się z `Base Components` i `Foundations`;
  - `Marketing Components` składają się wyłącznie z mniejszych komponentów Design Systemu.

## 4. Checklista a11y (obowiązkowa)
- Semantyczny HTML (`<button>`, `<a>`, `<nav>`, `<dialog>`, `<label>`, `<input role="switch">`).
- Powiązane etykiety i opisy (`for`/`id`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `aria-errormessage`).
- Stany dynamiczne (`aria-expanded`, `aria-controls`, `aria-pressed`, `aria-selected`, `aria-current="page"`, `role="status"` / `role="alert"`).
- Pełna obsługa klawiatury (`Tab`, `Enter`, `Space`, `Escape`, `ArrowUp/Down/Left/Right`, `Home/End`) oraz focus trap w modalach/szufladach.
- Widoczny `:focus-visible` z `focus-ring*`, obsługa `prefers-reduced-motion: reduce` oraz brak przekazywania informacji wyłącznie kolorem.
