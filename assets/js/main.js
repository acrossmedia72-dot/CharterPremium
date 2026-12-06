/* Charter Premium — interactions & cinematic scroll */
(function () {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = 'https://wa.me/919136132563?text=';

  /* ---------- data ---------- */
  const PROPS = [
    { name: 'The Worli Seafront Sanctuary', sub: '4 BHK Grand Residence', area: 'Worli', size: '4,650 sq.ft', bhk: '4 BHK', price: '₹ 42 Cr', img: 'res-worli-seaface-haven' },
    { name: 'Pali Hill Manor Villa', sub: '4 BHK Garden Duplex', area: 'Bandra W', size: '5,200 sq.ft', bhk: '4 BHK', price: '₹ 36.5 Cr', img: 'res-bandra-pali-estate' },
    { name: 'The Lower Parel Crown Duplex', sub: '4 BHK Duplex Villa', area: 'Lower Parel', size: '4,900 sq.ft', bhk: '4 BHK', price: '₹ 32 Cr', img: 'res-lower-parel-sky-villa' },
    { name: 'The Prabhadevi Azure Residence', sub: '4 BHK Luxury Residence', area: 'Prabhadevi', size: '4,100 sq.ft', bhk: '4 BHK', price: '₹ 29.5 Cr', img: 'res-prabhadevi-sky-estate' },
  ];

  /* ---------- build skyline, stars, cards ---------- */

  const stars = $('#stars');
  for (let i = 0; i < 46; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
    if (Math.random() < .2) s.style.width = s.style.height = '3px';
    stars.appendChild(s);
  }

  const cardsWrap = $('#cards');
  PROPS.forEach((p, i) => {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = WA + encodeURIComponent(`Hi Charter Premium, I'm interested in ${p.name} (${p.area}). Please share details.`);
    a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = `
      <div class="card-img"><img src="/assets/img/${p.img}.jpg" alt="${p.name}" loading="eager" decoding="async"></div>
      <div class="card-body">
        <div class="card-title"><h4>${p.name}</h4><p>${p.sub}</p></div>
        <div class="card-price">${p.price}</div>
      </div>
      <div class="card-meta"><span>${p.bhk}</span><span>${p.size}</span><span>${p.area}</span></div>`;
    cardsWrap.appendChild(a);
  });
  const cards = $$('.card');

  /* ---------- steps (perspective stairs) ---------- */
  (function drawSteps() {
    const n = 7; let s = `
      <defs>
        <linearGradient id="stepFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16130f"/><stop offset="1" stop-color="#060606"/></linearGradient>
        <linearGradient id="stepLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5fd3ff" stop-opacity="0"/><stop offset=".5" stop-color="#9be8ff"/><stop offset="1" stop-color="#5fd3ff" stop-opacity="0"/></linearGradient>
        <radialGradient id="floorGlow" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#e8b26a" stop-opacity=".22"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
      </defs>`;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const y0 = Math.pow(t0, 1.35) * 100, y1 = Math.pow(t1, 1.35) * 100;
      const w0 = 56 + t0 * 44, w1 = 56 + t1 * 44;
      s += `<path d="M${50 - w0 / 2} ${y0}L${50 + w0 / 2} ${y0}L${50 + w1 / 2} ${y1}L${50 - w1 / 2} ${y1}Z" fill="url(#stepFace)"/>`;
      s += `<path d="M${50 - w0 / 2 + 3} ${y0}H${50 + w0 / 2 - 3}" stroke="#c5a059" stroke-width="7" vector-effect="non-scaling-stroke" opacity="${.22 - i * .02}"/>`;
      s += `<path d="M${50 - w0 / 2 + 6} ${y0}H${50 + w0 / 2 - 6}" stroke="#f3dea8" stroke-width="1.3" vector-effect="non-scaling-stroke" opacity="${.95 - i * .1}"/>`;
    }
    s += `<path d="M22 0H78L100 100H0Z" fill="url(#floorGlow)"/>`;
    $('#steps').innerHTML = s;
  })();

  /* ---------- layout ---------- */
  const view = $('#view'), viewClip = $('#viewClip'), frame = $('#frame'), man = $('#man'), steps = $('#steps');
  let L = {};
  function layout() {
    const vw = window.innerWidth, vh = window.innerHeight, mobile = vw < 900;
    const cw = cards[0].offsetWidth, ch = cards[0].offsetHeight;
    // wide, short screens: the plate overflows upward, so sink it a little (crop some water)
    document.querySelectorAll('.plate').forEach((pl) => {
      const ph = pl.offsetWidth * 941 / 1672, over = ph - vh;
      pl.style.bottom = over > 0 ? -Math.min(over, ph * .11) + 'px' : '';
    });
    // keep the side texts clear of the big MUMBAI word on short / wide screens
    const hl = document.getElementById('headline'), cwd = document.getElementById('cityWord');
    const wordBottom = hl.offsetTop + cwd.offsetTop + cwd.offsetHeight;
    const sideTop = mobile ? '' : Math.max(vh * .49, wordBottom + vh * .035) + 'px';
    ['sideLeft', 'sideRight'].forEach((id) => { document.getElementById(id).style.top = sideTop; });
    let win;
    if (!mobile) {
      const w = Math.min(vw * .46, vh * 1.05), h = vh * .56;
      win = { x: (vw - w) / 2, y: vh * .17, w, h };
    } else {
      const row1 = vh - 2 * ch - 30;
      const w = vw * .72, y = vh * .095, h = Math.max(vh * .26, row1 - 14 - y);
      win = { x: (vw - w) / 2, y, w, h };
    }
    // view transform so the skyline sits inside the window
    const s = Math.max(win.w / vw, win.h / vh);
    let Yc = vh * .965 - (win.h / 2) / s;
    Yc = Math.max(Yc, (win.h / 2) / s);
    const tx = win.x + win.w / 2 - s * vw / 2;
    const ty = win.y + win.h / 2 - s * Yc;
    L = { vw, vh, mobile, win, s, tx, ty, cw, ch };

    // man
    const mh = win.h * (mobile ? .4 : .44), mw = mh * 100 / 260;
    Object.assign(man.style, { width: mw + 'px', height: mh + 'px', left: (win.x + win.w / 2 - mw / 2) + 'px', top: (win.y + win.h - mh * .97) + 'px' });
    // steps
    const sy = win.y + win.h + 4;
    const stw = win.w * (mobile ? .7 : .62);
    Object.assign(steps.style, { left: (win.x + win.w / 2 - stw / 2) + 'px', top: sy + 'px', width: stw + 'px', height: Math.max(0, vh - sy) + 'px' });

    // cards
    const pos = mobile ? [
      [vw * .04, vh - 2 * ch - 30], [vw * .96 - cw, vh - 2 * ch - 30],
      [vw * .04, vh - ch - 16], [vw * .96 - cw, vh - ch - 16],
    ] : [
      [win.x - cw + 4, win.y - 14],
      [win.x + win.w - 4, win.y - 14],
      [win.x - cw * .28, win.y + win.h * .56],
      [win.x + win.w - cw * .72, win.y + win.h * .56],
    ];
    cards.forEach((c, i) => { c.style.left = pos[i][0] + 'px'; c.style.top = pos[i][1] + 'px'; });
    applyZoom(zoom.p);
  }

  /* zoom 0 = full-screen hero, 1 = view inside the window */
  const zoom = { p: 0 };
  const lerp = (a, b, t) => a + (b - a) * t;
  function applyZoom(p) {
    if (!L.win) return;
    const { vw, vh, win, s, tx, ty } = L;
    // frame: starts 3x viewport wide so the mullions sit on the screen edges
    const fx = lerp(-vw, win.x, p), fy = lerp(-8, win.y, p), fw = lerp(vw * 3, win.w, p), fh = lerp(vh + 16, win.h, p);
    frame.style.transform = `translate(${fx}px,${fy}px)`;
    frame.style.width = fw + 'px'; frame.style.height = fh + 'px';
    frame.style.left = '0px'; frame.style.top = '0px';
    // clip
    const top = lerp(0, win.y, p), left = lerp(0, win.x, p), right = lerp(0, vw - win.x - win.w, p), bottom = lerp(0, vh - win.y - win.h, p);
    viewClip.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${lerp(0, 4, p)}px)`;
    view.style.transformOrigin = '0 0';
    view.style.transform = `translate(${lerp(0, tx, p)}px,${lerp(0, ty, p)}px) scale(${lerp(1, s, p)})`;
  }

  /* ---------- smooth scroll ---------- */
  const lenis = new Lenis({ lerp: .085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  window.scrollTo(0, 0);

  /* ---------- scroll timeline ---------- */
  layout();
  const headline = $$('.headline'), sides = [$('#sideLeft'), $('#sideRight')];
  gsap.set(cards, { opacity: 0 });
  gsap.set('.mullion', { opacity: 0 });

  const stl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '#scene', start: 'top top', end: () => '+=' + Math.round(window.innerHeight * 2.6),
      pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (self) => { if (self.isActive) setActive(self.progress > .62 ? 'properties' : 'home'); },
    },
  });
  stl
    .fromTo(headline, { yPercent: 0, opacity: 1, filter: 'blur(0px)' }, { yPercent: -35, opacity: 0, filter: 'blur(6px)', duration: .14, ease: 'power1.in', immediateRender: false }, 0)
    .fromTo(sides[0], { x: 0, opacity: 1 }, { x: -40, opacity: 0, duration: .1, immediateRender: false }, 0)
    .fromTo(sides[1], { x: 0, opacity: 1 }, { x: 40, opacity: 0, duration: .1, immediateRender: false }, 0)
    .to('.mullion', { opacity: 1, duration: .06 }, .08)
    .to(zoom, { p: 1, duration: .46, ease: 'power2.inOut', onUpdate: () => applyZoom(zoom.p) }, .1)
    .to(frame, { borderColor: '#a8833f', duration: .1 }, .44)
    .to('.sill', { opacity: 1, duration: .1 }, .5)
    .to('.room-glow', { opacity: 1, duration: .2 }, .42)
    .to(steps, { opacity: 1, duration: .14 }, .5)
    .fromTo(man, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .14, ease: 'power2.out' }, .54);
  cards.forEach((c, i) => {
    const fromX = (i % 2 ? 1 : -1) * (window.innerWidth * .35);
    stl.fromTo(c, { opacity: 0, x: fromX, y: i < 2 ? -40 : 60, rotate: (i % 2 ? 6 : -6), scale: .9 },
      { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: .2, ease: 'power3.out' }, .64 + i * .06);
  });
  stl.to({}, { duration: .1 }); // hold at the end

  /* ---------- nav ---------- */
  const pills = $$('.pill');
  let current = 'home';
  function setActive(k) {
    if (k === current) return; current = k;
    pills.forEach((p) => p.classList.toggle('is-active', (p.dataset.goto === '0' ? 'home' : p.dataset.goto) === k));
  }
  ScrollTrigger.create({ trigger: '#about', start: 'top 60%', end: 'bottom top', onToggle: (s) => { if (s.isActive) setActive('about'); else if (s.direction < 0) setActive('properties'); } });
  ScrollTrigger.create({ trigger: '#contact', start: 'top 75%', end: 'bottom top', onToggle: (s) => setActive(s.isActive ? 'contact' : 'about') });

  function goto(k) {
    const st = stl.scrollTrigger;
    if (k === '0') lenis.scrollTo(0, { duration: 2 });
    else if (k === 'properties') lenis.scrollTo(st.end - 4, { duration: 2.6 });
    else lenis.scrollTo('#' + k, { duration: 2, offset: k === 'contact' ? -120 : 0 });
  }
  $$('[data-goto]').forEach((a) => a.addEventListener('click', (e) => { if (a.hasAttribute('data-page')) return; e.preventDefault(); goto(a.dataset.goto); }));
  $('#play').addEventListener('click', () => goto('properties'));

  ScrollTrigger.create({ trigger: '#about', start: 'top bottom', onToggle: (s) => document.body.classList.toggle('past-scene', s.isActive || s.progress > 0) });

  /* ---------- outro reveals ---------- */
  gsap.from('.outro-inner > *, .contact, .foot', {
    y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1,
    scrollTrigger: { trigger: '#about', start: 'top 70%' },
  });
  $$('[data-count]').forEach((el) => {
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)) }),
    });
  });

  /* ---------- mouse parallax on the hero ---------- */
  if (!reduce && window.matchMedia('(pointer:fine)').matches) {
    const qh = gsap.quickTo('#cityWord', 'x', { duration: 1.4, ease: 'power3' });
    const qs = gsap.quickTo('#script', 'x', { duration: 1.6, ease: 'power3' });
    window.addEventListener('mousemove', (e) => {
      const k = (e.clientX / window.innerWidth - .5) * (1 - zoom.p);
      qh(k * 22); qs(k * 34);
    });
  }

  /* ---------- intro ---------- */
  function intro() {
    window.__intro = true;
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        document.body.classList.remove('is-loading'); lenis.start(); ScrollTrigger.refresh();
        // arriving from another page with #about / #contact / #properties
        const h = location.hash.slice(1);
        if (['about', 'contact', 'properties'].includes(h)) setTimeout(() => goto(h), 150);
      },
    });
    lenis.stop();
    const letters = $$('#cityWord span');
    gsap.set(letters, { y: 0, yPercent: 115 });
    gsap.set('#script', { opacity: 0, y: 24 });
    gsap.set('.side > *', { opacity: 0 });
    gsap.set('#lyWater, .water-shine', { opacity: 0 });
    gsap.set('#lyCity, #lyTower', { filter: 'brightness(.55) saturate(.75)' });

    tl.fromTo('#lyTower', { y: 0, yPercent: 90 }, { yPercent: 0, duration: 1.9, ease: 'power3.inOut' }, .2)
      .fromTo('#lyCity', { y: 0, yPercent: 75 }, { yPercent: 0, duration: 1.6, ease: 'power3.out' }, .75)
      .to('#lyWater', { opacity: 1, duration: 1.4, ease: 'power1.out' }, 1.3)
      .to('#lyCity, #lyTower', { filter: 'brightness(1) saturate(1)', duration: 1.2, ease: 'power1.out' }, 1.6)
      .to('.water-shine', { opacity: 1, duration: 1 }, 2.2)
      .to('#nav', { opacity: 1, y: 0, duration: .9 }, 1.5)
      .to(letters, { yPercent: 0, duration: 1.1, stagger: .07, ease: 'expo.out' }, 1.75)
      .to('#script', { opacity: 1, y: 0, duration: 1.1 }, 2.15)
      .fromTo('#sideLeft > *', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: .9, stagger: .08 }, 2.4)
      .fromTo('#sideRight > *', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: .9, stagger: .05 }, 2.5)
      .to('.wa-float', { opacity: 1, duration: .6 }, 2.7);
    if (reduce) tl.progress(1);
  }

  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastW && L.mobile) return; // URL bar show/hide on phones
    lastW = window.innerWidth; layout();
  });
  ScrollTrigger.addEventListener('refreshInit', layout);
  document.fonts.ready.then(() => { layout(); ScrollTrigger.refresh(); });
  const imgsReady = Promise.all(Array.from(document.querySelectorAll('.plate .ly')).map((img) =>
    img.complete && img.naturalWidth ? (img.decode ? img.decode().catch(() => {}) : null)
      : new Promise((res) => { img.addEventListener('load', () => (img.decode ? img.decode().catch(() => {}).then(res) : res()), { once: true }); img.addEventListener('error', res, { once: true }); })));
  Promise.race([imgsReady, new Promise((r) => setTimeout(r, 6000))]).then(() => requestAnimationFrame(intro));
})();
