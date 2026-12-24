/* Home page: builds the station pins on the floor plan and keeps the
   bilingual bits of the drawing in step with the language toggle.
   Nothing here is needed by the lab itself. */
(function () {
  'use strict';
  const SEC = window.LAB_SECTIONS || [];
  const SVG = 'http://www.w3.org/2000/svg';
  const XLINK = 'http://www.w3.org/1999/xlink';
  const plan = document.getElementById('planSvg');
  const pinLayer = document.getElementById('pins');
  const cards = document.getElementById('cards');
  if (!plan || !pinLayer) return;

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
      a.appendChild(mk('circle', { class: 'dot', r: 15 }));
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

  // each index row carries the same station number as its pin, and the
  // apparatus drawing from the plan, so the list reads like the map
  function decorate() {
    if (!cards) return;
    cards.querySelectorAll('a.card').forEach((a, i) => {
      const no = a.querySelector('.no');
      if (no) { no.textContent = String(i + 1).padStart(2, '0'); no.classList.add('disc'); }
      if (a.querySelector('.mini')) return;
      const id = (a.getAttribute('href') || '').replace(/^#\//, '');
      const src = glyphs[id];
      if (!src) return;
      const svg = mk('svg', { class: 'mini', viewBox: '-32 -24 64 50', 'aria-hidden': 'true', focusable: 'false' });
      const g = src.cloneNode(true);
      g.removeAttribute('transform');
      svg.appendChild(g);
      a.insertBefore(svg, a.querySelector('h3'));
    });
  }

  function sync() {
    const en = document.documentElement.lang === 'en';
    document.querySelectorAll('#home [data-ar]').forEach(n => {
      const v = en ? n.getAttribute('data-en') : n.getAttribute('data-ar');
      if (v != null) n.textContent = v;
    });
    plan.querySelectorAll('a.pin').forEach(a => {
      const lbl = a.querySelector('.plbl');
      const s = SEC.find(x => x.id === a.getAttribute('data-e'));
      const name = lbl ? lbl.textContent : (s ? s.title[en ? 'en' : 'ar'] : '');
      a.setAttribute('aria-label', (s ? (en ? 'Experiment ' : 'تجربة ') : '') + name);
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

  buildPins();
  sync();
  decorate();
  // the language toggle rewrites #cards and flips <html lang>; follow it
  new MutationObserver(() => { sync(); decorate(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
