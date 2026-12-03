# Poprawione kadry do wygenerowania (z `data/plan.json`)

Zapisane wymagania geometryczne (do wygenerowania po resecie limitu `gemini-3.1-flash-image` o godz. **00:30**):

- **Zostaje (poprawne):** `assets/wizualizacje/plan_02_szafa_i_sofa.jpg`
- **Ściany:** Piaskowy Beż (`#DDD3C3`), sufit i listwy białe, kuchnia bez zmian (otwarte przejście).
- **Rzut 2D — zawsze w załączniku:** do każdego promptu dołącz `assets/rzut_2d.png` (eksport z Planera 2D, przycisk „🖼️ PNG”). Układ mebli na obrazie musi zgadzać się z rzutem.

## 1. `plan_01_widok_glowny.jpg` (baza: `02_pokoj_widok_na_okno.jpg`)
- **Łóżko białe metalowe Sumatra (`96 × 208 cm`)**: ustawione **WZDŁUŻ OKNA** — długi ozdobny bok `208 cm` równolegle do ściany z oknem i grzejnikiem, od prawego rogu przy oknie w lewo (`y = 5..213`), z wolnym przejściem po lewej przy wejściu do kuchni.
- **Wieża dla kotów (`180 cm`)**: stoi na podłodze przy słupku po prawej (`x = 185, y = 30`), oddziela strefę łóżka od narożnika.
- **Narożnik oliwkowy PERA (lewy)** + kremowy dywan + biały stolik **IKEA LACK (`55×55`)**: w prawym bliższym planie, przodem w stronę ściany z TV.
- **Lewa ściana (`185 cm`)**: zawieszony **TV 55"**, pod nim biały stół **IKEA LINNMON/ADILS (`100×60`)** i po bokach **2 białe krzesła sosnowe ze szczebelkami**.

## 2. `plan_03_kacik_lozko_wieza.jpg` (ujęcie na strefę okna)
- Zbliżenie z okolic wejścia do kuchni na białe łóżko metalowe **Sumatra** ustawione **wzdłuż ściany z oknem** (pod oknem i grzejnikiem), z wysoką wieżą dla kotów przy słupku i widocznym fragmentem oliwkowego narożnika **PERA** po prawej.

## 3. `plan_04_sciana_tv_i_kuchnia.jpg` (ujęcie ze strefy narożnika na ścianę TV)
- Szerszy kadr zza/znad oliwkowego narożnika **PERA** (wyraźnie widoczna krawędź narożnika PERA na pierwszym planie, żeby biały stolik **IKEA LACK** miał właściwą perspektywę i punkt odniesienia!).
- Na wprost ściana `185 cm` (Piaskowy Beż) z zawieszonym **TV 55"**, pod nim biały stół **IKEA LINNMON/ADILS** i **2 białe krzesła ze szczebelkami**, po prawej otwarte wejście do kuchni, po lewej przejście do przedpokoju.

## Aktualizacja 2026-12-03 — nowe meble (KORGMOTT, VIDJA, GLADOM, FEJKA, szafka na kuwetę, półki dla kota)

agy przyjmuje maks. **3 obrazy referencyjne** na wywołanie: zdjęcie bazowe + `rzut_2d.png` + kolaż produktów z literami A–F.

- `plan_01_widok_glowny_v2.jpg` — edycja Planu 1: zasłony, szafka na kuwetę w rogu przy kuchni, FEJKA, VIDJA, GLADOM, półki dla kota na ścianie nad narożnikiem.
- `plan_03_kacik_lozko_wieza_v2.jpg` — edycja Planu 3: zasłony, zapalona VIDJA, GLADOM z kubkiem, FEJKA przy rurach.
- `plan_05_polki_dla_kota.jpg` — nowy kadr na ścianę ze słupkiem: wieża + schodki z półek nad narożnikiem (poglądowo: narożnik wyszedł mniejszy niż PERA, brak słupka).
