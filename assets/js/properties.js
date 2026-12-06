/* Charter Premium — properties page */
(function () {
  const WA = 'https://wa.me/919136132563?text=';
  const PROPS = [
    { name: 'The Altamount Horizon', loc: 'Altamount Road, South Mumbai', type: 'Penthouse', cfg: '5 BHK Triplex Penthouse', price: 'Price on Request', size: '7,400 sq.ft', img: 'res-altamount-penthouse', f: 'villa' },
    { name: 'The Worli Seafront Sanctuary', loc: 'Worli Sea Face, Mumbai', type: 'Seafront Residence', cfg: '4 BHK Grand Residence', price: '₹ 42 Cr', size: '4,650 sq.ft', img: 'res-worli-seaface-haven', f: 'seafront' },
    { name: 'Pali Hill Manor Villa', loc: 'Pali Hill, Bandra West', type: 'Duplex', cfg: '4 BHK Garden Duplex', price: '₹ 36.5 Cr', size: '5,200 sq.ft', img: 'res-bandra-pali-estate', f: 'duplex' },
    { name: 'The Juhu Ocean Pavilion', loc: 'Juhu Beachfront, Mumbai', type: 'Private Sky Villa', cfg: '5 BHK Coastal Sky Villa', price: 'Price on Request', size: '6,800 sq.ft', img: 'res-juhu-beachfront-villa', f: 'villa' },
    { name: 'The Lower Parel Crown Duplex', loc: 'Lower Parel, Mumbai', type: 'Duplex', cfg: '4 BHK Duplex Villa', price: '₹ 32 Cr', size: '4,900 sq.ft', img: 'res-lower-parel-sky-villa', f: 'duplex' },
    { name: 'The Prabhadevi Azure Residence', loc: 'Prabhadevi, Mumbai', type: 'Seafront Residence', cfg: '4 BHK Luxury Residence', price: '₹ 29.5 Cr', size: '4,100 sq.ft', img: 'res-prabhadevi-sky-estate', f: 'seafront' },
  ];

  const pin = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.4" fill="currentColor"/></svg>';
  const arrow = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

  const grid = document.getElementById('pGrid');
  grid.innerHTML = PROPS.map((p, i) => {
    const msg = encodeURIComponent(`Hi Charter Premium, I'm interested in ${p.name} (${p.loc}). Please share details.`);
    return `<article class="pcard" data-f="${p.f}" style="--d:${(i % 3) * 90}ms">
      <a class="pcard-img" href="${WA + msg}" target="_blank" rel="noopener" aria-label="Enquire about ${p.name}">
        <img src="/assets/img/${p.img}.jpg" alt="${p.name}" loading="eager" decoding="async" />
        <span class="pcard-tag">${p.type}</span>
      </a>
      <div class="pcard-body">
        <h3>${p.name}</h3>
        <p class="pcard-loc">${pin}${p.loc}</p>
        <div class="pcard-meta"><span>${p.cfg}</span><span>${p.size}</span></div>
        <div class="pcard-foot">
          <span class="pcard-price">${p.price}</span>
          <a class="pcard-btn" href="${WA + msg}" target="_blank" rel="noopener">Enquire ${arrow}</a>
        </div>
      </div>
    </article>`;
  }).join('');

  const cards = [...grid.querySelectorAll('.pcard')];
  const count = document.getElementById('pCount');
  const setCount = (n) => { count.textContent = `${n} ${n === 1 ? 'residence' : 'residences'}`; };
  setCount(cards.length);

  // filters
  const chips = [...document.querySelectorAll('.chip')];
  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-selected', x === c); });
    let n = 0;
    cards.forEach((card) => {
      const show = c.dataset.f === 'all' || card.dataset.f === c.dataset.f;
      card.hidden = !show;
      if (show) { n++; card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); }
    });
    setCount(n);
  }));

  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('.pcard, .p-cta').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  // nav background once scrolled
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
