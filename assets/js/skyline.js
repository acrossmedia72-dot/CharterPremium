/* Charter Premium — procedural Mumbai skyline (SVG)
   Landmarks are stylised silhouettes: a central crowned supertall, twin towers,
   a crowned tower, a stacked cantilever tower, the Sea Link and Gateway of India. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1600, G = 840; // width, ground line

  // deterministic RNG so the skyline is identical on every visit
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const r = (a, b) => a + rnd() * (b - a);
  const f = (n) => Math.round(n * 10) / 10;

  function windows(x, top, w, h, density, opts = {}) {
    const sx = opts.sx || 5.2, sy = opts.sy || 7.5, ww = opts.ww || 2.2, wh = opts.wh || 3.4;
    const warm = opts.warm ?? 0.7;
    let s = '';
    for (let yy = top + 6; yy < top + h - 4; yy += sy) {
      for (let xx = x + 3; xx < x + w - 3; xx += sx) {
        if (rnd() < density) {
          const c = rnd() < warm ? (rnd() < .5 ? '#ffd38a' : '#ffe6b8') : '#dfe9ff';
          s += `<rect x="${f(xx)}" y="${f(yy)}" width="${ww}" height="${wh}" fill="${c}" opacity="${f(r(.35, 1))}"/>`;
        }
      }
    }
    return `<g class="win">${s}</g>`;
  }

  const groups = []; // {el, x, top, kind}
  let out = '';
  function add(kind, x, top, inner) {
    const id = 'b' + groups.length;
    groups.push({ id, x, top, kind });
    out += `<g class="b ${kind}" id="${id}">${inner}</g>`;
  }

  /* ---------- far haze layer ---------- */
  function far() {
    let x = -20;
    while (x < W + 20) {
      const w = r(28, 80);
      const nearCenter = Math.abs(x - 800) < 120;
      const top = nearCenter ? r(700, 760) : r(650, 755);
      let d = `M${f(x)} ${G}V${f(top)}H${f(x + w)}V${G}Z`;
      let extra = '';
      if (rnd() < .22) { // antenna / spire
        const cx = x + w / 2;
        extra = `<rect x="${f(cx - .8)}" y="${f(top - r(18, 40))}" width="1.6" height="40" fill="url(#farFill)"/>`;
      }
      add('far', x + w / 2, top, `<path d="${d}" fill="url(#farFill)"/>${extra}${windows(x, top, w, G - top, .03, { warm: .5 })}`);
      x += w + r(-6, 10);
    }
  }

  /* ---------- mid layer: generic towers ---------- */
  function midTower(x, w, top) {
    let d, inner = '';
    const type = rnd();
    if (type < .3) { // setback tower
      const s = w * .18, t2 = top + r(25, 60);
      d = `M${f(x)} ${G}V${f(t2)}H${f(x + s)}V${f(top)}H${f(x + w - s)}V${f(t2)}H${f(x + w)}V${G}Z`;
    } else if (type < .5) { // slanted roof
      const left = rnd() < .5;
      d = `M${f(x)} ${G}V${f(left ? top : top + w * .5)}L${f(x + w)} ${f(left ? top + w * .5 : top)}V${G}Z`;
    } else if (type < .62) { // rounded crown
      d = `M${f(x)} ${G}V${f(top + w * .35)}Q${f(x + w / 2)} ${f(top - w * .2)} ${f(x + w)} ${f(top + w * .35)}V${G}Z`;
    } else {
      d = `M${f(x)} ${G}V${f(top)}H${f(x + w)}V${G}Z`;
      if (rnd() < .4) inner += `<rect x="${f(x + w / 2 - .8)}" y="${f(top - 30)}" width="1.6" height="31" fill="url(#bFill)"/>`;
    }
    inner = `<path d="${d}" fill="url(#bFill)"/>` + inner +
      `<rect x="${f(x)}" y="${f(top)}" width="${f(Math.max(2, w * .12))}" height="${f(G - top)}" fill="url(#edge)"/>` +
      windows(x, top + 6, w, G - top - 6, r(.06, .16));
    add('mid', x + w / 2, top, inner);
  }
  function mid() {
    // left cluster (behind the sea link keep lower)
    let x = 360;
    while (x < 720) { const w = r(30, 62); midTower(x, w, r(650, 745)); x += w + r(4, 22); }
    x = 880;
    while (x < 1520) {
      const w = r(32, 66);
      const tall = x > 1120 && x < 1460;
      midTower(x, w, tall ? r(590, 680) : r(660, 750));
      x += w + r(4, 20);
    }
    x = 1520; while (x < W + 30) { const w = r(30, 60); midTower(x, w, r(640, 740)); x += w + r(4, 14); }
    x = 0; while (x < 360) { const w = r(30, 58); midTower(x, w, r(720, 775)); x += w + r(10, 30); }
  }

  /* ---------- landmarks ---------- */
  function twinTowers() { // Imperial-style twins
    [[548, 36, 560], [596, 34, 546]].forEach(([x, w, top]) => {
      const d = `M${x} ${G}V${top + 36}Q${f(x + w * .25)} ${top + 6} ${x + w} ${top}V${G}Z`;
      add('mark', x + w / 2, top,
        `<path d="${d}" fill="url(#bFill)"/>` +
        `<path d="M${x + w - 2} ${top}V${top - 26}" stroke="#2a3150" stroke-width="2"/>` +
        `<rect x="${x}" y="${top + 30}" width="4" height="${G - top}" fill="url(#edge)"/>` +
        `<path d="M${x + w * .5} ${top + 18}V${G}" stroke="#ffe2b0" stroke-width=".7" opacity=".45"/>` +
        windows(x, top + 34, w, G - top - 34, .14, { sx: 4.6, warm: .6 }));
    });
  }
  function palais() { // crowned tower
    const c = 1062, o = 200;
    const d = `M${c - 30} ${G}V${338 + o}H${c - 25}V${304 + o}H${c - 20}V${278 + o}Q${c} ${246 + o} ${c + 20} ${278 + o}V${304 + o}H${c + 25}V${338 + o}H${c + 30}V${G}Z`;
    add('mark', c, 246 + o,
      `<path d="${d}" fill="url(#bFill)"/><rect x="${c - .9}" y="${214 + o}" width="1.8" height="36" fill="#2a3150"/>` +
      `<path d="M${c - 17} ${282 + o}H${c + 17}M${c - 22} ${308 + o}H${c + 22}M${c - 27} ${342 + o}H${c + 27}" stroke="#ffe0a8" stroke-width="1.1" opacity=".7"/>` +
      `<rect x="${c - 30}" y="${338 + o}" width="4" height="${G - 338 - o}" fill="url(#edge)"/>` +
      windows(c - 30, 344 + o, 60, G - 344 - o, .14, { warm: .75 }));
  }
  function antilia() { // stacked cantilever tower
    const x0 = 440; let y = G, s = '';
    const blocks = [[0, 60, 26], [-6, 66, 18], [4, 54, 30], [-8, 70, 16], [2, 58, 24], [-5, 64, 20], [5, 56, 28], [-7, 68, 18], [0, 60, 22], [3, 62, 26]];
    blocks.forEach(([o, w, h]) => {
      y -= h;
      s += `<rect x="${x0 + o}" y="${y}" width="${w}" height="${h - 3}" fill="url(#bFill)"/>`;
      s += `<rect x="${x0 + o + 3}" y="${y + h - 3}" width="${w - 6}" height="3" fill="#ffcf8a" opacity=".55"/>`;
      s += windows(x0 + o, y, w, h - 3, .1);
    });
    add('mark', x0 + 30, y, s);
  }
  function centerTower() { // the hero: crowned supertall
    const d = 'M762 840L766 330H772V232H777V168H783L785 118L793 108H797.8L799.2 34H800.8L802.2 108H807L815 118L817 168H823V232H828V330H834L838 840Z';
    let s = `<path d="${d}" fill="url(#towerFill)"/>`;
    s += `<rect x="798.4" y="112" width="3.2" height="728" fill="url(#towerGlow)" opacity=".8"/>`;
    s += `<path d="M767 330V840M833 330V840" stroke="url(#towerGlow)" stroke-width="1" opacity=".45"/>`;
    s += `<path d="M788 126H812M786 142H814M785 158H815" stroke="#fff4e0" stroke-width="1.4" opacity=".85"/>`;
    s += `<path d="M778 236H822M767 334H833" stroke="#fff0d0" stroke-width="1" opacity=".6"/>`;
    s += windows(764, 336, 72, 500, .16, { sx: 4.2, sy: 6.5, ww: 1.8, wh: 2.6, warm: .35 });
    s += windows(776, 236, 48, 90, .14, { sx: 4.2, sy: 6.5, ww: 1.8, wh: 2.6, warm: .3 });
    s += `<circle cx="800" cy="36" r="2.2" fill="#ff5a4e" class="beacon"/>`;
    add('tower', 800, 34, s);
  }
  function seaLink() {
    const px = 176; let s = '';
    s += `<path d="M164 812L171 676V560H181V676L188 812H183L177 690H175L169 812Z" fill="url(#bFill)"/>`;
    for (let i = 0; i < 9; i++) {
      const y = 572 + i * 11;
      s += `<path d="M${px} ${y}L${f(px - 30 - i * 17)} 806M${px + 2} ${y}L${f(px + 32 + i * 17)} 806" stroke="#29304f" stroke-width=".9"/>`;
    }
    s += `<rect x="-10" y="805" width="420" height="6" fill="#151a30"/>`;
    for (let x = -6; x < 410; x += 9) s += `<circle cx="${x}" cy="804" r="1.1" fill="#ffd38a" opacity=".9"/>`;
    add('fore', px, 560, s);
  }
  function gateway() {
    const x = 1322, w = 78, b = G;
    let s = `<path d="M${x} ${b}V${b - 46}H${x + 6}V${b - 58}Q${x + 9} ${b - 66} ${x + 12} ${b - 58}V${b - 50}H${x + w - 12}V${b - 58}Q${x + w - 9} ${b - 66} ${x + w - 6} ${b - 58}V${b - 46}H${x + w}V${b}Z" fill="url(#bFill)"/>`;
    s += `<path d="M${x + 27} ${b}V${b - 26}Q${x + w / 2} ${b - 44} ${x + w - 27} ${b - 26}V${b}Z" fill="#ffc27a" opacity=".75"/>`;
    s += `<path d="M${x + 22} ${b - 50}Q${x + 30} ${b - 62} ${x + 34} ${b - 50}M${x + w - 34} ${b - 50}Q${x + w - 30} ${b - 62} ${x + w - 22} ${b - 50}" fill="url(#bFill)"/>`;
    add('fore', x + w / 2, b - 66, s);
  }
  function palm(x, h, lean) {
    const top = G - h, tx = x + lean;
    let s = `<path d="M${x} ${G}Q${x + lean * .2} ${G - h * .5} ${tx} ${top}" stroke="#0b0e1b" stroke-width="2.4" fill="none"/>`;
    [[-22, 8], [-16, -4], [-6, -10], [8, -9], [18, -3], [23, 9], [-12, 12], [13, 12]].forEach(([dx, dy]) => {
      s += `<path d="M${tx} ${top}Q${f(tx + dx * .5)} ${f(top + dy * .3 - 7)} ${f(tx + dx)} ${f(top + dy)}" stroke="#0b0e1b" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    });
    return s;
  }
  function foreground() {
    let x = 400, s = '';
    while (x < W + 20) {
      const w = r(24, 70), top = r(782, 826);
      if (!(x > 1300 && x < 1410)) {
        s += `<path d="M${f(x)} ${G}V${f(top)}H${f(x + w)}V${G}Z" fill="#0c0f1d"/>` + windows(x, top, w, G - top, .14, { sx: 6, sy: 6, warm: .9 });
      }
      x += w + r(0, 6);
    }
    [430, 452, 610, 700, 722, 900, 925, 1040, 1180, 1205, 1290, 1440, 1470, 1560].forEach((px, i) => {
      s += palm(px, r(40, 64), (i % 2 ? 1 : -1) * r(3, 9));
    });
    add('fore', 900, 780, s);
  }
  function necklace() { // Marine Drive "Queen's Necklace"
    let s = '';
    for (let x = 0; x <= W; x += 7) {
      const y = G + 1 - Math.sin((x / W) * Math.PI) * 3;
      s += `<circle cx="${x}" cy="${f(y)}" r="5" fill="url(#lampGlow)"/><circle cx="${x}" cy="${f(y)}" r="1.15" fill="#ffe2a0"/>`;
    }
    return `<g class="necklace">${s}</g>`;
  }

  function water() {
    let s = `<rect x="0" y="${G}" width="${W}" height="${900 - G + 400}" fill="url(#waterFill)"/>`;
    s += `<rect x="0" y="${G}" width="${W}" height="200" fill="url(#waterSun)"/>`;
    return s;
  }
  function shimmer() {
    let s = '';
    for (let i = 0; i < 70; i++) {
      const x = r(0, W), y = r(G + 6, 900), w = r(6, 34);
      const near = 1 - Math.abs(x - 800) / 800;
      s += `<rect class="sh" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="1" fill="#ffc98a" opacity="${f(.15 + near * .45)}"/>`;
    }
    return `<g class="shimmer">${s}</g>`;
  }

  window.buildSkyline = function (svg) {
    far(); mid(); antilia(); twinTowers(); palais(); centerTower(); seaLink(); gateway(); foreground();
    const defs = `
    <defs>
      <linearGradient id="farFill" gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="${G}">
        <stop offset="0" stop-color="#7a6e9c"/><stop offset="1" stop-color="#4b4a74"/></linearGradient>
      <linearGradient id="bFill" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="${G}">
        <stop offset="0" stop-color="#3a4268"/><stop offset=".55" stop-color="#232a48"/><stop offset="1" stop-color="#11152a"/></linearGradient>
      <linearGradient id="towerFill" gradientUnits="userSpaceOnUse" x1="754" y1="0" x2="846" y2="0">
        <stop offset="0" stop-color="#2b3355"/><stop offset=".45" stop-color="#45507e"/><stop offset=".55" stop-color="#3b4570"/><stop offset="1" stop-color="#1c223c"/></linearGradient>
      <linearGradient id="towerGlow" gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="${G}">
        <stop offset="0" stop-color="#fff6e6" stop-opacity=".95"/><stop offset=".6" stop-color="#ffe7c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient>
      <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffb98a" stop-opacity=".35"/><stop offset="1" stop-color="#ffb98a" stop-opacity="0"/></linearGradient>
      <linearGradient id="waterFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2c2f52"/><stop offset=".3" stop-color="#151935"/><stop offset="1" stop-color="#090c1d"/></linearGradient>
      <radialGradient id="waterSun" cx=".5" cy="0" r=".6">
        <stop offset="0" stop-color="#f6a35a" stop-opacity=".45"/><stop offset="1" stop-color="#f6a35a" stop-opacity="0"/></radialGradient>
      <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
      <linearGradient id="reflFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="reflMask" maskUnits="userSpaceOnUse" x="0" y="${G}" width="${W}" height="400"><rect x="0" y="${G}" width="${W}" height="${900 - G}" fill="url(#reflFade)"/></mask>
      <clipPath id="above"><rect x="-50" y="-200" width="${W + 100}" height="${G + 200}"/></clipPath>
    </defs>`;
    svg.innerHTML = defs +
      water() +
      `<g mask="url(#reflMask)"><use href="#cityLayers" transform="translate(0 ${G * 2}) scale(1 -1)"/></g>` +
      shimmer() +
      `<g clip-path="url(#above)"><g id="cityLayers">${out}</g></g>` +
      necklace();

    return groups.map((g) => ({ el: svg.querySelector('#' + g.id), x: g.x, top: g.top, kind: g.kind }));
  };
})();
