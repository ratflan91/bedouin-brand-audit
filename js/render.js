// ── FILTER STATE ──
let currentFilter = 'all';

// ── RENDER ──
function renderCards() {
  const grid = document.getElementById('competitorGrid');
  const filtered = currentFilter === 'all'
    ? competitors
    : competitors.filter(c => c.tags.includes(currentFilter));

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><h3>No competitors in this category yet.</h3><p>Generate one above or switch the filter.</p></div>`;
    updateStats();
    return;
  }

  grid.innerHTML = filtered.map(c => {
    const logoSrc = logoUrl(c);
    const logoHtml = logoSrc
      ? `<img class="card-logo" src="${escapeHtml(logoSrc)}" data-domain="${escapeHtml(c.domain || '')}" alt="${escapeHtml(c.name)}" onerror="handleLogoError(this, '${escapeHtml(c.name)}', 'card-logo-placeholder')">`
      : `<div class="card-logo-placeholder">${escapeHtml(c.name.charAt(0))}</div>`;
    return `
    <div class="comp-card" data-tags="${c.tags.join(' ')}" id="card-${c.id}" onclick="openProfile(${c.id})" style="cursor:pointer">
      <div class="card-top">
        <div class="card-category">${formatCategory(c.category)} · ${c.tags.slice(1).join(', ') || c.category}</div>
        <div class="card-actions">
          <div class="action-btn" onclick="event.stopPropagation();copyCard(${c.id})" title="Copy JSON">{ }</div>
          <div class="action-btn" onclick="event.stopPropagation();handleRemoveCard(${c.id})" title="Remove">✕</div>
        </div>
      </div>
      <div class="card-identity">
        ${logoHtml}
        <div>
          <div class="card-name">${escapeHtml(c.name)}</div>
          <div class="card-tagline">${escapeHtml(c.tagline)}</div>
        </div>
      </div>

      <div class="card-row">
        <div class="row-label">Logo &amp; Identity</div>
        <div class="row-val">${escapeHtml(c.logo)}</div>
      </div>
      <div class="card-row">
        <div class="row-label">Colour Palette</div>
        <div class="row-val">${escapeHtml(c.colorsDesc)}</div>
        <div class="palette">${c.colors.map(col => `<div class="swatch" style="background:${escapeHtml(col)}" title="${escapeHtml(col)}"></div>`).join('')}</div>
      </div>
      <div class="card-row">
        <div class="row-label">Tone of Voice</div>
        <div class="row-val">${escapeHtml(c.tone)}</div>
      </div>
      <div class="card-row">
        <div class="row-label">Art Direction</div>
        <div class="row-val">${escapeHtml(c.artDir)}</div>
      </div>

      <div class="gap-box">
        <div class="gap-val">${escapeHtml(c.gap)}</div>
      </div>

      <div class="score-row">
        ${c.strengths.map(s => `<div class="score-chip high">${escapeHtml(s)}</div>`).join('')}
      </div>
    </div>
  `;
  }).join('');

  updateStats();
}

function formatCategory(cat) {
  const map = { direct:'Direct', indirect:'Indirect', analogous:'Analogous' };
  return map[cat] || cat;
}

function updateStats() {
  const d = competitors.filter(c => c.category === 'direct').length;
  const i = competitors.filter(c => c.category === 'indirect').length;
  const a = competitors.filter(c => c.category === 'analogous').length;
  document.getElementById('statDirect').textContent = d;
  document.getElementById('statIndirect').textContent = i;
  document.getElementById('statAnalogous').textContent = a;
  document.getElementById('statOpps').textContent = competitors.length;
  document.getElementById('countDisplay').textContent = competitors.length.toString().padStart(2, '0');
}

// ── FILTER ──
function filterCards(tag, btn) {
  currentFilter = tag;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCards();
}

// ── CARD ACTIONS ──
function handleRemoveCard(id) {
  removeCompetitor(id);
  renderCards();
}

function copyCard(id) {
  const c = competitors.find(c => c.id === id);
  navigator.clipboard.writeText(JSON.stringify(c, null, 2));
  showToast('Card JSON copied to clipboard');
}

// ── LOADING CARD ──
function insertLoadingCard(name) {
  const grid = document.getElementById('competitorGrid');
  const id = 'loading-' + Date.now();
  const card = document.createElement('div');
  card.className = 'loading-card';
  card.id = id;
  card.innerHTML = `
    <div style="font-size:9px;letter-spacing:0.2em;text-transform:uppercase;color:var(--ember);margin-bottom:16px;">Generating profile for: ${escapeHtml(name)}</div>
    <div class="skeleton" style="height:28px;width:60%;"></div>
    <div class="skeleton" style="height:12px;width:80%;"></div>
    <div class="skeleton" style="height:12px;width:90%;margin-top:20px;"></div>
    <div class="skeleton" style="height:12px;width:70%;"></div>
    <div class="skeleton" style="height:12px;width:85%;"></div>
    <div class="skeleton" style="height:60px;width:100%;margin-top:20px;"></div>
  `;
  grid.insertBefore(card, grid.firstChild);
  return id;
}

function removeLoadingCard(id) {
  const card = document.getElementById(id);
  if (card) card.remove();
}

function flashNewCard(id) {
  setTimeout(() => {
    const card = document.getElementById('card-' + id);
    if (card) {
      card.style.border = '1px solid rgba(200,92,42,0.5)';
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => card.style.border = '', 2000);
    }
  }, 100);
}

// ── LOGO FALLBACK ──
// If logo.dev fails, try Google favicon. If that also fails, show letter.
function handleLogoError(img, name, placeholderClass) {
  if (!img.dataset.tried && img.dataset.domain) {
    img.dataset.tried = '1';
    img.src = `https://www.google.com/s2/favicons?domain=${img.dataset.domain}&sz=256`;
  } else {
    img.style.display = 'none';
    const p = document.createElement('div');
    p.className = placeholderClass;
    p.textContent = (name || '?').charAt(0).toUpperCase();
    img.parentNode.insertBefore(p, img.nextSibling);
  }
}

// ── UTILS ──
function escapeHtml(str) {
  if (typeof str !== 'string') return String(str);
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function focusInput() {
  document.getElementById('competitorInput').focus();
}

function flashInput() {
  const input = document.getElementById('competitorInput');
  input.style.borderBottom = '1px solid var(--ember)';
  input.focus();
  setTimeout(() => input.style.borderBottom = '', 1000);
}
