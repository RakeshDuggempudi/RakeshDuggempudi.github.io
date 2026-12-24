/* ==========================================================================
   Florida Office of Rural Health — Floating Website Content Chatbot
   Answers questions dynamically by indexing window.ORH_DATA in real time.
   (100% client-side, GitHub Pages ready — no backend or API key required.)
   ========================================================================== */

(function () {
  const DATA = window.ORH_DATA;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tokenize(text) {
    const stop = new Set([
      'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'to', 'of', 'in', 'on',
      'at', 'for', 'with', 'about', 'and', 'or', 'my', 'our', 'your', 'me', 'i',
      'we', 'you', 'how', 'do', 'does', 'can', 'where', 'what', 'which', 'when',
      'who', 'find', 'show', 'list', 'give', 'tell', 'please', 'any', 'all', 'get'
    ]);
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1 && !stop.has(w));
  }

  function scoreMatch(haystack, tokens) {
    const lower = haystack.toLowerCase();
    let score = 0;
    tokens.forEach((t) => {
      if (lower.includes(t)) score += t.length >= 4 ? 2 : 1;
    });
    return score;
  }

  function answerQuestion(rawQuery) {
    const q = rawQuery.trim();
    const ql = q.toLowerCase();
    const tokens = tokenize(q);

    if (!q) {
      return 'Please type a question about our resources, MBQIP platforms, team members, newsletters, dashboards, training videos, or CAH portals.';
    }

    // Greeting
    if (/^(hi|hello|hey|good morning|good afternoon|help)\b/.test(ql)) {
      return `Hello! I can help you find anything on the **Office of Rural Health** website. Try asking about:
        <ul>
          <li><a href="#team" onclick="window.location.hash='#home'">Our Team &amp; Personnel Directory</a></li>
          <li><a href="#mbqip">MBQIP platforms &amp; upcoming deadlines</a></li>
          <li><a href="#resources">Grants, toolkits &amp; rural health resources</a></li>
          <li><a href="#videos">Unlisted YouTube training videos</a></li>
          <li><a href="#dashboards">Qlik dashboards &amp; CAH metrics</a></li>
          <li><a href="#newsletters">Monthly newsletters</a></li>
          <li><a href="#submit">Submitting a technical assistance request</a></li>
        </ul>`;
    }

    // Passwords / security guard
    if (/password|login cred|unlock/.test(ql)) {
      return `Each of the <strong>10 Critical Access Hospitals</strong> has its own unique password-protected portal under the <strong>CAH Portals</strong> dropdown in the top menu.<br><br>
        For security, I don’t display hospital passwords in chat. Select your hospital from the dropdown and sign in with your facility’s assigned password, or <a href="#submit">submit a support request</a> if you need assistance.`;
    }

    // MBQIP Deadlines
    if (/deadline|due date|when is.*due|submission date|upcoming/.test(ql)) {
      const items = DATA.mbqipDeadlines.map((d) =>
        `<li><strong>${escapeHtml(d.date)}</strong> — ${escapeHtml(d.measure)} (<em>${escapeHtml(d.platform)}</em>)</li>`
      ).join('');
      return `Here are the upcoming <strong>MBQIP reporting deadlines</strong>:<ul>${items}</ul>
        <p><a href="#mbqip">Open MBQIP Platforms Hub &rarr;</a></p>`;
    }

    // Our Team (matches exact current teamMembers in js/data.js!)
    if (/\bteam\b|director|coordinator|analyst|leader|staff|who is|who leads/.test(ql)) {
      const specific = DATA.teamMembers.filter((m) =>
        scoreMatch(`${m.name} ${m.role} ${m.bio}`, tokens) > 0
      );
      const list = specific.length ? specific : DATA.teamMembers;
      const html = list.map((m) =>
        `<li><strong>${escapeHtml(m.name)}</strong> — ${escapeHtml(m.role)}<br><a href="mailto:${escapeHtml(m.email)}">${escapeHtml(m.email)}</a></li>`
      ).join('');
      return `Here ${specific.length === 1 ? 'is the team member' : 'are the Office of Rural Health team members'} matching your question:<ul>${html}</ul>
        <p><a href="#directory">Search Full Personnel Directory &rarr;</a></p>`;
    }

    // YouTube / Playlist / Video
    if (/youtube|playlist|video|webinar|training|watch|unlisted/.test(ql)) {
      const matches = DATA.videos.filter((v) =>
        scoreMatch(`${v.title} ${v.category} ${v.presenter} ${v.description}`, tokens) > 0
      );
      const list = (matches.length ? matches : DATA.videos).slice(0, 4);
      const html = list.map((v) =>
        `<li><strong>${escapeHtml(v.title)}</strong> (${escapeHtml(v.duration)}) — ${escapeHtml(v.presenter)}</li>`
      ).join('');
      return `Our <strong>Unlisted YouTube Training Playlist</strong> has ${DATA.playlistMeta.videoCount} videos (${escapeHtml(DATA.playlistMeta.totalDuration)} total):<ul>${html}</ul>
        <p><a href="#videos">Go to Training Videos &rarr;</a></p>`;
    }

    // Newsletters
    if (/newsletter|monthly update|issue|december|november|october|september|august|subscribe/.test(ql)) {
      const matches = DATA.newsletters.filter((n) =>
        scoreMatch(`${n.month} ${n.title} ${n.summary}`, tokens) > 0
      );
      const list = (matches.length ? matches : DATA.newsletters).slice(0, 3);
      const html = list.map((n) =>
        `<li><strong>${escapeHtml(n.month)}:</strong> ${escapeHtml(n.title)}</li>`
      ).join('');
      return `Here are the latest <strong>Monthly Newsletters</strong>:<ul>${html}</ul>
        <p><a href="#newsletters">Open Monthly Newsletters &rarr;</a></p>`;
    }

    // Dashboards / Qlik
    if (/qlik|dashboard|chart|metric|edtc|hcahps|op-18|op18|days cash|margin|analytics/.test(ql)) {
      const q4 = DATA.dashboardRecords.filter((r) => r.quarter === 'Q4 2026');
      const avgEdtc = (q4.reduce((s, r) => s + r.edtc, 0) / q4.length).toFixed(1);
      const avgHcahps = (q4.reduce((s, r) => s + r.hcahps, 0) / q4.length).toFixed(1);
      return `Our <strong>Interactive Qlik-style Dashboards</strong> let you filter CAH performance by Region, Quarter, and Metric, export CSV tables, or embed a live Qlik Sense URL.<br><br>
        <strong>Q4 2026 Snapshot (10 CAHs):</strong><br>
        • Avg. EDTC Score: <strong>${avgEdtc}%</strong> (Goal: 95%)<br>
        • Avg. HCAHPS Top-Box: <strong>${avgHcahps}%</strong>
        <p><a href="#dashboards">Open Interactive Dashboards &rarr;</a></p>`;
    }

    // Web submission / TA / Concern / Contact
    if (/submit|form|request|assistance|\bta\b|concern|feedback|ticket|contact|helpdesk/.test(ql)) {
      return `You can request information, technical assistance, MBQIP coaching, or share concerns using our <strong>Web Submission Form</strong>. Every submission generates a tracking ticket ID.<br><br>
        <strong>Office Phone (Mock):</strong> (850) 555-0100<br>
        <p><a href="#submit">Open Web Submission Form &rarr;</a></p>`;
    }

    // General CAH portal query
    if (/\bcah\b|critical access|hospital/.test(ql)) {
      const specific = DATA.cahs.filter((c) =>
        scoreMatch(`${c.name} ${c.county} ${c.city} ${c.region}`, tokens) > 0
      );
      if (specific.length > 0 && specific.length <= 4) {
        const html = specific.map((c) =>
          `<li><a href="#cah/${c.slug}"><strong>${escapeHtml(c.name)}</strong></a> — ${escapeHtml(c.county)} (${escapeHtml(c.region)}, CCN ${escapeHtml(c.ccn)})</li>`
        ).join('');
        return `I found matching Critical Access Hospital portal${specific.length > 1 ? 's' : ''}:<ul>${html}</ul>`;
      }
      return `We host <strong>10 individual password-protected CAH portals</strong> under the <strong>CAH Portals</strong> dropdown in the navigation bar. Each hospital has its own quality scores, deadlines, trend chart, and private documents.<br><br>
        Ask me about a specific hospital name (e.g., <em>"Jay Hospital"</em> or <em>"Hendry Regional"</em>) for a direct link!`;
    }

    // Universal keyword search across ALL site collections
    const results = [];

    DATA.resources.forEach((r) => {
      const s = scoreMatch(`${r.title} ${r.category} ${r.format} ${r.summary}`, tokens);
      if (s > 0) results.push({ score: s, html: `<strong>Resource:</strong> ${escapeHtml(r.title)} (<a href="#resources">Resources Library</a>)` });
    });
    DATA.mbqipPlatforms.forEach((p) => {
      const s = scoreMatch(`${p.name} ${p.domain} ${p.measures} ${p.description}`, tokens);
      if (s > 0) results.push({ score: s, html: `<strong>MBQIP Platform:</strong> ${escapeHtml(p.name)} — Due ${escapeHtml(p.nextDeadline)} (<a href="#mbqip">MBQIP Hub</a>)` });
    });
    DATA.directory.forEach((d) => {
      const s = scoreMatch(`${d.name} ${d.title} ${d.category} ${d.organization} ${d.county} ${d.focus}`, tokens);
      if (s > 0) results.push({ score: s, html: `<strong>Contact:</strong> ${escapeHtml(d.name)}, ${escapeHtml(d.title)} — <a href="mailto:${escapeHtml(d.email)}">${escapeHtml(d.email)}</a> (<a href="#directory">Directory</a>)` });
    });
    DATA.videos.forEach((v) => {
      const s = scoreMatch(`${v.title} ${v.category} ${v.presenter} ${v.description}`, tokens);
      if (s > 0) results.push({ score: s, html: `<strong>Video:</strong> ${escapeHtml(v.title)} (${escapeHtml(v.duration)}) (<a href="#videos">Training Playlist</a>)` });
    });
    DATA.newsletters.forEach((n) => {
      const s = scoreMatch(`${n.month} ${n.title} ${n.summary}`, tokens);
      if (s > 0) results.push({ score: s, html: `<strong>Newsletter (${escapeHtml(n.month)}):</strong> ${escapeHtml(n.title)} (<a href="#newsletters">Newsletters</a>)` });
    });
    DATA.cahs.forEach((c) => {
      const s = scoreMatch(`${c.name} ${c.county} ${c.city} ${c.region} ${c.ccn}`, tokens);
      if (s > 0) results.push({ score: s, html: `<strong>CAH Portal:</strong> <a href="#cah/${c.slug}">${escapeHtml(c.name)}</a> (${escapeHtml(c.county)})` });
    });

    results.sort((a, b) => b.score - a.score);

    if (results.length) {
      const top = results.slice(0, 5).map((r) => `<li>${r.html}</li>`).join('');
      return `Here’s what I found across the website for <em>"${escapeHtml(q)}"</em>:<ul>${top}</ul>`;
    }

    return `I couldn’t find an exact match for <em>"${escapeHtml(q)}"</em>. Try asking about <strong>MBQIP deadlines</strong>, <strong>Our Team</strong>, <strong>grants &amp; resources</strong>, <strong>Qlik dashboards</strong>, <strong>YouTube videos</strong>, or a specific <strong>CAH hospital</strong> — or <a href="#submit">submit a question to our team</a>.`;
  }

  function formatReply(html) {
    return html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function initChatbot() {
    if (document.getElementById('orh-chatbot-root')) return;

    const root = document.createElement('div');
    root.id = 'orh-chatbot-root';
    root.innerHTML = `
      <button type="button" class="chat-launcher" id="chat-launcher" aria-label="Open Rural Health Assistant chat" aria-expanded="false">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <span class="chat-launcher__label">Ask Rural Health</span>
      </button>

      <section class="chat-window" id="chat-window" role="dialog" aria-label="Rural Health Assistant Chatbot" aria-hidden="true">
        <header class="chat-window__head">
          <div>
            <div class="chat-window__title">Rural Health Assistant</div>
            <div class="chat-window__sub">Ask anything about this website</div>
          </div>
          <div class="chat-window__actions">
            <button type="button" class="chat-head-btn" id="chat-clear" title="Clear conversation" aria-label="Clear conversation">&#8635;</button>
            <button type="button" class="chat-head-btn" id="chat-close" title="Close chat" aria-label="Close chat">&times;</button>
          </div>
        </header>

        <div class="chat-messages" id="chat-messages" role="log" aria-live="polite"></div>

        <div class="chat-chips" id="chat-chips">
          <button type="button" class="chat-chip" data-q="Upcoming MBQIP deadlines">MBQIP deadlines</button>
          <button type="button" class="chat-chip" data-q="Who is on our team?">Our Team</button>
          <button type="button" class="chat-chip" data-q="Show training videos">Training videos</button>
          <button type="button" class="chat-chip" data-q="Qlik dashboard summary">Qlik metrics</button>
          <button type="button" class="chat-chip" data-q="How do I request technical assistance?">Request TA</button>
        </div>

        <form class="chat-form" id="chat-form">
          <label for="chat-input" class="sr-only">Ask a question about the website</label>
          <input type="text" id="chat-input" class="chat-input" placeholder="Ask about resources, MBQIP, team..." autocomplete="off">
          <button type="submit" class="chat-send" aria-label="Send message">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </section>
    `;
    document.body.appendChild(root);

    const launcher = document.getElementById('chat-launcher');
    const win = document.getElementById('chat-window');
    const messages = document.getElementById('chat-messages');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');

    function appendMessage(role, html) {
      const div = document.createElement('div');
      div.className = `chat-msg chat-msg--${role}`;
      div.innerHTML = html;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function addWelcome() {
      messages.innerHTML = '';
      appendMessage('bot', `Hi! I’m the <strong>Rural Health Assistant</strong>. Ask me anything about our resources, MBQIP platforms, team members, newsletters, YouTube training playlist, Qlik dashboards, or CAH portals.`);
    }

    function toggleChat(forceState) {
      const open = typeof forceState === 'boolean' ? forceState : !win.classList.contains('is-open');
      win.classList.toggle('is-open', open);
      win.setAttribute('aria-hidden', open ? 'false' : 'true');
      launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        setTimeout(() => input.focus(), 120);
      }
    }

    function handleQuery(text) {
      const cleaned = text.trim();
      if (!cleaned) return;
      appendMessage('user', escapeHtml(cleaned));
      input.value = '';
      const reply = formatReply(answerQuestion(cleaned));
      setTimeout(() => appendMessage('bot', reply), 180);
    }

    launcher.addEventListener('click', () => toggleChat());
    document.getElementById('chat-close').addEventListener('click', () => toggleChat(false));
    document.getElementById('chat-clear').addEventListener('click', addWelcome);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuery(input.value);
    });

    document.querySelectorAll('#chat-chips .chat-chip').forEach((chip) => {
      chip.addEventListener('click', () => handleQuery(chip.getAttribute('data-q')));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && win.classList.contains('is-open')) {
        toggleChat(false);
      }
    });

    // Auto-close mobile-sized chat nicely after navigating via link
    messages.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link && window.innerWidth < 640) {
        toggleChat(false);
      }
    });

    addWelcome();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
})();
