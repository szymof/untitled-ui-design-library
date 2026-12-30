# Rejestr rozbieżności parytetu Astro/Vue vs HTML (`UNTILTED_HTML`) — Fala 0

Wygenerowano w ramach realizacji [ASTRO_PARITY_AUDIT_AND_FIX_PLAN.md](../../ASTRO_PARITY_AUDIT_AND_FIX_PLAN.md).
Audyt połączył statyczną analizę kodu (4 równoległe subagenty `research`) oraz dynamiczną weryfikację side-by-side w przeglądarce (`http://localhost:5173` vs `http://localhost:4322`, 0 błędów konsoli / 0 błędów hydracji / 0 404).

## Podsumowanie Fali 0

| Komponent | Blocker | Major | Minor | Razem | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| `tree-views` | 4 | 12 | 6 | **22** | `fixed_attempt_1` (21/22 + 1 N/A shell) |
| `charts` (3 zakładki) | 11 | 13 | 5 | **29** | `fixed_attempt_2` (29/29) |
| `date-pickers` | 6 | 14 | 11 | **31** | `fixed_attempt_1` (31/31) |
| `calendar` | 5 | 12 | 9 | **26** | `fixed_attempt_1` (26/26) |
| **Razem Fala 0** | **26** | **51** | **31** | **108** | `completed` (107/108 + 1 N/A shell) |

---

## 1. `tree-views` (`application-components/tree-views.html` <-> `TreeView.vue` / `tree-views.astro`)

- **URL referencyjny:** `http://localhost:5173/#/tree-views`
- **URL docelowy:** `http://localhost:4322/application-components/tree-views/`
- **Zweryfikowano w przeglądarce:** Potwierdzono brak kolanka na ostatnim dziecku (3 spany `[data-tree-guide="line"]` zamiast 280 z `[data-tree-guide="branch"]` wewnątrz `[data-tree-row]`), brak sekcji `Small (sm)` / `Medium (md)`, brak checkboxów na folderach i `indeterminate`, brak drag handles (`0` vs `41`) oraz brak toolbara Working Example i panelu `Selection & State`.

#### [PARITY-TREE-01] Brak wszystkich 4 statycznych macierzy wariantów (`Minimal · sm`, `Full · sm`, `Minimal · md`, `Full · md`)
- **Priorytet:** Blocker
- **Kategoria:** Variant-Missing
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 26–723)
- **Pliki docelowe:** `src/pages/application-components/tree-views.astro` (linie 12–16)
- **Stan w HTML (oczekiwany):** Dwie sekcje showcase (`Small (sm)` i `Medium (md)`) po 2 karty (`Minimal`, `Full`) z paskiem nawigacji kotwicowej (`#tree-views-sm`, `#tree-views-md`, `#tree-views-demo`).
- **Stan w Astro/Vue (aktualny):** Tylko jedna karta `<ComponentPreview title="Tree View (Interactive)">` bez statycznych macierzy.
- **Scenariusz weryfikacji w przeglądarce:** Otworzyć `/application-components/tree-views/` i sprawdzić obecność sekcji `sm`, `md`, 4 kart w układzie 2×2 oraz sekcji `Working example`.

#### [PARITY-TREE-02] Brak wariantu rozmiaru `md` i przełączania `sm`/`md` w `TreeView.vue`
- **Priorytet:** Major
- **Kategoria:** Variant-Missing
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 388, 558, 735–738), `src/main.js` (linie 4312–4339, 4360–4373)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linia 45)
- **Stan w HTML (oczekiwany):** Obsługa `sm` (`px-2 py-1.5`, `gap-1.5`, media `size-4`) i `md` (`p-2`, `gap-2`, media `size-5`).
- **Stan w Astro/Vue (aktualny):** Na sztywno `data-tree-size="sm"`; brak propa `size` i klas dla `md`.
- **Scenariusz weryfikacji w przeglądarce:** Przełączyć `sm` ↔ `md` i zmierzyć padding, gap, rozmiar ikon/avatarów (`16px` vs `20px`) oraz kolanko linii łączących.

#### [PARITY-TREE-03] Brak wariantu `Minimal` (`data-tree-rich="false"`)
- **Priorytet:** Major
- **Kategoria:** Variant-Missing
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 38–200, 388–550)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linia 44)
- **Stan w HTML (oczekiwany):** Konfigurowalny tryb minimalny (tylko szewron + wcięcia `data-tree-guide="none"` + etykieta, bez checkboxów, ikon, linii i drag handles).
- **Stan w Astro/Vue (aktualny):** Na stałe `data-tree-rich="true"`.
- **Scenariusz weryfikacji w przeglądarce:** W kartach `Minimal · sm/md` sprawdzić brak linii, checkboxów, ikon, avatarów i uchwytów drag przy równym wcięciu `w-4`.

#### [PARITY-TREE-04] Brak typów węzłów `avatar` i `attachment`, brak rekurencji 4-poziomowej i drag handles
- **Priorytet:** Major
- **Kategoria:** Variant-Missing
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 208–371, 767–929)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 13–33, 48–90)
- **Stan w HTML (oczekiwany):** 41 węzłów, 4 poziomy zagnieżdżenia, 4 rodzaje `data-node-kind`: `folder` (`files/files-37`), `file` (`files/files-04`), `attachment` (`files/files-47` dla `assets.zip`), `avatar` (`/assets/avatars-users/Image-{1,2,3}.jpg`), uchwyt `[data-tree-drag]` (`general/dots-grid`).
- **Stan w Astro/Vue (aktualny):** 2 poziomy na sztywno, 7 węzłów, brak avatarów, załączników, `data-node-kind`, ikona `files/files-02` zamiast `files/files-04`, brak `[data-tree-drag]`.
- **Scenariusz weryfikacji w przeglądarce:** Rozwinąć `Projects` → `Powersurge` → `Client brief` i `Organization` → `Design`; sprawdzić 3 awatary (bez 404), ikonę `files-47` przy `assets.zip`, `files-37`/`files-04` oraz `dots-grid` na hover/selected.

#### [PARITY-TREE-05] Brak checkboxów na węzłach nadrzędnych (folderach)
- **Priorytet:** Major
- **Kategoria:** Variant-Missing
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 210, 213, 224, 560, 769, 772, 783)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 57–68)
- **Stan w HTML (oczekiwany):** Każdy węzeł w wariancie `Full` posiada checkbox.
- **Stan w Astro/Vue (aktualny):** Foldery główne nie mają checkboxów — tylko dzieci.
- **Scenariusz weryfikacji w przeglądarce:** Sprawdzić, że `Organization`, `Design` i liście mają wyrównane checkboxy w jednej kolumnie.

#### [PARITY-TREE-06] Brak stanu `indeterminate` (`aria-checked="mixed"`) i kaskadowej propagacji checkboxów
- **Priorytet:** Blocker
- **Kategoria:** State
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 210, 560, 769, 847, 850), `src/main.js` (linie 4249–4283, 4417–4432)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 19–21, 57–88)
- **Stan w HTML (oczekiwany):** Zaznaczenie/odznaczenie rodzica propaguje się na potomków; zmiana dziecka przelicza przodków (`true` / `mixed` / `false`) z ikoną `general/minus` dla `mixed`.
- **Stan w Astro/Vue (aktualny):** Brak propagacji i brak stanu `indeterminate`.
- **Scenariusz weryfikacji w przeglądarce:** Odznaczyć jedno dziecko w `Design` — folder `Design` przechodzi na `aria-checked="mixed"` (minus); kliknąć `Design` — wszystkie dzieci synchronizują się.

#### [PARITY-TREE-07] Błędne powiązanie `aria-selected` ze stanem `expanded` oraz brak stanu `selected` wiersza
- **Priorytet:** Major
- **Kategoria:** State
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 768–769), `src/main.js` (linie 4295–4310)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 53, 75)
- **Stan w HTML (oczekiwany):** Niezależny stan `selected` (`aria-selected="true"`, `bg-neutral-50`, drag handle `opacity-100`).
- **Stan w Astro/Vue (aktualny):** `:aria-selected="Boolean(node.expanded)"` dla rodziców oraz `:aria-selected="Boolean(child.checked)"` dla dzieci.
- **Scenariusz weryfikacji w przeglądarce:** Rozwinąć `Engineering` (szewronem) — `aria-selected` pozostaje `false`; kliknąć etykietę wiersza — `aria-selected="true"` i tło `bg-neutral-50`.

#### [PARITY-TREE-08] Brak `focus-visible` ringu na wierszach i efektu `group-hover/row` dla uchwytu drag
- **Priorytet:** Major
- **Kategoria:** Hover-Focus
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 769, 772)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 57, 83)
- **Stan w HTML (oczekiwany):** `[data-tree-row]` posiada `focus-visible:outline-none focus-visible:focus-ring`, `group/row`, `cursor-pointer`; drag handle pojawia się na hover lub gdy selected.
- **Stan w Astro/Vue (aktualny):** Brak `tabindex`, `focus-ring`, `group/row` i uchwytów drag.
- **Scenariusz weryfikacji w przeglądarce:** Przejść klawiaturą (`Tab`/strzałki) — widoczny focus ring na wierszu, szewronie i checkboxie; najechać myszą na niezaznaczony wiersz — `dots-grid` staje się widoczny.

#### [PARITY-TREE-09] Różnica stanu `hover` na toggle i checkboxie
- **Priorytet:** Minor
- **Kategoria:** Hover-Focus
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 769, 772)
- **Pliki docelowe:** `src/styles/components/data-display.css` (linie 101, 106–108), `src/components/application/TreeView.vue`
- **Stan w HTML (oczekiwany):** Toggle: `text-neutral-400 hover:text-neutral-700`; spójny wygląd checkboxa.
- **Stan w Astro/Vue (aktualny):** `.tree-toggle` ma `neutral-500` → `neutral-900`.
- **Scenariusz weryfikacji w przeglądarce:** Sprawdzić kolor szewronu w spoczynku i na `:hover`.

#### [PARITY-TREE-10] Brak animacji obrotu szewronu (`expanded`/`collapsed`)
- **Priorytet:** Minor
- **Kategoria:** State
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 769, 772), `src/main.js` (linie 4290–4291)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linia 64)
- **Stan w HTML (oczekiwany):** Jedna ikona `arrows/chevron-right` z `transition-transform` i klasą `rotate-90` dla `expanded`.
- **Stan w Astro/Vue (aktualny):** Podmiana dwóch różnych ikon bez animacji obrotu.
- **Scenariusz weryfikacji w przeglądarce:** Kliknąć szewron i sprawdzić płynną rotację `0deg` ↔ `90deg`.

#### [PARITY-TREE-11] Uszkodzona hierarchia DOM dla `[data-tree-guide]` — brak zaokrąglonego kolanka przy ostatnim dziecku
- **Priorytet:** Blocker
- **Kategoria:** Visual
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/data-display.css` (linie 4–43, szczególnie linia 30 i 41), `application-components/tree-views.html` (linie 213, 224, 227, 230, 233, 856)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 70–87)
- **Stan w HTML (oczekiwany):** Spany `<span data-tree-guide="line|branch" class="w-4 self-stretch shrink-0" aria-hidden="true">` są **bezpośrednimi dziećmi `[data-tree-row]`** (`line` dla poziomów przodków, `branch` dla bieżącego poziomu). Brak `ml-4 pl-4` na `<ul role="group">`. Selektor `:last-child > [data-tree-row] > [data-tree-guide="branch"]::before` rysuje zaokrąglone kolanko (`border-bottom-left-radius: 0.375rem`).
- **Stan w Astro/Vue (aktualny):** `[data-tree-guide]` jest rodzeństwem PRZED `<label data-tree-row>`, `<li data-tree-item>` nie jest `flex`, logika `branch`/`line` jest odwrócona, a `<ul>` ma nadmiarowe `ml-4 pl-4`.
- **Scenariusz weryfikacji w przeglądarce:** Zbadać ostatnie dziecko w DevTools — musi pasować reguła `[data-tree-rich="true"] [data-tree-item]:last-child > [data-tree-row] > [data-tree-guide="branch"]::before` i być wizualnie widoczne zaokrąglone kolanko `L` (`6px` radius) łączące się dokładnie z wierszem ostatniego dziecka.

#### [PARITY-TREE-12] Rozbieżne wymiary, kolory, typografia i gapy wiersza, ikon, checkboxa oraz kontenera `<ul>`
- **Priorytet:** Major
- **Kategoria:** Visual
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 208–210, 558–560, 767–769)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 46–88)
- **Stan w HTML (oczekiwany):** `<ul>` `flex flex-col gap-0.5` (bez karty/ramki na samym drzewie), `<li>` `flex flex-col gap-0.5`, wiersz `sm` `px-2 py-1.5 gap-2`, ikony `files-37`/`files-04`/`files-47` w `text-neutral-400`, etykieta `text-neutral-700 text-sm font-semibold leading-5 truncate`, placeholder `size-4 shrink-0` w liściach dla wyrównania kolumn.
- **Stan w Astro/Vue (aktualny):** `space-y-1`, ramka `border rounded-xl p-3` na `<ul>`, fioletowy folder `text-brand-600`, ikona `files/files-02`, brak placeholdera w liściach, różny `font-weight` między folderem a liściem.
- **Scenariusz weryfikacji w przeglądarce:** Porównać w pionie wyrównanie checkboxów i etykiet między folderem a liściem oraz kolory ikon i grubość tekstu.

#### [PARITY-TREE-13] Brak okruszków (breadcrumbs) z `arrows/arrow-right` na podstronie
- **Priorytet:** Minor
- **Kategoria:** Visual
- **Status:** [~] Poza zakresem komponentu (wspólny `PageTemplate.astro`)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 5–9), `.agents/rules/section-breadcrumb-arrow.md`
- **Pliki docelowe:** `src/components/docs/PageTemplate.astro` / `src/pages/application-components/tree-views.astro`
- **Stan w HTML (oczekiwany):** Breadcrumb `Application components` → `arrows/arrow-right` → `Tree views`.
- **Stan w Astro/Vue (aktualny):** `PageTemplate.astro` nie renderuje paska okruszków (nie psuć innych stron — ew. zostawić do globalnego zadania shella lub dodać kompatybilnie).
- **Scenariusz weryfikacji w przeglądarce:** Sprawdzić nagłówek strony.

#### [PARITY-TREE-14] Brak całego paska kontrolek (toolbar) Working Example
- **Priorytet:** Blocker
- **Kategoria:** Working-Example
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 732–763), `src/main.js` (linie 4312–4403, 4441–4448)
- **Pliki docelowe:** `src/components/application/TreeView.vue`, `src/pages/application-components/tree-views.astro`
- **Stan w HTML (oczekiwany):** Toolbar: `.btn-group.btn-group-sm` (`Small (sm)` / `Medium (md)`), 4 przełączniki (`Checkboxes`, `Icons & avatars`, `Tree lines`, `Drag handles`), 3 przyciski akcji (`Expand all`, `Collapse all`, `Reset`).
- **Stan w Astro/Vue (aktualny):** Brak jakiegokolwiek toolbara.
- **Scenariusz weryfikacji w przeglądarce:** Przeklikać rozmiar, wszystkie 4 przełączniki opcji (w tym `Tree lines`), `Expand all`, `Collapse all` i `Reset`.

#### [PARITY-TREE-15] Brak funkcjonalności Drag & Drop do zmiany kolejności rodzeństwa
- **Priorytet:** Major
- **Kategoria:** Working-Example
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 4495–4550)
- **Pliki docelowe:** `src/components/application/TreeView.vue`
- **Stan w HTML (oczekiwany):** Przeciąganie wierszy w obrębie tego samego rodzica (`opacity-50` źródło, `ring-2 ring-brand-500` cel, wstawianie przed/po połowie wysokości, wyłączone gdy `Drag handles` odznaczone, aktualizacja statusu).
- **Stan w Astro/Vue (aktualny):** Brak obsługi drag & drop (`[draggable="true"]` = 0 vs 41 w HTML).
- **Scenariusz weryfikacji w przeglądarce:** Przeciągnąć `Sienna Hewitt` poniżej `Caitlyn King` w `Design` i sprawdzić zmianę kolejności oraz komunikat statusu.

#### [PARITY-TREE-16] Brak panelu bocznego `Selection & State` (licznik + status ostatniej akcji)
- **Priorytet:** Major
- **Kategoria:** Working-Example
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 765, 932–942), `src/main.js` (linie 4237–4247)
- **Pliki docelowe:** `src/components/application/TreeView.vue`
- **Stan w HTML (oczekiwany):** Panel boczny `Selection & State` z dynamicznym licznikiem zaznaczonych (`computed`, naprawia błąd `4` vs `6` w referencji) oraz statusem ostatniej akcji.
- **Stan w Astro/Vue (aktualny):** Brak panelu bocznego.
- **Scenariusz weryfikacji w przeglądarce:** Zaznaczyć/odznaczyć węzeł, rozwinąć folder, przeciągnąć, zresetować — licznik i status aktualizują się na żywo.

#### [PARITY-TREE-17] Brak obsługi multi-select / kliknięcia wiersza oraz akcji `Reset` stanu
- **Priorytet:** Major
- **Kategoria:** Working-Example
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linia 767), `src/main.js` (linie 4295–4310, 4386–4401)
- **Pliki docelowe:** `src/components/application/TreeView.vue`
- **Stan w HTML (oczekiwany):** Niezależny multi-select wierszy + pełny reset do snapshotu początkowego.
- **Stan w Astro/Vue (aktualny):** Brak `aria-multiselectable`, `selectedIds` i resetu.
- **Scenariusz weryfikacji w przeglądarce:** Zaznaczyć 3 różne wiersze (wszystkie mają `aria-selected="true"`), kliknąć `Reset` — wraca stan początkowy.

#### [PARITY-TREE-18] Całkowity brak nawigacji klawiaturą (`ArrowUp`/`Down`/`Left`/`Right`, `Home`/`End`, `Enter`/`Space`)
- **Priorytet:** Blocker
- **Kategoria:** A11y
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 4450–4493)
- **Pliki docelowe:** `src/components/application/TreeView.vue`
- **Stan w HTML (oczekiwany):** Pełna nawigacja WAI-ARIA Tree View (plus roving `tabindex`).
- **Stan w Astro/Vue (aktualny):** Brak `@keydown` i fokusu na wierszach.
- **Scenariusz weryfikacji w przeglądarce:** Przetestować `ArrowDown`, `ArrowUp`, `ArrowRight`, `ArrowLeft`, `Home`, `End`, `Space`, `Enter`.

#### [PARITY-TREE-19] Brak `aria-multiselectable="true"` oraz błędny zestaw `aria-checked`, `aria-selected`, `aria-expanded`
- **Priorytet:** Major
- **Kategoria:** A11y
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 767–772)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 42–53, 75)
- **Stan w HTML (oczekiwany):** `aria-multiselectable="true"`, `aria-expanded` tylko dla niepustych folderów, niezależne `aria-selected` i `aria-checked="true|false|mixed"`.
- **Stan w Astro/Vue (aktualny):** Brak `aria-multiselectable`, błędne `aria-selected`, brak `aria-checked="mixed"`.
- **Scenariusz weryfikacji w przeglądarce:** Zweryfikować drzewo w Accessibility Tree DevTools.

#### [PARITY-TREE-20] Interaktywny `<label>` + `<input>` uniemożliwia niezależne zaznaczanie wiersza i checkboxa
- **Priorytet:** Minor
- **Kategoria:** A11y
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 769, 772)
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 83–87)
- **Stan w HTML (oczekiwany):** `<div data-tree-row>` z osobnym przyciskiem checkboxa, toggle i klikalną etykietą.
- **Stan w Astro/Vue (aktualny):** `<label class="tree-row">` zawsze przełącza checkbox przy kliknięciu tekstu.
- **Scenariusz weryfikacji w przeglądarce:** Kliknąć tekst nazwy (zmienia `aria-selected`, nie checkbox) oraz kliknąć checkbox (zmienia `aria-checked` i kaskadę).

#### [PARITY-TREE-21] Brak `role="status"` / `aria-live="polite"` dla komunikatu `Selection & State`
- **Priorytet:** Minor
- **Kategoria:** A11y
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html` (linie 936, 940)
- **Pliki docelowe:** `src/components/application/TreeView.vue`
- **Stan w HTML (oczekiwany):** Element statusu z `role="status" aria-live="polite"`.
- **Stan w Astro/Vue (aktualny):** Panel nie istnieje.
- **Scenariusz weryfikacji w przeglądarce:** Sprawdzić `role="status"` w Accessibility Tree.

#### [PARITY-TREE-22] Mieszany język UI / `aria-label` (PL vs EN)
- **Priorytet:** Minor
- **Kategoria:** A11y
- **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tree-views.html`
- **Pliki docelowe:** `src/components/application/TreeView.vue` (linie 43, 61), `src/pages/application-components/tree-views.astro` (linia 12)
- **Stan w HTML (oczekiwany):** Spójny język w obrębie komponentu (EN jak referencja w elementach drzewa/Working Example).
- **Stan w Astro/Vue (aktualny):** Mieszanie PL (`Drzewo katalogów`, `Zwiń ...`) z EN (`Base Components`, `Public Assets`).
- **Scenariusz weryfikacji w przeglądarce:** Sprawdzić spójność etykiet widocznych i `aria-label`.

---

## 2. `charts` (`charts.lines-and-bards.html`, `charts.activity-gauages.html`, `charts.pie-charts.html` <-> `Charts.vue` / `charts.astro`)

- **URL referencyjny:** `http://localhost:5173/#/charts` (zakładki: `line-bar-charts`, `activity-gauges`, `pie-charts`)
- **URL docelowy:** `http://localhost:4322/application-components/charts/` (3 zakładki `[role="tab"]`)
- **Zweryfikowano w przeglądarce:** Na wszystkich 3 zakładkach potwierdzono obecność zbędnego `12m/30d/7d`, brak wszystkich sekcji statycznych, brak tooltipa i crosshaira na hover, brak przełącznika `Bar chart`/`Line chart`, nieklikalną legendę, 0 suwaków/presetów w Gauge, brak izolacji/`Clear selection`/etykiety `Total / 100%` w Pie.

### Przekrojowe

#### [PARITY-CHART-01] Zbędny przełącznik `12m | 30d | 7d` zamiast kontrolek specyficznych dla każdej zakładki
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html:1313-1329`, `charts.activity-gauages.html:210-247`, `charts.pie-charts.html:135-153`
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 12–43, 66–85)
- **Stan w HTML:** Każda zakładka ma własne sterowanie (Bar/Line + toggle serii w Line&Bar, 3 suwaki + 2 presety w Gauge, 6 przycisków legendy + `Clear selection` w Pie). Brak `12m/30d/7d`.
- **Stan w Astro/Vue:** Wspólny pasek `12m | 30d | 7d` na wszystkich 3 zakładkach (martwy na `gauge` i `pie`).
- **Weryfikacja:** Sprawdzić brak zbędnego `12m/30d/7d` oraz obecność właściwych kontrolek na każdej z 3 zakładek.

#### [PARITY-CHART-02] Brak podziału na sekcje statyczne wariantów i `Working example` z kotwicami
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html:16-22,28-1502`, `charts.activity-gauages.html:16-19,24-248`, `charts.pie-charts.html:16-19,24-154`
- **Pliki docelowe:** `src/pages/application-components/charts.astro` (linie 12–28)
- **Stan w HTML:** Wyraźne sekcje z nagłówkami, opisami i kotwicami na każdej zakładce.
- **Stan w Astro/Vue:** Tylko po 1 `<ComponentPreview>` na zakładkę.
- **Weryfikacja:** Sprawdzić strukturę sekcji na wszystkich 3 zakładkach.

#### [PARITY-CHART-03] Mieszany język opisów i `aria-label` (PL vs EN)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html:14,1314,1469-1491`, `charts.activity-gauages.html:14,43,212`, `charts.pie-charts.html:14,42,137-138`
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 71, 73, 101, 122, 144)
- **Stan w HTML:** Spójne angielskie etykiety i `aria-label`.
- **Stan w Astro/Vue:** Mieszanie PL i EN.
- **Weryfikacja:** Sprawdzić `aria-label` w DevTools na wszystkich 3 zakładkach.

### Zakładka `line-bar-charts`

#### [PARITY-CHART-04] Brak sekcji `Chart tooltips & active indicators` (3 statyczne warianty)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 28–57)
- **Pliki docelowe:** `src/pages/application-components/charts.astro`
- **Stan w HTML:** 3 warianty: hollow ring + data, solid dot + data, compact value-only.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Sprawdzić widoczność 3 wariantów tooltipa/crosshair.

#### [PARITY-CHART-05] Brak sekcji `Line charts (Desktop)` (6 wariantów w siatce 3×2)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 60–356)
- **Pliki docelowe:** `src/pages/application-components/charts.astro`
- **Stan w HTML:** 6 wykresów liniowych z gradientami SVG (`No/Top/Right legend` × bez/z osiami), unikalne ID gradientów.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Sprawdzić 6 kart 3×2, brak duplikatów ID gradientów SVG, etykiety osi Y/X.

#### [PARITY-CHART-06] Brak sekcji `Bar charts (Desktop)` (6 wariantów w siatce 3×2)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 359–817)
- **Pliki docelowe:** `src/pages/application-components/charts.astro`
- **Stan w HTML:** 6 skumulowanych wykresów słupkowych (`No/Top/Right legend` × bez/z osiami).
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Sprawdzić wszystkie 6 wariantów w siatce 3×2.

#### [PARITY-CHART-07] Brak sekcji `Mobile charts (375px)` (8 wykresów w 4 kolumnach `w-[343px]`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 820–1303)
- **Pliki docelowe:** `src/pages/application-components/charts.astro`
- **Stan w HTML:** 4 kolumny × 2 wykresy (Line/Bar, No/Top legend, bez/z osiami), etykiety dwumiesięczne, `stroke-width="2.5"`, słupki `w-2.5`.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Zweryfikować 8 wykresów mobilnych.

#### [PARITY-CHART-08] Working Example: brak przełącznika `Bar chart` / `Line chart` i widoku liniowego
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 1314–1317, 1441–1465), `src/main.js` (linie 1200–1214)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** `btn-group btn-group-md` przełączający widok Bar ↔ Line (3 gradienty SVG + `stroke-width="2.5"`).
- **Stan w Astro/Vue:** Brak przełącznika i brak widoku liniowego.
- **Weryfikacja:** Kliknąć `Line chart` i wrócić do `Bar chart`; sprawdzić `aria-pressed` i widoczność ścieżek SVG.

#### [PARITY-CHART-09] Working Example: brak interaktywnego toggle serii i dynamicznego `rounded-t-sm`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 1318–1328, 1367–1438, 1458–1463), `src/main.js` (linie 1216–1238)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** Klikalne przyciski `Series 1/2/3` (`aria-pressed`), ukrycie serii w Bar (`hidden`) i Line (`opacity-0`), **przeliczenie `rounded-t-sm` na najwyższy widoczny segment**, aktualizacja wierszy tooltipa (ukrycie całego tooltipa przy 0 aktywnych seriach).
- **Stan w Astro/Vue:** Legenda jako zwykłe `<span>`; `rounded-t-sm` na sztywno na `c`.
- **Weryfikacja:** Wyłączać kolejno `Series 3`, `Series 2`, `Series 1` w widokach Bar i Line; sprawdzić `rounded-t-sm`, tooltip i całkowite zniknięcie tooltipa przy 0 seriach.

#### [PARITY-CHART-10] Working Example: brak pływającego tooltipa, crosshair i kolumn `data-demo-chart-point`
- **Priorytet:** Major | **Kategoria:** Hover-Focus | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 1332, 1344–1362, 1467–1494), `src/main.js` (linie 1240–1244, 1445–1485)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** Ciemny tooltip (`bg-neutral-900`, `left` 8%–92%, domyślnie `Dec 2027` na `92%`) + 12 kolumn `<button>` z crosshair line na `mouseover`, `focusin` i `click` działających w **obu** widokach (`Bar` i `Line`).
- **Stan w Astro/Vue:** Brak tooltipa, crosshair i interaktywnych kolumn.
- **Weryfikacja:** Hover i `Tab` po miesiącach `Jan`–`Dec` w obu widokach (`Bar` i `Line`).

#### [PARITY-CHART-11] Mikrodetale CSS/danych w Line & Bar Working Example (`h-56`, `w-7`, kolory serii, skala ≤100%)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 1320–1326, 1336, 1367–1437)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** `h-56`, `w-7`, kolor górnego segmentu `bg-brand-400/50`, kropka legendy Series 3 `bg-brand-400`, margines na tooltip (`mb-20`). *(Uwaga: w referencji `Dec` sumuje się do `120%` — znormalizować by nie wystawał poza `h-56`, oraz dopasować spójne kolory serii w Line: `Series 1 = brand-700`, `Series 2 = brand-500`, `Series 3 = brand-400`).*
- **Stan w Astro/Vue:** `h-48`, `w-6 sm:w-8`, `bg-neutral-100`/`bg-neutral-200`, brak odstępu na tooltip.
- **Weryfikacja:** Sprawdzić wymiary słupków/kontenera, brak nachodzenia tooltipa na nagłówek oraz nieprzelewanie `Dec` poza siatkę.

#### [PARITY-CHART-12] Brak `focus-visible:focus-ring` i semantyki klawiatury na kontrolkach i kolumnach
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 1315–1327, 1469–1493)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** Fokusowalna kolejność `Bar chart` → `Line chart` → `Series 1–3` → `Jan`–`Dec` z `focus-ring`.
- **Stan w Astro/Vue:** Brak fokusowalnych elementów wykresu.
- **Weryfikacja:** Przejście `Tab` przez cały `Working example`.

#### [PARITY-CHART-13] Wyrównanie siatki i etykiet osi X (`px-4`, `flex-1 text-center`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linie 1365, 1468, 1497–1498)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 101, 113–116)
- **Stan w HTML:** `px-4`, etykiety `flex-1 text-center`.
- **Stan w Astro/Vue:** `px-3`, stałe `w-6 sm:w-8`.
- **Weryfikacja:** Środek etykiety == środek słupka / crosshaira.

#### [PARITY-CHART-14] Przeliczanie sumy w tooltipie (`Total`) i dynamiczny `aria-label` kolumny przy przełączaniu serii
- **Priorytet:** Minor | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.lines-and-bards.html` (linia 1309), `.agents/skills/working-component-examples/SKILL.md`
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan oczekiwany:** Aktualizacja wierszy tooltipa, widocznej sumy (`Total`) aktywnych serii oraz `aria-label` punktu.
- **Stan w Astro/Vue:** Brak tooltipa i sum.
- **Weryfikacja:** Wyłączyć `Series 3` i sprawdzić przeliczoną sumę i `aria-label`.

### Zakładka `activity-gauges`

#### [PARITY-CHART-15] Brak statycznej macierzy `Sizes & legend variants` (12 gauge'ów: `xs/sm/md/lg` × `No/Bottom/Right legend`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 24–202)
- **Pliki docelowe:** `src/pages/application-components/charts.astro`
- **Stan w HTML:** 4 rozmiary (`160/192/240/288px`, `stroke-width` `8/12/16/18`) × 3 pozycje legendy = 12 gauge'ów.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Policzyć 12 gauge'ów i sprawdzić rozmiary oraz grubość pierścieni.

#### [PARITY-CHART-16] Working Example: brak 3 suwaków (`5%–100%`) i dynamicznej aktualizacji
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 210–241), `src/main.js` (linie 1415–1434)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** 3 suwaki (`78/68/56`), etykiety `%`, dynamiczny środek `Math.round((sum/300)*1485)` (`1,000` domyślnie, `1,485` przy 100%, `74` przy 5%) i dynamiczny `aria-label` SVG.
- **Stan w Astro/Vue:** 0 suwaków, statyczne wartości.
- **Weryfikacja:** Przeciągnąć suwaki na min/max i sprawdzić pierścienie, etykiety `%`, środek i `aria-label`.

#### [PARITY-CHART-17] Working Example: brak presetów `Reset (1,000)` i `Goal met (100%)`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 242–245), `src/main.js` (linie 1246–1268)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** 2 przyciski presetów (`78,68,56` i `100,100,100`).
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Kliknąć `Goal met (100%)` → `1,485`, następnie `Reset (1,000)` → `1,000`.

#### [PARITY-CHART-18] Geometria SVG gauge (`240×240`, `r=104/80/56`, `stroke-width=16`, `pathLength="100"`, `duration-200`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 124–126, 211–214)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 122–128)
- **Stan w HTML:** `240×240`, `78/68/56%`, `pathLength="100"`, klasy `stroke-brand-*`.
- **Stan w Astro/Vue:** `220×220`, `80/67/51%`, brak `pathLength` i `duration-200`.
- **Weryfikacja:** Sprawdzić atrybuty SVG i animację w DevTools.

#### [PARITY-CHART-19] Centralna etykieta jako HTML overlay zamiast `<text>` SVG
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 46–49, 128–131, 215–218)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 129–134)
- **Stan w HTML:** `div.absolute.inset-0` z `Active users` (`text-sm text-neutral-600`) i wartością (`text-3xl font-semibold text-neutral-900` dla `md`).
- **Stan w Astro/Vue:** Elementy `<text>` wewnątrz SVG.
- **Weryfikacja:** Zbadać DOM środka gauge'a.

#### [PARITY-CHART-20] Dynamiczny `aria-label` na `<svg>` oraz `focus-visible:focus-ring` na suwakach/presetach
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 212, 221–245), `src/main.js` (linie 1266, 1432)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** Dynamiczne `aria-label="Activity gauge showing ... active users"` i etykiety `<label>`.
- **Stan w Astro/Vue:** Statyczne `aria-label`, brak suwaków.
- **Weryfikacja:** Zmienić wartość strzałką i zweryfikować `aria-label` w Accessibility Tree.

#### [PARITY-CHART-21] Obramowanie `border border-black/10` na kropkach legendy
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.activity-gauages.html` (linie 60–62, 142–144, 155–157, 183–185, 196–198)
- **Pliki docelowe:** `src/components/application/Charts.vue` / `charts.astro`
- **Stan w HTML:** `size-2 rounded-full border border-black/10`.
- **Stan w Astro/Vue:** `size-2.5` bez `border border-black/10`.
- **Weryfikacja:** Inspekcja stylów kropek legendy.

### Zakładka `pie-charts`

#### [PARITY-CHART-22] Brak statycznej macierzy `Sizes & legend variants` (10 donutów: `xxs`–`lg` × `No/Right legend`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linie 24–127)
- **Pliki docelowe:** `src/pages/application-components/charts.astro`
- **Stan w HTML:** 5 rozmiarów (`112/160/192/240/288px`) × 2 układy legendy = 10 donutów.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Policzyć 10 statycznych donutów i sprawdzić ich rozmiary.

#### [PARITY-CHART-23] Working Example: brak izolacji kliknięciem, etykiety `Total / 100%` i przycisku `Clear selection`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linie 135–153), `src/main.js` (linie 1178–1198, 1270–1283)
- **Pliki docelowe:** `src/components/application/Charts.vue`
- **Stan w HTML:** Kliknięcie wycinka/legendy izoluje serię (reszta `opacity-30`), aktualizuje środek (`Total / 100%` → `Series X / Y%`), podświetla kafelek legendy (`border-brand-500 bg-brand-50`) i pokazuje `Clear selection`.
- **Stan w Astro/Vue:** Tylko hover, pusty środek, brak izolacji i brak `Clear selection`.
- **Weryfikacja:** Kliknąć `Series 2`, sprawdzić środek, `opacity-30`, podświetlenie kafelka i `Clear selection`, potem wyczyścić wybór.

#### [PARITY-CHART-24] Proporcje donuta (`240×240`, `viewBox="0 0 100 100"`, `r="37.5"`, `stroke-width="25"`, `pathLength="100"`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linie 42–43, 136–138)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 53, 144–154)
- **Stan w HTML:** Pierścień wypełnia 100% ramki, otwór dokładnie 50% średnicy.
- **Stan w Astro/Vue:** `180×180`, `r="64"`, `stroke-width="28"`.
- **Weryfikacja:** Zmierzyć wymiary i atrybuty SVG w DevTools.

#### [PARITY-CHART-25] Niezgodne dane procentowe 6 serii (`20/25/15/12/18/10%`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linie 43, 138, 144–149)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 45–52)
- **Stan w HTML:** `20%, 25%, 15%, 12%, 18%, 10%`.
- **Stan w Astro/Vue:** `32%, 22%, 18%, 12%, 10%, 6%`.
- **Weryfikacja:** Porównać wartości na legendzie i `stroke-dasharray`.

#### [PARITY-CHART-26] Layout legendy jako siatka 2-kolumnowa `<button>` (3×2)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linie 143–150)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 163–174)
- **Stan w HTML:** `grid grid-cols-2 gap-2.5 min-w-[300px]` z przyciskami, kropka `border-black/10`, pogrubiony procent po prawej.
- **Stan w Astro/Vue:** Pionowa lista `<ul><li>` z nawiasami.
- **Weryfikacja:** Sprawdzić układ 3×2 i wyrównanie procentów.

#### [PARITY-CHART-27] A11y i klawiatura na wycinkach `<circle>` SVG (`tabindex`, `role`, `aria-label`, `aria-pressed`, `Enter`/`Space`)
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linia 138), `src/main.js` (linie 1487–1493)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 145–161)
- **Stan w HTML:** Fokusowalny `<circle>` reagujący na `Enter`/`Space` (plus dodać widoczny focus indicator i `aria-pressed`).
- **Stan w Astro/Vue:** Brak obsługi klawiatury i ARIA.
- **Weryfikacja:** Przejść `Tab` na wycinek SVG, nacisnąć `Enter` i `Space`.

#### [PARITY-CHART-28] Elementy legendy jako natywne `<button type="button">` z `focus-visible:focus-ring` i `aria-pressed`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `charts.pie-charts.html` (linie 144–149)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 164–173)
- **Stan w HTML:** Przyciski `<button>` osiągalne przez `Tab`.
- **Stan w Astro/Vue:** `<li>` niedostępne z klawiatury.
- **Weryfikacja:** Przejść `Tab` przez 6 przycisków legendy.

#### [PARITY-CHART-29] Opacity wygaszonych wycinków (`0.3` + `duration-150`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `src/main.js` (linia 1183), `charts.pie-charts.html` (linia 138)
- **Pliki docelowe:** `src/components/application/Charts.vue` (linie 156, 158)
- **Stan w HTML:** `opacity-30` (`0.3`), `duration-150`.
- **Stan w Astro/Vue:** `0.35`.
- **Weryfikacja:** Sprawdzić computed `opacity: 0.3` po izolacji wycinka.

---

## 3. `date-pickers` (`application-components/date-pickers.html` <-> `DatePicker.vue` / `date-pickers.astro`)

- **URL referencyjny:** `http://localhost:5173/#/date-pickers`
- **URL docelowy:** `http://localhost:4322/application-components/date-pickers/`
- **Zweryfikowano w przeglądarce:** Potwierdzono brak podglądu zakresu na hover po kliknięciu pierwszego dnia, rozdzielone kółka `brand-50` zamiast ciągłej wstęgi `neutral-100`, asymetryczne ikony `<`/`>`, niezgodność początkowego presetu `This week` z zakresem `Dec 10–16`, brak 4 presetów, brak dual-month, brak triggera popovera i brak wariantu single-date.

#### [PARITY-DP-01] Brak statycznej sekcji `Dual date range pickers` (`Placeholder` + `Selected range` + triggery)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 28–391)
- **Pliki docelowe:** `src/pages/application-components/date-pickers.astro` (linie 11–17)
- **Stan w HTML:** Dwa pełne dual-month warianty statyczne i triggery (default + `is-focused`).
- **Stan w Astro/Vue:** Brak — tylko 1 karta interaktywna.
- **Weryfikacja:** Sprawdzić obecność sekcji i obu stanów na `/application-components/date-pickers/`.

#### [PARITY-DP-02] Brak statycznej sekcji `Compact range pickers` (`w-80`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 394–565)
- **Pliki docelowe:** `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** 2 karty `w-80` z piętrowymi inputami, linkami inline presetów i stopką `grid-cols-2`.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Sprawdzić warianty compact na desktop i 390px.

#### [PARITY-DP-03] Brak statycznej sekcji `Single date pickers` (`w-80`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 568–727)
- **Pliki docelowe:** `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** 2 karty (`Placeholder` / `Selected date`) z inputem + przyciskiem `Today`.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Sprawdzić obecność obu kart single-date.

#### [PARITY-DP-04] Brak sekcji `Modal & overlay showcase` (ciemne tło `bg-neutral-700`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 730–794)
- **Pliki docelowe:** `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** Siatka 8 + 4 z `shadow-2xl` na `bg-neutral-700`.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Sprawdzić układ i kontrast na ciemnym tle.

#### [PARITY-DP-05] Brak kropek wskaźnika wydarzeń (`eventDates`) na wielu dniach
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 88, 121, 155, 166, 266, 299, 332, 343, 443, 525, 611, 687)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 128–143)
- **Stan w HTML:** Kropki `bg-brand-600` pod Jan 1, Jan 30, Feb 4, Feb 14 (ukrywane na aktywnych krańcach).
- **Stan w Astro/Vue:** Kropka wyłącznie na `todayDay`.
- **Weryfikacja:** Sprawdzić widoczność kropek wydarzeń w sekcjach statycznych.

#### [PARITY-DP-06] Brak nawigacji kotwicowej do 5 sekcji strony
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 16–22)
- **Pliki docelowe:** `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** Nawigacja skrótowa (`Dual date range`, `Compact range`, `Single date`, `Showcase cards`, `Working example`).
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Kliknąć linki/kotwice i sprawdzić przewijanie.

#### [PARITY-DP-07] Niestabilna liczba wierszy tygodni (5 vs 6 tygodni — skok wysokości)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linia 2118)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 35–38)
- **Stan w HTML:** Stała siatka 42 komórek (6 tygodni) w interaktywnym pickerze.
- **Stan w Astro/Vue:** Dynamicznie 5 lub 6 wierszy.
- **Weryfikacja:** Przeklikać 12 miesięcy i sprawdzić stałą wysokość karty.

#### [PARITY-DP-08] Błędny stan domyślny (`Jan 2027`, `Last week`, 9 presetów zamiast 6 z wymyślonym `First half`)
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linia 805), `src/main.js` (linie 2277–2288, 2340–2349)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 5–18, 74–75)
- **Stan w HTML:** `January 2027`, `today=2027-01-30`, zakres `2027-01-08` – `2027-01-14`, preset `Last week`, 9 presetów (`Today`, `Yesterday`, `This week`, `Last week`, `This month`, `Last month`, `This year`, `Last year`, `All time`).
- **Stan w Astro/Vue:** `Dec 2026`, `10–16`, aktywny `This week` (sprzeczny!), brak 4 presetów, nadmiarowy `First half`, hardcoded `year=2026; month=11`.
- **Weryfikacja:** Na starcie podświetlony `Last week` odpowiada `Jan 8 – Jan 14, 2027`; kliknięcie `Last month` / `Last year` przeskakuje do odpowiedniego miesiąca/roku.

#### [PARITY-DP-09] Brak modelu dat ISO (`YYYY-MM-DD`) — zakres przesuwa się przy zmianie miesiąca
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2073–2081, 2134–2138, 2250–2269)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 7–8, 59–70, 80–87)
- **Stan w HTML:** Pełne daty ISO umożliwiające wybór zakresu między dwoma miesiącami i utrzymanie zaznaczenia podczas nawigacji.
- **Stan w Astro/Vue:** Zwykłe liczby dni `startDay`/`endDay`.
- **Weryfikacja:** Wybrać `8–14` stycznia, przejść na marzec — dni `8–14` marca NIE mogą być zaznaczone; wybór `25 Feb – 5 Mar` musi działać płynnie.

#### [PARITY-DP-10] Brak podglądu zakresu na `hover` i `focusin` (`pickingEnd`)
- **Priorytet:** Blocker | **Kategoria:** Hover-Focus | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2165–2223, 2361–2386)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 59–70, 128–143)
- **Stan w HTML:** Po kliknięciu daty startowej hover/focusin wyświetla wstęgę `bg-brand-50`, punkt docelowy `bg-brand-500 ring-2 ring-brand-200`, odwraca kierunek gdy `hover < start`, aktualizuje inputy Start/End na żywo i czyści podgląd po opuszczeniu siatki.
- **Stan w Astro/Vue:** Brak jakiegokolwiek `hoverDate` / `pickingEnd`.
- **Weryfikacja:** Kliknąć dzień `8`, najechać na `15`, cofnąć na `4`, opuścić siatkę — zweryfikować wstęgę `bg-brand-50`, ring, inputy i czyszczenie.

#### [PARITY-DP-11] Błędny wygląd stanu `today` (brak `bg-neutral-100`, zły kolor i rozmiar kropki)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 121, 299, 472, 640), `src/main.js` (linie 2145–2153, 2199–2200)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 135, 142), `src/styles/components/data-display.css` (linie 177–180 — nie psuć istniejących klas dla referencji!)
- **Stan w HTML:** `bg-neutral-100 text-neutral-900 font-medium` + kropka `size-1.5 bottom-1` (dual) / `size-1 bottom-0.5` (compact).
- **Stan w Astro/Vue:** Przez `.calendar-day.is-today` brak tła `bg-neutral-100`, fioletowy tekst `brand-700`, kropka `size-1`.
- **Weryfikacja:** Sprawdzić tło `neutral-100`, tekst `neutral-900` i rozmiar kropki na niezaznaczonym `today`.

#### [PARITY-DP-12] Brak stanu `is-focused` triggera i konflikt `font-medium` vs `font-semibold` na presetach
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 44, 223), `src/main.js` (linie 2091–2098)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 97–102)
- **Stan w HTML:** Wykluczające się klasy wagi fontu na presetach (`600` dla aktywnego, `500` dla nieaktywnego); trigger w stanie `is-focused`.
- **Stan w Astro/Vue:** Oba tokeny jednocześnie + brak triggera.
- **Weryfikacja:** Computed `font-weight` aktywnego presetu musi wynosić `600`.

#### [PARITY-DP-13] `Reset` nie przywraca miesiąca/roku, stanu `applied` ani komunikatu statusu
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2339–2358)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 159–161)
- **Stan w HTML:** Pełny reset dat, widoku (`January 2027`), presetu, triggera i `role="status"`.
- **Stan w Astro/Vue:** Nie resetuje `year`/`month`.
- **Weryfikacja:** Przejść 2 miesiące dalej i kliknąć `Reset` — wraca na `January 2027`.

#### [PARITY-DP-14] Brak wrappera paska zakresu (`rounded-l-full` / `rounded-r-full`) i błędny kolor `in-range`
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 274–281, 532–538), `src/main.js` (linie 2155, 2212–2221)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 128–143)
- **Stan w HTML:** Wrapper `<div>` wokół każdego dnia z ciągłym tłem `bg-neutral-100` (lub `bg-brand-50` na hover preview) i zaokrągleniami na początku/końcu zakresu oraz krawędziach tygodnia (`Mo`/`Su`).
- **Stan w Astro/Vue:** Rozdzielone fioletowe kółka `brand-50` bezpośrednio na `<button>`.
- **Weryfikacja:** Zakres `Jan 8–14` musi tworzyć ciągłą wstęgę bez luk z zaokrągleniami na poniedziałku i niedzieli.

#### [PARITY-DP-15] Asymetryczne ikony nawigacji miesięcy (`arrows-24` ← vs `chevron-right` >) i zły rozmiar
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 69–71, 139–141, 846–861, 902–908)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 113, 119)
- **Stan w HTML:** Symetryczne szewrony `size-5` (`20px`) — np. `chevron-right` z `rotate-180` dla lewego.
- **Stan w Astro/Vue:** Strzałka z trzonkiem po lewej (`arrows/arrows-24`) i szewron po prawej, oba `size-4` (`16px`).
- **Weryfikacja:** Obie ikony są lustrzanym odbiciem szewronów `20×20px`.

#### [PARITY-DP-16] Szerokość kontenera i rozjechana siatka 7 kolumn (luki między komórkami)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 51–52, 67, 135, 829–855)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 91–92, 109–110, 123)
- **Stan w HTML:** Dual picker `w-fit inline-flex`, kolumny ściśle przylegające (`column-gap: 0`, brak luk przerywających wstęgę).
- **Stan w Astro/Vue:** `max-w-xl` z jednym miesiącem daje 12–14px przerw między kolumnami.
- **Weryfikacja:** W DevTools `column-gap: 0` i ciągła wstęga tła bez szczelin.

#### [PARITY-DP-17] Stopka i inputy dat (struktura DOM)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 867–881, 918–921)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 148–163)
- **Stan w HTML:** Dual: inputy `.input-control.input-sm` (`Start – End`) + `Cancel` (`btn-secondary btn-md`) / `Apply` (`btn-primary btn-md`). Compact/single: inputy nad siatką + stopka `grid-cols-2`.
- **Stan w Astro/Vue:** Sam tekst `<strong>` i przycisk `Reset`.
- **Weryfikacja:** Obecność inputów oraz `Cancel` / `Apply`.

#### [PARITY-DP-18] Rozmiar/pozycja kropki `today` oraz szerokość sidebaru
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 52, 88, 121, 443, 830)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 92, 141–142)
- **Stan w HTML:** Dual `size-1.5 bottom-1`, compact `size-1 bottom-0.5`.
- **Stan w Astro/Vue:** Stałe `size-1 bottom-1`.
- **Weryfikacja:** Porównać wizualnie odstęp kropki od cyfry.

#### [PARITY-DP-19] Brak separatora `border-r` między dwoma miesiącami i zduplikowany hover na strzałkach
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 67, 844)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 112, 118)
- **Stan w HTML:** `border-r border-neutral-200` na lewym miesiącu; czysty `.btn-tertiary`.
- **Stan w Astro/Vue:** Brak drugiego miesiąca i separatora.
- **Weryfikacja:** Widoczny separator między `January` a `February`.

#### [PARITY-DP-20] Kursor `pointer` na nieklikalnych dniach spoza miesiąca
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 84–87)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 127, 144)
- **Stan w HTML:** `cursor: default` dla dni spoza miesiąca.
- **Stan w Astro/Vue:** `.calendar-day` wymusza `cursor: pointer`.
- **Weryfikacja:** Hover na wyszarzonym dniu spoza miesiąca daje `cursor: default`.

#### [PARITY-DP-21] Brak interaktywnego widoku dual-month (`January 2027` + `February 2027`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 843–865), `src/main.js` (linie 2105–2114)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`
- **Stan w HTML:** 2 sąsiadujące miesiące współdzielące stan wyboru i hover; `<` tylko po lewej, `>` tylko po prawej.
- **Stan w Astro/Vue:** Tylko 1 miesiąc.
- **Weryfikacja:** Kliknąć `>` po prawej (`Feb + Mar`), wybrać zakres przekraczający miesiąc (`Feb 25 – Mar 5`).

#### [PARITY-DP-22] Brak interaktywnego triggera popovera i natywnego `<div popover>`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 808–827)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`, `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** Trigger `popovertarget` z dynamiczną etykietą zakresu otwierający natywny popover z `Esc` / light-dismiss.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Kliknąć trigger, zmienić zakres, kliknąć `Apply` — etykieta triggera aktualizuje się; `Esc` zamyka popover.

#### [PARITY-DP-23] Brak modelu `draft` vs `applied`, przycisków `Cancel`/`Apply` i `role="status"`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 814, 878–879, 896, 919–920), `src/main.js` (linie 2307–2337)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`
- **Stan w HTML:** `Cancel` cofa niezatwierdzone zmiany; `Apply` zatwierdza i aktualizuje trigger oraz `role="status"`.
- **Stan w Astro/Vue:** Brak `draft`/`applied`, brak `Cancel`/`Apply` i brak statusu.
- **Weryfikacja:** Przetestować `Cancel` (cofnięcie) i `Apply` (zatwierdzenie + status).

#### [PARITY-DP-24] Brak inputów `Start` / `End` aktualizowanych na żywo (w tym podczas hover)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 868–876, 910–913), `src/main.js` (linie 2100–2103, 2175–2178)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`
- **Stan w HTML:** Inputy readonly odświeżane przy kliknięciu, presecie, `Cancel`, `Reset` oraz **hover preview**.
- **Stan w Astro/Vue:** Brak `<input>`.
- **Weryfikacja:** Sprawdzać zmianę wartości inputów podczas przesuwania kursora po dniach.

#### [PARITY-DP-25] Brak interaktywnego **Single Date Picker** w Working Example (z przyciskiem `Today`)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html` (linie 887–923), `src/main.js` (linie 2251–2252, 2299–2305, 2315–2324, 2339–2358)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`, `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** Drugi interaktywny widget `mode="single"` z przyciskiem `Today` (`2027-01-30`), `Cancel`, `Apply`, `Reset` i statusem.
- **Stan w Astro/Vue:** Brak trybu `single`.
- **Weryfikacja:** Kliknąć inny dzień, potem `Today` → `Apply` → trigger pokazuje `Jan 30, 2027`.

#### [PARITY-DP-26] Brak 4 presetów (`Last month`, `This year`, `Last year`, `All time`) i przewijania miesiąca
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2061–2071, 2275–2297)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`
- **Stan w HTML:** Komplet 9 presetów z nawigacją do docelowego miesiąca/roku.
- **Stan w Astro/Vue:** 6 presetów bez nawigacji.
- **Weryfikacja:** Przeklikać wszystkie 9 presetów.

#### [PARITY-DP-27] Nieprawidłowy `aria-selected` na `<button>` (zamienić na `aria-pressed` lub pełny `grid`)
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2120–2156, 2205)
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 123–145)
- **Stan w HTML:** `aria-pressed` na `<button>` (lub pełne `role="row"`/`columnheader`/`gridcell`).
- **Stan w Astro/Vue:** Niepoprawne `aria-selected` na `<button>`.
- **Weryfikacja:** Brak błędów ARIA w Accessibility Tree.

#### [PARITY-DP-28] Brak obsługi klawiatury w siatce kalendarza i podglądu na `focusin`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2373–2375)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`
- **Stan w HTML:** Nawigacja klawiaturą (`Arrow*`, `Home`/`End`, `PageUp`/`PageDown`, `Escape`) + podgląd `focusin` + roving `tabindex`.
- **Stan w Astro/Vue:** Brak.
- **Weryfikacja:** Przetestować wybór zakresu i podgląd samą klawiaturą.

#### [PARITY-DP-29] Brak pełnych `aria-label` dat, `aria-current="date"`, `aria-pressed` na presecie i `aria-live` na miesiącu
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 2091–2098, 2145, 2154)
- **Pliki docelowe:** `src/components/application/DatePicker.vue`
- **Stan w HTML:** Pełna semantyka dat, presetów i nagłówków.
- **Stan w Astro/Vue:** Czytnik czyta same cyfry.
- **Weryfikacja:** Sprawdzić `Accessible Name` w DevTools Accessibility Tree.

#### [PARITY-DP-30] Brak jawnego `focus-visible:focus-ring` na przyciskach presetów
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html`
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 97–102)
- **Stan w HTML:** Spójny `focus-ring`.
- **Stan w Astro/Vue:** Tylko domyślny outline.
- **Weryfikacja:** `Tab` po presetach.

#### [PARITY-DP-31] Niespójny język `aria-label` (PL vs EN)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/date-pickers.html`
- **Pliki docelowe:** `src/components/application/DatePicker.vue` (linie 112, 118, 123), `src/pages/application-components/date-pickers.astro`
- **Stan w HTML:** Spójne angielskie `aria-label`.
- **Stan w Astro/Vue:** Mieszanie PL z EN.
- **Weryfikacja:** Sprawdzić etykiety w drzewie dostępności.

---

## 4. `calendar` (`application-components/calendar.html` <-> `Calendar.vue` / `calendar.astro`)

- **URL referencyjny:** `http://localhost:5173/#/calendar`
- **URL docelowy:** `http://localhost:4322/application-components/calendar/`
- **Zweryfikowano w przeglądarce:** Potwierdzono brak linii bieżącej godziny (`2:20 PM`) w widoku `Week` (jest tylko w `Day`), `badge-gray` zamiast `badge-modern`, brak mini-kalendarza i szczegółów wydarzenia z awatarami w `Day`, brak klikalności wydarzeń, brak nawigacji `←/Today/→` i Search, brak statycznych sekcji Desktop + Mobile.

#### [PARITY-CAL-01] Brak statycznych sekcji showcase Month / Week / Day (desktop + mobile)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 16–21, 27–655)
- **Pliki docelowe:** `src/pages/application-components/calendar.astro` (linie 12–16)
- **Stan w HTML:** 4 sekcje (`Month view`, `Week view`, `Day view`, `Working example`) z paskiem kotwic, w tym makiety desktop i mobile.
- **Stan w Astro/Vue:** Tylko pojedynczy `<Calendar client:load />`.
- **Weryfikacja:** Sprawdzić obecność wszystkich 4 sekcji i linków kotwicowych.

#### [PARITY-CAL-02] Brak wariantów mobilnych (Month dots + agenda, Week mobile, Day mobile)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 259–334, 447–496, 606–653)
- **Pliki docelowe:** `src/components/application/Calendar.vue`, `src/pages/application-components/calendar.astro`
- **Stan w HTML:** Układy mobilne (kropki + agenda pod siatką w Month, skompaktowana oś czasu w Week/Day).
- **Stan w Astro/Vue:** Wyłącznie scrollowanie poziome `min-w-[640px]`.
- **Weryfikacja:** Sprawdzić widoki mobilne (`375px`).

#### [PARITY-CAL-03] Rozbieżność zbioru danych, miesiąca i dnia `today` (`Dec 2026` vs `Jan 2027`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 38–47, 85–255, 350–436, 512–549, 679–827)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 18–31, 46–68, 101–111, 238)
- **Stan w HTML:** `January 2027`, `Week 1`, `Fri Jan 8, 2027`, spójne godziny i tony wydarzeń.
- **Stan w Astro/Vue:** `December 2026`, `Week 52`, `Sun Dec 27`, niespójne `Product demo` (`time: "2:20 PM"` przy `startHour: 14`).
- **Weryfikacja:** Porównać miesiąc, `today` i rozkład kafelków wydarzeń z referencją.

#### [PARITY-CAL-04] Brak pełnego paska narzędzi (Search, Prev/Today/Next, `Add event` z `+`) w nagłówku
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 50–71, 359–367, 521–529)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 99–125)
- **Stan w HTML:** Search (`general/search-lg`), grupa `← / Today / →`, przełącznik widoku, przycisk `Add event` (`general/plus`).
- **Stan w Astro/Vue:** Tylko przełącznik `month | week | day`.
- **Weryfikacja:** Sprawdzić obecność wszystkich kontrolek i ikon w nagłówku.

#### [PARITY-CAL-05] Brak mini-kalendarza i panelu szczegółów wydarzenia (awatar grupa, goście, opis, Zoom) w sidebarze Day view
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 558–601, 835–873)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 236–251)
- **Stan w HTML:** Mini-kalendarz miesiąca + szczegóły wybranego wydarzenia + `.avatar-group` z 5 awatarami (`/assets/avatars-users/Image.jpg`–`Image-4.jpg`) + `About this event` + link Zoom.
- **Stan w Astro/Vue:** Tylko data, licznik i płaska lista wydarzeń (`<img>` = 0).
- **Weryfikacja:** W widoku `Day` sprawdzić mini-kalendarz, 5 załadowanych awatarów (bez 404), liczbę gości, opis i link.

#### [PARITY-CAL-06] Brak wariantów kafelków (`+X more...`, prefiks `•`, jednoliniowy wariant 30 min)
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 94, 101, 135, 404, 772)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 156–163, 198–206, 219–227)
- **Stan w HTML:** Wskaźnik overflow `X more...`, prefiks `•` oraz kompaktowy układ 1-liniowy dla 30 min.
- **Stan w Astro/Vue:** Jeden sztywny format.
- **Weryfikacja:** Sprawdzić przepełnione dni w Month i 30-min sloty w Week.

#### [PARITY-CAL-07] Brak klikalnych wydarzeń oraz stanów `hover`, `focus-visible` i `selected` (`ring-2 ring-brand-500`)
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 817–825), `src/main.js` (linie 933–949)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 156–163, 198–206, 219–227, 242–249)
- **Stan w HTML:** Klikalne wydarzenia z `hover`, `focus-visible` i `ring-2 ring-brand-500` aktualizujące szczegóły w sidebarze.
- **Stan w Astro/Vue:** Statyczne `<div>`-y bez reakcji.
- **Weryfikacja:** Kliknąć wydarzenie / przejść `Tab` — aktualizuje się `ring-2 ring-brand-500` i panel szczegółów.

#### [PARITY-CAL-08] Brak przygaszonych wydarzeń z sąsiednich miesięcy (`outside` `opacity-50`)
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 86–106, 693–696)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 70–73)
- **Stan w HTML:** `opacity-50` na wydarzeniach dni `outside`.
- **Stan w Astro/Vue:** `if (outside) return []`.
- **Weryfikacja:** Sprawdzić dni z poprzedniego/następnego miesiąca w Month view.

#### [PARITY-CAL-09] Statyczny podtytuł nagłówka nie zmienia się przy przełączaniu Month / Week / Day
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 44–47, 355–356, 517–518, 679), `src/main.js` (linie 969–971)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 107–110)
- **Stan w HTML:** Zakres dat i opis widoku zmieniają się zależnie od `Month`/`Week`/`Day`.
- **Stan w Astro/Vue:** Zawsze `December 2026` / `Dec 1, 2026 – Dec 31, 2026`.
- **Weryfikacja:** Przełączyć `Month` → `Week` → `Day` i sprawdzić aktualizację nagłówka/zakresu.

#### [PARITY-CAL-10] Kolizja (nakładanie się) nowo dodanych wydarzeń w widokach Week i Day
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 786, 826), `src/main.js` (linie 1509–1526)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 75–94, 198–206, 219–227)
- **Stan w HTML:** Dodane wydarzenia nie nakładają się na siebie.
- **Stan w Astro/Vue:** Wszystkie lądują na `top: 130px; height: 60px` i zasłaniają się nawzajem.
- **Weryfikacja:** Dodać 2 wydarzenia (`QA Sync`, `Design QA`) i sprawdzić widoczność obu w Week i Day.

#### [PARITY-CAL-11] Brak atrybutu `required` na inpucie i ikony `plus` na przycisku dodawania
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 672–673)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 257–265)
- **Stan w HTML:** `required` i ikona `general/plus`.
- **Stan w Astro/Vue:** Brak obu.
- **Weryfikacja:** Kliknąć `Add event` na pustym polu i sprawdzić ikonę `+`.

#### [PARITY-CAL-12] Niespójny ton (`brand` vs `emerald`) i brak metadanych (`guests`, `notes`) nowo dodanego wydarzenia
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js` (linie 1512–1523)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 84–92)
- **Stan w HTML:** Ton `emerald`, `3:00 PM`, `guests`, `notes`.
- **Stan w Astro/Vue:** `brand`, `11:00 AM`, brak metadanych.
- **Weryfikacja:** Dodać wydarzenie i otworzyć je w panelu szczegółów.

#### [PARITY-CAL-13] Brak linii bieżącej godziny `2:20 PM` w widoku tygodniowym (`week`)
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 438–442, 490–494, 794–798)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 170–210)
- **Stan w HTML:** Pozioma linia `2:20 PM` (`top-[341px]`, etykieta `text-brand-600`, kropka `size-2`, linia `h-0.5 bg-brand-600`) jest obecna **zarówno w Week, jak i Day**.
- **Stan w Astro/Vue:** W widoku `week` całkowicie jej brakuje (jest tylko w `day`).
- **Weryfikacja:** Przełączyć na `Week` i potwierdzić widoczność etykiety `2:20 PM`, kropki i linii przez wszystkie 7 kolumn.

#### [PARITY-CAL-14] Błędny wariant badge tygodnia (`badge-gray` zamiast `badge-modern`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 45, 262, 355, 450, 517, 609)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linia 108)
- **Stan w HTML:** `badge badge-pill badge-sm badge-modern`.
- **Stan w Astro/Vue:** `badge-gray`.
- **Weryfikacja:** Computed styles: białe tło, obramowanie `#d4d4d4`, `shadow-xs`.

#### [PARITY-CAL-15] Podwójne obramowania prawej (Sun) i dolnej krawędzi siatki Month view
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 115, 152, 186, 221, 226–254)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linia 140)
- **Stan w HTML:** Brak `border-r` na ostatniej kolumnie i `border-b` na ostatnim wierszu.
- **Stan w Astro/Vue:** Wszystkie 35 komórek ma oba obramowania.
- **Weryfikacja:** Prawy dolny róg siatki ma linie `1px`, nie `2px`.

#### [PARITY-CAL-16] Szerokość sidebara w Day view (`280px` vs `340px`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 532, 804)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linia 213)
- **Stan w HTML:** `340px` na desktopie.
- **Stan w Astro/Vue:** `280px`.
- **Weryfikacja:** Zmierzyć szerokość `<aside>` w Day view (>=1024px).

#### [PARITY-CAL-17] Użycie `opacity-80` dla etykiet czasu zamiast tokenów `*-600` / `neutral-500`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 88–253, 397–434)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 34–42, 162, 205, 226, 248)
- **Stan w HTML:** Jawne klasy koloru godziny (`*-600` / `neutral-500`).
- **Stan w Astro/Vue:** Dziedziczone `*-700` z `opacity-80`.
- **Weryfikacja:** Sprawdzić computed color i kontrast godziny.

#### [PARITY-CAL-18] Tło paska dni w Week view i brak `badge-brand` dla bieżącego dnia w nagłówku demo
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 680, 745)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linia 172)
- **Stan w HTML:** `bg-neutral-50` w pasku dni Week demo oraz `badge-brand` `Fri Jan 8`.
- **Stan w Astro/Vue:** `bg-white`, brak badge'a dnia.
- **Weryfikacja:** Porównać nagłówek Week demo.

#### [PARITY-CAL-19] Brakujące ikony systemu (`plus`, `search-lg`, `settings-01`, chevrony)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 52, 56, 60, 65, 68, 561, 563, 578, 673)
- **Pliki docelowe:** `src/components/application/Calendar.vue`
- **Stan w HTML:** Ikony `<Icon>` we wszystkich przyciskach toolbara, `Add event`, mini-kalendarza i szczegółów wydarzenia.
- **Stan w Astro/Vue:** 0 ikon.
- **Weryfikacja:** Sprawdzić obecność ikon SVG w kalendarzu.

#### [PARITY-CAL-20] Spójność nazw i godzin wydarzeń między widokami (nie kopiować literówek z referencji)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 233, 404, 486, 546)
- **Pliki docelowe:** `src/components/application/Calendar.vue`
- **Stan oczekiwany:** `Friday standup` (zamiast `Monday standup` w piątek), `12:45 PM`, spójna godzina `Catch up w/ Alex`.
- **Weryfikacja:** Sprawdzić nazwy i godziny w Month / Week / Day.

#### [PARITY-CAL-21] Working Example: brak interaktywnego podglądu szczegółów wydarzenia po kliknięciu
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 817–873), `src/main.js` (linie 933–949)
- **Pliki docelowe:** `src/components/application/Calendar.vue`
- **Stan w HTML:** Kliknięcie wydarzenia aktualizuje tytuł, godzinę, gości i notatki w sidebarze.
- **Stan w Astro/Vue:** Brak logiki.
- **Weryfikacja:** Kliknąć `Friday standup` oraz nowo dodane wydarzenie — panel szczegółów aktualizuje się.

#### [PARITY-CAL-22] Working Example: brak działającej nawigacji `Prev` / `Today` / `Next` oraz klikalnego mini-kalendarza
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 54–62, 360–364, 522–526, 560–573)
- **Pliki docelowe:** `src/components/application/Calendar.vue`
- **Stan oczekiwany:** Działające `Prev`/`Today`/`Next` i klikalny wybór dnia w mini-kalendarzu.
- **Stan w Astro/Vue:** Brak przycisków i mini-kalendarza.
- **Weryfikacja:** Kliknąć `Next`, `Prev`, `Today` oraz dzień w mini-kalendarzu.

#### [PARITY-CAL-23] Working Example: czysta propagacja nowo dodanego wydarzenia w Month / Week / Day bez kolizji
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 706, 786, 826), `src/main.js` (linie 1509–1526)
- **Pliki docelowe:** `src/components/application/Calendar.vue`
- **Stan oczekiwany:** Nowe wydarzenie widoczne bez nachodzenia na siebie we wszystkich 3 widokach i otwieralne w panelu szczegółów.
- **Stan w Astro/Vue:** Kolizja na `11:00 AM` w Week/Day i brak klikalności.
- **Weryfikacja:** Dodać 2 wydarzenia i sprawdzić wszystkie 3 widoki.

#### [PARITY-CAL-24] Mieszany język UI (PL vs EN) w `Calendar.vue`
- **Priorytet:** Minor | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html`
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 113, 260–261), `src/pages/application-components/calendar.astro`
- **Stan w HTML:** Spójny język EN w widgecie.
- **Stan w Astro/Vue:** Mieszanie PL (`Nowe wydarzenie...`, `Widok kalendarza`) z EN.
- **Weryfikacja:** Sprawdzić placeholdery i `aria-label`.

#### [PARITY-CAL-25] Wydarzenia jako nieinteraktywne `<div>` zamiast `<button type="button">` z `focus-visible` i `aria-pressed`
- **Priorytet:** Blocker | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 817–825), `src/main.js` (linie 1510–1511)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 156–163, 198–206, 219–227, 242–249)
- **Stan w HTML:** Natywne `<button type="button">` dostępne z klawiatury.
- **Stan w Astro/Vue:** `<div>`-y.
- **Weryfikacja:** Nawigacja `Tab`/`Enter`/`Space` po wydarzeniach + widoczny focus ring.

#### [PARITY-CAL-26] Niespójne / błędne atrybuty ARIA (`2:20 PM`, `<aside>`, nazwy przycisków widoku)
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/calendar.html` (linie 438, 667–669)
- **Pliki docelowe:** `src/components/application/Calendar.vue` (linie 122, 229, 236)
- **Stan w HTML:** `aria-label="Current time 2:20 PM"` w Week i Day, poprawne nazwy `Month view` / `Week view` / `Day view`, spójny `aria-label` na `<aside>`.
- **Stan w Astro/Vue:** Brak `aria-label` linii czasu, lowercase `month`/`week`/`day`.
- **Weryfikacja:** Sprawdzić `Accessible Name` w Accessibility Tree.


---

## Fala 1 — Interaktywne Application Components (`.vue`)

Zakres: 9 stron (14 zakładek łącznie), 117 rozbieżności `PARITY-*`. Audyt statyczny + porównanie na żywo w przeglądarce (`http://localhost:5173` vs `http://localhost:4322`, viewport `1225×900`).

### 1. `activity-feeds` (10 defektów)

#### [PARITY-ACT-01] Brak sekcji 1 „Feed item variants” (`sm`/`md` × `Connector: True/False` × 4 typy wpisów)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:24-452`
- **Pliki docelowe:** `src/pages/application-components/activity-feeds.astro`, `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** Sekcja `#activity-feed-items` z 2 kartami (`Size sm (32px avatar)` i `Size md (40px avatar)`), każda z 2 kolumnami (`Connector: True/False`) i 4 typami wpisów (invite, PDF, labels, comment) + linki kotwicowe.
- **Stan w Astro/Vue:** Tylko pojedynczy uproszczony `<ActivityFeed client:load />` w `max-w-xl`.
- **Weryfikacja:** Sprawdzić obecność obu sekcji, obu kart rozmiarów, kolumn `Connector: True/False` i 16 wariantów wpisów.

#### [PARITY-ACT-02] Brak bogatych typów wpisów (PDF, badges etykiet, dymek komentarza, linki akcji)
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:58,78-91,110-116,135-139,511-524,545-551,571-575`, `src/main.js:1559-1567`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** Linki `text-brand-700 hover:underline`, ikona PDF (`#D92D20`) + `Tech requirements.pdf` / `720 KB`, 3 pigułki (`Design`, `Product`, `Marketing`), dymek komentarza `rounded-tr-lg rounded-bl-lg rounded-br-lg` z `“...”`.
- **Stan w Astro/Vue:** Tylko płaski tekst (`user`, `action`, `target`, `time`).
- **Weryfikacja:** Zweryfikować PDF, 3 badges, dymek komentarza (także dla nowych wpisów) i linki `brand-700`.

#### [PARITY-ACT-03] Brak interaktywnego przełączania statusu unread/read na pojedynczym wpisie
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:492-494,526-528,553-555,577-579`, `src/main.js:1011-1026,1563-1565`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** `<button aria-label="Toggle unread status">` z kropką `bg-success-500` (unread) / `bg-neutral-200` (read). Potwierdzone w przeglądarce: kliknięcie na Astro nic nie robi.
- **Stan w Astro/Vue:** Nieinteraktywny `<span v-if="entry.unread">` (znika po odczytaniu).
- **Weryfikacja:** Kliknąć kropkę przy Olivia Rhye — zmienia kolor na `neutral-200`, licznik `3 unread → 2 unread`; ponowne kliknięcie wraca na `success-500` / `3 unread`.

#### [PARITY-ACT-04] Brak paska kontrolnego Working Example z licznikiem `3 unread` i stylem `btn-secondary` dla `Mark all as read`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:461-470`, `src/main.js:1022-1023,1037-1038,1570-1572`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** Etykieta `WORKING EXAMPLE`, badge `badge-success` `3 unread` oraz `btn btn-sm btn-secondary` „Mark all as read”.
- **Stan w Astro/Vue:** Brak badge'a licznika i `btn-sm btn-link-color`.
- **Weryfikacja:** Po `Mark all as read` → `0 unread`; po dodaniu komentarza → `1 unread`.

#### [PARITY-ACT-05] Niezgodny formularz komentarza (układ 2-kolumnowy, `<textarea>`, `<label>`, `required`)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:472,584-596`, `src/main.js:1532-1575`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** Osobna biała karta `Post a comment` z `<label>`, `<textarea rows="3" required>`, przyciskiem `Post update` (`btn-md btn-primary`); nowy wpis jako `Olivia Rhye` (`Image.jpg`), `Just now`, `“...”`, unread.
- **Stan w Astro/Vue:** Jednowierszowy `<input>` z polskim placeholderem i przyciskiem `Send`, autor `You` / `Image-2.jpg`, brak `required`.
- **Weryfikacja:** Walidacja pustego pola, dodanie `Test update` jako Olivia Rhye z dymkiem `“Test update”` i wzrostem licznika.

#### [PARITY-ACT-06] Zerwana ciągłość linii łączącej oś czasu (`space-y-4` zamiast `pb-8` wewnątrz `<li>`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:43-52,474-483,558-565`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** `<ol class="flex flex-col">` z `pb-8` wewnątrz kolumny treści, łącznik `w-0.5 flex-1 bg-neutral-200 rounded-full` kończy się 6px nad kolejnym awatarem.
- **Stan w Astro/Vue:** `space-y-4` poza `<li>` tworzy przerwy między kreseczkami.
- **Weryfikacja:** Wizualny brak przerwy między łącznikiem a następnym awatarem (odstęp `6px`).

#### [PARITY-ACT-07] Niezgodne rozmiary awatarów, dane wpisów, status `offline` i układ nagłówka
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:475-579`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`
- **Stan w HTML:** `avatar-md` (40px), 4 wpisy (Olivia Rhye / Phoenix Baker / Lana Steiner / Demi Wilkinson **offline**), `<time>` obok imienia.
- **Stan w Astro/Vue:** `avatar-sm` (32px), 3 wpisy (brak Phoenix Baker), wszystkie `online`, czas pod treścią.
- **Weryfikacja:** 40px awatary, szary status `offline` przy Demi Wilkinson, `<time>` obok imienia.

#### [PARITY-ACT-08] Braki a11y (`aria-live`, `aria-pressed`, `<time>`, `role="img"`, target size `>=24px`, spójny język)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:56,61,465,487,492,589-591`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`, `src/pages/application-components/activity-feeds.astro`
- **Weryfikacja:** `Tab` / `focus-visible`, `aria-pressed` na toggle, `aria-live="polite"` na liczniku, `<label for>`/`id` z `<textarea>`, `role="img"` na statycznych kropkach.

#### [PARITY-ACT-09] Responsywne dopasowanie siatki do `<main>` Astro (~810–880px)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:25,31,39,455,472`
- **Pliki docelowe:** `src/pages/application-components/activity-feeds.astro`
- **Weryfikacja:** Zero poziomego overflow przy `1225px`, `1280px`, `1440px`, `390px`.

#### [PARITY-ACT-10] Ujednolicenie paddingu dymka komentarza i zakończenia łącznika w sekcji 1
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/activity-feeds.html:127,137,231,337,347,441,558-564`
- **Pliki docelowe:** `src/components/application/ActivityFeed.vue`, `src/pages/application-components/activity-feeds.astro`
- **Weryfikacja:** Jednolity padding dymka (`px-3 py-2.5`) i spójne zakończenie łącznika.

---

### 2. `command-menus` (15 defektów)

#### [PARITY-CMD-01] Brak 4 sekcji statycznych (8 wariantów) oraz nawigacji kotwicowej
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/command-menus.html:16-22,27-569`
- **Pliki docelowe:** `src/pages/application-components/command-menus.astro`
- **Stan w HTML:** `#command-compact` (2), `#command-stacked` (2), `#command-split` (2), `#command-states` (2) + kotwice.
- **Stan w Astro/Vue:** Wyłącznie jeden przycisk `Otwórz Command Menu ⌘K`.
- **Weryfikacja:** Obecność wszystkich 5 sekcji i 8 wariantów, avatarów, ikon aplikacji/social i przełącznika connected integrations.

#### [PARITY-CMD-02] Brak rozbudowanej sekcji Working Example (inline split-preview, filtry kategorii, live status, reset)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/command-menus.html:571-756`, `src/main.js:1775-1933,2010-2053`
- **Pliki docelowe:** `src/pages/application-components/command-menus.astro`, `src/components/application/CommandMenu.vue`
- **Weryfikacja:** Filtry `All/Users/Actions/Integrations`, `Clear search`, dynamiczny panel podglądu (ukrywanie `<img>` dla akcji), `Selected:` / `Executed:` / `Action triggered:`, `Reset filter`, `btn-primary`.

#### [PARITY-CMD-03] Kolizja globalnych listenerów `⌘K` i `open-command-menu` (2 `<dialog>` naraz w top-layer)
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2044-2053`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`, `src/layouts/DocsLayout.astro`, `src/pages/application-components/command-menus.astro`
- **Stan w HTML:** Tylko jeden listener `⌘K` i jeden dialog.
- **Stan w Astro/Vue:** Potwierdzone w przeglądarce (`openDialogsAfterCtrlK: 2`): globalny `CommandMenu` w `DocsLayout.astro` i demo w `command-menus.astro` oba rejestrują `window` listeners bez propa `enableGlobalShortcut` / `listenGlobalOpen`.
- **Weryfikacja:** Na `/application-components/command-menus/` po `Ctrl+K` dokładnie `1` otwarty `<dialog.command-dialog[open]>` (demo), a `Esc` całkowicie zamyka backdrop. Na innych stronach globalne `⌘K` nadal otwiera wyszukiwarkę dokumentacji!

#### [PARITY-CMD-04] Brak resetu `activeIdx` po zmianie `query`
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:1821-1847`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** `ArrowDown` 3× → wpisanie `docs` → jedyny wynik ma `.is-active` i `aria-selected="true"`.

#### [PARITY-CMD-05] Brak `scrollIntoView({ block: "nearest" })` przy nawigacji strzałkami
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:1867`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** 15× `ArrowDown` w globalnym CommandMenu utrzymuje aktywny element w widocznym obszarze.

#### [PARITY-CMD-06] Brak wzorca ARIA Combobox (`role="combobox"`, `aria-activedescendant`, `id` opcji)
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/command-menus.html:601-613,707-718`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** `role="combobox"`, `aria-expanded`, `aria-controls`, aktualizujące się `aria-activedescendant`, `Tab` nie przechodzi przez 56 opcji.

#### [PARITY-CMD-07] Podwójny poziomy odstęp (`p-2` + `margin-inline: 0.5rem`) na liście `.command-item`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/overlays.css:154-160`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue:157`
- **Weryfikacja:** Użyć `py-2` zamiast `p-2` — offset poziomy `8px` zamiast `16px`.

#### [PARITY-CMD-08] Nadpisanie tła i layoutu `.command-footer` klasami utilities (`bg-neutral-50`, `gap-4`, brak `flex-wrap`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/overlays.css:193-202`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue:181`
- **Weryfikacja:** Computed `background-color: rgb(255, 255, 255)`, `flex-wrap: wrap`, `gap: 12px`.

#### [PARITY-CMD-09] Brakująca ikona `general/users-01.svg` w referencji HTML (użyć `users/users-01`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/command-menus.html:161,314`
- **Pliki docelowe:** `src/pages/application-components/command-menus.astro`
- **Weryfikacja:** Wiersz `Team profile` renderuje widoczne `<svg>` ikony `users/users-01`.

#### [PARITY-CMD-10] Ubogi empty state w `CommandMenu.vue`
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/command-menus.html:549-564,665-674,742-745`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** Ikona `.banner-icon-modern`, opis i przycisk `Clear search` zwracający fokus do inputa.

#### [PARITY-CMD-11] Kontrast kategorii (`neutral-400`→`neutral-500`), rozmiary ikon `20px`, `truncate` i `placeholder:text-neutral-400`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** Kontrast WCAG AA ≥ 4.5:1, ikony `size-5` (`20px`).

#### [PARITY-CMD-12] Strażnik `!dialog.open` dla `showModal()`, `pointerdown`+`pointerup` light-dismiss i hover na `esc`
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2017,2025-2041,2049-2050`
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** Drag-out z inputa na backdrop nie zamyka modalu; podwójny event nie rzuca `InvalidStateError`.

#### [PARITY-CMD-13] Dwa oddzielne `<kbd>↑</kbd><kbd>↓</kbd>` w stopce i spójny język angielski UI
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** Dwa `<kbd>` i spójny język UI.

#### [PARITY-CMD-14] Stały region `role="status" aria-live="polite"` w DOM i `aria-labelledby` na `<dialog>`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/components/application/CommandMenu.vue`
- **Weryfikacja:** `role="status" aria-live="polite"` obecny przed pierwszym wyborem; `<h2 class="sr-only">` powiązany z `aria-labelledby`.

#### [PARITY-CMD-15] Brak ściskania split-preview w `<main>` Astro (`grid-cols-1` zamiast `xl:grid-cols-2`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/command-menus.astro`
- **Weryfikacja:** Brak ściśniętego panelu podglądu i brak overflow przy `1225px`, `1280px`, `1440px`, `375px`.

---

### 3. `file-upload` (16 defektów)

#### [PARITY-UPL-01] Brak statycznych sekcji pokazowych Wide (512px) i Compact (320px) + kotwic
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/file-upload.html:18-22,28-299`
- **Pliki docelowe:** `src/pages/application-components/file-upload.astro`
- **Weryfikacja:** Sekcje Wide (512px) i Compact (320px) — obie Empty + With queue (PDF 100%, MP4 40%, FIG 80%).

#### [PARITY-UPL-02] Brak paska narzędzi Working Example (`Wide/Compact`, `Simulate upload`, `Clear all`, `Reset`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/file-upload.html:302-327`, `src/main.js:2581-2586,2676-2690,2797-2839`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`, `src/pages/application-components/file-upload.astro`
- **Weryfikacja:** Przełącznik szerokości płynnie zmienia `max-w-[512px]` ↔ `max-w-80`; `Simulate upload`, `Clear all`, `Reset` działają jak w HTML.

#### [PARITY-UPL-03] Brak symulacji postępu uploadu (`unshift`, `10%`, `+15%` co `220ms`, czyszczenie timerów)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2628-2672`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Nowy plik pojawia się jako pierwszy (`10%`, `Uploading...`), rośnie do `100%` (`Complete`), usunięcie w trakcie czyści timer bez błędów.

#### [PARITY-UPL-04] Niezgodna domyślna kolejka plików (`Tech design requirements.pdf` + `Dashboard prototype FINAL.fig`)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2576-2579`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Po załadowaniu i po `Reset` widoczne dokładnie `PDF` (`200 KB of 200 KB`, `100%`) i `FIG` (`3.4 MB of 4.2 MB`, `80%`).

#### [PARITY-UPL-05] Niepełny stan `dragover` (`.is-dragover`, `@dragenter`, `relatedTarget` w `@dragleave`)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/forms.css:647-651`, `src/main.js:2759-2791`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Przerywana ramka `brand-600` i tło `brand-50` bez migotania nad ikoną/tekstem.

#### [PARITY-UPL-06] Brak resetu `input.value = ""` po wyborze pliku
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2749-2757`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Możliwość ponownego wyboru tego samego pliku po usunięciu.

#### [PARITY-UPL-07] Błędne kolory i brakujące rozszerzenia plakietek typów plików (SVG)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2603-2617`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** `PDF` `#dc2626`, `MP4/MOV` `#2563eb`, `FIG` `#7f56d9`, `SVG/PNG/JPG/JPEG/GIF` `#059669`, inne `#475469`.

#### [PARITY-UPL-08] Brak regionu `role="status" aria-live="polite"` z komunikatami kolejki
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/file-upload.html:343`, `src/main.js:2644-2836`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Aktualizacja tekstu statusu przy dodaniu, ukończeniu, usunięciu, `Clear all`, `Reset`.

#### [PARITY-UPL-09] Podwójny tab-stop i podwójny focus ring w dropzone (`<label for>` + `useId()`)
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/file-upload.html:328-336`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Dokładnie 1 przystanek `Tab` i 1 spójny focus ring na `.file-dropzone`.

#### [PARITY-UPL-10] Brak `aria-label` na `<progress>` i liście kolejki `<ul>`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Accessibility Tree pokazuje `aria-label` na `<ul>` i każdym `<progress>`.

#### [PARITY-UPL-11] Formatowanie rozmiaru w MB i `uploaded of total`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:2596-2601,2697-2698`
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** `1.2 MB of 12.0 MB` dla plików `>= 1 MB`.

#### [PARITY-UPL-12] Podwójny odstęp pionowy w `.file-dropzone` (`mt-3` + `gap: 0.75rem`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** Computed odstęp `12px`, nie `24px`.

#### [PARITY-UPL-13] Typografia, separator `w-px` i `flex-wrap` w `.file-upload-card`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/FileUpload.vue`
- **Weryfikacja:** W trybie `Compact (320px)` metadane zawijają się estetycznie, ikona kosza `shrink-0` `16px`, procenty `14px`.

#### [PARITY-UPL-14] Helper text Working Example i spójność językowa `aria-label`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/FileUpload.vue`, `src/pages/application-components/file-upload.astro`
- **Weryfikacja:** `Any file type (SVG, PNG, PDF, MP4, FIG, etc.)` i angielskie `aria-label`.

#### [PARITY-UPL-15] Responsywne ułożenie siatki Wide+Compact na ~810px treści w Astro
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/file-upload.astro`
- **Weryfikacja:** Brak poziomego overflow przy `1225px`, `1280px`, `1024px`, `375px`.

#### [PARITY-UPL-16] Spójność szerokości `rect` plakietek SVG (`28`/`15` lub `26`/`14`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/FileUpload.vue`, `src/pages/application-components/file-upload.astro`
- **Weryfikacja:** Tekst `PDF`/`FIG`/`MP4`/`SVG`/`JPEG` wycentrowany w plakietce 40×40px.

---

### 4. `messaging` (12 defektów)

#### [PARITY-MSG-01] Brak sekcji statycznej „Message variants” (5 wierszy: tekst, reakcje, JPG/PDF, plik+reakcje, typing indicator)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/messaging.html:24-244`
- **Pliki docelowe:** `src/pages/application-components/messaging.astro`
- **Weryfikacja:** Obecność 5 wierszy wariantów dla Incoming i Outgoing oraz ikon JPG (`#7F56D9`) i PDF (`#D92D20`).

#### [PARITY-MSG-02] Brak przełącznika i wiersza `Typing indicator` w Working Example
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/messaging.html:254,298-313`, `src/main.js:3113-3121`
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** Przycisk `Show typing indicator` / `Hide typing indicator` (`aria-pressed`) pokazuje/ukrywa 3 animowane kropki.

#### [PARITY-MSG-03] Brak przycisku i logiki `Reset` w Working Example
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/messaging.html:255`, `src/main.js:3123-3133`
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** `Reset` przywraca 2 początkowe wiadomości, stany reakcji (`❤️ 1` false, `👌 2` true) i ukrywa typing indicator.

#### [PARITY-MSG-04] Reakcje emoji nie są przełącznikami toggle (`❤️ 1`, `👌 2`, tylko na incoming)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/messaging.html:274-281,285-295`, `src/main.js:3094-3111,3150-3165`
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** Klik `❤️` przełącza `1 ↔ 2` i `aria-pressed="false ↔ true"`; klik `👌` przełącza `2 ↔ 1`; outgoing bez reakcji.

#### [PARITY-MSG-05] Niekompletny styl `.message-reaction` (stan `[aria-pressed="true"]`, hover, `h-6`, `neutral-700`)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Messaging.vue` (oraz opcjonalnie bez psucia HTML: `src/styles/components/data-display.css:201-224` — preferuj klasy w Vue lub bezpieczne `[aria-pressed="true"]`)
- **Weryfikacja:** Wysokość `24px`, aktywny styl brandowy (`brand-50`/`brand-200`/`brand-700`), hover `neutral-100` vs `brand-100`, `focus-visible` ring.

#### [PARITY-MSG-06] Rozbieżność avatara (`Image-1.jpg`), treści wiadomości i czasu (`Friday 2:20pm`, `Friday 2:22pm`, `Just now`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/messaging.html:263,269,272,289,292`, `src/main.js:3156`
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** 1:1 avatar, treści i czasy z referencją HTML.

#### [PARITY-MSG-07] Odwrócone tła karty/dymków, układ formularza i ucinanie nowej wiadomości bez auto-scrolla
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/messaging.html:259-296,315-320`
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Stan w HTML:** Karta `bg-neutral-50 rounded-xl p-6`, oba dymki `bg-white`, formularz `pt-4 border-t border-neutral-200`, brak `max-h-80 overflow-y-auto` (potwierdzone w przeglądarce: w Astro nowa wiadomość ucina przycisk reakcji przy krawędzi).
- **Weryfikacja:** Wyślij 3 wiadomości — wszystkie w pełni widoczne bez przycinania.

#### [PARITY-MSG-08] Typografia (`text-base leading-6`), lewe wyrównanie tekstu w outgoing i wyrównanie rzędu reakcji
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** Computed `16px/24px` tekstu dymka, `text-align: left` w outgoing, nagłówek `14px/20px` + `12px/16px`.

#### [PARITY-MSG-09] Responsywna szerokość w Astro `<main>` (`max-w-160`, `w-full max-w-96`, `min-w-0`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/pages/application-components/messaging.astro`
- **Weryfikacja:** Brak poziomego overflow przy `1225px`, `1280px`, `1024px`, `390px`.

#### [PARITY-MSG-10] Nawigacja kotwicowa `#messaging-variants` / `#messaging-demo` i spójny język angielski
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/messaging.astro`, `src/components/application/Messaging.vue`
- **Weryfikacja:** Działające linki kotwicowe i spójny język `Write a message...` / `Send`.

#### [PARITY-MSG-11] Semantyka a11y (`<time>`, status `Online`, `aria-pressed`, `aria-live="polite"`, `sr-only <label for>`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** Accessibility Tree potwierdza `<time>`, `aria-pressed`, `aria-live="polite"`, `role="status"` i `for`/`id`.

#### [PARITY-MSG-12] Unikalne klucze wiadomości (`counter`/`crypto.randomUUID`) i `min-w-0` na `.input-control`
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Messaging.vue`
- **Weryfikacja:** Brak warningów Vue przy szybkim wysłaniu wiadomości; na `320px` input nie wypycha przycisku `Send`.

---

### 5. `modals` (12 defektów)

#### [PARITY-MOD-01] Błędny light-dismiss w `Modal.vue` — kliknięcie w biały padding `p-6` zamyka modal; brak drag-guard
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/modals.html:458-531`, `src/main.js:2024-2041,3285-3288`, `src/styles/components/overlays.css:204-212`
- **Pliki docelowe:** `src/components/application/Modal.vue`
- **Stan w HTML:** `<dialog class="command-dialog">` (`p-0 border-0 bg-transparent`) + wewnętrzna biała karta + `pointerdown`/`pointerup` guard.
- **Stan w Astro/Vue:** `<dialog>` ma bezpośrednio `p-6 bg-white`, więc klik w 24px biały padding zamyka modal.
- **Weryfikacja:** Klik w biały padding 10px od krawędzi lub drag-out z treści na backdrop NIE zamyka modalu; klik w backdrop zamyka i zwraca fokus.

#### [PARITY-MOD-02] Brak sekcji 1: statycznej galerii „Confirmation & alert modals” (Desktop `400px` & Mobile `343px`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `application-components/modals.html:26-178`
- **Pliki docelowe:** `src/pages/application-components/modals.astro`
- **Weryfikacja:** 3 warianty (`Success`, `Modern`, `Error`) × 2 rozmiary (Desktop & Mobile z odwróconą kolejnością przycisków).

#### [PARITY-MOD-03] Brak sekcji 2: „Horizontal modals with checkbox” (`544px`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/modals.html:180-287`
- **Pliki docelowe:** `src/pages/application-components/modals.astro`, `src/components/application/Modal.vue`
- **Weryfikacja:** 3 poziome modale z ikoną modern i checkboxem `Don't show again`.

#### [PARITY-MOD-04] Brak sekcji 3: „Authentication modals” (`Log in`, `Sign up`, `Create an account`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/modals.html:289-438`
- **Pliki docelowe:** `src/pages/application-components/modals.astro`
- **Weryfikacja:** 3 karty auth, działające ikony `/assets/misc-icons/social-icons/{google,facebook,apple}.svg` (HTTP 200), divider `OR`, `for`/`id` w formularzach.

#### [PARITY-MOD-05] Niekompletny „Working example” (brak `Unsaved changes`, checkboxa, `Log in` form i `role="status"`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/modals.html:440-564`, `src/main.js:3257-3301`
- **Pliki docelowe:** `src/pages/application-components/modals.astro`, `src/components/application/Modal.vue`
- **Weryfikacja:** 4 triggery (`Blog post published`, `Unsaved changes`, `Delete blog post`, `Log in`), `Don't show again` dopisuje `(Don’t show again checked)`, `Log in` submit wyświetla `Signed in as <email>`, każdy przycisk aktualizuje `role="status"`.

#### [PARITY-MOD-06] Niekompletne API `Modal.vue` (`modern`/`success`/`destructive`, `horizontal`, `checkbox`, `triggerVariant`, emits)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Modal.vue`
- **Weryfikacja:** Każda z 4 instancji demo korzysta z właściwego stylu triggera i emituje rozróżnialne akcje.

#### [PARITY-MOD-07] Zła ikona destruktywna (`general/trash-01` zamiast `alerts-feedback-02`) i rozmiar `24px` (`size="lg"`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Modal.vue`
- **Weryfikacja:** Ikona kosza i `24×24px` wewnątrz koła `48×48px`.

#### [PARITY-MOD-08] Powierzchnia, cień (`shadow-xl`), backdrop (`blur(4px)`, `0.7`), margines mobilny i `overscroll-behavior: contain`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/overlays.css:204-223`
- **Pliki docelowe:** `src/components/application/Modal.vue`
- **Weryfikacja:** Użyć `.command-dialog` + wewnętrznej karty `border-0 rounded-2xl shadow-xl`.

#### [PARITY-MOD-09] Przycisk `X`: `absolute right-4 top-4 size-9` (`36×36px`), ikona `20px` i `focus-visible`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Modal.vue`
- **Weryfikacja:** `36×36px` w `top: 16px, right: 16px`, ikona `size-5` (`20px`).

#### [PARITY-MOD-10] Przyciski `btn-lg` w stopce, odstęp `32px` (bez pustego `div`), mobilne stackowanie Primary-top
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Modal.vue`
- **Weryfikacja:** Computed font `16px`, `pt-8` nad stopką, na `375px` Primary na górze.

#### [PARITY-MOD-11] Spójność językowa (`aria-label`) i zachowanie `aria-labelledby`/`aria-describedby` + `for`/`id`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/components/application/Modal.vue`, `src/pages/application-components/modals.astro`
- **Weryfikacja:** Kliknięcie labeli `Email`/`Password`/`Name` fokusuje inputy; angielskie etykiety. *(Uwaga: w Weryfikacji #2 potwierdzono `aria-label="Email"` jako `textbox "Email"` oraz fizyczną obecność `<label for="static-modal-create-email" class="sr-only">Email</label>` w `modals.astro:538` i `dist/`; bridge `webview_browser` ukrywa zawartość `.sr-only` w `textContent()`/`page.content()`.)*

#### [PARITY-MOD-12] Nawigacja po sekcjach i responsywne siatki dla Astro `<main>`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/modals.astro`
- **Weryfikacja:** 4 linki kotwicowe i zero overflow przy `1225px`, `1280px`, `1440px`, `390px`.

---

### 6. `pagination` (zakładki `pagination` & `carousels`, 15 defektów)

*(Uwaga: zachować wsteczną kompatybilność `Pagination.vue` dla `BlogSection.astro` i `blog-sections.astro`.)*

#### [PARITY-PAG-01] Brak wariantu `page` i niekompletna sekcja `Page & card` (brak `Page default · Square/Circle`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.html:27-173`
- **Pliki docelowe:** `src/components/application/Pagination.vue`, `src/pages/application-components/pagination.astro`
- **Weryfikacja:** 4 warianty (`Page/Card × Square/Circle`).

#### [PARITY-PAG-02] Brak wariantów `Minimal` (`Center-aligned` + dropdown `10/20/50 per page`) i układów `Mobile`
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.html:63-170,176-257`
- **Pliki docelowe:** `src/components/application/Pagination.vue`, `src/pages/application-components/pagination.astro`
- **Weryfikacja:** Oba wyrównania `Minimal`, działający dropdown `per page`, układy `Mobile` (`btn-icon-sm`).

#### [PARITY-PAG-03] Brak sekcji `Button group` na stronie oraz wsparcia `align` (`left`/`right`/`center`) i `Mobile`
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.html:260-341`
- **Pliki docelowe:** `src/components/application/Pagination.vue`, `src/pages/application-components/pagination.astro`
- **Weryfikacja:** `Right-aligned` i `Left-aligned` (Desktop & Mobile).

#### [PARITY-PAG-04] Brak sekcji `Working example` na zakładce `pagination` (`Square`/`Circle`, `Items per page`, live status)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.html:344-390`, `src/main.js:640-642,3389-3481`
- **Pliki docelowe:** `src/components/application/PaginationDemo.vue` (nowy), `src/pages/application-components/pagination.astro`
- **Weryfikacja:** `Square`/`Circle` (`aria-pressed`), `5/10/20 per page`, `Showing X–Y of 100 items · Page P of T`, `disabled` na 1./ostatniej stronie.

#### [PARITY-PAG-05] Niekompletna macierz `Carousel indicators` (2 zamiast 8 wariantów: `Dot/Line × Unframed/Framed × md/lg`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.carousels.html:26-93`
- **Pliki docelowe:** `src/pages/application-components/pagination.astro`
- **Weryfikacja:** Tabela 4×2 (`bg-brand-700`, `rounded-xl`/`rounded-2xl`, równe paski `Line`).

#### [PARITY-PAG-06] Brak sekcji `Carousel examples` (2 karty ze zdjęciami `cover-1.svg`/`cover-2.svg`, `md`/`lg`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.carousels.html:96-135`
- **Pliki docelowe:** `src/pages/application-components/pagination.astro`
- **Weryfikacja:** 2 karty `h-80` z HTTP 200 obrazkami, przyciskami chevron i ramkami kropek z `backdrop-blur-xs`.

#### [PARITY-PAG-07] Brak komponentu i sekcji `Working example` karuzeli (`Carousel.vue`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.carousels.html:138-166`, `src/main.js:643-645,3486-3574`
- **Pliki docelowe:** `src/components/application/Carousel.vue` (nowy), `src/pages/application-components/pagination.astro`
- **Weryfikacja:** 3 slajdy (`cover-1..3.svg`), `Dot`/`Line indicator`, `Previous`/`Next` z zapętleniem, `goto`, `ArrowLeft`/`ArrowRight`, `aria-live="polite"`, `aria-roledescription="carousel"`.

#### [PARITY-PAG-08] Brak stylu `:disabled` dla `.btn-group-item`
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/styles/components/buttons.css:591-646` (bezpieczne dodanie `.btn-group-item:disabled`!)
- **Weryfikacja:** `Previous` na stronie 1 ma przygaszony kolor i `cursor: not-allowed`.

#### [PARITY-PAG-09] Polskie `tablistLabel` / `aria-label="Paginacja"` i zagnieżdżone `role="group"` w `<nav>`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/pagination.astro`, `src/components/application/Pagination.vue`
- **Weryfikacja:** Angielski `tablistLabel="Pagination views"`, unikalne angielskie `aria-label` na `<nav>`, brak duplikatu landmarków.

#### [PARITY-PAG-10] Algorytm ellipsis (`1 2 3 ... 8 9 10` statyczny, clamp i `watch` na `initialPage`/`totalPages`)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/pagination.html:50-56`, `src/main.js:3390-3414`
- **Pliki docelowe:** `src/components/application/Pagination.vue`
- **Weryfikacja:** Poprawna lista stron i clamp przy zmianie propsów.

#### [PARITY-PAG-11] Responsywność i brak overflow przy ~810px treści na obu zakładkach
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/pagination.astro`, `src/components/application/Pagination.vue`
- **Weryfikacja:** Zero poziomego overflow przy `1225px`, `1210px`, `1280px`, `390px`.

#### [PARITY-PAG-12] Mikrodetale CSS `.pagination-item` (`--radius-lg`, hover `neutral-50`, active `font-weight: 500`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/styles/components/navigation.css:226-263` (nie psuć legacy HTML) lub klasy w `Pagination.vue`
- **Weryfikacja:** `border-radius: 10px` dla square, hover `#fafafa`, waga fontu aktywnej strony.

#### [PARITY-PAG-13] Mikrodetale DOM (`gap-3` w minimal, `gap-0.5` w card, `size-9` i `"..."` w ellipsis, `size-5` w `page`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Pagination.vue`
- **Weryfikacja:** Odstępy, pudełko ellipsis `36×36px` i rozmiary ikon.

#### [PARITY-PAG-14] `aria-hidden="true"` na ellipsis i opis wprowadzający zakładki `carousels`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Pagination.vue`, `src/pages/application-components/pagination.astro`
- **Weryfikacja:** Ellipsis ukryte przed czytnikiem ekranu, opis wszystkich sekcji Carousels.

#### [PARITY-PAG-15] Kotwice sekcji (`#pagination-*`, `#carousels-*`) i podział na `ComponentPreview`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/pagination.astro`
- **Weryfikacja:** Działające kotwice na obu zakładkach.

---

### 7. `slideout-menus` (8 defektów)

#### [PARITY-SLD-01] Brak wszystkich 16 wariantów statycznych w 4 sekcjach (`#slideout-general`, `messaging`, `billing`, `workspace`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/slideout-menus.html:28-1190`
- **Pliki docelowe:** `src/pages/application-components/slideout-menus.astro`
- **Weryfikacja:** 16 szuflad Desktop `400px` / Mobile `343px`, wszystkie 9 avatarów HTTP 200, brak 404.

#### [PARITY-SLD-02] Brak kotwic sekcji (`#slideout-*`) i pełnego opisu strony
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/slideout-menus.html:16-22`
- **Pliki docelowe:** `src/pages/application-components/slideout-menus.astro`
- **Weryfikacja:** 5 działających linków kotwicowych.

#### [PARITY-SLD-03] Working Example ma tylko 1 z 4 szuflad — brak `Team members`, `Notifications`, `Order summary` i `role="status"`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/slideout-menus.html:1193-1417`, `src/main.js:3803-3922`
- **Pliki docelowe:** `src/pages/application-components/slideout-menus.astro`, `src/components/application/SlideoutMenu.vue`
- **Weryfikacja:**
  1. `Filters`: checkboxy teams/roles, `Apply` → `Applied filters: ...`
  2. `Team members`: live search filtrujący 4 osoby
  3. `Notifications`: `btn-group` `None`/`In-app`/`Email` (`aria-pressed`), `Save` → `Saved preferences ...`
  4. `Order summary`: wysyłka (`3.99`/`0`/`9.99`), promo (`FRIENDS` 10%, `WELCOME20` 20%), live Discount/Shipping/Subtotal, `Continue to checkout`.

#### [PARITY-SLD-04] Zbyt sztywne API `SlideoutMenu.vue` (brak slotów `#trigger`/`#icon`/`#header`/`#footer`, emitów `confirm`/`cancel`/`close`, szerokości `400px`/`343px`)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/SlideoutMenu.vue`
- **Weryfikacja:** Rozróżnialne akcje `Cancel`/`Apply`/`Save`/`Close` oraz trigger `btn-primary`.

#### [PARITY-SLD-05] Mieszany język PL/EN w `SlideoutMenu.vue` i `slideout-menus.astro`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/SlideoutMenu.vue`, `src/pages/application-components/slideout-menus.astro`
- **Weryfikacja:** Spójny język `aria-label` przycisku zamknięcia, przycisków stopki i opisu strony.

#### [PARITY-SLD-06] Responsywność siatki (`grid-cols-1 xl:grid-cols-2`, `w-full max-w-[343px]`) dla ~810px treści w Astro
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/slideout-menus.astro`
- **Weryfikacja:** Zero poziomego overflow przy `1225px`, `1210px`, `1280px`, `768px`, `375px`.

#### [PARITY-SLD-07] Braki a11y i klawiatury w `SlideoutMenu.vue` (`aria-describedby`, `aria-haspopup`/`aria-expanded`/`aria-controls`, drag-guard, `@close`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/SlideoutMenu.vue`
- **Weryfikacja:** Drag-out na backdrop nie zamyka szuflady; `Escape` zwraca fokus i aktualizuje `role="status"`.

#### [PARITY-SLD-08] Higiena a11y i copy z referencji (`for`/`id`, `role="group"`, `aria-pressed`, `aria-label` na `<progress>`, `Delete project`, feedback dla błędnego promo)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/slideout-menus.astro`, `src/components/application/SlideoutMenu.vue`
- **Weryfikacja:** Kliknięcie labela fokusuje kontrolkę; błędny kod promo daje jasną informację `0% ($0.00)`.

---

### 8. `tables` (4 zakładki: `tables`, `cells`, `empty`, `notes`, 19 defektów)

#### [PARITY-TBL-01] Brak 4 tabel showcase w zakładce `tables` (`Team members`, `Customers`, `Invoices`, `Files uploaded`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tables.html:28-531`
- **Pliki docelowe:** `src/pages/application-components/tables.astro`, `src/components/application/Table.vue`
- **Weryfikacja:** 5 sekcji na zakładce `Tables` (4 showcase + Working example).

#### [PARITY-TBL-02] Błąd logiczny `select-all` przy aktywnym filtrze/wyszukiwaniu
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:3933-3965,4042-4049`
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Zaznacz `Olivia Rhye` (`Active`), przełącz filtr na `Offline` — `select-all` NIE może być zaznaczony.

#### [PARITY-TBL-03] Brak stanu `indeterminate` na checkboxie `select-all` (potwierdzone także w przeglądarce)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:3962-3965`, `src/styles/components/forms.css:64-65,94-95`
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Przy zaznaczeniu 1 z 6 wierszy `el.indeterminate === true` i `aria-checked="mixed"` (wizualna kreska).

#### [PARITY-TBL-04] Brak `Delete selected`, przycisku `Reset` i licznika statusu (`role="status" aria-live="polite"`)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tables.html:545,559-560`, `src/main.js:3954-3961,4001-4027`
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** `2 selected`, aktywne `Delete selected`, usunięcie wierszy, `Reset` przywraca wszystko.

#### [PARITY-TBL-05] Brak sortowania po kolumnie `Role` oraz brak 6 wierszy (`Active`/`Offline`, `Email address`)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tables.html:544,549-551,569-622`, `src/main.js:3983-3999`
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** 6 osób, filtr `All`/`Active`/`Offline`, działające sortowanie `Name` i `Role`.

#### [PARITY-TBL-06] Zakładka `cells` ma tylko 3 z 12 prymitywów komórek
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tables.cells.html:26-170`
- **Pliki docelowe:** `src/pages/application-components/tables.astro`
- **Weryfikacja:** 12 opisanych kart prymitywów (responsywna siatka `grid-cols-1 md:grid-cols-2 xl:grid-cols-3`).

#### [PARITY-TBL-07] Zakładka `empty` pomija 2 z 3 sekcji, ramki tabel i opisy UX
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `application-components/tables.empty.html:22-159`
- **Pliki docelowe:** `src/pages/application-components/tables.astro`, `src/components/application/EmptyState.astro`
- **Weryfikacja:** 3 sekcje (`Search or filter`, `Data`, `Error`) z kartami tabel i kolumnami opisów UX.

#### [PARITY-TBL-08] Brak `scope="col"` oraz `aria-sort` w nagłówku `Table.vue`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** `scope="col"` na wszystkich `<th>`, `aria-sort="ascending" | "descending" | "none"` na sortowalnych kolumnach.

#### [PARITY-TBL-09] Odwrócona ikona kierunku sortowania (`arrows-25` w dół dla asc vs `arrows-30` w górę dla desc)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Rosnąco (A→Z) = strzałka w górę (`arrows-30`), malejąco (Z→A) = strzałka w dół (`arrows-25`).

#### [PARITY-TBL-10] Brak angielskiego `tablistLabel` oraz polski `description` na `tables.astro`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/tables.astro`
- **Weryfikacja:** `aria-label="Table views"` (lub podobne angielskie) na `[data-docs-tablist]`.

#### [PARITY-TBL-11] Mieszane polsko-angielskie `aria-label` w `Table.vue`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Spójne angielskie `aria-label` (`Filter status`, `Search members`, `Select all visible rows`, `Select <name>`).

#### [PARITY-TBL-12] Pasek postępu w `Table.vue` bez `role="progressbar"` i `aria-value*`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Accessibility Tree eksponuje `progressbar` z `valuenow`.

#### [PARITY-TBL-13] Brak stopki paginacji w tabelach showcase (`Team members`, `Vendor movements`)
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/tables.astro`
- **Weryfikacja:** Stopka `Previous` / numery / `Next` w `Team members` oraz `Page 1 of 10` w `Vendor movements`.

#### [PARITY-TBL-14] Brak kolumny akcji wiersza w tabelach showcase
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/tables.astro`
- **Weryfikacja:** Przyciski delete/edit/kebab w 4 tabelach showcase.

#### [PARITY-TBL-15] Niewidoczna kropka `.badge-dot` wewnątrz `.badge-modern` w zakładce `notes`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tables.notes.html:33,42,51`
- **Pliki docelowe:** `src/styles/components/badges.css:120-125` (sprawdź czy nie psuje HTML — `.badge-modern .badge-dot` dodać neutralną kropkę `var(--color-success-500)` lub `neutral-500`? Zostaw spójnie z `tables.notes.html` / `badges.html`!)
- **Weryfikacja:** Widoczna kropka przy `No.1`, `No.2`, `No.3` na `?tab=notes`.

#### [PARITY-TBL-16] Zduplikowany nagłówek `<h1>` po otwarciu zakładki `notes` (`LegacyNotes.astro`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro` (uwaga: współdzielony komponent — sprawdzić bezpieczną zamianę `<h1>` → `<h2>` dla wszystkich stron `notes` lub przekazać prop, by nie psuć innych stron!)
- **Weryfikacja:** Na `?tab=notes` `document.querySelectorAll('h1').length === 1`.

#### [PARITY-TBL-17] Rozmiar fontu wyszukiwarki (`14px`) i `pr-6` na ostatniej kolumnie + `whitespace-nowrap`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** `font-size: 14px`, `padding-right: 24px`, brak overflow strony.

#### [PARITY-TBL-18] `Clear filters` w empty state nie czyści `selectedIds`
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Po `Clear filters` checkboxy są odznaczone.

#### [PARITY-TBL-19] Brak `defineProps` / `defineEmits` w `Table.vue` oraz niezgodność avatarów (`Image.jpg`, `Image-3..5.jpg`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Table.vue`
- **Weryfikacja:** Avatary zgodne z referencją HTML.

---

### 9. `tabs` (2 zakładki: `horizontal`, `vertical`, 10 defektów)

#### [PARITY-TAB-01] Niekompletna macierz zakładki `vertical` (brak `Button white`, `Button minimal`, `md`, 10 zakładek, Mobile `.select-trigger`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tabs.vertical.html:28-361`
- **Pliki docelowe:** `src/pages/application-components/tabs.astro`, `src/components/application/Tabs.vue`
- **Weryfikacja:** 4 sekcje (`Button gray`, `Line`, `Button white`, `Button minimal`), każda `sm` + `md`, 10 zakładek + `Mobile .select-trigger`.

#### [PARITY-TAB-02] Niekompletna macierz zakładki `horizontal` (`sm/md × Default/Full width × Mobile .select-trigger`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tabs.horizontal.html:28-501`
- **Pliki docelowe:** `src/pages/application-components/tabs.astro`
- **Weryfikacja:** 4 sekcje × 4 wiersze (`sm Default`, `sm Full width`, `md Default`, `md Full width`) + Mobile `.select-trigger`.

#### [PARITY-TAB-03] Brak sekcji `Working example` dla `horizontal` i `vertical` (przełącznik wariantów, `Full width`, `<select>`, status, inline bary)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tabs.horizontal.html:128-142,504-601`, `tabs.vertical.html:94-107,364-454`, `src/main.js:4059-4225`
- **Pliki docelowe:** `src/pages/application-components/tabs.astro`, `src/components/application/Tabs.vue`
- **Weryfikacja:** Przełącznik 4 stylów, checkbox `Full width` (horizontal), zsynchronizowany mobilny `<select>`, badge'e w panelach, status `Active: ... · Style: ...`.

#### [PARITY-TAB-04] Brak `tabindex="0"` na aktywnym `tabpanel` oraz `hidden="until-found"` + `beforematch`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:4118-4127,4220-4225`
- **Pliki docelowe:** `src/components/application/Tabs.vue`
- **Weryfikacja:** `Tab` z aktywnej zakładki trafia na panel; ukryte panele mają `hidden="until-found"`.

#### [PARITY-TAB-05] Mikrodetale CSS (`button-minimal` layout shift 2px, `flex-wrap` psujący linię `underline`, `gap`, `button-white` track `md`/mobile)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/navigation.css:6-47,108-151`
- **Pliki docelowe:** `src/components/application/Tabs.vue`, `src/styles/components/navigation.css` (ostrożnie, bez psucia HTML)
- **Weryfikacja:** Brak layout shift 2px w `button-minimal`, poziomy scroll `flex-nowrap overflow-x-auto` na 10-elementowym pasku, brak kurczenia się pionowego `button-white` na mobile.

#### [PARITY-TAB-06] Mikrodetale wizualne `underline` i `line` (wysokości `h-8`/`h-9` i `h-6`/`h-8`, hover `brand-700`/`brand-300`, brak ciągłej szyny `border-l` w `line`, `gap-1.5`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/tabs.horizontal.html:163-177,206-220`, `tabs.vertical.html:124-166`
- **Pliki docelowe:** `src/components/application/Tabs.vue`, `src/styles/components/navigation.css`
- **Weryfikacja:** Hover `brand-700` + `brand-300`, zgodne wysokości i paddingi.

#### [PARITY-TAB-07] Brak `aria-label` na wewnętrznych `role="tablist"`, polski `tablistLabel` na stronie i mieszany język PL/EN
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Tabs.vue`, `src/pages/application-components/tabs.astro`
- **Weryfikacja:** Każdy `role="tablist"` ma unikalny angielski `aria-label` (w tym `tablistLabel="Tabs views"` na `PageTemplate`).

#### [PARITY-TAB-08] Stan `disabled` / ikony (informacyjny — poza zakresem HTML)
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [~] Poza zakresem HTML (opcjonalne)
- **Uwaga:** Referencyjny HTML nie zawiera zakładek `disabled`, ikon ani wariantów `button-brand`/`button-border`/`filled` — nie jest to regresja.

#### [PARITY-TAB-09] Strażnik `count === 0` w `onKeydown`, `v-model` / `emit('update:modelValue')` i brak duplikatów ID / błędów hydracji `useId()`
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Tabs.vue`
- **Weryfikacja:** Zero warningów hydracji i zero duplikatów `id` po F5 i zmianie zakładki.

#### [PARITY-TAB-10] Responsywność i brak poziomego overflow przy ~810px treści w Astro (`horizontal` & `vertical`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/application-components/tabs.astro`, `src/components/application/Tabs.vue`
- **Weryfikacja:** `document.documentElement.scrollWidth <= window.innerWidth` przy `1225px`, `1280px`, `1024px`, `768px`, `375px`.

---

# Fala 2 — Statyczne i pół-interaktywne Application Components `.astro` (14 stron, 16 zakładek)

## 1. `alerts` (`PARITY-ALR`)
- **Referencja:** `application-components/alerts.html` (565 linii), `src/main.js:917-931,1042-1072`
- **Cel:** `src/components/application/Alert.astro`, `src/pages/application-components/alerts.astro` (+ opcj. `AlertsDemo.vue`)

#### [PARITY-ALR-01] Brak sekcji Floating Mobile, Full-width Desktop i Full-width Mobile
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/alerts.html:26-521`
- **Pliki docelowe:** `src/components/application/Alert.astro`, `src/pages/application-components/alerts.astro`
- **Stan w HTML (oczekiwany):** 3 sekcje: (1) Floating card alerts (6 Desktop + 6 Mobile `360px` ze stosowanym nagłówkiem ikona/zamknij), (2) Full-width alerts (6 Desktop: `default`/`brand`/`gray` z `btn-secondary`+`btn-primary`, `error`/`warning`/`success` z `btn-link-gray`+`btn-link-color` i podkreślonym tekstem; + 4 Mobile), (3) Working example.
- **Stan w Astro (aktualny):** Tylko 1 sekcja z 6 alertami Desktop Floating; `layout="full-width"` nie jest prezentowany i zawsze używa przycisków zamiast linków dla `error`/`warning`/`success`; brak trybu Mobile.
- **Scenariusz weryfikacji:** Na `/application-components/alerts/` widoczne wszystkie grupy Floating (Desktop + Mobile) i Full-width (Desktop + Mobile) bez poziomego overflow przy `1225×900`.

#### [PARITY-ALR-02] Brak interaktywnego Working Example (Dismiss / Restore / akcje / live status)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/alerts.html:524-563`, `src/main.js:917-931,1042-1072`
- **Pliki docelowe:** `src/components/application/AlertsDemo.vue`, `src/pages/application-components/alerts.astro`
- **Stan w HTML (oczekiwany):** Interaktywne demo z przyciskiem X, `Dismiss`, `View changes`, `Restore alert` i komunikatem statusu (`Alert dismissed`, `Opened profile changes`). *(Uwaga: w legacy HTML `alerts.html:558` występuje błąd `data-demo-banner-close` zamiast `data-demo-banner-dismiss` z `src/main.js:917` — w Astro przycisk X ma działać poprawnie.)*
- **Stan w Astro (aktualny):** `alerts.astro:28-32` usuwa węzeł `el.remove()` bez możliwości przywrócenia; `Dismiss`/`Learn more` są martwe; brak statusu.
- **Scenariusz weryfikacji:** Kliknij `Dismiss`, X, `View changes` oraz `Restore alert` — alert chowa się i wraca, a `role="status"` aktualizuje komunikat.

#### [PARITY-ALR-03] Mikrodetale wizualne (pierścienie `brand`, `ml-1`, ikona `warning`, `href` na akcji głównej)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/alerts.html:59-61,81,103,125-128,147`
- **Pliki docelowe:** `src/components/application/Alert.astro`
- **Stan w HTML (oczekiwany):** `brand` używa `border-brand-500/30` i `/10`; wrapper pierścieni ma `ml-1`; `warning` używa `alerts-feedback/alerts-feedback-01`; główna akcja obsługuje link `<a href>` (`View changes` / `Learn more`).
- **Stan w Astro (aktualny):** `border-brand-600/30`, brak `ml-1`, `alerts-feedback-02`, brak `href` w akcji głównej.
- **Scenariusz weryfikacji:** Porównaj floating `brand` i `warning` między `:5173` i `:4322`.

#### [PARITY-ALR-04] A11y: nagłówki sekcji, `role="status"` w Working Example, `focus-visible`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Alert.astro`, `src/pages/application-components/alerts.astro`, `src/components/application/AlertsDemo.vue`
- **Scenariusz weryfikacji:** Sprawdź nawigację klawiaturą (`Tab`), widoczne focus ringi oraz pojedynczy region `role="status" aria-live="polite"` w Working Example.

---

## 2. `application-navigation` (`PARITY-NAV`) — zakładki: `header`, `sidebar`
- **Referencja:** `application-components/application-navigation.header.html` (415 linii), `application-navigation.sidebar.html` (586 linii), `src/main.js:806-858,917-931,976-1009,1042-1072`
- **Cel:** `src/components/application/AppHeader.astro`, `src/components/application/AppSidebar.astro`, `src/pages/application-components/application-navigation.astro` (+ wyspy Demo `.vue`)

#### [PARITY-NAV-01] Zakładka `header`: brak wariantów Mobile (closed/open) i Two-tier Sub-Navigation
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-navigation.header.html:26-340`
- **Stan w Astro (aktualny):** Tylko 1 prosty pasek `AppHeader` (bez `Users`, Mobile closed, Mobile open drawer, Two-tier header z `Upgrade now`, avatar, sub-nav i `⌘K` search).
- **Scenariusz weryfikacji:** Na `?tab=header` widoczne obie grupy (Simple + With sub-navigation) wraz ze stanami Desktop/Mobile bez poziomego overflow przy `1225×900`.

#### [PARITY-NAV-02] Zakładka `sidebar`: brak 5 wariantów sidebara, Account popover i stanów Mobile
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-navigation.sidebar.html:29-476`
- **Stan w Astro (aktualny):** Tylko 1 statyczny `AppSidebar` (`w-[296px]`). Brakuje: Usage bar + Account popover + Mobile closed/open, Dual-panel z ringiem `80%`, Slim `64px` icon rail + `256px` panel, Collapsible folders, Grouped & teams (`⌘1–⌘4`).
- **Scenariusz weryfikacji:** Na `?tab=sidebar` widoczne wszystkie 5 grup/wariantów i Mobile closed/open bez poziomego overflow przy `1225×900`.

#### [PARITY-NAV-03] Obie zakładki: brak interaktywnych sekcji Working Example
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-navigation.header.html:342-413`, `application-navigation.sidebar.html:479-584`
- **Stan w HTML (oczekiwany):** `header`: przełączanie tras, dropdown `Projects` (`All projects`, `Marketing site`, `Design system`), sub-nav, dropdown `Account`. `sidebar`: aktywna trasa, akordeon `Folders` (`aria-expanded`, obrót chevronu), zamykana/przywracana karta `Used space` (`Restore usage notice`, z działającym X — naprawa legacy błędu `data-demo-banner-close`), otwierany w górę Account switcher (`Olivia Rhye`/`Sienna Hewitt`).
- **Scenariusz weryfikacji:** Przetestuj wszystkie dropdowny, akordeon, dismiss/restore i aktywne trasy na obu zakładkach.

#### [PARITY-NAV-04] Błędne ikony (`bell`, `chevron-selector-vertical`), badge `Online`, chip `⌘K` i martwy import
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/AppHeader.astro`, `src/components/application/AppSidebar.astro`
- **Stan w Astro (aktualny):** `AppHeader.astro:52` używa megafonu `alerts-feedback-07` zamiast dzwonka; linia 4 ma martwy import `Input`. `AppSidebar.astro:89` używa pojedynczego chevronu zamiast góra/dół; linia 55 używa `color="success"` zamiast `variant="modern"` z zieloną kropką; search ma tekst `"Search ⌘K"` zamiast `<kbd>⌘K</kbd>`; przyciski karty zużycia bez `.btn-close-x`/`.btn-link-sm`/`focus-visible:focus-ring`.
- **Scenariusz weryfikacji:** Porównaj ikony dzwonka, selektora konta, badge `Online` i chip `<kbd>⌘K</kbd>` z `:5173`.

#### [PARITY-NAV-05] Brak `aria-label` na search `<input>` oraz zawijanie w `h-18` i sztywne `w-[296px]`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/AppHeader.astro`, `src/components/application/AppSidebar.astro`
- **Scenariusz weryfikacji:** Każdy `<input type="search">` ma `aria-label` (sprawdź drzewo a11y); przy `1225×900` (`~810px` treści) nic nie zawija się poza `h-18` ani nie powoduje overflow.

#### [PARITY-NAV-06] Klasy przycisków narzędziowych w `AppHeader` (`.btn-utility` vs `.btn-tertiary`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-navigation.header.html:57-65`
- **Scenariusz weryfikacji:** Porównaj hover/focus-visible i wymiary ikon Search/Settings/Notifications względem `:5173`.

---

## 3. `breadcrumbs` (`PARITY-BRC`)
- **Referencja:** `application-components/breadcrumbs.html` (189 linii), `src/main.js:806-858,989-1009`
- **Cel:** `src/components/application/Breadcrumbs.astro` (zachować wsteczną kompatybilność `BreadcrumbItem` dla `PageTemplate.astro` i `PageHeader.astro`), `src/pages/application-components/breadcrumbs.astro`

#### [PARITY-BRC-01] Brak 6 z 8 komórek macierzy wariantów i segmentu wielokropka `...`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/breadcrumbs.html:31-145`
- **Stan w Astro (aktualny):** Tylko 2 przykłady (`text + chevron` i `button + slash` default) bez nagłówków macierzy, wariantów Compact oraz segmentu `...`.
- **Scenariusz weryfikacji:** Widoczna macierz 4×2 (`Text/Button` × `Chevron/Slash` × `Default/Compact`) z ikoną Home, `Settings`, `...` i `Team`.

#### [PARITY-BRC-02] Brak interaktywnego Working Example (zmiana aktywnego segmentu + dropdown `...`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/breadcrumbs.html:149-187`, `src/main.js:806-858,989-1009`
- **Scenariusz weryfikacji:** Kliknięcie `Home`/`Settings`/`Team` lub pozycji z dropdownu `...` (`Account`/`Billing`/`Permissions`) przenosi `aria-current="page"` i aktualizuje `Current page: ...`; kliknięcie poza menu i `Escape` zamykają dropdown.

#### [PARITY-BRC-03] Mikrodetale DOM/CSS (`<li aria-hidden>`, padding `.breadcrumb-current` dla `text`, Home icon-only)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Breadcrumbs.astro`
- **Scenariusz weryfikacji:** Porównaj odstępy i brak podwójnego paddingu w `Text · Chevron`; upewnij się, że `PageHeader.astro` nadal renderuje się poprawnie.

#### [PARITY-BRC-04] Zduplikowany `aria-label` na wielu `<nav>` oraz focus ring na przycisku `...`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Breadcrumbs.astro`, `src/pages/application-components/breadcrumbs.astro`
- **Scenariusz weryfikacji:** Każda ścieżka `<nav>` ma unikalny angielski `aria-label`.

---

## 4. `card-headers` (`PARITY-CRD`)
- **Referencja:** `application-components/card-headers.html` (230 linii), `src/main.js:676-694,806-858`
- **Cel:** `src/components/application/CardHeader.astro`, `src/pages/application-components/card-headers.astro`

#### [PARITY-CRD-01] Brak wariantów Mobile (`384px`) dla Text & badge oraz Avatar & badge
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `application-components/card-headers.html:26-153`
- **Scenariusz weryfikacji:** Widoczne 2 sekcje (`Text & badge`, `Avatar & badge`), każda z Desktop i Mobile (`max-w-sm`), mieszczące się w `~810px` bez poziomego overflow.

#### [PARITY-CRD-02] Brak interaktywnego Working Example (loading buttons + custom/destructive dropdowny)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/card-headers.html:155-228`
- **Stan w HTML (oczekiwany):** 2 karty (`Team members` z `Export CSV`, `Invite member` -> `"Inviting..."`, menu z `Archive team` czerwone; `Olivia Rhye` z `Message`, `Approve user` -> `"Saving..."`, menu z `Suspend user` czerwone). *(Naprawa legacy błędu `src/main.js:686` ignorującego `data-loading-label`.)*
- **Scenariusz weryfikacji:** Kliknij `Invite member` i `Approve user` (`aria-busy="true"` + spinner + label przez ~1.5s), otwórz oba menu `⋮` (nawigacja klawiaturą, `Escape`, click outside, czerwone akcje destrukcyjne, komunikat statusu).

#### [PARITY-CRD-03] Mikrodetale wizualne (`line-clamp-1`, `gap-1.5`, `shadow-xs`, kompaktowy przycisk `⋮`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/components/application/CardHeader.astro`, `src/pages/application-components/card-headers.astro`
- **Scenariusz weryfikacji:** Porównaj typografię, odstęp badge i cień karty z `:5173`.

#### [PARITY-CRD-04] Wyróżnienie akcji destrukcyjnych w dropdownie i angielska etykieta triggera
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/CardHeader.astro` (ew. bez łamania `Dropdown.vue`)
- **Scenariusz weryfikacji:** Destrukcyjne pozycje (`Archive team`, `Suspend user`) mają styl `text-error-600`, trigger ma angielski `aria-label` (np. `"Card options"`).

---

## 5. `code-snippets` (`PARITY-COD`)
- **Referencja:** `application-components/code-snippets.html` (168 linii), `src/main.js:1608-1773`, `src/styles/main.css:146-163`
- **Cel:** `src/components/application/CodeSnippet.astro`, `src/pages/application-components/code-snippets.astro`

#### [PARITY-COD-01] Brak kontrolek Working Example (przełącznik `Mongoose`/`Tailwind v4`/`HTML` i toggle numerów linii)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/code-snippets.html:92-166`, `src/main.js:1688-1773`
- **Scenariusz weryfikacji:** Przełącz `Mongoose` / `Tailwind v4` / `HTML` (aktualizacja kodu i liczby linii: `11`, `8`, `7`), przełącz `Hide/Show line numbers` (`aria-pressed` + ukrycie/pokazanie guttera).

#### [PARITY-COD-02] Przycisk Expand zwija wysokość (`max-h-48`) zamiast przełączać szerokość
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:1726-1740`, `src/components/application/CodeSnippet.astro:77-86`
- **Scenariusz weryfikacji:** Kliknięcie `Expand code snippet` przełącza `max-w-[720px]` ↔ `max-w-full`, `aria-expanded`, `aria-label` oraz ikonę expand ↔ collapse (nie zmienia wysokości `<pre>`).

#### [PARITY-COD-03] Brak kolorowania składni, guttera numerów linii i icon-swap/tooltip Copy
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/code-snippets.html:67-86`, `src/styles/main.css:146-163`
- **Scenariusz weryfikacji:** Widoczne kolorowanie składni, pogrubione numery linii w gutterze, a po kliknięciu Copy ikona zamienia się w zielony `check` + ciemny tooltip `"Copied"` (z fallbackiem `legacyCopyText` i obsługą błędu `"Copy failed"`).

#### [PARITY-COD-04] A11y: `role="toolbar"`, `<pre tabindex="0">`, stały `role="status"` tooltip
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/CodeSnippet.astro`
- **Scenariusz weryfikacji:** `<pre>` fokusowalne przez `Tab`, pasek akcji ma `role="toolbar"`, `aria-label` na `Expand` i `Copy` jest poprawny.

---

## 6. `content-dividers` (`PARITY-DIV`)
- **Referencja:** `application-components/content-dividers.html` (219 linii), `src/main.js:1943-2008`
- **Cel:** `src/components/application/ContentDivider.astro`, `src/pages/application-components/content-dividers.astro`

#### [PARITY-DIV-01] Brak 4 z 6 wariantów dividerów i wyrównanej macierzy
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/content-dividers.html:25-113`
- **Stan w HTML (oczekiwany):** Siatka 2-kolumnowa (`Variant` | `Preview`) z 6 wariantami: `Title`, `Label`, `Button` (`Add`), `Button · Icon only`, `Button group · Text`, `Button group · Icon`.
- **Scenariusz weryfikacji:** Wszystkie 6 wariantów widoczne w czytelnej siatce z nagłówkami i etykietami wierszy (można zachować `badgeText` jako opcjonalny props).

#### [PARITY-DIV-02] Brak interaktywnego Working Example (feed powiadomień)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/content-dividers.html:115-217`, `src/main.js:1943-2008`
- **Scenariusz weryfikacji:** Filtry (`View all`/`Active`/`Inactive`), `Prev`/`Next` (przełącza `Today` ↔ `Yesterday`), `Add` i szybki `+` (dodaje nowy element i aktualizuje licznik), `Reset` (przywraca 5 domyślnych na stronie 1).

#### [PARITY-DIV-03] Mikrodetale DOM i A11y (`aria-hidden`, `whitespace-nowrap`, angielskie `aria-label`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/ContentDivider.astro`
- **Scenariusz weryfikacji:** Linie mają `aria-hidden="true"`, etykiety `whitespace-nowrap`, przyciski ikonowe i grupy mają opisowe angielskie `aria-label`.

---

## 7. `empty-states` (`PARITY-EMP`) — zakładki: `empty-states`, `notes`
- **Referencja:** `application-components/empty-states.html` (481 linii), `empty-states.notes.html` (80 linii), `src/main.js:2388-2573`
- **Cel:** `src/components/application/EmptyState.astro`, `src/pages/application-components/empty-states.astro`

#### [PARITY-EMP-01] Grafiki `rings` i `folder` odbiegają od referencyjnego HTML
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/empty-states.html:120-140,251-271`
- **Stan w HTML (oczekiwany):** `rings`: radialnie zanikające koncentryczne okręgi SVG (`size-[360px]`) + koło gradientowe z fioletową ikoną folderu `#7F56D9`. `folder`: warstwowy półprzezroczysty SVG folderu (`viewBox="0 0 96 96"`) skalowany `sm`/`md`/`lg` (unikalne ID gradientów!).
- **Scenariusz weryfikacji:** Porównaj `rings` i `folder` obok siebie na `:5173` vs `:4322` (brak duplikatów ID gradientów SVG).

#### [PARITY-EMP-02] Brak 6 z 9 komórek macierzy (`sm`/`md`/`lg` × 3 style) i rozmiarów `modern`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/empty-states.html:25-369`
- **Scenariusz weryfikacji:** Wszystkie 3 sekcje (`Modern icon`, `Concentric rings`, `Folder illustration`) pokazują `sm`, `md`, `lg` w responsywnej siatce bez poziomego overflow przy `1225×900` i `overflow-hidden` dla `rings`.

#### [PARITY-EMP-03] Brak interaktywnego Working Example (wyszukiwarka, styl/rozmiar, tworzenie, reset)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/empty-states.html:371-479`, `src/main.js:2388-2573`
- **Scenariusz weryfikacji:** Domyślnie `"Landing page design"` (0/4 -> empty state), zmiana stylu/rozmiaru na żywo, `Clear search` (przenosi fokus do inputu, pokazuje 4 projekty), `New project` (dodaje projekt), `Reset`.

#### [PARITY-EMP-04] Zakładka `notes`: dopasowanie przeskalowanego nagłówka hero wewnątrz `#panel-notes`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/empty-states.notes.html:2-23`, `src/components/docs/LegacyNotes.astro:45-51`
- **Scenariusz weryfikacji:** Na `?tab=notes` pojedynczy widoczny `<h1>` w `<main>`, wszystkie 3 obrazy PNG ładują się bez 404, kotwice działają, a nagłówek hero dobrze mieści się w kolumnie `~810px`.

---

## 8. `inline-ctas` (`PARITY-CTA`)
- **Referencja:** `application-components/inline-ctas.html` (490 linii), `src/main.js:2841-2944`
- **Cel:** `src/components/application/InlineCTA.astro`, `src/pages/application-components/inline-ctas.astro`

#### [PARITY-CTA-01] Brak wariantów, wersji Mobile (`320px`) i niezgodna struktura kart
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/inline-ctas.html:27-379`
- **Stan w HTML (oczekiwany):** 3 sekcje × Desktop + Mobile (`320px`) = 14 kart: `Announcements & updates` (`With image` z obrazem `self-stretch border-r`, `Simple`, `Email subscribe`), `Plans & upgrades` (`Plan card` z `shapes/shapes-01` i wewnętrzną kartą `$10 per month`, `Feature list` z zielonymi checkmarkami i tytuł+podtytuł), `Billing & receipts` (`Payment method` z `visa.svg`, `Expiry 06/2028`, osobna linia email; `Latest receipt` z czerwonym SVG PDF `Receipt_January_2027.pdf`, `200 KB`).
- **Scenariusz weryfikacji:** Wszystkie 14 kart widoczne w 3 sekcjach, ułożone responsywnie (bez `1128px` overflow przy `1225×900`).

#### [PARITY-CTA-02] Brak interaktywnego Working Example (dismiss/restore, walidacja email, edycja karty)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/inline-ctas.html:382-488`, `src/main.js:2841-2944`
- **Scenariusz weryfikacji:** (1) `Dismiss`/`Restore banner` + `Changelog` (`aria-expanded`), (2) walidacja email (błąd `is-error` + fokus; sukces + `Reset`), (3) `Edit`/`Done` + wybór `Visa •••• 1234` / `Mastercard •••• 5678` zmieniający logo, tytuł, datę i email.

#### [PARITY-CTA-03] A11y: niepodpisany `<input>` email, pominięte poziomy nagłówków (`h4` pod `h1`), pusty `alt`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/InlineCTA.astro`, `src/pages/application-components/inline-ctas.astro`
- **Scenariusz weryfikacji:** `<label for>` powiązany z `<input id>`, hierarchia `h1` → `h2` → `h3`, opisowy `alt` na zdjęciu.

---

## 9. `loading-indicators` (`PARITY-LDR`)
- **Referencja:** `application-components/loading-indicators.html` (221 linii), `src/main.js:676-693,2946-3078`, `src/styles/components/feedback.css:209-250`
- **Cel:** `src/components/application/LoadingIndicator.astro`, `src/pages/application-components/loading-indicators.astro`

#### [PARITY-LDR-01] Błędne skalowanie `viewBox`/stroke, odwrotny kierunek animacji `dots`, brak `paused`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/loading-indicators.html:44-170`, `src/main.js:2946-2968`
- **Stan w Astro (aktualny):** Stały `viewBox="0 0 48 48"` (zniekształcone grubości `strokeWidth` na `sm`/`lg`/`xl`), brak `-rotate-90`, `dots` z `r="3"` startuje na godzinie 3 z `--i: i` (odwrotny kierunek!). Brak `paused` prop.
- **Scenariusz weryfikacji:** Porównaj grubość pierścieni i kierunek pulsowania kropek na wszystkich 3×4 rozmiarach z `:5173`.

#### [PARITY-LDR-02] Brak 8 z 12 komórek macierzy oraz Working Example
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/loading-indicators.html:25-219`, `src/main.js:676-693,2970-3078`
- **Scenariusz weryfikacji:** Pełna siatka `3×4` z nagłówkami + Working Example (zmiana stylu/rozmiaru, `Hide/Show label`, `Pause/Resume`, `Simulate 2s load` -> `Submitted` z zielonym checkiem, oraz przycisk `Save changes` z 1.5s spinnerem `Submitting...` i `aria-busy="true"`).

#### [PARITY-LDR-03] Bezwarunkowy `role="status"` na każdej dekoracyjnej instancji
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/LoadingIndicator.astro`
- **Scenariusz weryfikacji:** Komórki macierzy nie emitują `role="status"` (tylko `aria-hidden="true"`), a Working Example ma dokładnie 1 region `role="status" aria-live="polite"`.

---

## 10. `metrics` (`PARITY-MET`)
- **Referencja:** `application-components/metrics.html` (654 linii), `src/main.js:3169-3255`
- **Cel:** `src/components/application/Metric.astro`, `src/pages/application-components/metrics.astro`

#### [PARITY-MET-01] Brak macierzy 9 wariantów × 2 rozmiary (`Standard` / `Compact`) i typów wykresów
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/metrics.html:25-560`
- **Scenariusz weryfikacji:** 2 sekcje (`Simple & icon metrics`, `Chart metrics`) obejmujące 9 wariantów (`Simple`, `Icon top`, `Icon + heading`, `Modern icon`, `Modern horizontal`, `Sparkline + marker`, `Icon + layered chart`, `Wavy area chart`, `Framed card`) w układzie responsywnym (bez `972px` overflow przy `1225×900`).

#### [PARITY-MET-02] Brak interaktywnego Working Example (zakresy czasu, trend negatywny, menu akcji)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/metrics.html:562-652`, `src/main.js:3169-3255`
- **Scenariusz weryfikacji:** Przełączniki `24h`/`7d`/`30d`/`12m`, przycisk `Simulate negative trend` (zmiana wartości, kolorów, strzałek i ścieżek wykresów SVG) oraz dropdown `Metric actions` (`View report`, `Export CSV`).

#### [PARITY-MET-03] Brak `focus-visible:focus-ring` na przycisku `Metric actions`
- **Priorytet:** Minor | **Kategoria:** Hover-Focus | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Metric.astro`
- **Scenariusz weryfikacji:** Klawisz `Tab` pokazuje wyraźny focus ring na przycisku `Metric actions`.

#### [PARITY-MET-04] W żywym renderze `"vs last month"` zawija się na 3 wąskie linie obok sparkline
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/Metric.astro`, `src/pages/application-components/metrics.astro`
- **Scenariusz weryfikacji:** Przy `1225×900` etykieta `"vs last month"` pozostaje czytelna (nie łamie się na 3 linie).

---

## 11. `page-headers` (`PARITY-PGH`)
- **Referencja:** `application-components/page-headers.html` (489 linii), `src/main.js:3304-3385`
- **Cel:** `src/components/application/PageHeader.astro`, `src/pages/application-components/page-headers.astro`

#### [PARITY-PGH-01] Brak pełnej macierzy Desktop & Mobile (6 wariantów)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/page-headers.html:26-415`
- **Scenariusz weryfikacji:** 3 sekcje: `Simple`, `With avatar`, `With banner` (3A Simple, 3B Overlapping avatar, 3C Centered, 3D Centered overlapping avatar) — każda z Desktop i Mobile (`360px`).

#### [PARITY-PGH-02] Brak interaktywnego Working Example
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/page-headers.html:417-487`, `src/main.js:3304-3385`
- **Scenariusz weryfikacji:** Przełączniki 4 wariantów, checkboxy `Breadcrumbs` i `Search bar`, akcje `Export`/`Invite member`, pole search i żywy status `aria-live="polite"`.

#### [PARITY-PGH-03] Zła geometria nakładania avatara na banner, badge zweryfikowany, liczba przycisków i zawijanie `Save`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `application-components/page-headers.html:53-55,230-267,364-387`
- **Stan w Astro (aktualny):** `space-y-4` dodaje odstęp między bannerem a avatarem (złe nakładanie `-mt-12`), brak 2. przycisku secondary, `Save` na `Team settings` zawija się do drugiego wiersza przy `1225×900`, badge zweryfikowany ma inny rozmiar/pozycję.
- **Scenariusz weryfikacji:** Avatar poprawnie nachodzi na dolną krawędź bannera bez kolizji z breadcrumbs; przyciski na Desktop nie zawijają się nieestetycznie.

#### [PARITY-PGH-04] Search używa placeholdera `"Search ⌘K"` zamiast chipa `<kbd>⌘K</kbd>`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/page-headers.html:56-60`
- **Scenariusz weryfikacji:** Na Desktop widoczny oddzielny element `<kbd>⌘K</kbd>`, na Mobile bez `<kbd>`.

#### [PARITY-PGH-05] Niekompletne breadcrumbs (brak ikony Home i `...`) oraz brak linku `Back` na Mobile
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Desktop pokazuje ikonę Home + `Settings` + `...` + `Team`, Mobile pokazuje link `Back` ze strzałką w lewo.

#### [PARITY-PGH-06] Responsywna adaptacja szerokich kontenerów pod `~810px` treści w Astro
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Scenariusz weryfikacji:** `document.documentElement.scrollWidth <= window.innerWidth` przy `1225×900` i `375×812`.

#### [PARITY-PGH-07] Brak `aria-label` na polach Search oraz higiena landmarków
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Każde pole search ma jawny `aria-label` (np. `"Search team members"` / `"Filter team"`) i widoczny focus ring.

---

## 12. `progress-steps` (`PARITY-PRG`)
- **Referencja:** `application-components/progress-steps.html` (362 linii), `src/main.js:646,3577-3676`
- **Cel:** `src/components/application/ProgressSteps.astro`, `src/pages/application-components/progress-steps.astro`

#### [PARITY-PRG-01] Brak 3 z 4 sekcji wariantów
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/progress-steps.html:86-332`
- **Scenariusz weryfikacji:** Widoczne wszystkie 4 sekcje: `Icons · Horizontal` (`Dot sm` + `Featured icon md`), `Icons · Vertical` (`Dot` + `Featured icon`), `Minimal` (`Step 3 of 4` + connected dots `sm`/`md`), `Text with lines`.

#### [PARITY-PRG-02] Brak interaktywnego Working Example (style switcher, klikalne kroki, Back/Next/Reset)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/progress-steps.html:334-360`, `src/main.js:3577-3675`
- **Scenariusz weryfikacji:** Kliknij `Back` (disabled na kroku 1), `Next step` (disabled na kroku 4), `Reset`, dowolny krok oraz przełącznik `Icons · Dot` ↔ `Text with lines` (ma faktycznie przełączać widok obu stylów!).

#### [PARITY-PRG-03] Mikrodetale DOM/CSS (`sm:grid-cols-4` na sztywno, kolor kropki `neutral-300`, linie łączące)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/application/ProgressSteps.astro`
- **Scenariusz weryfikacji:** Dzielone segmenty linii łączących `flex-1`, nadchodząca kropka `bg-neutral-300`, kolumny dopasowane do `steps.length`.

#### [PARITY-PRG-04] Zweryfikowane ikony w `Featured icon` (brak `users/user-01` i `users/user-plus-01`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Wszystkie 4 ikony w boksach `Featured icon` renderują się ostro bez pustych `<span>`.

#### [PARITY-PRG-05] Responsywne szerokości (`max-w-80`/`max-w-96`, `grid-cols-1 md:grid-cols-2`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Zero poziomego overflow przy `1225×900` i `375×812`.

#### [PARITY-PRG-06] A11y dla `Minimal` i Working Example (`aria-current="step"`, focus rings)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Obsługa `Tab`/`Enter`/`Space`, czytelne `aria-label` i angielskie etykiety.

---

## 13. `section-footers` (`PARITY-SFT`)
- **Referencja:** `application-components/section-footers.html` (262 linii), `src/main.js:797-805,3755-3800`
- **Cel:** `src/components/application/SectionFooter.astro`, `src/pages/application-components/section-footers.astro`

#### [PARITY-SFT-01] Brak pełnej macierzy Desktop & Compact (8 wariantów)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/section-footers.html:25-209`
- **Scenariusz weryfikacji:** 2 sekcje (`Section footers` unpadded i `Card-padded section footers`), każda z 2 wierszami (`With button group`, `Actions only`) dla Desktop i Compact (`12m`/`30d`/`7d`/ikona `+`).

#### [PARITY-SFT-02] Brak interaktywnego Working Example
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/section-footers.html:211-260`, `src/main.js:3756-3800`
- **Scenariusz weryfikacji:** Checkboxy `Show button group` i `Card-padded` (przełączają ramkę/padding karty), interaktywny wybór okresu oraz akcje `Learn more`/`Cancel`/`Save changes` aktualizujące `aria-live="polite"` status.

#### [PARITY-SFT-03] Nieinteraktywny `ButtonGroup` (brak aktualizacji `aria-pressed`)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Kliknięcie `30 days`/`7 days` przełącza `aria-pressed` i klasę `.is-active`.

#### [PARITY-SFT-04] Podwójna górna krawędź w card-padded preview, rozmiar ikony `+` i brak trybu `compact`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Pojedyncza linia dividera w card-padded, ikona `+` ma `size-4 text-neutral-400`, istnieją etykiety Compact.

#### [PARITY-SFT-05] Sztywne `688px` obok Desktop przepełnia `~810px` kolumnę Astro
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Układ pionowy Desktop + Compact (`max-w-[688px]`) — zero overflow przy `1225×900`.

#### [PARITY-SFT-06] Angielski `aria-label` grupy (`"Timeframe"`), ikony `+` (`"Custom range"`) i `aria-live="polite"`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Poprawne nazwy w drzewie dostępności.

---

## 14. `section-headers` (`PARITY-SHD`)
- **Referencja:** `application-components/section-headers.html` (537 linii), `src/main.js:3677-3754`
- **Cel:** `src/components/application/SectionHeader.astro`, `src/pages/application-components/section-headers.astro`

#### [PARITY-SHD-01] Brak pełnej macierzy (3 sekcje: Standard, With tabs, Section labels — Desktop + Mobile)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/section-headers.html:26-450`
- **Scenariusz weryfikacji:** Widoczne wszystkie 3 sekcje wraz z Desktop + Mobile (`320px`), `button-border` tabs (w tym `Notifications` z badge `2`), mobile `select-trigger` i `Section labels` (`sm`/`md` z `*` i `help-circle`).

#### [PARITY-SHD-02] Brak interaktywnego Working Example (mode switcher, tabs, dropdown `⋮`, search, timeframe)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `application-components/section-headers.html:451-536`, `src/main.js:3676-3755`
- **Scenariusz weryfikacji:** Przełączanie trybu (`Actions`/`Search`/`Button group`), `Show tabs`, wybór zakładki (`Notifications` badge `2`), dropdown `⋮` (`Escape` + outside click), `Export CSV`/`Invite member`, search i timeframe.

#### [PARITY-SHD-03] Przycisk `dots-vertical` renderuje się także w trybie `Search`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Warianty `Search` i `Search + Tabs` nie pokazują `dots-vertical` (chyba że jawnie włączony przez `showMoreMenu`).

#### [PARITY-SHD-04] Search bez chipa `<kbd>⌘K</kbd>`, `w-56` vs `w-72`, `dots-vertical` padding i polski `ButtonGroup` `ariaLabel`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Zgodny `<kbd>⌘K</kbd>`, szerokość/ikona search, kompaktowy trigger `⋮` i angielskie `aria-label="Timeframe"`.

#### [PARITY-SHD-05] Nieinteraktywne kontrolki (tabs, mobile select, dropdown, button group)
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Wszystkie kontrolki w Working Example dynamicznie aktualizują stan i `aria-*`.

#### [PARITY-SHD-06] Responsywność kontenerów i 10-elementowego paska zakładek w `~810px`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Zero poziomego overflow przy `1225×900` i `375×812`.

#### [PARITY-SHD-07] A11y: `aria-label` na search `<input>`, `aria-live="polite"`, klawiatura w dropdownie i angielskie etykiety
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Scenariusz weryfikacji:** Każde pole search ma `aria-label`; dropdown obsługuje `Escape`/outside click i zwraca fokus na trigger.


---

# Fala 3 — Base Components (15 stron, 22 zakładki, 82 rozbieżności)

Zaudytowane 2026-12-29 (analiza statyczna `research` × 3 + audyt na żywo w przeglądarce Vite `:5173` vs Astro `:4322` × 3).
Uwaga globalna (poza zakresem pojedynczego komponentu): `src/components/docs/PageTemplate.astro` nie renderuje jeszcze paska okruszków z `arrows/arrow-right` (tak jak w Fali 0 `PARITY-TREE-13`), a na wszystkich 15 stronach jest dokładnie 1 widoczny `<h1>` w `<main>` i 0 stopek promocyjnych Untitled UI. W Astro (`1225×900` / `1280×900`) wewnętrzna szerokość treści wynosi `~810–880px` — unikamy `xl:grid-cols-[...]` i szerokich 4-kolumnowych tabel.

---

## 1. `dropdowns` (`PARITY-DRP`)
- **Referencja:** `base-components/dropdowns.html` (302 linie), `src/styles/components/overlays.css:35-72`, `src/styles/components/buttons.css:153-157`
- **Cel:** `src/components/base/Dropdown.vue`, `src/pages/base-components/dropdowns.astro` (+ ewentualnie addytywne style w `src/styles/components/overlays.css` / `buttons.css`)
- **Zależności zewnętrzne (wsteczna kompatybilność):** `src/components/application/CardHeader.astro`

#### [PARITY-DRP-01] Brak flagi `destructive?: boolean` i stylu `:disabled` dla elementów menu
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `base-components/dropdowns.html:64`, `overlays.css:35-72`
- **Pliki docelowe:** `src/components/base/Dropdown.vue`, `src/styles/components/overlays.css`
- **Scenariusz weryfikacji:** Element `destructive: true` wyświetla czerwony tekst/ikonę i error focus ring; element `disabled: true` jest wyszarzony, ma `cursor: not-allowed` i jest pomijany przez strzałki.

#### [PARITY-DRP-02] Brak macierzy `Closed`/`Open (focused trigger)`, 3 oddzielnych kart i pełnego 11-elementowego menu (4 sekcje + `Sign out`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `base-components/dropdowns.html:22-299`
- **Pliki docelowe:** `src/pages/base-components/dropdowns.astro`
- **Scenariusz weryfikacji:** Widoczne 3 karty (`Button trigger`, `Icon trigger`, `Avatar trigger`), w każdej referencyjne stany `Closed` + `Open` oraz wydzielony pasek `Working example` z pełnym 11-elementowym menu (`Sign out ⌥⇧Q` zamiast `Log out`).

#### [PARITY-DRP-03] Nagłówek `.dropdown-header` bez awatara i kropki statusu `online`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `base-components/dropdowns.html:35-43`
- **Pliki docelowe:** `src/components/base/Dropdown.vue`
- **Scenariusz weryfikacji:** Otwarte menu pokazuje opcjonalny awatar + zielony status dot obok `headerName`/`headerEmail` (zachowując kompatybilność z `CardHeader.astro`).

#### [PARITY-DRP-04] `Escape` nie zwraca fokusu na trigger, brak `.btn-secondary[aria-expanded="true"]`, polskie `aria-label`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (powrót po Fali 4)
- **Pliki referencyjne:** `base-components/dropdowns.html:123,215`
- **Pliki docelowe:** `src/components/base/Dropdown.vue`, `src/pages/base-components/dropdowns.astro`, `src/styles/components/buttons.css`
- **Scenariusz weryfikacji:** `Enter`/`Space` otwiera, `ArrowDown`/`ArrowUp`/`Home`/`End` nawigują, `Escape` zamyka i zwraca fokus na przycisk triggera; angielskie `aria-label` (`More options`, `Account menu`).

#### [PARITY-DRP-05] Zachowanie single-root dla `CardHeader.astro`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Dropdown.vue`
- **Scenariusz weryfikacji:** Na `/application-components/card-headers/` menu kebab działa i wyrównuje się bez zmian.

---

## 2. `select` (`PARITY-SEL`)
- **Referencja:** `base-components/select.html` (100 linii) *(uwaga: bug referencji w `src/main.js:902`)*
- **Cel:** `src/components/base/Select.vue`, `src/pages/base-components/select.astro`
- **Zależności zewnętrzne:** `src/components/marketing/BlogPageHeader.astro`

#### [PARITY-SEL-01] Blocker A11y: brak `for`/`id`, `Space` na chipach, brak zwrotu fokusu po `Escape`, `<input type="search">` wewnątrz `role="listbox"`, brak `aria-activedescendant`, polskie etykiety
- **Priorytet:** Blocker | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Select.vue`
- **Scenariusz weryfikacji:** Kliknięcie `<label>` fokusuje combobox, `Escape` zwraca fokus, `Enter`/`Space` usuwają tag, `<input type="search">` jest poza `role="listbox"`, `aria-activedescendant` działa, angielskie napisy i opcjonalny prop `ariaLabel` (kompatybilny z `BlogPageHeader.astro`).

#### [PARITY-SEL-02] Brak 2 pełnych macierzy stanów (5 wierszy × 3 kolumny) i wariantów `Icon leading`, `Dot leading`, `Search (⌘K)`, `*`/`?`/`hint`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `base-components/select.html:22-97`
- **Pliki docelowe:** `src/components/base/Select.vue`, `src/pages/base-components/select.astro`
- **Scenariusz weryfikacji:** Widoczne 2 grupy (`Standard Select`, `Status Dot, Search & Multi-select Tags`) ze stanami `Placeholder`/`Filled`/`Focused`/`Open`/`Disabled`, wariantami `Icon leading`, `Dot leading`, `Search (⌘K)`, `hint`/`required`/tooltip i oddzielnymi `Working example` (czytelnie w `~810–880px`).

#### [PARITY-SEL-03] Mikrodetale DOM/CSS: chevron `size-4` zamiast `size-5`, kropka statusu i awatar w tagu
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Select.vue`
- **Scenariusz weryfikacji:** Chevron `20px`, `.status-dot.status-dot-success`, `.avatar.avatar-2xs`.

#### [PARITY-SEL-04] Wąski układ `lg:grid-cols-3` powoduje wczesne zawijanie chipów tagów przy `1225/1280px`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/select.astro`
- **Scenariusz weryfikacji:** Zero ciasnego ściskania i nierównych wysokości triggerów przy `1225×900`, `1280×900`, `375×812`.

#### [PARITY-SEL-05] Puste `<img src="">`, zduplikowany `Image-1.jpg` w Multi-select tags oraz brak otwierania listy po kliknięciu środka/obszaru tagów
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/components/base/Select.vue`, `src/pages/base-components/select.astro`
- **Scenariusz weryfikacji:** Zero `<img src="">`, różne awatary (Olivia `Image.jpg`, Phoenix `Image-1.jpg`, Lana `Image-2.jpg` itp.), kliknięcie środka pola Multi-select tags otwiera menu.

---

## 3. `sliders` (`PARITY-SLI`)
- **Referencja:** `base-components/sliders.html` (106 linii), `src/styles/components/forms.css:501-536`
- **Cel:** `src/components/base/Slider.vue`, `src/pages/base-components/sliders.astro`

#### [PARITY-SLI-01] Brak statycznej macierzy 10 presetów (`0%–25%` do `75%–100%`) w kolumnach `No label` vs `Bottom labels`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `base-components/sliders.html:23-81`
- **Pliki docelowe:** `src/pages/base-components/sliders.astro`
- **Scenariusz weryfikacji:** Widoczne wszystkie 10 wierszy presetów z wyrównanymi etykietami i oddzielonym `Working example`.

#### [PARITY-SLI-02] Brak żywego podglądu zakresu (`25% – 75%`), przycisku `Reset` i dynamicznego `z-index` uchwytów na skrajach (`0%`/`100%`)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Slider.vue`, `src/pages/base-components/sliders.astro`
- **Scenariusz weryfikacji:** Przeciągnięcie obu suwaków na `0%/0%` i `100%/100%` nie blokuje żadnego uchwytu; readout aktualizuje się na żywo; `Reset` przywraca wartości początkowe.

#### [PARITY-SLI-03] Brak `:hover`/`:focus-visible` dla `::-moz-range-thumb`, polskie `aria-label` i brak `aria-valuetext`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/styles/components/forms.css`, `src/components/base/Slider.vue`, `src/pages/base-components/sliders.astro`
- **Scenariusz weryfikacji:** Angielskie `aria-label`, `aria-valuetext="25%"`, widoczne focus ringi (również reguły dla Firefoksa).

---

## 4. `video-players` (`PARITY-VID`)
- **Referencja:** `base-components/video-players.html` (58 linii), `src/main.js:604-635,745-795,1340-1349`
- **Cel:** `src/components/base/VideoPlayer.vue`, `src/pages/base-components/video-players.astro`

#### [PARITY-VID-01] Brak prawdziwego `<video src="/assets/video-players/sample.mp4">` + `poster`, overlay nie znika podczas odtwarzania i zasłania tytuł/`"Wstrzymano"`
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/VideoPlayer.vue`, `src/pages/base-components/video-players.astro`
- **Scenariusz weryfikacji:** Prawdziwy poster (`Image-1.jpg`) i źródło `sample.mp4`, overlay play znika w trakcie odtwarzania, brak nachodzenia na tytuł/pill, obsługa `@ended`/`@play`/`@pause`.

#### [PARITY-VID-02] Brak statycznej macierzy `sm`, `md`, `lg` (`Paused` i `Playing (scrubbed)` z `.video-preview-thumb`) i gęstości kontrolek per rozmiar
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/VideoPlayer.vue`, `src/pages/base-components/video-players.astro`
- **Scenariusz weryfikacji:** Widoczne stany `sm`/`md`/`lg` (`sm`: play, mute, fullscreen; `md`: +czas, scrubber; `lg`: +speed, PiP) oraz podgląd scrub preview.

#### [PARITY-VID-03] Zła kolejność kontrolek, format czasu (`0:42`/`2:45` zamiast `00:00`/`-08:24`), brak PiP, start `42s` zamiast `0s`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/VideoPlayer.vue`
- **Scenariusz weryfikacji:** Kolejność `[Play] [Mute] [00:00] [scrubber] [-MM:SS] [1x] [PiP] [Fullscreen]`, zera wiodące, czas pozostały z minusem, działający speed/mute/PiP/fullscreen.

#### [PARITY-VID-04] Złamany seek klawiaturą (`ArrowLeft`/`ArrowRight`/`Home`/`End`), brak pointer-drag i polskie `aria-label`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/VideoPlayer.vue`
- **Scenariusz weryfikacji:** Na `role="slider"` `ArrowRight`/`ArrowLeft`/`Home`/`End` zmieniają `aria-valuenow` i czas; angielskie `aria-label` i `aria-valuetext`.

---

## 5. `inputs` (`PARITY-INP`) — 2 zakładki (`inputs`, `verification`)
- **Referencja:** `base-components/inputs.html` (180 linii), `inputs.verification.html` (82 linie), `src/main.js:733-743,806-846`
- **Cel:** `src/components/base/Input.astro`, `Textarea.astro`, `OtpInput.vue`, `src/pages/base-components/inputs.astro`
- **Zależności zewnętrzne:** `InlineCTA.astro`, `Banner.astro`, `BlogPageHeader.astro`, `login-signup-pages.astro`, `404-pages.astro`, `foundations/icons.astro`

#### [PARITY-INP-01] Martwe kontrolki w Working Examples (`Copy`, usuwanie tagów `×`, statyczne `US`/`$` zamiast selektorów kraju/waluty)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/inputs.astro`
- **Scenariusz weryfikacji:** Kliknięcie `Copy` zmienia napis na `Copied!`, kliknięcie `×` na tagach usuwa je (i można dodać/przywrócić tagi), selektory Phone (`US`/`UK`/`PL`/`DE`) i Currency (`USD`/`EUR`/`GBP`/`PLN`) aktualizują prefiks.

#### [PARITY-INP-02] Brak `ariaLabel` i slotu `<kbd>` (`⌘K`) w `Input.astro`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Input.astro`
- **Scenariusz weryfikacji:** Opcjonalne `ariaLabel?: string` i slot/prop trailing chip (`⌘K`) działają wstecznie kompatybilnie.

#### [PARITY-INP-03] Kolor ikony błędu (szary zamiast `error-500`), ramka wokół `$`, `leadingIcon` `16px` zamiast `20px`, błędny opis wysokości `36px/40px` zamiast `40px/44px`, klasa `.input-hint-error`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Input.astro`, `src/components/base/Textarea.astro`, `src/pages/base-components/inputs.astro`
- **Scenariusz weryfikacji:** Ikona błędu jest czerwona (`error-500`), `.input-hint-error`, `leadingIcon` `20px`, inline `$` bez ramki, poprawne wysokości `40px`/`44px`.

#### [PARITY-INP-04] Brak pełnych macierzy 5 stanów (tab `inputs`) i 6 rozmiarów/wariantów `4/6-digit × sm/md/lg` (tab `verification`) oraz przycinanie inputów w wąskim `lg:grid-cols-4`/`3`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/inputs.astro`, `src/components/base/OtpInput.vue`
- **Scenariusz weryfikacji:** Obie zakładki mają pełne macierze + wydzielone `Working example` czytelnie w `~810–880px` bez przycinania placeholderów (`olivia@untitledu...`, `Add`).

#### [PARITY-INP-05] Polskie domyślne etykiety w `OtpInput.vue`, brak `hint`/`error`, niedeterministyczne ID (`Math.random()`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/OtpInput.vue`, `src/components/base/Input.astro`, `src/components/base/Textarea.astro`
- **Scenariusz weryfikacji:** Angielskie domyślne `label`/`aria-label`, działające `hint`/`error` i brak mismatchy ID (wstecznie kompatybilne z `login-signup-pages.astro`).

#### [PARITY-INP-06] Puste `<h2>` w DOM (`inputs.astro`) oraz brak dodawania tagu klawiszem `Enter`
- **Priorytet:** Minor | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/inputs.astro`
- **Scenariusz weryfikacji:** Zero pustych `<h2>` w `<main>`; wpisanie tekstu + `Enter` w polu `Tags` dodaje nowy chip z działającym `×`.

---

## 6. `buttons` (`PARITY-BTN`) — 4 zakładki (`buttons`, `social`, `mobile-app-stores`, `notes`)
- **Referencja:** `base-components/buttons.html` (278), `.social.html` (122), `.mobile-app-stores.html` (141), `.notes.html` (191), `src/main.js:676-719`
- **Cel:** `src/components/base/Button.astro`, `CloseButton.astro`, `SocialButton.astro`, `AppStoreButton.astro`, `src/pages/base-components/buttons.astro`
- **Zależności zewnętrzne:** 17+ komponentów/stron w repo (zachować pełną wsteczną kompatybilność!).

#### [PARITY-BTN-01] Stan `loading` ustawia `disabled={true}` zmieniając `brand-600` na wyblakły `brand-200`
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Button.astro`, `src/pages/base-components/buttons.astro`
- **Scenariusz weryfikacji:** Przyciski w stanie `Loading` (statyczne i `Click to submit`) zachowują aktywny kolor `brand-600` z `aria-busy="true"` zamiast bladego `brand-200`.

#### [PARITY-BTN-02] Zakładka `mobile-app-stores` pomija `galaxy-store`, `app-gallery`, `mac-app-store` light i cały rozmiar `lg`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/buttons.astro`
- **Scenariusz weryfikacji:** Wszystkie 5 sklepów × `md`/`lg` × `dark`/`light` + 2 paski `Working example`.

#### [PARITY-BTN-03] Zakładka `social` bez macierzy `Default`/`Hover`/`Focused`, tematów `brand`/`white`/`gray`, ikon-only i `Social button groups`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/buttons.astro`
- **Scenariusz weryfikacji:** Wszystkie 6 platform × 3 stany × 3 tematy (z etykietą i icon-only) + 3 grupy + `Working example`.

#### [PARITY-BTN-04] Zakładka `buttons`: tabela `903.5px` przycina `2xl` przy `1280px`, brak pełnych 11 grup (`Hover`/`Focused`/`Disabled`/`Loading`, icon-only, dark `Close X`, `Utility icon buttons` z tooltipem)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/buttons.astro`, `src/components/base/CloseButton.astro`
- **Scenariusz weryfikacji:** Zero przycinania kolumny `2xl` przy `1225/1280px`, wszystkie 11 grup w tym dark `Close X` i `Utility icon buttons`.

#### [PARITY-BTN-05] Brak oddzielnych pasków `Working example` (`loading text/icon`, `Close X` toggle, `Copy` tooltip, social, app store)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/buttons.astro`
- **Scenariusz weryfikacji:** Interaktywne `Working example` pod grupami (loading bez wyszarzania, Close X dismiss/restore, Copy→Copied! tooltip, focus ringi).

#### [PARITY-BTN-06] Polskie stringi i `CloseButton` domyślne `label="Zamknij"`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/CloseButton.astro`, `src/pages/base-components/buttons.astro`
- **Scenariusz weryfikacji:** Angielskie `aria-label` (`Close`, `Add`, `Settings`, itd.) i spójne angielskie opisy.

#### [PARITY-BTN-07] Brak `<span class="px-0.5">` (optical balance) w `Button.astro`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Button.astro`
- **Scenariusz weryfikacji:** Tekst w przycisku ma optyczny padding `px-0.5` bez psujących się layoutów w konsumentach.

#### [PARITY-BTN-08] Duplikaty SVG `<linearGradient id>` i `href="#"` w `AppStoreButton.astro`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/AppStoreButton.astro`
- **Scenariusz weryfikacji:** Zero zduplikowanych `id` w zakładce `mobile-app-stores`, kliknięcie nie przewija strony na górę.

#### [PARITY-BTN-09] Martwe linki SPA `#/buttons` i `#/misc-icons` w zakładce `notes`
- **Priorytet:** Minor | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro` (lub mapowanie linków dla `buttons.notes.html`)
- **Scenariusz weryfikacji:** Linki na zakładce `notes` prowadzą do `/base-components/buttons/` i `/foundations/misc-icons/`.

#### [PARITY-BTN-10] `variant="utility"` emituje zbędne klasy `btn btn-md`; brak `.is-hover`/`.is-focused` dla `secondary-color`/`tertiary-color`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Button.astro`, `src/styles/components/buttons.css`
- **Scenariusz weryfikacji:** Poprawne wymiary i padding `variant="utility"`.

---

## 7. `badges` (`PARITY-BDG`)
- **Referencja:** `base-components/badges.html` (217 linii), `src/main.js:721-731`
- **Cel:** `src/components/base/Badge.astro`, `BadgeGroup.astro`, `src/pages/base-components/badges.astro`
- **Zależności zewnętrzne:** 17+ komponentów/stron (zachować wsteczną kompatybilność!).

#### [PARITY-BDG-01] Brak pełnych 4 macierzy (`Pill color`, `Badge square`, `Badge modern`, `Badge groups`) × `sm`/`md`/`lg` × akcesoria (incl. country flag, icon-only)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/badges.astro`, `src/components/base/Badge.astro`
- **Scenariusz weryfikacji:** Wszystkie 4 grupy z `sm`/`md`/`lg` i wszystkimi akcesoriami bez przepełnienia w `~810–880px`.

#### [PARITY-BDG-02] Brak pasków `Working example`; `×` usuwa trwale zamiast fade+restore / `Restore`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/badges.astro`
- **Scenariusz weryfikacji:** Kliknięcie `×` daje feedback fade+restore (1.2s) lub przycisk przywracania; linki `BadgeGroup` nie przewijają strony na górę.

#### [PARITY-BDG-03] Polski `aria-label="Usuń odznakę"`, brak `ariaLabel` dla `iconOnly`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Badge.astro`, `src/pages/base-components/badges.astro`
- **Scenariusz weryfikacji:** Angielski `closeLabel` (`"Remove badge"`) i `ariaLabel` na badge icon-only.

#### [PARITY-BDG-04] Konflikt `size-5 size-3` na ikonie `×` (`Olivia Rhye`), ikony `14px` zamiast `12px`, strzałka `BadgeGroup` `14px` zamiast `16px`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Badge.astro`, `src/components/base/BadgeGroup.astro`
- **Scenariusz weryfikacji:** Ikony w badge'ach mają `12px`, brak kolizji `size-5 size-3` na `×`, strzałka trailing w `BadgeGroup` ma `16px`.

#### [PARITY-BDG-05] Unikanie szerokich 4-kolumnowych macierzy `grid-cols-[100px_repeat(4,...)]` w `~810–880px`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/badges.astro`
- **Scenariusz weryfikacji:** Zero overflow przy `1225×900`, `1280×900`, `375×812`.

---

## 8. `button-groups` (`PARITY-BTG`)
- **Referencja:** `base-components/button-groups.html` (270 linii), `src/main.js:797-804`
- **Cel:** `src/components/base/ButtonGroup.astro`, `src/pages/base-components/button-groups.astro`
- **Zależności zewnętrzne:** `SectionHeader.astro`, `ContentDivider.astro`

#### [PARITY-BTG-01] Polski domyślny `ariaLabel="Grupa przycisków"` i surowe `aria-label="left"`/`"right"` z `item.id`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/ButtonGroup.astro`, `src/pages/base-components/button-groups.astro`
- **Scenariusz weryfikacji:** Domyślny `ariaLabel="Button group"`, opisowe `aria-label` na ikonowych przyciskach (`Previous`, `Add`, `Next`).

#### [PARITY-BTG-02] Brak opcjonalnych `ariaLabel`, `iconClass`, `pressed`, `iconSize` w `ButtonGroupItem`/`ButtonGroup`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/ButtonGroup.astro`
- **Scenariusz weryfikacji:** Obsługa `iconSize?: "sm" | "md"` (bez psucia `SectionHeader`/`ContentDivider`) i `pressed?: boolean`.

#### [PARITY-BTG-03] Brak 3 oddzielnych kart (`Text only`, `Leading icon`, `Icon only`), stanów `Default`/`Active` × `sm`/`md` i `Working example`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/button-groups.astro`
- **Scenariusz weryfikacji:** 3 oddzielne sekcje z `sm` i `md`, `Default`/`Active`, `disabled` demo i 3 paskami `Working example`.

#### [PARITY-BTG-04] Zbyt szeroki selektor `document.querySelectorAll('[role="group"]')` w skrypcie strony
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/button-groups.astro`
- **Scenariusz weryfikacji:** Skrypt obejmuje wyłącznie `[data-demo-btn-group]`, statyczne macierze nie przełączają się po kliknięciu.

#### [PARITY-BTG-05] Polski opis strony
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/button-groups.astro`
- **Scenariusz weryfikacji:** Angielski opis strony.

---

## 9. `avatars` (`PARITY-AVT`) — 3 zakładki (`avatars`, `users`, `notes`)
- **Referencja:** `base-components/avatars.html` (197), `.users.html` (121), `.notes.html` (95)
- **Cel:** `src/components/base/Avatar.astro`, `AvatarGroup.astro`, `AvatarLabelGroup.astro`, `src/pages/base-components/avatars.astro`
- **Zależności zewnętrzne:** `DocsLayout`, `PageHeader`, `CardHeader`, `AppHeader`, `AppSidebar`, `BlogCard`, `command-menus`

#### [PARITY-AVT-01] Zakładka `users`: kółka `54×54` i kolejność alfabetyczna (`Image-10.jpg`) zamiast 14 kwadratowych `rounded-xl` kart w kolejności `Image.jpg`..`Image-13.jpg` z imionami i autorami zdjęć
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/avatars.astro`
- **Scenariusz weryfikacji:** Zakładka `users` zaczyna się od `Olivia Rhye` (`Image.jpg`), kwadratowe portrety `rounded-xl`, pełne imiona, autorzy Unsplash/Pexels i poprawne `alt`.

#### [PARITY-AVT-02] Zakładka `users`: `md:grid-cols-7` ściska karty do `~102px` przy `1225/1280px`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/avatars.astro`
- **Scenariusz weryfikacji:** Czytelna siatka (np. `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-7`) bez obcinania i overflow.

#### [PARITY-AVT-03] Zakładka `avatars`: brak `Status & indicators`, `Profile avatars (verified)` z `3xl`, `sm`/`lg` label groups, `xs`/`md` groups; znaczek `Verified` nachodzi na `OR` w `xs`/`sm`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/avatars.astro`, `src/components/base/Avatar.astro`
- **Scenariusz weryfikacji:** Wszystkie 5 sekcji referencyjnych + poprawne pozycjonowanie/skalowanie badge `Verified` przy `xs`/`sm`.

#### [PARITY-AVT-04] Brak wydzielonych pasków `Working example` i interaktywnego przycisku `+` w `AvatarGroup`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/avatars.astro`
- **Scenariusz weryfikacji:** Oddzielne `Working example` z żywym przełącznikiem statusu i dodawaniem/resetem w `AvatarGroup`.

#### [PARITY-AVT-05] Polskie `aria-label` (`Zweryfikowany`, `Dodaj użytkownika`), brak `role="img"` na wskaźnikach statusu
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Avatar.astro`, `src/components/base/AvatarGroup.astro`, `src/pages/base-components/avatars.astro`
- **Scenariusz weryfikacji:** Angielskie `Verified`/`Add user`, `role="img"` na pustych spanach statusu.

#### [PARITY-AVT-06] Brak rozmiaru `2xs` i stały `size-5` na badge `company` niezależnie od rozmiaru awatara
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Avatar.astro`
- **Scenariusz weryfikacji:** Obsługa `size="2xs"` i proporcjonalny `company` badge.

---

## 10. `checkboxes` (`PARITY-CHK`)
- **Referencja:** `base-components/checkboxes.html` (185 linii), `src/styles/components/forms.css:135-144`
- **Cel:** `src/components/base/Checkbox.astro`, `Radio.astro`, `src/pages/base-components/checkboxes.astro`
- **Zależności zewnętrzne:** `Tag.astro`, `login-signup-pages.astro`

#### [PARITY-CHK-01] Brak 4 pełnych macierzy (`Checkbox base`, `Radio base`, `Checkbox with text`, `Radio with text` × 4 stany × `sm`/`md`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/checkboxes.astro`
- **Scenariusz weryfikacji:** Wszystkie 4 karty i wszystkie stany (`Default`, `Hover`, `Focused`, `Disabled`) × `sm`/`md`.

#### [PARITY-CHK-02] Brak oddzielnych pasków `Working example` pod każdą z 4 kart
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/checkboxes.astro`
- **Scenariusz weryfikacji:** Interaktywne `Working example` z fokusowaniem klawiaturą, unchecked/checked/indeterminate/disabled.

#### [PARITY-CHK-03] Kliknięcie opisu `<p>` nie przełącza checkboxa/radia (jest poza `<label>`), odstęp `10px` zamiast `8px`, contrast disabled
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Checkbox.astro`, `src/components/base/Radio.astro`
- **Scenariusz weryfikacji:** `<label class="check-label-group">` obejmuje input + label + description (`gap: 0.5rem`); kliknięcie opisu przełącza kontrolkę; spójne `text-neutral-400` w stanie `disabled`.

#### [PARITY-CHK-04] Brak `ariaLabel`, niedeterministyczne ID (`Math.random()`), `indeterminate` ustawiane tylko lokalnym skryptem `checkboxes.astro`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Checkbox.astro`, `src/components/base/Radio.astro`, `src/pages/base-components/checkboxes.astro`
- **Scenariusz weryfikacji:** Samodzielne kontrolki mają angielski `aria-label`; `indeterminate` działa niezawodnie (np. `aria-checked="mixed"` + mały skrypt / obsługa).

#### [PARITY-CHK-05] Unikanie `grid-cols-2` dla `Checkbox/Radio with text` w `~810–880px`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/checkboxes.astro`
- **Scenariusz weryfikacji:** Zero ściśniętego tekstu i zero overflow przy `1225×900`, `1280×900`, `375×812`.

#### [PARITY-CHK-06] Polski opis strony
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/checkboxes.astro`
- **Scenariusz weryfikacji:** Angielski opis strony.

---

## 11. `progress-indicators` (`PARITY-PIN`) — 2 zakładki (`bars`, `circles`)
- **Referencja:** `base-components/progress-indicators.html` (120), `.circles.html` (59), `src/main.js:1398-1413`
- **Cel:** `src/components/base/ProgressBar.astro`, `ProgressCircle.astro`, `src/pages/base-components/progress-indicators.astro`
- **Zależności zewnętrzne:** `AppSidebar.astro`, `tables.astro`

#### [PARITY-PIN-01] Brak interaktywnych suwaków `Working example` na obu zakładkach (`bars` i `circles`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/progress-indicators.astro`
- **Scenariusz weryfikacji:** Suwaki 0–100% na żywo animują paski i okręgi (`stroke-dashoffset`), aktualizują etykiety `%` oraz `aria-valuenow` + przycisk `Reset`.

#### [PARITY-PIN-02] Niekompletne macierze: `bars` (4 zamiast 11×3 `0%–100%`), `circles` (brak `md`/`lg` full i `xxs`/`xs`/`md`/`lg` half)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/progress-indicators.astro`
- **Scenariusz weryfikacji:** 11 kroków × 3 kolumny na `bars`; 5 rozmiarów (`xxs`–`lg`) × Full/Half na `circles` rozbite na pod-tabele bez overflow w `~810–880px`.

#### [PARITY-PIN-03] `ProgressCircle.astro`: stałe `.heading-xs` (`24px`) na `xxs`, odwrócona kolejność `label`/`%`, brak `.progress-circle-track`/`.progress-circle-fill`, zbędna wysokość w half-circle
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/ProgressCircle.astro`
- **Scenariusz weryfikacji:** Skalowana typografia per rozmiar (`xxs` `12px` z etykietą pod spodem; `xs`–`lg` etykieta nad `%`), płynna animacja `stroke-dashoffset`, zweryfikowane `AppSidebar.astro:388` (`size="xxs"`).

#### [PARITY-PIN-04] Polski domyślny `aria-label="Postęp: ...%"` i brak aktualizacji `aria-valuenow`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/ProgressBar.astro`, `src/components/base/ProgressCircle.astro`
- **Scenariusz weryfikacji:** Angielski domyślny `aria-label` i dynamiczne `aria-valuenow`.

#### [PARITY-PIN-05] Zbędny wrapper `<div>` w `ProgressBar.astro` dla `labelPosition="none"`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/ProgressBar.astro`
- **Scenariusz weryfikacji:** Czysty DOM dla `labelPosition="none"` (bez regresji w `AppSidebar` i `tables`).

#### [PARITY-PIN-06] Polski opis strony i brak `divide-y` w `#panel-circles`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/progress-indicators.astro`
- **Scenariusz weryfikacji:** Spójny angielski opis i czysty podział sekcji.

---

## 12. `radio-groups` (`PARITY-RAD`)
- **Referencja:** `base-components/radio-groups.html` (234 linie), `src/styles/components/forms.css:357-389`
- **Cel:** `src/components/base/RadioGroup.astro`, `Radio.astro`, `src/styles/components/forms.css`, `src/pages/base-components/radio-groups.astro`
- **Zależności zewnętrzne:** `Radio.astro` używany w `checkboxes.astro`

#### [PARITY-RAD-01] Brak 4 z 6 grup wariantów (`Icon card with pricing`, `Payment method`, `Radio simple`, `Checkbox simple`) i macierzy `Default`/`Hover`/`Focused`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/radio-groups.astro`, `src/components/base/RadioGroup.astro`
- **Scenariusz weryfikacji:** Wszystkie 6 grup ułożone pełnoszerokościowo (`space-y-6`) bez ściskania w `~810–880px`.

#### [PARITY-RAD-02] Brak oddzielnych `Working example`, przykładu `disabled` i bezpiecznych przycisków akcji (`Set as default`/`Edit`) poza `<label>`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/radio-groups.astro`, `src/components/base/RadioGroup.astro`
- **Scenariusz weryfikacji:** Nawigacja strzałkami, fokus klawiaturą, interaktywne akcje bez zagnieżdżania `<button>` wewnątrz `<label>`, opcjonalne `<div>` zamiast `<label>` z blokowymi `<div>`/`<p>`.

#### [PARITY-RAD-03] `.radio-card:hover` podświetla też karty `disabled`; brak układów `pricing` i `payment` w `RadioGroup.astro`
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/styles/components/forms.css`, `src/components/base/RadioGroup.astro`
- **Scenariusz weryfikacji:** Addytywny strażnik `:not(:has(input:disabled))` (nie psuje `:5173`) oraz poprawne wagi/kolory typografii (`font-medium text-neutral-700`, `text-neutral-500`).

#### [PARITY-RAD-04] Niedeterministyczne ID i brak `opacity-60` na opisie w disabled `Radio.astro`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Radio.astro`
- **Scenariusz weryfikacji:** Spójny styl disabled dla etykiety i opisu.

#### [PARITY-RAD-05] Polskie opisy i legendy
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/radio-groups.astro`
- **Scenariusz weryfikacji:** Angielskie etykiety i legendy.

---

## 13. `tags` (`PARITY-TAG`)
- **Referencja:** `base-components/tags.html` (84 linie), `src/styles/components/badges.css:211-267`, `src/main.js:733-743`
- **Cel:** `src/components/base/Tag.astro`, `src/styles/components/badges.css`, `src/pages/base-components/tags.astro`
- **Zależności zewnętrzne:** `inputs.astro`

#### [PARITY-TAG-01] Niepoprawny `<div>` wewnątrz `<label>` w selectable `<Tag>` (przez użycie `<Checkbox />`)
- **Priorytet:** Blocker | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tag.astro`
- **Scenariusz weryfikacji:** Bezpośredni `<input type="checkbox" class="checkbox-input checkbox-sm" />` w `<label class="tag-chip">`, `divInLabel === 0`, wyśrodkowany pionowo.

#### [PARITY-TAG-02] Przeskalowana ikona `×` (`20px` zamiast `12px`), wyciek `.btn-close-x:focus-visible` i polski `aria-label="Usuń tag"`
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tag.astro`
- **Scenariusz weryfikacji:** Własny `<button type="button" class="tag-close" aria-label="Remove ... tag">` z ikoną `size-3` (`12×12px`) zarówno na `/base-components/tags/`, jak i w `inputs.astro`.

#### [PARITY-TAG-03] Brak 2 pełnych macierzy (`Tags standard`, `Selectable tags`) × `sm`/`md`/`lg` × `Default`/`Country`/`Avatar`/`Dot` i brak propa `countryFlagSrc`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tag.astro`, `src/pages/base-components/tags.astro`
- **Scenariusz weryfikacji:** Wszystkie warianty w tym flaga kraju (`au.svg`), rozbite na czytelne pod-tabele bez overflow w `~810–880px`.

#### [PARITY-TAG-04] Brak oddzielnych `Working example` i przycisku `Restore tags` (obecnie `chip.remove()` bez możliwości powrotu)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/tags.astro`
- **Scenariusz weryfikacji:** Kliknięcie `×` nie przełącza checkboxa w selectable tagu; `Restore tags` przywraca usunięte tagi; live licznik.

#### [PARITY-TAG-05] Mikrodetale: `.avatar-2xs`, `.status-dot.status-dot-success`, brak focus-visible/disabled CSS dla selectable `label.tag-chip`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tag.astro`, `src/styles/components/badges.css`
- **Scenariusz weryfikacji:** Focus ring po `Tab` na selectable tagu, wygaszony wygląd disabled.

#### [PARITY-TAG-06] Polski opis strony i brak opcjonalnych propów `id`/`name`/`value`/`disabled` w `Tag.astro`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tag.astro`, `src/pages/base-components/tags.astro`
- **Scenariusz weryfikacji:** Angielski opis i poprawne atrybuty formularzowe.

---

## 14. `toggles` (`PARITY-TOG`)
- **Referencja:** `base-components/toggles.html` (112 linii), `src/styles/components/forms.css:135-144`
- **Cel:** `src/components/base/Toggle.astro`, `src/pages/base-components/toggles.astro`

#### [PARITY-TOG-01] Brak grupy `Toggle (base)` oraz stanów `Hover`/`Focused` × `sm`/`md` × `Off`/`On`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/toggles.astro`
- **Scenariusz weryfikacji:** Obie grupy (`Toggle (base)` i `Toggle with text`) ułożone pełnoszerokościowo ze wszystkimi 4 stanami × 2 rozmiarami × off/on.

#### [PARITY-TOG-02] Brak oddzielnych pasków `Working example` z żywym statusem ON/OFF i `Reset`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/toggles.astro`
- **Scenariusz weryfikacji:** Interaktywne przełączanie myszą i `Space`, żywy odczyt stanu, `Reset`, disabled nie reaguje.

#### [PARITY-TOG-03] Brak `ariaLabel` dla gołych switchy oraz niespójny styl disabled dla opisu
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Toggle.astro`
- **Scenariusz weryfikacji:** Gołe `Toggle (base)` mają angielski `aria-label`; opis w stanie `disabled` ma `text-neutral-400`.

#### [PARITY-TOG-04] Kliknięcie opisu `<p>` nie przełącza switcha (`gap-3` zamiast `gap-2` i brak `<label class="check-label-group">`), losowe ID
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Toggle.astro`
- **Scenariusz weryfikacji:** Kliknięcie `"Save my login details for next time."` przełącza switch.

#### [PARITY-TOG-05] Polski opis strony
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/toggles.astro`
- **Scenariusz weryfikacji:** Angielski opis strony.

---

## 15. `tooltips` (`PARITY-TIP`)
- **Referencja:** `base-components/tooltips.html` (134 linie), `src/styles/components/feedback.css:41-93`, `src/main.js:695-707`
- **Cel:** `src/components/base/Tooltip.astro`, `src/styles/components/feedback.css`, `src/pages/base-components/tooltips.astro`

#### [PARITY-TIP-01] Brak zamykania `Escape`, tooltip nie jest hoverable (WCAG 1.4.13), brak `aria-describedby` na custom `<slot>` triggerach
- **Priorytet:** Blocker | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tooltip.astro`, `src/styles/components/feedback.css`, `src/pages/base-components/tooltips.astro`
- **Scenariusz weryfikacji:** `Escape` chowa tooltip zachowując fokus na triggerze; najechanie myszą na dymek nie zamyka go; `aria-describedby` działa także dla slotted triggerów.

#### [PARITY-TIP-02] Brak wariantów strzałek `none`, `bottom-left`, `bottom-right` oraz pełnych macierzy `Simple` i `Rich` tooltips (7 pozycji × 2 kolumny)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tooltip.astro`, `src/pages/base-components/tooltips.astro`
- **Scenariusz weryfikacji:** Wszystkie 7 pozycji strzałek w obu sekcjach statycznych + button triggery (`Top`, `Bottom`, `Left`, `Right`) w `Working example`.

#### [PARITY-TIP-03] `Rich tooltip` nachodzi `20px` na sidebar przy `1225/1280px` i ucina się przy `x=-48px` na `375×812`; brak wydzielonych `Working example`
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/tooltips.astro`, `src/components/base/Tooltip.astro`
- **Scenariusz weryfikacji:** Wszystkie dymki w obu `Working example` pozostają w pełni widoczne wewnątrz obszaru `<main>` i viewportu przy `1225×900`, `1280×900` i `375×812`.

#### [PARITY-TIP-04] Odstęp między tytułem a opisem rich tooltip (`6px` przez `mt-0.5` zamiast `4px`) i losowe ID
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/base/Tooltip.astro`
- **Scenariusz weryfikacji:** Odstęp wynosi `4px`; deterministyczne ID.

#### [PARITY-TIP-05] Polski opis strony
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/base-components/tooltips.astro`
- **Scenariusz weryfikacji:** Angielski opis strony.

---

# Fala 4 — Shared Assets & Marketing Components (6 stron, 15 zakładek)

Audyt statyczny (`research`) + weryfikacja na żywo (`browser`: `Audit Pool W4` dla `banners` + `Audit Pool W4-B` dla pozostałych 5 stron; `http://localhost:5173` vs `http://localhost:4322` przy `1225×900`, `1280×900` i `375×812`). Brak stopek promocyjnych Figmy na wszystkich 6 stronach.

---

## 1. `banners` (`PARITY-BAN`)
- **Referencja:** `shared-assets/banners.html` (546 linii), `src/main.js:917-931,1042-1072,1591-1603`, `src/styles/components/feedback.css:193-278`
- **Cel:** `src/components/shared/Banner.astro`, `src/pages/shared-assets/banners.astro`
- **Live browser:** `375×812` potwierdziło poziome przepełnienie (`right: 388 > 375`) oraz nakładanie się tekstu z przyciskami `Dismiss` / `View changes`; klik X usuwa pierwszy baner bez przycisku `Restore` (brak feedbacku przy `Subscribe`); polski `aria-label="Zamknij baner"`.

#### [PARITY-BAN-01] Brak 12 z 16 statycznych wariantów banerów i podziału na 4 sekcje
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:16-21,27-545`
- **Pliki docelowe:** `src/pages/shared-assets/banners.astro`, `src/components/shared/Banner.astro`
- **Stan w HTML (oczekiwany):** 4 osobne sekcje (`#email-capture-banners`, `#announcement-banners`, `#cookie-banners`, `#slim-banners`), po 4 warianty (`Default Desktop`, `Default Mobile`, `Brand Desktop`, `Brand Mobile`) = **16 banerów statycznych**.
- **Stan w Astro (aktualny):** Tylko 4 banery desktopowe w 1 sekcji; brak wszystkich 8 mobilnych, 0 banerów `cookie`, brak `email-capture` Brand i `slim` Default.
- **Scenariusz weryfikacji:** Na `/shared-assets/banners/` obecne są wszystkie 4 grupy z wariantami Default/Brand oraz Desktop/Mobile.

#### [PARITY-BAN-02] Brak 4 sekcji `Working example` oraz destrukcyjne usuwanie banerów (`banner.remove()`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:140-175,286-317,420-449,522-543`, `src/main.js:917-931,1042-1072,1591-1603`
- **Pliki docelowe:** `src/pages/shared-assets/banners.astro`
- **Stan w HTML (oczekiwany):** 4 pasy `Working example` (Email subscribe z `Subscribed: <email>` + czyszczeniem inputu + `Restore banner`; Announcement `Read update` + dismiss/restore; Cookie `Decline`/`Allow` + dismiss/restore; Slim link `new dashboard` + dismiss/restore), wszystkie z `role="status"`/`aria-live="polite"`.
- **Stan w Astro (aktualny):** Brak `Working example`; klik X robi `banner.remove()` bez możliwości przywrócenia i bez komunikatów statusu.
- **Scenariusz weryfikacji:** Przetestuj wszystkie 4 `Working example` (submit emaila, `Read update`, `Decline`/`Allow`, link `new dashboard`, `X` oraz `Restore banner`).

#### [PARITY-BAN-03] Niesetykietowany email `<Input>`, brak `required` i przestarzały inline `onsubmit`
- **Priorytet:** Blocker | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:55,79,106,130,162-164`
- **Pliki docelowe:** `src/components/shared/Banner.astro:65-66`
- **Stan w HTML (oczekiwany):** `aria-label="Email address"`, `required` w formularzu Working Example, obsługa `submit` przez `addEventListener` w `<script>`.
- **Stan w Astro (aktualny):** Inline `onsubmit="event.preventDefault()"` (hint TS), brak `label`/`ariaLabel` i brak `required`.
- **Scenariusz weryfikacji:** Input email ma nazwę dostępną `"Email address"`, pusty submit uruchamia walidację, 0 hintów `onsubmit` w `astro check`.

#### [PARITY-BAN-04] Klasa `.banner-brand-input` trafia na zewnętrzny wrapper `.input-field` zamiast na `.input-control`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:105,129`, `src/styles/components/feedback.css:271-273`
- **Pliki docelowe:** `src/components/shared/Banner.astro:66` (oraz ewentualnie bezpieczny opcjonalny prop w `Input.astro` lub dedykowany selektor addytywny)
- **Stan w HTML (oczekiwany):** Obramowanie `.input-control` na banerze Brand ma `#ffffff`.
- **Stan w Astro (aktualny):** Pozostaje `#d4d4d4`, bo klasa trafia na `.input-field`.
- **Scenariusz weryfikacji:** Computed `border-color` na `.input-control` w banerze Brand email-capture wynosi `rgb(255, 255, 255)`.

#### [PARITY-BAN-05] Warianty `cookie` i `announcement` współdzielą ten sam markup, ikonę i przyciski
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:191-281,333-415`
- **Pliki docelowe:** `src/components/shared/Banner.astro:24-26,47-51,71-84`
- **Stan w HTML (oczekiwany):** `announcement` — ikona sparkles w pudełku `.banner-icon-modern`/`.banner-icon-brand`, inline tekst, 1 przycisk `Read update` + X; `cookie` — goła ikona `general/check-verified-02` bez pudełka, link `Cookie Policy`, przyciski `Decline` + `Allow` (na mobile `Allow` nad `Decline`).
- **Stan w Astro (aktualny):** Oba warianty mają pudełko na ikonę, zbędny przycisk `Dismiss` i brak slotu na link.
- **Scenariusz weryfikacji:** Porównaj sekcje Announcement i Cookie na `:5173` vs `:4322`.

#### [PARITY-BAN-06] Brand `<CloseButton>` bez `theme="dark"` (niewidoczny biały X na `:focus-visible`) i `size-9`
- **Priorytet:** Major | **Kategoria:** Hover-Focus | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:59,110,168,207,255,310,347,391,442,472,501,537`, `src/styles/components/buttons.css:382-425`
- **Pliki docelowe:** `src/components/shared/Banner.astro:86-93`
- **Stan w HTML (oczekiwany):** `theme="dark"` (`.btn-close-x-dark`) i `size-9` (`36×36px`).
- **Stan w Astro (aktualny):** Brak `theme="dark"` + `!text-white` → na `:focus-visible` tło robi się białe i ikona znika; rozmiar `32×32px`.
- **Scenariusz weryfikacji:** `Tab` na przycisk X w banerze Brand: biała ikona pozostaje widoczna na ciemnym półprzezroczystym tle z focus-ringiem; wymiar `36×36px`.

#### [PARITY-BAN-07] Niezgodne warianty przycisków (`primary`/`secondary`/`banner-brand-secondary`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:57,81,108,132,166,206,231,254,279,309,344-345,388-389,411-412,439-440`
- **Pliki docelowe:** `src/components/shared/Banner.astro:67,73-82`
- **Stan w HTML (oczekiwany):** `Subscribe`/`Read update`: `secondary` (Brand: `banner-brand-secondary`); `Cookie`: `Decline` = `secondary` (`banner-brand-secondary`), `Allow` = `primary`.
- **Stan w Astro (aktualny):** `Subscribe` używa `primary`, Brand secondary używa `tertiary`, Brand primary nie ma `banner-brand-secondary` / `primary` dla cookie.
- **Scenariusz weryfikacji:** Porównaj kolory wypełnienia i obramowań przycisków w każdej sekcji vs `:5173`.

#### [PARITY-BAN-08] Przepełnienie poziome na `375×812` (potwierdzone na żywo: `right: 388 > 375`) i ściskanie na `~810–880px`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:30,53,104,162`, `src/styles/components/feedback.css:211-223`
- **Pliki docelowe:** `src/components/shared/Banner.astro:45-46,65-66`, `src/pages/shared-assets/banners.astro`
- **Stan w HTML (oczekiwany):** `w-80` otacza razem input + `Subscribe`; mobile stosuje układ pionowy `p-4 flex flex-col gap-4` z pełnoszerokościowymi kontrolkami; na Astro brak overflow.
- **Stan w Astro (aktualny):** `w-80` na samym inpucie + przyciski + `px-8` przekracza `375px` (i nakłada tekst na przyciski); na Astro macierze Desktop/Mobile powinny układać się pionowo pod `2xl:`.
- **Scenariusz weryfikacji:** `scrollWidth <= clientWidth` i brak nakładania elementów na `1225×900`, `1280×900` i `375×812`.

#### [PARITY-BAN-09] Baner `slim`: brak lewego dystansera `w-9`, brak linku i zignorowane `primaryLabel`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:465-542`
- **Pliki docelowe:** `src/components/shared/Banner.astro:52-61`, `src/pages/shared-assets/banners.astro:43-49`
- **Stan w HTML (oczekiwany):** Desktop ma `<div class="w-9 shrink-0" aria-hidden="true"></div>` centrujący tekst oraz link `new dashboard`; mobile ma `.banner-slim-mobile` dla motywu light.
- **Stan w Astro (aktualny):** Brak dystansera i linku; `primaryLabel="Learn more"` jest ignorowane.
- **Scenariusz weryfikacji:** Wycentrowanie tekstu i działający link `new dashboard` na desktop oraz styl `.banner-slim-mobile` na mobile.

#### [PARITY-BAN-10] Drobne rozbieżności typografii, kolorów, ikon i copy
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:48-49,99-100,195-203,249-250,277,338-340,382-384,469-470,498-499`
- **Pliki docelowe:** `src/components/shared/Banner.astro:46-61`, `src/pages/shared-assets/banners.astro:19-49`
- **Stan w HTML (oczekiwany):** Light title `text-neutral-700`, Brand desktop desc `text-brand-200`, sparkles SVG w announcement, referencyjne teksty (`Series A`, `Stay up to date...`, itp.), `truncate` na email-capture desktop.
- **Stan w Astro (aktualny):** `text-neutral-900`, `text-brand-100`, `check-verified-02` w announcement, inne teksty.
- **Scenariusz weryfikacji:** Sprawdź kolory tekstu, ikony i copy względem `:5173`.

#### [PARITY-BAN-11] Polski `aria-label` na X, duplikaty nazw landmarków, składnia `!` z Tailwind v3, polski opis strony
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/banners.html:14,59,110,207,255`
- **Pliki docelowe:** `src/components/shared/Banner.astro:34-36,74,89-90`, `src/pages/shared-assets/banners.astro:15,19-34`
- **Stan w HTML (oczekiwany):** Angielski `Dismiss banner`, unikalne nazwy landmarków, brak legacy `!text-white`, angielski opis strony.
- **Stan w Astro (aktualny):** `"Zamknij baner"`, duplikat `<aside role="region" aria-label="We’ve just announced a new feature!">`, `!text-white hover:!bg-white/10`, polski `description`.
- **Scenariusz weryfikacji:** Unikalne landmarki, angielski `Dismiss banner` i opis strony.

---

## 2. `background-patterns` (`PARITY-BGP`)
- **Referencja:** `shared-assets/background-patterns.html` (243L), `shared-assets/background-overlay.html` (182L), `src/main.js:1074-1137`, `src/styles/components/overlays.css:106-138`
- **Cel:** `src/components/shared/BackgroundPattern.astro`, `src/components/shared/BackgroundOverlay.astro`, `src/pages/shared-assets/background-patterns.astro` (zakładki: `background-patterns`, `background-overlay`)
- **Live browser:** 0 błędów konsoli/404, 0 duplikatów ID, 0 overflow; potwierdzony brak `Working example` na obu zakładkach oraz `light-desktop.png` zamiast `blurs_background.png` na zakładce 2.

#### [PARITY-BGP-01] Brak interaktywnego `Working example` na zakładce `background-patterns`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-patterns.html:209-241`, `src/main.js:1074-1090`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro`
- **Stan w HTML (oczekiwany):** Sekcja `#working-example` z 5 przyciskami presetów (`Full-width: Grid (sm)`, `Grid check (md)`, `Grid dot (sm)`, `Decorative: Circles (lg)`, `Squares (lg)`) przełączającymi `src` tła, `object-cover`/`object-contain` i stan aktywny przycisku (`aria-pressed`) nad kartą hero `"Beautiful analytics to grow smarter"`.
- **Stan w Astro (aktualny):** Brak sekcji i interaktywności.
- **Scenariusz weryfikacji:** Kliknij/aktywuj klawiaturą każdy z 5 presetów i sprawdź zmianę `src`, `object-fit` oraz `aria-pressed`.

#### [PARITY-BGP-02] Brak interaktywnego `Working example` z modalem i nakładkami na zakładce `background-overlay`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-overlay.html:113-180`, `src/main.js:1092-1137`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro`, `src/components/shared/BackgroundOverlay.astro`
- **Stan w HTML (oczekiwany):** 5 przycisków wariantów (`Default (blur)`, `Subtle (50%)`, `Heavy (80%)`, `Solid`, `Light (blur)`), mock UI `Project settings` z `Open modal` i 3 kartami KPI, modal `"Publish changes"` (`role="dialog"`, `aria-modal="true"`, X, `Cancel`, `Confirm`, klik w tło, `Escape` + powrót fokusu), status `role="status"`.
- **Stan w Astro (aktualny):** Brak sekcji i interaktywności.
- **Scenariusz weryfikacji:** Otwórz modal, przełącz wszystkie 5 nakładek, sprawdź blur/dim oraz zamykanie (`Confirm`, `Cancel`, `X`, klik w backdrop, `Escape`).

#### [PARITY-BGP-03] Odwrócona kolejność sekcji, brak tabelarycznych macierzy z nagłówkami i odwrócone sortowanie rozmiarów na zakładce 1
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-patterns.html:25-207`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro:24-54`
- **Stan w HTML (oczekiwany):** Najpierw **Full-width patterns** (4 typy × `sm`/`md` × `Desktop`/`Mobile`), potem **Decorative patterns** (4 typy × `sm`→`md`→`lg`) z podtytułami, nagłówkami kolumn i etykietami wierszy.
- **Stan w Astro (aktualny):** Odwrotna kolejność (`Decorative` pierwsze), surowy `.sort()` daje `lg → md → sm` i mieszane pary; brak nagłówków i etykiet wierszy.
- **Scenariusz weryfikacji:** Kolejność Full-width → Decorative, `sm → md → lg`, czytelne nagłówki/etykiety i 0 overflow na `1225/1280/375`.

#### [PARITY-BGP-04] Zakładka 2 używa `light-desktop.png` zamiast `blurs_background.png`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-overlay.html:33,49,65,81,97`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro:62`
- **Stan w HTML (oczekiwany):** `/assets/effect-styles/blurs/blurs_background.png` dla wyraźnego podglądu blur/tint (szczególnie `light`).
- **Stan w Astro (aktualny):** `/assets/misc-assets/light-desktop.png`.
- **Scenariusz weryfikacji:** Wszystkie 5 kart na zakładce `background-overlay` renderują `blurs_background.png` (`naturalWidth > 0`).

#### [PARITY-BGP-05] Karty nakładek na zakładce 2 bez podglądu modala, wysokości `h-72`, opisów i tokenów CSS
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-overlay.html:26-110`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro:58-69`
- **Stan w HTML (oczekiwany):** Podtytuł `"5 variants · Dim & Backdrop blur"`, 5 kart `h-72` z białą kartą modala wewnątrz oraz stopką z nazwą i monospace specyfikacją (`neutral-950/70 · blur(8px)`, itp.).
- **Stan w Astro (aktualny):** Karty `h-44` z samym małym badge'em i bez opisów.
- **Scenariusz weryfikacji:** 5 kart z białymi kartami modali, podpisami i specyfikacjami CSS bez ucinania na `1225/1280/375`.

#### [PARITY-BGP-06] Polski opis strony i błędna liczba SVG (`"20"` zamiast `28`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-patterns.html:14`, `shared-assets/background-overlay.html:14`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro:20`
- **Stan w HTML (oczekiwany):** Angielski opis z poprawną liczbą **28** SVG (16 full-width + 12 decorative) i 5 nakładek (bez literówki `"disable disable"` z HTML).
- **Stan w Astro (aktualny):** Polski opis z błędną liczbą `"20"`.
- **Scenariusz weryfikacji:** Poprawny angielski opis w nagłówku strony.

#### [PARITY-BGP-07] Kontenery podglądu na zakładce 1 mają spłaszczone `h-32` i szare tło `bg-neutral-50`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-patterns.html:43-48,154-162`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro:30-32,46-48`
- **Stan w HTML (oczekiwany):** `bg-white border-neutral-200 rounded-xl`, desktop `aspect-[4/3]`, mobile i decorative `aspect-square`, `object-contain` dla `squares-lg.svg`.
- **Stan w Astro (aktualny):** `h-32` na `bg-neutral-50`.
- **Scenariusz weryfikacji:** Wyraźne wzory na białych kartach bez spłaszczenia i ucinania `squares-lg.svg`.

#### [PARITY-BGP-08] `BackgroundOverlay.astro` nie przekazuje `...rest` (ARIA/`id`/`hidden`/`data-*`)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-overlay.html:162`
- **Pliki docelowe:** `src/components/shared/BackgroundOverlay.astro`, `src/pages/shared-assets/background-patterns.astro:63`
- **Stan w HTML (oczekiwany):** Atrybuty `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `hidden`, `data-*` przekazywane bezpośrednio na `.bg-overlay`.
- **Stan w Astro (aktualny):** Brak `...rest` i redundantne klasy `absolute inset-0 flex items-center justify-center`.
- **Scenariusz weryfikacji:** Dialog w Working Example ma poprawne atrybuty ARIA na `.bg-overlay`.

#### [PARITY-BGP-09] `BackgroundPattern.astro` nie przyjmuje opcjonalnego `alt` i `...rest`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-patterns.html:44-203,226`
- **Pliki docelowe:** `src/components/shared/BackgroundPattern.astro`
- **Stan w HTML (oczekiwany):** Domyślnie dekoracyjny (`alt="" aria-hidden="true"`), ale katalogowe podglądy mogą przekazać opisowy `alt`, a demo `data-*`.
- **Stan w Astro (aktualny):** Zahardkodowane `alt="" aria-hidden="true"` bez `...rest`.
- **Scenariusz weryfikacji:** Dekoracyjne tło w demo ma `aria-hidden="true"`, a podglądy w katalogu opisowe `alt`.

#### [PARITY-BGP-10] `404-pages.astro` nie ogranicza rozmiaru `BackgroundPattern` (`768×768`) na narrow viewport
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro:21` *(również pokrywane w `PARITY-404-08`)*
- **Stan w Astro (aktualny):** Brak `w-full h-full object-contain` powoduje przycinanie `768×768` SVG na `375px`.
- **Scenariusz weryfikacji:** Na `/shared-assets/404-pages/` wzór tła skaluje się czysto przy `375×812`.

#### [PARITY-BGP-11] Brak nawigacji kotwicowej do sekcji (`#full-width-patterns`, `#decorative-patterns`, `#working-example`, `#overlay-variants`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/background-patterns.html:16-20`, `shared-assets/background-overlay.html:16-19`
- **Pliki docelowe:** `src/pages/shared-assets/background-patterns.astro`
- **Stan w HTML (oczekiwany):** Angielskie pille nawigacji kotwicowej na górze zakładek.
- **Stan w Astro (aktualny):** Brak.
- **Scenariusz weryfikacji:** Kliknięcie pilla przewija do właściwej sekcji `#id`.

---

## 3. `login-signup-pages` (`PARITY-LGN`)
- **Referencja:** `shared-assets/login-signup-pages.html` (382L), `.signup.html` (346L), `.forgot-password.html` (215L), `.email-verification.html` (134L), `src/main.js:1139-1159,1319-1338,1436-1443,1494-1498,1577-1589`
- **Cel:** `src/pages/shared-assets/login-signup-pages.astro` (+ ewentualnie `Input.astro` opcjonalne `autocomplete`/`minlength`/`...rest` bez łamania API)
- **Live browser:** 0 błędów konsoli/404, 0 overflow, 0 duplikatów ID; potwierdzony brak wielowariantowych sekcji, `Working example` oraz polska etykieta `"Wpisz kod z wiadomości e-mail"`.

#### [PARITY-LGN-01] Zakładka `login`: brak 3 sekcji (7 wariantów: Simple, Social & passwordless, Split screen) i kotwic
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.html:16-21,26-338`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:22-40`
- **Stan w HTML (oczekiwany):** 7 wariantów w 3 sekcjach (`Minimal`, `Segmented tabs`, `Mobile`, `Email+3 socials`, `Google+OR+Email+SAML SSO`, `Quote w/ Pippa Wilkinson Image-1.jpg`, `Photo Testimonial w/ Amélie Laurent Image-3.jpg`).
- **Stan w Astro (aktualny):** Tylko 1 goły formularz `max-w-sm`.
- **Scenariusz weryfikacji:** Wszystkie 7 wariantów i oba zdjęcia (`Image-1.jpg`, `Image-3.jpg`) renderują się bez ucinania i overflow.

#### [PARITY-LGN-02] Zakładka `signup`: brak 5 wariantów (Simple 3 + Split screen 2 z 4-krokowym Onboarding Stepperem)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.signup.html:25-298`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:42-57`
- **Stan w HTML (oczekiwany):** 3 warianty Simple (z listą 2 reguł hasła `check-circle`, socials, mobile) + 2 Split screen (`Image-6.jpg` Caitlyn King, 4-krokowy stepper `"Choose a password"`).
- **Stan w Astro (aktualny):** Tylko 1 goły formularz.
- **Scenariusz weryfikacji:** Wszystkie 5 wariantów, `Image-6.jpg` i stepper widoczne na zakładce `Sign up`.

#### [PARITY-LGN-03] Zakładka `forgot-password`: brak 4-krokowego flow resetu hasła
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 2)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.forgot-password.html:24-141`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:59-70`
- **Stan w HTML (oczekiwany):** Siatka 2×2 kroków: `Forgot password?`, `Check your email`, `Set new password`, `Password reset` z `.banner-icon-modern` i `← Back to log in`.
- **Stan w Astro (aktualny):** Tylko krok 1 bez ikony i linku powrotu.
- **Scenariusz weryfikacji:** Wszystkie 4 karty widoczne na zakładce `Forgot password`.

#### [PARITY-LGN-04] Zakładka `email-verification`: brak 3 wariantów weryfikacji (`Link sent`, `4-digit OTP 3066`, `Email verified`)
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.email-verification.html:24-95`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:72-83`
- **Stan w HTML (oczekiwany):** 3 karty z `.banner-icon-modern` i `← Back to log in`.
- **Stan w Astro (aktualny):** Tylko pojedynczy goły OTP.
- **Scenariusz weryfikacji:** Wszystkie 3 karty widoczne bez zawijania 4 cyfr OTP.

#### [PARITY-LGN-05] Zakładka `login`: brak interaktywnego `Working example` (`Show`/`Hide` hasła + `Signed in: <email>`)
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.html:340-380`, `src/main.js:1139-1148,1577-1589`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:29-38`
- **Scenariusz weryfikacji:** `Show`/`Hide` przełącza `type="password"/"text"`, submit pokazuje `Signed in: <email>`.

#### [PARITY-LGN-06] Zakładka `signup`: brak `Working example` z żywymi regułami hasła, `Show`/`Hide` i `Account created: <email>`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.signup.html:300-344`, `src/main.js:1139-1148,1319-1338,1577-1589`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:49-55`
- **Scenariusz weryfikacji:** Wpisanie `abc` → `abcdefg!` podświetla dynamicznie obie reguły (długość ≥8 i znak specjalny), toggle działa, submit pokazuje `Account created: <email>`.

#### [PARITY-LGN-07] Zakładka `forgot-password`: brak interaktywnego 4-krokowego `Working example`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.forgot-password.html:143-213`, `src/main.js:1150-1159`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:65-68`
- **Scenariusz weryfikacji:** Przejście Krok 1 → 2 → `Back` → 2 → 3 → 4 → `Restart demo`.

#### [PARITY-LGN-08] Zakładka `email-verification`: brak 2-krokowego `Working example` z `Verify email` → `Email verified` i `Restart demo`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.email-verification.html:97-132`, `src/main.js:1150-1159,1436-1443,1494-1498`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:78-81`
- **Scenariusz weryfikacji:** Wpisanie 4 cyfr OTP + klik `Verify email` pokazuje `Email verified` i przycisk `Restart demo`; link `Click to resend` daje feedback statusu.

#### [PARITY-LGN-09] Polska etykieta `"Wpisz kod z wiadomości e-mail"` na `<OtpInput>` i polski opis strony
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.email-verification.html:109-117`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:19,79`
- **Scenariusz weryfikacji:** Angielska etykieta `"Verification code"` / `"Secure code"` i angielski opis strony.

#### [PARITY-LGN-10] `SocialButton` na zakładce `signup` pokazuje `"Sign in with Google"` zamiast `"Sign up with Google"`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/login-signup-pages.signup.html:74,108,153,200`
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:54`
- **Scenariusz weryfikacji:** Na zakładce `Sign up` przyciski społecznościowe mają tekst `"Sign up with ..."`.

#### [PARITY-LGN-11] Brak linków nawigacyjnych (`Forgot password`, `Sign up`, `Log in`, `Back to log in`, `Click to resend`) i `.banner-icon-modern`
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** Wszystkie 4 HTML ref
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro`
- **Scenariusz weryfikacji:** Klik `Forgot password` / `Sign up` / `Log in` / `Back to log in` przełącza zakładkę lub fokus; `Click to resend` pokazuje potwierdzenie.

#### [PARITY-LGN-12] Rozbieżność rozmiaru przycisków (`btn-lg` vs `btn-md`), nagłówków i logomarka
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** Wszystkie 4 HTML ref
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro`
- **Scenariusz weryfikacji:** `btn-md`, `text-display-sm`/`text-md` (desktop) / `text-display-xs`/`text-sm` (mobile/working) i czysty logomark bez surowego `alt="company 01"`.

#### [PARITY-LGN-13] Ryzyko przepełnienia siatek i zawijania 4. pola `<OtpInput size="md">` na `375×812`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 2)
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro` (użyj `size="sm"` lub responsywnej szerokości dla OTP na mobile; stackuj siatki pod `2xl:`)
- **Scenariusz weryfikacji:** Wszystkie 4 pola OTP zostają w jednym rzędzie na `375×812`; 0 overflow na wszystkich 4 zakładkach przy `1225/1280/375`.

#### [PARITY-LGN-14] 3 przestarzałe handlery `onsubmit="event.preventDefault()"` i brak `name`/`autocomplete`/`minlength`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro:29,49,65`, opcjonalnie `src/components/base/Input.astro`
- **Scenariusz weryfikacji:** 0 hintów `onsubmit` w `astro check`; poprawne atrybuty `name`, `autocomplete`, `minlength`.

#### [PARITY-LGN-15] Używać `<SocialButton>` (z ikonami) zamiast niepełnych tekstowych buttonów z referencji HTML
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/login-signup-pages.astro`
- **Scenariusz weryfikacji:** Każdy przycisk Google/Facebook/Apple ma ikonę SVG dostawcy.

---

## 4. `404-pages` (`PARITY-404`)
- **Referencja:** `shared-assets/404-pages.html` (333L), `src/main.js:1577-1589`
- **Cel:** `src/pages/shared-assets/404-pages.astro`
- **Live browser:** 0 błędów konsoli/404, 0 overflow, 0 duplikatów ID; potwierdzono, że Astro pokazuje tylko 1 z 5 sekcji referencji (brak sekcji 1–4 i `Working example`).

#### [PARITY-404-01] Brak sekcji 1 (`#404-simple`: Simple, Badge+Links, Mobile 404)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:28-102`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** 3 karty (Simple, z dot badge + 3 linkami, Mobile stacked) czytelne na `1225/1280/375`.

#### [PARITY-404-02] Brak sekcji 2 (`#404-cards`: `grid-lg` + Search icon oraz Centered + 3-col link cards)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:105-177`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Obie karty z `.banner-icon-modern`, `grid-lg.svg` i 3 kartami linków z `hover:border-brand-300`.

#### [PARITY-404-03] Brak sekcji 3 (`#404-search`: Watermark `404` + search oraz Grid + link list)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:180-247`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Watermark `404` znajduje się *za* treścią (`absolute`), wyszukiwarka i lista linków z hover są równe.

#### [PARITY-404-04] Brak sekcji 4 (`#404-split`: 2 warianty split-screen z `circles-lg.svg` i `blurs_background.png`)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:250-305`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Oba splity renderują `blurs_background.png` i `circles-lg.svg` bez 404 i poprawnie stackują na `375px`.

#### [PARITY-404-05] Brak interaktywnej sekcji `Working example` (`#404-working`) z wyszukiwarką i `role="status"`
- **Priorytet:** Blocker | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:308-331`, `src/main.js:1577-1589`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Pusty submit uruchamia walidację `required`; wpisanie `"buttons"` + `Search` pokazuje `"Searching for: buttons"`, działa przycisk `Clear`/`Reset` i fokus-ringi.

#### [PARITY-404-06] Wyszukiwarka `<Input>` bez `ariaLabel` / `label`
- **Priorytet:** Blocker | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:194,268,290,324`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Wszystkie pola search mają `ariaLabel="Search our site"`.

#### [PARITY-404-07] Brak nawigacji kotwicowej do sekcji (`#404-simple`..`#404-working`)
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:16-22`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Angielski `aria-label="Page sections"` i działające kotwice.

#### [PARITY-404-08] Błędny wzór (`grid-dot-lg` zamiast `grid-lg`) i brak klas skalowania (`w-full h-full object-contain`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:110,207,314`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro:21`
- **Scenariusz weryfikacji:** `grid-lg.svg` skaluje się wewnątrz kart przy `1225/1280/375` bez ucinania.

#### [PARITY-404-09] Styl badge `404 error` (`badge-brand` zamiast neutralnego pilla z brand dot lub czystego eyebrow)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:35,54-57,210-213`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro:23`
- **Scenariusz weryfikacji:** Zgodne z `:5173` białe badge z kropką brand oraz zwykłe eyebrow.

#### [PARITY-404-10] Rozbieżność skali typografii (`heading-md`/`body-md` zamiast `heading-lg`/`body-lg` na desktop hero)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:36-37,59-60,116-117,133-134,188-189,214-215`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro:24-25`
- **Scenariusz weryfikacji:** Skala nagłówków/tekstów dopasowana per wariant (desktop hero / split / mobile).

#### [PARITY-404-11] Przyciski `"Go back"` i `"Take me home"` oba są `<a href="/">`
- **Priorytet:** Major | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/404-pages.html:40-44,62-66,94-98,120-124,136-140,199-200,217-218`
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro:29-34`
- **Scenariusz weryfikacji:** W demach `"Go back"` i `"Take me home"` są przyciskami akcji z komunikatem statusu (bez niezamierzonej nawigacji z podglądu), a w wariantach nawigacyjnych poprawnie rozróżnione.

#### [PARITY-404-12] Bezpieczny układ responsywny (watermark `404` w `absolute`, bez sztywnych siatek `grid-cols-3`/`1fr_1fr_400px`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** `scrollWidth <= clientWidth` przy `1225×900`, `1280×900` i `375×812`.

#### [PARITY-404-13] Polski opis strony i nieużywany prop `group="Shared Assets"`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro:16-17`
- **Scenariusz weryfikacji:** Angielski opis strony zgodny z `shared-assets/404-pages.html:14`.

#### [PARITY-404-14] Martwe linki `#docs`/`#blog`/`#support` w referencji — użyć prawdziwych tras lub akcji statusu
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/404-pages.astro`
- **Scenariusz weryfikacji:** Klik linków `Documentation`, `Our blog`, `Chat to support` prowadzi do prawdziwej trasy lub daje feedback statusu (bez martwych `#`).

---

## 5. `misc-assets` (`PARITY-MSC`)
- **Referencja:** `shared-assets/misc-assets.html`, `.screen-mockup.html`, `.device-mockups.html`, `.section-divider.html`, `src/main.js:1161-1176,1308-1317`, `src/styles/components/media-assets.css`
- **Cel:** `src/components/shared/{CreditCard,ScreenMockup,DeviceMockup,SectionDivider}.astro`, `src/pages/shared-assets/misc-assets.astro` (4 zakładki: `credit-cards`, `screen-mockup`, `device-mockups`, `section-divider`)
- **Live browser:** Pełne 4 zakładki, 0 błędów konsoli/404, 0 duplikatów ID, wszystkie obrazy załadowane.

#### [PARITY-MSC-01] Karty kredytowe (`width: 19.75rem`) ucinają się poziomo na `375×812`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/styles/components/media-assets.css:108-119`
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro`, `src/styles/components/media-assets.css` (ściśle addytywnie / Astro-safe `max-width: 100%`)
- **Scenariusz weryfikacji:** Na `375×812` prawa krawędź kart kredytowych w `Credit card styles` i `Working example` nie jest przycinana.

#### [PARITY-MSC-02] Inputy w `Working example` (zakładka `credit-cards`) mocno ściśnięte przy `1024px–1280px`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro:65-85`
- **Scenariusz weryfikacji:** Przy `1024px`, `1225px` i `1280px` wartości `OLIVIA RHYE`, `1234 1234 1234 1234`, `06/28` mieszczą się czytelnie bez ucinania (np. układ pionowy pod `2xl:`).

#### [PARITY-MSC-03] `Desktop + Mobile composite` (zakładka `screen-mockup`) ściska desktop mockup przy `375px–1280px`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro:138-147`
- **Scenariusz weryfikacji:** Przy `375px`, `1225px` i `1280px` desktop mockup pozostaje czytelny i dominujący obok mobile mockupu (np. `xl:grid-cols-2` / `2xl:grid-cols-2` i responsywna szerokość mobile).

#### [PARITY-MSC-04] `DeviceMockup.astro` nie przekazuje `alt`, generując polski `"Podgląd interfejsu aplikacji"`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/misc-assets.device-mockups.html:37,53,73,83`
- **Pliki docelowe:** `src/components/shared/DeviceMockup.astro`, `src/components/shared/ScreenMockup.astro:14`
- **Scenariusz weryfikacji:** 4 mockupy mają unikalne angielskie `alt` (`"MacBook Pro light mode dashboard"`, itd.).

#### [PARITY-MSC-05] Mockup iPhone (`w-72`) wystaje poza kontener karty na `375×812`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/shared/DeviceMockup.astro:32`, `src/pages/shared-assets/misc-assets.astro:172`
- **Scenariusz weryfikacji:** Na `375×812` oba ramki iPhone mieszczą się symetrycznie w granicach karty (`w-full max-w-72`).

#### [PARITY-MSC-06] Fallback pustych inputów w `Working example` (`"—"` zamiast domyślnych wartości) + brak przycisku `Reset`
- **Priorytet:** Minor | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `src/main.js:1308-1317`
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro:58-63,229-235`
- **Scenariusz weryfikacji:** Wyczyszczenie inputów przywraca `OLIVIA RHYE` / `06/28` / `1234 1234 1234 1234`; przycisk `Reset` resetuje motywy i pola.

#### [PARITY-MSC-07] Przyciski motywów kart kredytowych bez `aria-pressed`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro:58-63,215-227`
- **Scenariusz weryfikacji:** Aktywny przycisk ma `aria-pressed="true"`, pozostałe `"false"`.

#### [PARITY-MSC-08] Mastercard `<svg>` z `aria-label` bez `role="img"`, polskie `"8 stylów"` i polski opis strony
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/shared/CreditCard.astro:68`, `src/pages/shared-assets/misc-assets.astro:29,38,102`, `src/components/shared/ScreenMockup.astro:14`
- **Scenariusz weryfikacji:** `role="img"` na Mastercard SVG i spójne angielskie etykiety (`"8 styles"`, angielski `alt` i opis).

#### [PARITY-MSC-09] Niski kontrast tekstu na `.credit-card-sunset` i `.credit-card-ocean`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/styles/components/media-assets.css:157-165` (addytywny subtelny text-shadow/overlay zapewniający czytelność bez psucia wyglądu `:5173`)
- **Scenariusz weryfikacji:** Tekst na kartach `Sunset` i `Ocean` wyraźnie czytelny.

#### [PARITY-MSC-10] Zakładka `section-divider` bez nagłówka `<h2>`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `shared-assets/misc-assets.section-divider.html:21`
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro:187-205`
- **Scenariusz weryfikacji:** Poprawna hierarchia `<h1>` → `<h2>` na zakładce 4.

#### [PARITY-MSC-11] Drobne detale DOM/ponownego użycia `<CreditCard />` i legacy `!border-*`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/shared-assets/misc-assets.astro`, `src/components/shared/CreditCard.astro`, `src/components/shared/DeviceMockup.astro`
- **Scenariusz weryfikacji:** Working Example reużywa `<CreditCard />`, zrównoważona siatka `grid-cols-1 md:grid-cols-2`, brak legacy `!` prefixu.

---

## 6. `blog-sections` (`PARITY-BLG`)
- **Referencja:** `marketing-components/blog-sections/blog-page-headers.html`, `blog-cards.html`, `blog-sections.html`
- **Cel:** `src/components/marketing/{BlogPageHeader,BlogCard,BlogSection}.astro`, `src/pages/marketing-components/blog-sections.astro` (3 zakładki: `blog-page-headers`, `blog-cards`, `blog-sections`)
- **Live browser:** 0 błędów konsoli/404, 0 duplikatów ID, wszystkie obrazy załadowane; potwierdzone wystawanie pilla `"Software Engineering · 8 min read →"` poza miniaturkę karty 3 w `Blog sections` oraz brak sekcji `Mobile blog page header previews`.

#### [PARITY-BLG-01] 17 istniejących błędów TS (`readonly` tuple `tagColors` vs `TagBadgeColor[]`)
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro:22`, `src/components/marketing/BlogSection.astro:6-15`, `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** `npx astro check` zwraca **0 błędów** w całym repozytorium!

#### [PARITY-BLG-02] Brak sekcji `Mobile blog page header previews` (`#headers-mobile`) na zakładce 1
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `marketing-components/blog-sections/blog-page-headers.html:304-338`
- **Pliki docelowe:** `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** 2 mobilne podglądy `375px` widoczne na dole zakładki `Blog page headers`.

#### [PARITY-BLG-03] Brak wariantu C (`Centered 3-col author-tags`) na zakładce 3
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `marketing-components/blog-sections/blog-sections.html:159-220`
- **Pliki docelowe:** `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Wyśrodkowany nagłówek `Untitled blog` z 3 kartami `cover-6/7/8.svg` i tagami `author-tags`.

#### [PARITY-BLG-04] Brak wariantu E (`2×2 glassmorphic overlay grid`) na zakładce 3
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `marketing-components/blog-sections/blog-sections.html:288-326`
- **Pliki docelowe:** `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Sekcja `"From the blog"` z kartami overlay `cover-1.svg` i `cover-5.svg`.

#### [PARITY-BLG-05] Brak sekcji `Mobile blog section previews` (`#sections-mobile`) na zakładce 3
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `marketing-components/blog-sections/blog-sections.html:377-456`
- **Pliki docelowe:** `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** 4 mobilne karty `375px` na dole zakładki `Blog sections`.

#### [PARITY-BLG-06] Niepodłączone kontrolki interaktywne (filtry zakładek/sidebara, search, sort, newsletter, karuzela)
- **Priorytet:** Major | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogPageHeader.astro`, `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Zakładki/linki kategorii filtrują posty, search filtruje, sort `<Select>` sortuje, newsletter waliduje email i pokazuje status, strzałki karuzeli przesuwają karty.

#### [PARITY-BLG-07] Zły wariant `<Pagination>` na zakładce 1 (`minimal` zamiast `page`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `marketing-components/blog-sections/blog-page-headers.html:120-139`
- **Pliki docelowe:** `src/pages/marketing-components/blog-sections.astro:130`
- **Scenariusz weryfikacji:** Paginacja z numerami stron (`1 2 3 ... 8 9 10`) i `Previous`/`Next` ze strzałkami.

#### [PARITY-BLG-08] Ściskanie siatek i wystawanie `BadgeGroup` przy `1024px–1280px` (potwierdzone na żywo)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro`, `src/components/marketing/BlogSection.astro`, `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Wszystkie karty i badge'e mieszczą się bez wystawania poza ramki i bez ściskania kolumn przy `1024×768`, `1225×900`, `1280×900` i `375×812`.

#### [PARITY-BLG-09] Zły motyw `BadgeGroup` (`modern` zamiast `brand`) oraz domyślny wariant w `BlogSection.astro`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `blog-cards.html:41-44,147-150,208-211`, `blog-sections.html:48,69,90`
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro:93`, `src/components/marketing/BlogSection.astro:50`
- **Scenariusz weryfikacji:** `badge-group-brand` (bez kropki i bez strzałki); `BlogSection` `"Latest blog posts"` używa prostego `category`.

#### [PARITY-BLG-10] Pozioma karta 2 na zakładce 2 bez glassmorphic overlay na obrazku
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `blog-cards.html:167-191`
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro`, `src/pages/marketing-components/blog-sections.astro:266-271`
- **Scenariusz weryfikacji:** Pozioma karta 2 wyświetla jednocześnie glassmorphic overlay i `author-tags` z 2 tagami (`Design`, `Research`).

#### [PARITY-BLG-11] Oba `<Select>` w `BlogPageHeader.astro` mają generyczny `aria-label="Select option..."`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `blog-page-headers.html:76-77,200`
- **Pliki docelowe:** `src/components/marketing/BlogPageHeader.astro:97,120`
- **Scenariusz weryfikacji:** Oba dropdowny sortowania mają `ariaLabel="Sort posts"`.

#### [PARITY-BLG-12] Wszystkie 6 `<Input>` (email/search) bez `label` / `ariaLabel`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `blog-page-headers.html:158`, `blog-cards.html:322,342`
- **Pliki docelowe:** `src/components/marketing/BlogPageHeader.astro:54,65`, `src/pages/marketing-components/blog-sections.astro:185,211,309,328`
- **Scenariusz weryfikacji:** Każdy input email/search ma czytelny `ariaLabel` (`"Email address"` / `"Search posts"`).

#### [PARITY-BLG-13] 4 przestarzałe handlery `onsubmit="event.preventDefault()"`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogPageHeader.astro:52`, `src/pages/marketing-components/blog-sections.astro:176,297,316`
- **Scenariusz weryfikacji:** 0 hintów `onsubmit` w `astro check`.

#### [PARITY-BLG-14] Błędy hierarchii nagłówków i ukryty pusty `<h2>`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogPageHeader.astro`, `src/components/marketing/BlogCard.astro`, `src/components/marketing/BlogSection.astro`, `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Brak ukrytego pustego `<h2>` i monotoniczna struktura `h1 → h2 → h3 → h4` na wszystkich 3 zakładkach.

#### [PARITY-BLG-15] Brak nawigacji klawiaturą (`ArrowLeft`/`ArrowRight`/`Home`/`End`) w tabliście `BlogPageHeader` i nadpisanie hovera aktywnej zakładki
- **Priorytet:** Minor | **Kategoria:** Hover-Focus | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogPageHeader.astro:73-161`
- **Scenariusz weryfikacji:** Roving tabindex + strzałki na tabliście; aktywna zakładka utrzymuje kolor `brand-700` na hover.

#### [PARITY-BLG-16] Link `"Read post"` ma `btn-md` (wcięcie `14px`) zamiast `btn-link-md`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro:137`
- **Scenariusz weryfikacji:** Lewa krawędź `"Read post"` jest zrównana z tytułem i opisem karty.

#### [PARITY-BLG-17] Drobne rozbieżności wysokości okładek, `line-clamp`, kart newslettera i paddingu zakładek
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro`, `src/components/marketing/BlogPageHeader.astro`, `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Porównanie wysokości okładek, `line-clamp-3`, tła `bg-neutral-50` kart newslettera i okładek `cover-3.svg`/`cover-9.svg`.

#### [PARITY-BLG-18] Semantyka linków, `<time datetime>`, klikalne okładki, `View all posts`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/marketing/BlogCard.astro`, `src/components/marketing/BlogSection.astro`, `src/pages/marketing-components/blog-sections.astro`
- **Scenariusz weryfikacji:** Unikalne kotwice/linki, `<time datetime>`, klikalne okładki oraz polski `description` zmieniony na angielski.

#### [PARITY-BLG-19] Brakujące nazwy ikon wyłącznie w legacy HTML (`:5173`) — nie dotyczy Astro
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [~] Poza zakresem Astro (błąd wyłącznie referencyjnego HTML `:5173`)
- **Pliki referencyjne:** `blog-page-headers.html`, `blog-cards.html`, `blog-sections.html` (`arrows/arrow-left`, `arrows/arrow-up-right`, `arrows/chevron-down`, `communication/send-01`)
- **Uwaga:** Nie podmieniać poprawnych nazw ikon Astro na brakujące nazwy z HTML.


---

# Fala 5 — Foundations (7 stron, 26 zakładek)

## 1. `colors` (`PARITY-CLR`)
- **Referencja:** `foundations/colors.html`, `foundations/colors.gradients.html`, `foundations/colors.notes.html`, `src/styles/theme.css`
- **Cel:** `src/data/colors.json`, `src/pages/foundations/colors.astro` (zakładki: `colors`, `gradients`, `notes`)
- **Live browser:** `1280×900` kafelki ściśnięte do `38.63px` (hex ucięty do `#FFF`/`#F9F`), `1024×768` do `44.45px`; 12/12 obrazów w `notes` HTTP 200; 0 błędów konsoli/404.

#### [PARITY-CLR-01] Brak wszystkich 27 odcieni `500` w `src/data/colors.json`
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/colors.html:121,247,583,809,2239,2465`
- **Pliki docelowe:** `src/data/colors.json`, `src/pages/foundations/colors.astro:58,118`
- **Stan w HTML (oczekiwany):** 27 palet (Brand + 26 palet Tailwind CSS v4.2) po 11 odcieni (`50`–`950` wraz z `500`, zgodne z `src/styles/theme.css`).
- **Stan w Astro (aktualny):** Każda z 27 palet ma tylko 10 odcieni (brak `500` — 268 zamiast 295 hexów), zostawiając pustą 11. kolumnę.
- **Scenariusz weryfikacji:** Każda z 27 palet zawiera odcień `500` (11 kafelków), zgodny z `foundations/colors.html` i `theme.css`.

#### [PARITY-CLR-02] Ściśnięcie siatki `lg:grid-cols-11` obok `xl:w-72` (ucinane kody hex przy `1024px` i `1280px`)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/colors.astro:40-58,100-118`
- **Scenariusz weryfikacji:** Przy `1024×768`, `1225×900`, `1280×900` i `375×812` każdy kafelek mieści etykietę stopnia, pełny kod `#XXXXXX` oraz wskaźnik kontrastu bez ucinania; paleta `Base` (2 kolory) nie ma 9 pustych kolumn.

#### [PARITY-CLR-03] Kopiowanie hex bez `role="status"`, mieszany język i race condition na dwuklik
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [!] Nierozwiązane -> UNRESOLVED_ISSUES.md
- **Pliki docelowe:** `src/pages/foundations/colors.astro:60-65,83,120-125,143,191-211`
- **Scenariusz weryfikacji:** Dwukrotne szybkie kliknięcie kafelka nie blokuje etykiety na `"Copied!"`/`"Skopiowano!"`; obecny live region `role="status"`; spójny język komunikatów i obsługa błędów schowka.

#### [PARITY-CLR-04] Niski kontrast etykiet `lightText` na 36 jasnych/średnich odcieniach (odziedziczone z HTML)
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/data/colors.json`, `src/pages/foundations/colors.astro:71-78,131-138`
- **Scenariusz weryfikacji:** Etykiety kontrastu na jasnych odcieniach (`Yellow 400`, `Lime 400`, `Amber 400`, `Brand 400`) są czytelne (dobrany kolor tekstu wg rzeczywistego kontrastu WCAG albo wyraźne oznaczenie).

---

## 2. `typography` (`PARITY-TYP`)
- **Referencja:** `foundations/typography.html`, `foundations/typography.notes.html`, `src/styles/foundations/typography.css`
- **Cel:** `src/pages/foundations/typography.astro` (zakładki: `typography`, `notes`)
- **Live browser:** Computed `font-weight` 4 kolumn poprawny (400/500/600/700); `Display 2xl` i alfabet wystają poza kartę na `375×812` (`314.11px` w `270px` → `+44.1px`); `Medium` łamie się w połowie przy `1024×768`; 27/27 obrazów w `notes` HTTP 200.

#### [PARITY-TYP-01] Martwa klasa responsywna `sm:heading-sm` w Tailwind v4
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/typography.astro:56`, `src/styles/foundations/typography.css:40`
- **Scenariusz weryfikacji:** Na `1280px` blok alfabetu ma `computed font-size` większy niż `24px` (np. `30px` przez `sm:text-display-sm` / `@utility` lub poprawne responsywne klasy).

#### [PARITY-TYP-02] Przestarzała składnia Tailwind v3 `!font-*` zamiast `font-*!`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/typography.astro:11-14,53,56`
- **Scenariusz weryfikacji:** Brak prefiksowych klas `!font-*` — zastąpione kanonicznymi sufiksami `font-normal!`/`font-medium!`/`font-semibold!`/`font-bold!`, z zachowaniem `computed font-weight` `400/500/600/700`.

#### [PARITY-TYP-03] Różnice skali w Specimen Card i łamanie słów `Display 2xl`/`Medium` w siatce
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/typography.astro:53,56,66,89-95`
- **Scenariusz weryfikacji:** Przy `1024×768`, `1225×900` i `1280×900` wyrazy `Display`, `Medium`, `Semibold` w kolumnach `Display 2xl`/`xl` nie łamią się w środku słowa (`xl:grid-cols-4` dostosowane do szerokości kolumny roboczej).

#### [PARITY-TYP-04] Przepełnienie kart na `375×812` (`Display 2xl` `+44.1px` oraz alfabet w Specimen Card)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/typography.astro:56-60,89-95`
- **Scenariusz weryfikacji:** Na `375×812` ani alfabet `A–Z`/`a–z`, ani `Display 2xl` nie wystają poza prawą krawędź karty (skalowanie fontu na mobile lub `break-all`/`overflow-x-auto`).

---

## 3. `spacing-radius-grids` (`PARITY-SPG` + współdzielone `PARITY-FND`)
- **Referencja:** `foundations/spacing-radius-grids.html`, `.radius.html`, `.containers.html`, `.grid-layouts.html`, `.notes.html`, `src/styles/theme.css`
- **Cel:** `src/pages/foundations/spacing-radius-grids.astro`, `src/components/docs/LegacyNotes.astro`, `src/components/docs/PageTemplate.astro` (zakładki: `spacing`, `radius`, `containers`, `grid-layouts`, `notes`)
- **Live browser:** 4/4 PNG w `grid-layouts` i 7/7 obrazów w `notes` HTTP 200; brak overflow strony; brak `role="tabpanel"` na panelach zakładek.

#### [PARITY-FND-01] `LegacyNotes.astro` psuje absolutnie pozycjonowane diagramy w `spacing-radius-grids.notes.html` (`w-[592px]` → `w-full`)
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/spacing-radius-grids.notes.html:127-146,173,196-215`
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro:22-26`
- **Scenariusz weryfikacji:** Regex w `LegacyNotes.astro` zmienia tylko zewnętrzny kontener artboardu (`w-[1600px]`/`w-[2400px]`) na `w-full` bez duplikowania klasy `w-full`; nakładki diagramu w *"Define a maximum width for paragraphs"* nie wylewają się `64px` poza prawą krawędź karty.

#### [PARITY-FND-02] Brak paska okruszków (breadcrumbs) z `arrows/arrow-right` w `PageTemplate.astro`
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `.agents/rules/section-breadcrumb-arrow.md`
- **Pliki docelowe:** `src/components/docs/PageTemplate.astro:6-46`
- **Scenariusz weryfikacji:** Gdy przekazany jest `group`, `PageTemplate` renderuje okruszki `<nav aria-label="Breadcrumb">`: `{group}` → ikona `arrows/arrow-right` → `{title}` zgodnie z regułą projektu (bez regresji na pozostałych podstronach).

#### [PARITY-FND-03] Pozostałe klasy `max-w-none`, `h-[Npx]` i `object-cover` w `LegacyNotes.astro`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro:74`
- **Scenariusz weryfikacji:** Obrazy w `*.notes.html` skalują się proporcjonalnie w ramach `max-w-[720px]`/`max-w-full` bez sprzecznych klas `max-w-none` / `h-[Npx]`.

#### [PARITY-FND-04] Artefakty Figmy (`size- `, `data-icon="Dot"`) i semantyka nagłówków w `*.notes.html`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro:24,50-69`
- **Scenariusz weryfikacji:** `LegacyNotes.astro` czyści uszkodzone klasy `size- ` globalnie (nie tylko na pierwszym `div`), nie zostawia surowych `data-icon="Dot"` bez SVG.

#### [PARITY-SPG-01] Etykiety `width-xxs`..`width-6xl` bez powiązania z `--container-*` oraz brak `min(100%, ...)` na `semanticSpacings`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/spacing-radius-grids.astro:64-76,212,238`
- **Scenariusz weryfikacji:** Tabela `Widths` pokazuje odpowiadające tokeny `--container-*` z `theme.css`; paski `semanticSpacings` używają `min(100%, ...)`.

#### [PARITY-SPG-02] Spójność językowa oraz `caption` / `aria-label` w tabelach `spacing-radius-grids`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/spacing-radius-grids.astro:107-375`
- **Scenariusz weryfikacji:** Każda tabela posiada opisowe `aria-label` lub `caption`; spójne etykiety i teksty `alt`.

#### [PARITY-SPG-03] Upewnić się, że wszystkie panele zakładek posiadają `role="tabpanel"` i poprawne `aria-labelledby`
- **Priorytet:** Minor | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/spacing-radius-grids.astro`
- **Scenariusz weryfikacji:** W przeglądarce wszystkie 5 paneli `#panel-*` ma `role="tabpanel"` i pasujące `aria-labelledby`.

---

## 4. `effect-styles` (`PARITY-EFF`)
- **Referencja:** `foundations/effect-styles.html`, `.focus_rings.html`, `.blurs.html`, `.notes.html`
- **Cel:** `src/pages/foundations/effect-styles.astro` (zakładki: `shadows`, `focus-rings`, `blurs`, `notes`)
- **Live browser:** `blurs` używa gradientu + 5 jasnych kart bez `blurs_background.png` i bez `dark`; 5/5 obrazów w `notes` HTTP 200; 0 błędów konsoli/404.

#### [PARITY-EFF-01] Brak wariantów `dark` i tła `blurs_background.png` w zakładce `Backdrop Blurs`
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/effect-styles.blurs.html:19-52`
- **Pliki docelowe:** `src/pages/foundations/effect-styles.astro:31-37,72-82`
- **Scenariusz weryfikacji:** Kontener używa `/assets/effect-styles/blurs/blurs_background.png` (`bg-cover bg-center`) i wyświetla pary `light` + `dark` dla wszystkich poziomów blur z poprawnymi nazwami zgodnymi z klasami CSS.

#### [PARITY-EFF-02] Spłaszczone `Focus Rings` — brak 3 grup tematycznych, opisów i etykiet tokenów
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/effect-styles.focus_rings.html:19-76`
- **Pliki docelowe:** `src/pages/foundations/effect-styles.astro:21-29,60-70`
- **Scenariusz weryfikacji:** Podział na 3 grupy (`Focus rings`, `Focus rings with shadows`, `Focus rings with shadows (skeuomorphic)`) z opisami oraz listą składowych tokenów na każdej karcie (`brand-500`, `red-500`, `shadow-xs`/`sm`, `subtle inner shadows`).

#### [PARITY-EFF-03] Uporządkowanie opisu sekcji `Shadows` (8 kart z `shadow-xs-skeuomorphic`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/effect-styles.astro:10-19,48`
- **Scenariusz weryfikacji:** Opis sekcji precyzyjnie wskazuje, że zawiera 7 bazowych cieni + `shadow-xs-skeuomorphic`.

---

## 5. `icons` (`PARITY-ICN`)
- **Referencja:** `foundations/icons.html`, `foundations/icons.notes.html`
- **Cel:** `src/components/foundations/Icon.vue`, `src/utils/assets.ts`, `src/pages/foundations/icons.astro` (zakładki: `icons`, `notes`)
- **Live browser:** Przy `1024px` szerokość spana etykiety `24.09px` (ucinane do ~3 znaków); wyszukiwarka `"zzzzzz"` daje pustą stronę bez komunikatu i `Clear`; dwuklik trwale blokuje etykietę na `"Copied!"`; 19/19 obrazów w `notes` HTTP 200.

#### [PARITY-ICN-01] `Icon.vue` bundluje 20 zbiorczych artboardów SVG (`12.68 MB`) — paczka JS ma `13 MB`
- **Priorytet:** Blocker | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/foundations/Icon.vue:18-22`
- **Scenariusz weryfikacji:** Glob zmieniony na `"/foundations/icons/*/*.svg"`; rozmiar `dist/_astro/Icon.*.js` spada z `~13 MB` do `< 1 MB`; wszystkie ikony w komponentach Vue nadal się renderują poprawnie.

#### [PARITY-ICN-02] `Icon.vue` `miscLoaders` wskazuje na nieistniejący katalog `/foundations/misc-icons/`
- **Priorytet:** Blocker | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/foundations/Icon.vue:24-28,49-80`
- **Scenariusz weryfikacji:** Dla `source="misc"`, `Icon.vue` renderuje `<img :src="/assets/misc-icons/${clean}.svg" ... />` (0 KB w paczce JS, pełna izolacja wewnętrznych ID SVG, zachowanie kolorowych wypełnień).

#### [PARITY-ICN-03] Zbyt gęsta siatka `lg:grid-cols-10` ucina nazwy ikon do 3–4 znaków
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/icons.html` (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6`)
- **Pliki docelowe:** `src/pages/foundations/icons.astro:45-57`
- **Scenariusz weryfikacji:** Responsywna siatka dopasowana do szerokości kontenera (np. `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6`) z czytelnymi etykietami nazw ikon przy `1024/1225/1280/375`.

#### [PARITY-ICN-04] Różnica liczby ikon (`1 175` vs `1 173`) przez 2 duplikaty w `arrows/` (`arrows-33`, `arrows-54`)
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/utils/assets.ts:10-33`, `src/pages/foundations/icons.astro:12-22`
- **Scenariusz weryfikacji:** Zgodna liczba unikalnych ikon lub jawne odfiltrowanie duplikatów w katalogu (bez usuwania plików SVG używanych przez komponenty).

#### [PARITY-ICN-05] Nieprecyzyjne etykiety 4 kategorii (`Alerts Feedback`, itp.) i brak nawigacji kotwicowej po kategoriach
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/icons.html:18-25+`
- **Pliki docelowe:** `src/utils/assets.ts:27-30`, `src/pages/foundations/icons.astro:42-63`
- **Scenariusz weryfikacji:** Poprawne nazwy `Alerts & feedback`, `Finance & eCommerce`, `Maps & travel`, `Media & devices` oraz działające pille kotwicowe do 19 kategorii.

#### [PARITY-ICN-06] Wyszukiwarka ikon: brak stanu pustego, przycisku `Clear` i `role="status"`
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/icons.astro:31-40,72-88`
- **Scenariusz weryfikacji:** Wpisanie `"zzzzzz"` wyświetla komunikat stanu pustego z przyciskiem `Wyczyść` / `Clear` przywracającym pełną listę; `role="status"` ogłasza liczbę wyników.

#### [PARITY-ICN-07] Kopiowanie nazwy ikony: bug wyścigu przy szybkim dwukliku, mieszany język i brak `role="status"`
- **Priorytet:** Minor | **Kategoria:** State | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/icons.astro:90-110`
- **Scenariusz weryfikacji:** Dwukrotne szybkie kliknięcie ikony nie blokuje etykiety na `"Skopiowano!"`/`"Copied!"` (zapamiętanie `dataset.origLabel` i czyszczenie timera); live region `role="status"`.

#### [PARITY-ICN-08] `icons.notes.html` w `LegacyNotes.astro`: czyszczenie `size- ` oraz proporcje obrazów
- **Priorytet:** Major | **Kategoria:** A11y | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro:22-26,74`
- **Scenariusz weryfikacji:** Brak pozostałych `size- ` w `dist/foundations/icons/index.html`, wszystkie 19 obrazów renderuje się czysto i proporcjonalnie.

---

## 6. `logos` (`PARITY-LOG`)
- **Referencja:** `foundations/logos.html`, `foundations/logos.notes.html`
- **Cel:** `src/pages/foundations/logos.astro`, `src/components/foundations/Logo.astro` (zakładki: `logos`, `notes`)
- **Live browser:** `Badge` (`size-10`, `md:grid-cols-9`) ściska logo przy `1024×768` do **`27.4×40px`**; etykiety ucięte (`compa...`); 7/7 obrazów w `notes` HTTP 200; 0 błędów konsoli/404.

#### [PARITY-LOG-01] 90 logotypów Badge ściśniętych w kwadrat `size-10` (40×40px) bez `object-contain`
- **Priorytet:** Blocker | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/logos.html:849+`
- **Pliki docelowe:** `src/pages/foundations/logos.astro:42-52`
- **Scenariusz weryfikacji:** Wszystkie 90 logotypów Badge renderuje się w naturalnych proporcjach (`max-h-12 w-auto max-w-full object-contain`) — brak zniekształceń przy `1024/1225/1280/375`.

#### [PARITY-LOG-02] Zbyt gęste siatki `md:grid-cols-9` (Badge) i `md:grid-cols-6` (Default/Press)
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/logos.html:27,849,1671`
- **Pliki docelowe:** `src/pages/foundations/logos.astro:28,42,56`
- **Scenariusz weryfikacji:** Responsywne siatki (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5`) zapewniają czytelne logotypy i pełne nazwy bez ucinania/ściskania przy `1024/1225/1280/375`.

#### [PARITY-LOG-03] Brak opisów kategorii (disclaimer Press), kotwic nawigacyjnych i formatowania nazw Press / `alt`
- **Priorytet:** Minor | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/logos.astro:27-68`, `src/components/foundations/Logo.astro:24`
- **Scenariusz weryfikacji:** Czytelne nazwy Title Case dla Press (`The New York Times`, itp.), opis sekcji Press z notą prawną, `alt` z końcówką `"logo"` oraz kotwice do 3 sekcji.

#### [PARITY-LOG-04] `logos.notes.html` w `LegacyNotes.astro`: zachowane proporcje 7 obrazów i brak zduplikowanego `w-full`
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/components/docs/LegacyNotes.astro` (pokrywane razem z `PARITY-FND-01`/`03`)
- **Scenariusz weryfikacji:** Zakładka `Notes` na `/foundations/logos/` bez zduplikowanego `w-full` i z poprawnymi proporcjami wszystkich 7 obrazów.

---

## 7. `misc-icons` (`PARITY-MIC`)
- **Referencja:** `foundations/misc-icons.html`, `.miscellaneous.html`, `.social.html`, `.integration.html`, `.cursors.html`, `.country-flags.html`, `.payment-methods.html`, `.app.html`
- **Cel:** `src/pages/foundations/misc-icons.astro` (8 zakładek: `featured-icons`, `miscellaneous-icons`, `social-icons`, `integration-icons`, `cursors`, `country-flag-icons`, `payment-method-icons`, `app-icons`)
- **Live browser:** Brak `tabCounts`; `lg:grid-cols-10` ściska ikonę przy `1024×768` do **`24.09×32px`** i ucina etykiety; `ratings-stars-5.svg` wciśnięte w `32px`; 0 błędów 404/konsoli/duplikatów ID.

#### [PARITY-MIC-01] Brak podkategorii w zakładkach `Featured icons` (4 sekcje) i `Miscellaneous icons` (5 sekcji)
- **Priorytet:** Major | **Kategoria:** Variant-Missing | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/misc-icons.html:26,118,146,766`, `foundations/misc-icons.miscellaneous.html:27,47,91,107,119`
- **Pliki docelowe:** `src/pages/foundations/misc-icons.astro:10-59`
- **Scenariusz weryfikacji:** Zakładka `Featured icons` podzielona na 4 sekcje (`Featured icons`, `Featured icon outline`, `File type icons`, `Folder icons`), a `Miscellaneous icons` na 5 (`Star icons`, `Check icons`, `Dots`, `Emoji`, `Ratings badges`).

#### [PARITY-MIC-02] Brak `tabCounts` w `<PageTemplate>` i pominięcie `Miscellaneous` w opisie
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/misc-icons.astro:23-28`
- **Scenariusz weryfikacji:** Wszystkie 8 zakładek wyświetla liczbę plików (`185/17/34/16/29/260/56/230`), a opis dynamicznie podaje sumę i wymienia wszystkie 8 kategorii.

#### [PARITY-MIC-03] Zbyt gęsta siatka `lg:grid-cols-10` ściska ikony (`24×32px` przy `1024px`) i obcina nazwy
- **Priorytet:** Major | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki referencyjne:** `foundations/misc-icons*.html` (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6`)
- **Pliki docelowe:** `src/pages/foundations/misc-icons.astro:39-55`
- **Scenariusz weryfikacji:** Responsywna siatka (`grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6`) bez ściskania ikon i z czytelnymi etykietami przy `1024/1225/1280/375`.

#### [PARITY-MIC-04] Stały kwadrat `size-8 object-contain` nadmiernie zmniejsza szerokie ikony (`ratings`, `payment-method`, `country-flag`)
- **Priorytet:** Minor | **Kategoria:** Visual | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/misc-icons.astro:49`
- **Scenariusz weryfikacji:** Proporcjonalne skalowanie `h-8 w-auto max-w-full object-contain` (z szerszym kontenerem dla `ratings-*` / `payment-method-icons`), aby np. `ratings-stars-5.svg` nie kurczył się do `32×6px`.

#### [PARITY-MIC-05] Brak wyszukiwarki, kopiowania nazwy i czytelnych `alt` w `misc-icons.astro`
- **Priorytet:** Minor | **Kategoria:** Working-Example | **Status:** [x] Naprawione (próba 1)
- **Pliki docelowe:** `src/pages/foundations/misc-icons.astro:43-53`
- **Scenariusz weryfikacji:** Działający filtr wyszukiwania w aktywnej zakładce (ze stanem pustym i `Clear`), kopiowanie ścieżki/nazwy po kliknięciu z `role="status"` i czytelniejsze `alt`.
