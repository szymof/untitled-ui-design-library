# Plan audytu i wyrównania komponentów Astro/Vue względem referencyjnego HTML (`UNTILTED_HTML`)

Ten dokument definiuje kompletny, powtarzalny proces **audytu (kod + przeglądarka na żywo)**, **orkiestrowanych poprawek z niezależną weryfikacją (maksymalnie 2 sprawdzenia na komponent)** oraz **raportowania końcowego**, aby komponenty `.astro`/`.vue` i ich strony dokumentacyjne osiągnęły pełny parytet wizualny, stanowy i funkcjonalny względem referencyjnych plików HTML.

---

## 1. Kontekst, cel i lekcja z poprzedniego audytu

### Cel główny
Doprowadzenie wszystkich komponentów `.astro`/`.vue` oraz ich podstron dokumentacyjnych (wraz z bogatymi sekcjami **Working Example**) do pełnego parytetu wizualnego, stanowego i funkcjonalnego względem referencyjnych plików HTML:
- `base-components/*.html`
- `application-components/*.html`
- `shared-assets/*.html`
- `marketing-components/**/*.html`
- `foundations/*.html`

oraz ich interaktywnej logiki z `src/main.js` (4 550 linii) i współdzielonych stylów `src/styles/components/*.css`.

### Dlaczego wcześniejszy `COMPONENT_HTML_DIFF_AUDIT.md` (61/61) nie wystarczył
- Był **statycznym przeglądem kodu** bez porównania obu aplikacji na żywo w przeglądarce.
- Nie weryfikował **pełnych macierzy stanów** (`hover`, `focus-visible`, `active`, `disabled`, `loading`, `indeterminate`, przełączników widoków) ani bogactwa sekcji **Working Example** z `src/main.js` (ok. **37,6 tys. linii** referencyjnego HTML vs **~3,7 tys. linii** stron `.astro`).
- Nie wykrywał błędów wynikających z niezgodnej hierarchii DOM względem selektorów CSS lub brakujących interakcji wykonywanych wyłącznie po stronie klienta.

### Kanoniczne przykłady zgłoszonych regresji (punkt odniesienia dla audytu i Fali 0)

| # | Komponent | Pliki referencyjne | Pliki docelowe (Astro/Vue) | Zdiagnozowana przyczyna / brakujące funkcje |
| --- | --- | --- | --- | --- |
| 1 | **Tree View** | `application-components/tree-views.html` + `src/main.js` (linie 4227–4550) | `src/components/application/TreeView.vue`, `src/pages/application-components/tree-views.astro`, `src/styles/components/data-display.css` | **Przyczyna utraty zaokrąglenia pionowej linii przy ostatnim dziecku:** w `src/styles/components/data-display.css` (linia 30) selektor `[data-tree-rich="true"] [data-tree-item]:last-child > [data-tree-row] > [data-tree-guide="branch"]::before` wymaga, aby `[data-tree-guide]` był **bezpośrednim dzieckiem** `[data-tree-row]`, podczas gdy `TreeView.vue` (linie 79–87) renderuje `<span data-tree-guide=...>` jako rodzeństwo przed `<label data-tree-row>`. Dodatkowo brak pełnych wariantów `sm`/`md` (minimal vs full), checkboxów z propagacją `indeterminate`, drag handles oraz kontrolek Working Example. |
| 2 | **Line & Bar Charts** | `application-components/charts.lines-and-bards.html`, `charts.activity-gauages.html`, `charts.pie-charts.html` | `src/components/application/Charts.vue`, `src/pages/application-components/charts.astro` | Brak tooltipów na hover, brak wykresu liniowego w trybie `line-bar`, brak wskaźników crosshair, brak pełnych wariantów desktop/mobile oraz dynamicznego ukrywania serii z przeliczaniem sum i zaokrągleń `rounded-t-sm` na najwyższym widocznym segmencie słupka. |
| 3 | **Date Picker** | `application-components/date-pickers.html` + `src/main.js` (linie 2073–2387, m.in. `syncDemoDatePickerRangeHighlight`) | `src/components/application/DatePicker.vue`, `src/pages/application-components/date-pickers.astro` | Brak efektu hover (podglądu zaznaczenia zakresu dni podczas najeżdżania przed wyborem daty końcowej), brak widoku dwumiesięcznego (dual-month), brak statycznej macierzy wariantów i pełnych kontrolek Working Example. |
| 4 | **Calendar** | `application-components/calendar.html` | `src/components/application/Calendar.vue`, `src/pages/application-components/calendar.astro` | Brak linii bieżącej godziny (`2:20 PM` / current-time indicator) w widoku tygodniowym (`week`) — obecnie występuje tylko w widoku dziennym (`day`). Do pełnej weryfikacji również pozostałe stany, interakcje i warianty widoku. |

---

## 2. Środowisko porównawcze (Dual-Server Live Browser Setup)

Podczas Fazy 1 (audyt) i Fazy 2 (weryfikacja poprawek) działają równolegle dwa lokalne serwery deweloperskie (uruchamiane jako procesy w tle / demony):

| Rola | Komenda uruchomienia | Bazowy URL | Schemat nawigacji | Przełączanie zakładek |
| --- | --- | --- | --- | --- |
| **Referencja HTML (legacy Vite)** | `npx vite --port 5173` | `http://localhost:5173` | `http://localhost:5173/#/<route-id>` (np. `http://localhost:5173/#/tree-views`, `http://localhost:5173/#/charts`) | Kliknięcie `[data-tab="<tab-id>"]` w `#page-tabs` |
| **Wersja docelowa (Astro + Vue 3)** | `npx astro dev --port 4321` (lub `npm run dev`) | `http://localhost:4321` | `http://localhost:4321/<grupa>/<route-id>/` zgodnie z `src/data/navigation.ts` (np. `http://localhost:4321/application-components/tree-views/`) | Kliknięcie przycisku `[role="tab"]` sterującego panelem `#panel-<tab-id>` |

### Zasady porównywania w przeglądarce
- **Skalowanie w legacy Vite (`applyFitScale`):** `src/main.js` skaluje kontener `#preview-root` (`width: 2400px`) za pomocą transformacji CSS `scale(...)`. Porównanie wizualne dotyczy wierności **samych komponentów** (geometria, proporcje, stany, kolory, obramowania, ikony, typografia, interakcje i Working Example), a nie celowo różnego layoutu zewnętrznego shella dokumentacji (`index.html` vs `DocsLayout.astro`).
- **Oba serwery dzielą CSS:** `src/styles/main.css` i `src/styles/components/*.css` są używane zarówno przez Vite, jak i Astro — patrz sekcja 8.
- **Bramka techniczna po każdej poprawce:** `npm run build` (wykonuje `astro check && astro build`).

---

## 3. Struktura plików roboczych i raportowych (`docs/parity-audit/`)

Podczas wykonywania procesu (nie w momencie tworzenia niniejszego planu) powstaną 4 dedykowane pliki:

| Plik | Rola | Kiedy aktualizowany |
| --- | --- | --- |
| `docs/parity-audit/AUDIT_DIFFS.md` | Pełny rejestr rozbieżności z Fazy 1, pogrupowany wg fal i komponentów. | Po Fazie 1 (tworzenie) oraz po każdej próbie w Fazie 2 (aktualizacja statusu). |
| `docs/parity-audit/UNRESOLVED_ISSUES.md` | Osobny rejestr komponentów/defektów, które po **2. sprawdzeniu** weryfikatora nadal nie przeszły weryfikacji (`FAIL`). | Po nieudanej Weryfikacji #2 w Fazie 2. |
| `docs/parity-audit/FINAL_REPORT.md` | Raport końcowy podsumowujący cały przebieg, metryki, status 4 zgłoszonych regresji i dalsze kroki. | W Fazie 3 po zakończeniu wszystkich fal. |
| `docs/parity-audit/STATE.json` | Lekki plik stanu maszyny orkiestratora (aktualna fala, kolejka, status per komponent, licznik prób `0..2`, timestamp). Umożliwia bezstratne wznawianie między sesjami lub po `/compact`. | Po zakończeniu Fazy 1 i po każdym przejściu stanu komponentu w Fazie 2. |

### Szablon wpisu w `docs/parity-audit/AUDIT_DIFFS.md`

```markdown
#### [PARITY-<MOD>-<NN>] <Zwięzły opis rozbieżności>
- **Priorytet:** Blocker | Major | Minor
- **Kategoria:** Visual | State | Hover-Focus | Working-Example | Variant-Missing | A11y
- **Status:** [ ] Do naprawy | [x] Naprawione (próba 1) | [x] Naprawione (próba 2) | [!] Nierozwiązane -> UNRESOLVED_ISSUES.md
- **Pliki referencyjne:** `<ścieżka>.html` (linie X–Y), `src/main.js` (linie A–B)
- **Pliki docelowe:** `src/components/...`, `src/pages/...`, `src/styles/components/...`
- **Stan w HTML (oczekiwany):** <dokładny opis wyglądu, stanu i zachowania>
- **Stan w Astro/Vue (aktualny):** <dokładny opis rozbieżności lub braku>
- **Scenariusz weryfikacji w przeglądarce:** <krok po kroku: akcja użytkownika + oczekiwany rezultat na obu URL-ach>
```

### Szablon wpisu w `docs/parity-audit/UNRESOLVED_ISSUES.md`

```markdown
## [<route-id>] <Nazwa komponentu>
- **ID defektów:** `PARITY-...`, `PARITY-...`
- **Data eskalacji:** YYYY-MM-DD HH:MM
- **Próba 1 (Fixer):** <co zmieniono i jakie pliki zmodyfikowano>
- **Wynik Weryfikacji #1 (Verifier):** `FAIL` — <konkretne objawy i niespełnione kryteria>
- **Próba 2 (Fixer):** <co zmieniono i jakie pliki zmodyfikowano>
- **Wynik Weryfikacji #2 (Verifier):** `FAIL` — <konkretne objawy i niespełnione kryteria>
- **Aktualna rozbieżność w przeglądarce:** <porównanie HTML :5173 vs Astro :4321>
- **Zmodyfikowane pliki:** `<lista plików>`
- **Hipoteza przyczyny źródłowej i sugestia do późniejszego powrotu:** <analiza + rekomendowany kierunek>
```

### Przykładowa struktura `docs/parity-audit/STATE.json`

```json
{
  "updatedAt": "2026-12-28T22:00:00+01:00",
  "currentWave": 0,
  "components": {
    "tree-views": {
      "wave": 0,
      "status": "pending",
      "attempts": 0,
      "diffIds": [],
      "modifiedFiles": []
    }
  }
}
```

Dozwolone wartości `status`: `pending` | `ok_no_fix` | `fixing` | `verifying` | `fixed_attempt_1` | `fixed_attempt_2` | `unresolved`.

---

## 4. Pełna inwentaryzacja i podział na fale (Fale 0–5)

Wszystkie **48 stron komponentów + 7 stron Foundations = 55 stron** z `src/data/navigation.ts` i `src/main.js` (`ROUTES`).

### Fala 0 — Priorytetowe regresje (pilotaż i walidacja procesu, 4 strony)

| ID | Plik(i) HTML referencyjne | URL Vite | URL Astro | Komponent(y) + strona `.astro` | Zakładki |
| --- | --- | --- | --- | --- | --- |
| `tree-views` | `application-components/tree-views.html` | `/#/tree-views` | `/application-components/tree-views/` | `TreeView.vue`, `pages/application-components/tree-views.astro` | — |
| `charts` | `application-components/charts.lines-and-bards.html`, `charts.activity-gauages.html`, `charts.pie-charts.html` | `/#/charts` | `/application-components/charts/` | `Charts.vue`, `pages/application-components/charts.astro` | `line-bar-charts`, `activity-gauges`, `pie-charts` |
| `date-pickers` | `application-components/date-pickers.html` | `/#/date-pickers` | `/application-components/date-pickers/` | `DatePicker.vue`, `pages/application-components/date-pickers.astro` | — |
| `calendar` | `application-components/calendar.html` | `/#/calendar` | `/application-components/calendar/` | `Calendar.vue`, `pages/application-components/calendar.astro` | — |

### Fala 1 — Pozostałe interaktywne Application Components `.vue` (9 stron)

| ID | Plik(i) HTML referencyjne | URL Vite | URL Astro | Komponent(y) + strona `.astro` | Zakładki |
| --- | --- | --- | --- | --- | --- |
| `activity-feeds` | `application-components/activity-feeds.html` | `/#/activity-feeds` | `/application-components/activity-feeds/` | `ActivityFeed.vue`, `pages/application-components/activity-feeds.astro` | — |
| `command-menus` | `application-components/command-menus.html` | `/#/command-menus` | `/application-components/command-menus/` | `CommandMenu.vue`, `pages/application-components/command-menus.astro` | — |
| `file-upload` | `application-components/file-upload.html` | `/#/file-upload` | `/application-components/file-upload/` | `FileUpload.vue`, `pages/application-components/file-upload.astro` | — |
| `messaging` | `application-components/messaging.html` | `/#/messaging` | `/application-components/messaging/` | `Messaging.vue`, `pages/application-components/messaging.astro` | — |
| `modals` | `application-components/modals.html` | `/#/modals` | `/application-components/modals/` | `Modal.vue`, `pages/application-components/modals.astro` | — |
| `pagination` | `application-components/pagination.html`, `pagination.carousels.html` | `/#/pagination` | `/application-components/pagination/` | `Pagination.vue`, `pages/application-components/pagination.astro` | `pagination`, `carousels` |
| `slideout-menus` | `application-components/slideout-menus.html`, `slideout-menus.desktop.html`, `slideout-menus.mobile.html` | `/#/slideout-menus` | `/application-components/slideout-menus/` | `SlideoutMenu.vue`, `pages/application-components/slideout-menus.astro` | sprawdź też warianty desktop/mobile |
| `tables` | `application-components/tables.html`, `tables.cells.html`, `tables.empty.html`, `tables.notes.html`, `tables.desktop.html`, `tables.mobile.html` | `/#/tables` | `/application-components/tables/` | `Table.vue`, `pages/application-components/tables.astro` | `tables`, `cells`, `empty`, `notes` (+ desktop/mobile) |
| `tabs` | `application-components/tabs.horizontal.html`, `tabs.vertical.html` | `/#/tabs` | `/application-components/tabs/` | `Tabs.vue`, `pages/application-components/tabs.astro` | `horizontal`, `vertical` |

### Fala 2 — Statyczne i pół-interaktywne Application Components `.astro` (14 stron)

| ID | Plik(i) HTML referencyjne | URL Vite | URL Astro | Komponent(y) + strona `.astro` | Zakładki |
| --- | --- | --- | --- | --- | --- |
| `alerts` | `application-components/alerts.html` | `/#/alerts` | `/application-components/alerts/` | `Alert.astro`, `pages/application-components/alerts.astro` | — |
| `application-navigation` | `application-components/application-navigation.header.html`, `application-navigation.sidebar.html` | `/#/application-navigation` | `/application-components/application-navigation/` | `AppHeader.astro`, `AppSidebar.astro`, `pages/application-components/application-navigation.astro` | `header`, `sidebar` |
| `breadcrumbs` | `application-components/breadcrumbs.html` | `/#/breadcrumbs` | `/application-components/breadcrumbs/` | `Breadcrumbs.astro`, `pages/application-components/breadcrumbs.astro` | — |
| `card-headers` | `application-components/card-headers.html` | `/#/card-headers` | `/application-components/card-headers/` | `CardHeader.astro`, `pages/application-components/card-headers.astro` | — |
| `code-snippets` | `application-components/code-snippets.html` | `/#/code-snippets` | `/application-components/code-snippets/` | `CodeSnippet.astro`, `pages/application-components/code-snippets.astro` | — |
| `content-dividers` | `application-components/content-dividers.html` | `/#/content-dividers` | `/application-components/content-dividers/` | `ContentDivider.astro`, `pages/application-components/content-dividers.astro` | — |
| `empty-states` | `application-components/empty-states.html`, `empty-states.notes.html` | `/#/empty-states` | `/application-components/empty-states/` | `EmptyState.astro`, `pages/application-components/empty-states.astro` | `empty-states`, `notes` |
| `inline-ctas` | `application-components/inline-ctas.html` | `/#/inline-ctas` | `/application-components/inline-ctas/` | `InlineCTA.astro`, `pages/application-components/inline-ctas.astro` | — |
| `loading-indicators` | `application-components/loading-indicators.html` | `/#/loading-indicators` | `/application-components/loading-indicators/` | `LoadingIndicator.astro`, `pages/application-components/loading-indicators.astro` | — |
| `metrics` | `application-components/metrics.html` | `/#/metrics` | `/application-components/metrics/` | `Metric.astro`, `pages/application-components/metrics.astro` | — |
| `page-headers` | `application-components/page-headers.html` | `/#/page-headers` | `/application-components/page-headers/` | `PageHeader.astro`, `pages/application-components/page-headers.astro` | — |
| `progress-steps` | `application-components/progress-steps.html` | `/#/progress-steps` | `/application-components/progress-steps/` | `ProgressSteps.astro`, `pages/application-components/progress-steps.astro` | — |
| `section-footers` | `application-components/section-footers.html` | `/#/section-footers` | `/application-components/section-footers/` | `SectionFooter.astro`, `pages/application-components/section-footers.astro` | — |
| `section-headers` | `application-components/section-headers.html` | `/#/section-headers` | `/application-components/section-headers/` | `SectionHeader.astro`, `pages/application-components/section-headers.astro` | — |

### Fala 3 — Base Components (15 stron: najpierw `.vue` / hybrydy, potem `.astro`)

| Podgrupa | ID | Plik(i) HTML referencyjne | URL Vite | URL Astro | Komponent(y) + strona `.astro` | Zakładki |
| --- | --- | --- | --- | --- | --- | --- |
| `.vue` / hybrydy | `dropdowns` | `base-components/dropdowns.html` | `/#/dropdowns` | `/base-components/dropdowns/` | `Dropdown.vue`, `pages/base-components/dropdowns.astro` | — |
| `.vue` / hybrydy | `select` | `base-components/select.html` | `/#/select` | `/base-components/select/` | `Select.vue`, `pages/base-components/select.astro` | — |
| `.vue` / hybrydy | `sliders` | `base-components/sliders.html` | `/#/sliders` | `/base-components/sliders/` | `Slider.vue`, `pages/base-components/sliders.astro` | — |
| `.vue` / hybrydy | `video-players` | `base-components/video-players.html` | `/#/video-players` | `/base-components/video-players/` | `VideoPlayer.vue`, `pages/base-components/video-players.astro` | — |
| `.vue` / hybrydy | `inputs` | `base-components/inputs.html`, `inputs.verification.html` | `/#/inputs` | `/base-components/inputs/` | `Input.astro`, `Textarea.astro`, `OtpInput.vue`, `pages/base-components/inputs.astro` | `inputs`, `verification` |
| `.astro` | `buttons` | `base-components/buttons.html`, `buttons.social.html`, `buttons.mobile-app-stores.html`, `buttons.notes.html` | `/#/buttons` | `/base-components/buttons/` | `Button.astro`, `CloseButton.astro`, `SocialButton.astro`, `AppStoreButton.astro`, `pages/base-components/buttons.astro` | `buttons`, `social`, `mobile-app-stores`, `notes` |
| `.astro` | `badges` | `base-components/badges.html` | `/#/badges` | `/base-components/badges/` | `Badge.astro`, `BadgeGroup.astro`, `pages/base-components/badges.astro` | — |
| `.astro` | `button-groups` | `base-components/button-groups.html` | `/#/button-groups` | `/base-components/button-groups/` | `ButtonGroup.astro`, `pages/base-components/button-groups.astro` | — |
| `.astro` | `avatars` | `base-components/avatars.html`, `avatars.users.html`, `avatars.notes.html` | `/#/avatars` | `/base-components/avatars/` | `Avatar.astro`, `AvatarGroup.astro`, `AvatarLabelGroup.astro`, `pages/base-components/avatars.astro` | `avatars`, `users`, `notes` |
| `.astro` | `checkboxes` | `base-components/checkboxes.html` | `/#/checkboxes` | `/base-components/checkboxes/` | `Checkbox.astro`, `pages/base-components/checkboxes.astro` | — |
| `.astro` | `progress-indicators` | `base-components/progress-indicators.html`, `progress-indicators.circles.html` | `/#/progress-indicators` | `/base-components/progress-indicators/` | `ProgressBar.astro`, `ProgressCircle.astro`, `pages/base-components/progress-indicators.astro` | `bars`, `circles` |
| `.astro` | `radio-groups` | `base-components/radio-groups.html` | `/#/radio-groups` | `/base-components/radio-groups/` | `Radio.astro`, `RadioGroup.astro`, `pages/base-components/radio-groups.astro` | — |
| `.astro` | `tags` | `base-components/tags.html` | `/#/tags` | `/base-components/tags/` | `Tag.astro`, `pages/base-components/tags.astro` | — |
| `.astro` | `toggles` | `base-components/toggles.html` | `/#/toggles` | `/base-components/toggles/` | `Toggle.astro`, `pages/base-components/toggles.astro` | — |
| `.astro` | `tooltips` | `base-components/tooltips.html` | `/#/tooltips` | `/base-components/tooltips/` | `Tooltip.astro`, `pages/base-components/tooltips.astro` | — |

### Fala 4 — Shared Assets & Marketing Components (6 stron)

| ID | Plik(i) HTML referencyjne | URL Vite | URL Astro | Komponent(y) + strona `.astro` | Zakładki |
| --- | --- | --- | --- | --- | --- |
| `banners` | `shared-assets/banners.html` | `/#/banners` | `/shared-assets/banners/` | `Banner.astro`, `pages/shared-assets/banners.astro` | — |
| `background-patterns` | `shared-assets/background-patterns.html`, `background-overlay.html` | `/#/background-patterns` | `/shared-assets/background-patterns/` | `BackgroundPattern.astro`, `BackgroundOverlay.astro`, `pages/shared-assets/background-patterns.astro` | `background-patterns`, `background-overlay` |
| `login-signup-pages` | `shared-assets/login-signup-pages.html`, `.signup.html`, `.forgot-password.html`, `.email-verification.html` | `/#/login-signup-pages` | `/shared-assets/login-signup-pages/` | `pages/shared-assets/login-signup-pages.astro` | `login`, `signup`, `forgot-password`, `email-verification` |
| `404-pages` | `shared-assets/404-pages.html` | `/#/404-pages` | `/shared-assets/404-pages/` | `pages/shared-assets/404-pages.astro` | — |
| `misc-assets` | `shared-assets/misc-assets.html`, `.screen-mockup.html`, `.device-mockups.html`, `.section-divider.html` | `/#/misc-assets` | `/shared-assets/misc-assets/` | `CreditCard.astro`, `ScreenMockup.astro`, `DeviceMockup.astro`, `SectionDivider.astro`, `pages/shared-assets/misc-assets.astro` | `credit-cards`, `screen-mockup`, `device-mockups`, `section-divider` |
| `blog-sections` | `marketing-components/blog-sections/blog-page-headers.html`, `blog-cards.html`, `blog-sections.html` | `/#/blog-sections` | `/marketing-components/blog-sections/` | `BlogPageHeader.astro`, `BlogCard.astro`, `BlogSection.astro`, `pages/marketing-components/blog-sections.astro` | `blog-page-headers`, `blog-cards`, `blog-sections` |

### Fala 5 — Foundations (kontrola regresji / opcjonalna, 7 stron)

| ID | Plik(i) HTML referencyjne | URL Vite | URL Astro | Komponent(y) + strona `.astro` | Zakładki |
| --- | --- | --- | --- | --- | --- |
| `colors` | `foundations/colors.html`, `.gradients.html`, `.notes.html` | `/#/colors` | `/foundations/colors/` | `pages/foundations/colors.astro` | `colors`, `gradients`, `notes` |
| `typography` | `foundations/typography.html`, `.notes.html` | `/#/typography` | `/foundations/typography/` | `pages/foundations/typography.astro` | `typography`, `notes` |
| `spacing-radius-grids` | `foundations/spacing-radius-grids.html`, `.radius.html`, `.containers.html`, `.grid-layouts.html`, `.notes.html` | `/#/spacing-radius-grids` | `/foundations/spacing-radius-grids/` | `pages/foundations/spacing-radius-grids.astro` | `spacing`, `radius`, `containers`, `grid-layouts`, `notes` |
| `effect-styles` | `foundations/effect-styles.html`, `.focus_rings.html`, `.blurs.html`, `.notes.html` | `/#/effect-styles` | `/foundations/effect-styles/` | `pages/foundations/effect-styles.astro` | `shadows`, `focus-rings`, `blurs`, `notes` |
| `icons` | `foundations/icons.html`, `.notes.html` | `/#/icons` | `/foundations/icons/` | `Icon.astro`, `Icon.vue`, `pages/foundations/icons.astro` | `icons`, `notes` |
| `logos` | `foundations/logos.html`, `.notes.html` | `/#/logos` | `/foundations/logos/` | `Logo.astro`, `pages/foundations/logos.astro` | `logos`, `notes` |
| `misc-icons` | `foundations/misc-icons.html`, `.miscellaneous.html`, `.social.html`, `.integration.html`, `.cursors.html`, `.country-flags.html`, `.payment-methods.html`, `.app.html` | `/#/misc-icons` | `/foundations/misc-icons/` | `pages/foundations/misc-icons.astro` | `featured-icons`, `miscellaneous-icons`, `social-icons`, `integration-icons`, `cursors`, `country-flag-icons`, `payment-method-icons`, `app-icons` |

---

## 5. Faza 1: Kompleksowy audyt komponentów (Kod + Przeglądarka)

### 6-osiowa obowiązkowa checklista audytu dla każdego komponentu

1. **Warianty, rozmiary i motywy:** `sm`/`md`/`lg`/`xl`/`2xl`, palety kolorów, warianty `light`/`dark`/`brand`/`gray`, desktop vs mobile oraz **każda zakładka** strony.
2. **Wszystkie stany wizualne i interaktywne:** `default`, `hover`, `focus-visible` (z `focus-ring*`), `active`/`pressed`, `selected`/`checked`/`indeterminate`, `disabled`, `loading`, `error`/`destructive`, `empty`, `open`/`closed`, `expanded`/`collapsed`.
3. **Mikrodetale DOM i CSS:** hierarchia selektorów CSS (np. linie łączące w `TreeView`, wskaźnik bieżącej godziny w `Calendar`), zaokrąglenia narożników, rozmiary i kolory ikon, obramowania, cienie, animacje i responsywność.
4. **Bogate sekcje „Working Example”:** porównanie 1:1 z referencyjnym HTML + funkcjami `src/main.js` oraz regułami `.agents/skills/working-component-examples/SKILL.md`: działanie wszystkich przełączników, filtrów, tooltipów **we wszystkich widokach**, podglądu hover, dodawania/usuwania elementów, przycisku `Reset`/`Clear`, dynamicznego przeliczania geometrii/sum.
5. **Dostępność (a11y) i obsługa klawiatury:** atrybuty `role` i `aria-*`, nawigacja `Tab`, `Enter`/`Space`, `Escape`, strzałki, focus trap w `<dialog>`, respektowanie `prefers-reduced-motion`.
6. **Weryfikacja na żywo w przeglądarce (Side-by-Side):** otwarcie obu URL-i (Vite `:5173` i Astro `:4321`), wykonanie realnych interakcji (hover, kliknięcia, zmiana zakładek/widoków, wpisanie tekstu), weryfikacja braku błędów w konsoli przeglądarki, błędów hydracji Vue oraz brakujących zasobów (`404`).

### Strategia wykonania Fazy 1

- **Krok 1A — Analiza statyczna kodu (równolegle):** uruchamianie subagentów `research` w paczkach po 4–6 komponentów. Każdy subagent porównuje pliki `*.html` + odpowiednie fragmenty `src/main.js` + `src/styles/components/*.css` z `src/components/**` oraz `src/pages/**`. Zwraca wstępną listę `PARITY-*` z dokładnymi numerami linii.
- **Krok 1B — Weryfikacja dynamiczna w przeglądarce (falami):** subagent `browser` porównuje oba działające serwery (`:5173` vs `:4321`) dla każdego komponentu w fali i dopisuje rzeczywiste rozbieżności wizualno-interaktywne (hover, tooltipy, animacje, zepsute selektory CSS, które w kodzie mogły wyglądać poprawnie, lecz zawodzą w renderze).
- **Krok 1C — Konsolidacja i inicjalizacja stanu:** orkiestrator scala wyniki z Kroków 1A i 1B do `docs/parity-audit/AUDIT_DIFFS.md`, usuwa duplikaty i inicjalizuje `docs/parity-audit/STATE.json`. Komponenty z **0 rozbieżności** otrzymują status `ok_no_fix` i są pomijane w Fazie 2.

---

## 6. Faza 2: Orkiestrowana pętla poprawek i niezależnej weryfikacji (max 2 sprawdzenia)

```mermaid
flowchart TD
    Start["Pobierz kolejny komponent z kolejki STATE.json (status = pending)"] --> CheckDiffs{"Ma wpisy PARITY-*?"}
    CheckDiffs -- Nie --> MarkOk["Zapisz status: ok_no_fix"]
    MarkOk --> Next["Przejdź do kolejnego komponentu"]
    CheckDiffs -- Tak --> Fix1["Próba 1: Subagent Fixer (lista PARITY-*)"]
    Fix1 --> Build1["Bramka techniczna: npm run build"]
    Build1 --> Ver1["Weryfikacja #1: Niezależny Verifier (przeglądarka HTML :5173 vs Astro :4321)"]
    Ver1 --> Pass1{"Werdykt PASS?"}
    Pass1 -- Tak --> MarkFixed1["Zapisz status: fixed_attempt_1 + zaktualizuj AUDIT_DIFFS.md"]
    MarkFixed1 --> Next
    Pass1 -- Nie --> Fix2["Próba 2: Subagent Fixer (raport FAIL z Weryfikacji #1)"]
    Fix2 --> Build2["Bramka techniczna: npm run build"]
    Build2 --> Ver2["Weryfikacja #2: Niezależny Verifier (przeglądarka HTML :5173 vs Astro :4321)"]
    Ver2 --> Pass2{"Werdykt PASS?"}
    Pass2 -- Tak --> MarkFixed2["Zapisz status: fixed_attempt_2 + zaktualizuj AUDIT_DIFFS.md"]
    MarkFixed2 --> Next
    Pass2 -- Nie --> Escalate["Zapisz do UNRESOLVED_ISSUES.md + status: unresolved (bez 3. próby!)"]
    Escalate --> Next
```

### Zasady architektoniczne orkiestracji

- **Jeden komponent na tapecie naraz (sekwencyjnie):** eliminuje konflikty zapisu w plikach współdzielonych (`src/styles/components/*.css`) i gwarantuje zielony `npm run build` po każdym komponencie.
- **Ścisła separacja ról (nigdy samoocena):**
  - **Orkiestrator (główny agent):** utrzymuje oba serwery (`:5173` i `:4321`), zarządza kolejką i licznikiem `attempts`, tworzy briefy, aktualizuje `AUDIT_DIFFS.md`, `STATE.json` i `UNRESOLVED_ISSUES.md`. **Nie wprowadza sam poprawek** i **nie zatwierdza zmian** bez niezależnego weryfikatora.
  - **Subagent Naprawczy (`fixer`, definiowany przez `define_subagent` z `EnableWriteTools: true`):** otrzymuje listę `PARITY-*` (oraz przy Próbie 2 raport odrzucenia z Weryfikacji #1), wdraża poprawki w `.astro`/`.vue`/`.css` zgodnie z regułami projektu, uruchamia `npm run build` i zwraca listę zmienionych plików oraz zwięzły opis zmian.
  - **Subagent Weryfikujący (`verifier`, niezależny subagent przeglądarkowy `browser`, uruchamiany w świeżym kontekście na każde sprawdzenie):** otrzymuje oryginalną listę `PARITY-*`, oba URL-e (`:5173` i `:4321`) i konkretne kroki testowe. Nie widzi „wyjaśnień” fixera — ocenia wyłącznie faktyczny stan renderowany w przeglądarce i zwraca ustrukturyzowany werdykt `PASS` lub `FAIL`.
- **Twardy limit 2 sprawdzeń:** jeśli po **Weryfikacji #2** werdykt nadal brzmi `FAIL`, problem trafia do `docs/parity-audit/UNRESOLVED_ISSUES.md`, a orkiestrator bez trzeciej próby przechodzi do kolejnego komponentu.

### Szablon briefu dla `fixer` (Próba 1)

```text
Zadanie: Napraw komponent `<route-id>` (Próba 1 z 2).
Referencja HTML/JS: <pliki *.html + linie src/main.js>
Pliki docelowe: <pliki .vue / .astro / .css>
Lista defektów do naprawienia (z docs/parity-audit/AUDIT_DIFFS.md):
- <PARITY-...>: <opis> (scenariusz testowy: <...>)

Wymagania:
1. Przestrzegaj reguł repo (.agents/rules/*) oraz .agents/skills/working-component-examples/SKILL.md.
2. Nie psuj referencyjnego HTML przez niekompatybilne zmiany we wspólnym CSS — preferuj dopasowanie DOM/klas w .astro/.vue.
3. Logikę z src/main.js przepisuj reaktywnie w Vue 3 (nie kopiuj surowego imperatywnego DOM JS).
4. Po zmianach uruchom `npm run build` i upewnij się, że kończy się kodem 0.
5. Zwróć: listę zmodyfikowanych plików, mapowanie `PARITY-ID -> wprowadzona zmiana`, wynik `npm run build`.
```

### Szablon briefu dla `fixer` (Próba 2)

```text
Zadanie: Popraw nierozwiązane uwagi dla komponentu `<route-id>` (Próba 2 z 2 — ostatnia próba przed eskalacją).
Oryginalne defekty: <lista PARITY-*>
Raport odrzucenia z Weryfikacji #1 (FAIL):
<wklejony konkretny werdykt z Verifier #1: niespełnione punkty, objawy wizualne, błędy konsoli, regresje>

Wymagania:
1. Skup się wyłącznie na usunięciu przyczyn zgłoszonych przez Verifier #1 bez wprowadzania regresji w punktach, które już przeszły.
2. Uruchom `npm run build` (musi zakończyć się kodem 0).
3. Zwróć: listę zmodyfikowanych plików, opis zmiany per zgłoszony błąd, wynik `npm run build`.
```

### Szablon briefu dla `verifier` (Weryfikacja #1 i #2 — świeży kontekst)

```text
Zadanie: Niezależna weryfikacja w przeglądarce dla komponentu `<route-id>` (Sprawdzenie #<1|2> z 2).
URL referencyjny (HTML): http://localhost:5173/#/<route-id> (zakładki: <lista lub brak>)
URL docelowy (Astro): http://localhost:4321/<grupa>/<route-id>/ (zakładki: <lista lub brak>)

Kryteria do sprawdzenia (porównaj oba widoki na żywo, wykonując realne interakcje):
- <PARITY-...>: <kroki interakcji + oczekiwany stan wizualny/DOM/CSS>
- Dodatkowo: sprawdź błędy w konsoli przeglądarki, błędy hydracji Vue, brakujące zasoby 404, stany hover/focus-visible oraz wszystkie zakładki/widoki Working Example.

Format odpowiedzi (ścisły):
WERDYKT: PASS | FAIL
SPRAWDZONE PUNKTY:
- <PARITY-...>: PASS | FAIL — <1–2 zdania konkretnego faktu z przeglądarki>
BŁĘDY KONSOLI / 404: <brak | lista>
REGRESJE: <brak | lista>
```

---

## 7. Faza 3: Weryfikacja globalna i Raport Końcowy (`FINAL_REPORT.md`)

1. **Końcowy pełny build:** uruchomienie `npm run build` (`astro check && astro build`).
2. **Smoke-check regresji krzyżowych:** szybki przegląd w przeglądarce komponentów współdzielących zmodyfikowane pliki `src/styles/components/*.css` (np. `buttons.css`, `forms.css`, `data-display.css`, `feedback.css`, `overlays.css`).
3. **Wygenerowanie `docs/parity-audit/FINAL_REPORT.md`** z obowiązkowymi sekcjami:
   - **Tabela zbiorcza metryk:** liczba stron zaudytowanych, zgodnych od razu (`ok_no_fix`), naprawionych w 1. próbie, naprawionych w 2. próbie, nierozwiązanych (`unresolved`), łączna liczba defektów `PARITY-*` wg priorytetu (`Blocker` / `Major` / `Minor`).
   - **Status 4 regresji zgłoszonych przez użytkownika:** Tree View, Line & Bar Charts, Date Picker, Calendar.
   - **Pełna tabela wszystkich komponentów:** fala, route ID, status końcowy, liczba prób (`0..2`), zmodyfikowane pliki, link do sekcji w `UNRESOLVED_ISSUES.md` (jeśli dotyczy).
   - **Zestawienie „Nie udało się poprawić / wymaga ręcznego powrotu”:** skrót + bezpośrednie odnośniki do `docs/parity-audit/UNRESOLVED_ISSUES.md`.
   - **Wynik końcowego `npm run build`** oraz ewentualne uwagi z smoke-checku.
   - **Rekomendacje utrzymaniowe:** kiedy i jak bezpiecznie zarchiwizować/usunąć legacy HTML, propozycje automatycznych testów regresji wizualnej (np. Playwright screenshot diff) oraz dalsze porządkowanie wspólnych tokenów/CSS.

---

## 8. Zasady techniczne projektu i pułapki (Guardrails)

1. **Nie psuć referencji HTML we wspólnym CSS:** oba serwery (Vite `:5173` i Astro `:4321`) korzystają z `src/styles/main.css` i `src/styles/components/*.css`. Zamiast zmieniać działające selektory pod jedną wersję, należy dopasowywać strukturę DOM/klas w komponentach `.astro`/`.vue` do istniejącego CSS (np. w `TreeView.vue` przenieść `[data-tree-guide]` do wnętrza `[data-tree-row]`).
2. **Obowiązkowe reguły i skille repozytorium:**
   - `.agents/rules/base-components-tailwind-layer.md` — modularny CSS w `@layer components`, podział `.astro` vs `.vue`, kompozycja komponentów zamiast duplikowania HTML/SVG, checklista a11y.
   - `.agents/rules/ignore-figma-footer.md` — nigdy nie przenosić stopki promocyjnej Untitled UI z Figmy (`The ultimate Figma UI kit...`).
   - `.agents/rules/section-breadcrumb-arrow.md` — separator w okruszkach zawsze jako `data-icon="arrows/arrow-right"`.
   - `.agents/skills/working-component-examples/SKILL.md` — oddzielone grupy, czytelne siatki z nagłówkami i etykietami wierszy, w pełni funkcjonalny `Working example` pod każdą grupą (hover, focus-visible, wszystkie widoki, dynamiczna geometria/sumy, Reset/Clear).
3. **Brak kopiowania imperatywnego JS z `src/main.js` do Vue:** interakcje z `src/main.js` należy implementować deklaratywnie i reaktywnie w Vue 3 (`ref`, `computed`, obsługa zdarzeń i klawiatury) albo jako lekkie, lokalne skrypty Astro dla stron prezentacyjnych.
4. **Zarządzanie skalą (48–55 stron):** proces realizować **falami (Fala 0 -> Fala 1 -> ... -> Fala 5)** z zapisem `STATE.json` po każdym komponencie. Przy długim autonomicznym przebiegu zaleca się `/goal`, a między falami porządkowanie kontekstu komendą `/compact`.
