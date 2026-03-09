// ── COLOUR WHEEL, LANDSCAPE & TYPOGRAPHY ──
// Renders three views inside #cwOverlay:
//   1. Wheel       — logos orbiting a conic-gradient colour wheel, placed at their hue angle
//   2. Stripes     — full-width vertical bars sorted dark→neutral→red→…→purple
//   3. Typography  — competitors grouped into columns by their primary typeface style

// ── CONSTANTS ──
const CW_SIZE         = 600;   // stage px (square)
const CW_CX           = 300;   // centre x
const CW_CY           = 300;   // centre y
const CW_BASE_R       = 152;   // logo orbit radius — just outside the donut
const CW_STACK        = 38;    // px per extra radial ring
const CW_CLUSTER_DEG  = 24;    // °  — hues within this angle join one cluster
const CW_PER_RING     = 4;     // max logos per angular layer before adding a ring
const CW_ANG_SPREAD   = 6;     // ° between logos in the same radial ring


// ─────────────────────────────────────────
// COLOUR HELPERS
// ─────────────────────────────────────────

function hexToHsl(hex) {
  // Clean & parse
  hex = hex.replace(/^#/, '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

// Returns the best hex from a competitor's colors array (first valid 6-digit hex)
function getPrimaryHex(c) {
  if (!c.colors || !c.colors.length) return null;
  return c.colors.find(col => /^#[0-9a-fA-F]{6}$/.test(col)) || null;
}

// True if a colour is too dark/desaturated to be meaningfully chromatic
function isAchromatic(hsl) {
  return hsl.s < 18 || hsl.l < 10 || hsl.l > 92;
}

// Light-enough to use dark text on top?
function needsDarkText(hsl) {
  return hsl.l > 58;
}


// ─────────────────────────────────────────
// OPEN / CLOSE
// ─────────────────────────────────────────

function openColorWheel() {
  renderColorWheel();
  document.getElementById('cwOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeColorWheel() {
  document.getElementById('cwOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}


// ─────────────────────────────────────────
// TAB SWITCH
// ─────────────────────────────────────────

function switchCwTab(tab) {
  document.querySelectorAll('.cw-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === tab)
  );
  document.getElementById('cwWheelView').style.display   = tab === 'wheel'   ? '' : 'none';
  document.getElementById('cwStripesView').style.display = tab === 'stripes' ? '' : 'none';
}


// ─────────────────────────────────────────
// MAIN RENDER ENTRY
// ─────────────────────────────────────────

function renderColorWheel() {
  renderWheel();
  renderStripes();
  renderWheelInsight();
  renderStripesInsight();
}


// ─────────────────────────────────────────
// WHEEL VIEW
// ─────────────────────────────────────────

function renderWheel() {
  const stage       = document.getElementById('cwStage');
  const achromaticEl = document.getElementById('cwAchromatic');
  const all = (typeof competitors !== 'undefined') ? competitors : [];

  const chromatic   = [];
  const achromatic  = [];

  all.forEach(c => {
    const hex = getPrimaryHex(c);
    if (!hex) { achromatic.push({ c, hex: null }); return; }
    const hsl = hexToHsl(hex);
    if (isAchromatic(hsl)) {
      achromatic.push({ c, hex, hsl });
    } else {
      chromatic.push({ c, hex, hsl });
    }
  });

  // Sort chromatic by hue
  chromatic.sort((a, b) => a.hsl.h - b.hsl.h);

  // ── STEP 1: Group into angular clusters ──
  // Items within CW_CLUSTER_DEG of the cluster's running centre-hue join the same group.
  const groups = [];
  chromatic.forEach(item => {
    for (const g of groups) {
      let diff = Math.abs(item.hsl.h - g.centerHue);
      if (diff > 180) diff = 360 - diff;
      if (diff < CW_CLUSTER_DEG) {
        g.items.push(item);
        // Re-centre on the mean hue of the group
        g.centerHue = g.items.reduce((s, i) => s + i.hsl.h, 0) / g.items.length;
        return;
      }
    }
    groups.push({ centerHue: item.hsl.h, items: [item] });
  });

  // ── STEP 2: Assign angles & radii — fan angularly, ring radially ──
  // Within each group: up to CW_PER_RING items per radial ring,
  // spread CW_ANG_SPREAD° apart and centred on the group's mean hue.
  // Extra items overflow to the next ring outward.
  // Result: even a cluster of 8 only needs 2 rings (r₀ + r₁).
  groups.forEach(g => {
    g.items.sort((a, b) => a.hsl.h - b.hsl.h);
    const n = g.items.length;
    g.items.forEach((item, i) => {
      const ring     = Math.floor(i / CW_PER_RING);
      const ringIdx  = i % CW_PER_RING;
      const ringN    = Math.min(n - ring * CW_PER_RING, CW_PER_RING);
      // Centre the fan around the group's mean hue
      const angOffset = (ringIdx - (ringN - 1) / 2) * CW_ANG_SPREAD;
      const deg = g.centerHue + angOffset - 90;
      item.angle = deg * Math.PI / 180;
      item.r     = CW_BASE_R + ring * CW_STACK;
    });
  });

  // ── Build dot HTML ──
  const dotsHtml = chromatic.map(item => {
    const x = CW_CX + item.r * Math.cos(item.angle);
    const y = CW_CY + item.r * Math.sin(item.angle);
    const logoSrc = (typeof logoUrl === 'function') ? logoUrl(item.c) : null;
    const imgHtml = logoSrc
      ? `<img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(item.c.name)}"
              onerror="handleLogoError(this,'${escapeHtml(item.c.name)}','cw-dot-placeholder')">`
      : `<div class="cw-dot-placeholder">${escapeHtml(item.c.name.charAt(0))}</div>`;

    return `
      <div class="cw-dot cat-${escapeHtml(item.c.category)}"
           data-category="${escapeHtml(item.c.category)}"
           style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;"
           title="${escapeHtml(item.c.name)} — ${item.hex}">
        <div class="cw-dot-inner" style="border-color:${item.hex}55;">
          ${imgHtml}
        </div>
        <div class="cw-dot-label">${escapeHtml(item.c.name)}</div>
      </div>`;
  }).join('');

  stage.innerHTML = dotsHtml;

  // ── Achromatic list ──
  if (achromatic.length) {
    const itemsHtml = achromatic.map(a => {
      const src = (typeof logoUrl === 'function') ? logoUrl(a.c) : null;
      const imgHtml = src
        ? `<img class="cw-ach-logo" src="${escapeHtml(src)}" alt="${escapeHtml(a.c.name)}"
                onerror="handleLogoError(this,'${escapeHtml(a.c.name)}','cw-ach-placeholder')">`
        : `<div class="cw-ach-placeholder">${escapeHtml(a.c.name.charAt(0))}</div>`;
      const swatchHtml = a.hex
        ? `<span class="cw-ach-swatch" style="background:${a.hex}" title="${a.hex}"></span>`
        : '';
      return `
        <div class="cw-achromatic-item cat-${escapeHtml(a.c.category)}"
             data-category="${escapeHtml(a.c.category)}">
          ${imgHtml}
          <span class="cw-ach-name">${escapeHtml(a.c.name)}</span>
          ${swatchHtml}
        </div>`;
    }).join('');

    achromaticEl.innerHTML = `
      <div class="cw-achromatic-label">Neutral / achromatic brands (${achromatic.length})</div>
      ${itemsHtml}`;
    achromaticEl.style.display = 'flex';
  } else {
    achromaticEl.style.display = 'none';
  }
}


// ─────────────────────────────────────────
// STRIPES VIEW
// ─────────────────────────────────────────

function renderStripes() {
  const container = document.getElementById('cwStripes');
  const all = (typeof competitors !== 'undefined') ? competitors : [];

  const items = [];
  all.forEach(c => {
    const hex = getPrimaryHex(c);
    if (!hex) return;
    const hsl = hexToHsl(hex);
    items.push({ c, hex, hsl });
  });

  // Sort: achromatic (dark → light) first, then chromatic by hue
  const achromatic = items.filter(i => isAchromatic(i.hsl))
    .sort((a, b) => a.hsl.l - b.hsl.l);
  const chromatic  = items.filter(i => !isAchromatic(i.hsl))
    .sort((a, b) => a.hsl.h - b.hsl.h);

  const sorted = [...achromatic, ...chromatic];

  container.innerHTML = sorted.map(item => {
    const dark = !needsDarkText(item.hsl);
    const textCol  = dark ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.82)';
    const subCol   = dark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.42)';

    const logoSrc  = (typeof logoUrl === 'function') ? logoUrl(item.c) : null;
    const catLabel = (typeof formatCategory === 'function')
      ? formatCategory(item.c.category) : item.c.category;

    const imgHtml = logoSrc
      ? `<img class="cw-stripe-logo" src="${escapeHtml(logoSrc)}"
              alt="${escapeHtml(item.c.name)}"
              onerror="this.style.display='none'">`
      : `<div class="cw-stripe-initial" style="color:${textCol};">${escapeHtml(item.c.name.charAt(0))}</div>`;

    return `
      <div class="cw-stripe cat-${escapeHtml(item.c.category)}"
           data-category="${escapeHtml(item.c.category)}"
           style="background:${item.hex};"
           title="${escapeHtml(item.c.name)} — ${item.hex}">
        <div class="cw-stripe-content">
          <div class="cw-stripe-logo-wrap">${imgHtml}</div>
          <div class="cw-stripe-name"  style="color:${textCol};">${escapeHtml(item.c.name)}</div>
          <div class="cw-stripe-cat"   style="color:${subCol};">${catLabel}</div>
          <div class="cw-stripe-hex"   style="color:${subCol};">${item.hex}</div>
        </div>
      </div>`;
  }).join('');
}


// ─────────────────────────────────────────
// CATEGORY FILTER TOGGLE
// ─────────────────────────────────────────

function cwToggleCat(el) {
  el.classList.toggle('active');
  const cat   = el.dataset.cat;
  const isOn  = el.classList.contains('active');
  const opacity       = isOn ? '1'    : '0.05';
  const pointerEvents = isOn ? ''     : 'none';

  // Wheel dots
  document.querySelectorAll(`.cw-dot[data-category="${cat}"]`).forEach(d => {
    d.style.opacity       = opacity;
    d.style.pointerEvents = pointerEvents;
  });
  // Achromatic items
  document.querySelectorAll(`.cw-achromatic-item[data-category="${cat}"]`).forEach(d => {
    d.style.opacity       = opacity;
    d.style.pointerEvents = pointerEvents;
  });
  // Stripes
  document.querySelectorAll(`.cw-stripe[data-category="${cat}"]`).forEach(d => {
    d.style.opacity = opacity;
    d.style.flex    = isOn ? '' : '0.08';
  });
}


// ─────────────────────────────────────────
// TYPOGRAPHY VIEW
// ─────────────────────────────────────────

// Typeface bucket definitions — also define how to render the brand name in that style
const TYPO_BUCKETS = [
  { key: 'sans-serif', label: 'Sans-Serif',   fontStack: "'Inter','Helvetica Neue',sans-serif",  weight: '700', ls: '0' },
  { key: 'serif',      label: 'Serif',         fontStack: "'Playfair Display',Georgia,serif",     weight: '700', ls: '0.01em' },
  { key: 'expressive', label: 'Display',       fontStack: "'Syne',Impact,sans-serif",             weight: '800', ls: '-0.02em' },
  { key: 'script',     label: 'Script',        fontStack: "cursive",                              weight: '400', ls: '0.01em' },
  { key: 'mono',       label: 'Mono',          fontStack: "'DM Mono',Courier,monospace",          weight: '500', ls: '-0.03em' },
  { key: 'unknown',    label: 'Mixed / Other', fontStack: "inherit",                              weight: '600', ls: '0' },
];

// Classify a competitor's primary typeface style.
// Reads c.typography.style first (AI-generated entries with the new field),
// then falls back to regex over c.logo + c.artDir text.
function classifyTypography(c) {
  // Prefer structured field if present (future AI-generated entries)
  if (c.typography && c.typography.style) {
    const s = c.typography.style.toLowerCase();
    if (TYPO_BUCKETS.find(b => b.key === s)) return s;
  }

  const text = ((c.logo || '') + ' ' + (c.artDir || '')).toLowerCase();

  // Script / handwritten — check early (before serif catches "script sans")
  if (/\bscript\b|\bcursive\b|\bcalligraph|\bhandwrit|\bhand.drawn/.test(text)) return 'script';

  // Monospace
  if (/\bmono(space)?\b|\bcode font\b|\bterminal font\b|\btypewriter\b/.test(text)) return 'mono';

  // Expressive / display
  if (/\bdisplay type|\bdecorat|\billustrat|\bexpressive type|\bbespoke type|\bcustom lettering|\bcustom type|\bhand.craft/.test(text)) return 'expressive';

  // Serif — only when "serif" appears WITHOUT "sans" immediately before it
  const hasSans  = /sans[\s\-]?serif/.test(text);
  const hasSerif = /\bserif\b|\bslab\b|\btransitional\b/.test(text);
  if (hasSerif && !hasSans) return 'serif';

  // Sans-serif — the large majority of modern tech/travel brands
  if (hasSans || /\bgeometric\b|\bhumanist\b|\brounded\b|\bwordmark\b/.test(text)) return 'sans-serif';

  return 'unknown';
}

function renderTypography() {
  const container = document.getElementById('typoColumns');
  const insightEl = document.getElementById('typoInsight');
  if (!container || !insightEl) return;

  const all = (typeof competitors !== 'undefined') ? competitors : [];

  // Bucket brands
  const bucketMap = {};
  TYPO_BUCKETS.forEach(b => { bucketMap[b.key] = []; });
  all.forEach(c => {
    const style = classifyTypography(c);
    (bucketMap[style] || bucketMap['unknown']).push(c);
  });

  // Only render non-empty buckets
  const activeBuckets = TYPO_BUCKETS.filter(b => bucketMap[b.key].length > 0);

  container.innerHTML = activeBuckets.map(bucket => {
    const brands = bucketMap[bucket.key];

    const cardsHtml = brands.map(c => {
      const logoSrc = (typeof logoUrl === 'function') ? logoUrl(c) : null;
      const accent  = getPrimaryHex(c) || 'rgba(126,155,181,0.4)';
      const catLabel = (typeof formatCategory === 'function')
        ? formatCategory(c.category) : c.category;

      const imgHtml = logoSrc
        ? `<img class="cw-typo-logo" src="${escapeHtml(logoSrc)}"
                alt="${escapeHtml(c.name)}"
                onerror="handleLogoError(this,'${escapeHtml(c.name)}','cw-typo-placeholder')">`
        : `<div class="cw-typo-placeholder">${escapeHtml(c.name.charAt(0))}</div>`;

      return `
        <div class="cw-typo-card cat-${escapeHtml(c.category)}"
             data-category="${escapeHtml(c.category)}"
             style="border-left-color:${accent}80;">
          <div class="cw-typo-card-top">
            ${imgHtml}
            <div class="cw-typo-card-meta">
              <div class="cw-typo-name"
                   style="font-family:${bucket.fontStack};font-weight:${bucket.weight};letter-spacing:${bucket.ls};">
                ${escapeHtml(c.name)}
              </div>
              <div class="cw-typo-cat">${catLabel}</div>
            </div>
          </div>
          <div class="cw-typo-tagline">${escapeHtml(c.tagline)}</div>
        </div>`;
    }).join('');

    return `
      <div class="cw-typo-col">
        <div class="cw-typo-col-header">
          <span class="cw-typo-col-label">${bucket.label}</span>
          <span class="cw-typo-col-count">${brands.length}</span>
        </div>
        <div class="cw-typo-cards">${cardsHtml}</div>
      </div>`;
  }).join('');

  // ── Computed insight ──
  if (activeBuckets.length > 0) {
    const dominant  = activeBuckets.reduce((a, b) =>
      bucketMap[a.key].length >= bucketMap[b.key].length ? a : b
    );
    const domCount  = bucketMap[dominant.key].length;
    const total     = all.length;
    const pct       = Math.round(domCount / total * 100);
    const nonSans   = activeBuckets.filter(b => b.key !== 'sans-serif' && b.key !== 'unknown')
      .map(b => b.label.toLowerCase()).join(', ');
    insightEl.textContent =
      `${dominant.label} dominates — ${domCount} of ${total} brands (${pct}%). ` +
      (nonSans
        ? `${nonSans} are largely untapped — open territory for Bedouin's editorial voice.`
        : `Almost no typographic variation across the competitive set.`);
  }
}


// ─────────────────────────────────────────
// TYPOGRAPHY OVERLAY — OPEN / CLOSE / FILTER
// ─────────────────────────────────────────

function openTypography() {
  renderTypography();
  document.getElementById('typoOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeTypography() {
  document.getElementById('typoOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

function typoToggleCat(el) {
  el.classList.toggle('active');
  const cat           = el.dataset.cat;
  const isOn          = el.classList.contains('active');
  const opacity       = isOn ? '1'    : '0.05';
  const pointerEvents = isOn ? ''     : 'none';

  document.querySelectorAll(`#typoOverlay .cw-typo-card[data-category="${cat}"]`).forEach(d => {
    d.style.opacity       = opacity;
    d.style.pointerEvents = pointerEvents;
  });
}


// ─────────────────────────────────────────
// HUE-BAND INSIGHT HELPERS
// ─────────────────────────────────────────

// Groups a list of { hsl } chromatic items into 7 named hue bands.
// Returns array with { name, min, max, count } for each band.
function computeHueBands(chromatic) {
  const bands = [
    { name: 'Red',    min: 330, max: 30  },
    { name: 'Orange', min: 30,  max: 60  },
    { name: 'Yellow', min: 60,  max: 90  },
    { name: 'Green',  min: 90,  max: 150 },
    { name: 'Teal',   min: 150, max: 210 },
    { name: 'Blue',   min: 210, max: 270 },
    { name: 'Purple', min: 270, max: 330 },
  ];
  bands.forEach(b => {
    b.count = chromatic.filter(item => {
      const h = item.hsl.h;
      if (b.min > b.max) return h >= b.min || h < b.max; // wraps 360°
      return h >= b.min && h < b.max;
    }).length;
  });
  return bands;
}

function renderWheelInsight() {
  const el = document.getElementById('cwWheelInsightText');
  if (!el) return;

  const all = (typeof competitors !== 'undefined') ? competitors : [];
  const chromatic = [], achromatic = [];
  all.forEach(c => {
    const hex = getPrimaryHex(c);
    if (!hex) { achromatic.push(c); return; }
    const hsl = hexToHsl(hex);
    if (isAchromatic(hsl)) achromatic.push(c);
    else chromatic.push({ c, hex, hsl });
  });

  if (chromatic.length === 0) { el.textContent = ''; return; }

  const bands     = computeHueBands(chromatic);
  const busiest   = bands.reduce((a, b) => a.count >= b.count ? a : b);
  const openBands = bands.filter(b => b.count === 0).map(b => b.name.toLowerCase());

  let text = `${chromatic.length} chromatic · ${achromatic.length} achromatic — `;
  text += `${busiest.name} is the most claimed hue territory (${busiest.count} brands)`;
  if (openBands.length > 0) {
    const openStr = openBands.join(', ');
    text += `. ${openStr.charAt(0).toUpperCase() + openStr.slice(1)} is wide open for Bedouin.`;
  } else {
    text += ' — no hue band is entirely clear.';
  }
  el.textContent = text;
}

function renderStripesInsight() {
  const el = document.getElementById('cwStripesInsightText');
  if (!el) return;

  const all = (typeof competitors !== 'undefined') ? competitors : [];
  const chromatic = [];
  all.forEach(c => {
    const hex = getPrimaryHex(c);
    if (!hex) return;
    const hsl = hexToHsl(hex);
    if (!isAchromatic(hsl)) chromatic.push({ c, hex, hsl });
  });

  if (chromatic.length === 0) { el.textContent = ''; return; }

  const bands     = computeHueBands(chromatic);
  const busiest   = bands.reduce((a, b) => a.count >= b.count ? a : b);
  const openBands = bands.filter(b => b.count === 0).map(b => b.name.toLowerCase());

  let text = `${chromatic.length} brands with colour · `;
  text += `${busiest.name} holds the most entries (${busiest.count})`;
  if (openBands.length > 0) {
    const openStr = openBands.join(' and ');
    text += ` — ${openStr} is largely unclaimed territory.`;
  }
  el.textContent = text;
}
