// ── BRAND MATRIX ──
// X: 0 = Transactional → 100 = Relational
// Y: 0 = Individual    → 100 = Collective

const BEDOUIN_POSITION = { x: 74, y: 78 };

function openMatrix() {
  renderMatrix();
  document.getElementById('matrixOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeMatrix() {
  document.getElementById('matrixOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

// Escape key closes matrix and colour wheel
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMatrix(); if (typeof closeColorWheel === 'function') closeColorWheel(); }
});

function renderMatrix() {
  const plot = document.getElementById('matrixPlot');
  const mapped  = competitors.filter(c => c.matrix);
  const unmapped = competitors.filter(c => !c.matrix);

  // ── COMPETITOR DOTS ──
  const dotsHtml = mapped.map(c => {
    const { x, y } = c.matrix;
    const logoSrc = logoUrl(c);
    const imgHtml = logoSrc
      ? `<img src="${escapeHtml(logoSrc)}" data-domain="${escapeHtml(c.domain || '')}" alt="${escapeHtml(c.name)}" onerror="handleLogoError(this,'${escapeHtml(c.name)}','matrix-dot-placeholder')">`
      : `<div class="matrix-dot-placeholder">${escapeHtml(c.name.charAt(0))}</div>`;

    return `
      <div class="matrix-dot cat-${c.category}" data-category="${c.category}" style="left:${x}%;bottom:${y}%">
        <div class="matrix-dot-inner">${imgHtml}</div>
        <div class="matrix-dot-label">${escapeHtml(c.name)}</div>
        <div class="matrix-tooltip">
          <div class="mt-name">${escapeHtml(c.name)}</div>
          <div class="mt-tagline">${escapeHtml(c.tagline)}</div>
          <div class="mt-gap">${escapeHtml(c.gap)}</div>
          <div class="mt-cat">${formatCategory(c.category)}</div>
        </div>
      </div>`;
  }).join('');

  // ── BEDOUIN TARGET ──
  const bedouinHtml = `
    <div class="matrix-bedouin" data-category="bedouin" style="left:${BEDOUIN_POSITION.x}%;bottom:${BEDOUIN_POSITION.y}%">
      <div class="bedouin-ring"></div>
      <div class="bedouin-core">✦</div>
      <div class="matrix-dot-label bedouin-label">Bedouin</div>
    </div>`;

  // ── QUADRANT LABELS ──
  const quadrantsHtml = `
    <div class="q-label q-tl">Transactional<br>+ Collective</div>
    <div class="q-label q-tr">Relational<br>+ Collective</div>
    <div class="q-label q-bl">Transactional<br>+ Individual</div>
    <div class="q-label q-br">Relational<br>+ Individual</div>`;

  plot.innerHTML = quadrantsHtml + dotsHtml + bedouinHtml;

  // ── UNMAPPED LIST ──
  const unmappedEl = document.getElementById('matrixUnmapped');
  if (unmapped.length) {
    unmappedEl.innerHTML = `
      <div class="unmapped-label">Not yet positioned on matrix (${unmapped.length})</div>
      ${unmapped.map(c => `<span class="unmapped-chip">${escapeHtml(c.name)}</span>`).join('')}
    `;
    unmappedEl.style.display = 'flex';
  } else {
    unmappedEl.style.display = 'none';
  }

  renderMatrixInsight(mapped);
}


// ── MATRIX INSIGHT ──
function renderMatrixInsight(mapped) {
  const el = document.getElementById('matrixInsightText');
  if (!el) return;

  const all = (typeof competitors !== 'undefined') ? competitors : [];
  if (!mapped) mapped = all.filter(c => c.matrix);
  if (mapped.length === 0) { el.textContent = ''; return; }

  // Define four quadrants
  const QUADS = [
    { name: 'Relational + Collective',    short: 'Relational+Collective',   xMin:  50, xMax: 100, yMin:  50, yMax: 100, count: 0 },
    { name: 'Transactional + Collective', short: 'Transactional+Collective', xMin:   0, xMax:  50, yMin:  50, yMax: 100, count: 0 },
    { name: 'Relational + Individual',    short: 'Relational+Individual',    xMin:  50, xMax: 100, yMin:   0, yMax:  50, count: 0 },
    { name: 'Transactional + Individual', short: 'Transactional+Individual', xMin:   0, xMax:  50, yMin:   0, yMax:  50, count: 0 },
  ];

  // Assign each mapped brand to a quadrant
  mapped.forEach(c => {
    const { x, y } = c.matrix;
    const q = QUADS.find(q => x >= q.xMin && x < q.xMax && y >= q.yMin && y < q.yMax);
    if (q) q.count++;
  });

  // Which quadrant is Bedouin in?
  const bx = BEDOUIN_POSITION.x, by = BEDOUIN_POSITION.y;
  const bedouinQ = QUADS.find(q => bx >= q.xMin && bx < q.xMax && by >= q.yMin && by < q.yMax)
    || QUADS[0];

  // Most & least crowded
  const crowded = [...QUADS].sort((a, b) => b.count - a.count);
  const mostCrowded  = crowded[0];
  const leastCrowded = crowded.filter(q => q.count > 0).pop() || crowded[crowded.length - 1];

  // Build insight
  let text = `${mapped.length} of ${all.length} brands positioned — `;
  text += `${bedouinQ.count} brand${bedouinQ.count !== 1 ? 's' : ''} in Bedouin's ${bedouinQ.name} quadrant`;

  if (mostCrowded.name !== bedouinQ.name) {
    text += ` · ${mostCrowded.name} is most saturated (${mostCrowded.count})`;
  } else {
    // Bedouin's quadrant IS the most crowded — surface the least crowded as opportunity
    const empty = QUADS.filter(q => q.count === 0);
    if (empty.length > 0) {
      text += ` · ${empty[0].name} is entirely unclaimed`;
    }
  }

  el.textContent = text;
}

// ── LEGEND FILTER TOGGLE ──
function toggleMatrixCat(el) {
  el.classList.toggle('active');
  const cat = el.dataset.cat;
  const isOn = el.classList.contains('active');

  if (cat === 'bedouin') {
    const b = document.querySelector('.matrix-bedouin');
    if (b) { b.style.opacity = isOn ? '1' : '0.08'; b.style.pointerEvents = isOn ? '' : 'none'; }
    return;
  }

  document.querySelectorAll(`.matrix-dot[data-category="${cat}"]`).forEach(dot => {
    dot.style.opacity = isOn ? '1' : '0.08';
    dot.style.pointerEvents = isOn ? '' : 'none';
  });
}
