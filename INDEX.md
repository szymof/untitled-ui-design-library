# UNTILTED_HTML — Indeks Design Systemu

Design System oparty o **Astro + Vue 3 + Tailwind CSS v4** (`src/styles/theme.css`, `src/styles/foundations/typography.css`, `src/styles/components/*.css`).
Pełny spis komponentów, podział `.astro`/`.vue` i mapa kompozycji znajdują się w [DESIGN_SYSTEM_INVENTORY.md](DESIGN_SYSTEM_INVENTORY.md).
Oryginalne pliki `.html` w `foundations/`, `base-components/`, `shared-assets/`, `application-components/` i `marketing-components/` pozostają jako backup.

## Środowisko i tokeny
- `src/styles/theme.css` — blok `@theme` z tokenami: font `Inter` / `Roboto Mono`, skala typograficzna (`display-2xl`..`xs`, `xl`..`xs`), palety `brand-50`..`950`, `neutral-50`..`950`, `gray-50`..`950`, `error/warning/success`, `radius-*`, `container-*`, wielowarstwowe cienie `shadow-xs`..`3xl` oraz zmienne `--spacing-*` w `:root`.
- `src/styles/foundations/typography.css` — jednoklasowe style `.heading-*`, `.body-*`, `.code-*`.
- `src/styles/components/*.css` — modularne style `@layer components` (`buttons.css`, `badges.css`, `avatars.css`, `forms.css`, `feedback.css`, `overlays.css`, `navigation.css`, `data-display.css`, `media-assets.css`).
- `npm run dev` / `npm run build` — podgląd Astro (`src/layouts/DocsLayout.astro`, `src/pages/`) oraz budowanie statyczne (`astro check && astro build`).

---

## Base Components

- **`base-components/buttons.html`** (+ `buttons.social.html`, `buttons.mobile-app-stores.html`, `buttons.notes.html`, `public/assets/buttons-notes/`)
  - **Opis:** Pełny zestaw wariantów przycisków podzielony na 4 taby w podglądzie: `Buttons` (primary, secondary, tertiary, link color/gray, warianty destructive, icon-only, close X, utility buttons w rozmiarach `sm`–`2xl` i stanach default/hover/focused/disabled/loading), `Social buttons` (Google, Facebook, Apple, X, Figma, Dribbble + grupy logowania), `Mobile app store buttons` (Google Play, App Store, Mac App Store, Galaxy Store, AppGallery w wersjach dark/light i 2 rozmiarach) oraz `Notes` z dokumentacją i grafikami.
  - **Status:** **Gotowe do użycia** — semantyczne `<button>`, pełny layout flow/grid z tokenami `theme.css`, brak `absolute` i konfliktów cieni, uzupełnione obrazy w `buttons.notes.html` oraz 4 taby w `src/main.js`.

- **`base-components/badges.html`**
  - **Opis:** Zestaw odznak (`Pill color`, `Badge color`, `Badge modern` w 12 kolorach, 3 rozmiarach `sm`–`lg` i 8 wariantach akcesoriów: `Default`, `Dot`, `Country`, `Avatar`, `Close`, `Trailing`, `Leading`, `Icon-only`) oraz `Badge groups` (`Light` i `Modern`, układ `Leading` i `Trailing` w 5 motywach kolorystycznych). Każda grupa zawiera etykiety wierszy oraz interaktywny `Working example`.
  - **Status:** **Gotowe do użycia** — oparte na klasach `@layer components` (`src/styles/components.css`), z obsługą zamykania (`data-demo-badge-close`) i zarejestrowane w `src/main.js`.

- **`base-components/button-groups.html`**
  - **Opis:** Grupy przycisków (`Text only`, `Leading icon`, `Icon only`) w rozmiarach `sm` i `md` ze wspólnym obramowaniem i cieniem `shadow-xs-skeuomorphic`. Każda grupa ma osobny `Working example` umożliwiający przełączanie aktywnego segmentu (`aria-pressed`).
  - **Status:** **Gotowe do użycia** — semantyczne `<button>`, klasy `.btn-group` / `.btn-group-item` w `@layer components` (`src/styles/components.css`), obsługa `data-demo-btn-group` i rejestracja w `src/main.js`.

- **`base-components/avatars.html`** (+ `avatars.users.html`, `avatars.notes.html`, `public/assets/avatars-users/`, `public/assets/avatars-notes/`)
  - **Opis:** Sekcja awatarów podzielona na 3 taby: `Avatars` (`Status & indicators`, tabela `xs`–`2xl` dla `Image`/`Placeholder`/`Initials`, `Avatar label groups`, `Avatar groups` nakładane w stosie z `+5` i przyciskiem `+`, oraz `Profile avatars` `xl`–`3xl` z odznaką weryfikacji — każda grupa z `Working example`), `Users` (katalog 14 wyeksportowanych zdjęć użytkowników z atrybucją) oraz `Notes` (dokumentacja i 5 grafik z Figmy).
  - **Status:** **Gotowe do użycia** — klasy `.avatar*` w `@layer components` (`src/styles/components.css`), prawdziwe zasoby w `public/assets/avatars-*` oraz 3 taby w `src/main.js`.

- **`base-components/checkboxes.html`**
  - **Opis:** Zestaw pól wyboru `Checkbox` (unchecked, checked, indeterminate) i `Radio` (unchecked, checked) w rozmiarach `sm` (16px) i `md` (20px) oraz wariantach z etykietą i opisem (`Remember me`) dla stanów `Default`, `Hover`, `Focused` i `Disabled`, z interaktywnymi paskami `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne `<input type="checkbox">` / `<input type="radio">` i `<label>`, klasy `.checkbox-input` / `.radio-input` w `@layer components` (`src/styles/components.css`) oraz rejestracja w `src/main.js`.

- **`base-components/dropdowns.html`**
  - **Opis:** Menu rozwijane (`Dropdown menus`) w 3 wariantach wyzwalacza: `Button trigger` (`Account ⌄`), `Icon trigger` (`⋮`) oraz `Avatar trigger` (awatar użytkownika), z nagłówkiem profilu, sekcjami akcji, skrótami klawiszowymi i interaktywnymi paskami `Working example` otwierającymi menu po kliknięciu.
  - **Status:** **Gotowe do użycia** — klasy `.dropdown-menu` / `.dropdown-item` w `@layer components` (`src/styles/components.css`), obsługa otwierania/zamykania (`data-demo-dropdown-*`) i rejestracja w `src/main.js`.

- **`base-components/inputs.html`** (+ `inputs.verification.html`)
  - **Opis:** Sekcja pól formularza podzielona na 2 taby: `Input fields` (`Email`, `Phone number`, `Sale amount`, `Website`, `Card number`, `Tags`, `Website + Copy` oraz `Textareas` w stanach `Default`, `Focused`, `Disabled`, `Error`, `Error focused`) oraz `Verification code` (pola OTP 4-cyfrowe i 6-cyfrowe w rozmiarach `sm`–`lg`). Każda grupa posiada interaktywny `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne `<input>`, `<textarea>`, `<label>`, klasy `.input-*`, `.textarea-control`, `.otp-box` w `@layer components` (`src/styles/components.css`), obsługa auto-advance w OTP (`data-demo-otp`) oraz 2 taby w `src/main.js`.

- **`base-components/progress-indicators.html`** (+ `progress-indicators.circles.html`)
  - **Opis:** Wskaźniki postępu podzielone na 2 taby: `Progress bars` (`No label`, `Label right`, `Label bottom` dla 0%–100%) oraz `Progress circles` (pełne i półokrągłe wskaźniki w rozmiarach `xxs`–`lg`). Każdy tab zawiera interaktywny `Working example` z suwakiem (`data-demo-progress-range`) aktualizującym wskaźniki na żywo.
  - **Status:** **Gotowe do użycia** — klasy `.progress-track`, `.progress-fill`, `.progress-circle-*` w `@layer components` (`src/styles/components.css`), semantyczne `role="progressbar"` i 2 taby w `src/main.js`.

- **`base-components/radio-groups.html`**
  - **Opis:** Zestaw 6 wariantów kart wyboru (`Icon simple`, `Icon card with pricing`, `Avatar`, `Payment method`, `Radio simple`, `Checkbox simple`) w stanach `Default`, `Hover` i `Focused` (`Unchecked` / `Checked`), ułożonych w 2-kolumnowej siatce z interaktywnymi paskami `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne `<label class="radio-card">` + `<input>`, obsługa `:has(input:checked)` w `@layer components` (`src/styles/components.css`) oraz rejestracja w `src/main.js`.

- **`base-components/select.html`**
  - **Opis:** Komponenty wyboru (`Default`, `Icon leading`, `Avatar leading`, `Dot leading`, `Search ⌘K`, `Tags multi-select`) podzielone na 2 grupy po 3 kolumny dla stanów `Placeholder`, `Filled`, `Focused`, `Open` i `Disabled`. Każda grupa zawiera interaktywny `Working example` z rozwijaną listą opcji i filtrowaniem wyszukiwania.
  - **Status:** **Gotowe do użycia** — klasy `.select-trigger`, `.select-menu`, `.select-option` w `@layer components` (`src/styles/components.css`), obsługa wyboru i wyszukiwania (`data-demo-select-*`) oraz rejestracja w `src/main.js`.

- **`base-components/sliders.html`**
  - **Opis:** Suwaki zakresowe (`0%–25%` do `75%–100%`) w wariantach `No label` i `Bottom labels`, z interaktywnym `Working example` obsługującym dwa niezależne uchwyty (`min` i `max`) oraz dynamiczne etykiety procentowe.
  - **Status:** **Gotowe do użycia** — klasy `.slider-track`, `.slider-fill`, `.slider-thumb`, `.slider-native` w `@layer components` (`src/styles/components.css`), obsługa `data-demo-slider` i rejestracja w `src/main.js`.

- **`base-components/tags.html`**
  - **Opis:** Tagi / chipy w 2 grupach (`Tags (standard)` i `Selectable tags (with checkbox)`) w 3 rozmiarach (`sm`–`lg`), 4 wariantach prefiksów (`Default`, `Country`, `Avatar`, `Dot`) oraz 3 wariantach akcji (`Label only`, `Dismissible ×`, `Counter 5`), z interaktywnymi paskami `Working example`.
  - **Status:** **Gotowe do użycia** — klasy `.tag-chip`, `.tag-sm`–`.tag-lg`, `.tag-close`, `.tag-count` w `@layer components` (`src/styles/components.css`), obsługa zamykania (`data-demo-tag-close`) i rejestracja w `src/main.js`.

- **`base-components/toggles.html`**
  - **Opis:** Przełączniki (`Toggle (base)` i `Toggle with text`) w rozmiarach `sm` (36×20px) i `md` (44×24px) oraz stanach `Default`, `Hover`, `Focused`, `Disabled` (`Off` / `On`), z interaktywnymi paskami `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne `<input type="checkbox" role="switch">`, klasy `.toggle-input`, `.toggle-sm`, `.toggle-md` w `@layer components` (`src/styles/components.css`) oraz rejestracja w `src/main.js`.

- **`base-components/tooltips.html`**
  - **Opis:** Podpowiedzi (`Simple tooltips` i `Rich tooltips`) w 7 wariantach położenia strzałki (`None`, `Bottom center`, `Bottom left`, `Bottom right`, `Top center`, `Left`, `Right`) wraz z podglądem z wyzwalaczem `?` oraz interaktywnymi paskami `Working example`.
  - **Status:** **Gotowe do użycia** — klasy `.tooltip-box`, `.tooltip-rich`, `.tooltip-arrow*`, `.tooltip-wrap`, `.tooltip-trigger-btn` w `@layer components` (`src/styles/components.css`) oraz rejestracja w `src/main.js`.

- **`base-components/video-players.html`**
  - **Opis:** Odtwarzacze wideo w 3 rozmiarach (`sm`, `md`, `lg`) i 2 stanach (`Paused`, `Playing (scrubbed)` z podglądem miniatury na osi czasu) oraz interaktywny `Working example` z obsługą Play/Pause, przewijania osi czasu, wyciszenia i zmiany prędkości (`1x` / `1.5x` / `2x`).
  - **Status:** **Gotowe do użycia** — klasy `.video-player`, `.video-overlay-play`, `.video-controls`, `.video-scrubber` w `@layer components` (`src/styles/components.css`), obsługa `data-demo-video*` i rejestracja w `src/main.js`.

---

## Shared Assets

- **`shared-assets/banners.html`**
  - **Opis:** Banery w 4 wariantach funkcjonalnych (`Email capture`, `Announcement`, `Cookie consent`, `Slim announcement`), każdy w wersji `Default` (jasnej) i `Brand` (gradient) oraz w układach `Desktop (full-width)` i `Mobile (stacked)`. Każda grupa posiada interaktywny `Working example` z obsługą formularza, akcji i zamykania/przywracania banera.
  - **Status:** **Gotowe do użycia** — klasy `.banner*` w `@layer components` (`src/styles/components.css`), obsługa `data-demo-banner*` i rejestracja w `src/main.js` w sekcji `Shared Assets`.

- **`shared-assets/background-patterns.html`** (+ `background-overlay.html`, `public/assets/background-patterns/`, `public/assets/background-patterns-decorative/`)
  - **Opis:** Sekcja podzielona na 2 taby w podglądzie: `Background Patterns` (katalog **28 wzorów tła SVG**: `Full-width patterns` — `Grid`, `Grid check`, `Grid dot`, `Tech grid` w rozmiarach `sm`/`md` dla `Desktop` i `Mobile` oraz `Decorative patterns` — `Circles`, `Squares`, `Grid`, `Grid dot` w rozmiarach `sm`/`md`/`lg`) oraz `Background overlay` (5 wariantów przyciemnienia/rozmycia tła: `Default`, `Subtle`, `Heavy`, `Solid`, `Light` z interaktywnym oknem modalnym).
  - **Status:** **Gotowe do użycia** — wyekstrahowane zasoby SVG w `public/assets/background-patterns*`, klasy `.bg-overlay*` w `@layer components` (`src/styles/components.css`), obsługa `data-demo-bg-src` / `data-demo-overlay-*` oraz 2 taby w `src/main.js`.

- **`shared-assets/login-signup-pages.html`** (+ `login-signup-pages.signup.html`, `login-signup-pages.forgot-password.html`, `login-signup-pages.email-verification.html`)
  - **Opis:** Kompletny zestaw stron uwierzytelniania podzielony na 4 taby: `Log in` (proste formularze, logowanie społecznościowe/passwordless, układ split-screen z opinią i zdjęciem), `Sign up` (rejestracja z walidacją hasła, social sign-up, split-screen z testimonialem oraz wieloetapowym onboardingiem), `Forgot password` (4-krokowy proces resetowania hasła) oraz `Email verification` (link weryfikacyjny, 4-cyfrowy kod OTP i potwierdzenie). Każdy tab zawiera interaktywny `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne formularze z klasami `.input-*`, `.btn*`, `.otp-box` w `@layer components`, realne zdjęcia z `public/assets/avatars-users/`, obsługa walidacji/przepływu (`data-demo-auth-*`, `data-demo-flow-*`) oraz 4 taby w `src/main.js`.

- **`shared-assets/404-pages.html`**
  - **Opis:** Zestaw stron błędu 404 (`Simple & helpful links`, `Centered with decorative grid & link cards`, `Large 404 watermark & site search`, `Split screen 404 pages`) wraz z widokiem mobilnym, wzorami tła z `public/assets/background-patterns-decorative/` oraz interaktywnym `Working example` z wyszukiwarką.
  - **Status:** **Gotowe do użycia** — semantyczne sekcje, klasy `.btn*`, `.input-*`, `.banner-icon-modern` w `@layer components` oraz rejestracja w `src/main.js` w sekcji `Shared Assets`.

- **`shared-assets/misc-assets.html`** (+ `misc-assets.screen-mockup.html`, `misc-assets.device-mockups.html`, `misc-assets.section-divider.html`, `public/assets/misc-assets/`)
  - **Opis:** Różne zasoby współdzielone podzielone na 4 taby: `Credit cards` (8 wariantów kart płatniczych + interaktywny konfigurator `Working example`), `Screen mockup` (ekrany 3:2 w wersjach Light/Dark oraz zestawy Desktop+Mobile z prawdziwymi zrzutami dashboardu), `Device mockups` (MacBook Pro 8:5 i iPhone 375×812 w wersjach Light/Dark z podpiętymi ekranami) oraz `Section divider` (`1px` separator sekcji).
  - **Status:** **Gotowe do użycia** — zasoby PNG w `public/assets/misc-assets/`, klasy `.credit-card*` w `@layer components` (`src/styles/components.css`), obsługa `data-demo-card-*` oraz 4 taby w `src/main.js`.

---

## Marketing Components

- **`marketing-components/blog-sections/`** (`blog-page-headers.html`, `blog-cards.html`, `blog-sections.html`, `public/assets/blog-sections/`)
  - **Opis:** Sekcje i komponenty blogowe podzielone na 3 taby: `Blog page headers` (baner featured z filtrem kategorii, sortowaniem i paginacją, nagłówki z newsletterem i wyszukiwarką, układ z bocznym paskiem kategorii oraz podglądy mobilne), `Blog cards` (karty pionowe i poziome w wersjach Clean i Bordered z odznakami, tagami, nakładką glassmorphic oraz karty zapisu do newslettera) i `Blog sections` (sekcje 3-kolumnowe, układy split, asymetryczne featured, siatki 2×2, karuzela ze strzałkami oraz warianty mobilne `375px`).
  - **Status:** **Gotowe do użycia** — semantyczny HTML (`<article>`, `<header>`, `<nav>`, `<aside>`, `<form>`), tokeny z `theme.css`, klasy `.btn*` z `components.css`, ilustracje SVG w `public/assets/blog-sections/`, awatary z `public/assets/avatars-users/` oraz rejestracja w `src/main.js`.

---

## Application Components

- **`application-components/activity-feeds.html`**
  - **Opis:** Komponenty strumienia aktywności (`Activity feeds`) w dwóch rozmiarach awatara (`sm` 32px i `md` 40px) oraz dwóch wariantach łącznika (`Connector: True` dla osi czasu oraz `Connector: False` dla pojedynczych wpisów), obejmujące zaproszenia do zespołu, załączniki PDF, etykiety projektu oraz komentarze, wraz z interaktywną osią czasu (`Working example`) obsługującą oznaczanie jako przeczytane i dodawanie nowych komentarzy.
  - **Status:** **Gotowe do użycia** — semantyczne listy `<ol>`/`<li>`, klasy `.avatar*` i `.badge*` z `components.css`, awatary z `public/assets/avatars-users/`, obsługa `data-demo-activity-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/alerts.html`**
  - **Opis:** Alerty i powiadomienia (`Floating card alerts` oraz `Full-width alerts`) w 6 wariantach kolorystyczno-ikonowych (`Default Modern`, `Brand`, `Gray`, `Error`, `Warning`, `Success`) dla widoków `Desktop` i `Mobile (360px)`, wraz z interaktywnym `Working example` zamykania i przywracania alertu.
  - **Status:** **Gotowe do użycia** — semantyczne role `role="status"` / `role="alert"`, klasy `.btn*` i `.btn-close-x` z `components.css`, ikony `data-icon` z `foundations/icons/`, obsługa `data-demo-banner*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/application-navigation.header.html`** (+ `application-navigation.sidebar.html`)
  - **Opis:** Nawigacja aplikacyjna podzielona na 2 taby: `Header navigation` (prosty nagłówek z akcjami i menu `Account`, dwupoziomowy nagłówek z sub-nawigacją i wyszukiwarką `⌘K` oraz warianty mobilne z szufladą) i `Sidebar navigation` (pasek boczny z paskiem postępu `Used space` i przełącznikiem kont, układ dual-panel z pierścieniem `80%`, wąska szyna ikon, zwijane drzewo `Folders`, grupy ze skrótami zespołów `⌘1`–`⌘4`), wraz z interaktywnymi `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne `<nav>`, `<aside>`, klasy `.input-control`, `.progress-track`, `.dropdown-menu`, `.avatar*`, `.badge*`, obsługa `data-demo-nav-*` i `data-demo-dropdown*` w `src/main.js` oraz 2 taby w grupie `Application Components`.

- **`application-components/breadcrumbs.html`**
  - **Opis:** Ścieżki okruszków (`Breadcrumbs`) w 2 stylach wizualnych (`Text` i `Button`), z 2 rodzajami separatorów (`Chevron` i `Slash`) oraz w 2 gęstościach odstępów (`Default` i `Compact`), wraz z interaktywnym `Working example` z rozwijanym menu poziomów pośrednich (`...`).
  - **Status:** **Gotowe do użycia** — semantyczne `<nav>`/`<ol>`/`<li>`, ikony `data-icon` z `foundations/icons/`, obsługa `data-demo-nav-item` i `data-demo-dropdown` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/calendar.html`**
  - **Opis:** Widoki kalendarza (`Month view`, `Week view`, `Day view & event details`) dla wersji `Desktop` i `Mobile (375px)`, z kolorowymi etykietami wydarzeń, linią bieżącej godziny (`2:20 PM`), panelem szczegółów spotkania (`Product demo`) i grupą awatarów gości, wraz z interaktywnym `Working example` przełączania widoków i dodawania wydarzeń.
  - **Status:** **Gotowe do użycia** — semantyczne `<aside>`, `<form>`, klasy `.btn*`, `.btn-group`, `.badge*`, `.avatar-group`, obsługa `data-demo-calendar-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/card-headers.html`**
  - **Opis:** Nagłówki kart i tabel (`Card headers`) w 2 wariantach (`Text & badge` oraz `Avatar & badge`) dla układów `Desktop` i `Mobile (384px)`, z przyciskami akcji, nowoczesną etykietą `.badge-modern`, awatarem i menu kontekstowym, wraz z interaktywnym `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<section>`, `<article>`, klasy `.btn*`, `.badge*`, `.avatar*`, `.dropdown-menu`, obsługa `data-demo-loading` i `data-demo-dropdown` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/charts.lines-and-bards.html`** (+ `charts.activity-gauages.html`, `charts.pie-charts.html`)
  - **Opis:** Wykresy aplikacyjne podzielone na 3 taby: `Line & bar charts` (wskaźniki tooltipów, 3-seryjne wykresy liniowe `<svg>` i słupkowe skumulowane dla `Desktop` i `Mobile` z 3 wariantami legendy oraz osiami `Active users` / `Month`), `Activity gauges` (koncentryczne pierścienie postępu `<svg>` w 4 rozmiarach `xs`–`lg` i 3 układach legendy) oraz `Pie charts` (6-segmentowe wykresy pierścieniowe `<svg>` w 5 rozmiarach `xxs`–`lg`). Każdy tab zawiera interaktywny `Working example`.
  - **Status:** **Gotowe do użycia** — wektorowe `<svg>` z tokenami `theme.css`, klasy `.btn-group` z `components.css`, obsługa `data-demo-chart-*`, `data-demo-gauge-*` i `data-demo-pie-*` w `src/main.js` oraz 3 taby w grupie `Application Components`.

- **`application-components/code-snippets.html`**
  - **Opis:** Komponent bloku kodu (`Code snippets`) z numeracją linii, podświetlaniem składni, przyciskiem rozwijania/zwijania szerokości (`max-w-[720px]` ↔ `max-w-full`) oraz przyciskiem kopiowania do schowka (`command="--copy"`), wraz z interaktywnym `Working example` umożliwiającym przełączanie języków (`Mongoose`, `Tailwind v4`, `HTML`) i ukrywanie numerów linii.
  - **Status:** **Gotowe do użycia** — semantyczne `<pre>`/`<code>`, token `--font-mono` w `theme.css`, Invoker Commands `--copy` z fallbackiem w `src/main.js` i komunikacją `role="status"` oraz rejestracja w grupie `Application Components`.

- **`application-components/command-menus.html`**
  - **Opis:** Palety poleceń (`Command menus` / `⌘K` / `⌘/`) podzielone na 4 warianty prezentacyjne (`Compact menus`, `Stacked menus`, `Split preview menus` dla użytkowników i integracji, `Search & empty states`) oraz interaktywny `Working example` z filtrowaniem wyszukiwania na żywo, nawigacją klawiaturą (`↑`/`↓`/`Enter`), panelem podglądu oraz natywnym oknem modalnym `<dialog closedby="any">`.
  - **Status:** **Gotowe do użycia** — klasy `.command-menu`, `.command-search`, `.command-item`, `.command-kbd`, `.command-dialog` w `src/styles/components.css`, obsługa `data-demo-cmd-*` i `⌘K` w `src/main.js`, awatary z `public/assets/avatars-users/` oraz ikony aplikacji z `public/assets/misc-icons/app-icons/`.

- **`application-components/content-dividers.html`**
  - **Opis:** Separatory treści (`Content dividers`) w 6 wariantach wyśrodkowanych (`Title`, `Label`, `Button`, `Button · Icon only`, `Button group · Text`, `Button group · Icon`) oraz interaktywny `Working example` z listą powiadomień, filtrowaniem statusu (`View all` / `Active` / `Inactive`), dodawaniem wpisów, paginacją (`Today` / `Yesterday`) i resetem.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<ul>`/`<li>`, klasy `.btn*`, `.btn-group*` i `.badge*` z `components.css`, ikony `data-icon` z `foundations/icons/`, obsługa `data-demo-divider-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/date-pickers.html`**
  - **Opis:** Selektory dat (`Date pickers`) w wariantach `Dual date range` (z panelem presetów `Today`–`All time` i dwoma kalendarzami), `Compact range` (jednomiesięczny zakres z inline presetami), `Single date` (z przyciskiem `Today`), kartami prezentacyjnymi na ciemnym tle oraz interaktywnym `Working example` (zakres i pojedyncza data, nawigacja po miesiącach, klikalny wybór dni, presety, `Cancel`/`Apply`/`Reset` i natywny `[popover]`).
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<nav>`, `<aside>`, `role="grid"`, klasy `.btn*` i `.input-control` z `components.css`, obsługa `data-demo-dp-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/empty-states.html`** (+ `empty-states.notes.html`)
  - **Opis:** Stany puste (`Empty states`) w 3 wariantach wizualnych (`Modern icon`, `Concentric rings`, `Folder illustration`) i 3 rozmiarach (`sm`, `md`, `lg`), interaktywny `Working example` (filtrowanie projektów na żywo, przełącznik stylu i rozmiaru, `Clear search`, `+ New project`, `Reset`) oraz zakładka `Notes` z wytycznymi UX i przykładami złych/dobrych stanów pustych.
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<nav>`, `<section>`, `<article>`, klasy `.btn*`, `.btn-group*`, `.input-control` i `.badge*` z `components.css`, wektorowe `<svg>` z unikalnymi `id`, zasoby w `public/assets/empty-states/`, obsługa `data-demo-empty-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/file-upload.html`**
  - **Opis:** Komponent przesyłania plików (`File upload`) w wariantach `Wide (512px)` oraz `Compact (320px)` (pusty dropzone oraz dropzone z kolejką plików `PDF`/`MP4`/`FIG` w stanach `Complete` i `Uploading...`), wraz z interaktywnym `Working example` obsługującym prawdziwy wybór plików (`<input type="file">`), drag-and-drop, symulację postępu, zmianę szerokości, usuwanie i reset kolejki.
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<nav>`, `<section>`, `<ul>`/`<li>`, natywne `<progress>` i `<input type="file">`, klasy `.file-dropzone`, `.file-upload-card` i `.file-upload-progress` w `components.css`, obsługa `data-demo-upload-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/inline-ctas.html`**
  - **Opis:** Karty `Inline CTAs` w wariantach `Desktop (768px)` i `Mobile (320px)`: powiadomienia z obrazem i proste (`Dismiss` / `Changelog`), zapis do aktualizacji e-mail, karta zmiany planu (`Basic plan`), lista funkcji przy aktualizacji planu, karta metody płatności (`Visa`) oraz najnowsza faktura `PDF` (`Download` / `View`), wraz z interaktywnym `Working example` (ukrywanie/przywracanie banera, walidacja e-mail i edycja karty płatniczej).
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<nav>`, `<section>`, `<article>`, `<form>`, `<ul>`/`<li>`, klasy `.btn*`, `.btn-group*`, `.input-control` i `.featured-icon` z `components.css`, ikony `data-icon`, obsługa `data-demo-cta-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/loading-indicators.html`**
  - **Opis:** Wskaźniki ładowania (`Loading indicators`) w 3 wariantach (`Line simple`, `Circle`, `Dot circle`) i 4 rozmiarach (`sm` 32px, `md` 48px, `lg` 56px, `xl` 64px) wraz z opcjonalną etykietą `Submitting...`, oraz interaktywny `Working example` z przełącznikiem wariantu i rozmiaru, ukrywaniem etykiety, pauzą, symulacją 2-sekundowego ładowania (`role="status"`) i przyciskiem `data-demo-loading`.
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<nav>`, `<section>`, wektorowe `<svg>` z klasą `.loading-spinner` w `src/styles/components.css` (obsługa `prefers-reduced-motion: reduce`), obsługa `data-demo-loader-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/messaging.html`**
  - **Opis:** Komponenty wiadomości (`Messaging`) w układzie przychodzących (`Phoenix Baker`) i wychodzących (`You`) dymków: wiadomości tekstowe, wiadomości z reakcjami emoji, załączniki plików (`JPG`/`PDF`) z opcjonalnymi reakcjami oraz wskaźnik pisania (`Typing indicator`), wraz z interaktywnym `Working example` obsługującym przełączanie reakcji, wskaźnik pisania i wysyłanie nowych wiadomości.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, `<form>`, klasy `.avatar*`, `.input-control` i `.btn*` z `components.css`, awatary z `public/assets/avatars-users/`, obsługa `data-demo-chat-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/metrics.html`**
  - **Opis:** Karty metryk (`Metrics`) w rozmiarach `Standard (384px)` i `Compact (320px)`: proste karty KPI, warianty z ikonami (`Light outline` i `Modern`), wskaźniki trendu oraz karty z wektorowymi wykresami `<svg>` (sparkline z markerem, wykres warstwowy, falista linia trendu, karta z nagłówkiem), wraz z interaktywnym `Working example` przełączającym zakres czasu (`24h`–`12m`) i kierunek trendu.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, wektorowe `<svg>` z unikalnymi `id`, klasy `.btn-group*` i `.dropdown-menu` z `components.css`, obsługa `data-demo-metrics-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/modals.html`**
  - **Opis:** Okna modalne (`Modals`) w 3 grupach: potwierdzenia i alerty (`Blog post published`, `Unsaved changes`, `Delete blog post` dla `Desktop` i `Mobile`), układy poziome z polem wyboru `Don’t show again` oraz okna uwierzytelniania (`Log in`, `Sign up`, `Create an account`), wraz z interaktywnym `Working example` opartym na natywnym `<dialog closedby="any">`.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, `<dialog>`, klasy `.btn*`, `.btn-social*`, `.checkbox-input` i `.input-control` z `components.css`, ikony z `public/assets/misc-icons/social-icons/`, obsługa `data-demo-modal-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/page-headers.html`**
  - **Opis:** Nagłówki stron (`Page headers`) w wariantach `Desktop` i `Mobile`: proste (`Simple`), z awatarem (`With avatar`) oraz z banerem gradientowym (`With banner`: prosty, z zachodzącym awatarem i odznaką weryfikacji, wyśrodkowany i wyśrodkowany z awatarem), wraz z interaktywnym `Working example` przełączającym warianty, okruszki i pasek wyszukiwania.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, klasy `.btn*`, `.input-control` i `.avatar*` z `components.css`, ikony `data-icon`, obsługa `data-demo-page-header-scope` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/pagination.html`** (+ `pagination.carousels.html`)
  - **Opis:** Paginacja (`Pagination`) w 3 grupach: `Page & card` (kształt kwadratowy i okrągły + układ mobilny), `Minimal` (z selektorem liczby wierszy) oraz `Button group` (`.btn-group .btn-group-sm`), plus osobny tab `Carousels` (`pagination.carousels.html`) ze wskaźnikami `Dot`/`Line` (unframed/framed) i kartami karuzeli, oraz interaktywne `Working example` dla obu widoków.
  - **Status:** **Gotowe do użycia** — semantyczne `<header>`, `<nav>`, `<section>`, klasy `.btn*`, `.btn-group*`, `.select-trigger` z `components.css`, obsługa `data-demo-pagination-scope` i `data-demo-carousel-scope` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/progress-steps.html`**
  - **Opis:** Kroki postępu (`Progress steps`) w 4 wariantach: `Icons · Horizontal` (`Dot` i `Featured icon`), `Icons · Vertical`, `Minimal` (`Step X of Y` i połączone kropki) oraz `Text with lines`, wraz z interaktywnym `Working example` obsługującym nawigację między krokami i przełączanie stylu.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, `<ol>`/`<li>`, `aria-current="step"`, klasy `.btn*` z `components.css`, obsługa `data-demo-progress-scope` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/section-footers.html`**
  - **Opis:** Stopki sekcji (`Section footers`) w wersjach bez wcięcia (`Unpadded`) i wewnątrzkartowych (`Card-padded`) dla szerokości `Desktop (1216px)` i `Compact (688px)` — z opcjonalną grupą przycisków zakresu czasu (`12 months`, `30 days`, `7 days`, `+ Custom`), linkiem `Learn more` oraz akcjami `Secondary`/`Primary`, wraz z interaktywnym `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, `<footer>`, klasy `.btn*` i `.btn-group*` z `components.css`, obsługa `data-demo-section-footer-scope` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/section-headers.html`**
  - **Opis:** Nagłówki sekcji (`Section headers`) w wariantach `Actions`, `Search` (`⌘K`) oraz `Button group` dla układów `Desktop` i `Mobile (320px)`, wersje z poziomym paskiem zakładek (`With tabs` / mobilny `.select-trigger`) oraz kompaktowe etykiety sekcji (`Section labels` w rozmiarach `sm` i `md` z `*`, ikoną pomocy i akcjami linkowymi), wraz z interaktywnym `Working example`.
  - **Status:** **Gotowe do użycia** — semantyczny `<header>`, `<nav>`, `<section>`, klasy `.btn*`, `.btn-group*`, `.input-control`, `.badge*`, `.select-trigger` z `components.css`, obsługa `data-demo-section-header-scope` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/slideout-menus.html`**
  - **Opis:** Szuflady boczne (`Slideout menus`) podzielone na 4 grupy prezentacyjne (`General, filters & team drawers`, `Profile, messaging & activity drawers`, `Billing, plans & checkout drawers`, `Workspace, files, notifications & event drawers`) obejmujące m.in. filtry, listę zespołu, etykiety projektu, profil freelancera, skrzynkę wiadomości, czat grupowy, metody i szczegóły płatności, zmianę planu, podsumowanie zamówienia, przesyłanie plików, ustawienia projektu, preferencje powiadomień oraz szczegóły wydarzenia, wraz z interaktywnym `Working example` opartym na natywnym `<dialog closedby="any">`.
  - **Status:** **Gotowe do użycia** — semantyczny HTML (`<dialog>`, `<article>`, `<dl>`, `<progress>`, `<ul>`/`<li>`), klasy `.btn*`, `.btn-group*`, `.badge*`, `.avatar*`, `.input-control`, `.checkbox-input`, `.radio-input`, `.file-dropzone` z `components.css`, awatary z `public/assets/avatars-users/`, obsługa `data-demo-slideout-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/tables.html`** (+ `tables.cells.html`, `tables.empty.html`, `tables.notes.html`, `public/assets/tables/`)
  - **Opis:** Komponenty tabel danych podzielone na 4 taby w podglądzie: `Tables` (`Team members`, `Customers`, `Invoices`, `Files uploaded` oraz interaktywny `Working example` z wyszukiwaniem, filtrem statusu, sortowaniem kolumn i masowym usuwaniem), `Table cells` (zestaw prymitywów komórek: nagłówki, tekst, awatary, pliki, karty płatnicze, etykiety, waluty z trendem, grupy awatarów, paski postępu, oceny i akcje), `Empty states` (stany puste wyszukiwania, braku danych i błędu z opisem UX) oraz `Notes` (wytyczne projektowania tabel z wyekstrahowanymi ilustracjami).
  - **Status:** **Gotowe do użycia** — semantyczny HTML (`<table>`, `<thead>`, `<tbody>`, `<figure>`), klasy `.btn*`, `.btn-group*`, `.badge*`, `.avatar*`, `.avatar-group*`, `.checkbox-input`, `.input-control` z `components.css`, obrazy w `public/assets/tables/`, obsługa `data-demo-table-*` w `src/main.js` oraz 4 taby w grupie `Application Components`.

- **`application-components/tabs.horizontal.html`** (+ `tabs.vertical.html`)
  - **Opis:** Zakładki (`Tabs`) podzielone na 2 taby w podglądzie: `Horizontal` (`Button gray`, `Underline`, `Button white`, `Button minimal` w rozmiarach `sm` i `md`, w układach `Default`, `Full width` oraz mobilnym `.select-trigger`) i `Vertical` (`Button gray`, `Line`, `Button white`, `Button minimal` w rozmiarach `sm` i `md` wraz z mobilnym `.select-trigger`), z interaktywnymi `Working example` pod każdą grupą i pełnymi panelami `role="tabpanel"` (`hidden="until-found"`).
  - **Status:** **Gotowe do użycia** — semantyczny HTML (`role="tablist"`, `role="tab"`, `role="tabpanel"`), klasy `.badge*`, `.btn-group*`, `.select-trigger` z `components.css`, nawigacja klawiaturą (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`), obsługa `beforematch` i `data-demo-tabs-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

- **`application-components/tree-views.html`**
  - **Opis:** Widoki drzewa (`Tree views`) w rozmiarach `sm` (`px-2 py-1.5`, ikony `16px`) i `md` (`p-2`, ikony `20px`) oraz dwóch konfiguracjach: `Minimal` (same strzałki i etykiety) i `Full` (checkboxy z trzema stanami, ikony folderów/plików/załączników, awatary użytkowników, linie prowadzące oraz uchwyty przeciągania), uzupełnione o interaktywny `Working example` z przełącznikami rozmiaru/opcji, kaskadowym zaznaczaniem, nawigacją klawiaturą i przeciąganiem wierszy.
  - **Status:** **Gotowe do użycia** — semantyczny HTML (`role="tree"`, `role="treeitem"`, `role="group"`), ikony `data-icon` z `foundations/icons/`, awatary z `public/assets/avatars-users/`, klasy `.badge*`, `.btn*` i `.btn-group*` z `components.css`, obsługa `data-demo-tree-*` w `src/main.js` oraz rejestracja w grupie `Application Components`.

---

## Foundations

- **`foundations/colors.html`** (+ `colors.notes.html`)
  - **Opis:** Paleta kolorów oparta na domyślnych skalach Tailwind CSS v4.2 oraz skali `Brand` (`#F9F5FF`–`#2C1C5F`) i `Error/Red` wraz z kontrastami WCAG 2.2. Notatki zalecają trzymanie się spójnych tokenów kolorystycznych i weryfikację kontrastu tekstu.
  - **Status:** **Gotowe jako referencja tokenów** (wartości przeniesione do `theme.css`; sam plik HTML ma sztywną szerokość `w-[2848px]`).

- **`foundations/colors.gradients.html`**
  - **Opis:** Zestaw gotowych gradientów liniowych (`bg-gradient-to-*`, `bg-linear-*`, `from-*`, `to-*`) w podziale na odcienie. Brak dedykowanego pliku `*.notes.html`.
  - **Status:** **Gotowe jako referencja klas** (do użycia bezpośrednio w Tailwind v4; eksport zawiera 123× `size-` i 132× `absolute`).

- **`foundations/typography.html`** (+ `typography.notes.html`)
  - **Opis:** Skala typograficzna dla kroju `Inter` (wagi 400–700): style `Display 2xl`–`xs` (72px–24px, tracking `-2%`) dla nagłówków `H1`–`H6` oraz `Text xl`–`xs` (20px–12px) dla treści UI i body. Notatki podkreślają rozdzielenie stylów Display od Text oraz czytelność akapitów.
  - **Status:** **Gotowe jako referencja tokenów** (skala zapisana w `theme.css`; plik HTML używa `<div>` zamiast `<h1>`–`<h6>`/`<p>`).

- **`foundations/spacing-radius-grids.html`** (+ `spacing-radius-grids.radius.html`, `spacing-radius-grids.containers.html`, `spacing-radius-grids.grid-layouts.html`, `spacing-radius-grids.notes.html`)
  - **Opis:** Podzielone na taby: system odstępów oparty na miękkiej siatce `4px` (`0.25rem`), skala zaokrągleń `radius-none`–`radius-full`, semantyczne odstępy i szerokości kontenerów (`1280px` desktop, `720px` dla akapitów) oraz siatki responsywne (Desktop `1280px`, Tablet `768px`, Mobile `375px`, układy kontenerowe).
  - **Status:** **Gotowe jako referencja tokenów** (tokeny w `theme.css`; sekcja rozbita na osobne taby w podglądzie).

- **`foundations/effect-styles.html`** (+ `effect-styles.focus_rings.html`, `effect-styles.blurs.html`, `effect-styles.notes.html`)
  - **Opis:** Definicje 7 poziomów cieni (`shadow-xs` do `shadow-3xl`), pierścieni fokusu (`focus-ring`, `focus-ring-error` wraz z wariantami `shadow-xs`/`sm` i `skeumorphic`) oraz rozmyć tła (`backdrop-blur-sm` do `xl` w wersjach `light` i `dark`).
  - **Status:** **Gotowe do użycia** — scalone wielowarstwowe cienie i pierścienie fokusu w CSS, podpięte obrazy tła i dokumentacji oraz dodane taby w podglądzie.

- **`foundations/icons.html`** (+ `icons.notes.html`, `foundations/icons/<kategoria>/*.svg`)
  - **Opis:** Katalog **1 173 ikon SVG** podzielonych na 19 kategorii (m.in. `Alerts & feedback`, `Arrows`, `General`, `Security`). Każda ikona to osobny plik `.svg` (`24×24`, `stroke="currentColor"`) w `foundations/icons/<kategoria>/`, obsługiwany w repozytorium przez atrybut `data-icon="<kategoria>/<nazwa>"` (`src/icons.js`).
  - **Status:** **Gotowe do użycia** — wyekstrahowane czyste pliki `.svg` oraz responsywny katalog `icons.html`.

- **`foundations/logos.html`** (+ `logos.notes.html`, `public/assets/logos/default/`, `public/assets/logos/badge/`, `public/assets/logos-press/`)
  - **Opis:** Katalog **191 logotypów SVG** w 3 kategoriach: 90 logotypów firmowych Default i 90 wariantów Badge (wyodrębnionych do osobnych plików `.svg` z `foundations/Company logo.svg`) oraz 11 logotypów prasowych (m.in. `Bloomberg`, `Forbes`, `TechCrunch`, `The New York Times`, `Wired`). W `logos.notes.html` opisano style wypełnień obrazkowych w Figmie, podmianę placeholderów oraz optyczne skalowanie logotypów.
  - **Status:** **Gotowe do użycia** — wyekstrahowane 191 osobnych plików SVG, responsywny katalog w siatce na wzór `icons.html` oraz pełna dokumentacja z obrazami.

- **`foundations/misc-icons.html`** (+ `misc-icons.miscellaneous.html`, `misc-icons.social.html`, `misc-icons.integration.html`, `misc-icons.cursors.html`, `misc-icons.country-flags.html`, `misc-icons.payment-methods.html`, `misc-icons.app.html`, `public/assets/misc-icons/`)
  - **Opis:** Katalog **827 unikalnych ikon SVG** (po deduplikacji rozmiarów i wariantów oraz nadaniu semantycznych nazw) podzielony na 8 zakładek w podglądzie: `Featured icons` (185), `Miscellaneous icons` (17), `Social icons` (34), `Integration icons` (16), `Cursors` (29), `Country flag icons` (260), `Payment method icons` (56) oraz `App icons` (230). Każda ikona jest wyodrębniona jako osobny plik `.svg` w `public/assets/misc-icons/<kategoria>/`.
  - **Status:** **Gotowe do użycia** — wyekstrahowane pojedyncze pliki SVG oraz 8 responsywnych zakładek katalogu.

---

## Uwagi wspólne do wszystkich `*.notes.html`
- Zawierają 79 obrazków `<img>` (`https://placehold.co/...`) bez atrybutu `alt` oraz zduplikowane nagłówki/stopki z Figmy. Służą wyłącznie jako dokumentacja kontekstowa w podglądzie.
