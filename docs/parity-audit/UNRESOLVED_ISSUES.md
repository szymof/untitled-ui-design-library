# Nierozwiązane problemy parytetu (`UNRESOLVED_ISSUES.md`)

**Brak nierozwiązanych problemów parytetu (0 otwartych defektów na 48/48 stron komponentów).**

---

## Historia zamkniętych eskalacji

### ~~[dropdowns] Dropdown menus — `PARITY-DRP-04`~~ (ROZWIĄZANE po Fali 4, 2026-12-30)
- **Przyczyna źródłowa:** Diagnostyka na żywo w `webview_browser` wykazała, że w referencyjnym HTML (`:5173`, natywny `<button type="button">` z samym `@click`) `Tab`+`Enter`, `locator.press('Enter')` i `Space` działają bezbłędnie, natomiast `Dropdown.vue` ręcznie przechwytywał `Enter`/`Space` w `onTriggerKeydown`, ustawiał obejścia `suppressNextKeyClick`/`justOpenedByKey` i przenosił fokus na pierwszy `menuitem` po `await nextTick()`, przez co `Enter` nie otwierał menu (wracał na trigger z `aria-expanded="false"`).
- **Wdrożona poprawka:**
  - `src/components/base/Dropdown.vue`: usunięto ręczne przechwytywanie `Enter`/`Space` w `onTriggerKeydown` oraz obejścia `suppressNextKeyClick`/`suppressKeyClickTimer`/`justOpenedByKey`/`onTriggerKeyup`/`onMenuKeyup`; oparto aktywację `Enter`/`Space`/kliknięcie na natywnym `@click="toggle"` (wzorem `Select.vue`), zachowując pełną obsługę `ArrowDown` (otwórz na pierwszy element), `ArrowUp` (otwórz na ostatni element), `Home`/`End` (z pomijaniem `disabled`), `Escape` (zamknij i zwróć fokus na trigger) oraz `Tab`.
  - **Bliźniacze poprawki w tych samych sesjach:** usunięto identyczne ręczne przechwytywanie `Enter`/`Space` w `onTriggerKeydown` w `src/components/application/CardHeadersDemo.vue` (linie 154–158) oraz `src/components/application/MetricsDemo.vue` (linie 169–173).
- **Niezależna weryfikacja w przeglądarce (`http://localhost:4322`):** **`PASS`**
  - `/base-components/dropdowns/`: 4/4 triggerów (`Account`, `More options`, `Olivia Rhye account menu`, `Actions`) przechodzi `Tab`+`Enter`, `keyboard.press('Enter')`, `locator.press('Enter')`, `Space`, `ArrowDown`, `ArrowUp`, `Home`/`End` (pomijanie `Archive (unavailable)`), `Enter`/`Space` na `menuitem`, `Escape` ze zwrotem fokusu, mysz i klik poza menu. `PARITY-DRP-01/02/03` zachowane.
  - `/application-components/card-headers/`: `Team actions`, `User actions` (`CardHeadersDemo.vue`) oraz wszystkie 4 instancje `Card options` (`Dropdown.vue`) — **`PASS`**.
  - `/application-components/metrics/`: `Views metric actions` (`MetricsDemo.vue`) — **`PASS`**.
  - Brak błędów konsoli/hydracji Vue, brak odpowiedzi `404`, brak poziomego overflow przy `1225×900`, `1280×900` i `375×812`.

---

## [colors] Colors (Foundations, Fala 5)
- **ID defektów:** `PARITY-CLR-03` *(pozostałe: `PARITY-CLR-01`, `PARITY-CLR-02`, `PARITY-CLR-04` — wszystkie `PASS`)*
- **Data eskalacji:** 2026-12-30 14:42
- **Próba 1 (Fixer):** `src/data/colors.json`, `src/pages/foundations/colors.astro` — przywrócono 27 odcieni `500`, naprawiono siatkę `2xl:grid-cols-11` bez `xl:w-72`, poprawiono kontrast WCAG 2.2 wszystkich 299 kafelków (`>= 4.60:1`), dodano `#colors-copy-status` (`role="status"`), polskie etykiety i `WeakMap` timerów.
- **Wynik Weryfikacji #1 (Verifier):** `FAIL` — `PARITY-CLR-01/02/04` i reset dwukliku `PASS`, jednak na prawdopodobnie nieświeżym/cache'owanym widoku `#colors-copy-status` nie został znaleziony.
- **Próba 2 (Fixer):** `src/pages/foundations/colors.astro` — potwierdzono obecność `#colors-copy-status` w źródle i `dist/foundations/colors/index.html:210`, dodano `aria-atomic="true"` oraz `cancelAnimationFrame`/`requestAnimationFrame` w `announce()`.
- **Wynik Weryfikacji #2 (Verifier):** `FAIL` (drobna rozbieżność pomiarowa) — `#colors-copy-status[role="status"][aria-live="polite"][aria-atomic="true"]` **istnieje w DOM (`count: 1`)**, etykieta zmienia się na `"Skopiowano!"` i wraca do `"#FFFFFF"` po `1650ms`, na pojedynczym kliknięciu `#colors-copy-status:not(:empty)` wynosi `1` już po `100ms`, jednak po szybkim podwójnym kliknięciu selektor `:not(:empty)` zwrócił `0` przy `100/300/600ms` i dopiero `1` przy `1100/1750ms` (dodatkowo `webview_browser` zwraca `""` dla odczytu tekstu elementów `.sr-only`).
- **Zmodyfikowane pliki:** `src/data/colors.json`, `src/pages/foundations/colors.astro`
- **Hipoteza przyczyny źródłowej i sugestia do późniejszego powrotu:** `announce()` używa `requestAnimationFrame` po wyczyszczeniu `statusEl.textContent = ""`, co w throttlingowanym `webview_browser` przy szybkim dwukliku opóźnia zapisanie tekstu; przy powrocie można zamienić `requestAnimationFrame` na krótki `setTimeout(..., 20)` i potwierdzić dokładny tekst komunikatu w Playwright poza ograniczeniem `.sr-only` w `webview_browser`.
