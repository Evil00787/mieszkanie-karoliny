(() => {
  const STORAGE_KEY = 'mieszkanie_karoliny_v5';

  const WALL_PRESETS = [
    { name: 'Ciepła Biel', hex: '#F4F1EA' },
    { name: 'Ciepły Kaszmir', hex: '#E6DFD5' },
    { name: 'Piaskowy Beż', hex: '#DDD3C3' },
    { name: 'Szałwia', hex: '#CFD8CE' },
    { name: 'Jasny Szary', hex: '#E1E4E6' },
    { name: 'Pudrowa Glina', hex: '#E2CFC4' },
    { name: 'Śmietankowy', hex: '#F3EBD9' },
    { name: 'Obecny Błękit', hex: '#8AB8CE' },
  ];

  const DOOR_OPTIONS = [
    {
      id: 'none',
      title: 'Brak drzwi (otwarte przejście)',
      desc: 'Więcej światła i przestrzeni; cała ściana 185 cm (od łazienki) pozostaje wolna na meble.',
    },
    {
      id: 'sliding',
      title: 'Drzwi przesuwane naścienne',
      desc: 'System na prowadnicy (np. drewno/szkło/loft). Skrzydło ~125 cm zsuwa się na ścianę łazienki — wymaga wolnego pasa ok. 12 cm przy ścianie.',
    },
    {
      id: 'folding',
      title: 'Drzwi harmonijkowe / łamane',
      desc: 'Montowane wewnątrz otworu 121 cm. Nie zabierają ściany od łazienki, ale zwężają światło przejścia o ok. 15–20 cm.',
    },
    {
      id: 'curtain',
      title: 'Zasłona / kotara na szynie sufitowej',
      desc: 'Miękkie, bezinwazyjne oddzielenie kuchni, zero kolizji z meblami, łatwy montaż bez kucia.',
    },
  ];

  const BASE_PHOTOS = [
    { src: 'assets/mieszkanie/01_rzut_mieszkania.jpg', label: 'Rzut mieszkania (wymiary)' },
    { src: 'assets/mieszkanie/02_pokoj_widok_na_okno.jpg', label: 'Pokój — widok na okno i kuchnię' },
    { src: 'assets/mieszkanie/03_pokoj_szafa_lustrzana.jpg', label: 'Pokój — szafa lustrzana i słupek' },
    { src: 'assets/mieszkanie/04_kuchnia.jpg', label: 'Kuchnia (zostaje bez zmian)' },
    { src: 'assets/mieszkanie/05_kuchnia_okno_blat.jpg', label: 'Kuchnia — okno i blat' },
    { src: 'assets/mieszkanie/06_lazienka.jpg', label: 'Łazienka' },
    { src: 'assets/mieszkanie/07_przedpokoj.jpg', label: 'Przedpokój' },
  ];

  const DEFAULT_STATE = {
    version: 3,
    projectName: 'Mieszkanie Karoliny — Projekt bez remontu',
    roomConfig: {
      wallColorName: 'Ciepły Kaszmir',
      wallColorHex: '#E6DFD5',
      kitchenDoor: 'none',
      styleNotes: 'Przytulny, jasny styl — ciepłe drewno (obecna podłoga dębowa), białe listwy, bez remontu kuchni. Zielony / oliwkowy narożnik, własne łóżko 90×200 oddzielone od szafy wysoką wieżą dla kotów (180 cm), białe stoliki IKEA.',
    },
    furniture: [
      {
        id: 'mebel-lozko-90x200',
        name: 'Łóżko metalowe białe Sumatra 90×200 cm (już posiadane)',
        category: 'Wypoczynek / Spanie',
        width: 96,
        depth: 208,
        height: 100,
        price: 0,
        color: '#F5F5F3',
        material: 'Biały metal, ozdobne gięte oparcie (typ daybed) + materac 90×200',
        url: '',
        image: 'assets/meble/lozko_metalowe_sumatra_90x200.jpg',
        selected: true,
        notes: 'Ustawione w strefie po prawej od słupka — oddzielone od szafy lustrzanej wysoką wieżą dla kotów.',
      },
      {
        id: 'mebel-wieza-koty',
        name: 'Wysoka Wieża Dla Kotów 12 Drapaków 2 Hamaki (Kaufland)',
        category: 'Inne',
        width: 70,
        depth: 50,
        height: 180,
        price: 440,
        color: '#AEB3B8',
        material: 'Jasnoszary plusz + słupki sizalowe, wys. 180 cm',
        url: 'https://www.kaufland.pl',
        image: 'assets/meble/wieza_dla_kotow_180cm.jpg',
        selected: true,
        notes: 'Podstawa 70×50 cm, wysokość 180 cm. Ustawiona między łóżkiem 90×200 a szafą lustrzaną (obrócona na 50×70 cm zostawia ponad 50 cm przejścia do szafy).',
      },
      {
        id: 'mebel-ikea-linnmon',
        name: 'IKEA LINNMON / ADILS stół biały 100×60 cm',
        category: 'Stoliki i stoły',
        width: 100,
        depth: 60,
        height: 74,
        price: 129,
        color: '#F7F7F5',
        material: 'Biały blat + białe okrągłe nogi ADILS',
        url: 'https://www.ikea.com/pl/pl/',
        image: 'assets/meble/ikea_linnmon_adils_bialy.jpg',
        selected: true,
        notes: 'Zastępuje okrągły stół — lekki, prosty biały stół jadalniany / do pracy.',
      },
      {
        id: 'mebel-ikea-lack',
        name: 'IKEA LACK stolik kawowy biały 55×55 cm',
        category: 'Stoliki i stoły',
        width: 55,
        depth: 55,
        height: 45,
        price: 40,
        color: '#FAFAFA',
        material: 'Biały mat',
        url: 'https://www.ikea.com/pl/pl/',
        image: 'assets/meble/ikea_lack_bialy_55x55.jpg',
        selected: true,
        notes: 'Kompaktowy biały stolik kawowy przed narożnikiem.',
      },
      {
        id: 'mebel-pera-oliwkowy',
        name: 'PERA Narożnik rozkładany, oliwkowy, lewy (Agata)',
        category: 'Wypoczynek / Spanie',
        width: 248,
        depth: 147,
        height: 94,
        price: 2621,
        color: '#4A5842',
        material: 'Tkanina oliwkowa zieleń, wysokie drewniane nóżki (13 cm)',
        shape: 'corner-left',
        url: 'https://www.agatameble.pl/meble/wypoczynkowe/narozniki/naroznik-rozkladany-oliwkowy-lewy-pera',
        image: 'assets/meble/naroznik_pera_oliwkowy.jpg',
        selected: true,
        notes: 'Funkcja spania DL (123×204 cm), pojemnik na pościel. Ustawiony w lewej części pokoju przy oknie i słupku.',
      },
      {
        id: 'mebel-dritto-zielony',
        name: 'DRITTO Narożnik z 2 pojemnikami, butelkowa zieleń (Agata)',
        category: 'Wypoczynek / Spanie',
        width: 238,
        depth: 140,
        height: 92,
        price: 2399,
        color: '#244D36',
        material: 'Welur butelkowa zieleń, niskie drewniane nóżki',
        shape: 'corner-right',
        url: 'https://www.agatameble.pl',
        image: 'assets/meble/naroznik_dritto_zielony.jpg',
        selected: false,
        notes: 'Uniwersalny (lewy/prawy), 2 pojemniki, większa pow. spania (137×202 cm).',
      },
      {
        id: 'mebel-naroznik-morski',
        name: 'Narożnik rozkładany morski/petrol z przeszyciami (Agata)',
        category: 'Wypoczynek / Spanie',
        width: 240,
        depth: 145,
        height: 92,
        price: 2500,
        color: '#1E5B63',
        material: 'Welur morski / petrol, pionowe przeszycia, drewniane nóżki',
        shape: 'corner-right',
        url: 'https://www.agatameble.pl',
        image: 'assets/meble/naroznik_morski_agata.jpg',
        selected: false,
        notes: 'Wymiary i cena orientacyjne — uzupełnij dokładny model po sprawdzeniu na stronie Agata Meble.',
      },
      {
        id: 'mebel-castorama-rigga-polka',
        name: 'Półka dekoracyjna Form Rigga biała 118×19 cm (Castorama)',
        category: 'Przechowywanie',
        width: 118,
        depth: 19,
        height: 2,
        price: 50,
        color: '#FFFFFF',
        material: 'Biały mat, płyta 18 mm (1180 × 190 × 18 mm)',
        url: 'https://www.castorama.pl/polka-dekoracyjna-form-rigga-18-x-190-x-1180-mm-biala/3663602763642_CAPL.prd',
        image: '',
        selected: false,
        notes: 'Wymiary 118 × 19 × 1,8 cm, ok. 49,98 zł/szt. (wsporniki osobno — pamiętaj doliczyć przy zakupie). Możesz wstawić 2 sztuki na rzut i ustawić wysokość montażu.',
      },
      {
        id: 'mebel-ikea-bergshult-polka',
        name: 'IKEA BERGSHULT / PERSHULT półka ścienna, biały 120×20 cm (392.907.01)',
        category: 'Przechowywanie',
        width: 120,
        depth: 20,
        height: 3,
        price: 95,
        color: '#FFFFFF',
        material: 'Biały mat + białe wsporniki PERSHULT (maks. obciążenie 20 kg)',
        url: 'https://www.ikea.com/pl/pl/p/bergshult-pershult-polka-scienna-bialy-bialy-s39290701/',
        image: '',
        selected: true,
        notes: 'Wymiary 120 × 20 × 2,5 cm, ok. 95 zł/szt. Świetna nad TV, nad łóżkiem lub w parze (użyj "+ Dodaj" lub "➕ Duplikuj" na rzucie i ustaw wysokość montażu).',
      },
      {
        id: 'mebel-ikea-lack-polka',
        name: 'IKEA LACK półka ścienna, biały 190×26 cm (502.821.82)',
        category: 'Przechowywanie',
        width: 190,
        depth: 26,
        height: 5,
        price: 129,
        color: '#FFFFFF',
        material: 'Biały mat, ukryte mocowania (maks. obciążenie 15 kg)',
        url: 'https://www.ikea.com/pl/pl/p/lack-polka-scienna-bialy-50282182/',
        image: '',
        selected: true,
        notes: 'Wymiary 190 × 26 × 5 cm, 129 zł/szt. Mieści się idealnie we wnęce 200 cm nad narożnikiem PERA. Możesz dodać 2 sztuki na rzut i ustawić im wysokość montażu.',
      },
      {
        id: 'mebel-krzeslo-leroy',
        name: 'Krzesło białe sosnowe ze szczebelkami (zestaw 2 szt., Leroy Merlin)',
        category: 'Stoliki i stoły',
        width: 42,
        depth: 46,
        height: 90,
        price: 499,
        color: '#F8F8F6',
        material: 'Lite drewno sosnowe malowane na biało, wysokie oparcie ze szczebelkami',
        url: 'https://www.leroymerlin.pl/produkty/zestaw-2-krzesel-do-jadalni-bialych-z-litego-drewna-sosnowego-z-wysokim-oparciem-ze-szczebelkami-krzesla-kuchenne-41-5x46x90-cm-do-salonu-68604707.html',
        image: '',
        selected: true,
        notes: 'Wymiary 41,5 × 46 × 90 cm. Cena orientacyjna za zestaw 2 szt. — wstaw 2 sztuki przy stole IKEA LINNMON.',
      },
      {
        id: 'mebel-tv-55',
        name: 'Telewizor 55" na uchwycie ściennym (np. LG / Samsung)',
        category: 'Inne',
        width: 123,
        depth: 8,
        height: 71,
        price: 1999,
        color: '#1E1E1E',
        material: 'Czarna cienka ramka, montaż na płaskim uchwycie ściennym',
        url: '',
        image: '',
        selected: true,
        notes: 'Zawieszony na ścianie 185 cm między korytarzem a kuchnią (naprzeciwko narożnika). UWAGA: wyklucza zwykłe drzwi przesuwane naścienne w stronę salonu!',
      },
      {
        id: 'mebel-dywan-1',
        name: 'Dywan tkany na płasko 160×230 (przykład)',
        category: 'Tekstylia i dodatki',
        width: 230,
        depth: 160,
        height: 2,
        price: 499,
        color: '#E5DEC9',
        material: 'Kremowo-beżowy, delikatny wzór geometryczny',
        url: '',
        image: '',
        selected: true,
        notes: 'Wydziela strefę wypoczynkową.',
      },
    ],
    placedItems: [
      { instanceId: 'inst-dywan-1', furnitureId: 'mebel-dywan-1', x: 45, y: 95, rotation: 0 },
      { instanceId: 'inst-pera-1', furnitureId: 'mebel-pera-oliwkowy', x: 15, y: 25, rotation: 0 },
      { instanceId: 'inst-lack-1', furnitureId: 'mebel-ikea-lack', x: 150, y: 145, rotation: 0 },
      { instanceId: 'inst-linnmon-1', furnitureId: 'mebel-ikea-linnmon', x: 225, y: 285, rotation: 0 },
      { instanceId: 'inst-krzeslo-1', furnitureId: 'mebel-krzeslo-leroy', x: 230, y: 242, rotation: 0 },
      { instanceId: 'inst-krzeslo-2', furnitureId: 'mebel-krzeslo-leroy', x: 280, y: 242, rotation: 0 },
      { instanceId: 'inst-lozko-1', furnitureId: 'mebel-lozko-90x200', x: 287, y: 2, rotation: 0 },
      { instanceId: 'inst-tv-1', furnitureId: 'mebel-tv-55', x: 230, y: 338, rotation: 0 },
      { instanceId: 'inst-wieza-1', furnitureId: 'mebel-wieza-koty', x: 385, y: 25, rotation: 90 },
    ],
    visualizations: [
      { src: 'assets/wizualizacje/plan_01_widok_glowny_v2.jpg', label: 'Plan 1: Widok główny na okno — łóżko Sumatra, zasłony KORGMOTT, szafka na kuwetę, palma FEJKA, stolik GLADOM, wieża i półki dla kota, narożnik PERA' },
      { src: 'assets/wizualizacje/plan_02_szafa_i_sofa.jpg', label: 'Plan 2: Widok na szafę lustrzaną, narożnik PERA, IKEA LACK i wieżę' },
      { src: 'assets/wizualizacje/plan_03_kacik_lozko_wieza_v2.jpg', label: 'Plan 3: Kącik przy oknie — łóżko Sumatra, zasłony KORGMOTT, lampa VIDJA, stolik GLADOM, palma FEJKA i wieża dla kotów' },
      { src: 'assets/wizualizacje/plan_04_sciana_tv_i_kuchnia.jpg', label: 'Plan 4: Ściana z TV, stół LINNMON i przejście do kuchni' },
      { src: 'assets/wizualizacje/plan_05_polki_dla_kota.jpg', label: 'Plan 5: Ściana ze słupkiem — wieża dla kotów i półki ścienne dla kota nad narożnikiem (poglądowo)' },
    ],
  };

  const PROJECT_URL = 'https://evil00787.github.io/mieszkanie-karoliny/';

  let state = null;
  let activeCategory = 'Wszystkie';
  let selectedInstanceId = null;
  let dragState = null;

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Uwaga: brak miejsca w localStorage — użyj "Zapisz JSON".');
    }
    updateBudget();
    renderAIBrief();
  }

  // Canonical project (data/plan.json) — source of truth for the public page,
  // the "reset" buttons and the list of generated visualizations.
  let PROJECT = null;
  const clone = (o) => JSON.parse(JSON.stringify(o));

  async function fetchProject() {
    for (const path of ['data/plan.json', 'data/katalog.json']) {
      try {
        const resp = await fetch(path, { cache: 'no-cache' });
        if (resp.ok) return await resp.json();
      } catch (_) {
        // Opened via file:// — fetch is blocked, fall through to DEFAULT_STATE
      }
    }
    return clone(DEFAULT_STATE);
  }

  async function loadInitialState() {
    PROJECT = await fetchProject();
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        state = JSON.parse(saved);
        // Merge newly added project furniture without overwriting the user's own edits / layout
        PROJECT.furniture.forEach((pf) => {
          const own = state.furniture.find((f) => f.id === pf.id);
          if (!own) {
            state.furniture.push(clone(pf));
            return;
          }
          // Photos come from the repository: fill in ones the saved copy doesn't have yet
          if (pf.thumb) own.thumb = pf.thumb;
          if (!own.image && pf.image) own.image = pf.image;
        });
        // When the project version goes up, put newly planned items on the user's plan once
        // (only furniture that isn't on their plan at all, so their own layout stays intact)
        const projectVersion = Number(PROJECT.version) || 0;
        if (projectVersion > (Number(state.projectVersion) || 0)) {
          (PROJECT.placedItems || []).forEach((pi) => {
            if (state.placedItems.some((p) => p.instanceId === pi.instanceId || p.furnitureId === pi.furnitureId)) return;
            state.placedItems.push(clone(pi));
            const own = state.furniture.find((f) => f.id === pi.furnitureId);
            const pf = PROJECT.furniture.find((f) => f.id === pi.furnitureId);
            if (own && pf) own.selected = !!pf.selected;
          });
          state.projectVersion = projectVersion;
        }
        // Visualizations are defined by the project only (they can't be added in the UI)
        state.visualizations = clone(PROJECT.visualizations || []);
        saveState();
        return;
      } catch (_) {}
    }
    state = clone(PROJECT);
    state.projectVersion = Number(PROJECT.version) || 0;
    saveState();
  }

  function resetToProject() {
    state = clone(PROJECT);
    state.projectVersion = Number(PROJECT.version) || 0;
    selectedInstanceId = null;
    saveState();
    renderAll();
  }

  function updateBudget() {
    const total = state.furniture
      .filter((f) => f.selected)
      .reduce((acc, f) => acc + (Number(f.price) || 0), 0);
    const count = state.furniture.filter((f) => f.selected).length;
    $('budgetPill').textContent = `Wybrane (${count}): ${total.toLocaleString('pl-PL')} zł`;
  }

  /* ==================== CATALOG ==================== */
  function renderCategoryPills() {
    const cats = ['Wszystkie', ...new Set(state.furniture.map((f) => f.category || 'Inne'))];
    if (!cats.includes(activeCategory)) activeCategory = 'Wszystkie';
    const wrap = $('categoryPills');
    wrap.innerHTML = '';
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = 'pill-filter' + (cat === activeCategory ? ' active' : '');
      btn.textContent = cat;
      btn.onclick = () => {
        activeCategory = cat;
        renderCategoryPills();
        renderCatalog();
      };
      wrap.appendChild(btn);
    });
  }

  function renderCatalog() {
    const query = $('searchInput').value.trim().toLowerCase();
    const onlySelected = $('onlySelectedToggle').checked;
    const grid = $('catalogGrid');
    grid.innerHTML = '';

    const filtered = state.furniture.filter((f) => {
      if (activeCategory !== 'Wszystkie' && f.category !== activeCategory) return false;
      if (onlySelected && !f.selected) return false;
      if (query) {
        const hay = `${f.name} ${f.material || ''} ${f.notes || ''} ${f.category || ''}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:36px;">
        Brak mebli spełniających kryteria. Kliknij <strong>"+ Dodaj mebel do biblioteki"</strong>, aby dodać własny mebel.
      </div>`;
      return;
    }

    // Selected items with photos first, then the rest (stable within groups)
    const rank = (f) => (f.selected ? 0 : 2) + (f.image ? 0 : 1);
    filtered.sort((a, b) => rank(a) - rank(b));

    filtered.forEach((f) => {
      const card = document.createElement('article');
      card.className = 'furniture-card' + (f.selected ? ' is-selected' : '');

      const mediaHtml = f.image
        ? `<img src="${escapeAttr(f.image)}" alt="${escapeAttr(f.name)}" />`
        : `<div class="card-placeholder">
             <div class="swatch-box" style="background:${escapeAttr(f.color || '#ccc')}"></div>
             <span>${f.width} × ${f.depth} × ${f.height || '–'} cm</span>
           </div>`;

      const priceText = f.price
        ? `${Number(f.price).toLocaleString('pl-PL')} zł`
        : /posiadan/i.test(f.name) ? 'Już jest' : 'Brak ceny';
      const linkBtn = f.url
        ? `<a href="${escapeAttr(f.url)}" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">🔗 Sklep</a>`
        : '';

      card.innerHTML = `
        <div class="card-media">
          ${mediaHtml}
          <span class="card-badge">${escapeHtml(f.category || 'Inne')}</span>
          <button class="card-star ${f.selected ? 'active' : ''}" title="Oznacz jako wybrany">${f.selected ? '★' : '☆'}</button>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <div class="card-title">${escapeHtml(f.name)}</div>
            <div class="card-price">${priceText}</div>
          </div>
          <div class="card-meta">
            <span>📏 ${f.width} × ${f.depth}${f.height ? ' × ' + f.height : ''} cm</span>
            ${f.material ? `<span>🪵 ${escapeHtml(f.material)}</span>` : ''}
          </div>
          ${f.notes ? `<div class="card-notes">${escapeHtml(f.notes)}</div>` : ''}
        </div>
        <div class="card-actions">
          <button class="btn btn-sm btn-primary btn-place">📐 Na rzut</button>
          ${linkBtn}
          <button class="btn btn-sm btn-edit">✏️ Edytuj</button>
          <button class="btn btn-sm btn-danger btn-del" style="margin-left:auto;">🗑️</button>
        </div>
      `;

      card.querySelector('.card-star').onclick = () => {
        f.selected = !f.selected;
        saveState();
        renderCatalog();
        renderMiniCatalog();
      };

      card.querySelector('.btn-place').onclick = () => {
        placeFurnitureOnPlan(f.id);
        switchTab('planner');
      };

      card.querySelector('.btn-edit').onclick = () => openModal(f);

      card.querySelector('.btn-del').onclick = () => {
        if (!confirm(`Usunąć "${f.name}" z katalogu?`)) return;
        state.furniture = state.furniture.filter((x) => x.id !== f.id);
        state.placedItems = state.placedItems.filter((p) => p.furnitureId !== f.id);
        if (selectedInstanceId && !state.placedItems.some((p) => p.instanceId === selectedInstanceId)) {
          selectedInstanceId = null;
        }
        saveState();
        renderAll();
        showToast('Usunięto mebel z biblioteki');
      };

      grid.appendChild(card);
    });
  }

  /* ==================== MODAL ADD/EDIT ==================== */
  let pendingImageData = '';

  function openModal(item = null) {
    $('modalTitle').textContent = item ? 'Edytuj mebel' : 'Dodaj mebel do biblioteki';
    $('fId').value = item ? item.id : '';
    $('fName').value = item ? item.name : '';
    $('fCategory').value = item ? item.category : 'Wypoczynek / Spanie';
    $('fPrice').value = item && item.price ? item.price : '';
    $('fWidth').value = item ? item.width : 120;
    $('fDepth').value = item ? item.depth : 60;
    $('fHeight').value = item ? item.height || 75 : 75;
    $('fShape').value = item ? item.shape || 'rect' : 'rect';
    $('fColor').value = item ? item.color || '#C9B9A6' : '#C9B9A6';
    $('fMaterial').value = item ? item.material || '' : '';
    $('fUrl').value = item ? item.url || '' : '';
    $('fNotes').value = item ? item.notes || '' : '';
    $('fSelected').checked = item ? !!item.selected : true;

    pendingImageData = item ? item.image || '' : '';
    $('fImageUrl').value = pendingImageData && !pendingImageData.startsWith('data:') ? pendingImageData : '';
    updateImagePreview(pendingImageData);

    $('furnitureModal').classList.add('open');
  }

  function closeModal() {
    $('furnitureModal').classList.remove('open');
  }

  function updateImagePreview(src) {
    const img = $('fImagePreview');
    if (src) {
      img.src = src;
      img.style.display = 'inline-block';
    } else {
      img.src = '';
      img.style.display = 'none';
    }
  }

  function handleImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 700;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        pendingImageData = canvas.toDataURL('image/jpeg', 0.82);
        $('fImageUrl').value = '';
        updateImagePreview(pendingImageData);
        showToast('Dodano zdjęcie mebla');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ==================== PLANNER 2D ==================== */
  function renderWallSwatches() {
    const wrap = $('wallSwatches');
    wrap.innerHTML = '';
    $('wallColorLabel').textContent = state.roomConfig.wallColorName;
    $('customWallColor').value = state.roomConfig.wallColorHex;
    $('customWallName').value = state.roomConfig.wallColorName;

    WALL_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wall-swatch' + (state.roomConfig.wallColorHex.toLowerCase() === p.hex.toLowerCase() ? ' active' : '');
      btn.innerHTML = `<div class="wall-swatch-color" style="background:${p.hex}"></div>${p.name}`;
      btn.onclick = () => {
        state.roomConfig.wallColorName = p.name;
        state.roomConfig.wallColorHex = p.hex;
        saveState();
        renderWallSwatches();
        renderFloorplan();
      };
      wrap.appendChild(btn);
    });
  }

  function renderDoorOptions() {
    const wrap = $('doorOptions');
    wrap.innerHTML = '';
    DOOR_OPTIONS.forEach((opt) => {
      const lbl = document.createElement('label');
      lbl.className = 'door-option' + (state.roomConfig.kitchenDoor === opt.id ? ' active' : '');
      lbl.innerHTML = `
        <input type="radio" name="kitchenDoor" value="${opt.id}" ${state.roomConfig.kitchenDoor === opt.id ? 'checked' : ''} style="margin-top:3px;" />
        <div>
          <strong>${opt.title}</strong>
          <small>${opt.desc}</small>
        </div>
      `;
      lbl.querySelector('input').onchange = () => {
        state.roomConfig.kitchenDoor = opt.id;
        saveState();
        renderDoorOptions();
        renderFloorplan();
      };
      wrap.appendChild(lbl);
    });
  }

  function renderMiniCatalog() {
    const list = $('miniCatalogList');
    list.innerHTML = '';
    state.furniture.forEach((f) => {
      const row = document.createElement('div');
      row.className = 'mini-item';
      row.innerHTML = `
        <div class="mini-item-info">
          <span class="mini-dot" style="background:${escapeAttr(f.color || '#ccc')}"></span>
          <div style="min-width:0;">
            <div class="mini-name">${escapeHtml(f.name)}</div>
            <div class="mini-dims">${f.width} × ${f.depth} cm</div>
          </div>
        </div>
        <button class="btn btn-sm">+ Dodaj</button>
      `;
      row.querySelector('button').onclick = () => placeFurnitureOnPlan(f.id);
      list.appendChild(row);
    });
  }

  function placeFurnitureOnPlan(furnitureId) {
    const f = state.furniture.find((x) => x.id === furnitureId);
    if (!f) return;
    const inst = {
      instanceId: 'inst-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      furnitureId: f.id,
      x: Math.max(10, Math.round((460 - f.width) / 2)),
      y: Math.max(30, Math.round((340 - f.depth) / 2)),
      rotation: 0,
    };
    state.placedItems.push(inst);
    selectedInstanceId = inst.instanceId;
    saveState();
    renderFloorplan();
    renderSelectedControls();
    showToast(`Dodano na plan: ${f.name}`);
  }

  function getItemDims(inst, f) {
    const rot = ((inst.rotation || 0) % 360 + 360) % 360;
    const swapped = rot === 90 || rot === 270;
    return {
      w: swapped ? Number(f.depth) : Number(f.width),
      h: swapped ? Number(f.width) : Number(f.depth),
    };
  }

  function renderSelectedControls() {
    const box = $('selectedControls');
    const inst = state.placedItems.find((p) => p.instanceId === selectedInstanceId);
    if (!inst) {
      box.innerHTML = `<span style="color:var(--text-muted);">Kliknij mebel na planie, aby go przesunąć, obrócić lub usunąć.</span>`;
      return;
    }
    const f = state.furniture.find((x) => x.id === inst.furnitureId);
    if (!f) return;
    const { w, h } = getItemDims(inst, f);
    const activeShape = inst.cornerSide || f.shape || 'rect';
    const isCorner = activeShape === 'corner-left' || activeShape === 'corner-right';
    const sideLabel = activeShape === 'corner-left' ? 'Lewy' : 'Prawy';
    const isWallMounted = /półk|polk|telewizor|tv/i.test(f.name);
    const mountZ = inst.mountHeight || (isWallMounted ? 140 : 0);

    box.innerHTML = `
      <strong>${escapeHtml(f.name)}</strong>
      <span style="color:var(--text-muted);">(${w}×${h} cm • X:${Math.round(inst.x)}, Y:${Math.round(inst.y)})</span>
      ${isWallMounted ? `<label style="display:inline-flex;align-items:center;gap:4px;font-size:0.78rem;color:var(--text-muted);">Wys. montażu:<input type="number" id="inputMountZ" value="${mountZ}" min="30" max="250" step="5" style="width:62px;padding:3px 6px;border:1px solid var(--border);border-radius:6px;font-size:0.78rem;" />cm</label>` : ''}
      <button class="btn btn-sm" id="btnRotateSel">↻ Obróć 90°</button>
      ${isCorner ? `<button class="btn btn-sm btn-primary" id="btnFlipCorner" title="Przełącz stronę narożnika (Lewy / Prawy)">⇄ Strona: ${sideLabel}</button>` : ''}
      <button class="btn btn-sm" id="btnDupSel" title="Dodaj kolejną sztukę tego mebla na plan">➕ Duplikuj</button>
      <button class="btn btn-sm" id="btnBackSel" title="Przenieś na spód (np. dywan)">⬇ Pod spód</button>
      <button class="btn btn-sm btn-danger" id="btnRemoveSel">✕ Usuń</button>
    `;

    if (isWallMounted && $('inputMountZ')) {
      $('inputMountZ').oninput = (e) => {
        inst.mountHeight = Number(e.target.value) || 0;
        saveState();
      };
    }
    $('btnRotateSel').onclick = () => {
      inst.rotation = ((inst.rotation || 0) + 90) % 360;
      saveState();
      renderFloorplan();
      renderSelectedControls();
    };
    if (isCorner) {
      $('btnFlipCorner').onclick = () => {
        inst.cornerSide = activeShape === 'corner-left' ? 'corner-right' : 'corner-left';
        saveState();
        renderFloorplan();
        renderSelectedControls();
        showToast(`Przełączono narożnik na stronę: ${inst.cornerSide === 'corner-left' ? 'LEWY' : 'PRAWY'}`);
      };
    }
    $('btnDupSel').onclick = () => {
      const copy = {
        ...JSON.parse(JSON.stringify(inst)),
        instanceId: 'inst-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        x: Math.min(547 - w, inst.x + 10),
        y: Math.min(348 - h, inst.y + 15),
        mountHeight: isWallMounted ? (mountZ + 40) : undefined,
      };
      state.placedItems.push(copy);
      selectedInstanceId = copy.instanceId;
      saveState();
      renderFloorplan();
      renderSelectedControls();
      showToast(`Dodano drugą sztukę: ${f.name}`);
    };
    $('btnBackSel').onclick = () => {
      state.placedItems = [inst, ...state.placedItems.filter((p) => p.instanceId !== inst.instanceId)];
      saveState();
      renderFloorplan();
    };
    $('btnRemoveSel').onclick = () => {
      state.placedItems = state.placedItems.filter((p) => p.instanceId !== inst.instanceId);
      selectedInstanceId = null;
      saveState();
      renderFloorplan();
      renderSelectedControls();
    };
  }

  function renderFloorplan() {
    const svg = $('floorplanSvg');
    const wallHex = state.roomConfig.wallColorHex || '#E6DFD5';
    const doorType = state.roomConfig.kitchenDoor || 'none';

    let html = `
      <defs>
        <pattern id="grid50" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,0,0,0.05)" stroke-width="1"/>
        </pattern>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(0,0,0,0.12)" stroke-width="2" />
        </pattern>
        <pattern id="warnHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(192,74,62,0.35)" stroke-width="2" />
        </pattern>
      </defs>

      <!-- Wall color halo around main room -->
      <rect x="-12" y="-12" width="571" height="372" fill="${escapeAttr(wallHex)}" rx="4" />

      <!-- Main room floor (warm oak panels tint) -->
      <rect x="0" y="0" width="547" height="348" fill="#F2E7D8" />
      <rect x="0" y="0" width="547" height="348" fill="url(#grid50)" />

      <!-- Kitchen (fixed 199 x 204) -->
      <rect x="0" y="363" width="199" height="195" fill="#F5EFE7" stroke="#5A554E" stroke-width="3" />
      <!-- Kitchen counters & fridge -->
      <rect x="2" y="365" width="55" height="191" fill="#E6DDD2" stroke="#B7AA9A" stroke-width="1" />
      <text x="29" y="465" text-anchor="middle" font-size="9" fill="#6E685F" transform="rotate(-90 29 465)">Blat pod oknem</text>
      <rect x="142" y="365" width="55" height="130" fill="#E6DDD2" stroke="#B7AA9A" stroke-width="1" />
      <text x="169" y="430" text-anchor="middle" font-size="9" fill="#6E685F" transform="rotate(-90 169 430)">Zlew + Gaz</text>
      <rect x="137" y="497" width="60" height="58" fill="#DCE2E6" stroke="#9AA5AD" stroke-width="1" />
      <text x="167" y="530" text-anchor="middle" font-size="9" fill="#4A5258">Lodówka</text>
      <text x="99" y="465" text-anchor="middle" font-size="12" font-weight="700" fill="#7D756B">KUCHNIA</text>
      <text x="99" y="480" text-anchor="middle" font-size="9" fill="#9A9186">(bez zmian • 199×204)</text>

      <!-- Bathroom (fixed 155 x 169) -->
      <rect x="214" y="363" width="155" height="169" fill="#EFECE7" stroke="#5A554E" stroke-width="3" />
      <text x="291" y="445" text-anchor="middle" font-size="11" font-weight="700" fill="#7D756B">ŁAZIENKA</text>
      <text x="291" y="460" text-anchor="middle" font-size="9" fill="#9A9186">155×169 (2.81 m²)</text>

      <!-- Hallway (Przedpokój) -->
      <rect x="384" y="363" width="163" height="195" fill="#F4F1EC" stroke="#5A554E" stroke-width="2" />
      <text x="466" y="460" text-anchor="middle" font-size="11" font-weight="700" fill="#7D756B">PRZEDPOKÓJ</text>
      <text x="466" y="475" text-anchor="middle" font-size="9" fill="#9A9186">Wejście (80 cm)</text>
      <line x1="425" y1="558" x2="505" y2="558" stroke="#A67B5B" stroke-width="6" />

      <!-- Outer walls of Main Room -->
      <path d="M 0 0 L 547 0 L 547 348 L 453 348 M 384 348 L 199 348 M 78 348 L 0 348 L 0 0"
            fill="none" stroke="#3B3732" stroke-width="8" stroke-linecap="square" />

      <!-- Stub walls thickness (15 cm) -->
      <rect x="0" y="348" width="78" height="15" fill="#3B3732" />
      <rect x="199" y="348" width="185" height="15" fill="#3B3732" />
      <rect x="453" y="348" width="94" height="15" fill="#3B3732" />

      <!-- Pillar on top wall (101 x 25 cm at x=186..287) -->
      <rect x="186" y="0" width="101" height="25" fill="${escapeAttr(wallHex)}" stroke="#3B3732" stroke-width="4" />
      <text x="236" y="16" text-anchor="middle" font-size="9" font-weight="600" fill="#4A453E">Słupek 101×25</text>

      <!-- Main Window on left wall (240 cm, y=40..280) -->
      <rect x="-5" y="40" width="10" height="240" fill="#D8E3EC" stroke="#6084A1" stroke-width="2" />
      <rect x="4" y="105" width="10" height="110" fill="#FFFFFF" stroke="#9AA5AD" stroke-width="1.5" rx="2" />
      <text x="-16" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="#4E6D87" transform="rotate(-90 -16 160)">Okno 240 cm + grzejnik</text>

      <!-- Kitchen window on left wall (110 cm) -->
      <rect x="-5" y="395" width="10" height="110" fill="#D8E3EC" stroke="#6084A1" stroke-width="2" />

      <!-- Built-in 3-door Mirrored Wardrobe on right wall (60 cm deep, full room length 348 cm) -->
      <rect x="487" y="4" width="56" height="340" fill="#CFD4D9" stroke="#5E666E" stroke-width="2" />
      <rect x="487" y="4" width="56" height="340" fill="url(#hatch)" />
      <line x1="487" y1="117" x2="543" y2="117" stroke="#5E666E" stroke-width="1" />
      <line x1="487" y1="231" x2="543" y2="231" stroke="#5E666E" stroke-width="1" />
      <text x="515" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#3B4248" transform="rotate(-90 515 174)">Szafa lustrzana (60×348 cm — stała)</text>

      <!-- Wall dimension callouts -->
      <text x="93" y="-18" text-anchor="middle" font-size="10" font-weight="600" fill="#5A554E">186 cm</text>
      <text x="236" y="-18" text-anchor="middle" font-size="10" font-weight="600" fill="#5A554E">101</text>
      <text x="387" y="-18" text-anchor="middle" font-size="10" font-weight="600" fill="#5A554E">200 cm (do szafy) / 260 cm</text>
      <text x="568" y="174" text-anchor="middle" font-size="10" font-weight="600" fill="#5A554E" transform="rotate(90 568 174)">348 cm</text>
      <text x="138" y="340" text-anchor="middle" font-size="9" font-weight="600" fill="#6E685F">Przejście 121 cm</text>
      <text x="291" y="376" text-anchor="middle" font-size="9" font-weight="600" fill="#5A554E">Ściana 185 cm (bez biurka)</text>
      <text x="418" y="340" text-anchor="middle" font-size="9" fill="#6E685F">Hol</text>
    `;

    // Kitchen door visual
    if (doorType === 'sliding') {
      html += `
        <!-- Sliding door track & clearance zone on bathroom wall -->
        <rect x="199" y="330" width="126" height="16" fill="url(#warnHatch)" stroke="#C04A3E" stroke-width="1" stroke-dasharray="4 3" />
        <line x1="78" y1="342" x2="325" y2="342" stroke="#222" stroke-width="3" />
        <rect x="82" y="338" width="122" height="7" fill="#A67B5B" stroke="#5A3F2B" stroke-width="1" rx="2" />
        <text x="262" y="326" text-anchor="middle" font-size="8.5" font-weight="700" fill="#C04A3E">Strefa przesuwu drzwi (~125 cm)</text>
      `;
    } else if (doorType === 'folding') {
      html += `
        <!-- Folding / accordion door inside 121 cm opening -->
        <polyline points="78,355 96,343 114,355 132,343 150,355 168,343 186,355 199,348"
                  fill="none" stroke="#8C6239" stroke-width="3.5" stroke-linejoin="round" />
      `;
    } else if (doorType === 'curtain') {
      html += `
        <!-- Ceiling curtain rail -->
        <path d="M 78 352 Q 88 345 98 352 T 118 352 T 138 352 T 158 352 T 178 352 T 199 352"
              fill="none" stroke="#3F5E51" stroke-width="3.5" />
      `;
    }

    // Placed furniture items
    state.placedItems.forEach((inst) => {
      const f = state.furniture.find((x) => x.id === inst.furnitureId);
      if (!f) return;
      const { w, h } = getItemDims(inst, f);
      const rot = ((inst.rotation || 0) % 360 + 360) % 360;
      const isSel = inst.instanceId === selectedInstanceId;
      const activeShape = inst.cornerSide || f.shape || 'rect';
      const isRound = activeShape === 'round' || (/okrąg|ø/i.test(f.name) && Math.abs(w - h) < 5);
      const isRug = /dywan/i.test(f.name) || f.category === 'Tekstylia i dodatki';
      const isCorner = activeShape === 'corner-left' || activeShape === 'corner-right';

      const fill = f.color || '#C9B9A6';
      const stroke = isSel ? '#2B6CB0' : '#4A453E';
      const strokeW = isSel ? 3 : 1.5;
      const opacity = isRug ? 0.72 : 0.92;

      // Choose light or dark label based on fill brightness
      const hex = fill.replace('#', '');
      const r = parseInt(hex.slice(0, 2), 16) || 180;
      const g = parseInt(hex.slice(2, 4), 16) || 180;
      const b = parseInt(hex.slice(4, 6), 16) || 180;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b);
      const textCol = lum < 125 && !isRug ? '#FFFFFF' : '#1F1D1A';
      const subTextCol = lum < 125 && !isRug ? '#E5E7EB' : '#4A453E';

      let shape = '';
      if (isCorner) {
        const fw = Number(f.width);
        const fh = Number(f.depth);
        const seatD = Math.min(90, Math.round(fh * 0.6));
        const chaiseW = Math.min(95, Math.round(fw * 0.38));
        // Polygon in unrotated local coordinates (0..fw, 0..fh)
        const pts = activeShape === 'corner-left'
          ? `0,0 ${fw},0 ${fw},${seatD} ${chaiseW},${seatD} ${chaiseW},${fh} 0,${fh}`
          : `0,0 ${fw},0 ${fw},${fh} ${fw - chaiseW},${fh} ${fw - chaiseW},${seatD} 0,${seatD}`;
        // Rotate around center of unrotated box, then translate into (0..w, 0..h)
        const tf = `translate(${w / 2}, ${h / 2}) rotate(${rot}) translate(${-fw / 2}, ${-fh / 2})`;
        shape = `<polygon points="${pts}" transform="${tf}" fill="${escapeAttr(fill)}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${strokeW}" stroke-linejoin="round" />`;
      } else if (isRound) {
        shape = `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${escapeAttr(fill)}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${strokeW}" />`;
      } else {
        shape = `<rect x="0" y="0" width="${w}" height="${h}" rx="4" fill="${escapeAttr(fill)}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${strokeW}" ${isRug ? 'stroke-dasharray="5 3"' : ''} />`;
      }

      const dims = `${w}×${h}`;
      const fitsDims = (avail) => h >= 30 && avail - 6 >= (dims.length + 3) * 8.5 * 0.58;
      let label = Math.min(w, h) < 16 ? '' : fitLabel(shortLabel(f.name), (isCorner ? Number(f.width) : w) - 8, 10);
      let showDims = fitsDims(w);

      // Rugs sit under other furniture — label them in the corner instead of the center
      let lx = isRug ? 8 : w / 2;
      const anchor = isRug ? 'start' : 'middle';
      let ly = isRug ? h - 18 : isCorner ? 42 : showDims ? h / 2 - 3 : h / 2 + 3;

      // Mini product photo on the plan (square crop in f.thumb, else the catalog image)
      const thumbSrc = isRug ? '' : f.thumb || f.image || '';
      let thumb = null;
      if (thumbSrc) {
        if (isCorner) {
          const fw = Number(f.width);
          const fh = Number(f.depth);
          const s = Math.round(Math.min(40, Math.min(fw, fh) * 0.3));
          // Top-left of the back rest is inside both corner shapes; rotate that point with the item
          const px = 8 + s / 2 - fw / 2;
          const py = 8 + s / 2 - fh / 2;
          const a = (rot * Math.PI) / 180;
          const cx = w / 2 + px * Math.cos(a) - py * Math.sin(a);
          const cy = h / 2 + px * Math.sin(a) + py * Math.cos(a);
          thumb = { x: cx - s / 2, y: cy - s / 2, s };
        } else if (!label || (isRound && Math.min(w, h) < 70)) {
          // Small round items: text would spill outside the circle, so show the photo only
          const s = Math.floor(Math.min(44, (isRound ? 0.7 : 1) * Math.min(w, h) - 4));
          if (s >= 10) {
            thumb = { x: (w - s) / 2, y: (h - s) / 2, s };
            label = '';
            showDims = false;
          }
        } else {
          const textBlock = showDims ? 26 : 13;
          const s = Math.floor(Math.min(44, w - 8, h - textBlock - 10));
          if (s >= 16) {
            // Photo above the label, the whole block centred vertically
            const top = (h - (s + 5 + textBlock)) / 2;
            thumb = { x: (w - s) / 2, y: top, s };
            ly = top + s + 5 + 9;
          } else if (h >= 16 && w >= h * 2) {
            // Wide, shallow items: photo on the left, label to its right
            const sz = Math.floor(Math.min(44, h - 6));
            thumb = { x: 4, y: (h - sz) / 2, s: sz };
            const rest = w - sz - 8;
            lx = sz + 8 + rest / 2;
            label = fitLabel(shortLabel(f.name), rest - 6, 10);
            showDims = fitsDims(rest);
            ly = showDims ? h / 2 - 3 : h / 2 + 3;
          } else {
            // Too small for photo + text: the photo says more than a truncated name (full name is in the tooltip)
            const sz = Math.floor(Math.min(44, w - 4, h - 4));
            if (sz >= 10) {
              thumb = { x: (w - sz) / 2, y: (h - sz) / 2, s: sz };
              label = '';
              showDims = false;
            }
          }
        }
      }
      const clipId = `clip-${String(inst.instanceId).replace(/[^\w-]/g, '')}`;
      const thumbHtml = thumb
        ? `<clipPath id="${clipId}"><rect x="${thumb.x}" y="${thumb.y}" width="${thumb.s}" height="${thumb.s}" rx="4" /></clipPath>
          <rect x="${thumb.x}" y="${thumb.y}" width="${thumb.s}" height="${thumb.s}" rx="4" fill="#FFFFFF" />
          <image href="${escapeAttr(thumbSrc)}" x="${thumb.x}" y="${thumb.y}" width="${thumb.s}" height="${thumb.s}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})" pointer-events="none" />
          <rect x="${thumb.x}" y="${thumb.y}" width="${thumb.s}" height="${thumb.s}" rx="4" fill="none" stroke="rgba(0,0,0,0.25)" stroke-width="0.75" />`
        : '';

      html += `
        <g class="placed-item" data-inst="${inst.instanceId}" transform="translate(${inst.x}, ${inst.y})" style="cursor:grab;">
          <title>${escapeHtml(f.name)} — ${w}×${h} cm</title>
          ${shape}
          ${thumbHtml}
          ${label ? `<text x="${lx}" y="${ly}" text-anchor="${anchor}" font-size="10" font-weight="700" fill="${textCol}" pointer-events="none">${escapeHtml(label)}</text>` : ''}
          ${showDims ? `<text x="${lx}" y="${ly + 13}" text-anchor="${anchor}" font-size="8.5" fill="${subTextCol}" pointer-events="none">${dims} cm</text>` : ''}
        </g>
      `;
    });

    svg.innerHTML = html;

    // Bind pointer events for dragging
    svg.querySelectorAll('.placed-item').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const instId = el.getAttribute('data-inst');
        selectedInstanceId = instId;
        const inst = state.placedItems.find((p) => p.instanceId === instId);
        if (!inst) return;
        const pt = svgPoint(svg, e);
        dragState = {
          inst,
          offsetX: pt.x - inst.x,
          offsetY: pt.y - inst.y,
        };
        el.setPointerCapture(e.pointerId);
        renderFloorplan();
        renderSelectedControls();
      });
    });
  }

  // "PERA Narożnik rozkładany, oliwkowy, lewy (Agata)" → "PERA Narożnik rozkładany"
  function shortLabel(name) {
    return String(name || '')
      .replace(/\s*\([^)]*\)/g, '')
      .split(/[,/]| — /)[0]
      .trim();
  }

  // Trim the label so it fits inside `maxWidth` SVG units (approx. glyph width 0.58em)
  function fitLabel(text, maxWidth, fontSize) {
    const maxChars = Math.floor(maxWidth / (fontSize * 0.58));
    if (maxChars < 3) return '';
    if (text.length <= maxChars) return text;
    return text.slice(0, Math.max(1, maxChars - 1)).trimEnd() + '…';
  }

  function svgPoint(svg, evt) {
    const pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }

  function initSvgDragging() {
    const svg = $('floorplanSvg');
    svg.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const pt = svgPoint(svg, e);
      let nx = pt.x - dragState.offsetX;
      let ny = pt.y - dragState.offsetY;
      if ($('snapGridToggle').checked) {
        nx = Math.round(nx / 5) * 5;
        ny = Math.round(ny / 5) * 5;
      }
      const f = state.furniture.find((x) => x.id === dragState.inst.furnitureId);
      const { w, h } = f ? getItemDims(dragState.inst, f) : { w: 50, h: 50 };
      nx = Math.max(0, Math.min(547 - w, nx));
      ny = Math.max(0, Math.min(348 - h, ny));
      dragState.inst.x = Math.round(nx);
      dragState.inst.y = Math.round(ny);
      renderFloorplan();
      renderSelectedControls();
    });

    svg.addEventListener('pointerup', () => {
      if (dragState) {
        dragState = null;
        saveState();
      }
    });

    svg.addEventListener('pointerdown', (e) => {
      if (e.target === svg || !e.target.closest('.placed-item')) {
        selectedInstanceId = null;
        renderFloorplan();
        renderSelectedControls();
      }
    });
  }

  /* ==================== AI BRIEF & GALLERIES ==================== */
  function describePosition(inst, f) {
    const { w, h } = getItemDims(inst, f);
    const cx = inst.x + w / 2;
    const cy = inst.y + h / 2;
    const parts = [];
    if (cx < 190) parts.push('lewa strona pokoju (blisko okna i przejścia do kuchni)');
    else if (cx < 340) parts.push('środek pokoju');
    else parts.push('prawa strona pokoju (bliżej szafy lustrzanej)');

    if (cy < 110) parts.push('przy górnej ścianie ze słupkiem');
    else if (cy > 240) parts.push('przy dolnej ścianie (od łazienki / kuchni)');
    else parts.push('w centralnej części na głębokości');

    return `${parts.join(', ')} [X:${inst.x} cm, Y:${inst.y} cm, wymiar na planie ${w}×${h} cm]`;
  }

  /* ==================== FLOOR PLAN → PNG ==================== */
  // Renders the current 2D plan (without selection highlight) to a PNG blob,
  // so it can be attached to every image-generation prompt.
  const imageDataUrlCache = new Map();
  function imageDataUrl(url) {
    if (!imageDataUrlCache.has(url)) {
      imageDataUrlCache.set(url, fetch(url)
        .then((resp) => {
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          return resp.blob();
        })
        .then((blob) => new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(blob);
        }))
        .catch((err) => {
          imageDataUrlCache.delete(url);
          throw err;
        }));
    }
    return imageDataUrlCache.get(url);
  }

  async function floorplanPngBlob(scale = 2) {
    const prevSel = selectedInstanceId;
    selectedInstanceId = null;
    renderFloorplan();
    const svg = $('floorplanSvg');
    const [vx, vy, vw, vh] = svg.getAttribute('viewBox').split(/\s+/).map(Number);
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', vw);
    clone.setAttribute('height', vh);
    clone.setAttribute('font-family', '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif');
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    Object.entries({ x: vx, y: vy, width: vw, height: vh, fill: '#FFFFFF' }).forEach(([k, v]) => bg.setAttribute(k, v));
    clone.insertBefore(bg, clone.firstChild);
    selectedInstanceId = prevSel;
    renderFloorplan();

    // An SVG drawn into a canvas cannot load external files, so embed the mini photos as data URLs
    await Promise.all([...clone.querySelectorAll('image')].map(async (el) => {
      const href = el.getAttribute('href') || '';
      if (!href || href.startsWith('data:')) return;
      try {
        el.setAttribute('href', await imageDataUrl(href));
      } catch (_) {
        el.remove();
      }
    }));

    const svgText = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = vw * scale;
    canvas.height = vh * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, vw, vh);
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  }

  async function downloadFloorplanPng() {
    try {
      const blob = await floorplanPngBlob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'rzut_2d.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      showToast('Pobrano rzut_2d.png — dołącz go do promptu');
    } catch (err) {
      showToast('Nie udało się wyrenderować rzutu: ' + err.message);
    }
  }
  window.floorplanPngBlob = floorplanPngBlob;

  function renderAIBrief() {
    const rc = state.roomConfig;
    const doorObj = DOOR_OPTIONS.find((d) => d.id === rc.kitchenDoor) || DOOR_OPTIONS[0];
    $('styleNotesInput').value = rc.styleNotes || '';

    const placedLines = state.placedItems.map((inst, idx) => {
      const f = state.furniture.find((x) => x.id === inst.furnitureId);
      if (!f) return '';
      const mat = f.material ? `, materiał/kolor: ${f.material}` : '';
      const activeShape = inst.cornerSide || f.shape || '';
      const sideInfo = activeShape === 'corner-left' ? ', strona narożnika: LEWY' : activeShape === 'corner-right' ? ', strona narożnika: PRAWY' : '';
      const mountInfo = inst.mountHeight ? `, wysokość montażu: ${inst.mountHeight} cm od podłogi` : '';
      const url = f.url ? `, link: ${f.url}` : '';
      return `${idx + 1}. **${f.name}** (${f.width}×${f.depth}×${f.height || '?'} cm${sideInfo}${mountInfo}${mat}${url}) — pozycja: ${describePosition(inst, f)}`;
    }).filter(Boolean);

    const brief = `# Brief do wizualizacji — Mieszkanie Karoliny (bez remontu)

## Założenia stałe (z oryginalnych zdjęć)
- Pokój dzienny: 547 × 348 cm, wys. 270 cm, ciepłe panele dębowe, białe listwy przypodłogowe, 3-skrzydłowa szafa lustrzana na prawej ścianie.
- Kuchnia: zostaje dokładnie w obecnym stanie (białe fronty, dębowy blat, białe płytki cegiełki).
- Biurko widoczne na oryginalnym zdjęciu zostaje usunięte.

## Wybrane zmiany
- **Kolor ścian w pokoju**: ${rc.wallColorName} (${rc.wallColorHex})
- **Drzwi do kuchni (otwór 121 cm)**: ${doorObj.title}
- **Styl i klimat**: ${rc.styleNotes || 'Przytulny, jasny, funkcjonalny'}

## Rzut 2D — ZAWSZE dołącz do promptu
- Załącz obraz rzutu: przycisk **„🖼️ Rzut 2D (PNG)”** (plik \`rzut_2d.png\`; wersja z projektu: ${PROJECT_URL}assets/rzut_2d.png).
- Orientacja rzutu: lewa ściana = okno 240 cm z grzejnikiem, prawa ściana = szafa lustrzana (60×348 cm), górna ściana = słupek 101×25 cm, dolna ściana = przejście do kuchni (121 cm), ściana 185 cm od łazienki i wejście do holu.
- Układ, proporcje i odległości mebli na wizualizacji muszą być zgodne z rzutem (1 jednostka = 1 cm).

## Meble ustawione na rzucie 2D (${placedLines.length})
${placedLines.length ? placedLines.join('\n') : '(Brak mebli ustawionych na planie — dodaj je w zakładce Planer 2D)'}

---
Prośba do AI: Wygeneruj fotorealistyczną wizualizację pokoju na podstawie zdjęć z folderu \`assets/mieszkanie/\` (widok na okno i przejście do kuchni oraz widok w stronę szafy lustrzanej) oraz ZAŁĄCZONEGO RZUTU 2D, z powyższym kolorem ścian, drzwiami do kuchni i ustawieniem mebli dokładnie jak na rzucie.`;

    $('aiBriefText').value = brief;
  }

  function buildPhotoGrid(grid, photos, extraClass = '') {
    grid.innerHTML = '';
    photos.forEach((p, i) => {
      const fig = document.createElement('figure');
      fig.className = 'photo-card ' + extraClass;
      fig.tabIndex = 0;
      fig.innerHTML = `<img src="${escapeAttr(p.src)}" alt="${escapeAttr(p.label)}" loading="lazy" /><figcaption>${escapeHtml(p.label)}</figcaption>`;
      // Hide cards whose image is missing instead of showing a broken icon
      fig.querySelector('img').onerror = () => fig.remove();
      const open = () => openLightbox(photos, i);
      fig.onclick = open;
      fig.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
      grid.appendChild(fig);
    });
  }

  function renderGalleries() {
    buildPhotoGrid($('basePhotosGrid'), BASE_PHOTOS);

    const vizGrid = $('vizGallery');
    const viz = state.visualizations || [];
    if (viz.length === 0) {
      vizGrid.innerHTML = `<div class="empty-note">
        Wizualizacje są w przygotowaniu — pojawią się tutaj, gdy tylko zostaną wygenerowane na podstawie planu i wybranych mebli.
      </div>`;
      return;
    }
    buildPhotoGrid(vizGrid, viz, 'photo-card-lg');
  }

  let lightboxItems = [];
  let lightboxIndex = 0;

  function openLightbox(items, index = 0) {
    lightboxItems = Array.isArray(items) ? items : [{ src: items, label: '' }];
    lightboxIndex = index;
    showLightboxItem();
    $('lightboxModal').classList.add('open');
  }

  function showLightboxItem() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    $('lightboxImg').src = item.src;
    $('lightboxImg').alt = item.label || 'Podgląd';
    $('lightboxCaption').textContent = item.label || '';
    $('lightboxCounter').textContent = lightboxItems.length > 1 ? `${lightboxIndex + 1} / ${lightboxItems.length}` : '';
    $('lightboxPrev').hidden = $('lightboxNext').hidden = lightboxItems.length < 2;
  }

  function stepLightbox(delta) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    showLightboxItem();
  }

  function closeLightbox() {
    $('lightboxModal').classList.remove('open');
  }

  /* ==================== UTILS & NAVIGATION ==================== */
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
    if (tabName === 'planner') {
      renderFloorplan();
      renderSelectedControls();
    } else if (tabName === 'viz') {
      renderAIBrief();
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'katalog.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Pobrano katalog.json (możesz nadpisać plik w folderze data/)');
  }

  function renderAll() {
    updateBudget();
    renderCategoryPills();
    renderCatalog();
    renderWallSwatches();
    renderDoorOptions();
    renderMiniCatalog();
    renderFloorplan();
    renderSelectedControls();
    renderAIBrief();
    renderGalleries();
  }

  /* ==================== INIT EVENTS ==================== */
  async function init() {
    await loadInitialState();

    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    // Search & filter
    $('searchInput').oninput = renderCatalog;
    $('onlySelectedToggle').onchange = renderCatalog;

    // Modal
    $('btnAddFurniture').onclick = () => openModal(null);
    $('btnCloseModal').onclick = closeModal;
    $('btnCancelModal').onclick = closeModal;
    $('furnitureModal').onclick = (e) => { if (e.target === $('furnitureModal')) closeModal(); };
    $('lightboxModal').onclick = (e) => {
      if (e.target.closest('.lightbox-nav')) return;
      closeLightbox();
    };
    $('lightboxPrev').onclick = () => stepLightbox(-1);
    $('lightboxNext').onclick = () => stepLightbox(1);
    document.addEventListener('keydown', (e) => {
      if ($('lightboxModal').classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'ArrowRight') stepLightbox(1);
      } else if (e.key === 'Escape' && $('furnitureModal').classList.contains('open')) {
        closeModal();
      }
    });

    // Reset whole project (catalog + layout + colors) to data/plan.json
    $('btnResetProject').onclick = () => {
      if (!confirm('Przywrócić cały projekt do wersji zapisanej w repozytorium? Twoje lokalne zmiany (katalog, układ, kolory) zostaną utracone.')) return;
      resetToProject();
      showToast('Przywrócono projekt');
    };

    // Dropzone
    const dz = $('imageDropzone');
    dz.onclick = () => $('fImageFile').click();
    dz.ondragover = (e) => { e.preventDefault(); dz.classList.add('dragover'); };
    dz.ondragleave = () => dz.classList.remove('dragover');
    dz.ondrop = (e) => {
      e.preventDefault();
      dz.classList.remove('dragover');
      if (e.dataTransfer.files[0]) handleImageFile(e.dataTransfer.files[0]);
    };
    $('fImageFile').onchange = (e) => {
      if (e.target.files[0]) handleImageFile(e.target.files[0]);
    };
    $('fImageUrl').oninput = (e) => {
      pendingImageData = e.target.value.trim();
      updateImagePreview(pendingImageData);
    };

    // Form submit
    $('furnitureForm').onsubmit = (e) => {
      e.preventDefault();
      const id = $('fId').value || 'mebel-' + Date.now();
      const item = {
        id,
        name: $('fName').value.trim(),
        category: $('fCategory').value,
        width: Number($('fWidth').value) || 100,
        depth: Number($('fDepth').value) || 60,
        height: Number($('fHeight').value) || 0,
        shape: $('fShape').value || 'rect',
        price: Number($('fPrice').value) || 0,
        color: $('fColor').value || '#C9B9A6',
        material: $('fMaterial').value.trim(),
        url: $('fUrl').value.trim(),
        image: pendingImageData || $('fImageUrl').value.trim(),
        notes: $('fNotes').value.trim(),
        selected: $('fSelected').checked,
      };

      const idx = state.furniture.findIndex((x) => x.id === id);
      if (idx >= 0) {
        state.furniture[idx] = item;
        showToast('Zaktualizowano mebel');
      } else {
        state.furniture.unshift(item);
        showToast('Dodano mebel do biblioteki');
      }
      saveState();
      closeModal();
      renderAll();
    };

    // Custom wall color
    $('customWallColor').oninput = (e) => {
      state.roomConfig.wallColorHex = e.target.value;
      if (!$('customWallName').value.trim()) {
        state.roomConfig.wallColorName = 'Własny kolor';
      }
      saveState();
      renderWallSwatches();
      renderFloorplan();
    };
    $('customWallName').oninput = (e) => {
      state.roomConfig.wallColorName = e.target.value.trim() || 'Własny kolor';
      $('wallColorLabel').textContent = state.roomConfig.wallColorName;
      saveState();
    };

    // Style notes
    $('styleNotesInput').oninput = (e) => {
      state.roomConfig.styleNotes = e.target.value;
      saveState();
    };

    // Reset layout
    $('btnResetLayout').onclick = () => {
      if (!confirm('Przywrócić układ mebli z projektu? (Katalog mebli pozostanie bez zmian)')) return;
      state.placedItems = clone(PROJECT.placedItems || DEFAULT_STATE.placedItems).filter((p) =>
        state.furniture.some((f) => f.id === p.furnitureId)
      );
      selectedInstanceId = null;
      saveState();
      renderFloorplan();
      renderSelectedControls();
      showToast('Przywrócono układ domyślny');
    };

    // Export / Import JSON
    $('btnExportJson').onclick = exportJson;
    $('btnExportJson2').onclick = exportJson;
    $('btnImportJson').onclick = () => $('importFileInput').click();
    $('importFileInput').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed.furniture || !parsed.roomConfig) throw new Error('Nieprawidłowy format');
          state = parsed;
          selectedInstanceId = null;
          saveState();
          renderAll();
          showToast('Wczytano plik katalog.json');
        } catch (err) {
          alert('Błąd wczytywania JSON: ' + err.message);
        }
      };
      reader.readAsText(file);
    };

    // Copy AI brief
    $('btnCopyBrief').onclick = async () => {
      try {
        await navigator.clipboard.writeText($('aiBriefText').value);
        showToast('Skopiowano brief do schowka');
      } catch (_) {
        $('aiBriefText').select();
        document.execCommand('copy');
        showToast('Skopiowano brief!');
      }
    };

    $('btnPlanPng').onclick = downloadFloorplanPng;
    $('btnPlanPng2').onclick = downloadFloorplanPng;

    initSvgDragging();
    renderAll();
  }

  init();
})();
