// ── Bottle SVG ───────────────────────────────────────────────
function bottleSVG(light = true) {
  const fill = light ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.15)';
  const stroke = 'rgba(255,255,255,0.5)';
  return `
    <svg class="bottle-svg" width="80" height="130" viewBox="0 0 80 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="2" width="24" height="14" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M24 16 Q20 26 18 36 L18 106 Q18 118 30 120 L50 120 Q62 118 62 106 L62 36 Q60 26 56 16 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
      <rect x="24" y="70" width="32" height="2" rx="1" fill="${stroke}" opacity="0.6"/>
      <rect x="28" y="76" width="24" height="1.5" rx="0.75" fill="${stroke}" opacity="0.4"/>
    </svg>`;
}

// ── Note Badge HTML ──────────────────────────────────────────
function noteBadgeHtml(note) {
  const type = NOTE_TYPES[note.type] || { color: '#ccc', text: '#333' };
  return `<span class="note-badge" style="background:${type.color};color:${type.text}">${note.name}</span>`;
}

// ── Render Perfume Card ──────────────────────────────────────
function renderCard(perfume) {
  const notes = perfume.notes.map(noteBadgeHtml).join('');
  return `
    <div class="perfume-card" data-id="${perfume.id}" data-notes="${perfume.notes.map(n=>n.type).join(',')}">
      <div class="card-visual">
        <div class="card-gradient" style="background:${perfume.gradient}"></div>
        ${bottleSVG()}
      </div>
      <div class="card-body">
        <h3 class="card-name">${perfume.name}</h3>
        <p class="card-desc">${perfume.description}</p>
        <div class="card-notes">${notes}</div>
        <div class="card-footer">
          <div class="size-selector">
            <button class="size-btn selected" data-size="50" data-price="50">50ml · £50</button>
            <button class="size-btn" data-size="100" data-price="85">100ml · £85</button>
          </div>
          <button class="add-cart-btn">Add to Bag</button>
        </div>
      </div>
    </div>`;
}

// ── Wire Card Events ─────────────────────────────────────────
function wireCards(perfumeList) {
  document.querySelectorAll('.perfume-card').forEach(card => {
    const id = card.dataset.id;
    const perfume = perfumeList.find(p => p.id === id);

    // Size toggle
    card.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    // Add to bag
    card.querySelector('.add-cart-btn').addEventListener('click', e => {
      e.stopPropagation();
      const activeBtn = card.querySelector('.size-btn.selected');
      const size = parseInt(activeBtn.dataset.size);
      const price = parseInt(activeBtn.dataset.price);
      addToCart(perfume, size, price);
      showToast(`✓ ${perfume.name} (${size}ml) added to bag`);
    });
  });
}

// ── Render Grid ──────────────────────────────────────────────
function renderGrid(containerId, perfumeList) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = perfumeList.map(renderCard).join('');
  wireCards(perfumeList);
}

// ── Filter & Search ──────────────────────────────────────────
function initFilters(perfumeList, gridId) {
  let activeFilter = 'all';
  let searchTerm = '';

  function applyFilters() {
    const cards = document.querySelectorAll(`#${gridId} .perfume-card`);
    let visible = 0;

    cards.forEach(card => {
      const types = card.dataset.notes.split(',');
      const nameEl = card.querySelector('.card-name');
      const descEl = card.querySelector('.card-desc');
      const matchesFilter = activeFilter === 'all' || types.includes(activeFilter);
      const matchesSearch = !searchTerm
        || nameEl.textContent.toLowerCase().includes(searchTerm)
        || descEl.textContent.toLowerCase().includes(searchTerm)
        || types.some(t => t.includes(searchTerm));

      const show = matchesFilter && matchesSearch;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    const noResults = document.getElementById('noResults');
    if (noResults) noResults.style.display = visible === 0 ? '' : 'none';
  }

  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      applyFilters();
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.toLowerCase().trim();
      applyFilters();
    });
  }
}
