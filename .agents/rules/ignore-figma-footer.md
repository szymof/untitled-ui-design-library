---
trigger: always_on
---

# Zasada pomijania stopek Untitled UI z Figmy

W eksportach HTML z Figmy dla `UNTILTED_HTML` **nie przenosimy ani nie zostawiamy** stopki promocyjnej z tekstem:
`The ultimate Figma UI kit and React component library` / `© 2026 Untitled UI • ...`.

- Podczas czyszczenia lub adaptacji nowych plików z Figma to Code należy usuwać cały blok kontenera tej stopki.
- W docelowym wyglądzie podglądu oraz w refaktoryzowanych komponentach stopka ta jest całkowicie pomijana.
