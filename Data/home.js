/* Home page: builds the station pins on the floor plan, the six station
   plates with their running apparatus, and the scroll life of the sheet.
   The drawings are SVG; the motion is CSS in home.css. Nothing here is
   needed by the lab itself. */
(function () {
  'use strict';
  const SEC = window.LAB_SECTIONS || [];
  const SVG = 'http://www.w3.org/2000/svg';
  const XLINK = 'http://www.w3.org/1999/xlink';
  const root = document.documentElement;
  const plan = document.getElementById('planSvg');
  const planFig = document.getElementById('planFig');
  const pinLayer = document.getElementById('pins');
  const cards = document.getElementById('cards');
  if (!plan || !pinLayer) return;

  const en = () => document.documentElement.lang === 'en';

  // station positions on the 720x460 plan (pin centre, in viewBox units)
  const AT = {
    pendulum: [104, 152], capacitor: [200, 152],
    viscosity: [338, 152], ohm: [434, 152],
    exp5: [140, 344], kirchhoff: [264, 344]
  };
  // short plan labels, kept apart from the long card titles
  const SHORT = {
    pendulum: { ar: 'البندول', en: 'PENDULUM' },
    capacitor: { ar: 'المكثف', en: 'CAPACITOR' },
    viscosity: { ar: 'اللزوجة', en: 'VISCOSITY' },
    ohm: { ar: 'أوم', en: 'OHM' },
    exp5: { ar: 'التمدد', en: 'EXPANSION' },
    kirchhoff: { ar: 'كيرشوف', en: 'KIRCHHOFF' }
  };

  const mk = (tag, attrs) => {
    const n = document.createElementNS(SVG, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  const glyphs = {};
  plan.querySelectorAll('g.gl').forEach(g => { glyphs[g.getAttribute('data-e')] = g; });

  function buildPins() {
    if (pinLayer.childNodes.length) return;
    SEC.forEach((s, i) => {
      const at = AT[s.id];
      if (!at) return;
      const short = SHORT[s.id] || { ar: s.title.ar, en: s.title.en };
      const a = mk('a', {
        class: 'pin', href: '#/' + s.id, 'data-e': s.id,
        transform: 'translate(' + at[0] + ',' + at[1] + ')'
      });
      a.setAttributeNS(XLINK, 'xlink:href', '#/' + s.id);
      a.appendChild(mk('circle', { class: 'halo', r: 34 }));
      const ring = mk('circle', { class: 'pring', r: 15 });
      ring.style.animationDelay = (-i * 0.6).toFixed(2) + 's';
      a.appendChild(ring);
      const dot = mk('circle', { class: 'dot', r: 15 });
      dot.style.animationDelay = (-i * 0.6).toFixed(2) + 's';
      a.appendChild(dot);
      const num = mk('text', { class: 'pn', 'text-anchor': 'middle', dy: '4.6' });
      num.textContent = String(i + 1);
      a.appendChild(num);
      const lbl = mk('text', { class: 'plbl', 'text-anchor': 'middle', y: 31 });
      lbl.setAttribute('data-ar', short.ar);
      lbl.setAttribute('data-en', short.en);
      a.appendChild(lbl);
      pinLayer.appendChild(a);
    });
  }

  /* ==========================================================
     The station plates: one big drawing per station, drawn in
     the same cream-on-ink line style as the plan.
     ========================================================== */
  const f = n => Math.round(n * 10) / 10;

  // a horizontal resistor zigzag
  function zig(x1, x2, y, teeth, amp) {
    const n = teeth * 2, step = (x2 - x1) / n;
    let d = 'M' + x1 + ' ' + y;
    for (let i = 1; i <= n; i++) d += 'L' + f(x1 + step * i) + ' ' + (i % 2 ? y - amp : y + amp);
    return d + 'L' + x2 + ' ' + y;
  }
  // a vertical resistor zigzag
  function zigv(x, y1, y2, teeth, amp) {
    const n = teeth * 2, step = (y2 - y1) / n;
    let d = 'M' + x + ' ' + y1;
    for (let i = 1; i <= n; i++) d += 'L' + (i % 2 ? x - amp : x + amp) + ' ' + f(y1 + step * i);
    return d + 'L' + x + ' ' + y2;
  }
  // An instrument face: round body, an arc scale with ticks above a pivot
  // set low in the face, a few numbers on the scale, the unit it reads in,
  // and a needle swinging from that pivot. A circle with a hand out of the
  // middle reads as a clock, so the pivot is never at the centre.
  function gauge(cx, cy, r, cls, unit, nums) {
    const px = cx, py = cy + r * 0.56;      // the pivot, low in the face
    const R = r * 0.9, A = 56;              // scale radius and half sweep
    const P = (a, d) => [px + Math.sin(a * Math.PI / 180) * d, py - Math.cos(a * Math.PI / 180) * d];
    const e0 = P(-A, R), e1 = P(A, R);
    let s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
      '<path class="thin" d="M' + f(e0[0]) + ' ' + f(e0[1]) + 'A' + f(R) + ' ' + f(R) + ' 0 0 1 ' + f(e1[0]) + ' ' + f(e1[1]) + '"/>';
    for (let i = 0; i <= 10; i++) {
      const a = -A + i * (2 * A / 10), big = i % 5 === 0;
      const p1 = P(a, R), p2 = P(a, R - (big ? 8 : 4.5));
      s += '<path class="thin" d="M' + f(p1[0]) + ' ' + f(p1[1]) + 'L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
    }
    [-A, 0, A].forEach(function (a, i) {
      const p = P(a, R + 7);
      s += '<text class="lbl" x="' + f(p[0]) + '" y="' + f(p[1] + 2.4) + '" text-anchor="middle">' + nums[i] + '</text>';
    });
    s += '<text class="lbl unit" x="' + cx + '" y="' + f(cy + r * 0.9) + '" text-anchor="middle">' + unit + '</text>';
    s += '<g class="dial2 ' + (cls || '') + '"><path class="r" d="M' + f(px - 3) + ' ' + f(py) + 'H' + f(px + 3) +
      'M' + f(px) + ' ' + f(py) + 'V' + f(py - R * 0.84) + '"/></g>' +
      '<circle class="piv" cx="' + f(px) + '" cy="' + f(py) + '" r="2.3"/>';
    return s;
  }
  // an angle scale on the arc, in degrees, for the pendulum's swing
  function angleScale(px, py, R, A) {
    const P = (a, d) => [px + Math.sin(a * Math.PI / 180) * d, py + Math.cos(a * Math.PI / 180) * d];
    const e0 = P(-A, R), e1 = P(A, R);
    let s = '<path class="thin" d="M' + f(e0[0]) + ' ' + f(e0[1]) + 'A' + f(R) + ' ' + f(R) + ' 0 0 1 ' + f(e1[0]) + ' ' + f(e1[1]) + '"/>';
    for (let i = 0; i <= 8; i++) {
      const a = -A + i * (2 * A / 8), big = i % 4 === 0;
      const p1 = P(a, R), p2 = P(a, R - (big ? 15 : 8));
      s += '<path class="thin" d="M' + f(p1[0]) + ' ' + f(p1[1]) + 'L' + f(p2[0]) + ' ' + f(p2[1]) + '"/>';
    }
    const l = P(-(A + 2), R - 30), rr = P(A + 2, R - 30);
    s += '<text class="lbl" x="' + f(l[0]) + '" y="' + f(l[1]) + '" text-anchor="end">\u2212' + A + '\u00b0</text>' +
      '<text class="lbl" x="' + f(rr[0]) + '" y="' + f(rr[1]) + '" text-anchor="start">+' + A + '\u00b0</text>';
    return s;
  }
  // a cell (battery) on a vertical wire at x
  function cellV(x, y) {
    return '<path d="M' + (x - 15) + ' ' + (y - 7) + 'H' + (x + 15) + 'M' + (x - 8) + ' ' + (y + 6) + 'H' + (x + 8) + '"/>';
  }

  const SCENES = {
    pendulum: () =>
      '<path class="gr" d="M12 214H408"/>' +
      '<path d="M120 214V44"/><path d="M98 214H146"/><path class="thin" d="M120 198l-18 16M120 198l18 16"/>' +
      '<path d="M110 44H276"/><circle class="fill" cx="276" cy="44" r="3.6"/>' +
      angleScale(276, 44, 96, 20) +
      '<g class="sw2"><path d="M276 44V156"/><circle class="fill" cx="276" cy="156" r="13"/></g>',

    capacitor: () =>
      '<path class="gr" d="M12 214H408"/>' +
      '<path d="M54 118V58H150"/><path class="thin" d="' + zig(150, 230, 58, 4, 9) + '"/>' +
      '<path d="M230 58H366V112"/><path d="M366 128V196H54V130"/>' +
      '<path d="M39 118H69M46 130H62"/>' +
      '<path d="M338 112H394M338 128H394"/>' +
      '<rect class="fld" x="344" y="114" width="44" height="12"/>' +
      '<path class="thin" d="M210 85V58M210 169V196"/>' +
      gauge(210, 127, 42, '', '\u03bcA', ['0', '2', '4']) +
      '<path class="fl" d="M54 118V58H150"/><path class="fl" d="M230 58H366V112"/>' +
      '<path class="fl" d="M366 128V196H54V130"/>',

    viscosity: () =>
      '<path class="gr" d="M12 214H408"/>' +
      '<path class="liq" d="M161 62H249V186Q249 203 205 203Q161 203 161 186Z"/>' +
      '<path d="M160 24V186Q160 204 205 204Q250 204 250 186V24"/>' +
      '<path d="M160 62H250"/>' +
      '<path class="thin" d="M160 84h11M160 108h11M160 132h11M160 156h11M160 180h11"/>' +
      '<path class="r thin dash" d="M150 84H262M150 176H262"/>' +
      '<circle class="fill ball2" cx="182" cy="84" r="9"/>' +
      '<circle class="fill ball2 b2" cx="205" cy="84" r="9"/>' +
      '<circle class="fill ball2 b3" cx="228" cy="84" r="9"/>' +
      '<path d="M318 102H310Q300 102 300 124Q300 146 310 146H318"/>' +
      '<path class="thin" d="M324 112V136"/>' +
      '<circle class="thin" cx="331" cy="124" r="5.4"/>' +
      '<path class="thin" d="M340 124H336"/>' +
      '<rect class="thin" x="340" y="110" width="26" height="28" rx="2"/>' +
      '<path class="thin" d="M347 110v9M354 110v9M361 110v9"/>' +
      '<path class="thin" d="M366 124H390"/>' +
      '<path class="thin" d="M372 124v-7M380 124v-7"/>' +
      '<text class="lbl unit" x="378" y="150" text-anchor="middle">mm</text>',

    ohm: () =>
      '<path class="gr" d="M12 214H408"/>' +
      '<path d="M54 118V58H200"/><path class="thin" d="' + zig(200, 276, 58, 4, 9) + '"/>' +
      '<path d="M276 58H300V83"/><path d="M300 171V196H54V130"/>' +
      '<path d="M39 118H69M46 130H62"/>' +
      '<path class="thin" d="M120 114V58M120 186V196"/>' +
      gauge(120, 150, 34, '', 'A', ['0', '1', '2']) +
      gauge(346, 127, 44, '', 'V', ['0', '2', '4']) +
      '<path class="fl" d="M54 118V58H200"/><path class="fl" d="M276 58H300V83"/>' +
      '<path class="fl" d="M300 171V196H54V130"/>' +
      '<path class="thin" d="M300 58H346V83"/>',

    exp5: () =>
      '<path class="gr" d="M12 214H408"/>' +
      '<path class="thin" d="M86 120h13v32H86zM150 120h13v32h-13z"/>' +
      '<path d="M112 116H208V160H112Z"/><path class="thin" d="M112 160V190H74M208 116V90H250"/>' +
      '<path class="stm" d="M146 110q7-11 0-21t0-21"/><path class="stm s2" d="M172 110q7-11 0-21t0-21"/>' +
      '<g class="rodg"><rect class="bar" x="70" y="132" width="180" height="12" rx="2"/><path d="M250 138H296"/></g>' +
      '<path class="thin" d="M296 138H302"/>' +
      gauge(344, 138, 42, '', 'mm', ['0', '5', '10']) +
      '<path d="M40 96V188"/><circle cx="40" cy="200" r="12"/>' +
      '<rect class="r col" x="36" y="150" width="8" height="42"/>' +
      '<path class="thin" d="M40 108h8M40 132h8M40 156h8M40 180h8"/>',

    kirchhoff: () =>
      '<path class="gr" d="M12 214H408"/>' +
      '<path d="M54 56H366V196H54Z"/><path d="M210 56V196"/>' +
      '<path class="thin" d="' + zig(96, 166, 56, 4, 8) + '"/>' +
      '<path class="thin" d="' + zig(254, 324, 56, 4, 8) + '"/>' +
      '<path class="thin" d="' + zigv(210, 110, 160, 4, 8) + '"/>' +
      '<path d="M112 184V208M124 190V202"/>' +
      '<path class="fl" d="M54 56H210V196H54Z"/>' +
      '<path class="fl" d="M210 56H366V196H210Z"/>' +
      '<circle class="jn" cx="210" cy="56" r="5"/>' +
      '<circle class="jn j2" cx="210" cy="196" r="5"/>'
  };

  // the line under each drawing and the reading it gives
  const X = {
    pendulum: {
      res: 'g', resL: { ar: 'عجلة الجاذبية', en: 'gravity' },
      run: { ar: '6 أطوال × 10 ذبذبات', en: '6 lengths × 10 swings' },
      cap: { ar: 'بيتحرك ذهاب ورجوع', en: 'swinging' }, fx: 'T = 2π√(L/g)'
    },
    capacitor: {
      res: 'τ', resL: { ar: 'ثابت الزمن', en: 'time constant' },
      run: { ar: '1000µF خلال 100kΩ', en: '1000µF through 100kΩ' },
      cap: { ar: 'بيشحن ويفرغ', en: 'charging and discharging' }, fx: 'V = V₀e⁻ᵗ⁄τ'
    },
    viscosity: {
      res: 'η', resL: { ar: 'معامل اللزوجة', en: 'viscosity' },
      run: { ar: '3 كور في جلسرين', en: '3 balls in glycerin' },
      cap: { ar: 'الكورة بتنزل بسرعة ثابتة', en: 'ball falls at steady speed' }, fx: 'η = 2r²(ρ−σ)g/9v'
    },
    ohm: {
      res: 'R', resL: { ar: 'المقاومة', en: 'resistance' },
      run: { ar: '3 توصيلات · منحنى V–I', en: '3 set-ups · V–I line' },
      cap: { ar: 'المؤشر بيتحرك مع الجهد', en: 'needle follows the voltage' }, fx: 'V = IR'
    },
    exp5: {
      res: 'α', resL: { ar: 'معامل التمدد', en: 'expansion' },
      run: { ar: 'ساق 61 سم حتى 85°C', en: '61 cm rod to 85°C' },
      cap: { ar: 'القضيب بيتمدد والعداد بيلف', en: 'rod extends, gauge counts' }, fx: 'ΔL = αLΔT'
    },
    kirchhoff: {
      res: 'KVL·KCL', resL: { ar: 'تحقق من القانونين', en: 'verify both laws' },
      run: { ar: '3 مقاومات 100Ω', en: 'three 100Ω resistors' },
      cap: { ar: 'التيار بيلف الدايرة', en: 'current round the loop' }, fx: 'Σ I = 0 · Σ V = 0'
    }
  };

  function decorate() {
    if (!cards) return;
    const english = en();
    cards.querySelectorAll('.card').forEach((a, i) => {
      const no = a.querySelector('.no');
      if (no) { no.textContent = String(i + 1).padStart(2, '0'); }
      if (a.querySelector('.art')) return;
      const id = (a.getAttribute('href') || '').replace(/^#\//, '');
      const x = X[id], scene = SCENES[id];
      if (!scene) return;
      const art = document.createElement('div');
      art.className = 'art';
      art.setAttribute('data-e', id);
      art.innerHTML = '<svg class="scene" viewBox="0 0 420 240" aria-hidden="true" focusable="false">' + scene() + '</svg>' +
        '<span class="artno">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="artcap">' + x.cap[english ? 'en' : 'ar'] + '</span>' +
        '<span class="artfx">' + x.fx + '</span>';
      a.insertBefore(art, a.firstChild);
      const h3 = a.querySelector('h3');
      if (h3) {
        const chip = document.createElement('span');
        chip.className = 'res';
        chip.innerHTML = '<b>' + x.res + '</b><i>' + x.resL[english ? 'en' : 'ar'] + '</i>';
        h3.parentNode.insertBefore(chip, h3.nextSibling);
      }
      const p = a.querySelector('p');
      if (p) {
        const run = document.createElement('span');
        run.className = 'run';
        run.textContent = x.run[english ? 'en' : 'ar'];
        p.parentNode.insertBefore(run, p.nextSibling);
      }
    });
  }

  function sync() {
    const english = en();
    document.querySelectorAll('#home [data-ar]').forEach(n => {
      const v = english ? n.getAttribute('data-en') : n.getAttribute('data-ar');
      if (v != null) n.textContent = v;
    });
    plan.querySelectorAll('a.pin').forEach(a => {
      const lbl = a.querySelector('.plbl');
      const s = SEC.find(x => x.id === a.getAttribute('data-e'));
      const name = lbl ? lbl.textContent : (s ? s.title[english ? 'en' : 'ar'] : '');
      a.setAttribute('aria-label', (s ? (english ? 'Experiment ' : 'تجربة ') : '') + name);
    });
  }

  const hot = (id, on) => {
    document.querySelectorAll('.pin[data-e="' + id + '"], #cards .card[href="#/' + id + '"]')
      .forEach(n => n.classList.toggle('hot', on));
  };
  ['pointerover', 'focusin'].forEach(t => {
    cards && cards.addEventListener(t, e => { const a = e.target.closest('a.card'); if (a) hot(a.getAttribute('href').replace(/^#\//, ''), true); });
    pinLayer.addEventListener(t, e => { const a = e.target.closest('a.pin'); if (a) hot(a.getAttribute('data-e'), true); });
  });
  ['pointerout', 'focusout'].forEach(t => {
    cards && cards.addEventListener(t, e => { const a = e.target.closest('a.card'); if (a) hot(a.getAttribute('href').replace(/^#\//, ''), false); });
    pinLayer.addEventListener(t, e => { const a = e.target.closest('a.pin'); if (a) hot(a.getAttribute('data-e'), false); });
  });

  /* ------------------------------------------------------------------
     Motion. html.mo switches the CSS animation on; with it off (reduced
     motion, or a browser without the observers below) the sheet is the
     still drawing and everything is visible.
     ------------------------------------------------------------------ */
  const RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const HAS_IO = 'IntersectionObserver' in window;
  let motion = !(RM && RM.matches);

  const REVEAL = '.hero .kicker,.hero h1,.hero #hSub,.hero .herocta,.hero .stats,.hero .tblock,.sechead,.slead,.plan,.othersheets,.brief';
  let rvIO = null, liveIO = null, focusIO = null;

  const onScreen = el => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    return r.top < vh * 0.92 && r.bottom > 0;
  };

  // once it has arrived, drop the reveal class so hover transforms work again
  function settle(el) {
    setTimeout(() => { el.classList.remove('rv'); el.style.removeProperty('--i'); }, 1500);
  }

  function mark(el, i) {
    if (el.classList.contains('rv') || el.classList.contains('in')) return;
    if (!motion || !HAS_IO || onScreen(el)) { el.classList.add('in'); return; }
    el.style.setProperty('--i', String(i || 0));
    el.classList.add('rv');
    rvIO.observe(el);
  }

  function reveal() {
    if (!HAS_IO) { document.querySelectorAll(REVEAL + ',#cards .card').forEach(n => n.classList.add('in')); return; }
    if (!rvIO) {
      rvIO = new IntersectionObserver(es => {
        es.forEach(e => {
          if (!e.isIntersecting) return;
          rvIO.unobserve(e.target);
          e.target.classList.add('in');
          settle(e.target);
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.05 });
      liveIO = new IntersectionObserver(es => {
        es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting));
      }, { rootMargin: '140px 0px' });
      focusIO = new IntersectionObserver(es => {
        es.forEach(e => {
          if (!e.isIntersecting) return;
          const id = (e.target.getAttribute('href') || '').replace(/^#\//, '');
          plan.querySelectorAll('a.pin').forEach(a => a.classList.toggle('cur', a.getAttribute('data-e') === id));
        });
      }, { rootMargin: '-46% 0px -46% 0px' });
    }
    document.querySelectorAll(REVEAL).forEach(n => mark(n, 0));
    document.querySelectorAll('#cards .card').forEach((n, i) => {
      mark(n, i % 3);
      liveIO.observe(n);
      if (n.tagName === 'A') focusIO.observe(n);
    });
  }

  // the plan only animates while it is on screen, and draws itself once
  let planIO = null;
  function watchPlan() {
    if (!HAS_IO) { planFig.classList.add('is-live', 'drawn'); return; }
    if (planIO) planIO.disconnect();
    planIO = new IntersectionObserver(es => {
      es.forEach(e => {
        planFig.classList.toggle('is-live', e.isIntersecting);
        if (e.isIntersecting) planFig.classList.add('drawn');
      });
    }, { rootMargin: '120px 0px' });
    planIO.observe(planFig);
  }

  /* ---- scroll: the plan sweeps as it passes, the bar fills ---- */
  let planTop = 0, planH = 1, docH = 1, lastSp = -1, lastP = -1, pending = false;
  const barEl = document.querySelector('#home .hprog i');
  const planSvgEl = document.getElementById('planSvg');
  const scanEl = document.querySelector('#home .plan .pscan');
  const homeEl = document.getElementById('home');

  function measure() {
    const vh = window.innerHeight || 1;
    const r = planFig.getBoundingClientRect();
    planTop = r.top + (window.pageYOffset || 0);
    planH = r.height || 1;
    docH = Math.max(1, (root.scrollHeight || 1) - vh);
  }

  function tick() {
    pending = false;
    const y = window.pageYOffset || 0;
    const p = Math.min(1, Math.max(0, y / docH));
    // write transforms straight onto the two elements that move: a custom
    // property on the root would restyle the whole page on every scroll frame
    if (Math.abs(p - lastP) > 0.002) { lastP = p; if (barEl) barEl.style.transform = 'scaleX(' + p.toFixed(3) + ')'; }
    if (homeEl) homeEl.classList.toggle('scrolled', y > 8);
    if (!motion) return;
    const sp = Math.min(1, Math.max(0, (y + window.innerHeight - planTop) / (planH + window.innerHeight)));
    if (Math.abs(sp - lastSp) > 0.004) {
      lastSp = sp;
      if (planSvgEl) planSvgEl.style.transform = 'translateY(' + ((sp - 0.5) * -12).toFixed(2) + 'px) scale(1.015)';
      if (scanEl) scanEl.style.transform = 'translateY(' + (sp * 1560).toFixed(1) + '%)';
    }
  }

  let scrollIdle = 0;
  function onScroll() {
    if (!pending) { pending = true; requestAnimationFrame(tick); }
    if (!motion) return;
    planFig.classList.add('scrolling');
    clearTimeout(scrollIdle);
    scrollIdle = setTimeout(() => planFig.classList.remove('scrolling'), 220);
  }

  let queued = false;
  function refresh() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      decorate();
      reveal();
      measure();
      tick();
    });
  }

  function setMotion(on) {
    motion = on;
    root.classList.toggle('mo', motion);
    if (!motion) {
      document.querySelectorAll('.rv').forEach(n => { n.classList.add('in'); n.classList.remove('rv'); });
      lastSp = -1;
      if (planSvgEl) planSvgEl.style.transform = 'translateY(0) scale(1.015)';
      if (scanEl) scanEl.style.transform = 'translateY(780%)';
    }
    refresh();
  }

  /* ---- theme: light is the ground, dark is there if he asks for it ---- */
  const themeBtn = document.getElementById('hTheme');
  function paintTheme() {
    if (!themeBtn) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? '\u2600' : '\u263E';
    themeBtn.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
    themeBtn.title = dark ? 'Light mode' : 'Dark mode';
  }
  // the header's own tool cluster is built by the shell, so join it
  const tools = document.querySelector('.htop .apptools');
  if (tools && themeBtn && themeBtn.parentNode !== tools) tools.appendChild(themeBtn);
  paintTheme();
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('lab.theme', next); } catch (e) {}
    paintTheme();
    measure(); tick();
  });

  /* ---- the ticker only runs while it is on screen ---- */
  const ticker = document.querySelector('.ticker');
  if (ticker && 'IntersectionObserver' in window) {
    const tickIO = new IntersectionObserver(es => {
      es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting));
    }, { rootMargin: '80px 0px' });
    tickIO.observe(ticker);
  } else if (ticker) {
    ticker.classList.add('vis');
  }

  /* ---- nothing runs while the tab is in the background ---- */
  const onVis = () => root.classList.toggle('paused', !!document.hidden);
  onVis();
  document.addEventListener('visibilitychange', onVis);

  /* ---- the numbers in the stats strip count up once, when they arrive ---- */
  function countUp(el) {
    const to = parseFloat(el.getAttribute('data-n'));
    if (!isFinite(to)) return;
    if (!motion) { el.textContent = String(to); return; }
    const t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    const step = now => {
      const k = Math.min(1, ((now || Date.now()) - t0) / 900);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  }
  const nums = Array.prototype.slice.call(document.querySelectorAll('.stats b[data-n]'));
  if (nums.length && HAS_IO) {
    const numIO = new IntersectionObserver(es => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        numIO.unobserve(e.target);
        countUp(e.target);
      });
    }, { threshold: 0.6 });
    nums.forEach(n => numIO.observe(n));
  } else if (nums.length) {
    nums.forEach(n => countUp(n));
  }

  buildPins();
  sync();
  decorate();
  watchPlan();
  refresh();
  setMotion(motion);

  // the hero button walks down to the stations
  const go = document.getElementById('hGo');
  if (go) go.addEventListener('click', () => {
    const t = document.getElementById('stations');
    if (t) t.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); tick(); }, { passive: true });
  window.addEventListener('load', refresh);
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(document.body);
  if (RM && RM.addEventListener) RM.addEventListener('change', e => setMotion(!e.matches));

  // the language toggle rewrites #cards and flips <html lang>; follow it.
  // the cards are also rebuilt when the visitor comes back from the lab.
  new MutationObserver(() => { sync(); refresh(); })
    .observe(root, { attributes: true, attributeFilter: ['lang'] });
  if (cards) new MutationObserver(refresh).observe(cards, { childList: true });
})();
