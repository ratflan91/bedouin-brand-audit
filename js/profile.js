// ── COMPETITOR BRAND PROFILE ──
// Opens a full-screen presentation-quality view for a single competitor.
// Panels: Logo · Voice · Website · Colours · Art Direction · App/Mobile · Opportunity

let profileIndex = 0;

// ─────────────────────────────────────────
// OPEN / CLOSE / NAV
// ─────────────────────────────────────────

function openProfile(id) {
  const idx = competitors.findIndex(c => c.id === id);
  if (idx === -1) return;
  profileIndex = idx;
  _renderProfile(competitors[profileIndex]);
  document.getElementById('profileOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeProfile() {
  document.getElementById('profileOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

function navProfile(dir) {
  profileIndex = (profileIndex + dir + competitors.length) % competitors.length;
  _renderProfile(competitors[profileIndex]);
  // Scroll page back to top
  const page = document.getElementById('profilePage');
  if (page) page.scrollTop = 0;
}

// Keyboard: arrow keys navigate, Escape closes
document.addEventListener('keydown', e => {
  const overlay = document.getElementById('profileOverlay');
  if (!overlay || !overlay.classList.contains('visible')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); navProfile(1); }
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); navProfile(-1); }
  if (e.key === 'Escape') closeProfile();
});


// ─────────────────────────────────────────
// COLOUR HELPERS
// ─────────────────────────────────────────

// Returns the most visually distinctive brand color (skips pure white/light)
function _bestPanelColor(colors) {
  if (!colors || !colors.length) return '#1A2535';
  for (const hex of colors) {
    if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) continue;
    const r = parseInt(hex.slice(1,3),16)/255;
    const g = parseInt(hex.slice(3,5),16)/255;
    const b = parseInt(hex.slice(5,7),16)/255;
    const l = 0.2126*r + 0.7152*g + 0.0722*b;
    if (l < 0.82) return hex;  // not too light
  }
  return colors[0] || '#1A2535';
}

// White or dark text depending on background luminance
function _textOnColor(hex) {
  if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) return 'rgba(236,236,236,0.92)';
  const r = parseInt(hex.slice(1,3),16)/255;
  const g = parseInt(hex.slice(3,5),16)/255;
  const b = parseInt(hex.slice(5,7),16)/255;
  const l = 0.2126*r + 0.7152*g + 0.0722*b;
  return l > 0.45 ? 'rgba(8,11,14,0.9)' : 'rgba(236,236,236,0.92)';
}

// Muted version of text color for secondary labels on colored bg
function _mutedOnColor(hex) {
  const t = _textOnColor(hex);
  return t.includes('8,11') ? 'rgba(8,11,14,0.55)' : 'rgba(236,236,236,0.5)';
}


// ─────────────────────────────────────────
// UTILITY HELPERS
// ─────────────────────────────────────────

// Extract first sentence (stops at ". " or end of string)
function _firstSentence(str) {
  if (!str) return '';
  const m = str.match(/^[^.!?]+[.!?]/);
  return m ? m[0].replace(/[.!?]$/, '') : str.split('.')[0];
}

// screenshot URL via thum.io (free, no auth)
// Note: viewportWidth is a paid param — use width/390 only for mobile crop
function _screenshotUrl(domain, mode) {
  if (!domain) return '';
  const base = 'https://image.thum.io/get';
  if (mode === 'mobile')
    return `${base}/width/390/crop/780/noanimate/https://${domain}`;
  return `${base}/width/1200/crop/800/noanimate/https://${domain}`;
}

// Brand matrix → human quadrant label
function _quadrantLabel(matrix) {
  if (!matrix) return '';
  const x = matrix.x >= 50 ? 'Relational'    : 'Transactional';
  const y = matrix.y >= 50 ? 'Collective'     : 'Individual';
  return `${x} + ${y}`;
}

// Called by onerror on screenshot images
function profileScreenshotError(img) {
  const wrap = img.parentNode;
  // Hide skeleton + img
  const skel = wrap.querySelector('.screenshot-skeleton');
  if (skel) skel.style.display = 'none';
  img.style.display = 'none';
  // Show fallback
  const domain = img.dataset.domain || '';
  const err = document.createElement('div');
  err.className = 'screenshot-error';
  err.innerHTML = `<span class="screenshot-error-icon">↗</span><span class="screenshot-error-label">${escapeHtml(domain)}</span>`;
  wrap.appendChild(err);
}


// ─────────────────────────────────────────
// RENDER
// ─────────────────────────────────────────

function _renderProfile(c) {
  const page    = document.getElementById('profilePage');
  const toolId  = document.getElementById('profileToolbarId');
  const btnPrev = document.getElementById('profilePrev');
  const btnNext = document.getElementById('profileNext');

  if (!page) return;

  // Toolbar state
  if (toolId) {
    const catLabel = (typeof formatCategory === 'function') ? formatCategory(c.category) : c.category;
    toolId.innerHTML = `<strong>${escapeHtml(c.name)}</strong><span class="profile-tb-sep">·</span><span class="profile-tb-cat">${catLabel}</span><span class="profile-tb-idx">${profileIndex + 1} / ${competitors.length}</span>`;
  }
  if (btnPrev) btnPrev.disabled = false;
  if (btnNext) btnNext.disabled = false;

  // ── Colour setup ──
  const panelColor = _bestPanelColor(c.colors);
  const textCol    = _textOnColor(panelColor);
  const mutedCol   = _mutedOnColor(panelColor);

  // ── Logo panel ──
  const logoSrc  = (typeof logoUrl === 'function') ? logoUrl(c) : null;
  const logoImgHtml = logoSrc
    ? `<img class="prof-logo-img" src="${escapeHtml(logoSrc)}"
            data-domain="${escapeHtml(c.domain || '')}"
            alt="${escapeHtml(c.name)}"
            onerror="handleLogoError(this,'${escapeHtml(c.name)}','prof-logo-placeholder')">`
    : `<div class="prof-logo-placeholder">${escapeHtml(c.name.charAt(0))}</div>`;

  const typoLine = c.typography && c.typography.notable
    ? `<span class="prof-type-note">${escapeHtml(c.typography.notable)}</span>` : '';

  const logoPanelHtml = `
    <div class="prof-panel prof-panel--logo" style="background:${panelColor}; color:${textCol};" aria-label="Logo">
      <div class="prof-panel-label" style="color:${mutedCol};">Logo</div>
      <div class="prof-logo-stage">${logoImgHtml}</div>
      <p class="prof-panel-desc" style="color:${mutedCol};">${escapeHtml(c.logo)}${typoLine}</p>
    </div>`;

  // ── Voice panel ──
  const quote = _firstSentence(c.tone);
  const voicePanelHtml = `
    <div class="prof-panel prof-panel--voice" style="background:${panelColor}; color:${textCol};" aria-label="Tone of voice">
      <div class="prof-panel-label" style="color:${mutedCol};">Tone of Voice</div>
      <blockquote class="prof-quote">"${escapeHtml(quote)}"</blockquote>
      <p class="prof-panel-desc prof-voice-full" style="color:${mutedCol};">${escapeHtml(c.tone)}</p>
    </div>`;

  // ── Website panel (spans 2 rows) ──
  const desktopSrc = c.domain ? _screenshotUrl(c.domain, 'desktop') : '';
  const websitePanelHtml = `
    <div class="prof-panel prof-panel--website" aria-label="Website">
      <div class="prof-panel-label">Website</div>
      <div class="browser-chrome">
        <div class="browser-bar">
          <span class="browser-dots"><i></i><i></i><i></i></span>
          <span class="browser-url">${escapeHtml(c.domain || '')}</span>
        </div>
        <div class="screenshot-wrap">
          <div class="screenshot-skeleton"></div>
          ${desktopSrc
            ? `<img src="${escapeHtml(desktopSrc)}"
                    data-domain="${escapeHtml(c.domain || '')}"
                    alt="${escapeHtml(c.name)} website"
                    onload="this.previousElementSibling.style.display='none'"
                    onerror="profileScreenshotError(this)">`
            : '<div class="screenshot-error"><span class="screenshot-error-icon">↗</span></div>'
          }
        </div>
      </div>
    </div>`;

  // ── Colours panel ──
  const swatchBands = (c.colors || []).map(col =>
    `<div class="prof-swatch-band" style="background:${escapeHtml(col)};" title="${escapeHtml(col)}">
       <span class="prof-swatch-hex">${escapeHtml(col)}</span>
     </div>`
  ).join('');
  const coloursPanelHtml = `
    <div class="prof-panel prof-panel--colours" aria-label="Colours">
      <div class="prof-panel-label">Colours</div>
      <div class="prof-swatch-bands">${swatchBands}</div>
      <p class="prof-panel-desc">${escapeHtml(c.colorsDesc || '')}</p>
    </div>`;

  // ── Art Direction panel ──
  const strengthChips = (c.strengths || []).map(s =>
    `<span class="prof-strength-chip">${escapeHtml(s)}</span>`
  ).join('');
  const artDirPanelHtml = `
    <div class="prof-panel prof-panel--artdir" aria-label="Art direction">
      <div class="prof-panel-label">Art Direction</div>
      <p class="prof-artdir-text">${escapeHtml(c.artDir || '')}</p>
      <div class="prof-strength-chips">${strengthChips}</div>
    </div>`;

  // ── Gap / Opportunity panel ──
  const matrixBadge = c.matrix
    ? `<div class="prof-matrix-chip">${escapeHtml(_quadrantLabel(c.matrix))}</div>` : '';
  const gapPanelHtml = `
    <div class="prof-panel prof-panel--gap" aria-label="Bedouin opportunity">
      <div class="prof-panel-label">Bedouin Opportunity <span class="prof-star">✦</span></div>
      <p class="prof-gap-text">${escapeHtml(c.gap || '')}</p>
      ${matrixBadge}
    </div>`;

  // ── Profile header ──
  const catLabel = (typeof formatCategory === 'function') ? formatCategory(c.category) : c.category;
  const headerLogoHtml = logoSrc
    ? `<img class="profile-logo-sm" src="${escapeHtml(logoSrc)}"
              data-domain="${escapeHtml(c.domain || '')}"
              alt="${escapeHtml(c.name)}"
              onerror="handleLogoError(this,'${escapeHtml(c.name)}','profile-logo-sm-placeholder')">`
    : `<div class="profile-logo-sm-placeholder">${escapeHtml(c.name.charAt(0))}</div>`;

  const headerHtml = `
    <div class="profile-header">
      <div class="profile-session">Session 01 — Brand Foundations</div>
      <div class="profile-identity-row">
        ${headerLogoHtml}
        <div class="profile-name-group">
          <h1 class="profile-name">${escapeHtml(c.name)}</h1>
          <div class="profile-tagline">${escapeHtml(c.tagline)}</div>
        </div>
        <div class="profile-cat-badge cat-${escapeHtml(c.category)}">${catLabel}</div>
      </div>
    </div>`;

  // ── Assemble ──
  page.innerHTML = `
    ${headerHtml}
    <div class="profile-grid">
      ${logoPanelHtml}
      ${voicePanelHtml}
      ${websitePanelHtml}
      ${coloursPanelHtml}
      ${artDirPanelHtml}
      ${gapPanelHtml}
    </div>
  `;
}
