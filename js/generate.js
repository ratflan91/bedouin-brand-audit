// ── API KEY MANAGEMENT ──
const API_KEY_STORAGE = 'bedouin_anthropic_key';
const LOGO_TOKEN_STORAGE = 'bedouin_logo_token';

function getLogoToken() {
  return localStorage.getItem(LOGO_TOKEN_STORAGE) || '';
}

function setLogoToken(val) {
  localStorage.setItem(LOGO_TOKEN_STORAGE, val.trim());
}

function handleLogoTokenInput(e) {
  if (e.key === 'Enter' || e.type === 'blur') {
    const val = e.target.value.trim();
    if (val) {
      setLogoToken(val);
      e.target.value = '';
      e.target.placeholder = 'Token saved ✓';
      setTimeout(() => { e.target.placeholder = 'pk_…'; }, 2000);
      showToast('Logo token saved — refresh to reload logos');
    }
  }
}

function getApiKey() {
  return localStorage.getItem(API_KEY_STORAGE) || '';
}

function setApiKey(key) {
  localStorage.setItem(API_KEY_STORAGE, key.trim());
  updateApiKeyStatus();
}

function updateApiKeyStatus() {
  const key = getApiKey();
  const status = document.getElementById('apiKeyStatus');
  if (status) {
    if (key) {
      status.textContent = '● Key set';
      status.classList.add('set');
    } else {
      status.textContent = '○ No key';
      status.classList.remove('set');
    }
  }
  const banner = document.getElementById('apiBanner');
  if (banner) {
    banner.classList.toggle('visible', !key);
  }
}

function handleApiKeyInput(e) {
  if (e.key === 'Enter' || e.type === 'blur') {
    const val = e.target.value.trim();
    if (val) {
      setApiKey(val);
      e.target.value = '';
      e.target.placeholder = 'Key saved ✓';
      setTimeout(() => { e.target.placeholder = 'sk-ant-…'; }, 2000);
      showToast('API key saved');
    }
  }
}

// ── SHARED API CALL ──
async function callClaude(prompt, maxTokens = 1000) {
  const apiKey = getApiKey();
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `API error ${response.status}`);
  }
  const data = await response.json();
  return data.content[0].text;
}

// ── SINGLE GENERATION ──
async function generateSingle(name) {
  const loadingId = insertLoadingCard(name);
  try {
    const raw = await callClaude(buildPrompt(name));
    const clean = raw.replace(/```json|```/g, '').trim();
    const competitor = JSON.parse(clean);
    competitor.id = Date.now() + Math.random();
    removeLoadingCard(loadingId);
    addCompetitor(competitor);
    renderCards();
    flashNewCard(competitor.id);
    return competitor.name;
  } catch (e) {
    removeLoadingCard(loadingId);
    throw e;
  }
}

// ── GENERATE (single or batch) ──
async function generateCompetitor() {
  const input = document.getElementById('competitorInput');
  const raw = input.value.trim();
  if (!raw) { flashInput(); return; }

  if (!getApiKey()) {
    document.getElementById('apiBanner').classList.add('visible');
    document.getElementById('apiKeyInput').focus();
    showToast('Add your Anthropic API key first');
    return;
  }

  // Split by comma for batch support
  const names = raw.split(',').map(n => n.trim()).filter(Boolean);

  input.value = '';
  input.placeholder = names.length > 1 ? `Generating ${names.length} profiles…` : 'Analysing…';
  document.getElementById('aiThinking').classList.add('visible');

  if (names.length === 1) {
    try {
      const generated = await generateSingle(names[0]);
      showToast(`✦ ${generated} profile generated`);
    } catch (e) {
      const msg = e.message.includes('401')
        ? 'Invalid API key — check your key and try again'
        : `Generation failed — ${e.message}`;
      showToast(msg);
      console.error(e);
    }
  } else {
    // Batch: fire all in parallel, collect results
    const results = await Promise.allSettled(names.map(n => generateSingle(n)));
    const succeeded = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.length - succeeded;
    if (failed === 0) {
      showToast(`✦ ${succeeded} profiles generated`);
    } else {
      showToast(`${succeeded} generated, ${failed} failed — check console`);
    }
  }

  document.getElementById('aiThinking').classList.remove('visible');
  input.placeholder = 'Type competitors → comma-separate for batch, e.g. "Airbnb, Hopper, Tripgenie"';
}

// ── AI SUGGESTIONS ──
async function suggestCompetitors() {
  if (!getApiKey()) {
    document.getElementById('apiBanner').classList.add('visible');
    document.getElementById('apiKeyInput').focus();
    showToast('Add your Anthropic API key first');
    return;
  }

  const btn = document.getElementById('suggestBtn');
  btn.textContent = 'Thinking…';
  btn.disabled = true;
  document.getElementById('aiThinking').classList.add('visible');

  const alreadyMapped = competitors.map(c => c.name).join(', ');

  const prompt = `You are a senior brand strategist advising Bedouin, an AI-native collaborative travel planning app. Bedouin's principles: Intelligent Companion, Shared Not Solo, From Intent to Journey, Earned Confidence, Restless by Nature.

Already mapped competitors: ${alreadyMapped || 'none yet'}

Suggest 8 competitors NOT already in this list that would be most valuable to audit — a mix of direct (travel/AI planning apps), indirect (OTAs, social, maps), and analogous (inspiring brands from other industries).

Return ONLY a raw JSON array (no markdown, no explanation):
[
  { "name": "Brand Name", "reason": "4-8 word reason why it's relevant for Bedouin" },
  ...
]`;

  try {
    const raw = await callClaude(prompt, 600);
    const clean = raw.replace(/```json|```/g, '').trim();
    const suggestions = JSON.parse(clean);
    renderSuggestions(suggestions);
  } catch (e) {
    showToast(`Suggestions failed — ${e.message}`);
    console.error(e);
  }

  document.getElementById('aiThinking').classList.remove('visible');
  btn.textContent = 'Suggest →';
  btn.disabled = false;
}

function renderSuggestions(suggestions) {
  const area = document.getElementById('suggestionsArea');
  area.innerHTML = suggestions.map(s => `
    <div class="suggestion-chip" onclick="acceptSuggestion('${escapeHtml(s.name)}', this)" title="${escapeHtml(s.reason)}">
      <span class="chip-name">${escapeHtml(s.name)}</span>
      <span class="chip-reason">${escapeHtml(s.reason)}</span>
    </div>
  `).join('');
  area.classList.add('visible');
}

async function acceptSuggestion(name, chipEl) {
  if (!getApiKey()) {
    showToast('Add your Anthropic API key first');
    return;
  }
  chipEl.classList.add('loading');
  chipEl.style.pointerEvents = 'none';
  document.getElementById('aiThinking').classList.add('visible');
  try {
    const generated = await generateSingle(name);
    chipEl.classList.remove('loading');
    chipEl.classList.add('done');
    chipEl.style.pointerEvents = 'none';
    showToast(`✦ ${generated} profile generated`);
  } catch (e) {
    chipEl.classList.remove('loading');
    chipEl.style.pointerEvents = '';
    showToast(`Failed to generate ${name}`);
    console.error(e);
  }
  document.getElementById('aiThinking').classList.remove('visible');
}

// ── PROMPTS ──
function buildPrompt(name) {
  return `You are a senior brand strategist conducting a competitor audit for Bedouin, an AI-native collaborative travel planning app. Bedouin's brand principles: Intelligent Companion, Shared Not Solo, From Intent to Journey, Earned Confidence, Restless by Nature.

Generate a competitor profile for: "${name}"

Determine if this is:
- "direct": a travel planning / itinerary / AI travel app
- "indirect": something that steals the same user time/intent (social, OTA, maps, AI assistant)
- "analogous": a brand from another industry with design/brand lessons for Bedouin

Return ONLY a raw JSON object (no markdown, no backticks, no explanation):
{
  "name": "string - the brand name",
  "tagline": "string - 4-7 word descriptor of their positioning",
  "category": "direct|indirect|analogous",
  "tags": ["array", "from", "this list only: direct, indirect, analogous, ai-travel, discovery, ota, hospitality, productivity, fintech, social"],
  "domain": "string - the primary domain for this brand e.g. airbnb.com (used for logo fetching)",
  "colors": ["#hex1", "#hex2", "#hex3"],
  "logo": "string - 1-2 sentences on logo style, typeface feel, icon if any, brand signal it sends",
  "colorsDesc": "string - 1-2 sentences on their colour palette, what it communicates, emotional tone",
  "tone": "string - 1-2 sentences on tone of voice, key phrases they use, personality",
  "artDir": "string - 1-2 sentences on art direction, photography style, layout approach",
  "gap": "string - 1-2 sentences on the specific gap or opportunity this competitor reveals for Bedouin",
  "strengths": ["max 3 short strength tags"],
  "matrix": {
    "x": 0-100 integer where 0=purely Transactional and 100=purely Relational,
    "y": 0-100 integer where 0=purely Individual and 100=purely Collective
  },
  "typography": {
    "style": "sans-serif|serif|script|expressive|mono — primary typeface classification",
    "weight": "light|regular|bold|black — predominant weight in their brand",
    "character": "geometric|humanist|editorial|slab|rounded|custom — typeface personality",
    "notable": "specific font name if known (e.g. 'GT Walsheim', 'Circular', 'Tiempos'), else empty string"
  }
}`;
}
