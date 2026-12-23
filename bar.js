(function () {
  if (!window.matchMedia('(pointer:coarse)').matches) return;
  const $ = s => document.querySelector(s);
  const hud = $('.hud'), panel = $('#panel');
  const bar = document.createElement('div');
  bar.className = 'tbar'; bar.hidden = true; hud.appendChild(bar);
  const P = id => panel.querySelector('#' + id);
  const T = (ar, en) => document.documentElement.lang === 'en' ? en : ar;
  let kind = '', more = false, el = {};

  const btn = (act, txt, cls) => '<button type="button" data-a="' + act + '" class="' + (cls || '') + '">' + txt + '</button>';
  function build() {
    const cap = kind.startsWith('cap');
    bar.innerHTML =
      '<div class="tmain">' +
        (cap ? btn('bSup', '', 'go') : btn('bS1', T('ابدأ', 'Start'), 'go') + btn('bS2', T('وقّف', 'Stop'))) +
        '<div class="tclock"><b></b><small></small></div>' +
        (cap ? btn('bRec', T('سجّل', 'Record'), 'go') : btn('bS3', T('صفّر', 'Reset')) + btn('bAdd', T('سجّل', 'Record'), 'go')) +
        btn('more', '⋯') +
      '</div>' +
      (cap ? '<div class="trow">' + btn('meter', '') + '</div>' : '') +
      (cap ? '<div class="trow man">' + btn('bS1', T('ابدأ', 'Start')) + btn('bS2', T('وقّف', 'Stop')) + btn('bS3', T('صفّر', 'Reset')) + '</div>'
        : '<div class="trow len"><span>L</span><input type="range" data-r="Lr" step="0.5" aria-label="L"><output></output></div>' +
          '<div class="trow run">' + btn('a-', '−') + '<output class="ang"></output>' + btn('a+', '+') + btn('bRel', T('اسحب وسيب', 'Release'), 'go') + btn('bStop', T('وقّف الكرة', 'Stop bob')) + '</div>') +
      '<div class="trow extra">' +
        btn('Aut', T('ساعة أوتوماتيك', 'Auto clock')) +
        (cap ? btn('bRes', T('فك الشحنة', 'Reset circuit')) : btn('sSpd', '') + btn('nOsc', '')) +
      '</div>';
    const q = s => bar.querySelector(s);
    el = { clock: q('.tclock b'), note: q('.tclock small'), sup: q('[data-a=bSup]'), man: q('.man'), len: q('.len'), run: q('.run'), extra: q('.extra'),
      meter: q('[data-a=meter]'), range: q('[data-r]'), lOut: q('.len output'), ang: q('.ang'), aut: q('[data-a=Aut]'), spd: q('[data-a=sSpd]'), n: q('[data-a=nOsc]') };
  }

  const fire = (node, type) => node.dispatchEvent(new Event(type, { bubbles: true }));
  bar.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'more') more = !more;
    else if (a === 'meter') { const E = window.LabEngine; if (E.at('meterView')) E.goTo('table'); else { E.goTo('meterView'); E.zoom = 1.7; } }
    else if (a === 'a-' || a === 'a+') { const r = P('Ar'); r.value = +r.value + (a === 'a+' ? 1 : -1); fire(r, 'input'); }
    else if (a === 'sSpd') { const s = P('sSpd'); s.selectedIndex = (s.selectedIndex + 1) % s.options.length; fire(s, 'change'); }
    else if (a === 'nOsc') { const n = P('Nin'); n.value = +n.value >= 30 ? 5 : +n.value + 5; }
    else if (P(a)) P(a).click();
    sync();
  });
  bar.addEventListener('input', e => { if (!e.target.dataset.r) return; const r = P('Lr'); r.value = e.target.value; fire(r, 'input'); sync(); });

  const set = (node, t) => { if (node && node.textContent !== t) node.textContent = t; };
  function sync() {
    const cap = P('bSup'), pend = P('Lr');
    const open = !$('#lab').hidden && !panel.hidden && (cap || pend) && $('#check').classList.contains('closed') && $('#modal').hidden;
    bar.hidden = !open; hud.classList.toggle('hasbar', !!open);
    if (!open) return;
    const k = (cap ? 'cap' : 'pend') + document.documentElement.lang;
    if (k !== kind) { kind = k; build(); }
    el.aut.classList.toggle('on', P('Aut').checked);
    el.extra.hidden = !more;
    if (cap) {
      set(el.clock, P('clk').textContent); set(el.note, P('stat').textContent);
      set(el.sup, P('bSup').textContent);
      set(el.meter, window.LabEngine.at('meterView') ? T('🪑 ارجع اقعد', '🪑 Back to my seat') : T('🔍 اقرا الملتيميتر', '🔍 Read the multimeter'));
      el.man.hidden = P('Aut').checked;
    } else {
      const running = !P('pRun').hidden;
      el.len.hidden = P('pLen').hidden; el.run.hidden = !running;
      bar.querySelector('.tmain').hidden = !running;
      set(el.clock, P('swd').textContent); set(el.note, T('ذبذبات ', 'Swings ') + P('nOsc').textContent);
      if (el.range !== document.activeElement) { el.range.min = pend.min; el.range.max = pend.max; el.range.value = pend.value; }
      set(el.lOut, (+pend.value).toFixed(1) + ' cm');
      set(el.ang, P('Ar').value + '°');
      set(el.spd, T('السرعة ', 'Speed ') + P('sSpd').options[P('sSpd').selectedIndex].text);
      set(el.n, 'N = ' + P('Nin').value);
    }
  }
  setInterval(sync, 100);
})();
