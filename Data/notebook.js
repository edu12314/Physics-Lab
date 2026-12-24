(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const L = (lab, o) => lab.lang() === 'en' ? o.en : o.ar;

  /* بيانات تجربة التمدد الحراري (exp5): بتتقري من ملف التجربة لو محمّل */
  const EX5 = () => (window.LAB_DATA && window.LAB_DATA.exp5 && window.LAB_DATA.exp5.experiment) || {
    L: 610, tZero: 80, mats: [{ id: 'al', tag: 'Al', alpha: 2.4e-5 }, { id: 'cu', tag: 'Cu', alpha: 1.7e-5 }, { id: 'fe', tag: 'Fe', alpha: 1.2e-5 }]
  };
  const ex5mat = id => EX5().mats.find(m => m.id === id) || EX5().mats[0];
  const ex5dT = r => r.tz - r.T;

  const SPEC = {
    pendulum: {
      need: 6,
      tol: 0.02,
      head: { ar: ['L (سم)', 'L + r (سم)', 't₁₀ (ث)', 'T (ث)', 'T² (ث²)'], en: ['L (cm)', 'L + r (cm)', 't₁₀ (s)', 'T (s)', 'T² (s²)'] },
      sort: (a, b) => a.L - b.L,
      cells: r => [r.L, (r.L + r.r).toFixed(1), r.t.toFixed(2), (r.t / r.N).toFixed(2), Math.pow(r.t / r.N, 2).toFixed(2)],
      graphs: [{
        name: { ar: 'الجراف: T² مع L', en: 'Graph: T² against L' }, x: 'L + r (cm)', y: 'T² (s²)',
        xmax: 100, xstep: 10, ymax: 4, ystep: 0.4,
        point: r => [r.L + r.r, Math.pow(r.t / r.N, 2)],
        result: (f, lab) => { const g = 4 * Math.PI * Math.PI / (f.m * 100);
          return L(lab, { ar: 'الميل = ' + f.m.toFixed(4) + ' ث²/سم  ←  g = ' + g.toFixed(2) + ' م/ث²', en: 'Slope = ' + f.m.toFixed(4) + ' s²/cm  →  g = ' + g.toFixed(2) + ' m/s²' }); }
      }],
      key: r => r.L.toFixed(1),
      truth: r => ({ got: r.t, want: r.N * 2 * Math.PI * Math.sqrt((r.L + r.r) / 100 / 9.81), abs: 0 }),
      what: { ar: 'زمن الذبذبات', en: 'time of the oscillations' },
      label: r => 'L = ' + r.L,
      doctor: ['Data/pendulum/doctor-table.jpg', 'Data/pendulum/doctor-graph.jpg']
    },
    viscosity: {
      need: 3,
      tol: 0.08,
      head: { ar: ['r (cm)', 'r² (cm²)', 't (s)', 'w (cm/s)'], en: ['r (cm)', 'r² (cm²)', 't (s)', 'w (cm/s)'] },
      sort: (a, b) => a.ball - b.ball,
      cells: r => [(r.d / 20).toFixed(3), Math.pow(r.d / 20, 2).toFixed(3), r.t.toFixed(2), (r.s / r.t).toFixed(2)],
      graphs: [{
        name: { ar: 'الجراف: r² مع w', en: 'Graph: r² against w' }, x: 'w (cm/s)', y: 'r² (cm²)',
        xmax: 12, xstep: 1, ymax: 0.11, ystep: 0.01,
        point: r => [r.s / r.t, Math.pow(r.d / 20, 2)],
        ask: { slope: true, sym: 'η', unit: 'poise', law: 'η = 2 g (ρ₁ − ρ₂) × slope / 9', of: m => 2 * 980 * (7.7 - 1.26) * m / 9 }
      }],
      key: r => String(r.ball),
      truth: r => ({ got: 2 * 980 * (7.7 - 1.26) * Math.pow(r.d / 20, 2) / (9 * r.s / r.t), want: 13.7, abs: 0 }),
      what: { ar: 'اللزوجة η', en: 'viscosity η' },
      label: r => '#' + r.ball,
      doctor: ['Data/viscosity/doctor-paper.jpg']
    },
    capacitor: {
      need: 12,
      tol: 0.04,
      head: { ar: ['t (ث)', 'V (فولت)', 'ln V'], en: ['t (s)', 'V (volt)', 'ln V'] },
      sort: (a, b) => a.t - b.t,
      cells: r => [r.t, r.V.toFixed(2), Math.log(r.V).toFixed(2)],
      graphs: [{
        name: { ar: 'الجراف الأول: V مع t', en: 'Graph 1: V against t' }, x: 't (s)', y: 'V (volt)',
        xmax: 180, xstep: 15, ymax: 6, ystep: 1, curve: true,
        point: r => [r.t, r.V],
        ask: { sym: 'τ', unit: 's', law: '0.37 V₀', read: pts => {
          const tgt = 0.37 * pts[0][1];
          for (let i = 1; i < pts.length; i++) {
            const a = pts[i - 1], b = pts[i];
            if (a[1] > tgt && b[1] <= tgt) return a[0] + (a[1] - tgt) / (a[1] - b[1]) * (b[0] - a[0]);
          }
          return NaN;
        } }
      }, {
        name: { ar: 'الجراف التاني: ln V مع t', en: 'Graph 2: ln V against t' }, x: 't (s)', y: 'ln V',
        xmax: 180, xstep: 15, ymax: 1.8, ystep: 0.2,
        point: r => [r.t, Math.log(r.V)],
        ask: { slope: true, sym: 'τ', unit: 's', law: 'τ = −1 / slope', of: m => -1 / m }
      }],
      key: r => String(Math.round(r.t)),
      truth: r => ({ got: r.V, want: 5.26 * Math.exp(-r.t / 100), abs: 0.03 }),
      what: { ar: 'الجهد', en: 'voltage' },
      label: r => 't = ' + r.t,
      doctor: ['Data/capacitor/doctor-notebook.jpg']
    },
    exp5: {
      need: 15,
      tol: 0.03,
      head: { ar: ['الساق', 'T (°C)', '80 − T (°C)', 'ΔL (مم)', 'α (×10⁻⁵/°C)'], en: ['Rod', 'T (°C)', '80 − T (°C)', 'ΔL (mm)', 'α (×10⁻⁵/°C)'] },
      sort: (a, b) => EX5().mats.findIndex(m => m.id === a.mat) - EX5().mats.findIndex(m => m.id === b.mat) || b.T - a.T,
      cells: r => [ex5mat(r.mat).tag, r.T.toFixed(1), ex5dT(r).toFixed(1), r.dL.toFixed(2), (r.dL / (EX5().L * ex5dT(r)) * 1e5).toFixed(2)],
      graphs: [{
        name: { ar: 'الجراف: ΔL مع (80 − T)', en: 'Graph: ΔL against (80 − T)' }, x: '80 − T (°C)', y: 'ΔL (mm)',
        xmax: 40, xstep: 5, ymax: 0.8, ystep: 0.2,
        point: r => [ex5dT(r), r.dL],
        series: EX5().mats.map((m, i) => ({ only: r => r.mat === m.id, tag: m.tag, col: ['#1d1d1f', '#8c4a1b', '#1f4f8f'][i] })),
        slopeText: (s, m) => s.tag + ': α = ' + (m / EX5().L * 1e5).toFixed(2) + ' × 10⁻⁵ /°C   (slope = ' + m.toFixed(4) + ' mm/°C / ' + EX5().L + ' mm)',
        result: (f, lab) => {
          const out = ['α = slope / L'];
          f.forEach(x => {
            const m = EX5().mats.find(q => q.tag === x.tag); if (!m) return;
            const a = x.m / EX5().L;
            out.push(x.tag + ': α = ' + (a * 1e5).toFixed(2) + ' × 10⁻⁵ /°C  (accepted ' + (m.alpha * 1e5).toFixed(1) + ', error ' + (Math.abs(a - m.alpha) / m.alpha * 100).toFixed(1) + '%)');
          });
          return out.join('   •   ');
        }
      }],
      key: r => r.mat + '|' + Math.round(r.T),
      truth: r => ({ got: r.dL, want: ex5mat(r.mat).alpha * EX5().L * ex5dT(r), abs: 0.02 }),
      what: { ar: 'التمدد ΔL', en: 'expansion ΔL' },
      label: r => ex5mat(r.mat).tag + ' @ ' + r.T.toFixed(0) + '°C',
      doctor: []
    }
  };

  let lab = null, id = '', runPick = null;

  function allRows() { return lab.nb ? lab.nb.rows() : []; }
  const runsOf = rows => [...new Set(rows.map(r => r.run || 0))].sort((a, b) => a - b);
  function curRows() {
    const rows = allRows(), runs = runsOf(rows);
    const run = runs.indexOf(runPick) >= 0 ? runPick : runs[runs.length - 1];
    return rows.filter(r => (r.run || 0) === run && (id !== 'capacitor' || r.V > 0)).sort(SPEC[id].sort);
  }

  function grade(rows) {
    const s = SPEC[id], last = {};
    rows.forEach(r => { last[s.key(r)] = r; });
    const list = Object.keys(last).map(k => last[k]).sort(s.sort).map(r => {
      const v = s.truth(r), diff = Math.abs(v.got - v.want), rel = diff / v.want;
      const ok = rel <= s.tol || diff <= v.abs;
      return { r: r, got: v.got, want: v.want, err: rel * 100, score: ok ? 100 : Math.max(0, 100 - (rel - s.tol) * 500) };
    });
    const best = list.map(x => x.score).sort((a, b) => b - a).slice(0, s.need);
    return { list: list, done: Math.min(list.length, s.need), pct: Math.floor(best.reduce((a, v) => a + v, 0) / s.need) };
  }

  function fit(pts) {
    const n = pts.length; if (n < 2) return null;
    const mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
    let sxy = 0, sxx = 0; pts.forEach(p => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) * (p[0] - mx); });
    return sxx ? { m: sxy / sxx, b: my - sxy / sxx * mx } : null;
  }
  function sheet(g, rows) {
    const cv = document.createElement('canvas'); cv.className = 'nbg'; cv.width = 1000; cv.height = 1420;
    const c = cv.getContext('2d'), ml = 100, mt = 70, w = 850, h = 940;
    const X = v => ml + v / g.xmax * w, Y = v => mt + h - v / g.ymax * h;
    c.direction = 'ltr'; c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, 1000, 1420);
    const line = (x1, y1, x2, y2, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    for (let i = 0; i <= 110; i++) line(ml + i / 110 * w, mt, ml + i / 110 * w, mt + h, i % 10 ? '#f3d9bd' : '#dca878', 1);
    for (let i = 0; i <= 100; i++) line(ml, mt + h - i / 100 * h, ml + w, mt + h - i / 100 * h, i % 5 ? '#f3d9bd' : '#dca878', 1);
    line(ml, mt - 25, ml, mt + h, '#33363d', 3); line(ml, mt + h, ml + w + 25, mt + h, '#33363d', 3);
    const hand = n => n + 'px "Segoe Print", "Comic Sans MS", cursive';
    c.fillStyle = '#33363d'; c.font = hand(22); c.textAlign = 'center';
    for (let v = 0; v <= g.xmax; v += g.xstep) c.fillText(v, X(v), mt + h + 30);
    c.textAlign = 'right'; for (let i = 1; i <= Math.round(g.ymax / g.ystep); i++) c.fillText(String(+(i * g.ystep).toFixed(3)), ml - 10, Y(i * g.ystep) + 7);
    c.fillText(g.x, ml + w, mt + h + 64); c.textAlign = 'left'; c.fillText(g.y, 20, 34);
    const fits = [];
    let ty = mt + h + 115;
    g.series.forEach((s, n) => {
      const pts = rows.filter(s.only).map(g.point);
      pts.forEach(p => { c.strokeStyle = s.col; c.lineWidth = 2; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 9, 0, 7); c.stroke(); c.fillStyle = s.col; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 3, 0, 7); c.fill(); });
      if (pts.length < 2) return;
      const m = pts.reduce((a, p) => a + p[0] * p[1], 0) / pts.reduce((a, p) => a + p[0] * p[0], 0);
      fits.push({ tag: s.tag, m: m });
      const top = Math.min(g.xmax, g.ymax / m);
      line(X(0), Y(0), X(top), Y(m * top), s.col, 2.5);
      const v1 = 3 + n * 0.5, v2 = v1 + 4, i1 = v1 / m, i2 = v2 / m;
      c.setLineDash([8, 6]); line(X(i1), Y(v1), X(i2), Y(v1), s.col, 2); line(X(i2), Y(v1), X(i2), Y(v2), s.col, 2); c.setLineDash([]);
      c.fillStyle = s.col; c.textAlign = 'center'; c.font = hand(24); c.fillText(s.tag, X(top) - 4, Y(m * top) - 14);
      c.textAlign = 'left'; c.font = hand(25);
      c.fillText(g.slopeText ? g.slopeText(s, m) : s.tag + ' = ΔV / ΔI = (' + v2 + ' − ' + v1 + ') / ((' + i2.toFixed(1) + ' − ' + i1.toFixed(1) + ') × 10⁻³) = ' + (m * 1000).toFixed(1) + ' Ω', 40, ty); ty += 55;
    });
    return { canvas: cv, text: fits.length ? g.result(fits, lab) : L(lab, { ar: 'سجّل قراءتين على الأقل لكل توصيلة.', en: 'Record at least two readings per circuit.' }) };
  }
  const num = v => parseFloat(String(v === undefined ? '' : v).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[٫,]/g, '.').replace('−', '-'));
  const saved = () => { try { return JSON.parse(localStorage.getItem('lab_slope_' + id)) || {}; } catch (e) { return {}; } };
  const store = (n, a) => { const all = saved(); all[n] = a; try { localStorage.setItem('lab_slope_' + id, JSON.stringify(all)); } catch (e) {} };
  const near = (v, ref, tol) => Math.abs(v - ref) <= Math.abs(ref) * tol;

  function solve(g, rows, a) {
    const pts = rows.map(g.point), f = fit(pts), q = g.ask;
    const want = q.read ? (pts.length > 1 ? q.read(pts) : NaN) : f ? q.of(f.m) : NaN;
    const m = num(a.m), res = num(a.res);
    return { f: f, want: want, m: m, res: res, mOk: !!f && near(m, f.m, 0.05), resOk: isFinite(want) && near(res, want, 0.07) };
  }

  function verdict(g, rows, a, reveal) {
    const q = g.ask, v = solve(g, rows, a), mark = ok => ok ? ' ✓' : ' ✗', iso = x => '\u2066' + x + '\u2069', out = [];
    if (!v.f || !isFinite(v.want)) return L(lab, q.read ? { ar: 'كمّل القراءات لحد ما الجهد ينزل عن 0.37 V₀.', en: 'Keep recording until V falls below 0.37 V₀.' } : { ar: 'سجّل قراءتين على الأقل.', en: 'Record at least two readings.' });
    if (q.slope) {
      if (isFinite(v.m)) out.push(L(lab, { ar: 'الميل = ', en: 'Slope = ' }) + iso(v.m) + mark(v.mOk) + (reveal && !v.mOk ? ' (' + L(lab, { ar: 'الصح ', en: 'correct ' }) + v.f.m.toPrecision(3) + ')' : ''));
      else out.push(L(lab, { ar: 'لسه ما حسبتش الميل', en: 'Slope not calculated yet' }) + (reveal ? ' (' + L(lab, { ar: 'الصح ', en: 'correct ' }) + v.f.m.toPrecision(3) + ')' : ''));
    }
    if (isFinite(v.res)) out.push(q.sym + ' = ' + v.res + ' ' + q.unit + mark(v.resOk) + (reveal && !v.resOk ? ' (' + L(lab, { ar: 'الصح ', en: 'correct ' }) + v.want.toFixed(1) + ')' : ''));
    else out.push(L(lab, { ar: 'لسه ما حسبتش ', en: 'Not calculated yet: ' }) + q.sym + (reveal ? ' (' + L(lab, { ar: 'الصح ', en: 'correct ' }) + v.want.toFixed(1) + ' ' + q.unit + ')' : ''));
    return out.join('  —  ');
  }

  function worksheet(g, rows, n) {
    const q = g.ask, a = saved()[n] || {}, box = el('div', 'nbask'), out = el('div', 'gres'), pts = rows.map(g.point);
    let canvas = paper(g, rows, a).canvas;
    const field = (k, label) => '<label><span dir="ltr">' + label + '</span><input data-k="' + k + '" type="text" inputmode="decimal" dir="ltr" autocomplete="off"></label>';
    const help = q.slope ? L(lab, { ar: 'خد نقطتين من على الخط، احسب الميل = <bdi dir="ltr">(y₂ − y₁) ÷ (x₂ − x₁)</bdi>، وبعدين هات ', en: 'Take two points on the line, find slope = (y₂ − y₁) ÷ (x₂ − x₁), then get ' }) + '<bdi dir="ltr">' + q.law + '</bdi>'
      : L(lab, { ar: 'احسب 0.37 V₀ واقرا من الجراف الزمن اللي الجهد بيوصل فيه للقيمة دي، هو ده τ.', en: 'Work out 0.37 V₀ and read from the graph the time at which V reaches it. That is τ.' }) + (pts.length ? ' <bdi dir="ltr">V₀ = ' + pts[0][1].toFixed(2) + ' V</bdi>' : '');
    box.innerHTML = '<p>' + help + '</p>' + (q.slope ? '<div class="nbf" dir="ltr">' + field('x1', 'x₁') + field('y1', 'y₁') + field('x2', 'x₂') + field('y2', 'y₂') + '</div>' : '') +
      '<div class="nbf" dir="ltr">' + (q.slope ? field('m', 'slope') : '') + field('res', q.sym + ' (' + q.unit + ')') + '</div>';
    box.querySelectorAll('input').forEach(i => {
      i.value = a[i.dataset.k] || '';
      i.oninput = () => { a[i.dataset.k] = i.value.trim(); store(n, a); out.textContent = ''; };
    });
    const check = el('button', 'btn', L(lab, { ar: 'اتأكد من الحساب', en: 'Check my work' })); check.type = 'button';
    check.onclick = () => { const next = paper(g, rows, a).canvas; canvas.replaceWith(next); canvas = next; out.textContent = verdict(g, rows, a, false); };
    box.append(check, out);
    return [canvas, box];
  }

  function paper(g, rows, mine) {
    if (g.series) return sheet(g, rows);
    const cv = document.createElement('canvas'); cv.className = 'nbg'; cv.width = 1200; cv.height = 800;
    const c = cv.getContext('2d'), ml = 90, mr = 30, mt = 40, mb = 80, w = 1200 - ml - mr, h = 800 - mt - mb;
    const pts = (g.only ? rows.filter(g.only) : rows).map(g.point);
    const xmax = Math.max(g.xmax, Math.ceil(Math.max(0, ...pts.map(p => p[0])) / g.xstep) * g.xstep);
    const ymax = Math.max(g.ymax, Math.ceil(Math.max(0, ...pts.map(p => p[1])) / g.ystep) * g.ystep);
    const X = v => ml + v / xmax * w, Y = v => mt + h - v / ymax * h;
    c.direction = 'ltr'; c.fillStyle = '#fdfcf7'; c.fillRect(0, 0, 1200, 800);
    const nx = Math.round(xmax / g.xstep), ny = Math.round(ymax / g.ystep);
    const line = (x1, y1, x2, y2, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    for (let i = 0; i <= nx * 5; i++) { const x = ml + i / (nx * 5) * w; line(x, mt, x, mt + h, i % 5 ? '#d9ead9' : '#9fc7a5', 1); }
    for (let i = 0; i <= ny * 5; i++) { const y = mt + h - i / (ny * 5) * h; line(ml, y, ml + w, y, i % 5 ? '#d9ead9' : '#9fc7a5', 1); }
    line(ml, mt - 12, ml, mt + h, '#1c2230', 3); line(ml, mt + h, ml + w + 12, mt + h, '#1c2230', 3);
    c.fillStyle = '#1c2230'; c.font = '24px sans-serif'; c.textAlign = 'center';
    for (let i = 0; i <= nx; i++) c.fillText(String(+(i * g.xstep).toFixed(3)), X(i * g.xstep), mt + h + 30);
    c.textAlign = 'right';
    for (let i = 0; i <= ny; i++) c.fillText(String(+(i * g.ystep).toFixed(3)), ml - 10, Y(i * g.ystep) + 8);
    c.font = '700 28px sans-serif'; c.textAlign = 'right'; c.fillText(g.x, ml + w, mt + h + 68);
    c.textAlign = 'left'; c.fillText(g.y, ml + 12, mt - 12);
    const f = fit(pts);
    c.save(); c.beginPath(); c.rect(ml, mt, w, h); c.clip();
    if (g.curve && pts.length > 1) {
      c.strokeStyle = '#1f4f8f'; c.lineWidth = 3; c.beginPath();
      pts.forEach((p, i) => { if (i) c.lineTo(X(p[0]), Y(p[1])); else c.moveTo(X(p[0]), Y(p[1])); }); c.stroke();
    } else if (f) line(X(0), Y(f.b), X(xmax), Y(f.m * xmax + f.b), '#1f4f8f', 3);
    const P = mine ? ['x1', 'y1', 'x2', 'y2'].map(k => num(mine[k])) : [];
    if (P.length && P.every(isFinite)) {
      c.strokeStyle = c.fillStyle = '#b0321f'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath();
      c.moveTo(X(P[0]), Y(P[1])); c.lineTo(X(P[2]), Y(P[1])); c.lineTo(X(P[2]), Y(P[3])); c.stroke(); c.setLineDash([]);
      [[P[0], P[1]], [P[2], P[3]]].forEach(p => { c.beginPath(); c.arc(X(p[0]), Y(p[1]), 7, 0, 7); c.fill(); });
    }
    c.restore();
    pts.forEach(p => { c.strokeStyle = '#1c2230'; c.lineWidth = 3; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 10, 0, 7); c.stroke(); c.fillStyle = '#1c2230'; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 3, 0, 7); c.fill(); });
    if (g.ask) return { canvas: cv, text: '' };
    return { canvas: cv, text: f ? g.result(f, lab, pts) : L(lab, { ar: 'سجّل قراءتين على الأقل.', en: 'Record at least two readings.' }) };
  }

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
  function table(rows, onDelete) {
    const s = SPEC[id], head = L(lab, s.head);
    const wrap = el('div', 'tw');
    let h = '<table class="nbt" dir="ltr"><tr>' + head.map(c => '<th>' + c + '</th>').join('') + (onDelete ? '<th></th>' : '') + '</tr>';
    rows.forEach((r, i) => { h += '<tr>' + s.cells(r).map(c => '<td>' + c + '</td>').join('') + (onDelete ? '<td><button type="button" data-i="' + i + '" aria-label="delete">✕</button></td>' : '') + '</tr>'; });
    for (let i = rows.length; i < s.need; i++) h += '<tr>' + head.map(() => '<td>&nbsp;</td>').join('') + (onDelete ? '<td></td>' : '') + '</tr>';
    wrap.innerHTML = h + '</table>';
    if (onDelete) wrap.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) onDelete(rows[+b.dataset.i]); });
    return wrap;
  }

  function change(next) {
    const old = allRows().slice();
    lab.nb.set(next); open(0);
    lab.undo(() => { lab.nb.set(old.concat(allRows().filter(r => !old.includes(r)))); open(0); });
  }

  function open(page) {
    if (!SPEC[id] || !lab.nb) return;
    const s = SPEC[id], rows = curRows(), runs = runsOf(allRows()), root = el('div', 'nbook');
    const tabs = el('div', 'nbtabs'), body = el('div', 'nbpage');
    [{ ar: 'صفحة الجدول', en: 'Table page' }].concat(s.graphs.map(g => g.name)).forEach((n, i) => {
      const b = el('button', 'btn' + (i === page ? ' main' : ''), L(lab, n)); b.type = 'button'; b.onclick = () => open(i); tabs.appendChild(b);
    });
    root.append(tabs, body);
    if (runs.length > 1) {
      const sel = el('select', 'nbrun', runs.map((r, i) => '<option value="' + r + '">' + L(lab, { ar: 'محاولة ', en: 'Run ' }) + (i + 1) + '</option>').join(''));
      sel.value = rows.length ? rows[0].run : runs[runs.length - 1];
      sel.onchange = () => { runPick = +sel.value; open(page); }; body.appendChild(sel);
    }
    const gr = page > 0 ? s.graphs[page - 1] : null;
    if (!gr) {
      body.appendChild(table(rows, r => change(allRows().filter(x => x !== r))));
      if (rows.length) {
        const clr = el('button', 'btn', L(lab, { ar: 'امسح الصفحة', en: 'Clear page' })); clr.type = 'button';
        clr.onclick = () => change(allRows().filter(r => rows.indexOf(r) < 0)); body.appendChild(clr);
      }
    } else if (gr.ask) body.append(...worksheet(gr, rows, page - 1));
    else { const d = paper(gr, rows); body.append(d.canvas, el('div', 'gres', d.text)); }
    const fin = el('button', 'btn main nbfin', L(lab, { ar: 'خلصت، صحّحلي', en: 'Done, mark my work' })); fin.type = 'button';
    fin.onclick = finish; root.appendChild(fin);
    lab.modal(L(lab, { ar: 'كشكولي', en: 'My notebook' }), root);
  }

  function finish() {
    const s = SPEC[id], rows = curRows(), g = grade(rows), root = el('div', 'nbook');
    const msg = g.pct >= 85 ? { ar: 'برافو، كسبت! 🎉', en: 'Well done, you won! 🎉' }
      : g.done < s.need ? { ar: 'لسه القراءات ناقصة', en: 'Some readings are still missing' }
      : { ar: 'راجع القراءات اللي باللون الأحمر وجرّب تاني', en: 'Check the readings in red and try again' };
    root.appendChild(el('div', 'nbscore' + (g.pct >= 85 ? ' win' : ''), '<b dir="ltr">' + g.pct + '%</b><span>' + L(lab, msg) + '</span><small>' +
      L(lab, { ar: 'القراءات: ' + g.done + ' من ' + s.need + '. التصحيح على ' + s.what.ar + ' المحسوب من قانون الفيزياء.', en: 'Readings: ' + g.done + ' of ' + s.need + '. Marked on the ' + s.what.en + ' calculated from the physics law.' }) + '</small>'));
    if (g.list.length) {
      const d = el('details', '', '<summary>' + L(lab, { ar: 'تصحيح كل قراءة', en: 'Marking of each reading' }) + '</summary>');
      d.open = g.pct < 85;
      d.appendChild(el('div', 'tw', '<table dir="ltr"><tr><th></th><th>' + L(lab, { ar: 'قراءتك', en: 'Yours' }) + '</th><th>' + L(lab, { ar: 'الصح', en: 'Correct' }) + '</th><th>' + L(lab, { ar: 'الفرق', en: 'Diff' }) + '</th></tr>' +
        g.list.map(x => '<tr class="' + (x.score < 100 ? 'bad' : 'good') + '"><td>' + s.label(x.r) + '</td><td>' + x.got.toFixed(2) + '</td><td>' + x.want.toFixed(2) + '</td><td>' + x.err.toFixed(1) + '%</td></tr>').join('') + '</table>'));
      root.appendChild(d);
    }
    const two = el('div', 'nbtwo'), mine = el('section'), doc = el('section');
    mine.appendChild(el('h3', '', L(lab, { ar: 'كشكولك', en: 'Your notebook' })));
    mine.appendChild(table(rows));
    s.graphs.forEach((gr, n) => { const a = saved()[n] || {}, d = paper(gr, rows, a), note = el('p'); note.textContent = gr.ask ? verdict(gr, rows, a, true) : d.text; mine.append(el('h4', '', L(lab, gr.name)), d.canvas, note); });
    doc.appendChild(el('h3', '', L(lab, { ar: 'كشكول الدكتور', en: "The doctor's notebook" })));
    if (s.doctor && s.doctor.length) s.doctor.forEach(src => { const i = el('img'); i.src = src; i.alt = ''; doc.appendChild(i); });
    else doc.appendChild(el('p', '', L(lab, { ar: 'صور كشكول الدكتور للتجربة دي لسه ما اتضافتش.', en: "The doctor's notebook pages for this experiment are not added yet." })));
    two.append(mine, doc); root.appendChild(two);
    const row = el('div', 'row'), back = el('button', 'btn', L(lab, { ar: 'ارجع للمعمل', en: 'Back to the lab' })), out = el('button', 'btn main', L(lab, { ar: 'اطلع من المعمل', en: 'Leave the lab' }));
    back.type = out.type = 'button';
    back.onclick = () => { $('#modal').hidden = true; };
    out.onclick = () => { $('#modal').hidden = true; location.hash = '#/'; };
    row.append(back, out); root.appendChild(row);
    lab.modal(L(lab, { ar: 'نتيجتك', en: 'Your result' }), root);
    $('.mbox').classList.add('wide'); $('.mbox').scrollTop = 0;
  }

  const POS = { x: -1.24, z: 0.62 };
  function build(engine, section) {
    lab = engine; id = section; runPick = null;
    if (!SPEC[id]) return;
    const T = lab.THREE, std = lab.std;
    const wood = std(0x9a6b3f, { roughness: 0.6 }), leg = std(0x30363a, { roughness: 0.4, metalness: 0.5 });
    lab.box(0.36, 0.04, 0.46, wood, POS.x, 0.88, POS.z);
    [[-0.15, -0.2], [0.15, -0.2], [-0.15, 0.2], [0.15, 0.2]].forEach(p => lab.box(0.04, 0.86, 0.04, leg, POS.x + p[0], 0.43, POS.z + p[1]));
    lab.colliders.push({ x0: POS.x - 0.18, x1: POS.x + 0.18, z0: POS.z - 0.23, z1: POS.z + 0.23 });
    const cover = lab.tex(256, 340, (c, w, h) => {
      c.fillStyle = '#1f4f8f'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fdfcf7'; c.fillRect(34, 60, w - 68, 110);
      c.fillStyle = '#1c2230'; c.textAlign = 'center'; c.font = '700 44px Tahoma, sans-serif'; c.fillText('كشكولي', w / 2, 112);
      c.font = '600 28px sans-serif'; c.fillText('My notebook', w / 2, 152);
    });
    const side = std(0xf4f1e6), top = new T.MeshStandardMaterial({ map: cover, roughness: 0.7 });
    const book = new T.Mesh(new T.BoxGeometry(0.21, 0.022, 0.28), [side, side, top, side, side, side]);
    book.position.set(POS.x, 0.912, POS.z); book.rotation.y = 0.12; book.castShadow = book.receiveShadow = true; lab.root.add(book);
    lab.addPickable({ mesh: book, name: { ar: 'كشكولي (الجدول والجراف)', en: 'My notebook (table and graphs)' }, dist: 4, click: () => open(0) });
  }

  document.addEventListener('click', e => {
    if (!e.target.closest('#backBtn') || !lab || !lab.nb || !SPEC[id] || !curRows().length) return;
    e.preventDefault(); e.stopPropagation(); finish();
  }, true);

  const css = document.createElement('style');
  css.textContent =
    '#lab .modal{z-index:31}.mbox.wide{width:min(1100px,100%)}' +
    '.nbtabs{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}' +
    '.nbpage>*{margin-bottom:10px}' +
    '.mbodytxt .nbook canvas.nbg{width:100%;height:auto;aspect-ratio:3/2}' +
    '.mbodytxt .nbt td{height:2.3em}' +
    '.nbfin{margin-top:8px}' +
    '.nbask p{margin:0 0 8px}.nbf{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:6px;margin-bottom:8px}' +
    '.nbf label{display:grid;gap:2px;text-align:center}.nbf input{width:100%;min-width:0;padding:6px;text-align:center;border:1.5px solid var(--ink);background:var(--paper3)}' +
    '.nbscore{display:grid;justify-items:center;gap:2px;text-align:center;padding:12px;border:1.5px solid var(--ink);background:var(--paper3);margin-bottom:10px}' +
    '.nbscore b{font-size:3rem;line-height:1.1;color:var(--red)}.nbscore.win b{color:#1d7a3f}.nbscore span{font-weight:700;font-size:1.15rem}' +
    '.mbodytxt tr.bad td{color:var(--red);font-weight:700}' +
    '.nbtwo{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start;margin:10px 0}' +
    '.nbtwo>section{min-width:0}' +
    '@media (max-width:720px){.nbtwo{grid-template-columns:1fr}}';
  document.head.appendChild(css);
  document.addEventListener('DOMContentLoaded', () => {
    const t = $('#mTitle'); if (t) new MutationObserver(() => $('.mbox').classList.remove('wide')).observe(t, { childList: true });
  });

  window.LAB_NOTEBOOK = {
    station: { id: 'noteView', label: { ar: 'كشكولي', en: 'Notebook' }, pos: { x: POS.x, z: 1.2, yaw: 0, pitch: -0.95 } },
    build: build, open: () => open(0), grade: rows => grade(rows), spec: SPEC
  };
})();
