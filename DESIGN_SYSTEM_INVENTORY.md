# DESIGN_SYSTEM_INVENTORY.md — Katalog Design Systemu (`UNTILTED_HTML`)

Pełna inwentaryzacja elementów bazowych, komponentów, wzorców stron, podziału `.astro` / `.vue` oraz grafu kompozycji i wymagań dostępności (a11y).

---

## 1. Foundations (7 grup)

| Grupa | Pliki źródłowe (backup) | Zasoby / Tokeny | Docelowe moduły / strony |
| --- | --- | --- | --- |
| **Colors & Gradients** | `foundations/colors.html`, `colors.gradients.html`, `colors.notes.html` | `src/styles/theme.css` (`--color-brand-*`, `--color-neutral-*`, `--color-gray-*`, `--color-error-*`, `--color-warning-*`, `--color-success-*`) | `src/pages/foundations/colors.astro` |
| **Typography** | `foundations/typography.html`, `typography.notes.html` | `src/styles/theme.css` (`--font-sans`, `--font-mono`, `--text-*`) + `src/styles/foundations/typography.css` (`.heading-*`, `.body-*`, `.code-*`) | `src/pages/foundations/typography.astro` |
| **Spacing, Radius & Grids** | `foundations/spacing-radius-grids.html`, `.radius.html`, `.containers.html`, `.grid-layouts.html`, `.notes.html` | `src/styles/theme.css` (`--spacing-*`, `--radius-*`, `--container-*`) | `src/pages/foundations/spacing-radius-grids.astro` |
| **Effect Styles** | `foundations/effect-styles.html`, `.focus_rings.html`, `.blurs.html`, `.notes.html` | `src/styles/theme.css` (`--shadow-*`, `--blur-*`) + `src/styles/main.css` (`.focus-ring*`) | `src/pages/foundations/effect-styles.astro` |
| **Icons** | `foundations/icons.html`, `icons.notes.html` | `foundations/icons/<kategoria>/*.svg` (1 173 ikon) | `src/components/foundations/Icon.astro`, `Icon.vue`, `src/pages/foundations/icons.astro` |
| **Logos** | `foundations/logos.html`, `logos.notes.html` | `public/assets/logos/default/*.svg`, `badge/*.svg`, `public/assets/logos-press/*.svg` (191 logotypów) | `src/components/foundations/Logo.astro`, `src/pages/foundations/logos.astro` |
| **Misc Icons** | `foundations/misc-icons.html`, `.miscellaneous.html`, `.social.html`, `.integration.html`, `.cursors.html`, `.country-flags.html`, `.payment-methods.html`, `.app.html` | `public/assets/misc-icons/<kategoria>/*.svg` (827 ikon) | `src/components/foundations/Icon.astro` + `src/pages/foundations/misc-icons.astro` |

---

## 2. Base Components (16 jednostek: `Icon` + 15 grup)

| Komponent | Typ | Klasy CSS (`src/styles/components/*.css`) | Kompozycja (używa) | Docelowa lokalizacja |
| --- | --- | --- | --- | --- |
| **Icon** | `.astro` + `.vue` | — | Wczytuje SVG z `foundations/icons/` i `public/assets/misc-icons/` z unikalnym `id` | `src/components/foundations/Icon.astro`, `Icon.vue` |
| **Avatar** (+ `AvatarGroup`, `AvatarLabelGroup`) | `.astro` | `avatars.css` (`.avatar*`) | `Icon` (placeholder, status/verified) | `src/components/base/Avatar.astro`, `AvatarGroup.astro`, `AvatarLabelGroup.astro` |
| **Badge** (+ `BadgeGroup`) | `.astro` | `badges.css` (`.badge*`) | `Icon`, `Avatar`, `CloseButton` | `src/components/base/Badge.astro`, `BadgeGroup.astro` |
| **Button** (+ `CloseButton`, `SocialButton`, `AppStoreButton`) | `.astro` | `buttons.css` (`.btn*`, `.btn-close-x`, `.btn-social`, `.btn-store`) | `Icon` | `src/components/base/Button.astro`, `CloseButton.astro`, `SocialButton.astro`, `AppStoreButton.astro` |
| **ButtonGroup** | `.astro` | `buttons.css` (`.btn-group*`) | `Icon` | `src/components/base/ButtonGroup.astro` |
| **Checkbox** | `.astro` | `forms.css` (`.checkbox-input`) | — | `src/components/base/Checkbox.astro` |
| **Dropdown** | `.vue` | `overlays.css` (`.dropdown-*`) | `Button`, `Avatar`, `Icon` | `src/components/base/Dropdown.vue` |
| **Input** (+ `Textarea`, `OtpInput`) | `.astro` / `.vue` | `forms.css` (`.input-*`, `.textarea-control`, `.otp-box`) | `Icon` | `src/components/base/Input.astro`, `Textarea.astro`, `OtpInput.vue` |
| **ProgressIndicators** (`ProgressBar`, `ProgressCircle`) | `.astro` | `feedback.css` (`.progress-*`) | — | `src/components/base/ProgressBar.astro`, `ProgressCircle.astro` |
| **Radio** / **RadioGroup** | `.astro` | `forms.css` (`.radio-*`, `.featured-icon`) | `Icon`, `Avatar`, `Badge` | `src/components/base/Radio.astro`, `RadioGroup.astro` |
| **Select** | `.vue` | `forms.css` / `overlays.css` (`.select-*`) | `Input`, `Tag`, `Avatar`, `Icon` | `src/components/base/Select.vue` |
| **Slider** | `.vue` | `forms.css` (`.slider-*`) | — | `src/components/base/Slider.vue` |
| **Tag** | `.astro` | `badges.css` (`.tag-*`) | `Avatar`, `CloseButton`, `Checkbox` | `src/components/base/Tag.astro` |
| **Toggle** | `.astro` | `forms.css` (`.toggle-*`) | — | `src/components/base/Toggle.astro` |
| **Tooltip** | `.astro` | `feedback.css` (`.tooltip-*`) | `Icon` | `src/components/base/Tooltip.astro` |
| **VideoPlayer** | `.vue` | `media-assets.css` (`.video-*`) | `Button`, `Icon` | `src/components/base/VideoPlayer.vue` |

---

## 3. Shared Assets (6 grup)

| Komponent / Wzorzec | Typ | Klasy CSS | Kompozycja (używa) | Docelowa lokalizacja |
| --- | --- | --- | --- | --- |
| **Banner** | `.astro` | `feedback.css` (`.banner*`) | `Icon`, `Button`, `CloseButton`, `Input` | `src/components/shared/Banner.astro` |
| **BackgroundPattern** / **BackgroundOverlay** | `.astro` | `overlays.css` (`.bg-overlay*`) | Zasoby SVG z `public/assets/background-patterns*` | `src/components/shared/BackgroundPattern.astro`, `BackgroundOverlay.astro` |
| **CreditCard** | `.astro` | `media-assets.css` (`.credit-card*`) | `Icon` (sieci płatnicze) | `src/components/shared/CreditCard.astro` |
| **ScreenMockup** / **DeviceMockup** | `.astro` | `media-assets.css` (`.mockup-*`) | Zasoby z `public/assets/misc-assets/` | `src/components/shared/ScreenMockup.astro`, `DeviceMockup.astro` |
| **SectionDivider** | `.astro` | — | — | `src/components/shared/SectionDivider.astro` |
| **AuthPages** & **NotFoundPage** | `.astro` | `forms.css`, `buttons.css` | `Input`, `Button`, `SocialButton`, `Checkbox`, `OtpInput`, `Logo`, `BackgroundPattern` | `src/pages/shared-assets/login-signup-pages.astro`, `404-pages.astro` |

---

## 4. Application Components (27 grup)

- **Nawigacja i nagłówki (`.astro` / `.vue`):**
  - `Breadcrumbs.astro` (`Icon`, `Dropdown`)
  - `Tabs.vue` (`Badge`, `Icon`)
  - `Pagination.vue` (`Button`, `ButtonGroup`, `Select`, `Icon`)
  - `PageHeader.astro` (`Breadcrumbs`, `Avatar`, `Button`, `Input`, `Icon`)
  - `SectionHeader.astro` (`Button`, `ButtonGroup`, `Input`, `Tabs`, `Badge`, `Icon`)
  - `SectionFooter.astro` (`Button`, `ButtonGroup`, `Icon`)
  - `CardHeader.astro` (`Avatar`, `Badge`, `Button`, `Dropdown`, `Icon`)
  - `AppHeader.astro` (`Logo`, `Button`, `Input`, `Avatar`, `Dropdown`, `Icon`)
  - `AppSidebar.astro` (`Logo`, `Input`, `ProgressBar`, `ProgressCircle`, `Avatar`, `Badge`, `Icon`)
  - `ContentDivider.astro` (`Button`, `ButtonGroup`, `Badge`, `Icon`)
- **Powiadomienia i akcje:**
  - `Alert.astro` (`Icon`, `Button`, `CloseButton`)
  - `InlineCTA.astro` (`Icon`, `Button`, `Input`)
  - `EmptyState.astro` (`Icon`, `Button`, `BackgroundPattern`)
  - `LoadingIndicator.astro` (`feedback.css`)
  - `Modal.vue` (`Button`, `CloseButton`, `Icon`, natywny `<dialog>`)
  - `SlideoutMenu.vue` (`Button`, `CloseButton`, `Icon`, natywny `<dialog>`)
  - `CommandMenu.vue` (`Input`, `Avatar`, `Badge`, `Icon`, natywny `<dialog>`)
- **Dane i formularze:**
  - `ActivityFeed.vue` (`Avatar`, `Badge`, `Input`, `Button`, `Icon`)
  - `Messaging.vue` (`Avatar`, `Input`, `Button`, `Icon`)
  - `Metric.astro` (`Badge`, `Button`, `Dropdown`, `Icon`)
  - `ProgressSteps.astro` (`Icon`)
  - `CodeSnippet.astro` (`Button`, `Icon`)
  - `FileUpload.vue` (`Icon`, `Button`, `ProgressBar`)
  - `Table.vue` (+ `TableCell.astro`) (`Checkbox`, `Avatar`, `AvatarGroup`, `Badge`, `ProgressBar`, `Button`, `Dropdown`, `Pagination`, `Icon`)
  - `TreeView.vue` (`Checkbox`, `Avatar`, `Badge`, `Icon`)
  - `DatePicker.vue` (`Button`, `Input`, `Icon`)
  - `Calendar.vue` (`Button`, `ButtonGroup`, `Badge`, `AvatarGroup`, `Icon`)
  - `Charts.vue` (`LineBarChart`, `ActivityGauge`, `PieChart`) (`ButtonGroup`, `Badge`)

---

## 5. Marketing Components

- `BlogPageHeader.astro` (`Badge`, `Input`, `Select`, `Button`, `Icon`)
- `BlogCard.astro` (`Badge`, `Tag`, `Avatar`, `Icon`)
- `BlogSection.astro` (`BlogCard`, `Button`, `Pagination`, `Icon`)

---

## 6. Podział `.astro` vs `.vue` i standard a11y

- **`.astro`:** komponenty statyczne, prezentacyjne lub oparte o natywny HTML (`button`, `a`, `input`, `label`, `progress`, `dialog` bez złożonego stanu).
- **`.vue`:** komponenty wymagające reaktywnego stanu po stronie klienta, filtrowania, wyszukiwania, focus trap lub złożonej nawigacji klawiaturą (`Dropdown`, `Select`, `Slider`, `OtpInput`, `VideoPlayer`, `CommandMenu`, `DatePicker`, `Calendar`, `FileUpload`, `Modal`, `SlideoutMenu`, `Table`, `Tabs`, `TreeView`, `Charts`, `Messaging`, `ActivityFeed`, `Pagination`).

### Checklista a11y (obowiązkowa dla każdego komponentu)
1. Poprawny semantyczny element HTML (`<button>`, `<a>`, `<nav>`, `<dialog>`, `<label>`, `<input role="switch">`).
2. Powiązane etykiety i opisy (`for`/`id`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `aria-errormessage`).
3. Stany dynamiczne (`aria-expanded`, `aria-controls`, `aria-pressed`, `aria-selected`, `aria-current="page"`, `role="status"` / `role="alert"`).
4. Pełna obsługa klawiatury (`Tab`, `Enter`, `Space`, `Escape`, `ArrowUp/Down/Left/Right`, `Home/End`).
5. Focus trap w modalach/szufladach oraz widoczny `:focus-visible` z `focus-ring*`.
6. `prefers-reduced-motion: reduce` oraz brak treści zależnych wyłącznie od koloru.
