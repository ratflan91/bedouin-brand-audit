// ── GAP SUMMARY SLIDE ──
function openSlide() {
  renderSlide();
  document.getElementById('slideOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeSlide() {
  document.getElementById('slideOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSlide();
});

function renderSlide() {
  const categories = ['direct', 'indirect', 'analogous'];
  const labels = { direct: 'Direct Competitors', indirect: 'Indirect Competitors', analogous: 'Analogous Brands' };

  const sections = categories.map(cat => {
    const items = competitors.filter(c => c.category === cat);
    if (!items.length) return '';

    const cards = items.map(c => {
      const logoSrc = logoUrl(c);
      const logoHtml = logoSrc
        ? `<img class="slide-logo" src="${escapeHtml(logoSrc)}" data-domain="${escapeHtml(c.domain || '')}" alt="${escapeHtml(c.name)}" onerror="handleLogoError(this, '${escapeHtml(c.name)}', 'slide-logo-placeholder')">`
        : `<div class="slide-logo-placeholder">${escapeHtml(c.name.charAt(0))}</div>`;
      return `
        <div class="slide-gap-card">
          <div class="slide-card-header">
            ${logoHtml}
            <div class="slide-card-name">${escapeHtml(c.name)}</div>
          </div>
          <div class="slide-card-gap">${escapeHtml(c.gap)}</div>
          <div class="slide-card-strengths">
            ${c.strengths.map(s => `<span class="slide-strength">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="slide-section">
        <div class="slide-section-label">${labels[cat]}</div>
        <div class="slide-section-grid">${cards}</div>
      </div>
    `;
  }).join('');

  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  document.getElementById('slideContent').innerHTML = `
    <div class="slide-header">
      <div class="slide-meta">Session 01 — Brand Foundations · ${today}</div>
      <h2 class="slide-title">Bedouin <em>Opportunity</em> Map</h2>
      <p class="slide-subtitle">${competitors.length} competitors mapped · ${competitors.length} gaps identified</p>
    </div>
    <div class="cw-insight-bar" style="margin-top:24px;">
      <span class="cw-insight-label">Observation</span>
      <span id="slideInsightText"></span>
    </div>
    <div class="slide-body">${sections}</div>
    <div class="slide-footer">
      <div class="slide-footer-logo">BED<span>∘</span>UIN</div>
      <div class="slide-footer-note">Confidential — Brand Strategy Session</div>
    </div>
  `;

  renderSlideInsight();
}

function renderSlideInsight() {
  const el = document.getElementById('slideInsightText');
  if (!el) return;

  const all = (typeof competitors !== 'undefined') ? competitors : [];
  if (!all.length) { el.textContent = ''; return; }

  const direct   = all.filter(c => c.category === 'direct').length;
  const indirect = all.filter(c => c.category === 'indirect').length;
  const analogous = all.filter(c => c.category === 'analogous').length;

  // Tally all competitor strengths → most-claimed = most contested territory
  const strengthMap = {};
  all.forEach(c => {
    (c.strengths || []).forEach(s => {
      const key = s.toLowerCase().trim();
      strengthMap[key] = (strengthMap[key] || 0) + 1;
    });
  });

  const sorted = Object.entries(strengthMap).sort((a, b) => b[1] - a[1]);
  const topStrength = sorted[0];
  const uniqueCount = sorted.length;

  let text = `${all.length} gaps identified — ${direct} direct · ${indirect} indirect · ${analogous} analogous`;
  if (topStrength) {
    const label = topStrength[0].charAt(0).toUpperCase() + topStrength[0].slice(1);
    text += ` · "${label}" is the most defended strength (${topStrength[1]} brands)`;
  }
  text += ` · ${uniqueCount} distinct competitive angles mapped`;

  el.textContent = text;
}

function copySlideMarkdown() {
  const categories = ['direct', 'indirect', 'analogous'];
  const labels = { direct: 'Direct Competitors', indirect: 'Indirect Competitors', analogous: 'Analogous Brands' };

  const lines = ['# Bedouin — Opportunity Map\n'];
  categories.forEach(cat => {
    const items = competitors.filter(c => c.category === cat);
    if (!items.length) return;
    lines.push(`## ${labels[cat]}\n`);
    items.forEach(c => {
      lines.push(`**${c.name}** — ${c.tagline}`);
      lines.push(`> ${c.gap}`);
      lines.push(`Strengths: ${c.strengths.join(' · ')}\n`);
    });
  });

  navigator.clipboard.writeText(lines.join('\n'));
  showToast('Slide content copied as Markdown');
}
