# Raport audytu różnic komponentów względem referencyjnych plików HTML (`UNTILTED_HTML`)

Raport wygenerowany w ramach realizacji [COMPONENT_HTML_PARITY_PLAN.md](./COMPONENT_HTML_PARITY_PLAN.md).

## Podsumowanie

| Priorytet | Liczba | Naprawione | Pozostałe |
| --- | ---: | ---: | ---: |
| **Blocker** | 14 | 14 | 0 |
| **Major** | 28 | 28 | 0 |
| **Minor** | 19 | 19 | 0 |
| **Razem** | **61** | **61** | 0 |

Status audytu: `Zakończony (61/61 naprawionych)`

---

## 1. `base-components/`

### Button Groups (`button-groups.html` <-> `ButtonGroup.astro`)

#### [DIFF-BG-01] Niezgodna nazwa klasy stanu aktywnego (`is-selected` vs `is-active`)
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/button-groups.html` (linie 53, 60, 128, 144, 227, 240)
- **Pliki w Astro/CSS:** `src/components/base/ButtonGroup.astro` (linia 35), `src/pages/base-components/button-groups.astro` (linia 57), `src/styles/components/buttons.css` (linie 622–626)
- **Stan w HTML (oczekiwany):** Aktywny element posiada klasę `.is-active` (spójną z selektorem `.btn-group-item.is-active` w `buttons.css`).
- **Stan w Astro/Vue (aktualny):** `ButtonGroup.astro` oraz skrypt na stronie `button-groups.astro` używają klasy `is-selected`, która nie ma definicji w CSS (styl działa wyłącznie dzięki `aria-pressed="true"`).
- **Planowana poprawka:** Zamienić `is-selected` na `is-active` w `ButtonGroup.astro` (linia 35) oraz w skrypcie w `src/pages/base-components/button-groups.astro` (linia 57).

#### [DIFF-BG-02] Brak klasy `.btn-group-icon-only` dla grup przycisków z samymi ikonami
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/button-groups.html` (linie 194, 207, 223, 236, 255)
- **Pliki w Astro/CSS:** `src/components/base/ButtonGroup.astro` (linie 12–17, 27), `src/pages/base-components/button-groups.astro` (linie 36–42), `src/styles/components/buttons.css` (linie 638–644)
- **Stan w HTML (oczekiwany):** Grupa przycisków zawierająca wyłącznie ikony ma na kontenerze `.btn-group` klasę `.btn-group-icon-only`, co zawęża padding poziomy elementów (`0.75rem` dla `sm`, `0.875rem` dla `md`).
- **Stan w Astro/Vue (aktualny):** `ButtonGroup.astro` nie obsługuje ani nie wykrywa trybu `iconOnly`, przez co przyciski ikonowe mają szerszy padding jak przyciski z tekstem.
- **Planowana poprawka:** Dodać prop `iconOnly?: boolean` lub automatyczne wykrywanie `items.every((i) => !i.label)` w `ButtonGroup.astro` i dopinać klasę `btn-group-icon-only`.

#### [DIFF-BG-03] Nieprawidłowy rozmiar i kolor ikon wewnątrz `ButtonGroup`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/button-groups.html` (linie 94, 110, 196)
- **Pliki w Astro/CSS:** `src/components/base/ButtonGroup.astro` (linia 37)
- **Stan w HTML (oczekiwany):** Ikony wewnątrz `.btn-group-item` mają rozmiar `size-5` (20px) oraz klasę `text-neutral-500`.
- **Stan w Astro/Vue (aktualny):** `ButtonGroup.astro` renderuje `<Icon name={item.icon} size="sm" />` (`size-4`, czyli 16px) bez klasy koloru `text-neutral-500`.
- **Planowana poprawka:** Zmienić `size="sm"` na `size="md"` (`size-5`) i dodać `class="text-neutral-500"` w `ButtonGroup.astro` (linia 37).

### Buttons (`buttons*.html` <-> `Button.astro`, `CloseButton.astro`, `SocialButton.astro`, `AppStoreButton.astro`)

#### [DIFF-BTN-01] `Button` w stanie `loading` używa border-spinnera `size-4` zamiast SVG `size-5`/`size-6`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/buttons.html` (linie 30, 37)
- **Pliki w Astro/CSS:** `src/components/base/Button.astro` (linia 80)
- **Stan w HTML (oczekiwany):** Spinner ładowania to `<svg class="size-5 shrink-0 animate-spin">` (`size-6` dla `2xl`) z łukiem `viewBox="0 0 20 20"`.
- **Stan w Astro/Vue (aktualny):** `Button.astro` renderuje `<span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />` (zawsze 16px, niezależnie od rozmiaru przycisku).
- **Planowana poprawka:** Zastąpić `<span>` referencyjnym `<svg>` z klasą `size-5` (`size-6` dla `size === "2xl"`).

#### [DIFF-BTN-02] Skrypt "Working example" w `buttons.astro` niszczy ikonę przycisku przy kliknięciu
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/buttons.html` (linia 45)
- **Pliki w Astro/CSS:** `src/pages/base-components/buttons.astro` (linie 125–127, 200–213)
- **Stan w HTML (oczekiwany):** Kliknięcie przycisku demonstracyjnego podmienia zawartość na spinner ładowania i napis `Submitting...`, a po zakończeniu przywraca oryginalny DOM przycisku wraz z ikonami.
- **Stan w Astro/Vue (aktualny):** `submitBtn.textContent = "Submitting..."` oraz `submitBtn.textContent = "Click to submit"` nadpisują cały DOM przycisku, usuwając `<svg>` z `leadingIcon="general/check"` i nie wyświetlając spinnera.
- **Planowana poprawka:** W skrypcie zapisać oryginalny `innerHTML` przed kliknięciem, w trakcie ładowania wstawić spinner SVG + `<span>Submitting...</span>`, a po `setTimeout` przywrócić zapamiętany `innerHTML`.

#### [DIFF-BTN-03] `CloseButton` renderuje za małe ikony dla wszystkich rozmiarów (`sm`, `md`, `lg`)
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/buttons.html` (linie 242–246)
- **Pliki w Astro/CSS:** `src/components/base/CloseButton.astro` (linia 25)
- **Stan w HTML (oczekiwany):** Ikona `general/x-close` ma rozmiar `size-5` (20px) dla `sm` i `md` oraz `size-6` (24px) dla `lg`.
- **Stan w Astro/Vue (aktualny):** `CloseButton.astro` używa `size={size === "sm" ? "xs" : "sm"}`, co daje `size-3.5` (14px) dla `sm` oraz `size-4` (16px) dla `md` i `lg`.
- **Planowana poprawka:** Zmienić mapowanie rozmiaru w `CloseButton.astro` na `size={size === "lg" ? "lg" : "md"}` (`size-5` dla `sm`/`md`, `size-6` dla `lg`).

#### [DIFF-BTN-04] `SocialButton` nie odwraca kolorów ikon (`brightness-0 invert`) na ciemnych/kolorowych tłach oraz nie wyszarza ikon dla `theme="gray"`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/buttons.social.html` (linie 25, 40, 55, 70, 85, 100)
- **Pliki w Astro/CSS:** `src/components/base/SocialButton.astro` (linie 50–55, 67, 72)
- **Stan w HTML (oczekiwany):** Dla `theme="brand"` ikony `facebook`, `apple`, `twitter` (`x`) i `dribbble` mają klasy `brightness-0 invert` (biała ikona na ciemnym/kolorowym tle; `figma` pozostaje wielokolorowa). Dla `theme="gray"` ikony mają klasy `grayscale opacity-60`.
- **Stan w Astro/Vue (aktualny):** `SocialButton.astro` renderuje `<img>` zawsze z klasą `size-5 shrink-0` bez `brightness-0 invert` i bez `grayscale opacity-60`, przez co czarne ikony Apple i X są niewidoczne na czarnym tle `btn-social-dark`, a Facebook/Dribbble nie są białe.
- **Planowana poprawka:** Dodać warunkowe klasy na `<img>` w `SocialButton.astro`: `brightness-0 invert` dla `theme === "brand"` i `provider` z listy `["facebook", "apple", "twitter", "dribbble"]`, oraz `grayscale opacity-60` dla `theme === "gray"`.

#### [DIFF-BTN-05] `AppStoreButton` nie renderuje ikon SVG sklepów oraz ma nieskalowaną typografię dla `size="lg"`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/buttons.mobile-app-stores.html` (linie 22–138)
- **Pliki w Astro/CSS:** `src/components/base/AppStoreButton.astro` (linie 29–37)
- **Stan w HTML (oczekiwany):** Każdy przycisk sklepu zawiera dedykowaną ikonę SVG (`size-5` dla `md`, `size-6` dla `lg`), a tekst skaluje się między `md` (`text-[9px] leading-2.5` + `text-sm leading-4`) i `lg` (`text-[10px] leading-3` + `text-base leading-5`).
- **Stan w Astro/Vue (aktualny):** `AppStoreButton.astro` w ogóle nie zawiera ikon SVG sklepów (renderuje sam tekst) oraz używa stałych klas `text-[10px]` i `text-sm` niezależnie od `size`.
- **Planowana poprawka:** Dodać inline SVG dla każdego z 5 sklepów (z obsługą wariantu `dark`/`light` dla `galaxy-store` i `app-gallery` oraz `size-5`/`size-6`) oraz rozdzielić klasy typografii dla `md` i `lg`.

### Badges (`badges.html` <-> `Badge.astro`, `BadgeGroup.astro`)

#### [DIFF-BDG-01] `Badge` dla `variant="badge"` używa nieistniejącej klasy `.badge-rect` zamiast `.badge-square`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/badges.html` (linie 73–114)
- **Pliki w Astro/CSS:** `src/components/base/Badge.astro` (linie 33–34), `src/styles/components/badges.css` (linie 19–21)
- **Stan w HTML (oczekiwany):** Prostokątne odznaki używają klasy `.badge-square` (`border-radius: var(--radius-sm)`).
- **Stan w Astro/Vue (aktualny):** `Badge.astro` przypisuje klasę `badge-rect`, która nie istnieje w `badges.css`, przez co odznaka ma ostre rogi (`border-radius: 0`).
- **Planowana poprawka:** Zmienić `"badge-rect"` na `"badge-square"` w `Badge.astro` (linia 34).

#### [DIFF-BDG-02] `Badge` dla `variant="modern"` nie ma `.badge-square` i jest nadpisywany przez `.badge-${color}`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/badges.html` (linie 120–138)
- **Pliki w Astro/CSS:** `src/components/base/Badge.astro` (linie 30–38), `src/styles/components/badges.css` (linie 84–125)
- **Stan w HTML (oczekiwany):** Odznaka `modern` ma klasy `badge badge-square badge-${size} badge-gray badge-modern` (zaokrąglenie `radius-sm`, białe tło, szary tekst, obramowanie `#d4d4d4` i cień `shadow-xs`).
- **Stan w Astro/Vue (aktualny):** `Badge.astro` pomija `badge-square` przy `variant="modern"` (brak `border-radius`), a dodatkowo wypisuje `badge-${color}` po `badge-modern` (np. `badge-brand` w `badges.astro` linia 30), co przy równej specyficzności w CSS nadpisuje style `.badge-modern`.
- **Planowana poprawka:** Dla `variant === "modern"` dodać `badge-square`, przenieść `badge-${color}` przed `variantClass` w `class:list` (lub nie dodawać kolorowego tła dla `modern`).

#### [DIFF-BDG-03] `Badge` nie obsługuje kolorów `gray-blue` i `blue-light`, flag krajów ani wariantu `iconOnly`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/badges.html` (linie 26, 31–32, 41)
- **Pliki w Astro/CSS:** `src/components/base/Badge.astro` (linie 6–16), `src/pages/base-components/badges.astro` (linia 10), `src/styles/components/badges.css` (linie 44–46, 99–103)
- **Stan w HTML (oczekiwany):** Dostępnych jest 12 kolorów (w tym `gray-blue` i `blue-light`), wariant z flagą kraju (`<img>` `size-4 rounded-full`) oraz `iconOnly` z klasami `.badge-icon-{sm,md,lg}`.
- **Stan w Astro/Vue (aktualny):** Typy i podgląd ograniczają kolory do 10 (brak `gray-blue` i `blue-light`), brak też obsługi `flagSrc` i `iconOnly`.
- **Planowana poprawka:** Rozszerzyć typ `color` o `"gray-blue" | "blue-light"` w `Badge.astro` i `badges.astro` oraz dodać obsługę `flagSrc` i `iconOnly`.

#### [DIFF-BDG-04] `Badge` używa `.btn-close-x` zamiast `.badge-close` i brakuje skryptu zamykania na stronie podglądu
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/badges.html` (linie 41, 64)
- **Pliki w Astro/CSS:** `src/components/base/Badge.astro` (linia 44), `src/pages/base-components/badges.astro`, `src/styles/components/badges.css` (linie 60–81)
- **Stan w HTML (oczekiwany):** Przycisk zamykania wewnątrz odznaki ma klasę `.badge-close` z ikoną `size-3` i obsługuje usunięcie/ukrycie odznaki po kliknięciu.
- **Stan w Astro/Vue (aktualny):** `Badge.astro` renderuje `<CloseButton>` (klasy `.btn-close-x`), a `badges.astro` nie ma skryptu obsługującego zamykanie odznaki `dismissible`.
- **Planowana poprawka:** Zastąpić `<CloseButton>` w `Badge.astro` przyciskiem `<button type="button" class="badge-close" ...>` oraz dodać skrypt obsługi zamykania w `src/pages/base-components/badges.astro`.

#### [DIFF-BDG-05] `BadgeGroup` generuje nieistniejącą klasę `badge-group-light`, błędne klasy dla `theme="modern"` i ignoruje `align="trailing"`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/badges.html` (linie 155–211)
- **Pliki w Astro/CSS:** `src/components/base/BadgeGroup.astro` (linie 28–46), `src/styles/components/badges.css` (linie 140–177)
- **Stan w HTML (oczekiwany):** Dla `theme="light"`: kontener ma `badge-group-${color}`, a wewnętrzny badge to `pill`. Dla `theme="modern"`: kontener ma `badge-group-modern` (bez `badge-${color}`), a wewnętrzny badge ma `variant="badge"` (`badge-square`) z kropką `dot`. Dla `align="trailing"`: kontener ma klasę `badge-group-trailing`, a ikona strzałki (`size-4`) znajduje się wewnątrz końcowego `<Badge>`.
- **Stan w Astro/Vue (aktualny):** `BadgeGroup.astro` zawsze dodaje `badge-group-${theme}` (tworząc `badge-group-light`) oraz `badge-${color}` na kontenerze. Dla `theme="modern"` przekazuje `variant="modern"` bez `dot`. Dla `align="trailing"` nie dodaje `.badge-group-trailing` i zostawia strzałkę poza `<Badge>`. Tekst ma na sztywno `body-xs`, a strzałka ma `size="xs"`.
- **Planowana poprawka:** Poprawić klasy kontenera (`theme === "modern" ? "badge-group-modern" : \`badge-group-${color}\`` oraz `align === "trailing" && "badge-group-trailing"`), przekazywać `variant={theme === "modern" ? "badge" : "pill"}` i `dot={theme === "modern"}`, przenieść strzałkę (`size="sm"`) do `<Badge>` w trybie `trailing` i usunąć `body-xs`.

### Avatars (`avatars*.html` <-> `Avatar.astro`, `AvatarGroup.astro`, `AvatarLabelGroup.astro`)

#### [DIFF-AVT-01] `Avatar` nie nadaje klasy `.avatar-img` na `<img>`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/avatars.html` (linie 47–49, 111)
- **Pliki w Astro/CSS:** `src/components/base/Avatar.astro` (linia 35), `src/styles/components/avatars.css` (linie 30–35)
- **Stan w HTML (oczekiwany):** Obrazek wewnątrz `.avatar` ma `class="avatar-img"` (`width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-full)`).
- **Stan w Astro/Vue (aktualny):** `<img src={src} alt={alt} loading="lazy" decoding="async" />` nie posiada klasy `avatar-img`, przez co zdjęcia nie są zaokrąglone ani przycięte przez `object-fit: cover`.
- **Planowana poprawka:** Dodać `class="avatar-img"` do `<img>` w `Avatar.astro` (linia 35).

#### [DIFF-AVT-02] `Avatar` używa nieistniejących klas `.avatar-status-dot` i `.avatar-verified-badge` oraz błędnego statusu `company`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/avatars.html` (linie 36, 47–49, 111, 172)
- **Pliki w Astro/CSS:** `src/components/base/Avatar.astro` (linie 9, 42–48), `src/styles/components/avatars.css` (linie 37–65)
- **Stan w HTML (oczekiwany):** Status online/offline: `<span class="avatar-status avatar-status-${size} avatar-status-${status}"></span>`. Status `verified`: `<span class="avatar-verified"><svg ...>`. Status `company`: okrągły badge firmowy.
- **Stan w Astro/Vue (aktualny):** `Avatar.astro` używa nieistniejących w `avatars.css` klas `avatar-status-dot` oraz `avatar-verified-badge`, a zadeklarowany w `Props` wariant `status="company"` nie jest renderowany.
- **Planowana poprawka:** Użyć klas `.avatar-status.avatar-status-${size}.avatar-status-${status}` dla `online`/`offline`, `.avatar-verified` z referencyjnym SVG dla `verified` oraz dodać obsługę `status === "company"`.

#### [DIFF-AVT-03] `Avatar` odwołuje się do nieistniejącej ikony `users/user-01` zamiast `users/users-08`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/avatars.html` (linia 115)
- **Pliki w Astro/CSS:** `src/components/base/Avatar.astro` (linie 22–30, 39)
- **Stan w HTML (oczekiwany):** Placeholder awatara renderuje ikonę `users/users-08` z klasą `text-neutral-500` w rozmiarach od `size-3.5` (`xs`) do `size-11` (`3xl`).
- **Stan w Astro/Vue (aktualny):** `Avatar.astro` używa `name="users/user-01"`, który nie istnieje w `foundations/icons/users/` (renderuje pusty `<span>`), a mapa rozmiarów `iconSizeMap` jest mniejsza niż w HTML.
- **Planowana poprawka:** Zmienić `name="users/user-01"` na `name="users/users-08"`, kolor na `text-neutral-500` oraz dostosować rozmiary ikon do tabeli z `avatars.html`.

#### [DIFF-AVT-04] `AvatarGroup` nie nakłada klasy `.avatar-group-${size}`, psując nakładanie awatarów, i koliduje klasą `.avatar` na przycisku dodawania
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/avatars.html` (linie 144, 148, 152)
- **Pliki w Astro/CSS:** `src/components/base/AvatarGroup.astro` (linie 27–42), `src/styles/components/avatars.css` (linie 77–92)
- **Stan w HTML (oczekiwany):** Kontener ma klasę `avatar-group avatar-group-${size}`, licznik nadmiarowych awatarów ma klasy `avatar avatar-${size} bg-neutral-100 text-neutral-600 text-xs font-semibold`, przycisk dodawania ma `avatar-add-btn avatar-${size} ml-2` (bez klasy `avatar`) oraz ikonę `size-4` (`size="sm"`).
- **Stan w Astro/Vue (aktualny):** Kontener ma samo `avatar-group` bez `avatar-group-${size}`, licznik używa nieistniejącej klasy `avatar-more`, przycisk dodawania ma `avatar` obok `avatar-add-btn` i brak `ml-2`, a ikona plusa ma `size="xs"`.
- **Planowana poprawka:** Dodać `avatar-group-${size}` na kontenerze, stylowanie licznika `bg-neutral-100 text-neutral-600 text-xs font-semibold`, usunąć klasę `avatar` z `<button class="avatar-add-btn ...">` i dodać `ml-2` oraz `size="sm"` na ikonie.

#### [DIFF-AVT-05] `AvatarLabelGroup` nie używa klasy `.avatar-label-group` i nie skaluje typografii dla rozmiarów `sm`/`md`/`lg`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/avatars.html` (linie 58–85)
- **Pliki w Astro/CSS:** `src/components/base/AvatarLabelGroup.astro` (linie 25–31)
- **Stan w HTML (oczekiwany):** Kontener używa `.avatar-label-group`, a typografia skaluje się z rozmiarem (`sm`: `text-sm` + `text-xs`, `md`: `text-sm` + `text-sm`, `lg`: `text-md` + `text-sm`).
- **Stan w Astro/Vue (aktualny):** Używa `inline-flex items-center gap-3` zamiast `.avatar-label-group` oraz stałych klas `body-sm` + `body-xs` niezależnie od `size`.
- **Planowana poprawka:** Dodać klasę `avatar-label-group` na kontenerze i uzależnić klasy rozmiaru tekstu nazwy i podtytułu od `size`.

### Forms, Inputs, Tags, Select, Dropdown, Slider, Tooltip, Progress, Video

#### [DIFF-FRM-01] Brakująca klasa `featured-icon-brand` oraz wyrównanie/odstęp na `.radio-card` w `RadioGroup.astro`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/radio-groups.html` (linia 33)
- **Pliki w Astro/CSS:** `src/components/base/RadioGroup.astro` (linie 39, 42), `src/styles/components/forms.css` (linie 341–367)
- **Stan w HTML (oczekiwany):** Karta używa `<label class="radio-card items-start justify-between gap-3">`, a ikona wyróżniona ma klasy `featured-icon featured-icon-brand`.
- **Stan w Astro/Vue (aktualny):** `RadioGroup.astro` renderuje `<label class="radio-card">` oraz `<span class="featured-icon shrink-0">` bez `featured-icon-brand`.
- **Planowana poprawka:** Dodać `items-start justify-between gap-3` do `.radio-card` oraz `featured-icon-brand` do `span.featured-icon` w `RadioGroup.astro`.

#### [DIFF-FRM-02] `Tag.astro` dla wariantu `selectable` renderuje `<span>` zamiast `<label>`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/tags.html` (linia 78)
- **Pliki w Astro/CSS:** `src/components/base/Tag.astro` (linie 29–36), `src/styles/components/badges.css` (linie 206–219)
- **Stan w HTML (oczekiwany):** Wybieralne tagi są elementem `<label class="tag-chip tag-md">`, dzięki czemu działa kliknięcie etykiety i selektor `label.tag-chip:has(input:checked)`.
- **Stan w Astro/Vue (aktualny):** `Tag.astro` zawsze renderuje `<span class="tag-chip ...">`, przez co selektor `:has(input:checked)` nie działa.
- **Planowana poprawka:** W `Tag.astro` renderować `<label>` zamiast `<span>`, gdy `selectable === true`.

#### [DIFF-FRM-03] Statyczny `aria-checked` w `Toggle.astro` nie aktualizuje się po przełączeniu
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/toggles.html` (linie 58–60, 100)
- **Pliki w Astro/CSS:** `src/components/base/Toggle.astro` (linia 35), `src/pages/base-components/toggles.astro` (linie 20–27)
- **Stan w HTML (oczekiwany):** Natywny `<input type="checkbox" role="switch">` nie ma zamrożonego atrybutu `aria-checked` w SSR (lub jest on synchronizowany skryptem).
- **Stan w Astro/Vue (aktualny):** `Toggle.astro` ustawia na sztywno `aria-checked={checked ? "true" : "false"}` bez synchronizacji po kliknięciu.
- **Planowana poprawka:** Usunąć statyczne `aria-checked` z natywnego `<input type="checkbox" role="switch">`.

#### [DIFF-FRM-04] Rozmiar i kolor tekstu pomocniczego (`description`) dla `size="md"` w `Checkbox.astro`, `Radio.astro` i `Toggle.astro`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/checkboxes.html` (linie 119, 156), `base-components/toggles.html` (linia 75)
- **Pliki w Astro/CSS:** `src/components/base/Checkbox.astro` (linia 58), `src/components/base/Radio.astro` (linia 55), `src/components/base/Toggle.astro` (linia 54)
- **Stan w HTML (oczekiwany):** Dla `md` opis ma `text-md leading-6` (`body-md`) i `text-neutral-500` (dla `sm` — `body-sm text-neutral-500`).
- **Stan w Astro/Vue (aktualny):** Wszystkie trzy komponenty ustawiają na sztywno `body-sm text-neutral-600`.
- **Planowana poprawka:** Uzależnić klasę od `size` (`size === "sm" ? "body-sm" : "body-md"`) i ujednolicić kolor na `text-neutral-500`.

#### [DIFF-FRM-05] Brak klasy rozmiaru (`input-md`) i poziomego paddingu (`px-3.5`) na `.input-control` w `Input.astro`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/inputs.html` (linie 34–37)
- **Pliki w Astro/CSS:** `src/components/base/Input.astro` (linie 48–54), `src/styles/components/forms.css` (linie 179–207)
- **Stan w HTML (oczekiwany):** Kontener `.input-control` otrzymuje klasę rozmiaru (`input-md` / `input-sm`) oraz poziomy padding (`px-3.5` lub `pr-3.5`/`pl-3.5` przy addonie).
- **Stan w Astro/Vue (aktualny):** `Input.astro` renderuje jedynie `class="input-control gap-2"` bez `input-md` i bez `px-3.5`, przez co pole nie ma wysokości `44px` ani wewnętrznych odstępów po bokach.
- **Planowana poprawka:** Dodać prop `size?: "sm" | "md"` (domyślnie `"md"`), klasę `` `input-${size}` `` oraz warunkowy padding (`px-3.5` / `pr-3.5` / `pl-3.5`).

#### [DIFF-FRM-06] Nieprawidłowa struktura DOM w `Textarea.astro` (brak wrappera `.textarea-control` i klasy `.input-native`)
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/inputs.html` (linie 143, 158, 173)
- **Pliki w Astro/CSS:** `src/components/base/Textarea.astro` (linie 40–50), `src/styles/components/forms.css` (linie 234–305)
- **Stan w HTML (oczekiwany):** `<div class="textarea-control">` owija `<textarea class="input-native resize-none flex-1">`.
- **Stan w Astro/Vue (aktualny):** `Textarea.astro` nakłada `.textarea-control` bezpośrednio na `<textarea>` bez `.input-native`.
- **Planowana poprawka:** Owinąć `<textarea class="input-native resize-none flex-1">` w `<div class:list={["textarea-control", error && "is-error", disabled && "is-disabled"]}>`.

#### [DIFF-FRM-07] Brak `placeholder="0"` i separatora `3–3` (`-`) dla 6 cyfr w `OtpInput.vue`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/inputs.verification.html` (linie 32, 60, 76)
- **Pliki w Astro/CSS:** `src/components/base/OtpInput.vue` (linie 97–111), `src/styles/components/forms.css` (linie 324–326)
- **Stan w HTML (oczekiwany):** Każde pole `.otp-box` ma `placeholder="0"`, a wariant 6-cyfrowy posiada separator `<span class="text-display-md font-medium text-neutral-300 px-1">-</span>` między 3. i 4. polem.
- **Stan w Astro/Vue (aktualny):** `<input>` w `OtpInput.vue` nie ma `placeholder="0"`, a 6-cyfrowy wariant nie ma separatora `-`.
- **Planowana poprawka:** Dodać `placeholder="0"` na `<input>` oraz warunkowy separator `-` po indeksie `2`, gdy `length === 6`.

#### [DIFF-SEL-01] Brak nawigacji klawiaturą w `Select.vue` oraz rozbieżności tagów multi-select i podwójny padding menu
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/select.html` (linie 56, 73, 94)
- **Pliki w Astro/CSS:** `src/components/base/Select.vue` (linie 104–196), `src/styles/components/forms.css` (linie 429–436)
- **Stan w HTML (oczekiwany):** Tagi multi-select mają awatar i ikonę `general/x-close`, `.select-menu` ma pojedynczy padding `0.25rem`, a lista obsługuje strzałki, `Enter` i `Escape` również w polu wyszukiwania.
- **Stan w Astro/Vue (aktualny):** Brak nawigacji `ArrowUp`/`ArrowDown`/`Home`/`End` i `Escape` w `.select-search`, zbędny `<div class="p-1">` wewnątrz `.select-menu`, a tagi używają `×` zamiast ikony `x-close`.
- **Planowana poprawka:** Dodać obsługę klawiatury dla listboxa i wyszukiwarki, usunąć zbędny `p-1` wewnątrz `.select-menu` oraz ujednolicić tagi multi-select.

#### [DIFF-SEL-02] `Dropdown.vue`: błędne pozycjonowanie menu (`right-0`), brak klas `.dropdown-header`/`.dropdown-section`/`.dropdown-divider` oraz brak `.avatar-img`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/dropdowns.html` (linie 34–66, 123, 215), `src/pages/base-components/dropdowns.astro` (linie 26–50)
- **Pliki w Astro/CSS:** `src/components/base/Dropdown.vue` (linie 137–200), `src/styles/components/overlays.css` (linie 18–79)
- **Stan w HTML (oczekiwany):** Trigger awatara ma `<img class="avatar-img" />`, menu używa `.dropdown-header`, `.dropdown-section`, `.dropdown-divider` i `.dropdown-shortcut`, a pozycjonowanie nie wypycha menu poza lewą krawędź.
- **Stan w Astro/Vue (aktualny):** Brak `avatar-img` na `<img>`, menu nie używa `.dropdown-header`/`.dropdown-section`/`.dropdown-divider`/`.dropdown-shortcut`, a sztywne `right-0` ucina menu po lewej stronie.
- **Planowana poprawka:** Dodać `class="avatar-img"`, zastosować klasy sekcji/nagłówka/separatora/skrótu oraz dodać prop `align?: "left" | "right"`.

#### [DIFF-SEL-03] Podwójne uchwyty (4 kółka zamiast 2) i brak pozycjonowania etykiet pod uchwytami w `Slider.vue`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/sliders.html` (linie 91–101)
- **Pliki w Astro/CSS:** `src/components/base/Slider.vue` (linie 41–71), `src/styles/components/forms.css` (linie 477–536)
- **Stan w HTML (oczekiwany):** Wewnątrz `.slider-track` znajdują się `.slider-fill` oraz dwa `<input type="range" class="slider-native">` (jedyne widoczne uchwyty), a etykiety przesuwają się pod uchwytami (`left: X%`).
- **Stan w Astro/Vue (aktualny):** `Slider.vue` renderuje dekoracyjne `.slider-thumb` ORAZ dwa `<input class="slider-native">` na rodzicu, co daje 4 widoczne kółka zamiast 2, a etykiety są przypięte na sztywno do krawędzi.
- **Planowana poprawka:** Przenieść oba `<input class="slider-native">` do wnętrza `.slider-track`, usunąć zbędne `.slider-thumb` i dynamicznie pozycjonować etykiety pod uchwytami.

#### [DIFF-TIP-01] `Tooltip.astro` nie ukrywa chmurki i nie pozycjonuje jej względem wyzwalacza (brak `.tooltip-popup` i złe użycie `.tooltip-arrow`)
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/tooltips.html` (linie 73, 127)
- **Pliki w Astro/CSS:** `src/components/base/Tooltip.astro` (linie 20–44), `src/styles/components/feedback.css` (linie 60–94)
- **Stan w HTML (oczekiwany):** Chmurka ma klasy `tooltip-box tooltip-popup` + pozycjonowanie kierunkowe (`bottom-full mb-2.5 left-1/2 -translate-x-1/2` itd.), strzałka jest wewnętrznym `<span class="tooltip-arrow ...">`, a wyzwalacz ma `aria-describedby`.
- **Stan w Astro/Vue (aktualny):** `Tooltip.astro` pomija `.tooltip-popup` i klasy pozycjonujące (tooltip jest stale widoczny w przepływie dokumentu), a `arrowClass` nakładane jest na kontener zamiast na wewnętrzny `<span>`.
- **Planowana poprawka:** Dodać `tooltip-popup`, mapę klas pozycjonujących, wewnętrzny `<span class="tooltip-arrow ...">` oraz `aria-describedby`.

#### [DIFF-PRG-01] Wyrównanie etykiety procentowej w `ProgressBar.astro` i rozmiary w `ProgressCircle.astro`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/progress-indicators.html` (linie 35–36), `base-components/progress-indicators.circles.html` (linie 32–36)
- **Pliki w Astro/CSS:** `src/components/base/ProgressBar.astro` (linie 21–41), `src/components/base/ProgressCircle.astro` (linie 19–21, 35–72)
- **Stan w HTML (oczekiwany):** W `ProgressBar` dla `bottom` etykieta ma `self-end`. W `ProgressCircle` rozmiary/grubości to `xxs: 64/6`, `xs: 128/12`, `sm: 160/14`, `md: 192/16`, `lg: 224/18`.
- **Stan w Astro/Vue (aktualny):** `ProgressBar` pomija `self-end` i zostawia `flex-1` w trybie pionowym; `ProgressCircle` ma zawyżone wymiary i brak grubości `14`/`18`.
- **Planowana poprawka:** Poprawić klasy w `ProgressBar.astro` oraz zaktualizować mapę `dims` i `stroke` w `ProgressCircle.astro`.

#### [DIFF-VID-01] `VideoPlayer.vue` nie renderuje elementu `<video>`, ignoruje prop `size` oraz brakuje w nim `.video-scrubber` i przycisku Fullscreen
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `base-components/video-players.html` (linie 34–52)
- **Pliki w Astro/CSS:** `src/components/base/VideoPlayer.vue` (linie 4–115), `src/styles/components/media-assets.css` (linie 5–94)
- **Stan w HTML (oczekiwany):** Odtwarzacz używa `<video class="video-player-img">`, skaluje pasek sterowania zależnie od `size`, używa `.video-scrubber` + `.video-scrubber-fill` oraz zawiera przycisk Fullscreen.
- **Stan w Astro/Vue (aktualny):** `VideoPlayer.vue` renderuje statyczne tło bez `<video>`, ignoruje `size`, używa surowego `<input type="range">` i nie ma przycisku Fullscreen.
- **Planowana poprawka:** Dodać opcjonalne `src`/`poster` z `<video>`, obsługę `size` (`sm`/`md`/`lg`), `.video-scrubber` oraz przycisk Fullscreen.

---

## 2. `application-components/`

#### [DIFF-APP-01] Alert: kolorowane tła i brak wariantu z ikoną modern / pierścieniami koncentrycznymi
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/alerts.html` (linie 38–165)
- **Pliki w Astro/CSS:** `src/components/application/Alert.astro` (linie 35–66)
- **Stan w HTML (oczekiwany):** Karty floating mają `bg-white border-neutral-300`, tytuł `text-sm font-semibold text-neutral-700`, opis `text-sm text-neutral-600`, kontener ikony modern (`size-10 rounded-lg border border-neutral-300 bg-white shadow-xs-skeuomorphic`) dla `default` oraz dwa koncentryczne pierścienie dla `brand`/`gray`/`error`/`warning`/`success`.
- **Stan w Astro/Vue (aktualny):** `Alert.astro` stosuje kolorowane tła (`bg-brand-50` itd.), `opacity-90` na opisie i brak ramki skeuomorficznej / pierścieni wokół ikony.
- **Planowana poprawka:** Zaktualizować style kart w `Alert.astro` na `bg-white border-neutral-300` i dodać kontener skeuomorficzny / koncentryczne pierścienie.

#### [DIFF-APP-02] Alert: brak wariantu full-width oraz rozbieżność `role` dla `warning`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/alerts.html` (linie 124, 306–446)
- **Pliki w Astro/CSS:** `src/components/application/Alert.astro` (linie 6–14, 53–59)
- **Stan w HTML (oczekiwany):** Wsparcie wariantu `full-width` oraz `role="status"` dla `warning` (`role="alert"` tylko dla `error`).
- **Stan w Astro/Vue (aktualny):** Brak wariantu `full-width` i `role="alert"` przypisane również dla `warning`.
- **Planowana poprawka:** Dodać prop `layout?: "floating" | "full-width"` i ograniczyć `role="alert"` do `variant === "error"`.

#### [DIFF-APP-03] InlineCTA: niezgodna struktura DOM i brak 7 referencyjnych wariantów
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/inline-ctas.html` (linie 38–378)
- **Pliki w Astro/CSS:** `src/components/application/InlineCTA.astro` (linie 6–49), `src/pages/application-components/inline-ctas.astro` (linie 15–35)
- **Stan w HTML (oczekiwany):** 7 układów kart: announcement (z miniaturą i prosty), email subscribe (z etykietą i ikoną), plan card, feature list, payment method oraz latest receipt.
- **Stan w Astro/Vue (aktualny):** `InlineCTA.astro` renderuje jeden generyczny układ poziomy, a `inline-ctas.astro` pomija kluczowe warianty.
- **Planowana poprawka:** Rozbudować `InlineCTA.astro` o dedykowane warianty z `inline-ctas.html` i uzupełnić przykłady w `inline-ctas.astro`.

#### [DIFF-APP-04] EmptyState: wymuszone obramowanie karty, `<BackgroundPattern>` w wariancie modern i brak wariantów `rings` / `folder`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/empty-states.html` (linie 40–369)
- **Pliki w Astro/CSS:** `src/components/application/EmptyState.astro` (linie 6–48), `src/pages/application-components/empty-states.astro` (linie 16–22)
- **Stan w HTML (oczekiwany):** Trzy warianty (`modern`, `rings`, `folder`) i skalowanie ikony/typografii/przycisków wg `size` (`sm`/`md`/`lg`). Wariant `modern` nie ma wzoru tła w pierścienie ani obramowania karty.
- **Stan w Astro/Vue (aktualny):** Zawsze renderuje obramowaną kartę z `<BackgroundPattern name="circles-md" />`, brak `rings` i `folder`, `size` zmienia tylko padding.
- **Planowana poprawka:** Dodać `variant?: "modern" | "rings" | "folder"`, usunąć domyślny `<BackgroundPattern>` z `modern`, wyskalować elementy wg `size` i uzupełnić `empty-states.astro`.

#### [DIFF-APP-05] LoadingIndicator: warianty `line` i `circle` są identyczne, a `dots` nie używa `.loading-dots-pulse`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/loading-indicators.html` (linie 41–173)
- **Pliki w Astro/CSS:** `src/components/application/LoadingIndicator.astro` (linie 16–45), `src/styles/components/feedback.css` (linie 209–230), `src/pages/application-components/loading-indicators.astro` (linie 14–18)
- **Stan w HTML (oczekiwany):** Odrębne SVG dla `line` (`stroke-dasharray="26 74"` na torze `neutral-100`), `circle` (`stroke-dasharray="72 28"` bez toru) i `dots` (12 kropek SVG z `.loading-dots-pulse`), ze skalowaniem `stroke-width` i etykiety wg `size`.
- **Stan w Astro/Vue (aktualny):** `line` i `circle` są identyczne, `dots` to 3 poziome spany z `animate-pulse` zamiast `.loading-dots-pulse`.
- **Planowana poprawka:** Rozdzielić SVG dla wszystkich 3 wariantów, użyć `.loading-dots-pulse`, wyskalować grubości i uzupełnić `loading-indicators.astro`.

#### [DIFF-APP-06] Breadcrumbs: rozbieżne rozmiary ikon, kolory linków/current oraz brak gęstości `compact`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/breadcrumbs.html` (linie 41–144)
- **Pliki w Astro/CSS:** `src/components/application/Breadcrumbs.astro` (linie 27–57), `src/styles/components/navigation.css` (linie 95–152)
- **Stan w HTML (oczekiwany):** Ikona Home ma `size-5`, chevron `size-4 text-neutral-300`, linki `font-semibold text-neutral-500`, current `button` `bg-neutral-50 text-neutral-700`, obsługa gęstości `default`/`compact`.
- **Stan w Astro/Vue (aktualny):** Ikony mają `size="xs"` (`size-3.5`), `.breadcrumb-link` zawsze ma padding i hover tło, `.breadcrumb-current-button` ma `bg-neutral-100`.
- **Planowana poprawka:** Dostosować rozmiary ikon, rozdzielić style dla `text` i `button`, poprawić kolory i dodać prop `density?: "default" | "compact"`.

#### [DIFF-APP-07] Tabs: brak rozróżnienia stylów `button-white` / `button-minimal` / `button-gray`, błędny kierunek `underline` w pionie i brak rozmiaru `sm`/`md`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/tabs.horizontal.html` (linie 44–499), `application-components/tabs.vertical.html` (linie 38–359)
- **Pliki w Astro/CSS:** `src/components/application/Tabs.vue` (linie 11–94), `src/styles/components/navigation.css` (linie 6–90), `src/pages/application-components/tabs.astro` (linie 21–30)
- **Stan w HTML (oczekiwany):** Poprawne klasy dla `button-gray`, `button-white`, `button-minimal`, wariant pionowy `underline` z lewą krawędzią (`border-l-2 border-brand-600`) oraz rozmiary `sm` i `md`.
- **Stan w Astro/Vue (aktualny):** `Tabs.vue` obsługuje tylko `underline` i `button-gray`, brakuje stylów `button-white`/`button-minimal`, pionowy `underline` ma dolne obramowanie, brak `size`.
- **Planowana poprawka:** Dodać klasy dla wszystkich 4 wariantów i kierunku pionowego w `navigation.css` i `Tabs.vue`, dodać `size` i uzupełnić `tabs.astro`.

#### [DIFF-APP-08] Pagination: niezaimplementowany wariant `button-group`, mieszany styl `card`/`page` i rozbieżne wskaźniki karuzeli
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/pagination.html` (linie 44–340), `application-components/pagination.carousels.html` (linie 32–134)
- **Pliki w Astro/CSS:** `src/components/application/Pagination.vue` (linie 5–116), `src/styles/components/navigation.css` (linie 157–194), `src/pages/application-components/pagination.astro` (linie 15–36)
- **Stan w HTML (oczekiwany):** Osobne układy `page`, `card` (`rounded-xl border`), `minimal` (karta) oraz `button-group` (`.btn-group.btn-group-sm`), aktywna strona `bg-neutral-50 text-neutral-700`, wskaźniki karuzeli `bg-brand-700` + `bg-neutral-200/300`.
- **Stan w Astro/Vue (aktualny):** `button-group` wpada w `v-else` i renderuje `card`; `card` i `minimal` nie mają obramowania karty; aktywna strona ma `bg-brand-50`; wskaźniki karuzeli mają inne kolory.
- **Planowana poprawka:** Zaimplementować `button-group`, poprawić obramowanie karty dla `card`/`minimal`, ujednolicić kolory aktywnej strony i wskaźniki karuzeli.

#### [DIFF-APP-09] AppHeader: brak przycisku Settings, wyszukiwania ikonowego/sub-nawigacji oraz triggera menu mobilnego
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/application-navigation.header.html` (linie 37–240)
- **Pliki w Astro/CSS:** `src/components/application/AppHeader.astro` (linie 26–64), `src/styles/components/navigation.css` (linie 240–250)
- **Stan w HTML (oczekiwany):** `px-8 h-18`, aktywny link `bg-neutral-50 text-neutral-900`, przyciski ikonowe Search, Settings, Notifications, opcjonalna sub-nawigacja i przycisk menu mobilnego.
- **Stan w Astro/Vue (aktualny):** `px-6 py-3`, brak przycisku Settings, sub-nawigacji i menu mobilnego.
- **Planowana poprawka:** Wyrównać padding/wysokość i kolory `.nav-item-header`, dodać przycisk Settings oraz opcjonalny slot/prop dla sub-nawigacji i mobilnego menu.

#### [DIFF-APP-10] AppSidebar: rozbieżna szerokość, rozmiar ikon, kolor stanu aktywnego i brak akcji w karcie "Used space"
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/application-navigation.sidebar.html` (linie 37–126)
- **Pliki w Astro/CSS:** `src/components/application/AppSidebar.astro` (linie 24–64), `src/styles/components/navigation.css` (linie 199–232)
- **Stan w HTML (oczekiwany):** `w-[296px] rounded-xl`, ikony `size-5` (`md`), aktywny link `bg-neutral-50 text-neutral-900`, karta `Used space` z `x-close`, `Dismiss` i `Upgrade plan`, stopka w obramowanej karcie.
- **Stan w Astro/Vue (aktualny):** `w-72 rounded-2xl`, ikony `size="sm"`, aktywny link `bg-neutral-100`, brak akcji w `Used space` i brak ramki karty w stopce.
- **Planowana poprawka:** Skorygować szerokość/radius, rozmiar ikon, tło aktywnego linku oraz uzupełnić kartę `Used space` i stopkę.

#### [DIFF-APP-11] PageHeader: niezgodny gradient i wysokość banera, rozmiar nakładanego awatara i brak linii dolnej / `⌘K`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/page-headers.html` (linie 35–415)
- **Pliki w Astro/CSS:** `src/components/application/PageHeader.astro` (linie 32–64)
- **Stan w HTML (oczekiwany):** Baner `h-44 rounded-xl bg-gradient-to-tr from-sky-200 via-indigo-200 to-pink-200`, nakładany awatar `size-36` (`-mt-12`), `pb-5 border-b border-neutral-200`, przyciski `sm`, search z `⌘K`, opcja `centered`.
- **Stan w Astro/Vue (aktualny):** `h-32 rounded-2xl`, awatar `size="xl"` (`-mt-10`), brak dolnej krawędzi, przyciski `md`, brak `⌘K` i wariantu `centered`.
- **Planowana poprawka:** Dopasować styl banera, rozmiar awatara, dolną krawędź, rozmiar przycisków i dodać opcję `centered`.

#### [DIFF-APP-12] SectionHeader: większy nagłówek i przyciski, brak menu `dots-vertical`, trybu `button-group` oraz zakładek
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/section-headers.html` (linie 38–378)
- **Pliki w Astro/CSS:** `src/components/application/SectionHeader.astro` (linie 5–34)
- **Stan w HTML (oczekiwany):** Tytuł `text-base font-semibold`, przyciski `btn-sm`, menu `dots-vertical`, opcjonalna grupa czasu i zakładki.
- **Stan w Astro/Vue (aktualny):** `heading-xs`, przyciski `size="md"`, brak menu `dots-vertical`, grupy czasu i zakładek.
- **Planowana poprawka:** Zmienić rozmiar przycisków na `sm`, dodać opcjonalne menu `dots-vertical`, `timeframeGroup` i slot/prop na zakładki.

#### [DIFF-APP-13] SectionFooter: brak przycisku `Custom` w grupie czasu, `showTimeframe` wyklucza `Learn more`, inne rozmiary przycisków
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/section-footers.html` (linie 37–206)
- **Pliki w Astro/CSS:** `src/components/application/SectionFooter.astro` (linie 24–53)
- **Stan w HTML (oczekiwany):** 4 przyciski w grupie czasu (`+ Custom`), równoległe renderowanie `showTimeframe` i `Learn more` (bez ikony `help-circle`), przyciski `btn-sm`.
- **Stan w Astro/Vue (aktualny):** Tylko 3 przyciski, operator trójargumentowy wyklucza `Learn more`, ikona `help-circle`, przyciski `size="md"`.
- **Planowana poprawka:** Dodać `Custom`, umożliwić równoległe renderowanie `showTimeframe` i `linkLabel`, usunąć ikonę z `Learn more` i zmienić przyciski na `sm`.

#### [DIFF-APP-14] CardHeader: zły wariant i kolor odznaki (`modern` brand pill z kropką zamiast `square modern`) oraz rozmiar tytułu
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/card-headers.html` (linie 37–150)
- **Pliki w Astro/CSS:** `src/components/application/CardHeader.astro` (linie 28–52)
- **Stan w HTML (oczekiwany):** Tytuł `text-base font-semibold`, odznaka `badge badge-square badge-sm badge-modern`, wyrównanie `items-start`, odstęp `gap-4`.
- **Stan w Astro/Vue (aktualny):** Tytuł `text-lg`, odznaka `variant="modern" color="brand" dot`, `items-center`, `gap-2`.
- **Planowana poprawka:** Zmienić tytuł na `text-base`, odznakę na `variant="modern" color="gray" size="sm"`, wyrównać do `items-start` i użyć `gap-4`.

#### [DIFF-APP-15] ContentDivider: brak wariantów `Title`, `Button · Icon only` i `Button group`, obecność nieistniejącego `badgeText`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/content-dividers.html` (linie 38–111)
- **Pliki w Astro/CSS:** `src/components/application/ContentDivider.astro` (linie 5–26), `src/pages/application-components/content-dividers.astro` (linie 15–17)
- **Stan w HTML (oczekiwany):** 6 wariantów z `gap-2`: `Title`, `Label`, `Button`, `Button · Icon only`, `Button group · Text`, `Button group · Icon`.
- **Stan w Astro/Vue (aktualny):** `gap-3`, tylko `label`, `buttonLabel` i `badgeText`.
- **Planowana poprawka:** Dodać obsługę `title`, `iconOnly` i `buttonGroup` w `ContentDivider.astro` oraz zaktualizować `content-dividers.astro`.

#### [DIFF-APP2-01] Modals: błędny wariant kolorystyczny ikony sukcesu, brak pierścienia `border-8` i układ przycisków stopki
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/modals.html` (linie 42–58, 138–155)
- **Pliki w Astro/CSS:** `src/components/application/Modal.vue` (linie 49–89)
- **Stan w HTML (oczekiwany):** Kontener `max-w-[400px]`, ikona `bg-success-100 border-8 border-success-50 text-success-600` (lub `error-*`), tytuł `text-base font-semibold`, stopka `grid grid-cols-2 gap-3` z `btn btn-lg w-full`.
- **Stan w Astro/Vue (aktualny):** `max-w-md`, ikona `bg-brand-100` bez `border-8`, tytuł `text-lg`, stopka `flex-col-reverse sm:flex-row` z `btn-md`.
- **Planowana poprawka:** Zmienić szerokość, dodać pierścień `border-8` i kolory `success-*`/`error-*`, tytuł `text-base` oraz stopkę `grid grid-cols-2 gap-3` z `btn-lg w-full`.

#### [DIFF-APP2-02] SlideoutMenu: niespójny rozmiar przycisku zamknięcia, obramowanie nagłówka i padding stopki
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/slideout-menus.html` (linie 52, 73, 1212–1217, 1261)
- **Pliki w Astro/CSS:** `src/components/application/SlideoutMenu.vue` (linie 45, 50, 59)
- **Stan w HTML (oczekiwany):** Nagłówek `p-6 pb-4 border-b border-neutral-100`, przycisk `btn-close-x-md`, stopka `px-6 py-4`.
- **Stan w Astro/Vue (aktualny):** `border-neutral-200 p-6`, `btn-close-x-sm`, `p-4`.
- **Planowana poprawka:** Ujednolicić klasy w `SlideoutMenu.vue`.

#### [DIFF-APP2-03] CommandMenu: brak ról a11y (`listbox`/`option`), brak stopki ze skrótami i nadpisanie stylów `command-dialog`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/command-menus.html` (linie 603, 612–613, 702–754)
- **Pliki w Astro/CSS:** `src/components/application/CommandMenu.vue` (linie 139, 151, 154, 157–177), `src/styles/components/overlays.css` (linie 204–219)
- **Stan w HTML (oczekiwany):** `role="listbox"`, `role="option"` + `aria-selected`, klikalny przycisk `esc`, stopka `.command-footer` ze skrótami, brak nadpisania szerokości/backdropu `.command-dialog`.
- **Stan w Astro/Vue (aktualny):** Brak ról `listbox`/`option`/`aria-selected`, statyczny `<kbd>`, brak `.command-footer`, nadmiarowe klasy na `<dialog class="command-dialog">`.
- **Planowana poprawka:** Dodać role a11y, klikalny `<button @click="close">`, `.command-footer` i oczyścić klasy `<dialog>`.

#### [DIFF-APP2-04] Table, ActivityFeed, Messaging, Calendar: błędne użycie `.input-control` bezpośrednio na `<input>` oraz klasy `is-selected` zamiast `is-active`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/tables.empty.html` (linie 41–51), `application-components/calendar.html` (linia 54)
- **Pliki w Astro/CSS:** `src/components/application/Table.vue` (linie 60, 67–73), `src/components/application/ActivityFeed.vue` (linia 104), `src/components/application/Messaging.vue` (linia 93), `src/components/application/Calendar.vue` (linie 39, 65), `src/components/application/Charts.vue` (linia 37), `src/styles/components/buttons.css` (linia 623)
- **Stan w HTML (oczekiwany):** `<div class="input-control input-sm px-2.5 gap-2">` (lub `input-md px-3.5`) owijający `<input class="input-native" />`; aktywny przycisk grupy ma `is-active`.
- **Stan w Astro/Vue (aktualny):** `input-control` jest bezpośrednio na `<input>` (brak paddingów i `input-native`), a `Table.vue`, `Calendar.vue` i `Charts.vue` używają `is-selected` zamiast `is-active`.
- **Planowana poprawka:** Opakować `<input class="input-native">` w `<div class="input-control ...">` oraz zamienić `is-selected` na `is-active`.

#### [DIFF-APP2-05] Table: brak stanu pustego (empty state) przy filtrowaniu i rozbieżność promienia kontenera
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/tables.html` (linia 34), `application-components/tables.empty.html` (linie 59–74)
- **Pliki w Astro/CSS:** `src/components/application/Table.vue` (linie 48, 105–143)
- **Stan w HTML (oczekiwany):** Karta `rounded-xl` oraz empty state z przyciskiem czyszczenia filtrów przy braku wyników.
- **Stan w Astro/Vue (aktualny):** `rounded-2xl` oraz puste `<tbody>` przy braku wyników.
- **Planowana poprawka:** Zmienić `rounded-2xl` na `rounded-xl` i dodać wiersz `v-if="filteredRows.length === 0"` z przyciskiem resetu filtrów.

#### [DIFF-APP2-06] TreeView: brak wykorzystania linii łączących (`data-tree-rich` / `data-tree-guide`) z `data-display.css`
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/tree-views.html` (linie 208–241)
- **Pliki w Astro/CSS:** `src/components/application/TreeView.vue` (linie 41–72), `src/styles/components/data-display.css` (linie 4–47)
- **Stan w HTML (oczekiwany):** Atrybuty `data-tree-rich="true"`, `data-tree-size="sm"`, `data-tree-item`, `data-tree-row`, `data-tree-guide="line" | "branch"` oraz `aria-selected`.
- **Stan w Astro/Vue (aktualny):** Zwykłe `border-l border-neutral-200 pl-3` i brak `aria-selected`.
- **Planowana poprawka:** Zintegrować `TreeView.vue` z `data-tree-rich="true"`, `data-tree-guide` i `aria-selected`.

#### [DIFF-APP2-07] CodeSnippet: ciemny motyw zamiast jasnego układu z bocznym gutterem i przyciskiem rozwijania
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/code-snippets.html` (linie 31–88)
- **Pliki w Astro/CSS:** `src/components/application/CodeSnippet.astro` (linie 21–48), `src/styles/components/data-display.css` (linie 118–142)
- **Stan w HTML (oczekiwany):** Jasne tło (`bg-white border border-neutral-200 rounded-xl`), boczny gutter numeracji linii, pływający toolbar z przyciskami `expand` i `copy`.
- **Stan w Astro/Vue (aktualny):** Ciemny blok `bg-neutral-950` z górnym nagłówkiem i bez przycisku `expand`.
- **Planowana poprawka:** Dostosować `CodeSnippet.astro` do jasnego układu z bocznym gutterem i akcjami `expand`/`copy`.

#### [DIFF-APP2-08] Metric: rozbieżność promienia karty, nieinteraktywna ikona menu i typografia wartości
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/metrics.html` (linie 43–56, 80–99)
- **Pliki w Astro/CSS:** `src/components/application/Metric.astro` (linie 28–43)
- **Stan w HTML (oczekiwany):** Karta `rounded-xl`, wartość `text-3xl font-semibold leading-9`, ikona `dots-vertical` jako `<button aria-label="Metric actions">`.
- **Stan w Astro/Vue (aktualny):** `rounded-2xl`, `heading-md`, statyczna ikona bez `<button>`.
- **Planowana poprawka:** Zmienić `rounded-2xl` na `rounded-xl`, wartość na `text-3xl font-semibold leading-9` i opakować `dots-vertical` w `<button>`.

#### [DIFF-APP2-09] ProgressSteps: brak linii łączących kroki i inny styl wskaźnika aktywnego kroku
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/progress-steps.html` (linie 38–83, 156–196)
- **Pliki w Astro/CSS:** `src/components/application/ProgressSteps.astro` (linie 24–66)
- **Stan w HTML (oczekiwany):** Linie łączące między krokami w obu orientacjach (`h-0.5` / `w-0.5`), aktywny krok z `ring-4 ring-brand-100` i opis `text-brand-600`.
- **Stan w Astro/Vue (aktualny):** Brak linii łączących, używa `focus-ring` zamiast `ring-4 ring-brand-100` i `text-neutral-600` na opisie.
- **Planowana poprawka:** Dodać linie łączące między krokami oraz poprawić pierścień i kolor opisu aktywnego kroku.

#### [DIFF-APP2-10] ActivityFeed: brak statusu online na awatarze i inny kolor wskaźnika nieprzeczytanej aktywności
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/activity-feeds.html` (linie 46–61)
- **Pliki w Astro/CSS:** `src/components/application/ActivityFeed.vue` (linie 76–94)
- **Stan w HTML (oczekiwany):** `<span class="avatar-status avatar-status-sm avatar-status-online">`, linia `w-0.5`, kropka unread `bg-success-500`.
- **Stan w Astro/Vue (aktualny):** Brak `avatar-status-online`, linia `w-px`, kropka unread `bg-brand-600`.
- **Planowana poprawka:** Dodać `avatar-status-online`, zmienić kolor unread na `bg-success-500` i linię na `w-0.5`.

#### [DIFF-APP2-11] Messaging: niezgodny wygląd dymków wiadomości (szczególnie wychodzących) i rozmiar awatara
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/messaging.html` (linie 42–67)
- **Pliki w Astro/CSS:** `src/components/application/Messaging.vue` (linie 58–75)
- **Stan w HTML (oczekiwany):** Dymek przychodzący `bg-neutral-50 border border-neutral-200`, wychodzący `bg-white border border-neutral-200` (ciemny tekst), awatar `avatar-md` ze statusem online.
- **Stan w Astro/Vue (aktualny):** Wychodzący `bg-brand-600 text-white`, przychodzący `bg-neutral-100` bez obramowania, awatar `avatar-sm` bez statusu.
- **Planowana poprawka:** Zmienić klasy dymków i rozmiar awatara ze statusem online zgodnie z `messaging.html`.

#### [DIFF-APP2-12] FileUpload: brak klasy `.file-dropzone-icon`, brak stanu `.is-complete`, ikony typu pliku i układu postępu
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/file-upload.html` (linie 40, 70–99)
- **Pliki w Astro/CSS:** `src/components/application/FileUpload.vue` (linie 51, 76–92)
- **Stan w HTML (oczekiwany):** `.file-dropzone-icon`, `.file-upload-card.is-complete`, ikona typu pliku, status `Complete`/`Uploading...` oraz procent po prawej stronie `<progress>`.
- **Stan w Astro/Vue (aktualny):** Ręczne klasy dropzone, brak `is-complete`, brak ikony typu pliku i statusu, procent nad paskiem.
- **Planowana poprawka:** Zastosować `.file-dropzone-icon`, `is-complete`, dodać ikonę pliku, status ukończenia i przenieść procent obok `<progress>`.

#### [DIFF-APP2-13] DatePicker: brak dni sąsiednich miesięcy (`is-outside`), brak podświetlenia dzisiejszego dnia (`is-today`) i rozbieżność rozmiaru kafelków
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/date-pickers.html` (linie 51, 84–88, 121)
- **Pliki w Astro/CSS:** `src/components/application/DatePicker.vue` (linie 63, 80–94), `src/styles/components/data-display.css` (linie 147–192)
- **Stan w HTML (oczekiwany):** Kafelek `size-10` (40px), cień `shadow-xl`, dni sąsiednich miesięcy z `is-outside`, bieżący dzień z `is-today`.
- **Stan w Astro/Vue (aktualny):** Kafelek `2.25rem` (36px), cień `shadow-lg`, puste `<div>` zamiast `is-outside`, brak `is-today`.
- **Planowana poprawka:** Dodać dni `is-outside`, oznaczanie `is-today`, zmienić `.calendar-day` na `2.5rem` i cień na `shadow-xl`.

#### [DIFF-APP2-14] Calendar: komponent prezentuje tylko listę kart zamiast pełnej siatki kalendarza (Miesiąc / Tydzień / Dzień)
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/calendar.html` (linie 35–160)
- **Pliki w Astro/CSS:** `src/components/application/Calendar.vue` (linie 28–70)
- **Stan w HTML (oczekiwany):** 7-kolumnowa siatka dni (`Mon`–`Sun`) z komórkami `min-h-32`, plakietkami wydarzeń, wyróżnieniem dzisiejszego dnia i działającym przełącznikiem `month`/`week`/`day`.
- **Stan w Astro/Vue (aktualny):** 3-kolumnowa siatka kart wydarzeń; `viewMode` nie zmienia układu.
- **Planowana poprawka:** Zaimplementować siatkę kalendarza i obsługę widoków `month`/`week`/`day` w `Calendar.vue`.

#### [DIFF-APP2-15] Charts: uproszczony pojedynczy pierścień gauge (zamiast 3 koncentrycznych) i 3-segmentowy wykres kołowy (zamiast 6)
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `application-components/charts.activity-gauages.html` (linie 42–50), `application-components/charts.pie-charts.html` (linie 41–52, 136–152)
- **Pliki w Astro/CSS:** `src/components/application/Charts.vue` (linie 56–88)
- **Stan w HTML (oczekiwany):** `gauge` z 3 koncentrycznymi pierścieniami i legendą; `pie` z 6 segmentami i interaktywną legendą.
- **Stan w Astro/Vue (aktualny):** `gauge` ma 1 pierścień, `pie` ma 3 statyczne segmenty.
- **Planowana poprawka:** Rozbudować `gauge` (3 pierścienie + legenda) i `pie` (6 segmentów + interaktywność) w `Charts.vue`.

---

## 3. `shared-assets/`

#### [DIFF-SHR-01] `Banner.astro`: błędna klasa `banner-default` zamiast `banner-light` oraz brak kontenera `.banner-inner`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `shared-assets/banners.html` (linie 39-40, 90-91, 191-192), `src/styles/components/feedback.css` (linie 119-144)
- **Pliki w Astro/CSS:** `src/components/shared/Banner.astro` (linie 34-61)
- **Stan w HTML (oczekiwany):** `.banner.banner-light` (lub `.banner-brand`) oraz wewnętrzny kontener `<div class="banner-inner">`.
- **Stan w Astro/Vue (aktualny):** Nadaje nieistniejącą klasę `banner-default` i pomija `.banner-inner`.
- **Planowana poprawka:** Zmienić `"banner-default"` na `"banner-light"` i owinąć zawartość `<aside>` w `<div class="banner-inner">`.

#### [DIFF-SHR-02] `Banner.astro`: warianty `theme="brand"`, `email-capture` i `slim` odbiegają od klas i układu z HTML
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `shared-assets/banners.html` (linie 93, 100, 105-108, 465-475, 494-505), `src/styles/components/feedback.css` (linie 146-203)
- **Pliki w Astro/CSS:** `src/components/shared/Banner.astro` (linie 41, 46-50, 56, 63-83)
- **Stan w HTML (oczekiwany):** Klasy `.banner-icon-brand`, `.banner-slim`, `.banner-brand-input`, `.banner-brand-secondary`, `size="sm"` w `email-capture` oraz wycentrowany układ `slim` bez przycisków akcji.
- **Stan w Astro/Vue (aktualny):** Ręczne klasy na ikonie `brand`, brak `.banner-slim`, `email-capture` używa `md` bez klas `banner-brand-*`.
- **Planowana poprawka:** Zastosować klasy `.banner-icon-brand`, `.banner-slim`, `.banner-brand-input`, `.banner-brand-secondary` i układ `slim`.

#### [DIFF-SHR-03] `BackgroundOverlay.astro`: brak klasy `.bg-overlay-default` dla wariantu `default`
- **Priorytet:** Blocker
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `shared-assets/background-overlay.html` (linia 34), `src/styles/components/overlays.css` (linie 100-112)
- **Pliki w Astro/CSS:** `src/components/shared/BackgroundOverlay.astro` (linie 12-18)
- **Stan w HTML (oczekiwany):** `bg-overlay bg-overlay-default` (`background-color: rgba(10, 10, 10, 0.7); backdrop-filter: blur(8px)`).
- **Stan w Astro/Vue (aktualny):** Mapuje `default: "bg-overlay"`, przez co wariant domyślny jest przezroczysty.
- **Planowana poprawka:** Zmienić wpis w `variantClasses` na `default: "bg-overlay bg-overlay-default"`.

#### [DIFF-SHR-04] `CreditCard.astro`: brak obsługi 8 wariantów CSS z `media-assets.css` oraz brak detali karty (NFC, SVG sieci, układ)
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `shared-assets/misc-assets.html` (linie 33-197), `src/styles/components/media-assets.css` (linie 108-165)
- **Pliki w Astro/CSS:** `src/components/shared/CreditCard.astro` (linie 2-40), `src/pages/shared-assets/misc-assets.astro` (linie 24-27)
- **Stan w HTML (oczekiwany):** 8 klas `.credit-card-*`, ikona NFC w prawym górnym rogu, dolny wiersz z właścicielem/numerem po lewej i logo SVG sieci po prawej.
- **Stan w Astro/Vue (aktualny):** 4 własne warianty Tailwinda zamiast `.credit-card-*`, brak NFC, zwykły tekst sieci w prawym górnym rogu.
- **Planowana poprawka:** Zmapować `type` na 8 klas `.credit-card-*`, dodać ikonę NFC oraz układ dolnego paska z SVG Mastercard / VISA.

#### [DIFF-SHR-05] `DeviceMockup.astro` i `ScreenMockup.astro`: niezgodne proporcje (`aspect-*`), ramki i detale obudowy
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `shared-assets/misc-assets.device-mockups.html` (linie 33-87), `shared-assets/misc-assets.screen-mockup.html` (linie 33-78)
- **Pliki w Astro/CSS:** `src/components/shared/DeviceMockup.astro` (linie 17-29), `src/components/shared/ScreenMockup.astro` (linie 19-27)
- **Stan w HTML (oczekiwany):** `ScreenMockup` z `aspect-[3/2]` / `aspect-[359/777]` i `object-top`; `DeviceMockup` z kamerą, gradientem i wycięciem podstawy MacBooka oraz `aspect-[375/812]` iPhone'a.
- **Stan w Astro/Vue (aktualny):** Brak `aspect-[3/2]`, `object-top`, kamery i podstawy MacBooka; belka głośnika w iPhone zamiast `aspect-[375/812]`.
- **Planowana poprawka:** Ujednolicić klasy ramek, proporcje `aspect-*`, `object-top` i detale obudowy.

---

## 4. `marketing-components/`

#### [DIFF-MKT-01] `BlogCard.astro`: błędny padding wariantu `bordered`, brak `BadgeGroup` i niezgodny styl tagów
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `marketing-components/blog-sections/blog-cards.html` (linie 35-61, 105-109, 204-228, 268-272)
- **Pliki w Astro/CSS:** `src/components/marketing/BlogCard.astro` (linie 36-83)
- **Stan w HTML (oczekiwany):** `bordered` z obrazkiem full-bleed (`border-b border-neutral-200`) i `p-6` na treści; kategoria + czas czytania w `BadgeGroup`; tagi jako `Badge` (`pill` `sm`).
- **Stan w Astro/Vue (aktualny):** `p-5` na całym `<article>`, luźny `<Badge>` + `<span>` zamiast `BadgeGroup`, `<Tag>` zamiast `<Badge>`.
- **Planowana poprawka:** Przenieść `p-6` do kontenera treści w `bordered`, użyć `BadgeGroup` oraz `Badge` (`pill` `sm`) dla tagów.

#### [DIFF-MKT-02] `BlogPageHeader.astro`: błędny komponent eyebrow, zduplikowany `Select` kategorii zamiast sortowania oraz brak interaktywności filtrów
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `marketing-components/blog-sections/blog-page-headers.html` (linie 35-39, 67-84)
- **Pliki w Astro/CSS:** `src/components/marketing/BlogPageHeader.astro` (linie 25-64)
- **Stan w HTML (oczekiwany):** Eyebrow tekstowy `text-base font-semibold text-brand-700`, zakładki `role="tablist"`/`role="tab"` z aktywnym stanem i `<select>` sortowania (`Most recent`, `Most popular`, `Oldest first`).
- **Stan w Astro/Vue (aktualny):** Eyebrow jako `<Badge>`, brak `tablist`/`tab` i skryptu aktywnego filtra, `Select` powiela kategorie.
- **Planowana poprawka:** Zmienić eyebrow na tekst, użyć opcji sortowania w `Select` i dodać obsługę stanu aktywnego zakładek kategorii.

#### [DIFF-MKT-03] `BlogSection.astro`: brakujący `eyebrow`, inny rozmiar/ikona przycisku CTA i wyrównanie nagłówka
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `marketing-components/blog-sections/blog-sections.html` (linie 34-41)
- **Pliki w Astro/CSS:** `src/components/marketing/BlogSection.astro` (linie 37-43)
- **Stan w HTML (oczekiwany):** `items-start`, eyebrow `"Our blog"`, przycisk `size="xl"` bez ikony strzałki.
- **Stan w Astro/Vue (aktualny):** Brak `eyebrow`, `items-end`, przycisk `size="lg"` z `trailingIcon`.
- **Planowana poprawka:** Dodać prop `eyebrow`, zmienić `items-end` na `items-start` i `Button` na `size="xl"` bez ikony.

---

## 5. `foundations/`

#### [DIFF-FND-01] `src/pages/foundations/icons.astro`: brak skryptu kopiowania nazwy ikony po kliknięciu w kartę
- **Priorytet:** Major
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `foundations/icons.html`
- **Pliki w Astro/CSS:** `src/pages/foundations/icons.astro` (linie 51-59, 74-91)
- **Stan w HTML (oczekiwany):** Kliknięcie karty ikony kopiuje jej nazwę do schowka i pokazuje wizualne potwierdzenie.
- **Stan w Astro/Vue (aktualny):** Skrypt obsługuje wyłącznie wyszukiwanie `#icon-search`.
- **Planowana poprawka:** Dodać obsługę kliknięcia `[data-icon-card]` z `navigator.clipboard.writeText(...)` i komunikatem potwierdzenia.

#### [DIFF-FND-02] `Icon.vue`: brak obsługi `source="misc"` oraz sztywne `viewBox="0 0 24 24"` i `fill="none"`
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `src/components/foundations/Icon.astro` (linie 6, 31-47), `src/icons.js` (linie 15-24)
- **Pliki w Astro/CSS:** `src/components/foundations/Icon.vue` (linie 4-9, 39-66)
- **Stan w HTML (oczekiwany):** Wsparcie `source?: "foundations" | "misc"` oraz zachowanie oryginalnych atrybutów `<svg>` (`viewBox`).
- **Stan w Astro/Vue (aktualny):** Obsługuje wyłącznie `foundations` i ma na sztywno `viewBox="0 0 24 24" fill="none"`.
- **Planowana poprawka:** Dodać prop `source` z obsługą `misc` i dynamicznie odczytywać `viewBox` z pliku SVG.

#### [DIFF-FND-03] `src/pages/foundations/effect-styles.astro`: brakujący 7. wariant focus ringa (`focus-ring-error-shadow-xs-skeuomorphic`)
- **Priorytet:** Minor
- **Status:** `[x] Naprawione`
- **Plik referencyjny HTML:** `foundations/effect-styles.focus_rings.html` (linia 71), `src/styles/main.css` (linia 61)
- **Pliki w Astro/CSS:** `src/pages/foundations/effect-styles.astro` (linie 21-28)
- **Stan w HTML (oczekiwany):** 7 wariantów focus ringów, w tym `focus-ring-error-shadow-xs-skeuomorphic`.
- **Stan w Astro/Vue (aktualny):** Tablica `focusRings` ma tylko 6 pozycji.
- **Planowana poprawka:** Dodać `focus-ring-error-shadow-xs-skeuomorphic` do tablicy `focusRings` w `effect-styles.astro`.
