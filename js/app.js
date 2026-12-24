/* ==========================================================================
   Florida Office of Rural Health — Interactive SPA Application Logic
   ========================================================================== */

(function () {
  const DATA = window.ORH_DATA;
  const CHARTS = window.ORHCharts;

  // Local state
  const state = {
    resourceSearch: '',
    resourceCategory: 'All',
    mbqipDomain: 'All',
    videoCategory: 'All',
    dirSearch: '',
    dirCategory: 'All',
    dirRegion: 'All',
    dashRegion: 'All',
    dashQuarter: 'Q4 2026',
    dashMetric: 'edtc',
    qlikEmbedUrl: '',
    showQlikEmbed: false
  };

  // Strict per-CAH session tracking (each CAH unlocked independently)
  function isCahUnlocked(slug) {
    return sessionStorage.getItem(`orh_cah_auth_${slug}`) === '1';
  }
  function unlockCah(slug) {
    sessionStorage.setItem(`orh_cah_auth_${slug}`, '1');
  }
  function lockCah(slug) {
    sessionStorage.removeItem(`orh_cah_auth_${slug}`);
  }

  // Utilities
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3000);
  }

  function copyText(text, label = 'Copied to clipboard') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => showToast(label));
    } else {
      showToast(label);
    }
  }

  function openModal(title, htmlContent) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = htmlContent;
    document.getElementById('modal-backdrop').classList.add('is-open');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.remove('is-open');
  }

  let heroSlideTimer = null;
  function stopHeroSlider() {
    if (heroSlideTimer) {
      clearInterval(heroSlideTimer);
      heroSlideTimer = null;
    }
  }

  function setHero({ breadcrumbs, title, subtitle, actionsHtml = '' }) {
    stopHeroSlider();
    document.getElementById('hero-breadcrumbs').innerHTML = breadcrumbs;
    const heroFlex = document.querySelector('.hero-flex');
    heroFlex.innerHTML = `
      <div>
        <h1 class="hero-title font-condensed" id="hero-title">${escapeHtml(title)}</h1>
        <p class="hero-subtitle" id="hero-subtitle">${escapeHtml(subtitle)}</p>
      </div>
      <div class="hero-actions" id="hero-actions">${actionsHtml}</div>
    `;
    document.title = `${title} — Florida Department of Health`;
  }

  function setHeroSlider(slides) {
    stopHeroSlider();
    document.getElementById('hero-breadcrumbs').innerHTML = `<a href="#home">Home</a> / <span>Rural Health</span>`;
    document.title = 'Rural Health — Florida Department of Health';

    const heroFlex = document.querySelector('.hero-flex');
    heroFlex.innerHTML = `
      <div class="hero-slider" id="hero-slider" aria-roledescription="carousel" aria-label="Rural Health Highlights">
        <div class="hero-slider__track" id="hero-slider-track">
          ${slides.map((s) => `
            <div class="hero-slide" role="group" aria-roledescription="slide">
              <div class="hero-slide__eyebrow">${escapeHtml(s.eyebrow)}</div>
              <h1 class="hero-slide__title font-condensed">${escapeHtml(s.title)}</h1>
              <p class="hero-subtitle">${escapeHtml(s.subtitle)}</p>
              <a href="${s.href}" class="hero-slide__link">${escapeHtml(s.cta)} &rarr;</a>
            </div>
          `).join('')}
        </div>
        <div class="hero-slider__controls">
          <div class="hero-slider__dots" id="hero-slider-dots" role="tablist" aria-label="Slide selector">
            ${slides.map((s, i) => `
              <button type="button" class="hero-dot ${i === 0 ? 'is-active' : ''}" data-slide="${i}" aria-label="Show slide ${i + 1}: ${escapeHtml(s.title)}"></button>
            `).join('')}
          </div>
          <div class="flex items-center gap-3">
            <div class="hero-slider__progress" aria-hidden="true"><div class="hero-slider__bar" id="hero-slider-bar"></div></div>
            <div class="hero-slider__arrows">
              <button type="button" class="hero-arrow" id="hero-prev" aria-label="Previous slide">&#8249;</button>
              <button type="button" class="hero-arrow" id="hero-next" aria-label="Next slide">&#8250;</button>
            </div>
          </div>
        </div>
      </div>
    `;

    let idx = 0;
    const total = slides.length;
    const track = document.getElementById('hero-slider-track');
    const dots = document.querySelectorAll('#hero-slider-dots .hero-dot');
    const bar = document.getElementById('hero-slider-bar');
    const slider = document.getElementById('hero-slider');
    const INTERVAL = 5000;

    function resetProgress() {
      if (!bar) return;
      bar.style.transition = 'none';
      bar.style.width = '0%';
      void bar.offsetWidth;
      bar.style.transition = `width ${INTERVAL}ms linear`;
      bar.style.width = '100%';
    }

    function goTo(newIdx) {
      idx = (newIdx + total) % total;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      resetProgress();
    }

    function startTimer() {
      stopHeroSlider();
      resetProgress();
      heroSlideTimer = setInterval(() => goTo(idx + 1), INTERVAL);
    }

    dots.forEach((d) => {
      d.addEventListener('click', () => {
        goTo(Number(d.getAttribute('data-slide')));
        startTimer();
      });
    });

    document.getElementById('hero-prev').addEventListener('click', () => {
      goTo(idx - 1);
      startTimer();
    });
    document.getElementById('hero-next').addEventListener('click', () => {
      goTo(idx + 1);
      startTimer();
    });

    slider.addEventListener('mouseenter', () => {
      stopHeroSlider();
      if (bar) {
        bar.style.transition = 'none';
      }
    });
    slider.addEventListener('mouseleave', startTimer);

    startTimer();
  }

  function updateActiveNav(routeKey) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-nav') === routeKey);
    });
    document.querySelectorAll('[data-side-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-side-nav') === routeKey);
    });
    document.querySelectorAll('[data-mobile-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-mobile-nav') === routeKey);
    });
  }

  /* ========================================================================
     POPULATE CAH DROPDOWNS (Header Utility, Primary Dropdown, Mobile Drawer)
     ======================================================================== */
  function populateCahMenus() {
    const ddList = document.getElementById('cah-dropdown-list');
    const mobileList = document.getElementById('mobile-cah-list');

    const linksHtml = DATA.cahs.map((c) => {
      const unlocked = isCahUnlocked(c.slug);
      return `
        <a href="#cah/${c.slug}" class="dropdown-cah-link" role="menuitem">
          <span>
            ${escapeHtml(c.name)}
            <span class="dropdown-cah-meta">${escapeHtml(c.county)} • CCN ${escapeHtml(c.ccn)}</span>
          </span>
          <span class="lock-pill ${unlocked ? 'lock-pill--unlocked' : ''}">
            ${unlocked ? 'Open' : 'Login'}
          </span>
        </a>
      `;
    }).join('');

    ddList.innerHTML = linksHtml;
    mobileList.innerHTML = linksHtml;
  }

  /* ========================================================================
     ROUTE 1: HOME OVERVIEW
     ======================================================================== */
  function renderHome(container) {
    setHeroSlider([
      {
        eyebrow: 'Overview • Florida Office of Rural Health',
        title: 'Rural Health',
        subtitle: 'The Florida Office of Rural Health coordinates statewide initiatives, MBQIP quality platforms, workforce support, analytics dashboards, and technical assistance for Florida’s rural communities and Critical Access Hospitals.',
        cta: 'Explore All Resources',
        href: '#resources'
      },
      {
        eyebrow: 'Quality Improvement • Flex Program',
        title: 'MBQIP Platforms',
        subtitle: 'Centralized access to CMS HQR, CDC NHSN, CMS CART, EDTC, HCAHPS, and Flex Monitoring reports — complete with upcoming CY 2026–2027 submission deadlines.',
        cta: 'Open MBQIP Hub',
        href: '#mbqip'
      },
      {
        eyebrow: 'Data & Analytics • Qlik Sense',
        title: 'Interactive Dashboards',
        subtitle: 'Filter EDTC transfer communication, HCAHPS patient experience, ED throughput, and financial health across Panhandle, North Central, and South Central regions.',
        cta: 'Launch Dashboards',
        href: '#dashboards'
      },
      {
        eyebrow: 'Training Series • Unlisted YouTube',
        title: 'Training Playlist',
        subtitle: 'Watch recorded webinars covering MBQIP measure updates, Qlik filtering tutorials, NHSN antibiotic stewardship, and FY 2027 Flex grant workshops.',
        cta: 'Watch 8 Videos',
        href: '#videos'
      },
      {
        eyebrow: 'Connect • Statewide Network',
        title: 'Personnel Directory',
        subtitle: 'Quickly search and contact Office of Rural Health staff, Flex quality consultants, CAH quality directors, regional health planners, and clinic leaders.',
        cta: 'Search Directory',
        href: '#directory'
      },
      {
        eyebrow: 'Monthly Updates • Dec 2026 Issue',
        title: 'Monthly Newsletters',
        subtitle: 'Read the latest Q4 MBQIP deadline reminders, statewide quality milestones, FY 2027 Flex updates, and browse the complete 2026 newsletter archive.',
        cta: 'Read Latest Issue',
        href: '#newsletters'
      },
      {
        eyebrow: 'Secure Access • 10 Facilities',
        title: 'CAH Private Portals',
        subtitle: 'Each participating Critical Access Hospital has an individual password-protected page featuring its own quality scores, deadlines, trend chart, and documents.',
        cta: 'Open CAH Portal',
        href: '#cah/calhoun-liberty'
      },
      {
        eyebrow: 'Support & Feedback',
        title: 'Request Technical Assistance',
        subtitle: 'Submit information requests, MBQIP or grant questions, or share rural health concerns directly with our team and receive an instant tracking ticket.',
        cta: 'Open Submission Form',
        href: '#submit'
      }
    ]);

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card stat-card--navy">
          <div class="stat-card__value">10</div>
          <div class="stat-card__label">Participating CAH Portals</div>
          <span class="stat-card__delta">Password Protected</span>
        </div>
        <div class="stat-card stat-card--green">
          <div class="stat-card__value">93.4%</div>
          <div class="stat-card__label">Statewide EDTC Score</div>
          <span class="stat-card__delta">+3.1% YoY</span>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">${DATA.resources.length}+</div>
          <div class="stat-card__label">Rural Health Resources</div>
          <span class="stat-card__delta">Updated Dec 2026</span>
        </div>
        <div class="stat-card stat-card--orange">
          <div class="stat-card__value">8</div>
          <div class="stat-card__label">MBQIP Reporting Platforms</div>
          <span class="stat-card__delta stat-card__delta--warn">Next due Jan 6</span>
        </div>
      </div>

      <div class="intro-split">
        <div>
          <h2 class="section-title font-condensed">About the Office of Rural Health</h2>
          <p class="mt-2">The Office of Rural Health works to improve access to high-quality health care services in Florida’s rural and underserved communities by:</p>
          <ul class="intro-list">
            <li><strong>Maintaining a statewide clearinghouse</strong> for rural health resources, research findings, policy definitions, and innovative care delivery models.</li>
            <li><strong>Coordinating MBQIP quality reporting</strong> across Florida’s Critical Access Hospitals with direct platform access, deadlines, and coaching.</li>
            <li><strong>Providing interactive Qlik analytics</strong>, monthly newsletters, and unlisted training video playlists for hospital teams and rural stakeholders.</li>
            <li><strong>Delivering technical assistance</strong> through dedicated Flex consultants, grant support, and secure per-hospital portal workspaces.</li>
          </ul>
          <div class="flex flex-wrap gap-2">
            <a href="#resources" class="btn btn--teal btn--sm">Explore Resources</a>
            <a href="#mbqip" class="btn btn--outline btn--sm">Open MBQIP Hub</a>
          </div>
        </div>

        <div class="doh-card doh-card__accent doh-card__accent--teal">
          <div class="doh-card__eyebrow">
            <span class="tag tag--teal">Featured Coverage</span>
            <span class="text-sm text-muted">Rural Areas of Opportunity</span>
          </div>
          <div style="background:linear-gradient(135deg,#112336 0%,#00717B 100%);border-radius:0.5rem;padding:1.25rem;color:#fff;">
            <svg viewBox="0 0 360 130" width="100%" aria-hidden="true">
              <rect x="8" y="16" width="118" height="44" rx="8" fill="#FFCF01" fill-opacity="0.92"/>
              <text x="67" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#112336">PANHANDLE RAO</text>
              <text x="67" y="51" text-anchor="middle" font-size="9.5" fill="#112336">5 CAH Facilities</text>

              <rect x="136" y="16" width="104" height="44" rx="8" fill="#00AEEF" fill-opacity="0.92"/>
              <text x="188" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#112336">NORTH CENTRAL</text>
              <text x="188" y="51" text-anchor="middle" font-size="9.5" fill="#112336">3 CAH Facilities</text>

              <rect x="250" y="16" width="102" height="44" rx="8" fill="#f78e1e" fill-opacity="0.95"/>
              <text x="301" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#112336">SOUTH CENTRAL</text>
              <text x="301" y="51" text-anchor="middle" font-size="9.5" fill="#112336">2 CAH Facilities</text>

              <rect x="8" y="74" width="344" height="42" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.28)"/>
              <text x="180" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Interactive Qlik Analytics Coverage Across All 3 Regions</text>
              <text x="180" y="108" text-anchor="middle" font-size="10" fill="#BBD5DC">Filter quality, EDTC, HCAHPS &amp; financial metrics in real time</text>
            </svg>
          </div>
          <p class="doh-card__text">View regional performance across Northwest, North Central, and South Central Rural Areas of Opportunity or launch your hospital’s private portal.</p>
          <div class="doh-card__footer">
            <a href="#dashboards" class="fw-700">Launch Dashboards &rarr;</a>
            <span class="tag tag--green">Live Filters</span>
          </div>
        </div>
      </div>

      <hr class="doh-divider">

      <div class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title font-condensed">Portal Directory &amp; Tools</h2>
            <p class="section-lead">Direct access to every Office of Rural Health program resource, platform, and service.</p>
          </div>
        </div>
        <div class="card-grid">
          ${quickTile('#resources', 'Rural Health Resources', 'Grants, policy guides, RAO maps, emergency preparedness, and toolkits.', 'Browse 12 Resources')}
          ${quickTile('#mbqip', 'MBQIP Platforms Hub', 'Centralized launchpad for HQR, NHSN, CART, EDTC, HCAHPS, and FMT reports.', 'View 8 Platforms')}
          ${quickTile('#videos', 'Unlisted YouTube Playlist', 'Curated training webinars on MBQIP, Qlik dashboards, grants, and NHSN.', 'Watch 8 Videos')}
          ${quickTile('#submit', 'Web Submission Form', 'Request information, technical assistance, or share rural health concerns.', 'Submit Request')}
          ${quickTile('#directory', 'Personnel Directory', 'Searchable categorized directory of ORH staff, consultants, and CAH contacts.', 'Search 15 Contacts')}
          ${quickTile('#newsletters', 'Monthly Newsletters', 'Read the December 2026 issue and browse archived monthly ORH updates.', 'Read Updates')}
          ${quickTile('#dashboards', 'Interactive Dashboards', 'Qlik-style rural health analytics with cross-filtering and CSV export.', 'Open Analytics')}
          ${quickTile('#cah/calhoun-liberty', '10 CAH Login Portals', 'Password-protected hospital workspaces isolating each CAH’s own data.', 'Select Hospital')}
        </div>
      </div>

      <div class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title font-condensed">Our Team</h2>
            <p class="section-lead">Meet the Office of Rural Health leadership and program coordinators supporting Florida’s rural communities.</p>
          </div>
          <a href="#directory" class="btn btn--outline btn--sm">Full Personnel Directory &rarr;</a>
        </div>
        <div class="team-grid">
          ${DATA.teamMembers.map((m) => `
            <article class="team-card team-card--${m.accent}">
              <div class="team-photo">
                ${m.photoUrl
                  ? `<img src="${escapeHtml(m.photoUrl)}" alt="${escapeHtml(m.name)} — ${escapeHtml(m.role)}">`
                  : `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.45;" aria-hidden="true">
                       <circle cx="12" cy="8" r="4"></circle>
                       <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"></path>
                     </svg>
                     <span class="team-photo__badge">Photo Placeholder</span>`}
              </div>
              <div class="team-card__body">
                <h3 class="team-card__name">${escapeHtml(m.name)}</h3>
                <div class="team-card__role">${escapeHtml(m.role)}</div>
                <p class="team-card__bio">${escapeHtml(m.bio)}</p>
                <a href="mailto:${escapeHtml(m.email)}" class="team-card__email">${escapeHtml(m.email)}</a>
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <h2 class="section-title font-condensed mb-4">Rural Definitions &amp; Programs</h2>
        <div class="doh-accordion">
          <details open>
            <summary>
              <span>What is a Critical Access Hospital (CAH)?</span>
              <span class="acc-arrow" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="doh-accordion__body">
              A Critical Access Hospital (CAH) is a federal Medicare designation for small, rural hospitals with 25 or fewer acute care inpatient beds, 24/7 emergency care services, and cost-based Medicare reimbursement. Each of Florida’s 10 participating CAHs in this portal has a unique password-protected page under the <strong>CAH Portals</strong> dropdown above.
            </div>
          </details>
          <details>
            <summary>
              <span>How does the Medicare Beneficiary Quality Improvement Project (MBQIP) work?</span>
              <span class="acc-arrow" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="doh-accordion__body">
              MBQIP is a quality improvement activity under the federal Medicare Rural Hospital Flexibility (Flex) Program. It supports CAHs in reporting core measures across Patient Safety, Emergency Department Transfer Communication (EDTC), Outpatient care, and Patient Experience (HCAHPS).
            </div>
          </details>
          <details>
            <summary>
              <span>How do Rural Areas of Opportunity (RAO) qualify for support?</span>
              <span class="acc-arrow" aria-hidden="true">&#9662;</span>
            </summary>
            <div class="doh-accordion__body">
              Rural Areas of Opportunity are designated communities facing economic and healthcare access challenges pursuant to Florida Statute 288.0656. Facilities within these counties receive prioritized Flex, SHIP, and workforce technical assistance.
            </div>
          </details>
        </div>
      </div>
    `;
  }

  function quickTile(href, title, desc, cta) {
    return `
      <a href="${href}" class="quick-tile">
        <div class="quick-tile__icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
          </svg>
        </div>
        <h3 class="doh-card__title">${escapeHtml(title)}</h3>
        <p class="doh-card__text">${escapeHtml(desc)}</p>
        <span class="text-sm fw-700" style="color:var(--doh-teal-ada);">${escapeHtml(cta)} &rarr;</span>
      </a>
    `;
  }

  /* ========================================================================
     ROUTE 2: RURAL HEALTH RESOURCES
     ======================================================================== */
  function renderResources(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>Resources Library</span>`,
      title: 'Rural Health Resources',
      subtitle: 'Searchable clearinghouse of Florida rural health toolkits, grant guides, statutory maps, emergency preparedness templates, and workforce manuals.'
    });

    const categories = ['All', ...new Set(DATA.resources.map((r) => r.category))];

    container.innerHTML = `
      <div class="toolbar">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" id="res-search" class="search-input" placeholder="Search resources by title, topic, or format..." value="${escapeHtml(state.resourceSearch)}">
        </div>
        <select id="res-cat" class="filter-select" aria-label="Filter resources by category">
          ${categories.map((c) => `<option value="${escapeHtml(c)}" ${state.resourceCategory === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
        </select>
      </div>
      <div class="results-count" id="res-count"></div>
      <div class="card-grid" id="res-grid"></div>
    `;

    function draw() {
      const q = state.resourceSearch.toLowerCase().trim();
      const filtered = DATA.resources.filter((r) => {
        const matchCat = state.resourceCategory === 'All' || r.category === state.resourceCategory;
        const matchQ = !q || `${r.title} ${r.summary} ${r.category} ${r.format}`.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      document.getElementById('res-count').textContent = `Showing ${filtered.length} of ${DATA.resources.length} rural health resources`;
      document.getElementById('res-grid').innerHTML = filtered.length
        ? filtered.map((r) => `
          <article class="doh-card doh-card__accent doh-card__accent--${r.accent}">
            <div class="doh-card__eyebrow">
              <span class="tag tag--${r.accent === 'orange' ? 'orange' : r.accent === 'green' ? 'green' : r.accent === 'coral' ? 'coral' : r.accent === 'purple' ? 'purple' : 'teal'}">${escapeHtml(r.category)}</span>
              <span class="text-sm text-muted">${escapeHtml(r.updated)}</span>
            </div>
            <h3 class="doh-card__title">${escapeHtml(r.title)}</h3>
            <p class="doh-card__text">${escapeHtml(r.summary)}</p>
            <div class="doh-card__footer">
              <span class="text-sm text-muted">${escapeHtml(r.format)}</span>
              ${r.url.startsWith('#')
                ? `<a href="${r.url}" class="btn btn--navy btn--sm">Open Resource</a>`
                : `<a href="${r.url}" target="_blank" rel="noopener" class="btn btn--teal btn--sm">External Link &nearr;</a>`}
            </div>
          </article>
        `).join('')
        : `<div class="tan-callout" style="grid-column:1/-1;"><strong>No matching resources found.</strong> Try clearing your search filter.</div>`;
    }

    document.getElementById('res-search').addEventListener('input', (e) => {
      state.resourceSearch = e.target.value;
      draw();
    });
    document.getElementById('res-cat').addEventListener('change', (e) => {
      state.resourceCategory = e.target.value;
      draw();
    });
    draw();
  }

  /* ========================================================================
     ROUTE 3: MBQIP PLATFORMS HUB
     ======================================================================== */
  function renderMbqip(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>MBQIP Platforms</span>`,
      title: 'MBQIP Platforms Hub',
      subtitle: 'Centralized access point for all Medicare Beneficiary Quality Improvement Project reporting platforms, measure domains, and submission deadlines for Florida CAHs.',
      actionsHtml: `<a href="#cah/calhoun-liberty" class="btn btn--primary">Open My CAH Scorecard</a>`
    });

    const domains = ['All', ...new Set(DATA.mbqipPlatforms.map((p) => p.domain))];

    container.innerHTML = `
      <div class="tan-callout mb-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong style="color:var(--doh-navy);">Need help with HARP, HQR, or NHSN access?</strong>
            <div class="text-sm">Contact our Flex Quality Consultants or submit a technical assistance ticket for same-day troubleshooting.</div>
          </div>
          <a href="#submit" class="btn btn--teal btn--sm">Request MBQIP Support</a>
        </div>
      </div>

      <div class="pill-tabs" id="mbqip-tabs">
        ${domains.map((d) => `<button type="button" class="pill-tab ${state.mbqipDomain === d ? 'is-active' : ''}" data-domain="${escapeHtml(d)}">${escapeHtml(d)}</button>`).join('')}
      </div>

      <div class="card-grid card-grid--2 mb-4" id="mbqip-grid"></div>

      <hr class="doh-divider">

      <div class="section-header">
        <div>
          <h2 class="section-title font-condensed">Upcoming MBQIP Reporting Deadlines</h2>
          <p class="section-lead">Key federal and state Flex Program submission dates for CY 2026–2027.</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="doh-table">
          <thead>
            <tr>
              <th>Due Date</th>
              <th>Reporting Period</th>
              <th>Platform</th>
              <th>Quality Measure</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.mbqipDeadlines.map((d) => `
              <tr>
                <td><strong>${escapeHtml(d.date)}</strong></td>
                <td>${escapeHtml(d.period)}</td>
                <td>${escapeHtml(d.platform)}</td>
                <td>${escapeHtml(d.measure)}</td>
                <td><span class="tag ${d.priority === 'High' ? 'tag--orange' : 'tag--teal'}">${escapeHtml(d.priority)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    function draw() {
      const list = DATA.mbqipPlatforms.filter((p) => state.mbqipDomain === 'All' || p.domain === state.mbqipDomain);
      document.getElementById('mbqip-grid').innerHTML = list.map((p) => `
        <article class="doh-card doh-card__accent doh-card__accent--${p.accent}">
          <div class="doh-card__eyebrow">
            <span class="tag tag--green">${escapeHtml(p.status)}</span>
            <span class="text-sm fw-700" style="color:var(--doh-navy);">Due: ${escapeHtml(p.nextDeadline)}</span>
          </div>
          <h3 class="doh-card__title">${escapeHtml(p.name)}</h3>
          <p class="doh-card__text">${escapeHtml(p.description)}</p>
          <div class="text-sm" style="background:var(--doh-gray-lighter);padding:0.55rem 0.75rem;border-radius:0.375rem;">
            <strong>Measures:</strong> ${escapeHtml(p.measures)}
          </div>
          <div class="doh-card__footer">
            <span class="text-sm text-muted">${escapeHtml(p.domain)}</span>
            ${p.url.startsWith('#')
              ? `<a href="${p.url}" class="btn btn--navy btn--sm">Launch Portal &rarr;</a>`
              : `<a href="${p.url}" target="_blank" rel="noopener" class="btn btn--teal btn--sm">Launch Platform &nearr;</a>`}
          </div>
        </article>
      `).join('');
    }

    document.querySelectorAll('#mbqip-tabs .pill-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mbqipDomain = btn.getAttribute('data-domain');
        document.querySelectorAll('#mbqip-tabs .pill-tab').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        draw();
      });
    });
    draw();
  }

  /* ========================================================================
     ROUTE 4: UNLISTED YOUTUBE PLAYLIST
     ======================================================================== */
  function renderVideos(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>Training Playlist</span>`,
      title: 'Training Videos & Webinars',
      subtitle: 'Direct links to our unlisted YouTube training playlist covering MBQIP quality reporting, Qlik dashboards, Flex grants, and emergency preparedness.'
    });

    const cats = ['All', ...new Set(DATA.videos.map((v) => v.category))];
    const meta = DATA.playlistMeta;

    container.innerHTML = `
      <div class="playlist-banner">
        <div>
          <span class="tag tag--yellow mb-2">Unlisted YouTube Playlist</span>
          <h2 style="color:#fff;margin:0.35rem 0;font-size:1.45rem;">${escapeHtml(meta.title)}</h2>
          <p class="mb-0" style="color:#dbe4ed;font-size:0.92rem;">
            ${meta.videoCount} recorded sessions &bull; ${escapeHtml(meta.totalDuration)} total runtime &bull; Updated ${escapeHtml(meta.updated)}
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <a href="${escapeHtml(meta.playlistUrl)}" target="_blank" rel="noopener" class="btn btn--primary">Open Full Playlist &nearr;</a>
          <button type="button" id="copy-playlist-btn" class="btn btn--outline-light">Copy Unlisted Link</button>
        </div>
      </div>

      <div class="pill-tabs" id="video-tabs">
        ${cats.map((c) => `<button type="button" class="pill-tab ${state.videoCategory === c ? 'is-active' : ''}" data-vcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>

      <div class="card-grid" id="video-grid"></div>
    `;

    document.getElementById('copy-playlist-btn').addEventListener('click', () => {
      copyText(meta.playlistUrl, 'Unlisted YouTube playlist link copied!');
    });

    function draw() {
      const list = DATA.videos.filter((v) => state.videoCategory === 'All' || v.category === state.videoCategory);
      document.getElementById('video-grid').innerHTML = list.map((v) => `
        <article class="doh-card">
          <div class="video-thumb ${v.thumbClass}" data-video-id="${v.id}" role="button" tabindex="0" aria-label="Preview ${escapeHtml(v.title)}">
            <span class="video-unlisted-badge">Unlisted</span>
            <div class="video-play-btn" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <span class="video-duration">${escapeHtml(v.duration)}</span>
          </div>
          <div class="doh-card__eyebrow">
            <span class="tag tag--teal">${escapeHtml(v.category)}</span>
            <span class="text-sm text-muted">${escapeHtml(v.date)}</span>
          </div>
          <h3 class="doh-card__title">${escapeHtml(v.title)}</h3>
          <p class="doh-card__text">${escapeHtml(v.description)}</p>
          <div class="doh-card__footer">
            <span class="text-sm text-muted">${escapeHtml(v.presenter)}</span>
            <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener" class="fw-700">Watch &nearr;</a>
          </div>
        </article>
      `).join('');

      document.querySelectorAll('.video-thumb').forEach((el) => {
        const openPreview = () => {
          const vid = DATA.videos.find((x) => x.id === el.getAttribute('data-video-id'));
          if (!vid) return;
          openModal(vid.title, `
            <div class="alert alert--info">
              <strong>Unlisted YouTube Video Preview (Mock Link):</strong> Replace the sample URL in <code>js/data.js</code> with your real unlisted YouTube playlist ID to stream embedded video directly here.
            </div>
            <p><strong>Presenter:</strong> ${escapeHtml(vid.presenter)} &nbsp;|&nbsp; <strong>Duration:</strong> ${escapeHtml(vid.duration)} &nbsp;|&nbsp; <strong>Published:</strong> ${escapeHtml(vid.date)}</p>
            <p>${escapeHtml(vid.description)}</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <a href="${escapeHtml(vid.url)}" target="_blank" rel="noopener" class="btn btn--primary">Open on YouTube &nearr;</a>
              <button type="button" class="btn btn--outline" onclick="navigator.clipboard && navigator.clipboard.writeText('${escapeHtml(vid.url)}')">Copy Video Link</button>
            </div>
          `);
        };
        el.addEventListener('click', openPreview);
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPreview(); } });
      });
    }

    document.querySelectorAll('#video-tabs .pill-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.videoCategory = btn.getAttribute('data-vcat');
        document.querySelectorAll('#video-tabs .pill-tab').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        draw();
      });
    });
    draw();
  }

  /* ========================================================================
     ROUTE 5: SEARCHABLE CATEGORIZED PERSONNEL DIRECTORY
     ======================================================================== */
  function renderDirectory(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>Personnel Directory</span>`,
      title: 'Personnel Directory',
      subtitle: 'Searchable, categorized directory of Florida Office of Rural Health staff, Flex consultants, CAH quality directors, regional planners, and RHC contacts.'
    });

    const cats = ['All', ...new Set(DATA.directory.map((p) => p.category))];
    const regions = ['All', ...new Set(DATA.directory.map((p) => p.region))];

    container.innerHTML = `
      <div class="toolbar">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" id="dir-search" class="search-input" placeholder="Search by name, title, hospital, county, or specialty..." value="${escapeHtml(state.dirSearch)}">
        </div>
        <select id="dir-cat" class="filter-select" aria-label="Filter by category">
          ${cats.map((c) => `<option value="${escapeHtml(c)}" ${state.dirCategory === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
        </select>
        <select id="dir-region" class="filter-select" aria-label="Filter by region">
          ${regions.map((r) => `<option value="${escapeHtml(r)}" ${state.dirRegion === r ? 'selected' : ''}>${escapeHtml(r === 'All' ? 'All Regions' : r)}</option>`).join('')}
        </select>
      </div>
      <div class="results-count" id="dir-count"></div>
      <div class="card-grid card-grid--2" id="dir-grid"></div>
    `;

    function draw() {
      const q = state.dirSearch.toLowerCase().trim();
      const filtered = DATA.directory.filter((p) => {
        const mCat = state.dirCategory === 'All' || p.category === state.dirCategory;
        const mReg = state.dirRegion === 'All' || p.region === state.dirRegion;
        const mQ = !q || `${p.name} ${p.title} ${p.organization} ${p.county} ${p.focus} ${p.email}`.toLowerCase().includes(q);
        return mCat && mReg && mQ;
      });
      document.getElementById('dir-count').textContent = `Showing ${filtered.length} of ${DATA.directory.length} rural health contacts`;
      document.getElementById('dir-grid').innerHTML = filtered.length
        ? filtered.map((p) => `
          <article class="person-card">
            <div class="avatar ${p.avatarClass}">${escapeHtml(p.initials)}</div>
            <div style="flex:1;min-width:0;">
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="tag tag--teal">${escapeHtml(p.category)}</span>
                <span class="tag">${escapeHtml(p.region)}</span>
              </div>
              <h3 class="doh-card__title">${escapeHtml(p.name)}</h3>
              <div class="text-sm fw-700" style="color:var(--doh-gray);">${escapeHtml(p.title)}</div>
              <div class="text-sm text-muted">${escapeHtml(p.organization)} &bull; ${escapeHtml(p.county)}</div>
              <div class="person-meta">
                <span><strong>Focus:</strong> ${escapeHtml(p.focus)}</span>
                <span><strong>Phone:</strong> ${escapeHtml(p.phone)}</span>
                <span class="flex flex-wrap items-center gap-2">
                  <strong>Email:</strong> <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
                  <button type="button" class="btn btn--outline btn--sm" data-copy-email="${escapeHtml(p.email)}" style="padding:0.15rem 0.55rem;font-size:0.74rem;">Copy</button>
                </span>
              </div>
            </div>
          </article>
        `).join('')
        : `<div class="tan-callout" style="grid-column:1/-1;"><strong>No contacts match your search.</strong> Try selecting All Categories or All Regions.</div>`;

      document.querySelectorAll('[data-copy-email]').forEach((btn) => {
        btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy-email'), 'Email address copied!'));
      });
    }

    document.getElementById('dir-search').addEventListener('input', (e) => { state.dirSearch = e.target.value; draw(); });
    document.getElementById('dir-cat').addEventListener('change', (e) => { state.dirCategory = e.target.value; draw(); });
    document.getElementById('dir-region').addEventListener('change', (e) => { state.dirRegion = e.target.value; draw(); });
    draw();
  }

  /* ========================================================================
     ROUTE 6: MONTHLY NEWSLETTERS
     ======================================================================== */
  function renderNewsletters(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>Monthly Newsletters</span>`,
      title: 'Monthly Newsletters',
      subtitle: 'Office of Rural Health monthly updates, MBQIP deadline reminders, grant announcements, and rural hospital spotlights.'
    });

    const featured = DATA.newsletters.find((n) => n.featured) || DATA.newsletters[0];
    const archive = DATA.newsletters.filter((n) => n.id !== featured.id);

    container.innerHTML = `
      <div class="newsletter-feature">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="tag tag--orange">Latest Issue</span>
          <span class="tag tag--navy">${escapeHtml(featured.month)}</span>
          <span class="text-sm text-muted">${escapeHtml(featured.issue)}</span>
        </div>
        <h2 style="font-size:1.75rem;color:var(--doh-navy);margin-bottom:0.65rem;">${escapeHtml(featured.title)}</h2>
        <p>${escapeHtml(featured.summary)}</p>
        <ul class="intro-list">
          ${featured.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="btn btn--teal" data-open-nl="${featured.id}">Read Full Issue</button>
          <a href="#submit" class="btn btn--outline">Submit a Story Idea</a>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2 class="section-title font-condensed">Newsletter Archive (2026)</h2>
          <p class="section-lead">Catch up on past monthly updates from the Florida Office of Rural Health.</p>
        </div>
      </div>

      <div class="card-grid card-grid--2 mb-4">
        ${archive.map((n) => `
          <article class="doh-card doh-card__accent doh-card__accent--teal">
            <div class="doh-card__eyebrow">
              <span class="tag tag--teal">${escapeHtml(n.month)}</span>
              <span class="text-sm text-muted">${escapeHtml(n.issue)}</span>
            </div>
            <h3 class="doh-card__title">${escapeHtml(n.title)}</h3>
            <p class="doh-card__text">${escapeHtml(n.summary)}</p>
            <div class="doh-card__footer">
              <span class="text-sm text-muted">${n.highlights.length} Key Updates</span>
              <button type="button" class="btn btn--navy btn--sm" data-open-nl="${n.id}">Read Issue</button>
            </div>
          </article>
        `).join('')}
      </div>

      <div class="tan-callout">
        <h3 style="margin-top:0;color:var(--doh-navy);">Subscribe to Monthly Rural Health Updates</h3>
        <p class="text-sm">Receive our monthly digest straight to your inbox (demonstration form).</p>
        <form id="nl-subscribe-form" class="flex flex-wrap gap-2" style="max-width:520px;">
          <input type="email" required id="nl-email" class="form-control" style="flex:1 1 240px;" placeholder="you@hospital.org">
          <button type="submit" class="btn btn--primary">Subscribe</button>
        </form>
      </div>
    `;

    document.querySelectorAll('[data-open-nl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nl = DATA.newsletters.find((x) => x.id === btn.getAttribute('data-open-nl'));
        if (!nl) return;
        openModal(`${nl.month} — ${nl.title}`, `
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="tag tag--navy">${escapeHtml(nl.issue)}</span>
            <span class="tag tag--teal">${escapeHtml(nl.month)}</span>
          </div>
          ${nl.fullBody}
        `);
      });
    });

    document.getElementById('nl-subscribe-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('nl-email').value.trim();
      showToast(`Subscribed ${email} to monthly updates (demo)!`);
      e.target.reset();
    });
  }

  /* ========================================================================
     ROUTE 7: INTERACTIVE QLIK-STYLE RURAL HEALTH DASHBOARDS
     ======================================================================== */
  function renderDashboards(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>Interactive Dashboards</span>`,
      title: 'Rural Health Dashboards',
      subtitle: 'Interactive Qlik-style performance analytics across all 10 participating Critical Access Hospitals. Cross-filter by region, quarter, and metric or embed a live Qlik Sense URL.'
    });

    container.innerHTML = `
      <div class="qlik-shell">
        <div class="qlik-topbar">
          <div class="qlik-brand">
            <span class="qlik-dot" aria-hidden="true"></span>
            <span>Florida Rural Health Qlik Analytics Workspace</span>
            <span class="tag tag--yellow" style="margin-left:0.25rem;">Interactive Demo</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="toggle-qlik-embed" class="btn btn--outline-light btn--sm">
              ${state.showQlikEmbed ? 'Back to Interactive Demo' : 'Embed Live Qlik URL'}
            </button>
            <button type="button" id="export-csv-btn" class="btn btn--primary btn--sm">Export Filtered CSV</button>
          </div>
        </div>

        <div id="qlik-embed-panel" style="display:${state.showQlikEmbed ? 'block' : 'none'};padding:1.25rem;background:#fff;border-bottom:1px solid #dcdfe2;">
          <div class="alert alert--info">
            Paste your live <strong>Qlik Sense Cloud / Enterprise</strong> mashup or iframe embed URL below to preview it inside this Florida Health portal container.
          </div>
          <form id="qlik-url-form" class="flex flex-wrap gap-2">
            <input type="url" id="qlik-url-input" class="form-control" style="flex:1 1 320px;" placeholder="https://your-tenant.us.qlikcloud.com/single/?appid=...&sheet=..." value="${escapeHtml(state.qlikEmbedUrl)}">
            <button type="submit" class="btn btn--teal">Load Qlik Sheet</button>
          </form>
          ${state.qlikEmbedUrl ? `<div style="margin-top:1rem;border:1px solid #ccc;border-radius:0.5rem;overflow:hidden;"><iframe src="${escapeHtml(state.qlikEmbedUrl)}" title="Embedded Qlik Dashboard" style="width:100%;height:460px;border:0;"></iframe></div>` : ''}
        </div>

        <div id="qlik-demo-panel" style="display:${state.showQlikEmbed ? 'none' : 'block'};">
          <div class="qlik-filters">
            <div>
              <label for="dash-region" class="text-sm fw-700" style="margin-right:0.35rem;">Region:</label>
              <select id="dash-region" class="filter-select" style="min-width:155px;">
                <option value="All" ${state.dashRegion === 'All' ? 'selected' : ''}>All Regions</option>
                <option value="Panhandle" ${state.dashRegion === 'Panhandle' ? 'selected' : ''}>Panhandle</option>
                <option value="North Central" ${state.dashRegion === 'North Central' ? 'selected' : ''}>North Central</option>
                <option value="South Central" ${state.dashRegion === 'South Central' ? 'selected' : ''}>South Central</option>
              </select>
            </div>
            <div>
              <label for="dash-quarter" class="text-sm fw-700" style="margin-right:0.35rem;">Quarter:</label>
              <select id="dash-quarter" class="filter-select" style="min-width:130px;">
                <option value="Q4 2026" ${state.dashQuarter === 'Q4 2026' ? 'selected' : ''}>Q4 2026</option>
                <option value="Q3 2026" ${state.dashQuarter === 'Q3 2026' ? 'selected' : ''}>Q3 2026</option>
              </select>
            </div>
            <div>
              <label for="dash-metric" class="text-sm fw-700" style="margin-right:0.35rem;">Primary Metric:</label>
              <select id="dash-metric" class="filter-select" style="min-width:210px;">
                <option value="edtc" ${state.dashMetric === 'edtc' ? 'selected' : ''}>EDTC Transfer Comm. (%)</option>
                <option value="hcahps" ${state.dashMetric === 'hcahps' ? 'selected' : ''}>HCAHPS Patient Experience (%)</option>
                <option value="op18" ${state.dashMetric === 'op18' ? 'selected' : ''}>OP-18b ED Median Time (min)</option>
                <option value="daysCash" ${state.dashMetric === 'daysCash' ? 'selected' : ''}>Days Cash on Hand</option>
              </select>
            </div>
          </div>

          <div class="qlik-body">
            <div class="stats-grid" id="dash-kpis"></div>

            <div class="chart-grid">
              <div class="chart-card">
                <div class="chart-card__head">
                  <h3 class="chart-card__title" id="bar-chart-title">Hospital Comparison</h3>
                  <span class="tag tag--teal" id="bar-chart-tag"></span>
                </div>
                <div id="dash-bar-chart"></div>
              </div>
              <div class="chart-card">
                <div class="chart-card__head">
                  <h3 class="chart-card__title">Performance Tier Distribution</h3>
                  <span class="tag">Selected Set</span>
                </div>
                <div id="dash-donut-chart"></div>
              </div>
            </div>

            <div class="table-wrap">
              <table class="doh-table">
                <thead>
                  <tr>
                    <th>Critical Access Hospital</th>
                    <th>Region</th>
                    <th>EDTC %</th>
                    <th>HCAHPS %</th>
                    <th>OP-18b (min)</th>
                    <th>Op. Margin</th>
                    <th>Days Cash</th>
                    <th>HPSA</th>
                  </tr>
                </thead>
                <tbody id="dash-table-body"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    function getFiltered() {
      return DATA.dashboardRecords.filter((r) =>
        r.quarter === state.dashQuarter &&
        (state.dashRegion === 'All' || r.region === state.dashRegion)
      );
    }

    function draw() {
      const rows = getFiltered();
      const n = rows.length || 1;
      const avgEdtc = (rows.reduce((s, r) => s + r.edtc, 0) / n).toFixed(1);
      const avgHcahps = (rows.reduce((s, r) => s + r.hcahps, 0) / n).toFixed(1);
      const avgOp18 = Math.round(rows.reduce((s, r) => s + r.op18, 0) / n);
      const avgCash = Math.round(rows.reduce((s, r) => s + r.daysCash, 0) / n);

      document.getElementById('dash-kpis').innerHTML = `
        <div class="stat-card stat-card--green">
          <div class="stat-card__value">${avgEdtc}%</div>
          <div class="stat-card__label">Avg. EDTC Score</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">${avgHcahps}%</div>
          <div class="stat-card__label">Avg. HCAHPS Top-Box</div>
        </div>
        <div class="stat-card stat-card--orange">
          <div class="stat-card__value">${avgOp18}m</div>
          <div class="stat-card__label">Avg. ED Median Time</div>
        </div>
        <div class="stat-card stat-card--navy">
          <div class="stat-card__value">${avgCash}d</div>
          <div class="stat-card__label">Avg. Days Cash on Hand</div>
        </div>
      `;

      const metricMap = {
        edtc: { title: 'EDTC Transfer Communication (%)', max: 100, unit: '%', bench: 95, benchLabel: 'Goal', sortDir: -1, color: '#00717B' },
        hcahps: { title: 'HCAHPS Patient Experience (%)', max: 100, unit: '%', bench: 78, benchLabel: 'Avg', sortDir: -1, color: '#8DB33F' },
        op18: { title: 'OP-18b ED Median Time (Lower is Better)', max: 160, unit: 'm', bench: 120, benchLabel: 'Target', sortDir: 1, color: '#f78e1e' },
        daysCash: { title: 'Days Cash on Hand (Liquidity)', max: 130, unit: 'd', bench: 60, benchLabel: 'Healthy', sortDir: -1, color: '#112336' }
      };
      const m = metricMap[state.dashMetric];
      document.getElementById('bar-chart-title').textContent = m.title;
      document.getElementById('bar-chart-tag').textContent = `${state.dashQuarter} • ${state.dashRegion}`;

      const barItems = [...rows]
        .sort((a, b) => (a[state.dashMetric] - b[state.dashMetric]) * m.sortDir)
        .map((r) => ({
          label: r.cah,
          value: r[state.dashMetric],
          color: m.color,
          highlight: state.dashMetric === 'edtc' && r.edtc >= 95
        }));

      CHARTS.horizontalBar(document.getElementById('dash-bar-chart'), barItems, {
        maxVal: m.max,
        unit: m.unit,
        benchmark: m.bench,
        benchmarkLabel: m.benchLabel
      });

      const excellent = rows.filter((r) => r.edtc >= 95).length;
      const onTrack = rows.filter((r) => r.edtc >= 92 && r.edtc < 95).length;
      const focus = rows.filter((r) => r.edtc < 92).length;
      CHARTS.donut(
        document.getElementById('dash-donut-chart'),
        [
          { label: 'Excellence (95%+)', value: excellent, color: '#8DB33F' },
          { label: 'On Track (92–94%)', value: onTrack, color: '#00A0AF' },
          { label: 'Focus (<92%)', value: focus, color: '#f78e1e' }
        ],
        rows.length,
        'CAHs Shown'
      );

      document.getElementById('dash-table-body').innerHTML = rows.map((r) => `
        <tr>
          <td><strong>${escapeHtml(r.cah)}</strong></td>
          <td>${escapeHtml(r.region)}</td>
          <td><strong>${r.edtc}%</strong></td>
          <td>${r.hcahps}%</td>
          <td>${r.op18} min</td>
          <td style="color:${r.margin >= 0 ? '#2f4809' : '#8b1e1e'};font-weight:700;">${r.margin}%</td>
          <td>${r.daysCash} days</td>
          <td>${r.hpsaScore}</td>
        </tr>
      `).join('');
    }

    document.getElementById('dash-region').addEventListener('change', (e) => { state.dashRegion = e.target.value; draw(); });
    document.getElementById('dash-quarter').addEventListener('change', (e) => { state.dashQuarter = e.target.value; draw(); });
    document.getElementById('dash-metric').addEventListener('change', (e) => { state.dashMetric = e.target.value; draw(); });

    document.getElementById('toggle-qlik-embed').addEventListener('click', () => {
      state.showQlikEmbed = !state.showQlikEmbed;
      renderDashboards(container);
    });

    document.getElementById('qlik-url-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.qlikEmbedUrl = document.getElementById('qlik-url-input').value.trim();
      renderDashboards(container);
      showToast('Live Qlik embed URL loaded.');
    });

    document.getElementById('export-csv-btn').addEventListener('click', () => {
      const rows = getFiltered();
      const header = 'Hospital,Region,Quarter,EDTC_Pct,HCAHPS_Pct,OP18_Min,Operating_Margin_Pct,Days_Cash,HPSA\n';
      const body = rows.map((r) => `"${r.cah}",${r.region},${r.quarter},${r.edtc},${r.hcahps},${r.op18},${r.margin},${r.daysCash},${r.hpsaScore}`).join('\n');
      const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `florida_rural_health_${state.dashQuarter.replace(/\s+/g, '_')}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Filtered dashboard CSV exported!');
    });

    draw();
  }

  /* ========================================================================
     ROUTE 8: WEB SUBMISSION FORM
     ======================================================================== */
  function renderSubmit(container) {
    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">Rural Health</a> / <span>Request Assistance</span>`,
      title: 'Request Information & TA',
      subtitle: 'Use this web submission form to request rural health information, technical assistance, MBQIP coaching, or share concerns with the Office of Rural Health.'
    });

    const history = JSON.parse(localStorage.getItem('orh_submissions') || '[]');

    container.innerHTML = `
      <div class="form-card mb-4">
        <h2 class="section-title font-condensed mb-2">Submit a Request or Concern</h2>
        <p class="text-sm text-muted mb-4">All fields marked with <span class="form-required">*</span> are required. Submissions receive an immediate mock tracking ticket ID.</p>
        <div id="form-feedback"></div>
        <form id="ta-form">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="ta-name">Full Name <span class="form-required">*</span></label>
              <input type="text" id="ta-name" class="form-control" required placeholder="e.g., Jordan Taylor">
            </div>
            <div class="form-group">
              <label class="form-label" for="ta-email">Email Address <span class="form-required">*</span></label>
              <input type="email" id="ta-email" class="form-control" required placeholder="name@organization.org">
            </div>
            <div class="form-group">
              <label class="form-label" for="ta-org">Organization / Hospital <span class="form-required">*</span></label>
              <input type="text" id="ta-org" class="form-control" required placeholder="e.g., Calhoun-Liberty Hospital">
            </div>
            <div class="form-group">
              <label class="form-label" for="ta-phone">Phone Number</label>
              <input type="tel" id="ta-phone" class="form-control" placeholder="(850) 555-0199">
            </div>
            <div class="form-group">
              <label class="form-label" for="ta-type">Request Type <span class="form-required">*</span></label>
              <select id="ta-type" class="form-control" required>
                <option value="">Select a category...</option>
                <option>Information Request</option>
                <option>Technical Assistance (General)</option>
                <option>MBQIP / HQR / NHSN Support</option>
                <option>Flex / SHIP Grant Inquiry</option>
                <option>Qlik Dashboard Access / Data Question</option>
                <option>Share a Concern or Feedback</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="ta-priority">Priority Level</label>
              <select id="ta-priority" class="form-control">
                <option>Standard (2–3 business days)</option>
                <option>Time-Sensitive (Upcoming Deadline)</option>
                <option>Urgent Operational Issue</option>
              </select>
            </div>
            <div class="form-group form-group--full">
              <label class="form-label" for="ta-subject">Subject <span class="form-required">*</span></label>
              <input type="text" id="ta-subject" class="form-control" required placeholder="Brief summary of your request or concern">
            </div>
            <div class="form-group form-group--full">
              <label class="form-label" for="ta-message">Details <span class="form-required">*</span></label>
              <textarea id="ta-message" class="form-control" required placeholder="Include relevant measure IDs, counties, deadlines, or questions..."></textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-3 mt-4">
            <button type="submit" class="btn btn--primary">Submit Request</button>
            <button type="reset" class="btn btn--outline">Clear Form</button>
          </div>
        </form>
      </div>

      ${history.length ? `
        <div class="section-header">
          <div>
            <h2 class="section-title font-condensed">Your Recent Demo Submissions</h2>
            <p class="section-lead">Saved locally in your browser for reference.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="doh-table">
            <thead>
              <tr><th>Ticket ID</th><th>Type</th><th>Subject</th><th>Submitted</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${history.slice(0, 6).map((h) => `
                <tr>
                  <td><strong>${escapeHtml(h.id)}</strong></td>
                  <td>${escapeHtml(h.type)}</td>
                  <td>${escapeHtml(h.subject)}</td>
                  <td>${escapeHtml(h.date)}</td>
                  <td><span class="tag tag--green">Received</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}
    `;

    document.getElementById('ta-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const ticket = `ORH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const entry = {
        id: ticket,
        name: document.getElementById('ta-name').value.trim(),
        email: document.getElementById('ta-email').value.trim(),
        type: document.getElementById('ta-type').value,
        subject: document.getElementById('ta-subject').value.trim(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      const updated = [entry, ...history];
      localStorage.setItem('orh_submissions', JSON.stringify(updated));
      showToast(`Request submitted! Ticket: ${ticket}`);
      openModal('Submission Received', `
        <div class="alert alert--success">
          <strong>Thank you, ${escapeHtml(entry.name)}!</strong> Your request has been logged under tracking ticket <strong>${ticket}</strong>.
        </div>
        <p><strong>Type:</strong> ${escapeHtml(entry.type)}<br>
        <strong>Subject:</strong> ${escapeHtml(entry.subject)}<br>
        <strong>Confirmation Email (Mock):</strong> ${escapeHtml(entry.email)}</p>
        <p class="text-sm text-muted">Note: This is a front-end demonstration mockup. Connect this form to your agency email/API endpoint or Power Automate flow for live routing.</p>
      `);
      renderSubmit(container);
    });
  }

  /* ========================================================================
     ROUTE 9: INDIVIDUAL PASSWORD-PROTECTED CAH PORTALS (10 Hospitals)
     Each CAH strictly validates ONLY its own unique password!
     ======================================================================== */
  function renderCahPortal(container, slug) {
    const cah = DATA.cahs.find((c) => c.slug === slug) || DATA.cahs[0];
    const unlocked = isCahUnlocked(cah.slug);

    setHero({
      breadcrumbs: `<a href="#home">Home</a> / <a href="#home">CAH Portals</a> / <span>${escapeHtml(cah.shortName)}</span>`,
      title: cah.name,
      subtitle: `${cah.county} • ${cah.city} • CMS CCN: ${cah.ccn} • ${cah.beds} Acute Care Beds`,
      actionsHtml: unlocked
        ? `<button type="button" id="cah-logout-btn" class="btn btn--primary">Sign Out (${escapeHtml(cah.shortName)})</button>`
        : `<span class="tag tag--yellow" style="font-size:0.82rem;padding:0.45rem 0.9rem;">Password Protected Portal</span>`
    });

    if (!unlocked) {
      container.innerHTML = `
        <div class="login-panel">
          <div class="login-icon-badge" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h2 class="section-title font-condensed mb-2">Private Hospital Login</h2>
          <p class="text-sm text-muted mb-4">
            You are accessing the dedicated workspace for <strong>${escapeHtml(cah.name)}</strong>.
            Each of the 10 Critical Access Hospitals has its own unique password — passwords from other facilities will not unlock this page.
          </p>
          <div id="login-error"></div>
          <form id="cah-login-form">
            <div class="form-group mb-4">
              <label class="form-label" for="cah-password">Enter Facility Password for ${escapeHtml(cah.shortName)}</label>
              <input type="password" id="cah-password" class="form-control" required autocomplete="off" placeholder="Enter unique hospital password">
            </div>
            <button type="submit" class="btn btn--navy" style="width:100%;">Unlock ${escapeHtml(cah.shortName)} Portal</button>
          </form>

          <details class="mt-4" style="border:1px solid #dcdfe2;border-radius:0.5rem;padding:0.75rem;background:var(--doh-tan);">
            <summary style="cursor:pointer;font-weight:700;font-size:0.86rem;color:var(--doh-navy);">Demo Credentials (For Testing Only)</summary>
            <p class="text-sm mt-2 mb-2">
              This hospital's demo password is: <code>${escapeHtml(cah.demoPass)}</code>
            </p>
            <button type="button" id="fill-demo-pass" class="btn btn--outline btn--sm">Fill Password</button>
            <p class="text-sm text-muted mt-2 mb-0" style="font-size:0.76rem;">
              Security note: Front-end password checks are for interactive demonstration only. In production, enforce authentication server-side.
            </p>
          </details>
        </div>
      `;

      document.getElementById('fill-demo-pass').addEventListener('click', () => {
        document.getElementById('cah-password').value = cah.demoPass;
      });

      document.getElementById('cah-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const entered = document.getElementById('cah-password').value;
        if (entered === cah.demoPass) {
          unlockCah(cah.slug);
          populateCahMenus();
          showToast(`Signed in to ${cah.name}`);
          renderCahPortal(container, cah.slug);
        } else {
          document.getElementById('login-error').innerHTML = `
            <div class="alert alert--error">
              <strong>Access Denied:</strong> Incorrect password for <strong>${escapeHtml(cah.name)}</strong>. Please note that each CAH can only access its own page with its unique password.
            </div>
          `;
        }
      });
      return;
    }

    // Authenticated Private Portal View
    const { mbqip } = cah;
    container.innerHTML = `
      <div class="cah-portal-banner">
        <div>
          <span class="tag tag--green mb-2">Authenticated Session • Private Facility View</span>
          <h2 style="color:#fff;margin:0.3rem 0;">Welcome, ${escapeHtml(cah.name)}</h2>
          <p class="mb-0 text-sm" style="color:#dbe4ed;">
            Region: ${escapeHtml(cah.region)} &bull; Primary Contact: ${escapeHtml(cah.contact)} &bull; Flex Coach: ${escapeHtml(cah.coach)}
          </p>
        </div>
        <div class="flex gap-2">
          <a href="#mbqip" class="btn btn--outline-light btn--sm">MBQIP Platforms</a>
          <a href="#submit" class="btn btn--primary btn--sm">Message Coach</a>
        </div>
      </div>

      <div class="alert alert--info">
        <strong>ORH Private Notice:</strong> ${escapeHtml(cah.notice)}
      </div>

      <div class="stats-grid">
        <div class="stat-card stat-card--green">
          <div class="stat-card__value">${mbqip.edtc}%</div>
          <div class="stat-card__label">Q4 EDTC Score</div>
          <span class="stat-card__delta">Goal: 95%</span>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">${mbqip.hcahps}%</div>
          <div class="stat-card__label">HCAHPS Top-Box</div>
        </div>
        <div class="stat-card stat-card--navy">
          <div class="stat-card__value">${mbqip.safety}%</div>
          <div class="stat-card__label">Patient Safety Index</div>
        </div>
        <div class="stat-card stat-card--orange">
          <div class="stat-card__value">${mbqip.op18}m</div>
          <div class="stat-card__label">ED Median Time (OP-18b)</div>
        </div>
      </div>

      <div class="chart-grid">
        <div class="chart-card">
          <div class="chart-card__head">
            <h3 class="chart-card__title">${escapeHtml(cah.shortName)} — 2026 EDTC Quarterly Trend</h3>
            <span class="tag tag--teal">Confidential</span>
          </div>
          <div id="cah-trend-chart"></div>
        </div>
        <div class="chart-card">
          <h3 class="chart-card__title mb-2">MBQIP Domain Progress</h3>
          ${progressRow('EDTC Transfer Comm.', mbqip.edtc, 'green')}
          ${progressRow('Patient Safety', mbqip.safety, '')}
          ${progressRow('Outpatient Quality', mbqip.outpatient, '')}
          ${progressRow('HCAHPS Experience', mbqip.hcahps, 'orange')}
        </div>
      </div>

      <div class="card-grid card-grid--2">
        <div class="doh-card">
          <h3 class="doh-card__title">Upcoming Reporting Checklist</h3>
          <div class="table-wrap">
            <table class="doh-table">
              <thead><tr><th>Deliverable</th><th>Due</th><th>Status</th></tr></thead>
              <tbody>
                ${cah.checklist.map((item) => `
                  <tr>
                    <td>${escapeHtml(item.item)}</td>
                    <td style="white-space:nowrap;">${escapeHtml(item.due)}</td>
                    <td><span class="tag ${item.status === 'Completed' ? 'tag--green' : item.status === 'In Progress' ? 'tag--teal' : 'tag--orange'}">${escapeHtml(item.status)}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="doh-card">
          <h3 class="doh-card__title">Private Facility Documents</h3>
          <p class="text-sm text-muted mt-0">Files shared exclusively with ${escapeHtml(cah.name)}.</p>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            ${cah.documents.map((doc) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.75rem;border:1px solid #e1e4e7;border-radius:0.5rem;background:var(--doh-gray-lighter);">
                <div>
                  <div class="fw-700 text-sm" style="color:var(--doh-navy);">${escapeHtml(doc.name)}</div>
                  <div class="text-sm text-muted">${escapeHtml(doc.size)} &bull; Uploaded ${escapeHtml(doc.date)}</div>
                </div>
                <button type="button" class="btn btn--outline btn--sm" data-dl-doc="${escapeHtml(doc.name)}">Download</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    CHARTS.trendLine(
      document.getElementById('cah-trend-chart'),
      ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'],
      cah.quarterlyTrend,
      95
    );

    document.getElementById('cah-logout-btn').addEventListener('click', () => {
      lockCah(cah.slug);
      populateCahMenus();
      showToast(`Signed out of ${cah.shortName}`);
      renderCahPortal(container, cah.slug);
    });

    document.querySelectorAll('[data-dl-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`Preparing mock download: ${btn.getAttribute('data-dl-doc')}`);
      });
    });
  }

  function progressRow(label, val, variant) {
    return `
      <div style="margin-bottom:0.85rem;">
        <div class="flex justify-between text-sm mb-2">
          <span>${escapeHtml(label)}</span>
          <strong>${val}%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${variant ? 'progress-fill--' + variant : ''}" style="width:${val}%;"></div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     ROUTER
     ======================================================================== */
  function route() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const container = document.getElementById('view-container');
    populateCahMenus();

    if (raw.startsWith('cah/')) {
      const slug = raw.slice(4);
      updateActiveNav('cah');
      renderCahPortal(container, slug);
    } else if (raw === 'resources') {
      updateActiveNav('resources');
      renderResources(container);
    } else if (raw === 'mbqip') {
      updateActiveNav('mbqip');
      renderMbqip(container);
    } else if (raw === 'videos') {
      updateActiveNav('videos');
      renderVideos(container);
    } else if (raw === 'directory') {
      updateActiveNav('directory');
      renderDirectory(container);
    } else if (raw === 'newsletters') {
      updateActiveNav('newsletters');
      renderNewsletters(container);
    } else if (raw === 'dashboards') {
      updateActiveNav('dashboards');
      renderDashboards(container);
    } else if (raw === 'submit') {
      updateActiveNav('submit');
      renderSubmit(container);
    } else {
      updateActiveNav('home');
      renderHome(container);
    }

    // Close dropdown & mobile drawer on route change
    document.getElementById('cah-dropdown-item').classList.remove('is-open');
    document.getElementById('cah-dropdown-btn').setAttribute('aria-expanded', 'false');
    document.getElementById('mobile-drawer').classList.remove('is-open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     GLOBAL EVENT LISTENERS
     ======================================================================== */
  function init() {
    // CAH Dropdown toggle
    const ddItem = document.getElementById('cah-dropdown-item');
    const ddBtn = document.getElementById('cah-dropdown-btn');
    ddBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = ddItem.classList.toggle('is-open');
      ddBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!ddItem.contains(e.target)) {
        ddItem.classList.remove('is-open');
        ddBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Mobile Drawer
    const drawer = document.getElementById('mobile-drawer');
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      drawer.classList.add('is-open');
    });
    document.getElementById('mobile-drawer-close').addEventListener('click', () => {
      drawer.classList.remove('is-open');
    });
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) drawer.classList.remove('is-open');
    });

    // Modal close
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        ddItem.classList.remove('is-open');
        drawer.classList.remove('is-open');
      }
    });

    window.addEventListener('hashchange', route);
    route();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
