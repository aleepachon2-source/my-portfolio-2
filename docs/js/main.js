/* Alejandra Pachon: portfolio interactions. No dependencies. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     CASE STUDIES
     Source of truth: Alejandra's answers of 19 Dec 2026. Never invent a number.
     Every case: hook, problem, strategy, did[], result.
       result.metric   big number (only when real)
       result.from/to  before -> after values (only when real)
       result.stats    extra real metrics: [value, label, detail]
       result.note     source / honesty line under the result
     Images (drop files in assets/work/):
       <slug>.jpg                       cover, 16:9 landscape
       compare: <slug>-before.jpg / <slug>-after.jpg   before/after slider
     Order of this array = order on the page and Previous / Next.
     ------------------------------------------------------------ */
  const CASES = [
    {
      slug: 'jags-pizza',
      name: "Jag's Pizza",
      role: 'Freelance Social Media Marketer',
      where: 'Burnaby, BC',
      when: 'Dec 2026 – present',
      hook: "A neighbourhood pizza place doesn't need likes. It needs the phone to ring.",
      problem: "Jag's Facebook page had gone almost quiet. For a local restaurant that's lost orders, because people check the page before they call.",
      strategy: 'Every piece has one job: get people to call (604) 434-3100. Strong visuals, clear offers, three pieces a week, and a $30 CAD/month Meta Ads boost on the busiest nights, Thursday to Sunday.',
      did: [
        'Built the content strategy around phone orders, not likes',
        'Design and publish the content, 3 pieces a week',
        'Launched the first carousel (Family Pack, Dec 14) and the first campaign pieces in December 2026',
        'Manage the content and the Meta Ads boost: launched December 19, 2026, $30 CAD/month, focused on Thursday to Sunday',
        'Planned a 30-day content calendar (Dec 17 – Jan 16): 14 pieces plus 2 Reels, all built around one phone call'
      ],
      cover: false,
      galleryTitle: 'Everything I made: posts, carousels, stories and Reels',
      galleryNote: 'Dates are the posting calendar; the set rolls out through January 16. Click any piece to see it large.',
      galleryGrid: true,
      gallery: [
        ['jp-reel-1.mp4', 'Reel: one call, one order (12 s)', 'jp-reel-1.jpg'],
        ['jp-reel-2.mp4', "Reel: tonight's plan is one call (15 s)", 'jp-reel-2.jpg'],
        ['jp-01.jpg', 'Family Pack carousel, live Dec 14 · 64 views, 4 clicks'],
        ['jp-02.jpg', 'Family Pack carousel, slide 2'],
        ['jp-03.jpg', 'Family Pack carousel, slide 3'],
        ['jp-04.jpg', 'Family Pack carousel, slide 4'],
        ['jp-05.jpg', 'Order-by-phone poster, December'],
        ['jp-06.jpg', 'Poster: pizza night is one call · Dec 17'],
        ['jp-07.jpg', 'Story: incoming dinner call · Dec 17'],
        ['jp-08.jpg', 'Butter chicken vs. tandoori · Dec 19'],
        ['jp-09.jpg', 'Family Pack carousel v2 · Dec 22'],
        ['jp-10.jpg', 'Family Pack carousel v2, slide 2'],
        ['jp-11.jpg', 'Family Pack carousel v2, slide 3'],
        ['jp-12.jpg', 'Story: no cooking on Christmas Eve · Dec 24'],
        ['jp-13.jpg', 'Post-Christmas: loaded pizzas · Dec 26'],
        ['jp-14.jpg', 'Durian pizza: love it or hate it? · Dec 29'],
        ['jp-15.jpg', 'Story: NYE dinner, sorted · Dec 31'],
        ['jp-16.jpg', 'New year, same spot · Jan 2'],
        ['jp-17.jpg', 'Couple Pack: date night, budget-proof · Jan 5'],
        ['jp-18.jpg', "Story: 5 pm, what's for dinner? · Jan 7"],
        ['jp-19.jpg', 'Neighbourhood-issue cover: Google rating · Jan 9'],
        ['jp-20.jpg', 'Skip the app, call the kitchen · Jan 12'],
        ['jp-21.jpg', 'Skip the app, slide 2 · Jan 12'],
        ['jp-22.jpg', 'Story: 3 steps, zero apps · Jan 14'],
        ['jp-23.jpg', "Burnaby's usuals, tear-off flyer · Jan 16"]
      ],
      result: {
        metric: '+184%', label: 'Facebook views, last 28 days', from: '230', to: '654',
        stats: [
          ['+104%', 'Unique viewers', '78 → 159'],
          ['+178%', 'Content interactions', '9 → 25'],
          ['+147%', 'Profile visits', '15 → 37']
        ],
        delivered: 'Best piece so far: the Family Pack carousel, 64 views and 4 clicks. The owner reports more phone orders since the content started.',
        note: 'Meta Insights, Nov 21 – Dec 18, 2026, vs. the previous 28 days. My first pieces went live in December. These results came with zero ad spend; the Meta Ads boost started December 19.',
        status: 'Live now, still growing'
      }
    },
    {
      slug: 'total-space',
      name: 'Total Space Inc.',
      role: 'Digital Marketing Specialist (practicum)',
      where: 'North Vancouver, BC',
      when: 'Jan – Apr 2026',
      hook: 'A B2B company with no brand and no voice. In four months I gave it both.',
      problem: 'Total Space had no consistent brand system and no channel of its own to talk to customers. Every touchpoint looked different.',
      strategy: 'Build the identity first. Then give the company an owned content channel it controls, and visuals ready for its planned ads.',
      did: [
        'Created the complete brand identity: logo, brand guidelines, service catalogue and a promotional video',
        'Upgraded the website: clearer services, easier navigation, one consistent brand',
        'Built and launched the company blog in HubSpot CMS and published the first article',
        'Produced short videos for social',
        'Designed the visual assets for planned Google Ads and Meta Ads campaigns'
      ],
      compare: {
        before: 'Old website', after: 'My redesign',
        title: 'Website redesign',
        note: 'Drag the handle to compare their old homepage with the site I redesigned.'
      },
      galleryTitle: 'Brand: promo video and service catalogue',
      galleryLayout: 'feature', // vertical video on the left, catalogue pages on the right
      gallery: [
        ['total-space-video.mp4', 'Promotional video (54 s)', 'total-space-video.jpg'],
        ['total-space-catalogue-1.jpg', 'Service catalogue 2026: cover'],
        ['total-space-catalogue-2.jpg', 'Catalogue: company overview'],
        ['total-space-catalogue-3.jpg', 'Catalogue: product page']
      ],
      result: { delivered: 'A full brand system, an upgraded website and a live HubSpot blog, delivered in four months.' }
    },
    {
      slug: 'purered',
      name: 'PureRed',
      role: 'Production Artist',
      where: 'Remote, US',
      when: 'Feb – Jul 2024',
      hook: 'Hundreds of retail pieces, weekly deadlines, no room for mistakes.',
      problem: 'Major US retailers need flyers and social promos every week, on brand and on time. That meant many projects running in parallel, every day.',
      strategy: "Work fast inside each client's system: build every piece from the client templates, pass internal QA, fix, deliver.",
      did: [
        'Produced store flyers and promotional social assets from client templates in InDesign',
        "Worked on Lowes Foods, Dollar General, Rite Aid and Kohl's, among others",
        'Sent every piece through internal QA, made the corrections, then delivered to the client',
        'Kept 5 to 10 pieces a day moving under tight weekly deadlines'
      ],
      cover: false,
      gallery: [
        ['purered-1.jpg', 'Lowes Foods weekly circular'],
        ['purered-2.jpg', 'Lowes Foods weekly circular'],
        ['purered-3.jpg', 'Lowes Foods circular, inside page'],
        ['purered-4.jpg', 'Lowes Foods circular, inside page']
      ],
      result: { metric: '600+', label: 'Retail pieces in six months (estimate)' }
    },
    {
      slug: 'ub-safety',
      name: 'UB Safety Training',
      role: 'Designer',
      where: 'Website + print',
      when: '2026',
      hook: 'A new website, a poster and business cards. Then more people signed up, online and in person.',
      problem: 'UB Safety Training was moving its website from WordPress to Astro and needed to promote its courses.',
      strategy: 'Give the new site and the courses one clear, professional look, online and in print. I owned the design side of the project.',
      did: [
        'Designed the promotional poster',
        'Designed the business cards, front and back',
        'Did the design work for the website migration'
      ],
      gallery: [
        ['ub-safety-poster.jpg', 'Promotional poster'],
        ['ub-safety-card-front.jpg', 'Business card, front'],
        ['ub-safety-card-back.jpg', 'Business card, back']
      ],
      result: {
        delivered: 'More course registrations, for both in-person and online courses, since the new site and print pieces. Some calls and emails asking about the courses came in too.',
        note: 'As reported by the owner.'
      }
    },
    {
      slug: 'engel-volkers',
      name: 'Engel & Völkers',
      role: 'Social Media Marketing Intern',
      where: 'Florida, US',
      when: 'Jan – Jun 2023',
      hook: 'A global luxury real estate brand with a flat Instagram. Three months later, engagement was up 25%.',
      problem: "The team was posting on Instagram, but the content wasn't getting a response. Posts went out, and engagement stayed flat.",
      strategy: "Stop guessing. Read the metrics every month, keep what worked, cut what didn't, and build the next calendar around it.",
      did: [
        'Built the monthly Instagram content calendars',
        'Analyzed performance every month and adjusted the plan',
        'Supported clients alongside the marketing team'
      ],
      spotlight: { frame: 'instagram', handle: 'Engel & Völkers', sub: 'Instagram · Florida' },
      steps: ['Post', 'Measure', 'Keep what works', 'Plan next month'],
      stepsTitle: 'The monthly loop',
      result: {
        metric: '+25%', label: 'Instagram engagement in about three months',
        delivered: 'Monthly content calendars built on data, not guesses, for one of the best-known names in luxury real estate.'
      }
    },
    {
      slug: 'xsensa-labs',
      name: 'xSensa Labs',
      role: 'Content Creator & Website Coordinator',
      where: 'Remote, Canada',
      when: 'Sep 2022 – Dec 2023',
      hook: "People visited once and never came back. I rebuilt the experience and gave them a reason to return.",
      problem: "The website and its content weren't bringing users back. People came, looked around, and left.",
      strategy: "Fix the experience first, organize the content so it's easy to follow, then create a membership page that gives users a reason to return.",
      did: [
        'Fixed and improved the website',
        'Fixed and organized the content',
        'Created the membership page'
      ],
      spotlight: { frame: 'screen' },
      steps: ['Fix the website', 'Organize the content', 'Launch the membership page'],
      stepsTitle: 'How I brought users back',
      gallery: [
        ['xsensa-1.jpg', 'xSensa Labs website: home page'],
        ['xsensa-4.jpg', 'Founder video and university partners'],
        ['xsensa-2.jpg', 'Science page: the research, made visual'],
        ['xsensa-3.jpg', "Why it works: the product's trial results, laid out simply"]
      ],
      result: {
        metric: '+5%', label: 'Returning-user engagement in three months',
        delivered: 'A cleaner website, organized content and a new membership page, over 15 months with the team.'
      }
    },
    {
      slug: 'moonsbow',
      name: 'Moonsbow',
      role: 'Co-founder · Marketing & client relationships',
      where: 'Metro Vancouver',
      when: '2026 – present',
      hook: 'Building a web and automation studio from zero.',
      problem: 'A brand-new studio: no clients yet, and an offer that had to be clear from day one.',
      strategy: 'Keep the offer simple, with three services: websites, automation and growth. As co-founder, I lead marketing and client relationships.',
      did: [
        "Lead the studio's marketing",
        'Own the client relationships',
        'Shaped the offer: websites, automation, growth'
      ],
      result: { status: 'Launch phase' }
    },
    {
      slug: 'rise-calgary',
      name: 'Rise Calgary',
      role: 'Marketing Volunteer',
      where: 'Nonprofit',
      when: '2026 – present',
      hook: "A nonprofit doing good work that its website wasn't showing.",
      problem: "Rise Calgary's website and content weren't showing its impact.",
      strategy: 'Start with a full website audit to see where the story gets lost, then support content and communications from there.',
      did: [
        'Running a full website audit',
        'Supporting content and communications'
      ],
      cover: false,
      hidden: true, // hidden until there is content to show; set to false (and restore its row in index.html) to publish
      result: { status: 'Audit in progress' }
    }
  ];

  /* ---------- Image fallback: show placeholder when a file is missing ---------- */
  function guardImage(img) {
    const slot = img.closest('.img-slot');
    if (!slot) return;
    const miss = () => slot.classList.add('is-missing');
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener('error', miss, { once: true });
  }
  document.querySelectorAll('.img-slot img').forEach(guardImage);

  /* ---------- Hero headline: fit the widest line to the full width ---------- */
  const title = document.querySelector('.hero-title');
  function fitTitle() {
    if (!title) return;
    const variant = [...title.querySelectorAll('.ht')].find(v => getComputedStyle(v).display !== 'none');
    if (!variant) return;
    const width = title.clientWidth;
    title.style.setProperty('--h', '100px');
    let widest = 0;
    variant.querySelectorAll('.ht-in').forEach(el => { widest = Math.max(widest, el.scrollWidth); });
    if (!widest) return;
    const size = Math.floor((width / widest) * 100 * 0.995);
    document.documentElement.style.setProperty('--h', size + 'px');
    title.style.removeProperty('--h');
  }
  let fitRaf;
  window.addEventListener('resize', () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitTitle); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    fitTitle();
    requestAnimationFrame(() => document.body.classList.add('is-ready'));
  });
  fitTitle();

  /* ---------- Header state + active nav ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = [...document.querySelectorAll('.nav a')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'about', 'services', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  function watchReveals(root) {
    root.querySelectorAll('.reveal:not(.in)').forEach((el, i) => {
      if (reduce) { el.classList.add('in'); return; }
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      io.observe(el);
    });
  }
  watchReveals(document);

  /* ---------- Hero portrait parallax ---------- */
  const layers = document.querySelectorAll('[data-parallax]');
  if (layers.length && !reduce) {
    let ticking = false;
    const move = () => {
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      layers.forEach(l => { l.style.transform = `translate3d(0, ${y * -0.12}px, 0)`; });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  }

  /* ---------- Case study view (hash routing: #work/<slug>) ---------- */
  const caseEl = document.getElementById('case');
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>';
  const back = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let homeScroll = 0;

  function metricHTML(m) {
    const match = /^([+~]?)(.*)$/.exec(m);
    return (match[1] ? `<sup>${esc(match[1])}</sup>` : '') + esc(match[2]);
  }

  const LIVE = CASES.filter(x => !x.hidden);

  function mediaHTML([file, cap, poster]) {
    const src = `assets/work/${esc(file)}`;
    const media = /\.mp4$/.test(file)
      ? `<video src="${src}" ${poster ? `poster="assets/work/${esc(poster)}"` : ''} controls playsinline preload="none"></video>`
      : `<div class="img-slot" data-slot="${src}"><img src="${src}" alt="${esc(cap)}" loading="lazy"></div>`;
    return `<figure class="reveal">${media}<figcaption>${esc(cap)}</figcaption></figure>`;
  }

  function renderCase(c) {
    const i = LIVE.indexOf(c);
    const prev = LIVE[(i - 1 + LIVE.length) % LIVE.length];
    const next = LIVE[(i + 1) % LIVE.length];
    const r = c.result;

    // Headline result (top of page): big metric, before -> after, extra stats
    let headline = '';
    if (c.spotlight && r.metric) {
      const s = c.spotlight;
      const pic = `<div class="img-slot sp-img"><img src="assets/work/${esc(c.slug)}.jpg" alt="${esc(c.name)} project visuals" loading="lazy"></div>`;
      const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
      const media = s.frame === 'instagram'
        ? `<div class="sp-ig">
            <div class="sp-ig-head"><span class="sp-ig-av" aria-hidden="true">E&amp;V</span><span><b>${esc(s.handle)}</b><small>${esc(s.sub)}</small></span></div>
            ${pic}
            <div class="sp-ig-foot" aria-hidden="true">${ico('M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z')}${ico('M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z')}${ico('M21 4 3 11l7 2 2 7z')}</div>
          </div>`
        : `<div class="sp-screen">${pic}</div>`;
      headline = `<div class="spotlight reveal">
        <div class="sp-media">${media}</div>
        <div class="sp-copy">
          <p class="sp-num">${metricHTML(r.metric)}</p>
          <p class="sp-label">${esc(r.label)}</p>
          ${c.steps ? `<p class="sp-steps-title">${esc(c.stepsTitle || '')}</p><ol class="sp-steps">${c.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
        </div>
      </div>`;
    } else if (r.metric) {
      headline = `<div class="case-hero-metric reveal">
        <p class="case-metric">${metricHTML(r.metric)}</p>
        <div><p class="case-metric-label">${esc(r.label)}</p>
        ${r.from ? `<p class="case-fromto"><span>${esc(r.from)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg><b>${esc(r.to)}</b></p>` : ''}</div>
      </div>`;
      if (r.stats) headline += `<ul class="case-stats reveal" role="list">${r.stats.map(s => `<li><b>${metricHTML(s[0])}</b><span>${esc(s[1])}</span><small>${esc(s[2])}</small></li>`).join('')}</ul>`;
    }

    // Result block (bottom of story)
    let result = '';
    if (r.metric) result += `<p class="case-delivered">${metricHTML(r.metric)} <span class="muted">·</span> ${esc(r.label)}</p>`;
    if (r.delivered) result += `<p class="case-delivered">${esc(r.delivered)}</p>`;
    if (r.status) result += `<p class="case-status">${esc(r.status)}</p>`;
    if (r.note) result += `<p class="case-note">${esc(r.note)}</p>`;

    // Visual: before/after slider, or a cover image
    const img = (file, label) => `<div class="img-slot cmp-img${label === 'before' ? ' cmp-before' : ''}" data-slot="assets/work/${esc(file)} · 16:10 screenshot"><img src="assets/work/${esc(file)}" alt="${esc(c.name)} ${label}" loading="lazy"></div>`;
    const win = (file, label) => `<div class="ba-win"><span class="ba-bar" aria-hidden="true"><i></i><i></i><i></i></span><div class="img-slot"><img src="assets/work/${esc(file)}" alt="${esc(c.name)} website, ${label}" loading="lazy"></div></div>`;
    const visual = c.compare && c.compare.style === 'frames'
      ? `<div class="ba reveal">
          <figure class="ba-item ba-before"><figcaption>${esc(c.compare.before)}</figcaption>${win(c.slug + '-before.jpg', 'before')}</figure>
          <span class="ba-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span>
          <figure class="ba-item ba-after"><figcaption>${esc(c.compare.after)}</figcaption>${win(c.slug + '-after.jpg', 'after')}</figure>
        </div>`
      : c.compare
      ? `${c.compare.title ? `<div class="gallery-head reveal"><h3>${esc(c.compare.title)}</h3>${c.compare.note ? `<p>${esc(c.compare.note)}</p>` : ''}</div>` : ''}<div class="compare${c.compare.full ? ' compare--full' : ''} reveal" style="--pos:50%">
          ${img(c.slug + (c.compare.full ? '-after-full.jpg' : '-after.jpg'), 'after')}
          ${img(c.slug + (c.compare.full ? '-before-full.jpg' : '-before.jpg'), 'before')}
          <span class="cmp-label cmp-label--l">${esc(c.compare.before)}</span>
          <span class="cmp-label cmp-label--r">${esc(c.compare.after)}</span>
          <span class="cmp-handle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span>
          <input class="cmp-range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">
        </div>`
      : (c.cover === false || c.spotlight) ? '' : `<div class="case-cover img-slot reveal" data-slot="assets/work/${esc(c.slug)}.jpg · 16:9 landscape">
          <img src="assets/work/${esc(c.slug)}.jpg" alt="${esc(c.name)} project visuals" loading="lazy"${c.slug === 'engel-volkers' ? ' style="object-position: top"' : ''}>
        </div>`;
    const gallery = c.gallery ? `${c.galleryTitle ? `<div class="gallery-head reveal"><h3>${esc(c.galleryTitle)}</h3>${c.galleryNote ? `<p>${esc(c.galleryNote)}</p>` : ''}</div>` : ''}
      <div class="case-gallery${c.galleryGrid ? ' case-gallery--grid' : ''}${c.galleryLayout ? ' case-gallery--' + c.galleryLayout : ''}">${c.gallery.map(mediaHTML).join('')}</div>` : '';

    caseEl.innerHTML = `
      <div class="glow glow--pink" aria-hidden="true"></div>
      <a class="case-back" href="#work">${back} All work</a>
      <h1 class="case-title" tabindex="-1">${esc(c.name)}</h1>
      <p class="case-meta"><span><b>${esc(c.role)}</b></span><span>${esc(c.where)}</span>${c.when ? `<span>${esc(c.when)}</span>` : ''}</p>
      <p class="case-hook reveal">${esc(c.hook)}</p>
      ${headline}
      ${c.galleryFirst ? gallery + visual : visual + gallery}
      <div class="case-body">
        <section class="case-block reveal"><h3>Problem</h3><p>${esc(c.problem)}</p></section>
        <section class="case-block reveal"><h3>Strategy</h3><p>${esc(c.strategy)}</p></section>
        <section class="case-block reveal"><h3>What I did</h3><ul>${c.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul></section>
        <section class="case-block reveal"><h3>Result</h3><div class="case-result">${result}</div></section>
      </div>
      <nav class="case-nav" aria-label="More case studies">
        <a href="#work/${prev.slug}"><small>Previous</small><span>${esc(prev.name)}</span></a>
        <a href="#work/${next.slug}"><small>Next</small><span>${esc(next.name)}</span></a>
      </nav>`;
    caseEl.querySelectorAll('img').forEach(guardImage);
    const cmp = caseEl.querySelector('.compare');
    if (cmp) cmp.querySelector('.cmp-range').addEventListener('input', e => cmp.style.setProperty('--pos', e.target.value + '%'));
    caseEl.querySelectorAll('.case-gallery img').forEach(im => {
      im.tabIndex = 0;
      const open = () => openLightbox(im.src, im.alt);
      im.addEventListener('click', open);
      im.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
    });
    watchReveals(caseEl);
    document.title = `${c.name} | Alejandra Pachon`;
  }

  /* ---------- Lightbox: click a gallery image to see it large ---------- */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.hidden = true;
  lb.innerHTML = '<button class="lb-close" aria-label="Close">×</button><img alt=""><p class="lb-cap"></p>';
  document.body.appendChild(lb);
  function openLightbox(src, cap) {
    lb.querySelector('img').src = src;
    lb.querySelector('img').alt = cap;
    lb.querySelector('.lb-cap').textContent = cap;
    lb.hidden = false;
    lb.querySelector('.lb-close').focus();
  }
  const closeLightbox = () => { lb.hidden = true; };
  lb.addEventListener('click', e => { if (e.target !== lb.querySelector('img')) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lb.hidden) { e.stopImmediatePropagation(); closeLightbox(); }
  });

  const baseTitle = document.title;
  function route() {
    const m = /^#work\/([\w-]+)$/.exec(location.hash);
    const c = m && LIVE.find(x => x.slug === m[1]);
    if (c) {
      if (!document.body.classList.contains('is-case')) homeScroll = window.scrollY;
      renderCase(c);
      caseEl.hidden = false;
      document.body.classList.add('is-case');
      window.scrollTo({ top: 0, behavior: 'instant' });
      caseEl.querySelector('.case-title').focus({ preventScroll: true });
    } else if (document.body.classList.contains('is-case')) {
      caseEl.hidden = true;
      caseEl.innerHTML = '';
      document.body.classList.remove('is-case');
      document.title = baseTitle;
      fitTitle();
      const target = location.hash && location.hash.length > 1 ? document.querySelector(location.hash) : null;
      if (target) target.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: homeScroll, behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('is-case')) location.hash = '#work';
  });
  route();

  /* ---------- Misc ---------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  // Placeholder social links (no URL yet) should not open a blank tab.
  document.querySelectorAll('a[data-todo]').forEach(a => {
    if (a.getAttribute('href') === '#') a.addEventListener('click', e => e.preventDefault());
  });
})();
