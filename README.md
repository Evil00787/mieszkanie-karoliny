# Mieszkanie Karoliny — Katalog Mebli & Planer 2D

Projekt aranżacji mieszkania **bez remontu** (malowanie ścian, dobór mebli, decyzja o drzwiach do kuchni; kuchnia zostaje bez zmian, biurko znika).

**Strona:** https://evil00787.github.io/mieszkanie-karoliny/

## Co jest na stronie

1. **📦 Katalog** — meble z wymiarami, cenami i linkami do sklepów. Gwiazdka (`★`) oznacza wybrane meble; budżet liczy się automatycznie w nagłówku.
2. **📐 Planer 2D** — rzut pokoju `547 × 348 cm` ze słupkiem (`101 × 25 cm`), oknem (`240 cm`), stałą szafą lustrzaną i otworem do kuchni (`121 cm`). Można zmieniać kolor ścian, testować warianty drzwi do kuchni i przeciągać meble.
3. **🎨 Wizualizacje** — fotorealistyczne podglądy pokoju po zmianach, zdjęcia „przed” oraz automatyczny brief do generatora obrazów.

Zmiany odwiedzających zapisują się tylko w ich przeglądarce (`localStorage`). Przycisk **↺ Projekt** przywraca wersję z repozytorium.

## Uruchomienie lokalne

```bash
python3 -m http.server 8000
```

i otwórz http://localhost:8000 (otwarcie `index.html` bezpośrednio z dysku działa, ale wtedy przeglądarka blokuje wczytanie `data/plan.json` i strona startuje z danych wbudowanych w `app.js`).

## Struktura

- `index.html`, `styles.css`, `app.js` — aplikacja (czysty HTML/CSS/JS, bez budowania)
- `data/plan.json` — **aktualny projekt**: katalog mebli, kolor ścian, układ na rzucie, lista wizualizacji
- `data/katalog.json` — starsza wersja katalogu (zapasowa)
- `data/prompty_wizualizacje.md` — opisy kadrów do wygenerowania
- `assets/mieszkanie/` — zdjęcia mieszkania i rzut
- `assets/meble/` — zdjęcia mebli
- `assets/wizualizacje/` — wygenerowane wizualizacje (Antigravity `agy`, image-generator)

## Aktualizacja projektu

Zmień układ na stronie → **💾 Zapisz JSON** → podmień `data/plan.json` → commit + push. GitHub Pages opublikuje zmiany w ciągu minuty.
