// ── SEED DATA ──
const SEED_COMPETITORS = [
  {
    id: 1, name: 'Wanderlog', tagline: 'The map-first trip planner', category: 'direct', tags: ['direct'],
    domain: 'wanderlog.com', matrix: { x: 38, y: 34 },
    colors: ['#FF6B35','#FFFFFF','#F5F5F5'],
    logo: 'Friendly orange wordmark. High legibility, zero symbolic depth. Generic consumer-app feel.',
    tone: 'Feature-forward, helpful, functional. Heavy blog/SEO content. "Plan your perfect trip."',
    artDir: 'Map-heavy UI, stock travel photography, bright clean product screens. Competent but unmemorable.',
    colorsDesc: 'Orange-red primary on white. Safe, consumer-facing, no emotional range.',
    gap: 'Collaborative depth and AI as personality. Bedouin\'s brand has more editorial ambition and warmth.',
    strengths: ['Map UI', 'Free tier', 'Road trips'],
  },
  {
    id: 2, name: 'Mindtrip', tagline: 'AI-powered personalised travel', category: 'direct', tags: ['direct','ai-travel'],
    domain: 'mindtrip.ai', matrix: { x: 44, y: 17 },
    colors: ['#1C2B4A','#F0EDE8','#4A90D9'],
    logo: 'Minimalist wordmark with a diamond/spark icon. Silicon Valley fintech aesthetic — cold and precise.',
    tone: 'Luxury, editorial, concierge-like. "Your AI-powered travel companion." High polish, can feel distant.',
    artDir: 'Cinematic photography, editorial grids, generous whitespace. Beautiful but solo-traveller energy.',
    colorsDesc: 'Dark navy, warm cream, cool blue. Refined but emotionally cold. No warmth or group energy.',
    gap: 'Group-native collaboration and human warmth alongside intelligence. Real trip energy, not aspirational imagery.',
    strengths: ['AI quality', 'Editorial design', 'B2B'],
  },
  {
    id: 3, name: 'TripIt', tagline: 'The reliable itinerary organiser', category: 'direct', tags: ['direct'],
    domain: 'tripit.com', matrix: { x: 8, y: 12 },
    colors: ['#0B4F9E','#FFFFFF','#4A90D9'],
    logo: 'Corporate blue wordmark with pin icon. Trusted but feels like 2015. No creative ambition.',
    tone: 'Reliable, practical, business-first. Pure utility, zero brand personality. "All your plans in one place."',
    artDir: 'Feature lists and screenshots. Enterprise SaaS applied to consumer travel. No editorial vision.',
    colorsDesc: 'Corporate blue dominant. Functional white UI. Zero emotional warmth. Built for airports not adventures.',
    gap: 'Everything. Entire creative and emotional space is wide open against TripIt.',
    strengths: ['Email parsing', 'Flight tracking', 'Business travel'],
  },
  {
    id: 4, name: 'Layla AI', tagline: 'The conversational travel chatbot', category: 'direct', tags: ['direct','ai-travel'],
    domain: 'layla.ai', matrix: { x: 60, y: 20 },
    colors: ['#6C3CE1','#FFFFFF','#E8E0FF'],
    logo: 'Purple gradient wordmark. Chat-app aesthetic. Friendly but forgettable — blends into AI chatbot generic.',
    tone: 'Casual, conversational, chatty. "Hey! I\'m Layla." Feels more WhatsApp than travel brand.',
    artDir: 'Chatbot UI dominant. Purple gradients, minimal photography. No real art direction or visual identity.',
    colorsDesc: 'Purple on white. The most generic AI brand colour choice possible. No differentiation.',
    gap: 'Persistent trip context and group-native design. Layla has no workspace, no collaboration, no memory.',
    strengths: ['Conversational UX', 'Low friction', 'Free tier'],
  },
  {
    id: 5, name: 'TikTok / Instagram', tagline: 'Where travel inspiration is born', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'tiktok.com', matrix: { x: 80, y: 88 },
    colors: ['#000000','#FF0050','#E1306C'],
    logo: 'Domain-defining platforms. TikTok: black/neon. Instagram: gradient pastels. Travel content lives here first.',
    tone: 'Reactive, cultural, human, FOMO-driven. "You NEED to go here." Aspirational and vicarious.',
    artDir: 'Everything, everywhere. User-generated chaos — raw, high-saturation, fast-cut. Viscerally engaging.',
    colorsDesc: 'No coherent palette — that IS the palette. The tension of infinite diverse content.',
    gap: 'The bridge from inspiration to execution. Bedouin is where the saved Reel becomes a booked trip.',
    strengths: ['Discovery volume', 'Cultural velocity', 'Creator ecosystem'],
  },
  {
    id: 6, name: 'Booking.com', tagline: 'The OTA transaction giant', category: 'indirect', tags: ['indirect','ota'],
    domain: 'booking.com', matrix: { x: 12, y: 22 },
    colors: ['#003580','#FFFFFF','#0071C2'],
    logo: 'Corporate blue wordmark. Generic but globally recognised. Maximum trust through familiarity.',
    tone: 'Deal-driven, conversion-optimised. "Save 30%." "Best price guaranteed." No brand personality beyond price.',
    artDir: 'Stock photography, conversion-heavy layouts. Every design decision serves the booking funnel.',
    colorsDesc: 'Navy and white. As safe as it gets. Colour chosen for trust, not identity.',
    gap: 'The entire pre-booking experience. Booking enters after the decision is made — Bedouin owns the moment before.',
    strengths: ['Inventory scale', 'Global trust', 'Booking UX'],
  },
  {
    id: 7, name: 'Wise', tagline: 'Radical transparency, beautiful product', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'wise.com', matrix: { x: 30, y: 10 },
    colors: ['#9FE870','#163300','#FFFFFF'],
    logo: 'Bold acid green wordmark on deep green. Instantly recognisable — the courage to own one unexpected colour.',
    tone: 'Honest, direct, anti-corporate. "The real exchange rate." Transparency as personality — not a feature.',
    artDir: 'Bold colour blocking, graphic illustration, confident typographic layouts. Design earns trust.',
    colorsDesc: 'Acid green as hero accent against deep forest green. One of the boldest brand pivots in fintech.',
    gap: 'Inspiration: the courage to own a single unexpected accent. Personality emerging from product logic.',
    strengths: ['Colour bravery', 'Brand clarity', 'Trust through design'],
  },
  {
    id: 8, name: 'Linear', tagline: 'Precision design for fast-moving teams', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'linear.app', matrix: { x: 32, y: 46 },
    colors: ['#0F0F14','#5E6AD2','#E8E8F0'],
    logo: 'Geometric icon: a precise triangle meeting a circle. Minimal, iconic, technical confidence.',
    tone: 'Terse, precise, confident. "The issue tracker you\'ll enjoy using." Zero fluff. Every word earns its place.',
    artDir: 'Dark canvas, cinematic gradients, purple accent. Made a PM tool feel like a creative instrument.',
    colorsDesc: 'Near-black with purple accent. Dark-mode-first as positioning signal, not preference.',
    gap: 'Inspiration: the dark canvas as brand identity. Motion as craft. The app as a place, not just a tool.',
    strengths: ['Dark mode brand', 'Motion quality', 'Cult design following'],
  },
  {
    id: 9, name: 'granola', tagline: 'AI meeting notes that feel human', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'granola.so', matrix: { x: 45, y: 25 },
    colors: ['#FF6B35','#1C2B4A','#FFFFFF'],
    logo: 'Clean, modern wordmark in lowercase rounded sans-serif. No icon, just the brand name — approachable yet professional AI productivity.',
    tone: 'Conversational yet efficient, emphasising "effortless" and "intelligent" capture. Speaks to busy professionals who value time-saving without sacrificing quality.',
    artDir: 'Minimal interface design with plenty of whitespace. Clean typography hierarchy and subtle gradients. Function over flash — AI capabilities speak for themselves.',
    colorsDesc: 'Warm orange primary with dark navy creates energy balanced by professionalism. Light backgrounds keep interface focused on content over decoration.',
    gap: 'Shows how AI productivity tools can feel warm and human rather than cold and robotic — the balance of sophistication with approachable, non-intimidating UX.',
    strengths: ['AI note-taking', 'Warm UX', 'Productivity'],
  },
  {
    id: 10, name: 'Arc Browser', tagline: 'The browser reimagined for how you work', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'arc.net', matrix: { x: 55, y: 45 },
    colors: ['#6B4EFF','#FFFFFF','#1C1C1E'],
    logo: 'Modern wordmark with a distinctive circular arc symbol suggesting movement and connection. Clean, tech-forward sans-serif signals innovation and approachability.',
    tone: 'Confident and forward-thinking with emphasis on "reimagining" and "building for you." Inclusive language around collaboration and personalisation without being overly casual.',
    artDir: 'Minimal, interface-focused design with clean product screenshots and subtle animations. Layout emphasises the product experience with plenty of white space and strategic purple accents.',
    colorsDesc: 'Vibrant purple primary with clean whites and deep grays. Premium, intelligent feel communicating innovation while remaining professional and trustworthy.',
    gap: 'Shows how AI-native products can balance intelligence with human agency — users feel empowered rather than replaced. Collaborative features feel natural, not forced.',
    strengths: ['AI-native UX', 'Collaboration', 'Design bravery'],
  },
  {
    id: 11, name: 'Superhuman', tagline: 'The fastest email experience ever made', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'superhuman.com', matrix: { x: 35, y: 20 },
    colors: ['#000000','#FF3B30','#FFFFFF'],
    logo: 'Clean sans-serif wordmark with distinctive lightning bolt icon, signalling speed and power through minimalist typography that feels premium and tech-forward.',
    tone: 'Confident and performance-driven, using superlatives like "fastest" and "superhuman" with direct, benefit-focused messaging that emphasises measurable productivity gains.',
    artDir: 'Ultra-minimalist layouts with generous white space, clean typography hierarchies, and strategic use of red highlights to guide attention and reinforce the speed narrative.',
    colorsDesc: 'Stark black and white foundation with strategic red accents creates a high-contrast, professional aesthetic communicating speed, precision, and premium positioning.',
    gap: 'Shows how AI-powered productivity tools can command premium positioning through speed and efficiency messaging — Bedouin could emphasise intelligent automation more prominently.',
    strengths: ['Premium UX', 'Speed-as-brand', 'Keyboard-first'],
  },
  {
    id: 12, name: 'Luma', tagline: 'AI-powered event discovery and planning', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'lu.ma', matrix: { x: 62, y: 72 },
    colors: ['#FF6600','#000000','#FFFFFF'],
    logo: 'Clean wordmark with a distinctive orange dot accent suggesting connection and discovery. Modern sans-serif signals tech sophistication while remaining approachable.',
    tone: 'Confident and discovery-focused with phrases like "Find your people" and "Curated for you." Speaks to FOMO and social validation while maintaining an aspirational, insider tone.',
    artDir: 'High-quality lifestyle photography featuring diverse groups in aspirational settings. Clean, minimal layouts with generous white space and bold typography hierarchy.',
    colorsDesc: 'Vibrant orange paired with stark black creates high contrast and energy, suggesting excitement and premium experiences. Communicates boldness and social connection.',
    gap: 'Excels at social discovery and curation but lacks collaborative planning features. Bedouin captures users who want to move from discovery to group travel execution.',
    strengths: ['Social discovery', 'Group energy', 'Event planning'],
  },
  {
    id: 13, name: 'Expedia', tagline: 'It matters who you travel with', category: 'indirect', tags: ['indirect','ota'],
    domain: 'expedia.com', matrix: { x: 15, y: 25 },
    colors: ['#FFB900','#003087','#FFFFFF'],
    logo: 'Clean, modern sans-serif wordmark with a distinctive yellow airplane icon integrated into the "X". Signals reliability, movement, and global reach through aviation imagery.',
    tone: 'Encouraging and aspirational. "Made to travel." Balances wanderlust inspiration with practical booking confidence. Experiences over transactions.',
    artDir: 'Lifestyle photography emphasising destinations and experiences over hotel rooms. Clean layouts with generous whitespace, hero imagery, and clear booking flows prioritising conversion.',
    colorsDesc: 'Bold yellow conveys optimism and energy around travel dreams, while deep navy establishes trust and professionalism. High contrast palette feels confident and accessible.',
    gap: 'Excels at booking but lacks intelligent collaborative planning — users still research elsewhere then book on Expedia. Bedouin bridges intent to booking with AI-native group planning.',
    strengths: ['Booking scale', 'Price comparison', 'Global reach'],
  },
  {
    id: 14, name: 'Viator', tagline: 'Things to do everywhere you go', category: 'indirect', tags: ['indirect','ota'],
    domain: 'viator.com', matrix: { x: 10, y: 28 },
    colors: ['#F0561D','#FFFFFF','#333333'],
    logo: 'Modern sans-serif wordmark with distinctive "V" incorporating a subtle arrow/path element. Clean, travel-tech branding signalling reliability and forward movement.',
    tone: 'Encouraging and discovery-focused. "Skip the line." "Book with confidence." Professional yet accessible, emphasising convenience and local expertise over adventure storytelling.',
    artDir: 'High-quality destination photography showcasing experiences and activities. Clean grid layouts with prominent CTAs, focusing on booking conversion over inspiration.',
    colorsDesc: 'Bold orange-red primary with clean whites and dark grays creates an energetic yet trustworthy palette. Vibrant orange communicates excitement and adventure.',
    gap: 'Excels at activity discovery but lacks collaborative planning features and AI-powered personalisation — Bedouin\'s intelligent companion approach fills this gap.',
    strengths: ['Activity inventory', 'Booking UX', 'Global experiences'],
  },
  {
    id: 15, name: 'Fora', tagline: 'Expert-curated travel made personal', category: 'direct', tags: ['direct'],
    domain: 'foratravel.com', matrix: { x: 65, y: 22 },
    colors: ['#1C3E6E','#F5D9CE','#FFFFFF'],
    logo: 'Clean wordmark in custom serif typeface with elegant, sophisticated letterforms. Signals premium positioning and trust through classic typography without gimmicky icons.',
    tone: 'Sophisticated yet approachable, emphasising "curated" and "expert" language. Focuses on craftsmanship and personal service rather than AI or technology capabilities.',
    artDir: 'High-end travel photography with warm, editorial styling. Clean layouts with generous whitespace emphasise premium positioning and human curation over tech interface.',
    colorsDesc: 'Navy blue conveys trust and expertise while soft peachy accent adds warmth. Muted palette communicates premium service and human touch over tech-forward positioning.',
    gap: 'Heavy emphasis on human expertise over AI creates opportunity for Bedouin to own the "intelligent companion" space with collaborative planning the agency model misses.',
    strengths: ['Expert curation', 'Premium positioning', 'Human touch'],
  },
  {
    id: 16, name: 'Foursquare', tagline: 'Location intelligence for everyone', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'foursquare.com', matrix: { x: 30, y: 42 },
    colors: ['#F94877','#2C5BE8','#FFFFFF'],
    logo: 'Clean sans-serif wordmark with a distinctive geometric checkmark icon suggesting location pins and completion. Tech-forward and systematic.',
    tone: 'Data-driven yet conversational, emphasising discovery and local expertise. "Explore," "discover," and "local insights" with a confident, knowledgeable personality.',
    artDir: 'Clean, map-centric layouts with bright UI elements and location photography. Strong use of data visualisation and geometric patterns reflecting their location intelligence focus.',
    colorsDesc: 'Vibrant pink primary with deep blue and cyan accents creates an energetic, modern tech palette. Communicates innovation and approachability with professional credibility.',
    gap: 'Owns location discovery but lacks collaborative planning — opportunity for Bedouin to combine social discovery with AI-powered group travel coordination.',
    strengths: ['Location intelligence', 'Venue data', 'Discovery'],
  },
  {
    id: 17, name: 'TripAdvisor', tagline: 'The world\'s largest travel guidance platform', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'tripadvisor.com', matrix: { x: 22, y: 55 },
    colors: ['#34E0A1','#FF6B35','#FFFFFF'],
    logo: 'Bold, friendly sans-serif wordmark paired with the iconic owl mascot. The owl signals wisdom and guidance, positioning TripAdvisor as the trusted travel advisor.',
    tone: 'Conversational and community-driven, heavy use of traveller reviews. "Real travelers, real opinions." Authentic, peer-to-peer guidance over corporate polish.',
    artDir: 'User-generated photography dominates with authentic, unfiltered travel moments. Dense information layouts prioritise comprehensive reviews and ratings over sleek aesthetics.',
    colorsDesc: 'Vibrant green primary with orange accent creates an energetic, trustworthy palette. Green suggests growth and confidence while orange adds warmth and adventure.',
    gap: 'Excels at discovery and social proof but lacks intelligent planning and collaborative features — Bedouin bridges inspiration to actionable collaborative itineraries.',
    strengths: ['Reviews volume', 'Community trust', 'Discovery scale'],
  },
  {
    id: 18, name: 'ChatGPT', tagline: 'Your AI assistant for everything', category: 'indirect', tags: ['indirect','ai-travel'],
    domain: 'chat.openai.com', matrix: { x: 52, y: 15 },
    colors: ['#10A37F','#000000','#FFFFFF'],
    logo: 'Clean, minimalist wordmark with a simple circular icon featuring geometric patterns. Technical sophistication and approachability through balanced, modern typography.',
    tone: 'Conversational yet authoritative. "I can help with that." Maintains helpful, knowledgeable personality without being overly casual or robotic.',
    artDir: 'Extremely minimal interface design prioritising text-based interactions. Clean, distraction-free layouts with generous white space that puts conversation at centre.',
    colorsDesc: 'Distinctive teal-green primary conveys innovation and trustworthiness, while black text maintains professional credibility. Cutting-edge and reliable.',
    gap: 'Handles travel planning as a generic task without travel-specific intelligence, collaborative features, or seamless booking integration — opportunity for specialised travel AI.',
    strengths: ['Conversational AI', 'Breadth', 'Zero friction'],
  },
  {
    id: 19, name: 'YouTube', tagline: 'Travel inspiration through storytelling', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'youtube.com', matrix: { x: 48, y: 72 },
    colors: ['#FF0000','#282828','#FFFFFF'],
    logo: 'Iconic red play button in rounded rectangle with clean sans-serif wordmark. Signals instant access, entertainment, and universal play functionality.',
    tone: 'Casual, inclusive, and empowering. Celebrates individual expression while fostering community connection through shared viewing experiences.',
    artDir: 'Thumbnail-driven visual hierarchy with bold typography overlays. Content ranges from amateur authenticity to high-production value, emphasising real people and genuine moments.',
    colorsDesc: 'Bold red creates urgency and excitement, paired with clean white and dark grey for readability. Instantly recognisable and commands attention across all touchpoints.',
    gap: 'Excels at travel inspiration through vlogs and destination content, but lacks structured planning tools to convert inspiration into actionable itineraries — a key conversion opportunity.',
    strengths: ['Travel vlogs', 'Discovery scale', 'Creator ecosystem'],
  },
  {
    id: 20, name: 'Google Maps', tagline: 'Navigate your world with confidence', category: 'indirect', tags: ['indirect'],
    domain: 'maps.google.com', matrix: { x: 20, y: 35 },
    colors: ['#4285F4','#34A853','#FBBC04'],
    logo: 'Clean, geometric pin icon with Google\'s signature multi-coloured palette. Signals reliability, precision, and universal accessibility through minimalist design.',
    tone: 'Direct, helpful, and matter-of-fact. Uses clear directional language and focuses on practical utility rather than emotional connection or inspiration.',
    artDir: 'Clean interface prioritising functionality over aesthetics. Real photography mixed with simplified iconography, emphasising clarity and information hierarchy over visual storytelling.',
    colorsDesc: 'Primary Google blue with accent colours creating familiarity and trust. Communicates reliability and technological sophistication while remaining approachable.',
    gap: 'Lacks collaborative planning features and travel-specific intelligence. Bedouin layers social planning and AI-driven travel insights on top of navigation.',
    strengths: ['Navigation', 'Places data', 'Global coverage'],
  },
  {
    id: 21, name: 'Perplexity', tagline: 'AI-powered answers for the curious', category: 'indirect', tags: ['indirect','ai-travel'],
    domain: 'perplexity.ai', matrix: { x: 38, y: 12 },
    colors: ['#20B2AA','#0F1117','#FFFFFF'],
    logo: 'Clean, modern wordmark with geometric sans-serif typography and a distinctive circular dot accent. Signals precision, clarity, and technological sophistication.',
    tone: 'Confident and authoritative yet approachable. Uses precise language like "answer engine" and "Pro search." Positions itself as the definitive source for information.',
    artDir: 'Minimal, clean interface design with heavy emphasis on typography and whitespace. Photography is sparse, focusing on the product interface and search results presentation.',
    colorsDesc: 'Bright electric teal against clean whites and deep blacks creates a crisp, digital-first palette communicating trust, intelligence, and cutting-edge technology.',
    gap: 'Excels at instant, authoritative answers but lacks collaborative features and journey-building capabilities that Bedouin could own in the travel planning space.',
    strengths: ['Answer quality', 'Source citations', 'AI search'],
  },
  {
    id: 22, name: 'Apple Maps', tagline: 'Navigate with privacy and precision', category: 'indirect', tags: ['indirect'],
    domain: 'maps.apple.com', matrix: { x: 18, y: 20 },
    colors: ['#007AFF','#FFFFFF','#1C1C1E'],
    logo: 'Clean, minimal map pin icon with Apple\'s signature rounded corners and subtle gradients. Communicates precision and trustworthiness through geometric simplicity.',
    tone: 'Confident and straightforward with minimal copy. Clear, instructional language that prioritises functionality over personality, reflecting Apple\'s premium utility positioning.',
    artDir: 'Crisp, photorealistic imagery with heavy emphasis on clean UI screenshots. Layout is spacious and uncluttered, focusing on product functionality over emotional storytelling.',
    colorsDesc: 'Bright, saturated system colours that feel modern and accessible. Reliability and technological sophistication with Apple\'s premium utility positioning.',
    gap: 'Excels at individual navigation but lacks collaborative planning features — opportunity for Bedouin\'s shared journey planning and group travel coordination.',
    strengths: ['Privacy-first', 'Apple ecosystem', 'Clean design'],
  },
  {
    id: 23, name: 'Claude', tagline: 'Helpful, harmless, and honest AI', category: 'indirect', tags: ['indirect','ai-travel'],
    domain: 'claude.ai', matrix: { x: 55, y: 18 },
    colors: ['#D97706','#FAF3E0','#1C1C1E'],
    logo: 'Clean, modern wordmark with a distinctive amber/orange "C" icon. Approachable yet professional, signalling trustworthy AI assistance with intellectual warmth.',
    tone: 'Conversational yet thoughtful. "I\'d be happy to help." Balances professionalism with genuine helpfulness and intellectual curiosity. Never robotic.',
    artDir: 'Minimal, clean interface with generous white space. Focus on typography and conversation flow, emphasising clarity and ease of use over visual complexity.',
    colorsDesc: 'Warm amber and orange palette with cream accents creates a friendly, approachable feeling. Suggests warmth and intelligence without being corporate or cold.',
    gap: 'Excels at conversational AI but lacks specialised travel context and collaborative features — opportunity for Bedouin\'s travel-specific intelligence and group planning.',
    strengths: ['Reasoning depth', 'Long context', 'Nuanced AI'],
  },
  {
    id: 24, name: 'Google Gemini', tagline: 'Your most capable AI assistant', category: 'indirect', tags: ['indirect','ai-travel'],
    domain: 'gemini.google.com', matrix: { x: 50, y: 14 },
    colors: ['#4285F4','#34A853','#FFFFFF'],
    logo: 'Clean geometric sparkle icon with Google Sans typeface, signalling advanced AI capability and Google\'s technological authority through the familiar brand system.',
    tone: 'Professional yet conversational, emphasising capability and helpfulness with phrases like "I can help you" and technical confidence backed by Google\'s ecosystem.',
    artDir: 'Minimalist layouts with generous white space, clean typography, and subtle gradients reinforcing Google\'s design system authority and trustworthiness.',
    colorsDesc: 'Google\'s signature blue, green, and yellow palette communicates trust, innovation, and approachability with enterprise-grade reliability.',
    gap: 'Lacks specialised travel context and collaborative features — opportunity for Bedouin\'s travel-specific AI that enables group planning rather than generic responses.',
    strengths: ['Google integration', 'Multimodal AI', 'Search depth'],
  },
  {
    id: 25, name: 'WhatsApp', tagline: 'Simple, reliable, private messaging', category: 'indirect', tags: ['indirect','social'],
    domain: 'whatsapp.com', matrix: { x: 58, y: 68 },
    colors: ['#25D366','#128C7E','#FFFFFF'],
    logo: 'Clean, friendly speech bubble icon with phone handset, paired with simple sans-serif wordmark. Approachable and reliable — the universal signal for real human communication.',
    tone: 'Conversational, straightforward and human-centred with emphasis on "simple" and "private." Everyday language focusing on real relationships rather than features or tech specs.',
    artDir: 'Minimalist layouts with real people in authentic moments. Photography that feels candid rather than staged, emphasising genuine human connections and everyday use cases.',
    colorsDesc: 'WhatsApp green conveys trust, growth and harmony while the blue accent suggests reliability and security. Organic yet digital palette emphasising human connection.',
    gap: 'Dominates group coordination but lacks travel-specific intelligence — Bedouin owns the space where group chat planning meets AI-powered travel expertise and structured itinerary building.',
    strengths: ['Group messaging', 'Universal reach', 'Real-time coordination'],
  },
  {
    id: 26, name: 'Slack', tagline: 'Where work happens together', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'slack.com', matrix: { x: 52, y: 62 },
    colors: ['#4A154B','#36C5F0','#FFFFFF'],
    logo: 'Clean, friendly sans-serif wordmark paired with a distinctive multi-coloured hashtag-inspired icon that signals connectivity and communication channels.',
    tone: 'Conversational and empowering. "Where work happens." "Move faster together." Friendly but purposeful, avoiding corporate jargon for accessible language.',
    artDir: 'Clean, colourful illustrations with diverse characters in collaborative scenarios, emphasising human connection through digital tools with plenty of white space and clear hierarchy.',
    colorsDesc: 'Bold, confident purple primary with vibrant accent colours (teal, yellow, green) that feel approachable yet professional, communicating reliability and creative energy.',
    gap: 'Mastery of collaborative planning and real-time group coordination — a blueprint for making travel planning feel as seamless and engaging as workplace collaboration.',
    strengths: ['Real-time collaboration', 'Channel organisation', 'Integrations'],
  },
  {
    id: 27, name: 'Pinterest', tagline: 'Visual discovery and inspiration', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'pinterest.com', matrix: { x: 40, y: 45 },
    colors: ['#E60023','#FFFFFF','#767676'],
    logo: 'Stylised "P" icon with custom rounded typography, signals creativity and visual focus. Friendly, approachable sans-serif that feels accessible yet polished.',
    tone: 'Encouraging and aspirational. "Discover ideas" and "try something new." Creative partner positioning — supportive voice rather than just a tool.',
    artDir: 'Clean, grid-based layouts that prioritise visual content discovery. User-generated photography with overlay text kept minimal to let images speak first.',
    colorsDesc: 'Bold red primary with clean whites and light grays. Passion and inspiration while keeping focus on user-generated content rather than brand chrome.',
    gap: 'Excels at pre-trip inspiration but lacks collaborative planning features and AI-powered journey orchestration that Bedouin could own in the planning funnel.',
    strengths: ['Visual discovery', 'Inspiration depth', 'Save and organise'],
  },
  {
    id: 28, name: 'Headspace', tagline: 'Meditation made simple for everyone', category: 'analogous', tags: ['analogous'],
    domain: 'headspace.com', matrix: { x: 42, y: 30 },
    colors: ['#FF6B35','#FFFFFF','#2B2D42'],
    logo: 'Clean, friendly wordmark with rounded sans-serif typeface paired with simple geometric iconography. Modern wellness without clinical sterility.',
    tone: 'Encouraging and conversational with gentle authority. "Progress not perfection." Supportive coaching voice that builds confidence through small wins.',
    artDir: 'Minimalist illustration style with organic shapes and human-centred imagery. Clean layouts featuring diverse people in peaceful moments rather than stock wellness clichés.',
    colorsDesc: 'Warm orange as primary with clean white and deep charcoal. Energy balanced with calm, making mindfulness feel accessible rather than intimidating.',
    gap: 'Shows how to build trust in abstract AI-driven experiences through progressive disclosure and celebrating small victories — onboarding excellence Bedouin could learn from.',
    strengths: ['Onboarding excellence', 'Habit building', 'Warm AI UX'],
  },
  {
    id: 29, name: 'Citymapper', tagline: 'The ultimate city transit app', category: 'indirect', tags: ['indirect'],
    domain: 'citymapper.com', matrix: { x: 25, y: 40 },
    colors: ['#00D4FF','#000000','#FFFFFF'],
    logo: 'Clean, modern sans-serif wordmark with a distinctive geometric "C" icon featuring transit-inspired lines. Signals tech precision and urban mobility expertise.',
    tone: 'Direct, helpful, and slightly cheeky with transit puns and local humour. Clear, actionable language with personality that makes navigation feel less stressful.',
    artDir: 'Clean interface design with bold typography, clear iconography, and real-time data visualisation. Prioritises functional clarity over aesthetic flourishes.',
    colorsDesc: 'Bright cyan blue creates energy and clarity against stark black and white. Communicates reliability and cutting-edge technology with high contrast for mobile readability.',
    gap: 'Shows how local expertise and real-time intelligence can build user trust, but lacks collaborative features and broader travel context beyond transit.',
    strengths: ['Transit data', 'Local expertise', 'Real-time routing'],
  },
  {
    id: 30, name: 'Rome2Rio', tagline: 'Global transport search and booking', category: 'indirect', tags: ['indirect'],
    domain: 'rome2rio.com', matrix: { x: 12, y: 25 },
    colors: ['#FF4E50','#1B2A4A','#FFFFFF'],
    logo: 'Clean, modern wordmark with distinctive orange-red accent colour, no icon. Signals reliability and global connectivity through straightforward typography.',
    tone: 'Practical and informative. "Search, compare, book." Straightforward problem-solving personality without unnecessary flourish or emotional appeal.',
    artDir: 'Clean interface with heavy focus on search functionality and minimal imagery. Prioritises data visualisation and route comparison over inspirational content.',
    colorsDesc: 'Vibrant orange-red primary with dark blue-grey creates energy and trust. Action-oriented reliability communicating global reach.',
    gap: 'Pure utility approach reveals the opportunity for Bedouin to own the inspirational and collaborative aspects of travel planning that go beyond transport logistics.',
    strengths: ['Multi-modal search', 'Route comparison', 'Global coverage'],
  },
  {
    id: 31, name: 'Duolingo', tagline: 'Make language learning fun and addictive', category: 'analogous', tags: ['analogous'],
    domain: 'duolingo.com', matrix: { x: 48, y: 52 },
    colors: ['#58CC02','#FF9600','#1CB0F6'],
    logo: 'Friendly owl mascot with rounded, approachable typeface. Wisdom made approachable, not intimidating — accessible and warm rather than academic.',
    tone: 'Encouraging and playfully persistent. "Streak freeze" and "come back tomorrow." Gamified language that celebrates small wins while gently nudging continued engagement.',
    artDir: 'Bold illustrations with rounded corners, consistent mascot presence, and achievement-focused UI elements. Clean layouts that prioritise progress visualisation and bite-sized content.',
    colorsDesc: 'Bright, energetic palette with green as primary communicating growth and achievement. Orange and blue accents create a playful, optimistic learning environment.',
    gap: 'Shows how AI-powered personalisation can feel encouraging rather than robotic, and how collaborative features (leaderboards, friend challenges) can motivate without feeling competitive.',
    strengths: ['Gamification', 'Habit design', 'Friendly AI'],
  },
  {
    id: 32, name: 'Atlas Obscura', tagline: 'Hidden wonders off the beaten path', category: 'indirect', tags: ['indirect','discovery'],
    domain: 'atlasobscura.com', matrix: { x: 55, y: 42 },
    colors: ['#1A6B6A','#E8821A','#FFFFFF'],
    logo: 'Bold serif wordmark with vintage encyclopedia aesthetic, signalling curiosity and scholarly exploration of the world\'s mysteries.',
    tone: 'Curious storyteller voice with rich descriptive language. "Curious travelers" and "hidden wonders" cultivate a sense of intellectual adventure and discovery.',
    artDir: 'Editorial photography showcasing unusual locations and cultural oddities. Museum-quality imagery with strong documentary style that educates while inspiring.',
    colorsDesc: 'Deep teal anchors trust and depth, while warm oranges inject adventure and discovery energy, evoking vintage travel guides and exploration.',
    gap: 'Focuses on static discovery content but lacks collaborative planning tools — Bedouin combines curiosity-driven discovery with intelligent group planning.',
    strengths: ['Niche discovery', 'Editorial quality', 'Cultural depth'],
  },
  {
    id: 33, name: 'Discord', tagline: 'Voice, video and text for communities', category: 'indirect', tags: ['indirect','social'],
    domain: 'discord.com', matrix: { x: 62, y: 75 },
    colors: ['#5865F2','#23272A','#FFFFFF'],
    logo: 'Playful, rounded typeface with a friendly game controller-like mascot called Clyde. Signals approachable gaming culture and community-first digital spaces.',
    tone: 'Casual, gaming-native language with community-centric messaging. "Hang out" and "your place to talk" — emphasising belonging over features or productivity.',
    artDir: 'Clean, dark-mode-first interface with gaming aesthetic. Emphasises functional organisation of conversations while maintaining visual warmth through illustrations and emoji.',
    colorsDesc: 'Signature blurple (#5865F2) with dark grays creates a gaming-native, always-on digital environment. Serious functionality wrapped in playful accessibility.',
    gap: 'Excels at real-time collaborative planning within tight-knit groups — opportunity for Bedouin to capture this energy specifically for travel coordination and decision-making.',
    strengths: ['Community spaces', 'Real-time voice', 'Dark mode brand'],
  },
  {
    id: 34, name: 'GetYourGuide', tagline: 'Unforgettable experiences around the world', category: 'indirect', tags: ['indirect','ota'],
    domain: 'getyourguide.com', matrix: { x: 8, y: 32 },
    colors: ['#FF5533','#FFFFFF','#333333'],
    logo: 'Modern sans-serif wordmark with clean, approachable typography. No icon — confident brand name recognition signals trust and global reach.',
    tone: 'Enthusiastic and discovery-focused. "Skip the line" and "Book with confidence." Emphasises instant gratification and worry-free experiences over planning complexity.',
    artDir: 'High-quality destination photography showcasing experiences and attractions. Clean, grid-based layouts with strong CTAs. Focus on the end experience rather than the journey.',
    colorsDesc: 'Vibrant orange as primary brand colour creates energy and excitement around discovery. Clean white and dark gray provide professional contrast.',
    gap: 'Focuses on booking individual experiences rather than holistic trip planning — Bedouin\'s collaborative planning and AI-powered itinerary creation fills this gap.',
    strengths: ['Experiences inventory', 'Instant booking', 'Global tours'],
  },
  {
    id: 35, name: 'Figma', tagline: 'Design together in real time', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'figma.com', matrix: { x: 50, y: 55 },
    colors: ['#F24E1E','#FF7262','#1ABCFE'],
    logo: 'Clean wordmark with geometric sans-serif and distinctive triangular cursor icon, signalling precision and collaborative innovation in design tools.',
    tone: 'Confident and empowering. "Design together" and "nothing great is made alone." Emphasises collaborative achievement and creative possibility over solo work.',
    artDir: 'Clean, modern interface screenshots with bright accent colours on neutral backgrounds. Showcases real-time collaboration through cursor movements and live editing states.',
    colorsDesc: 'Bold primary blue with vibrant accent colours (orange, purple, green) communicating creativity and energy while maintaining professional credibility through balanced contrast.',
    gap: 'Mastery of real-time collaborative planning and visual organisation could inspire Bedouin\'s approach to group travel planning interfaces and shared decision-making tools.',
    strengths: ['Real-time collab', 'Design language', 'Community'],
  },
  {
    id: 36, name: 'Miro', tagline: 'Visual collaboration for every team', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'miro.com', matrix: { x: 48, y: 58 },
    colors: ['#FFD02F','#050038','#FFFFFF'],
    logo: 'Clean, rounded wordmark in custom sans-serif typeface. Friendly, approachable geometry with circular dot over "i" subtly reinforcing the visual collaboration focus.',
    tone: 'Empowering and inclusive. "Together we create" and "unlock team potential." Confident yet collaborative, never intimidating — celebrates collective achievement.',
    artDir: 'Clean layouts showcasing diverse teams collaborating, bright digital canvases, and abstract geometric elements. Photography features real people in modern workspaces.',
    colorsDesc: 'Deep navy primary with vibrant yellow and blue accents creates professional trust while maintaining creative energy. Balances corporate credibility with innovative playfulness.',
    gap: 'Excels at making complex collaborative processes feel intuitive — Bedouin could position travel planning as creative visual collaboration rather than transactional booking.',
    strengths: ['Visual planning', 'Infinite canvas', 'Team collaboration'],
  },
  {
    id: 37, name: 'Polarsteps', tagline: 'Track and share your travels', category: 'direct', tags: ['direct'],
    domain: 'polarsteps.com', matrix: { x: 55, y: 48 },
    colors: ['#FF6B00','#1A1A2E','#FFFFFF'],
    logo: 'Clean wordmark with a geometric compass-inspired icon suggesting direction and exploration. Modern sans-serif conveying reliability and adventure.',
    tone: 'Encouraging and social-first, emphasising sharing memories and inspiring others. "Track your travels" and "share your journey" with a community-focused personality.',
    artDir: 'User-generated travel photography takes centre stage with clean map interfaces. Layout prioritises visual storytelling through traveller photos and route visualisation.',
    colorsDesc: 'Vibrant orange primary paired with dark navy creates an adventurous yet trustworthy palette. Communicates energy and exploration with professional credibility.',
    gap: 'Focuses on post-trip sharing rather than pre-trip planning — Bedouin owns the collaborative planning phase before travel begins.',
    strengths: ['Trip tracking', 'Memory sharing', 'Route visualisation'],
  },
  {
    id: 38, name: 'Klook', tagline: 'Experiences and activities booking', category: 'indirect', tags: ['indirect','ota'],
    domain: 'klook.com', matrix: { x: 10, y: 30 },
    colors: ['#FF5722','#FFFFFF','#333333'],
    logo: 'Clean, modern wordmark with rounded sans-serif typeface. Simple and approachable design emphasising accessibility and ease of use.',
    tone: 'Enthusiastic and discovery-focused. "Discover amazing things to do" and "Book instantly." Upbeat, encouraging voice focused on convenience and local experiences.',
    artDir: 'High-quality destination photography showcasing activities and experiences. Clean grid layouts with strong visual hierarchy, focusing on inspiring imagery over text-heavy descriptions.',
    colorsDesc: 'Vibrant orange primary with clean whites and grays. Excitement and adventure while maintaining professional credibility. Asia-Pacific energy.',
    gap: 'Focuses on individual activity booking rather than holistic trip planning — Bedouin integrates experiences into comprehensive collaborative itineraries.',
    strengths: ['Asia-Pacific focus', 'Activities', 'Instant booking'],
  },
  {
    id: 39, name: 'Kayak', tagline: 'Search one and done travel', category: 'indirect', tags: ['indirect','ota'],
    domain: 'kayak.com', matrix: { x: 8, y: 18 },
    colors: ['#FF690F','#FFFFFF','#1C1C1C'],
    logo: 'Bold orange wordmark with clean sans-serif typeface, no icon needed. The name itself evokes exploration and navigation, signalling reliability and forward momentum.',
    tone: 'Confident and straightforward. "Search one and done" and "KAYAK. Yeah." Practical, no-nonsense personality that cuts through the complexity of travel comparison.',
    artDir: 'Clean, grid-based layouts with bright destination photography and clear typography hierarchy, emphasising speed and efficiency over emotional storytelling.',
    colorsDesc: 'Vibrant orange dominates with clean white and dark gray accents. Energy, optimism and trust — standing out boldly in the crowded travel space.',
    gap: 'Excels at search and comparison but stops at booking — Bedouin owns the entire journey from inspiration through collaborative planning to execution.',
    strengths: ['Price comparison', 'Multi-OTA search', 'Alerts'],
  },
  {
    id: 40, name: 'Notion', tagline: 'All-in-one connected workspace', category: 'analogous', tags: ['analogous','productivity'],
    domain: 'notion.so', matrix: { x: 45, y: 50 },
    colors: ['#000000','#FFFFFF','#F1F0EE'],
    logo: 'Clean, minimalist wordmark with custom sans-serif typeface. Simple geometric "N" icon signalling systematic organisation and modular thinking.',
    tone: 'Confident yet approachable. Uses "blocks" and "building" to demystify complexity. Emphasises user empowerment and infinite possibility through thoughtful design.',
    artDir: 'Clean interface screenshots with subtle shadows, minimal photography, heavy use of white space. Product functionality over lifestyle imagery — content over chrome.',
    colorsDesc: 'Monochromatic palette dominated by blacks, whites and warm grays. Sophistication, focus, and professional clarity without distraction.',
    gap: 'Masters modular collaboration and customisation — Bedouin could learn their approach to making complex planning feel intuitive and personally adaptable.',
    strengths: ['Flexible workspace', 'Collaborative docs', 'Knowledge base'],
  },
  {
    id: 41, name: 'Pana', tagline: 'AI-powered business travel assistant', category: 'direct', tags: ['direct'],
    domain: 'pana.com', matrix: { x: 22, y: 15 },
    colors: ['#1B4FD8','#FFFFFF','#F0F4FF'],
    logo: 'Clean, professional wordmark in sans-serif typeface with a subtle circular icon element. Projects enterprise reliability and tech sophistication.',
    tone: 'Professional and efficient. "Streamline" and "optimise." Focuses on time-saving and productivity for busy professionals rather than inspiration or adventure.',
    artDir: 'Corporate photography featuring business travellers in airports and hotels. Clean, minimal layouts with plenty of white space emphasising efficiency and professionalism.',
    colorsDesc: 'Deep navy blue with bright accent blue creates a professional, trustworthy B2B palette. Reliability and corporate confidence — built for CFOs not adventurers.',
    gap: 'Corporate focus leaves the leisure travel space wide open for Bedouin\'s more inspiring, adventure-focused messaging and genuinely collaborative features.',
    strengths: ['Business travel', 'Corporate focus', 'Admin tools'],
  },
  {
    id: 42, name: 'Roadtrippers', tagline: 'Discover your perfect road trip route', category: 'direct', tags: ['direct'],
    domain: 'roadtrippers.com', matrix: { x: 52, y: 28 },
    colors: ['#F97316','#1E4038','#FFFFFF'],
    logo: 'Bold, adventure-focused wordmark with distinctive orange accent and road-inspired iconography. Signals exploration and American road trip culture with a rugged, accessible feel.',
    tone: 'Enthusiastic and discovery-driven. "Epic road trips" and "hidden gems." Adventurous guide meets local insider, emphasising the joy of the journey over destinations.',
    artDir: 'Hero imagery features sweeping landscapes, classic cars on open roads, and authentic local attractions. Map-centric design and curated point-of-interest photography.',
    colorsDesc: 'Vibrant orange paired with forest green creates an outdoorsy, adventure-ready palette. Communicates energy, exploration, and connection to nature with optimistic tone.',
    gap: 'Focuses heavily on solo/individual planning and American road trip culture — Bedouin\'s collaborative approach and global travel intelligence offers a distinct alternative.',
    strengths: ['Road trip routing', 'POI discovery', 'Map UI'],
  },
  {
    id: 43, name: 'Strava', tagline: 'Social fitness tracking and community', category: 'analogous', tags: ['analogous'],
    domain: 'strava.com', matrix: { x: 55, y: 65 },
    colors: ['#FC4C02','#FFFFFF','#1C1C1C'],
    logo: 'Bold sans-serif wordmark with distinctive orange flame-like icon suggesting movement and energy. Signals performance, determination, and athletic achievement.',
    tone: 'Motivational and achievement-focused. "Segments," "personal records," and "kudos." Celebrates effort and community encouragement with aspirational yet accessible voice.',
    artDir: 'Dynamic action photography showcasing real athletes in natural environments. Clean, data-rich interface design with prominent stats and social proof elements like leaderboards.',
    colorsDesc: 'Signature vibrant orange communicates athletic performance, determination, and premium sports tech against clean whites and dark grays.',
    gap: 'Genius lies in gamifying personal journeys through social validation — Bedouin could apply similar mechanics to travel milestones, destination conquests, and collaborative planning achievements.',
    strengths: ['Gamification', 'Social fitness', 'Activity tracking'],
  },
  {
    id: 44, name: 'Spotify', tagline: 'Music for every moment and mood', category: 'analogous', tags: ['analogous'],
    domain: 'spotify.com', matrix: { x: 58, y: 35 },
    colors: ['#1DB954','#191414','#FFFFFF'],
    logo: 'Clean, modern wordmark with distinctive curved audio wave icon suggesting sound and movement. Approachable yet premium, signalling innovation in audio.',
    tone: 'Personal and enthusiastic. "Made for you" and "Discover Weekly." Speaks as a friend who knows your taste, balancing algorithmic intelligence with human warmth.',
    artDir: 'Bold duotone photography with high contrast, featuring real people in authentic moments. Grid-based discovery through curated playlists and personalised recommendations.',
    colorsDesc: 'Signature Spotify Green creates instant brand recognition and energy against deep black. Fresh, modern, and distinctly digital-first — brand courage through a single bold colour.',
    gap: 'Shows how AI can feel personal rather than robotic through human-centric language and emotional connection — Bedouin could make travel AI feel more like a trusted friend.',
    strengths: ['Personalisation AI', 'Editorial curation', 'Green identity'],
  },
  {
    id: 45, name: 'Google Travel', tagline: 'Your complete travel planning solution', category: 'direct', tags: ['direct'],
    domain: 'google.com/travel', matrix: { x: 18, y: 20 },
    colors: ['#4285F4','#FFFFFF','#34A853'],
    logo: 'Clean, minimal wordmark using Google\'s Product Sans with the iconic Google "G" favicon. Signals trust, reliability, and seamless integration with the broader Google ecosystem.',
    tone: 'Helpful and informative. "Plan your trip," "find the best deals," "explore destinations." Straightforward and solution-oriented — familiar to any Google user.',
    artDir: 'Clean, grid-based layouts with high-quality destination photography and plenty of white space. Emphasises information hierarchy and user-friendly interfaces.',
    colorsDesc: 'Google\'s signature blue with green and yellow accents. Communicates trustworthiness, optimism, and tech authority — but lacks any distinct travel personality.',
    gap: 'Despite comprehensive data and integration, lacks the collaborative social element and personalised AI companion experience — travel planning feels transactional not personal.',
    strengths: ['Search integration', 'Data depth', 'Price comparison'],
  },
  {
    id: 46, name: 'Hopper', tagline: 'Smart travel deals through predictions', category: 'indirect', tags: ['indirect','ai-travel'],
    domain: 'hopper.com', matrix: { x: 12, y: 20 },
    colors: ['#9B4FCA','#00C2C7','#FFFFFF'],
    logo: 'Clean, friendly wordmark with a distinctive bunny icon that\'s playful yet trustworthy. The rabbit reinforces the "hopping" concept while feeling approachable and smart.',
    tone: 'Confident and data-driven with friendly accessibility. "Smart predictions" and "save up to 40%." Conversational warmth avoiding intimidating financial jargon.',
    artDir: 'Clean, data-visualisation focused design with colourful charts and price graphs. Photography is minimal, letting the predictive analytics and savings messaging take centre stage.',
    colorsDesc: 'Vibrant coral and teal palette feels energetic and optimistic. Communicates innovation and trust while standing out from the typically blue-heavy travel app space.',
    gap: 'Excels at booking optimisation but lacks collaborative planning features — opportunity for Bedouin to combine AI-powered intelligence with group travel coordination.',
    strengths: ['Price prediction', 'Deal alerts', 'Booking UX'],
  },
  {
    id: 47, name: 'Airbnb', tagline: 'Belong anywhere you travel', category: 'indirect', tags: ['indirect','hospitality'],
    domain: 'airbnb.com', matrix: { x: 35, y: 35 },
    colors: ['#FF5A5F','#00A699','#FFFFFF'],
    logo: 'Clean, friendly sans-serif wordmark with the iconic "Bélo" symbol — a heart, location pin, person and letter "A" combined. Signals belonging and human connection at every stay.',
    tone: 'Conversational and inspiring with focus on "belonging" and authentic local experiences. Inclusive language and storytelling that emphasises human connection over transactions.',
    artDir: 'Lifestyle photography featuring real hosts and guests in authentic moments. Spacious layouts with photography-driven design that feels approachable yet aspirational.',
    colorsDesc: 'Warm coral pink primary with teal and orange accents. Approachable, human-centred palette communicating warmth, trust and creative energy over corporate sterility.',
    gap: 'Solves accommodation but leaves the journey planning gap wide open — users still need to coordinate what to do, where to go, and how to manage group decisions around their stay.',
    strengths: ['Community trust', 'Accommodation scale', 'Brand warmth'],
  },
];

// ── STORAGE KEYS ──
const STORAGE_KEY = 'bedouin_competitors';

// ── STORE ──
let competitors = [];

function loadCompetitors() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      competitors = JSON.parse(saved);
      let migrated = false;

      // 1. Migrate existing seed entries missing domain or matrix
      competitors = competitors.map(c => {
        const seed = SEED_COMPETITORS.find(s => s.id === c.id);
        if (!seed) return c;
        let updated = { ...c };
        if (!c.domain && seed.domain) { updated.domain = seed.domain; migrated = true; }
        if (!c.matrix && seed.matrix) { updated.matrix = seed.matrix; migrated = true; }
        return updated;
      });

      // 2. Add any new seed entries not yet in stored data
      const storedIds = new Set(competitors.map(c => c.id));
      const newSeeds = SEED_COMPETITORS.filter(s => !storedIds.has(s.id));
      if (newSeeds.length > 0) {
        competitors = [...competitors, ...newSeeds];
        migrated = true;
      }

      if (migrated) saveCompetitors();
    } else {
      competitors = [...SEED_COMPETITORS];
      saveCompetitors();
    }
  } catch (e) {
    console.warn('Failed to load from localStorage, using seed data.', e);
    competitors = [...SEED_COMPETITORS];
  }
}

function saveCompetitors() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(competitors));
  } catch (e) {
    console.warn('Failed to save to localStorage.', e);
  }
}

function addCompetitor(competitor) {
  competitors.unshift(competitor);
  saveCompetitors();
}

function removeCompetitor(id) {
  competitors = competitors.filter(c => c.id !== id);
  saveCompetitors();
}

function resetToSeed() {
  competitors = [...SEED_COMPETITORS];
  saveCompetitors();
}

// ── LOGO URL ──
// Priority: logo.dev (high quality, needs free token) → Google favicon (always works, no token)
function logoUrl(competitor) {
  const domain = competitor.domain;
  if (!domain) return null;
  const token = getLogoToken();
  if (token) {
    return `https://img.logo.dev/${domain}?token=${encodeURIComponent(token)}&size=80&format=png`;
  }
  // Google favicon: sz=256 returns a proper brand icon for virtually any known domain
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;
}
