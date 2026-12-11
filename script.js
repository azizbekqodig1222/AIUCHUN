/* ==========================================================================
   AI WORLD - Core Application Logic
   Separates Local Simulated Sandbox Engines from Optional BYOK API Calls
   ========================================================================== */

// --- 1. PROMPT VAULT DATA GENERATOR (105 Curated Prompts across 6 Categories) ---
const PROMPT_VAULT = (() => {
    const basePrompts = [
        // Coding (18)
        { cat: "Coding", title: "System Architecture Reviewer", text: "Act as a Principal Staff Engineer. Review the following system architecture for single points of failure, latency bottlenecks, and horizontal scaling strategies: [Paste Architecture]" },
        { cat: "Coding", title: "Time Complexity Optimizer", text: "Analyze this function's Big-O time and space complexity, then refactor it for optimal runtime performance without sacrificing readability: [Paste Code]" },
        { cat: "Coding", title: "Regex Pattern Builder", text: "Create a strictly validated regular expression for [Describe Pattern], explain every token step-by-step, and provide 5 passing and 5 failing edge-case test strings." },
        { cat: "Coding", title: "SQL Query Performance Tuner", text: "Optimize the following slow SQL query. Suggest appropriate composite indexes, CTE refactors, and explain the execution plan improvements: [Paste SQL]" },
        { cat: "Coding", title: "Unit Test Suite Generator", text: "Write comprehensive unit tests covering happy paths, boundary conditions, and null/error states for this module: [Paste Code]" },
        { cat: "Coding", title: "API Security Auditor", text: "Audit this REST/GraphQL endpoint specification against OWASP API Security Top 10 vulnerabilities and provide remediation code: [Paste Spec]" },
        { cat: "Coding", title: "Legacy Code Modernizer", text: "Translate this legacy codebase snippet into modern, idiomatic ES2024+ / TypeScript with strict type safety: [Paste Legacy Code]" },
        { cat: "Coding", title: "Docker Multi-Stage Optimizer", text: "Write a production-ready, multi-stage Dockerfile for a [Language/Framework] app that minimizes image size and runs as a non-root user." },
        { cat: "Coding", title: "Git Conflict & History Rescue", text: "Provide exact Git CLI commands to safely resolve this repository state without losing uncommitted work: [Describe Git Issue]" },
        { cat: "Coding", title: "WebSocket Real-Time Protocol", text: "Design a resilient WebSocket event schema with heartbeat pings, exponential backoff reconnection, and message acknowledgment for [App Type]." },
        { cat: "Coding", title: "CSS Grid & Responsive Layout", text: "Build a pure CSS Grid layout with zero media-query breakpoints using clamp(), minmax(), and auto-fit for [UI Component]." },
        { cat: "Coding", title: "Database Schema Normalizer", text: "Design a 3NF relational database schema for [Domain], including foreign keys, constraints, and migration scripts." },
        { cat: "Coding", title: "CLI Tool Scaffolding", text: "Write a zero-dependency Node.js or Python CLI script that parses flags, displays progress bars, and processes [File Type] files." },
        { cat: "Coding", title: "GraphQL Resolver Batching", text: "Solve the N+1 query problem in this GraphQL resolver setup using DataLoader patterns: [Paste Resolvers]" },
        { cat: "Coding", title: "Accessibility (WCAG 2.2) Audit", text: "Inspect this HTML component for ARIA roles, keyboard navigation traps, and screen-reader compliance, then output the fixed markup: [Paste HTML]" },
        { cat: "Coding", title: "CI/CD Pipeline Blueprint", text: "Create a GitHub Actions workflow YAML that runs linting, parallelized tests, security scanning, and zero-downtime deployment." },
        { cat: "Coding", title: "State Machine Designer", text: "Model the UI states and transitions for [Complex Feature] as a deterministic finite state machine to eliminate impossible states." },
        { cat: "Coding", title: "Memory Leak Detective", text: "Identify potential closure retains, detached DOM nodes, or unclosed listeners in this JavaScript module: [Paste JS]" },

        // Writing (18)
        { cat: "Writing", title: "Technical Deep-Dive Essay", text: "Write an authoritative, engaging 1,200-word technical article explaining [Complex Topic] to intermediate developers using clear mental models." },
        { cat: "Writing", title: "Executive Briefing Distiller", text: "Condense the following long report into a 5-bullet executive summary highlighting risks, financial impact, and recommended decisions: [Paste Text]" },
        { cat: "Writing", title: "Clarity & Punchiness Editor", text: "Rewrite the following draft to eliminate passive voice, jargon, and filler words while preserving the core message: [Paste Draft]" },
        { cat: "Writing", title: "Product Documentation Writer", text: "Create clear, user-friendly documentation for [Feature], including prerequisites, quickstart steps, and a troubleshooting FAQ." },
        { cat: "Writing", title: "Storytelling Hook Generator", text: "Generate 10 compelling opening hooks for an article about [Topic] using contrarian insights, vivid scenarios, and data." },
        { cat: "Writing", title: "Release Notes Translator", text: "Transform these raw Git commit logs into customer-facing release notes grouped by New Features, Improvements, and Fixes: [Paste Commits]" },
        { cat: "Writing", title: "Whitepaper Outline Architect", text: "Structure an industry whitepaper on [Subject] with problem framing, methodology, empirical findings, and strategic recommendations." },
        { cat: "Writing", title: "Tone Shifting Rewriter", text: "Adapt this message into three distinct tones: (1) Empathetic & supportive, (2) Direct & urgent, and (3) Diplomatic & formal: [Paste Message]" },
        { cat: "Writing", title: "Newsletter Edition Planner", text: "Draft a weekly curated newsletter issue around [Theme] with a provocative intro, 3 key insights, and a reader discussion prompt." },
        { cat: "Writing", title: "Case Study Narrative", text: "Turn these raw client metrics and quotes into a persuasive B2B case study following the Challenge → Solution → Quantified Results arc: [Paste Notes]" },
        { cat: "Writing", title: "Speech & Keynote Script", text: "Write a 5-minute keynote opening speech on [Vision/Topic] with rhetorical pacing, memorable metaphors, and a strong call to action." },
        { cat: "Writing", title: "Grant Proposal Abstract", text: "Draft a high-impact project abstract for a research/innovation grant focusing on [Project], emphasizing measurable societal outcomes." },
        { cat: "Writing", title: "Analogy & Metaphor Engine", text: "Explain [Abstract Concept] using 5 everyday analogies tailored to non-technical stakeholders." },
        { cat: "Writing", title: "Crisp Microcopy & UX Text", text: "Write concise UI microcopy (tooltips, empty states, error messages, confirmation modals) for [App Workflow]." },
        { cat: "Writing", title: "Op-Ed Argument Builder", text: "Construct a balanced, evidence-backed opinion piece arguing for [Thesis], directly addressing and refuting the strongest counterargument." },
        { cat: "Writing", title: "Interview Question Script", text: "Prepare 12 deep-dive podcast/journalism interview questions for an expert in [Field] that avoid cliché talking points." },
        { cat: "Writing", title: "Book Chapter Blueprint", text: "Outline a non-fiction book chapter on [Topic] with key takeaways, historical examples, and actionable reader exercises." },
        { cat: "Writing", title: "Crisis Communication Statement", text: "Draft a transparent, accountable public incident response explaining [Incident], immediate mitigation steps, and preventative measures." },

        // Business (18)
        { cat: "Business", title: "First-Principles Strategy Memo", text: "Analyze [Business Problem] from first principles. Strip away industry assumptions and propose 3 unconventional strategic moves." },
        { cat: "Business", title: "SaaS Pricing Tier Architect", text: "Design a 3-tier SaaS pricing model (Starter, Pro, Enterprise) for [Product] optimized for value-metric expansion and net dollar retention." },
        { cat: "Business", title: "Competitor Moat Analyzer", text: "Evaluate the competitive landscape for [Company/Niche] across network effects, switching costs, scale economies, and brand equity." },
        { cat: "Business", title: "Board Deck Narrative", text: "Structure a 10-slide quarterly board update covering ARR growth, burn multiple, cohort retention, key risks, and next-quarter priorities." },
        { cat: "Business", title: "Unit Economics Stress Test", text: "Model the CAC, LTV, payback period, and gross margin sensitivity for a business with these parameters: [Insert Metrics]" },
        { cat: "Business", title: "M&A Due Diligence Checklist", text: "Generate a technical and operational due diligence checklist for acquiring a [Business Model] company." },
        { cat: "Business", title: "Negotiation BATNA Planner", text: "Prepare a negotiation strategy for [Deal Context], defining our BATNA, ZOPA, anchor offers, and concession trade-offs." },
        { cat: "Business", title: "OKR Alignment Workshop", text: "Translate this annual company vision into 3 measurable quarterly Objectives and 4 Key Results per objective for the [Department] team." },
        { cat: "Business", title: "Go-To-Market (GTM) Launch Plan", text: "Build a 90-day GTM launch roadmap for [New Product] targeting [ICP], covering positioning, channels, enablement, and KPIs." },
        { cat: "Business", title: "Customer Churn Root-Cause", text: "Analyze these exit survey responses and usage patterns to identify the top 3 drivers of churn and propose product interventions: [Paste Data]" },
        { cat: "Business", title: "Lean Canvas Generator", text: "Complete a 1-page Lean Canvas (Problem, Solution, UVP, Unfair Advantage, Channels, Cost/Revenue) for [Startup Idea]." },
        { cat: "Business", title: "Partnership Pitch Proposal", text: "Draft a strategic co-marketing/integration proposal to pitch to [Target Partner], highlighting mutual revenue upside." },
        { cat: "Business", title: "Vendor Evaluation Matrix", text: "Create a weighted scoring matrix to evaluate 4 enterprise vendors for [Software Category] across security, TCO, and integration ease." },
        { cat: "Business", title: "Remote Team Operating Manual", text: "Write an asynchronous communication charter defining SLAs, meeting hygiene, and documentation standards for a distributed team." },
        { cat: "Business", title: "Risk Register & Mitigation", text: "Identify the top 10 operational, regulatory, and market risks for [Initiative] and assign likelihood, impact, and mitigation owners." },
        { cat: "Business", title: "Financial Runway Scenarios", text: "Build Base, Bull, and Bear 18-month cash runway scenarios given current cash of [Amount] and monthly burn of [Amount]." },
        { cat: "Business", title: "Customer Discovery Script", text: "Write a 'Mom Test' compliant user interview script to validate whether [Target Audience] experiences [Pain Point] severely enough to pay." },
        { cat: "Business", title: "Post-Mortem Blameless Review", text: "Facilitate a blameless operational post-mortem template using the 5 Whys framework for [Incident]." },

        // Marketing (17)
        { cat: "Marketing", title: "Positioning & Messaging Matrix", text: "Craft a complete positioning framework for [Product]: category definition, target persona, core pain, differentiation, and 3 proof points." },
        { cat: "Marketing", title: "High-Converting Landing Page", text: "Write full wireframe copy for a SaaS landing page (Hero, Social Proof, Feature-Benefit blocks, Objection Handling, CTA) for [Product]." },
        { cat: "Marketing", title: "7-Day Onboarding Email Sequence", text: "Design a 7-email lifecycle onboarding flow that guides new free-trial users of [App] to their first 'Aha!' moment." },
        { cat: "Marketing", title: "SEO Topic Cluster Map", text: "Build a pillar-and-cluster SEO content strategy around the core keyword '[Keyword]', including search intent and internal linking structure." },
        { cat: "Marketing", title: "Ad Creative Hook Variations", text: "Generate 15 ad copy variations for [Product] using PAS (Problem-Agitate-Solve), AIDA, and before/after contrast frameworks." },
        { cat: "Marketing", title: "Product Hunt Launch Playbook", text: "Create an hour-by-hour launch day checklist, maker comment, and community outreach strategy for launching [Product] on Product Hunt." },
        { cat: "Marketing", title: "LinkedIn Thought Leadership", text: "Turn this core business insight into 5 high-engagement LinkedIn posts with strong first lines and zero cringe fluff: [Paste Insight]" },
        { cat: "Marketing", title: "Viral Referral Loop Designer", text: "Architect a double-sided referral incentive program for [Product] that lowers CAC while protecting unit margins." },
        { cat: "Marketing", title: "Webinar Funnel Blueprint", text: "Outline a 45-minute educational webinar titled '[Title]' that delivers genuine value and transitions naturally into a product demo." },
        { cat: "Marketing", title: "Brand Voice Guidelines", text: "Define a comprehensive Brand Voice guide for [Brand] with 4 personality pillars, vocabulary dos/don'ts, and before/after examples." },
        { cat: "Marketing", title: "ABM Target Account Campaign", text: "Design a hyper-personalized Account-Based Marketing outreach sequence for [Enterprise Target] addressing their recent earnings report." },
        { cat: "Marketing", title: "Conversion Rate Optimization Audit", text: "Identify 10 high-leverage A/B test hypotheses to improve checkout/signup conversion on a page with [Describe Friction]." },
        { cat: "Marketing", title: "YouTube Video Retention Script", text: "Write a 8-minute YouTube tutorial script on [Topic] engineered with pattern interrupts every 45 seconds to maximize audience retention." },
        { cat: "Marketing", title: "Press Release Announcement", text: "Draft an AP-style press release announcing [Milestone/Funding/Launch] with an executive quote and media boilerplate." },
        { cat: "Marketing", title: "Community Growth Flywheel", text: "Design a 90-day community activation plan for a Discord/Slack group centered around [Niche]." },
        { cat: "Marketing", title: "Cold Outbound Personalizer", text: "Write 5 concise, research-backed cold emails under 90 words each pitching [Service] to [Role]." },
        { cat: "Marketing", title: "Repurposing Content Multiplier", text: "Transform this single long-form transcript into 1 blog post, 1 Twitter/X thread, 3 short video scripts, and 1 infographic outline: [Paste Text]" },

        // Art & Design (17)
        { cat: "Art & Design", title: "Cyberpunk Neon Architecture", text: "Ultra-detailed futuristic megalopolis at midnight, rain-slicked obsidian streets reflecting violet and electric cyan holograms, volumetric fog, 35mm anamorphic lens." },
        { cat: "Art & Design", title: "Design System Token Spec", text: "Generate a complete design token JSON specification (colors, spacing scale, typography ramp, elevation shadows) for a dark-mode fintech UI." },
        { cat: "Art & Design", title: "Isometric 3D Tech Icon", text: "Minimalist 3D isometric glassmorphism icon of a quantum processor, frosted translucent layers, glowing sapphire and amethyst internal circuitry, dark studio backdrop." },
        { cat: "Art & Design", title: "UI/UX Heuristic Critique", text: "Evaluate this user flow for cognitive load, Fitts's Law compliance, visual hierarchy, and error prevention: [Describe UI Flow]" },
        { cat: "Art & Design", title: "Bioluminescent Botanical Art", text: "Surreal macro photography of translucent deep-sea flora glowing with cobalt and magenta bioluminescence, shallow depth of field, Octane render aesthetic." },
        { cat: "Art & Design", title: "Editorial Magazine Layout", text: "Describe a Swiss-grid inspired editorial layout for a tech culture magazine feature, specifying typography pairings, grid columns, and negative space ratios." },
        { cat: "Art & Design", title: "Futuristic Automotive Concept", text: "Sleek autonomous electric hypercar sculpted from matte carbon fiber and liquid glass, parked on a basalt salt flat under an aurora borealis sky." },
        { cat: "Art & Design", title: "Brand Identity Moodboard", text: "Curate a visual identity direction for [Brand], specifying color hex palettes, geometric logo motifs, texture finishes, and photography art direction." },
        { cat: "Art & Design", title: "Sci-Fi HUD Interface Concept", text: "Clean vector heads-up display telemetry interface for an orbital spacecraft, thin luminous indigo hairlines, radial gauges, zero visual clutter." },
        { cat: "Art & Design", title: "Architectural Brutalism & Nature", text: "Monumental concrete pavilion cantilevered over a misty pine canyon, warm interior lighting contrasting against cool twilight blue dusk." },
        { cat: "Art & Design", title: "Abstract Data Sculpture", text: "Flowing ribbons of iridescent liquid metal and light particles visualizing global neural network traffic against a pure obsidian void." },
        { cat: "Art & Design", title: "Mobile App Wireframe Spec", text: "Detail the screen-by-screen wireframe layout and micro-interactions for a habit-tracking iOS app prioritizing one-handed thumb reachability." },
        { cat: "Art & Design", title: "Retro-Futuristic Synthwave", text: "1980s analog sci-fi book cover illustration of a lone astronaut overlooking a ringed gas giant, airbrushed grain texture, vibrant magenta and indigo palette." },
        { cat: "Art & Design", title: "Minimalist Packaging Concept", text: "Sustainable luxury packaging design for [Product] utilizing embossed matte black paperboard, holographic foil stamping, and modular inserts." },
        { cat: "Art & Design", title: "Character Concept Sheet", text: "Full-body character turnaround sheet for a cybernetic archivist wearing layered technical outerwear, brass optical lenses, clean cel-shaded concept art." },
        { cat: "Art & Design", title: "Micro-Interaction Animation Spec", text: "Define easing curves (cubic-bezier), duration, and spring physics for 6 signature UI micro-interactions in [App]." },
        { cat: "Art & Design", title: "Surrealist Glass Observatory", text: "Geodesic glass dome observatory nestled inside an ancient glacier cave, refracting starlight into prismatic spectrums, hyper-realistic." },

        // Productivity (17)
        { cat: "Productivity", title: "80/20 Pareto Skill Roadmap", text: "Create a 30-day rapid skill acquisition plan to master the top 20% of [Skill] that yields 80% of practical results." },
        { cat: "Productivity", title: "Decision Matrix & Premortem", text: "Help me decide between [Option A] and [Option B]. Build a weighted criteria table and run a 1-year premortem imagining each choice failed." },
        { cat: "Productivity", title: "Deep Work Time-Block Schedule", text: "Design an ideal weekly time-blocked schedule optimizing 4 hours of daily uninterrupted deep work around these fixed commitments: [List Commitments]" },
        { cat: "Productivity", title: "Complex Topic Feynman Tutor", text: "Teach me [Complex Subject] using the Feynman Technique. Test my understanding with progressive questions and correct my blind spots." },
        { cat: "Productivity", title: "Meeting Agenda & Timekeeper", text: "Turn this messy list of discussion topics into a strict 30-minute decision-oriented meeting agenda with pre-read requirements: [Paste Topics]" },
        { cat: "Productivity", title: "Mental Model Toolkit", text: "Apply 5 classic mental models (Inversion, Second-Order Thinking, Map vs. Territory, Circle of Competence, Hanlon's Razor) to [Current Dilemma]." },
        { cat: "Productivity", title: "Inbox Zero Triage Rules", text: "Create a systematic email and Slack triage protocol using the 4Ds (Delete, Delegate, Defer, Do) tailored to a [Job Role]." },
        { cat: "Productivity", title: "Book Synthesis & Action Plan", text: "Summarize the core frameworks of [Book Title] and convert them into a 7-day behavioral implementation checklist." },
        { cat: "Productivity", title: "Personal Knowledge Base (PKM)", text: "Design a PARA (Projects, Areas, Resources, Archives) folder and tagging taxonomy in Notion/Obsidian for a [Profession]." },
        { cat: "Productivity", title: "Procrastination Friction Audit", text: "Analyze why I am procrastinating on [Task], identify emotional or structural friction points, and give me a 5-minute micro-step to start." },
        { cat: "Productivity", title: "Weekly Review Reflection", text: "Guide me through a structured GTD weekly review with 10 high-leverage reflection prompts to close open loops and set next week's top 3 priorities." },
        { cat: "Productivity", title: "Cognitive Bias Detector", text: "Examine my reasoning below for confirmation bias, sunk cost fallacy, or anchoring bias: [Paste Reasoning]" },
        { cat: "Productivity", title: "SOP Process Document", text: "Turn this rough bullet list of steps into a repeatable Standard Operating Procedure (SOP) with quality checkpoints: [Paste Steps]" },
        { cat: "Productivity", title: "Active Recall Flashcard Maker", text: "Convert the following study notes into 20 high-yield question-and-answer active recall flashcards: [Paste Notes]" },
        { cat: "Productivity", title: "Energy Audit & Chronotype Plan", text: "Map high-cognition creative tasks, administrative batching, and recovery breaks to an afternoon-peak chronotype." },
        { cat: "Productivity", title: "Negotiating Deadlines Script", text: "Write a professional message pushing back on an unrealistic deadline for [Project] while offering a phased delivery alternative." },
        { cat: "Productivity", title: "Quarterly Personal Retreat", text: "Structure a half-day solo quarterly planning retreat to audit career trajectory, health habits, relationships, and learning goals." }
    ];

    return basePrompts.map((item, idx) => ({
        id: idx + 1,
        category: item.cat,
        title: item.title,
        text: item.text
    }));
})();

// --- 2. STATE MANAGEMENT & LOCALSTORAGE ---
const STORAGE_KEYS = {
    SESSIONS: 'ai_world_sessions_v1',
    ACTIVE_SESSION: 'ai_world_active_session_v1',
    STATS: 'ai_world_stats_v1',
    API_CONFIG: 'ai_world_api_config_v1'
};

let state = {
    sessions: JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSIONS)) || [],
    activeSessionId: localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION) || null,
    stats: JSON.parse(localStorage.getItem(STORAGE_KEYS.STATS)) || { generations: 0 },
    apiConfig: JSON.parse(localStorage.getItem(STORAGE_KEYS.API_CONFIG)) || {
        mode: 'simulated',
        endpoint: '',
        model: 'gpt-4o-mini',
        apiKey: ''
    },
    currentCategory: 'All',
    searchQuery: ''
};

function saveState() {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(state.sessions));
    if (state.activeSessionId) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, state.activeSessionId);
    }
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(state.stats));
    localStorage.setItem(STORAGE_KEYS.API_CONFIG, JSON.stringify(state.apiConfig));
    updateDashboardStats();
}

// --- 3. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    if (state.sessions.length === 0) {
        createNewSession(false);
    } else if (!state.sessions.find(s => s.id === state.activeSessionId)) {
        state.activeSessionId = state.sessions[0].id;
    }

    initNavigation();
    renderChatHistory();
    renderActiveChat();
    renderPromptVault();
    initStudios();
    initApiModal();
    updateDashboardStats();
    updateBackendStatusUI();
    renderProceduralArt("Cyberpunk neon metropolis floating above a purple nebula", "cyberpunk");
});

// --- 4. NAVIGATION & UI HELPERS ---
function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
            document.getElementById('sidebar').classList.remove('open');
        });
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.add('open');
    });

    document.getElementById('closeSidebarBtn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('open');
    });
}

window.switchTab = function(tabId) {
    document.querySelectorAll('.nav-item').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-view').forEach(v => {
        v.classList.toggle('active', v.id === `tab-${tabId}`);
    });
};

function showToast(message = 'Copied to clipboard!') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!');
    }).catch(() => {
        showToast('Copy failed — please select manually.');
    });
}

function updateDashboardStats() {
    document.getElementById('statSessions').textContent = state.sessions.length;
    document.getElementById('statPrompts').textContent = PROMPT_VAULT.length;
    document.getElementById('statGenerations').textContent = state.stats.generations;
}

function incrementGenerations() {
    state.stats.generations += 1;
    saveState();
}

// --- 5. CHAT INTERFACE & HISTORY (SIMULATED + OPTIONAL REAL API) ---
function createNewSession(switchView = true) {
    const newSession = {
        id: 'sess_' + Date.now(),
        title: 'New Neural Session',
        updatedAt: Date.now(),
        messages: [
            {
                role: 'ai',
                content: 'Welcome to AI WORLD Neural Chat. I am currently operating in **Simulated Demo Mode** to demonstrate streaming UI, session persistence, and prompt execution without backend latency or API costs. Ask me anything or inject a prompt from the Prompt Vault!',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ]
    };
    state.sessions.unshift(newSession);
    state.activeSessionId = newSession.id;
    saveState();
    renderChatHistory();
    renderActiveChat();
    if (switchView) switchTab('chat');
}

document.getElementById('newChatBtn').addEventListener('click', () => createNewSession(true));

document.getElementById('clearChatBtn').addEventListener('click', () => {
    const session = getActiveSession();
    if (!session) return;
    session.messages = [{
        role: 'ai',
        content: 'Session memory cleared. Ready for your next prompt.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }];
    session.title = 'Cleared Session';
    saveState();
    renderChatHistory();
    renderActiveChat();
});

function getActiveSession() {
    return state.sessions.find(s => s.id === state.activeSessionId);
}

function renderChatHistory() {
    const list = document.getElementById('chatHistoryList');
    list.innerHTML = '';

    state.sessions.forEach(session => {
        const item = document.createElement('div');
        item.className = `history-item ${session.id === state.activeSessionId ? 'active' : ''}`;
        item.innerHTML = `
            <span class="history-title">${escapeHtml(session.title)}</span>
            <span class="delete-chat" title="Delete Session">✕</span>
        `;

        item.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-chat')) {
                deleteSession(session.id);
                return;
            }
            state.activeSessionId = session.id;
            saveState();
            renderChatHistory();
            renderActiveChat();
            switchTab('chat');
        });

        list.appendChild(item);
    });
}

function deleteSession(id) {
    state.sessions = state.sessions.filter(s => s.id !== id);
    if (state.sessions.length === 0) {
        createNewSession(false);
    } else if (state.activeSessionId === id) {
        state.activeSessionId = state.sessions[0].id;
    }
    saveState();
    renderChatHistory();
    renderActiveChat();
}

function renderActiveChat() {
    const session = getActiveSession();
    if (!session) return;

    document.getElementById('currentChatTitle').textContent = session.title;
    const container = document.getElementById('chatMessages');
    container.innerHTML = '';

    session.messages.forEach(msg => {
        appendMessageElement(msg.role, msg.content, msg.timestamp);
    });

    container.scrollTop = container.scrollHeight;
}

function appendMessageElement(role, content, timestamp) {
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `message ${role}`;

    const senderLabel = role === 'user' ? 'You' : (state.apiConfig.mode === 'custom' ? `Live API (${state.apiConfig.model})` : 'AI WORLD (Simulated)');

    div.innerHTML = `
        <div class="msg-meta">
            <span>${senderLabel} • ${timestamp}</span>
            <button class="msg-copy">Copy</button>
        </div>
        <div class="msg-body">${formatMessageText(content)}</div>
    `;

    div.querySelector('.msg-copy').addEventListener('click', () => copyText(content));
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div.querySelector('.msg-body');
}

document.getElementById('chatForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    const session = getActiveSession();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (session.messages.length <= 1) {
        session.title = text.slice(0, 28) + (text.length > 28 ? '...' : '');
    }

    session.messages.push({ role: 'user', content: text, timestamp: time });
    appendMessageElement('user', text, time);
    input.value = '';
    saveState();
    renderChatHistory();
    incrementGenerations();

    const aiTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const aiBodyEl = appendMessageElement('ai', 'Thinking...', aiTime);

    let responseText = '';
    if (state.apiConfig.mode === 'custom' && state.apiConfig.endpoint && state.apiConfig.apiKey) {
        responseText = await callCustomEndpoint(session.messages);
    } else {
        responseText = generateSimulatedChatResponse(text);
    }

    // Simulated token streaming animation
    await streamTextToElement(aiBodyEl, responseText);
    session.messages.push({ role: 'ai', content: responseText, timestamp: aiTime });
    saveState();
});

// Enter to send, Shift+Enter for newline
document.getElementById('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        document.getElementById('chatForm').dispatchEvent(new Event('submit'));
    }
});

function generateSimulatedChatResponse(prompt) {
    const lower = prompt.toLowerCase();
    if (lower.includes('code') || lower.includes('javascript') || lower.includes('python') || lower.includes('function')) {
        return `[Simulated Code Synthesis]\n\nHere is a clean, modular pattern addressing your request:\n\n\`\`\`javascript\nasync function executePipeline(payload) {\n  const start = performance.now();\n  const normalized = Object.freeze({ ...payload, verified: true });\n  return {\n    status: 'OK',\n    latencyMs: +(performance.now() - start).toFixed(2),\n    data: normalized\n  };\n}\n\`\`\`\n\nNote: This response was generated locally by AI WORLD's deterministic demo engine. Connect a real endpoint in API Settings for live code synthesis.`;
    }
    if (lower.includes('strategy') || lower.includes('business') || lower.includes('startup') || lower.includes('marketing')) {
        return `[Simulated Strategic Analysis]\n\n1. Core Leverage Point: Focus on high-intent user workflows where time-to-value is under 60 seconds.\n2. Distribution Loop: Pair product-led templates with shareable outputs to reduce customer acquisition friction.\n3. Key Metric to Watch: Activation rate within the first 24 hours of onboarding.\n\n(Generated via AI WORLD Frontend Sandbox)`;
    }
    return `[Simulated Neural Response]\n\nProcessed your prompt: "${prompt.slice(0, 80)}${prompt.length > 80 ? '...' : ''}"\n\n• Architectural Insight: Breaking this objective into modular, verifiable milestones will yield the highest signal-to-noise outcome.\n• Next Action: You can test specialized templates in the Text Studio, Code Forge, or Vision Synth tabs, or connect a live OpenAI-compatible API key in Settings.`;
}

async function callCustomEndpoint(messages) {
    try {
        const formattedMessages = messages.map(m => ({
            role: m.role === 'ai' ? 'assistant' : 'user',
            content: m.content
        }));

        const res = await fetch(state.apiConfig.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.apiConfig.apiKey}`
            },
            body: JSON.stringify({
                model: state.apiConfig.model || 'gpt-4o-mini',
                messages: formattedMessages
            })
        });

        if (!res.ok) {
            return `[API Error ${res.status}]: Unable to fetch from custom endpoint. Verify URL, CORS policy, and API key.`;
        }
        const data = await res.json();
        return data.choices?.[0]?.message?.content || '[API Notice]: Empty response payload received.';
    } catch (err) {
        return `[Network/CORS Error]: ${err.message}. Falling back to local mode is recommended if the endpoint blocks browser requests.`;
    }
}

function streamTextToElement(element, fullText) {
    return new Promise(resolve => {
        let index = 0;
        const step = Math.max(2, Math.ceil(fullText.length / 65));
        const interval = setInterval(() => {
            index += step;
            element.innerHTML = formatMessageText(fullText.slice(0, index));
            const container = document.getElementById('chatMessages');
            container.scrollTop = container.scrollHeight;
            if (index >= fullText.length) {
                clearInterval(interval);
                resolve();
            }
        }, 16);
    });
}

// --- 6. PROMPT VAULT SEARCH & FILTERING ---
function renderPromptVault() {
    const grid = document.getElementById('promptsGrid');
    const query = state.searchQuery.toLowerCase();

    const filtered = PROMPT_VAULT.filter(p => {
        const matchesCat = state.currentCategory === 'All' || p.category === state.currentCategory;
        const matchesQuery = p.title.toLowerCase().includes(query) ||
                             p.text.toLowerCase().includes(query) ||
                             p.category.toLowerCase().includes(query);
        return matchesCat && matchesQuery;
    });

    grid.innerHTML = '';
    if (filtered.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">No prompts matched "${escapeHtml(state.searchQuery)}".</p>`;
        return;
    }

    filtered.forEach(prompt => {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        card.innerHTML = `
            <div>
                <div class="prompt-cat-tag">${prompt.category} • #${prompt.id}</div>
                <h4>${escapeHtml(prompt.title)}</h4>
                <p class="prompt-text">${escapeHtml(prompt.text)}</p>
            </div>
            <div class="prompt-actions">
                <button class="secondary-btn copy-prompt-btn">Copy Prompt</button>
                <button class="primary-btn use-prompt-btn">Use in Chat ➔</button>
            </div>
        `;

        card.querySelector('.copy-prompt-btn').addEventListener('click', () => copyText(prompt.text));
        card.querySelector('.use-prompt-btn').addEventListener('click', () => {
            switchTab('chat');
            const input = document.getElementById('chatInput');
            input.value = prompt.text;
            input.focus();
            showToast('Prompt loaded into Neural Chat!');
        });

        grid.appendChild(card);
    });
}

document.getElementById('promptSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderPromptVault();
});

document.getElementById('categoryFilters').addEventListener('click', (e) => {
    if (!e.target.classList.contains('pill')) return;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
    state.currentCategory = e.target.dataset.cat;
    renderPromptVault();
});

// --- 7. TEXT, CODE & IMAGE STUDIOS (DEMOS) ---
function initStudios() {
    // Copy buttons for studios
    document.querySelectorAll('.copy-btn[data-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            copyText(target.textContent);
        });
    });

    // Text Generator Demo
    document.getElementById('generateTextBtn').addEventListener('click', () => {
        const format = document.getElementById('textFormat').value;
        const tone = document.getElementById('textTone').value;
        const topic = document.getElementById('textTopic').value.trim() || 'Next-Gen Neural Systems';
        const output = document.getElementById('textOutput');

        incrementGenerations();
        output.textContent = 'Synthesizing structured draft...';

        setTimeout(() => {
            const templates = {
                blog: `# The Next Frontier of ${topic}\n\nTone: ${tone.toUpperCase()} | Format: Technical Editorial (Simulated Demo)\n\nAs digital ecosystems scale in complexity, ${topic} is rapidly shifting from experimental novelty to foundational infrastructure. Organizations that adopt modular, observable architectures early gain a compounding velocity advantage.\n\nKey Takeaways:\n1. Deterministic reliability remains critical alongside probabilistic models.\n2. Latency budgets under 100ms define modern user expectations.\n3. Transparent human-in-the-loop controls build lasting user trust.`,
                email: `Subject: Transforming how your team scales ${topic}\n\nHi [First Name],\n\nNoticed your engineering team is expanding its initiatives around ${topic}. Most leaders we speak with cite integration overhead and predictability as their primary bottlenecks.\n\nWe built a streamlined framework designed specifically to cut deployment friction in half without sacrificing control.\n\nOpen to a brief 12-minute walkthrough this Thursday?\n\nBest,\n[Your Name]`,
                product: `INTRODUCING ${topic.toUpperCase()} — ENGINE 4.0\n\nBuilt for builders who refuse to compromise on speed or precision. Experience sub-millisecond orchestration, zero-config persistence, and enterprise-grade observability out of the box.\n\n[ Launch Sandbox ]   [ Read Architecture Docs ]`,
                summary: `EXECUTIVE BRIEFING: ${topic.toUpperCase()}\n\n• Strategic Context: Market adoption of ${topic} has accelerated across enterprise workflows.\n• Primary Risk: Unverified black-box automation without clear fallback boundaries.\n• Recommendation: Deploy sandboxed pilot environments with explicit telemetry before full rollout.`
            };
            output.textContent = templates[format];
        }, 350);
    });

    // Code Generator Demo
    document.getElementById('generateCodeBtn').addEventListener('click', () => {
        const lang = document.getElementById('codeLang').value;
        const task = document.getElementById('codeTask').value;
        const codeOutput = document.getElementById('codeOutput');
        const label = document.getElementById('codeFileLabel');

        const extMap = { javascript: 'js', python: 'py', html: 'html', sql: 'sql' };
        label.textContent = `${task}_demo.${extMap[lang]}`;
        incrementGenerations();

        const snippets = {
            javascript: {
                api: `// Simulated Demo: Resilient Fetch Wrapper with Exponential Backoff\nexport async function fetchWithRetry(url, options = {}, retries = 3, delay = 400) {\n  for (let attempt = 1; attempt <= retries; attempt++) {\n    try {\n      const response = await fetch(url, options);\n      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);\n      return await response.json();\n    } catch (err) {\n      if (attempt === retries) throw err;\n      await new Promise(res => setTimeout(res, delay * attempt));\n    }\n  }\n}`,
                algo: `// Simulated Demo: Token Bucket Rate Limiter\nclass RateLimiter {\n  constructor(capacity, refillPerSec) {\n    this.capacity = capacity;\n    this.tokens = capacity;\n    this.refillPerSec = refillPerSec;\n    this.lastRefill = Date.now();\n  }\n  allow() {\n    const now = Date.now();\n    this.tokens = Math.min(this.capacity, this.tokens + ((now - this.lastRefill) / 1000) * this.refillPerSec);\n    this.lastRefill = now;\n    if (this.tokens >= 1) { this.tokens -= 1; return true; }\n    return false;\n  }\n}`,
                ui: `// Simulated Demo: Custom Web Component Card\nclass NeuralCard extends HTMLElement {\n  connectedCallback() {\n    this.innerHTML = \`<div style="padding:1.5rem;border-radius:16px;background:#0e0f1c;border:1px solid #8b5cf6;color:#fff">\n      <h3>\${this.getAttribute('title') || 'AI Module'}</h3>\n      <p>Active Sandbox Telemetry</p>\n    </div>\`;\n  }\n}\ncustomElements.define('neural-card', NeuralCard);`,
                db: `// Simulated Demo: IndexedDB Key-Value Store Helper\nexport const kvStore = {\n  async set(key, val) { localStorage.setItem(key, JSON.stringify(val)); },\n  async get(key) { return JSON.parse(localStorage.getItem(key) || 'null'); }\n};`
            },
            python: {
                api: `# Simulated Demo: Async HTTP Client with Timeout\nimport asyncio\nimport urllib.request\nimport json\n\ndef fetch_json(url: str, timeout: float = 5.0) -> dict:\n    req = urllib.request.Request(url, headers={"User-Agent": "AI-WORLD-Client/1.0"})\n    with urllib.request.urlopen(req, timeout=timeout) as resp:\n        return json.loads(resp.read().decode("utf-8"))`,
                algo: `# Simulated Demo: Binary Search with Bounds\ndef binary_search(arr: list[int], target: int) -> int:\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1`,
                ui: `# Simulated Demo: FastAPI Health & Metadata Endpoint\nfrom fastapi import FastAPI\n\napp = FastAPI(title="AI WORLD Node")\n\n@app.get("/health")\ndef health_check():\n    return {"status": "online", "mode": "sandbox"}`,
                db: `# Simulated Demo: Dataclass Schema Model\nfrom dataclasses import dataclass\nfrom datetime import datetime\n\n@dataclass(frozen=True)\nclass PromptRecord:\n    id: int\n    category: str\n    title: str\n    created_at: datetime`
            },
            html: {
                api: `<!-- Simulated Demo: Status Badge Component -->\n<div class="status-pill" style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;background:#131526;border:1px solid #3b82f6;border-radius:99px;color:#f8fafc;">\n  <span style="width:8px;height:8px;border-radius:50%;background:#10b981;"></span>\n  <span>System Operational</span>\n</div>`,
                algo: `<!-- Simulated Demo: Interactive Progress Meter -->\n<label for="cpu">Neural Load (Demo)</label>\n<progress id="cpu" value="72" max="100" style="width:100%;accent-color:#8b5cf6;">72%</progress>`,
                ui: `<!-- Simulated Demo: Futuristic Glassmorphic Card -->\n<article style="background:rgba(19,21,38,0.8);border:1px solid rgba(139,92,246,0.3);border-radius:16px;padding:24px;color:#fff;max-width:360px;">\n  <h2 style="margin:0 0 8px;background:linear-gradient(135deg,#8b5cf6,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">AI WORLD Node</h2>\n  <p style="color:#94a3b8;margin:0;">Modular dark UI surface with purple-blue accent lighting.</p>\n</article>`,
                db: `<!-- Simulated Demo: Accessible Data Table -->\n<table style="width:100%;border-collapse:collapse;color:#f8fafc;">\n  <thead><tr><th align="left">Session ID</th><th align="left">Engine</th></tr></thead>\n  <tbody><tr><td>sess_01</td><td>AI-World-Sim-v4</td></tr></tbody>\n</table>`
            },
            sql: {
                api: `-- Simulated Demo: API Usage Telemetry Query\nSELECT endpoint, COUNT(*) AS total_calls, ROUND(AVG(latency_ms), 2) AS avg_ms\nFROM api_logs\nWHERE created_at >= CURRENT_DATE - INTERVAL '7 days'\nGROUP BY endpoint\nORDER BY total_calls DESC;`,
                algo: `-- Simulated Demo: Window Function Ranking\nSELECT user_id, prompt_count,\n       DENSE_RANK() OVER (ORDER BY prompt_count DESC) AS rank\nFROM user_activity_summary;`,
                ui: `-- Simulated Demo: Saved Prompts View\nCREATE VIEW v_featured_prompts AS\nSELECT id, category, title\nFROM prompt_library\nWHERE is_featured = TRUE;`,
                db: `-- Simulated Demo: Users & Sessions Schema\nCREATE TABLE users (\n    user_id UUID PRIMARY KEY,\n    email VARCHAR(255) UNIQUE NOT NULL,\n    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE chat_sessions (\n    session_id UUID PRIMARY KEY,\n    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,\n    title VARCHAR(120) NOT NULL\n);`
            }
        };

        codeOutput.textContent = snippets[lang][task];
    });

    // Image Generation Demo (Procedural HTML5 Canvas)
    document.getElementById('generateImageBtn').addEventListener('click', () => {
        const prompt = document.getElementById('imagePrompt').value.trim() || 'Abstract Quantum Horizon';
        const style = document.getElementById('imageStyle').value;
        const overlay = document.getElementById('canvasOverlay');

        overlay.classList.remove('hidden');
        incrementGenerations();

        setTimeout(() => {
            renderProceduralArt(prompt, style);
            overlay.classList.add('hidden');
        }, 550);
    });

    document.getElementById('downloadImgBtn').addEventListener('click', () => {
        const canvas = document.getElementById('synthCanvas');
        const link = document.createElement('a');
        link.download = 'ai-world-synth-demo.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

function renderProceduralArt(promptText, stylePreset) {
    const canvas = document.getElementById('synthCanvas');
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Deterministic seed from prompt string
    let seed = 0;
    for (let i = 0; i < promptText.length; i++) {
        seed = (seed * 31 + promptText.charCodeAt(i)) % 100000;
    }
    const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };

    const palettes = {
        cyberpunk: ['#07070e', '#3b0764', '#8b5cf6', '#3b82f6', '#06b6d4'],
        nebula: ['#050510', '#1e1b4b', '#7c3aed', '#ec4899', '#38bdf8'],
        matrix: ['#030712', '#0f172a', '#2563eb', '#7c3aed', '#22d3ee'],
        aurora: ['#040d14', '#1e1b4b', '#6d28d9', '#10b981', '#3b82f6']
    };
    const colors = palettes[stylePreset] || palettes.cyberpunk;

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, colors[0]);
    bgGrad.addColorStop(1, colors[1]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Glowing orbs / nebulae
    for (let i = 0; i < 14; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 40 + rand() * 140;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        const col = colors[2 + Math.floor(rand() * 3)];
        grad.addColorStop(0, col + '88');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // Geometric wireframe structures
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        ctx.moveTo(rand() * w, rand() * h);
        ctx.lineTo(rand() * w, rand() * h);
        ctx.stroke();
    }

    // Central sun / portal ring
    const cx = w / 2;
    const cy = h * 0.44;
    const ringGrad = ctx.createLinearGradient(cx - 100, cy - 100, cx + 100, cy + 100);
    ringGrad.addColorStop(0, colors[2]);
    ringGrad.addColorStop(1, colors[4]);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 85 + rand() * 35, 0, Math.PI * 2);
    ctx.stroke();

    // Horizon grid
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.25)';
    ctx.lineWidth = 1;
    for (let y = h * 0.65; y < h; y += 18) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
    }

    // Watermark label clarifying procedural demo
    ctx.fillStyle = 'rgba(248, 250, 252, 0.75)';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText(`AI WORLD • PROCEDURAL DEMO (${stylePreset.toUpperCase()})`, 16, h - 18);
}

// --- 8. API SETTINGS MODAL ---
function initApiModal() {
    const modal = document.getElementById('apiModal');
    const modeSelect = document.getElementById('backendModeSelect');
    const customFields = document.getElementById('customApiFields');

    modeSelect.value = state.apiConfig.mode;
    document.getElementById('apiEndpointInput').value = state.apiConfig.endpoint;
    document.getElementById('apiModelInput').value = state.apiConfig.model;
    document.getElementById('apiKeyInput').value = state.apiConfig.apiKey;
    customFields.classList.toggle('hidden', modeSelect.value !== 'custom');

    document.getElementById('apiSettingsBtn').addEventListener('click', () => {
        modal.classList.remove('hidden');
    });

    document.getElementById('closeModalBtn').addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modeSelect.addEventListener('change', () => {
        customFields.classList.toggle('hidden', modeSelect.value !== 'custom');
    });

    document.getElementById('saveApiConfigBtn').addEventListener('click', () => {
        state.apiConfig = {
            mode: modeSelect.value,
            endpoint: document.getElementById('apiEndpointInput').value.trim(),
            model: document.getElementById('apiModelInput').value.trim() || 'gpt-4o-mini',
            apiKey: document.getElementById('apiKeyInput').value.trim()
        };
        saveState();
        updateBackendStatusUI();
        modal.classList.add('hidden');
        showToast('Configuration saved to LocalStorage');
    });
}

function updateBackendStatusUI() {
    const isCustom = state.apiConfig.mode === 'custom' && state.apiConfig.endpoint && state.apiConfig.apiKey;
    const statusText = document.getElementById('systemStatusText');
    const statBackend = document.getElementById('statBackend');

    if (isCustom) {
        statusText.innerHTML = `Connected to <strong>Custom Endpoint (${escapeHtml(state.apiConfig.model)})</strong> via user-supplied API key.`;
        statBackend.textContent = 'LIVE API';
        statBackend.className = 'stat-value status-live';
    } else {
        statusText.innerHTML = `Running in <strong>Frontend Simulation Mode</strong>. Responses are deterministic/simulated demos. Configure a real endpoint in API Settings to connect live models.`;
        statBackend.textContent = 'SIMULATED';
        statBackend.className = 'stat-value status-sim';
    }
}

// --- 9. SECURITY / FORMATTING UTILITIES ---
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function formatMessageText(text) {
    let safe = escapeHtml(text);
    // Basic code block rendering
    safe = safe.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre style="background:#07070e;padding:0.75rem;border-radius:8px;overflow-x:auto;margin:0.5rem 0;border:1px solid rgba(139,92,246,0.3);font-family:var(--font-mono);font-size:0.82rem;"><code>$2</code></pre>');
    safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return safe.replace(/\n/g, '<br>');
}