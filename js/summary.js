// ── AUDIT BRIEF — SESSION SUMMARY SLIDE ──

function openSummary() {
  renderSummary();
  document.getElementById('summaryOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeSummary() {
  document.getElementById('summaryOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  const overlay = document.getElementById('summaryOverlay');
  if (overlay && overlay.classList.contains('visible') && e.key === 'Escape') {
    closeSummary();
  }
});


// ─────────────────────────────────────────
// COLOUR HELPERS
// ─────────────────────────────────────────

function _s_hexToHsl(hex) {
  if (!hex || hex.length < 7) return null;
  try {
    const r = parseInt(hex.slice(1,3),16)/255;
    const g = parseInt(hex.slice(3,5),16)/255;
    const b = parseInt(hex.slice(5,7),16)/255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h = 0, s = 0;
    const l = (max+min)/2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      switch(max){
        case r: h = ((g-b)/d + (g<b?6:0))/6; break;
        case g: h = ((b-r)/d + 2)/6; break;
        case b: h = ((r-g)/d + 4)/6; break;
      }
    }
    return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
  } catch(e) { return null; }
}

function _s_hueLabel(hex) {
  const hsl = _s_hexToHsl(hex);
  if (!hsl) return null;
  const [h, s, l] = hsl;
  if (s < 12 || l < 8 || l > 88) return 'Neutral';
  if (h < 20 || h >= 340) return 'Red';
  if (h < 50)  return 'Orange';
  if (h < 75)  return 'Yellow';
  if (h < 155) return 'Green';
  if (h < 265) return 'Blue';
  return 'Purple';
}

function _s_cap(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}


// ─────────────────────────────────────────
// RENDER
// ─────────────────────────────────────────

function renderSummary() {
  const all = (typeof competitors !== 'undefined') ? competitors : [];
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  const direct   = all.filter(c => c.category === 'direct').length;
  const indirect = all.filter(c => c.category === 'indirect').length;
  const analogous = all.filter(c => c.category === 'analogous').length;


  // ── Panel 1: Colour Territory ──
  const hueMap = {};
  const colorSwatches = [];

  all.forEach(c => {
    const primary = (c.colors || [])[0];
    if (primary) colorSwatches.push({ hex: primary, name: c.name });
    (c.colors || []).slice(0, 2).forEach(hex => {
      const label = _s_hueLabel(hex);
      if (label) hueMap[label] = (hueMap[label] || 0) + 1;
    });
  });

  // Sort swatches by hue for a gradient-like strip
  colorSwatches.sort((a, b) => {
    const ha = _s_hexToHsl(a.hex)?.[0] ?? 999;
    const hb = _s_hexToHsl(b.hex)?.[0] ?? 999;
    return ha - hb;
  });

  const sortedHues = Object.entries(hueMap).sort((a,b) => b[1]-a[1]);
  const topHue = sortedHues[0];
  const allHueNames = ['Red','Orange','Yellow','Green','Blue','Purple','Neutral'];
  const openHues = allHueNames.filter(h => !hueMap[h] || hueMap[h] <= 1);

  const swatchHtml = colorSwatches.map(s =>
    `<div class="brief-swatch" style="background:${escapeHtml(s.hex)}" title="${escapeHtml(s.name)}"></div>`
  ).join('');

  const maxHueCount = sortedHues[0]?.[1] || 1;
  const hueBarHtml = sortedHues.map(([hue, count]) => `
    <div class="brief-bar-row">
      <span class="brief-bar-label">${hue}</span>
      <span class="brief-bar-track"><span class="brief-bar-fill" style="width:${Math.round(count/maxHueCount*100)}%"></span></span>
      <span class="brief-bar-count">${count}</span>
    </div>
  `).join('');

  const colourInsight = topHue
    ? `${topHue[0]} dominates (${topHue[1]} brand${topHue[1]>1?'s':''}).${openHues.length ? ' ' + openHues.slice(0,2).join(' · ') + ' largely unclaimed.' : ''}`
    : 'Add competitors to see colour territory.';


  // ── Panel 2: Type Landscape ──
  // Uses classifyTypography() from colorwheel.js (reads c.logo + c.artDir text)
  const typeMap = {};
  all.forEach(c => {
    const cat = (typeof classifyTypography === 'function')
      ? classifyTypography(c)
      : 'unknown';
    typeMap[cat] = (typeMap[cat] || 0) + 1;
  });

  // Remove 'unknown' bucket for the chart, keep for insight
  const unknownCount = typeMap['unknown'] || 0;
  const knownTypeMap = Object.fromEntries(Object.entries(typeMap).filter(([k]) => k !== 'unknown'));
  const sortedTypes = Object.entries(knownTypeMap).sort((a,b) => b[1]-a[1]);
  const topType = sortedTypes[0];
  const maxTypeCount = sortedTypes[0]?.[1] || 1;

  const typeBarsHtml = sortedTypes.map(([cat, count]) => `
    <div class="brief-bar-row">
      <span class="brief-bar-label">${_s_cap(cat)}</span>
      <span class="brief-bar-track"><span class="brief-bar-fill" style="width:${Math.round(count/maxTypeCount*100)}%"></span></span>
      <span class="brief-bar-count">${count}</span>
    </div>
  `).join('');

  const typeInsight = topType
    ? `${_s_cap(topType[0])} dominates (${topType[1]} brand${topType[1]>1?'s':''}). ${unknownCount > 0 ? unknownCount + ' uncategorised.' : 'All brands categorised.'}`
    : 'Add competitors to see the type landscape.';


  // ── Panel 3: Positioning ──
  const withMatrix = all.filter(c => c.matrix);
  const qCount = { rc: 0, ri: 0, tc: 0, ti: 0 };
  // Matrix uses bottom:y% positioning — y>50 = top half = Collective, y<50 = Individual
  // x>50 = right = Relational, x<50 = left = Transactional
  withMatrix.forEach(c => {
    const rel = (c.matrix.x ?? 0) >= 50;
    const col = (c.matrix.y ?? 0) >= 50;
    if (rel && col)   qCount.rc++;
    else if (rel)     qCount.ri++;
    else if (col)     qCount.tc++;
    else              qCount.ti++;
  });
  const maxQCount = Math.max(...Object.values(qCount), 1);

  const quadrants = [
    { key: 'ti', label: 'Transactional · Individual', bedouin: false },
    { key: 'tc', label: 'Transactional · Collective', bedouin: false },
    { key: 'ri', label: 'Relational · Individual',    bedouin: false },
    { key: 'rc', label: 'Relational · Collective',    bedouin: true  },
  ].sort((a, b) => qCount[b.key] - qCount[a.key]);

  const quadBarsHtml = quadrants.map(q => `
    <div class="brief-bar-row${q.bedouin ? ' brief-bar-bedouin' : ''}">
      <span class="brief-bar-label">${q.label}${q.bedouin ? ' ◈' : ''}</span>
      <span class="brief-bar-track"><span class="brief-bar-fill" style="width:${Math.round(qCount[q.key]/maxQCount*100)}%"></span></span>
      <span class="brief-bar-count">${qCount[q.key]}</span>
    </div>
  `).join('');

  const positionInsight = withMatrix.length > 0
    ? `${qCount.ti + qCount.tc} brand${(qCount.ti+qCount.tc)!==1?'s':''} in Transactional territory. Bedouin's Relational/Collective space has ${qCount.rc} rival${qCount.rc!==1?'s':''}.`
    : `${all.length} competitors across ${direct} direct · ${indirect} indirect · ${analogous} analogous.`;


  // ── Panel 4: Competitive White Space ──
  const strengthMap = {};
  all.forEach(c => {
    (c.strengths || []).forEach(s => {
      const key = s.toLowerCase().trim();
      strengthMap[key] = (strengthMap[key] || 0) + 1;
    });
  });

  const sortedStrengths = Object.entries(strengthMap).sort((a,b) => b[1]-a[1]);
  const topStrengths = sortedStrengths.slice(0, 8);
  const uniqueCount = sortedStrengths.length;
  const mostDefended = sortedStrengths[0];
  const maxStrCount = sortedStrengths[0]?.[1] || 1;

  const strengthBarsHtml = topStrengths.map(([label, count]) => `
    <div class="brief-bar-row">
      <span class="brief-bar-label">${escapeHtml(_s_cap(label))}</span>
      <span class="brief-bar-track"><span class="brief-bar-fill" style="width:${Math.round(count/maxStrCount*100)}%"></span></span>
      <span class="brief-bar-count">${count}</span>
    </div>
  `).join('');

  const strengthInsight = mostDefended
    ? `"${_s_cap(mostDefended[0])}" most defended (${mostDefended[1]} brand${mostDefended[1]>1?'s':''}). ${uniqueCount} distinct angles mapped.`
    : 'Add competitors to map the competitive landscape.';


  // ── Assemble ──
  document.getElementById('summaryContent').innerHTML = `
    <div class="slide-header">
      <div class="slide-meta">Session 01 — Brand Foundations · ${today}</div>
      <h2 class="slide-title">Audit <em>Brief</em></h2>
      <p class="slide-subtitle">${all.length} competitors · ${direct} direct · ${indirect} indirect · ${analogous} analogous</p>
    </div>

    <div class="cw-insight-bar" style="margin-top:24px;">
      <span class="cw-insight-label">Summary</span>
      <span>Brand landscape mapped across colour, typography, positioning, and competitive strengths. Bedouin's white space is in Relational/Collective territory with an AI-native, group-first proposition.</span>
    </div>

    <div class="brief-grid">

      <div class="brief-panel">
        <div class="brief-panel-label">Colour Territory</div>
        <p class="brief-insight">${colourInsight}</p>
        <div class="brief-swatches">${swatchHtml || '<span class="brief-empty">No colour data yet</span>'}</div>
        <div class="brief-bars">${hueBarHtml || ''}</div>
      </div>

      <div class="brief-panel">
        <div class="brief-panel-label">Type Landscape</div>
        <p class="brief-insight">${typeInsight}</p>
        <div class="brief-bars">${typeBarsHtml || '<span class="brief-empty">No type data yet</span>'}</div>
      </div>

      <div class="brief-panel">
        <div class="brief-panel-label">Brand Positioning</div>
        <p class="brief-insight">${positionInsight}</p>
        <div class="brief-bars">${quadBarsHtml || '<span class="brief-empty">No matrix data yet</span>'}</div>
      </div>

      <div class="brief-panel">
        <div class="brief-panel-label">Most Defended Strengths</div>
        <p class="brief-insight">${strengthInsight}</p>
        <div class="brief-bars">${strengthBarsHtml || '<span class="brief-empty">No strength data yet</span>'}</div>
      </div>

    </div>

    <div class="slide-footer">
      <div class="slide-footer-logo">BED<span>∘</span>UIN</div>
      <div class="slide-footer-note">Confidential — Brand Strategy Session 01</div>
    </div>
  `;
}
