# Reguła komponentów Tailwind (`@layer components`) dla Base Components

Wszystkie elementy z warstwy **Base Components** (`base-components/*.html`) muszą być zaimplementowane jako gotowe, reużywalne klasy komponentowe Tailwind CSS w warstwie `@layer components` (w `src/styles/components.css`, importowanym przez `src/styles/main.css`).

## Zasady

1. **Definicje w `@layer components`**
   - Każdy komponent z `Base Components` (np. `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-md`, `.btn-social`, `.btn-store`, `.btn-close-x`, `.btn-utility`) musi mieć swoją definicję w `src/styles/components.css` wewnątrz `@layer components { ... }`.
   - Style muszą korzystać z tokenów zdefiniowanych w `src/styles/theme.css` (`--color-*`, `--shadow-*`, `--radius-*`, `--text-*`).

2. **Pełna interaktywność w klasie komponentu**
   - Klasa wariantowa komponentu musi zawierać wszystkie stany interaktywne (`:hover:not(:disabled)`, `:focus-visible`, `:active:not(:disabled)`, `:disabled`), aby gotowy komponent działał od razu po użyciu samej klasy (np. `class="btn btn-md btn-primary"`).
   - Dla statycznych macierzy prezentacyjnych można dodatkowo wspierać klasy podglądu stanów (np. `.is-hover`, `.is-focused`), współdzielące te same reguły co stany natywne.

3. **Czysty HTML w `base-components/*.html`**
   - W plikach w `base-components/` należy używać zdefiniowanych klas z `@layer components` zamiast powielania długich ciągów klas użytkowych (utility classes) na każdym elemencie.
   - Nowe komponenty dodawane do `Base Components` muszą w pierwszej kolejności otrzymać swoje klasy w `src/styles/components.css`.
