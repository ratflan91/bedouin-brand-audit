// ── EXPORT PANEL ──
function toggleExport() {
  document.getElementById('exportPanel').classList.toggle('visible');
}

// ── JSON ──
function exportJSON() {
  const json = JSON.stringify(competitors, null, 2);
  navigator.clipboard.writeText(json);
  showToast('JSON copied — paste into Figma plugin (Table Creator or Pitchdeck)');
  toggleExport();
}

// ── CSV ──
function exportCSV() {
  const headers = ['name', 'tagline', 'category', 'logo', 'colorsDesc', 'tone', 'artDir', 'gap', 'strengths'];
  const rows = competitors.map(c =>
    headers.map(h => {
      const val = Array.isArray(c[h]) ? c[h].join(', ') : (c[h] || '');
      return `"${val.replace(/"/g, '""')}"`;
    }).join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'bedouin-competitor-audit.csv';
  a.click();
  showToast('CSV downloaded — import with Sheet.to.Figma plugin');
  toggleExport();
}

// ── FIGMA API GUIDE ──
function exportFigmaAPI() {
  const guide = `// FIGMA REST API SETUP GUIDE
// 1. Get your token: figma.com/settings → Personal access tokens
// 2. Get your file ID from the Figma URL
// 3. Use this structure to POST frames:

const FIGMA_TOKEN = 'YOUR_TOKEN_HERE';
const FILE_ID = 'YOUR_FILE_ID';

// Competitor data to create frames:
const competitors = ${JSON.stringify(competitors.map(c => ({ name: c.name, category: c.category, gap: c.gap })), null, 2)};

// See: https://www.figma.com/developers/api#post-nodes
// Recommend: use the Figma Plugin API instead for easier frame creation`;
  navigator.clipboard.writeText(guide);
  showToast('Figma API setup guide copied to clipboard');
  toggleExport();
}

// ── MARKDOWN ──
function copyMarkdown() {
  const md = competitors.map(c =>
    `## ${c.name}\n**Category:** ${c.category}\n**Tagline:** ${c.tagline}\n\n**Logo:** ${c.logo}\n**Colours:** ${c.colorsDesc}\n**Tone:** ${c.tone}\n**Art Direction:** ${c.artDir}\n\n**Bedouin Opportunity:** ${c.gap}\n\n---`
  ).join('\n\n');
  navigator.clipboard.writeText(md);
  showToast('Markdown copied — paste into Notion or FigJam');
  toggleExport();
}
