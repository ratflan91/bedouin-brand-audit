// ── BRAND PRINCIPLES ──
// Bedouin's internal brand strategy, derived from Session 01.
// Content sourced from bedouin-brand-session-01.html.

function openPrinciples() {
  renderPrinciples();
  document.getElementById('principlesOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closePrinciples() {
  document.getElementById('principlesOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  const overlay = document.getElementById('principlesOverlay');
  if (overlay && overlay.classList.contains('visible') && e.key === 'Escape') {
    closePrinciples();
  }
});


// ─────────────────────────────────────────
// DATA
// ─────────────────────────────────────────

const BRAND_PRINCIPLES = [
  {
    num: '01',
    title: 'The Intelligent Companion',
    quote: 'Not a tool. A thinking partner.',
    body: "Bedouin's AI isn't a feature toggle. It's the personality beneath everything — present, contextual, reducing cognitive load without announcing itself. The brand must feel like it knows what you need before you ask. Every visual, copy, and interaction design decision should ask: does this feel like it's working for the traveller, or working against them?",
    pillars: ['Oasis AI', 'Contextual', 'Frictionless'],
  },
  {
    num: '02',
    title: 'Shared, Not Solo',
    quote: 'The trip belongs to everyone in the workspace.',
    body: "The collaboration engine is Bedouin's sharpest differentiator — and the brand must embody collective energy. Not the lone explorer aesthetic of most travel apps. The visual language should feel like a shared canvas: layered, participatory, alive. Think group trip energy without the chaos.",
    pillars: ['Collaboration', 'Group Travel', 'Multi-voice'],
  },
  {
    num: '03',
    title: 'From Intent to Journey',
    quote: 'The space between idea and departure.',
    body: "Bedouin owns the pre-booking moment — where ideas exist but plans haven't formed. The brand should feel like the first exhale after deciding to go. That anticipatory tension: structured enough to trust, open enough to inspire. Directional momentum, not arrival. The journey, not the destination poster.",
    pillars: ['Pre-booking', 'Discovery', 'Momentum'],
  },
  {
    num: '04',
    title: 'Earned Confidence',
    quote: 'Premium without pretension.',
    body: "Bedouin is building a proprietary behavioural graph — compounding data advantage that gets smarter with every trip. The brand earns authority, not buys it. Sophisticated but never cold. Confident, not arrogant. Think: the trusted local, not the luxury hotel lobby. Visually, this means precision over excess.",
    pillars: ['Authority', 'Data Moat', 'Trust'],
  },
  {
    num: '05',
    title: 'Restless by Nature',
    quote: 'Always moving. Always optimising.',
    body: "The name Bedouin — nomadic, adaptive, horizon-seeking — is a brand permission slip. The brand should carry energy and forward motion without being hyperactive. It's the app for people who think about their next trip while they're on the current one. The visual language should have tension, momentum, and a sense of perpetual becoming.",
    pillars: ['Nomadic', 'Dynamic', 'Forward-looking'],
  },
];

const MESSAGING_HIERARCHY = [
  { level: 'Hero',        copy: '"Adventure, organised."' },
  { level: 'Positioning', copy: '"The shared workspace where the idea becomes the trip."' },
  { level: 'Value props', copy: 'AI that anticipates · Group-native collaboration · Pre-booking to departure' },
  { level: 'Proof points', copy: 'Oasis AI · Trip workspace · Real-time collaboration · Contextual memory' },
  { level: 'Promise',     copy: '"You bring the people. We handle the rest."' },
];

const TONE_OF_VOICE = [
  {
    quality: 'Intelligent, not clinical',
    desc: 'Speaks like someone who\'s been, not someone who\'s selling. Knowledgeable without showing off.',
    do: '"Your group\'s check-in is sorted. We noticed three of you land before noon."',
    dont: '"Utilise our AI-powered check-in optimisation feature for enhanced travel efficiency."',
  },
  {
    quality: 'Collective, not solo',
    desc: '"We" framing in group contexts. Always aware of the group — decisions are shared, not handed down.',
    do: '"Everyone voted. Lisbon wins. Here\'s what that looks like."',
    dont: '"Your personalised trip awaits. We\'ve built it just for you."',
  },
  {
    quality: 'Confident brevity',
    desc: 'Short sentences. Strong verbs. No filler, no hedging. The brand that doesn\'t over-explain.',
    do: '"Trip saved. Three people still need to confirm flights."',
    dont: '"We\'ve gone ahead and automatically saved your trip details. You may want to check that all members have also confirmed their travel arrangements at their earliest convenience."',
  },
  {
    quality: 'Warm precision',
    desc: 'Exact information delivered with genuine care. Helpful without being clinical, warm without being vague.',
    do: '"Heads up — flights to Rome are 40% cheaper next Tuesday. Worth a conversation?"',
    dont: '"Flight prices may fluctuate. We recommend checking regularly for the best rates."',
  },
];

const VISUAL_DIRECTION = [
  {
    theme: 'Connectedness',
    directions: [
      {
        name: 'Network Warmth',
        desc: 'Visual language of connection without the cold iconography of SaaS. Thread, fabric, woven paths — shared origin points with diverging routes.',
        tags: ['Geometric line systems', 'Warm trace photography', 'Overlapping type layers'],
      },
      {
        name: 'Shared Canvas',
        desc: 'Multiple hands building one thing. The visual language of collaboration — elevated and designed. Post-its, collage, layered.',
        tags: ['Layered composition', 'Multi-mark systems', 'Handmade texture'],
      },
    ],
  },
  {
    theme: 'Intelligence',
    directions: [
      {
        name: 'Quiet Precision',
        desc: 'AI that doesn\'t announce itself. Clean information density. The interface that feels like it already knows — not like it\'s loading or computing.',
        tags: ['Tight typographic grids', 'Functional micro-animation', 'Dark information density'],
      },
      {
        name: 'Earned Simplicity',
        desc: 'Whitespace as confidence. Reduction as intelligence. The brand that doesn\'t need to shout to be trusted.',
        tags: ['Architectural minimalism', 'Swiss editorial typography', 'Considered negative space'],
      },
    ],
  },
  {
    theme: 'Motion',
    directions: [
      {
        name: 'Directional Energy',
        desc: 'The brand always moves forward. Diagonal lines, vectors, the suggestion of travel in static compositions. Never static-feeling, even at rest.',
        tags: ['Diagonal compositional axes', 'Long-exposure photography', 'Vector trace motifs'],
      },
      {
        name: 'Horizon Seeking',
        desc: 'The Bedouin spirit — always towards the next. Landscape-format, wide horizon, the visual grammar of going somewhere.',
        tags: ['Wide-format landscapes', 'Horizon-line compositions', 'Dusk / dawn palettes'],
      },
    ],
  },
];


// ─────────────────────────────────────────
// RENDER
// ─────────────────────────────────────────

function renderPrinciples() {
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  // ── Section 1: Core Principles ──
  const principleCards = BRAND_PRINCIPLES.map(p => `
    <div class="principle-card">
      <div class="principle-num">${p.num} —</div>
      <div class="principle-content">
        <div class="principle-title">${p.title}</div>
        <blockquote class="principle-quote">"${p.quote}"</blockquote>
        <p class="principle-body">${p.body}</p>
        <div class="principle-pillars">
          ${p.pillars.map(pl => `<span class="slide-strength">${pl}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  // ── Section 2: Messaging Hierarchy ──
  const msgRows = MESSAGING_HIERARCHY.map((m, i) => `
    <div class="msg-level">
      <div class="msg-level-label">${m.level}</div>
      <div class="msg-level-copy">${m.copy}</div>
      <div class="msg-level-bar" style="width:${100 - i * 16}%"></div>
    </div>
  `).join('');

  // ── Section 3: Tone of Voice ──
  const tovRows = TONE_OF_VOICE.map(t => `
    <div class="tov-row">
      <div class="tov-quality">${t.quality}</div>
      <div class="tov-desc">${t.desc}</div>
      <div class="tov-examples">
        <div class="tov-do"><span class="tov-label tov-label--do">DO</span>${t.do}</div>
        <div class="tov-dont"><span class="tov-label tov-label--dont">DON'T</span>${t.dont}</div>
      </div>
    </div>
  `).join('');

  // ── Section 4: Visual Direction ──
  const vdCards = VISUAL_DIRECTION.map(theme => `
    <div class="vd-theme">
      <div class="vd-theme-label">${theme.theme}</div>
      <div class="vd-directions">
        ${theme.directions.map(d => `
          <div class="vd-direction">
            <div class="vd-direction-name">${d.name}</div>
            <p class="vd-direction-desc">${d.desc}</p>
            <div class="principle-pillars">
              ${d.tags.map(tag => `<span class="slide-strength">${tag}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.getElementById('principlesContent').innerHTML = `
    <div class="slide-header">
      <div class="slide-meta">Session 01 — Brand Foundations · ${today}</div>
      <h2 class="slide-title">Brand <em>Principles</em></h2>
      <p class="slide-subtitle">Five creative decision filters derived from Bedouin's product vision and market position.</p>
    </div>

    <div class="cw-insight-bar" style="margin-top:24px;">
      <span class="cw-insight-label">Foundation</span>
      <span>5 core principles · 3 creative lenses · Messaging from hero to proof point · The intelligent companion as primary brand personality</span>
    </div>

    <div class="slide-section">
      <div class="slide-section-label">Core Brand Principles</div>
      <div class="principles-grid">${principleCards}</div>
    </div>

    <div class="slide-section">
      <div class="slide-section-label">Messaging Hierarchy</div>
      <div class="msg-hierarchy">${msgRows}</div>
    </div>

    <div class="slide-section">
      <div class="slide-section-label">Tone of Voice</div>
      <div class="tov-grid">${tovRows}</div>
    </div>

    <div class="slide-section">
      <div class="slide-section-label">Visual Direction</div>
      <div class="vd-grid">${vdCards}</div>
    </div>

    <div class="slide-footer">
      <div class="slide-footer-logo">BED<span>∘</span>UIN</div>
      <div class="slide-footer-note">Confidential — Brand Strategy Session 01</div>
    </div>
  `;
}
