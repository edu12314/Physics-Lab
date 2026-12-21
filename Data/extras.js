/* ملف المشروع: الأمان + اختبار + تقرير التجربة */
(function () {
  const Q = {   /* السؤال، الاختيارات (الأول هو الصح دايمًا وبيتلخبطوا في العرض)، السبب */
    pendulum: [
      ['الزمن الدوري للبندول البسيط بيعتمد على', ['طول الخيط', 'كتلة الكرة', 'لون الكرة'], 'T = 2π√(L/g) ومفيهاش كتلة.'],
      ['لو الطول زاد 4 مرات، الزمن الدوري', ['يتضاعف', 'يزيد 4 مرات', 'يقل للنص'], 'T يتناسب مع الجذر التربيعي للطول.'],
      ['ليه بنقيس زمن 10 ذبذبات مش واحدة؟', ['عشان نقلل نسبة خطأ التوقيت', 'عشان g تزيد', 'عشان السعة تثبت'], 'خطأ رد الفعل بيتقسم على 10.'],
      ['ميل الخط بين T² و L يساوي', ['4π²/g', 'g/4π²', '2π/g'], 'T² = (4π²/g) L'],
      ['زاوية الإزاحة لازم تكون', ['صغيرة', 'كبيرة جدًا', 'تسعين درجة'], 'القانون مبني على تقريب الزوايا الصغيرة.']],
    capacitor: [
      ['ثابت الزمن τ يساوي', ['R × C', 'R ÷ C', 'C ÷ R'], 'τ = RC'],
      ['قيمة τ لمقاومة 1MΩ ومكثف 100µF', ['100 ثانية', '10 ثواني', '1000 ثانية'], '10⁶ × 10⁻⁴ = 100'],
      ['بعد زمن τ من التفريغ يتبقى من الجهد حوالي', ['37%', '63%', '50%'], 'e⁻¹ ≈ 0.37'],
      ['رسم ln V مع الزمن شكله', ['خط مستقيم ميله سالب', 'منحنى صاعد', 'خط أفقي'], 'ln V = ln V₀ − t/τ'],
      ['المكثف الإلكتروليتي لازم', ['نراعي قطبيته', 'نوصله بأي اتجاه', 'نسخنه قبل الاستخدام'], 'عكس القطبية ممكن يتلفه.']]
  };
  const SAFE = ['اتأكد إن المصدر مقفول قبل التوصيل أو الفك.', 'راعي قطبية المكثف (الموجب مع الموجب).', 'متلمسش الأطراف المكشوفة والمصدر شغال.', 'ثبّت حامل البندول كويس وابعد وشك عن مسار الكرة.', 'ممنوع الأكل والشرب في المعمل.', 'اعرف مكان طفاية الحريق، ورتّب مكانك بعد التجربة.'];
  const ERR = { pendulum: ['زمن رد الفعل عند تشغيل وإيقاف الساعة.', 'خطأ قراءة المسطرة.', 'زاوية إزاحة كبيرة.', 'مقاومة الهواء.'],
    capacitor: ['زمن رد الفعل عند أخذ القراءة.', 'سماحية قيمة المقاومة والمكثف.', 'المقاومة الداخلية للملتيميتر.', 'تيار التسريب في المكثف.'] };
  const cur = () => Object.keys(Q).find(k => location.hash.includes(k));
  const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ar = v => v && v.ar !== undefined ? v.ar : v || '';
  const list = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const slope = p => { const n = p.length, mx = p.reduce((s, q) => s + q[0], 0) / n, my = p.reduce((s, q) => s + q[1], 0) / n;
    return p.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0) / p.reduce((s, q) => s + (q[0] - mx) ** 2, 0); };
  const ov = document.createElement('div'); ov.className = 'xov'; ov.hidden = true; ov.dir = 'rtl';
  ov.innerHTML = '<div class="xbox"><div class="xhead"><button data-t="safe">الأمان</button><button data-t="quiz">اختبر نفسك</button><button data-t="report">التقرير</button><button data-t="x" aria-label="إغلاق">×</button></div><div class="xbody"></div></div>';
  document.body.appendChild(ov);
  const body = ov.querySelector('.xbody');
  ov.addEventListener('keydown', e => e.stopPropagation());
  const views = {
    safe() { body.innerHTML = '<h3>قواعد الأمان في المعمل</h3>' + list(SAFE); },
    quiz() {
      const qs = Q[cur()]; let done = 0, score = 0;
      body.innerHTML = '<h3>اختبر نفسك</h3><p class="xs"></p>';
      qs.forEach(([q, opts, why], i) => {
        const d = document.createElement('div'); d.innerHTML = '<p><b>' + (i + 1) + '. ' + q + '؟</b></p>';
        opts.map((t, j) => [t, j]).sort(() => Math.random() - 0.5).forEach(([t, j]) => {
          const b = document.createElement('button'); b.className = 'xopt'; b.textContent = t;
          b.onclick = () => {
            if (d.dataset.done) return; d.dataset.done = 1; done++; if (!j) score++;
            b.classList.add(j ? 'no' : 'ok'); d.insertAdjacentHTML('beforeend', '<p>' + (j ? 'الصح: ' + opts[0] + '. ' : 'برافو. ') + why + '</p>');
            body.querySelector('.xs').textContent = 'درجتك: ' + score + ' من ' + done;
            if (done === qs.length) set('lab_quiz_' + cur(), score + ' / ' + done);
          };
          d.appendChild(b);
        });
        body.appendChild(d);
      });
    },
    report() {
      body.innerHTML = '<h3>تقرير التجربة</h3><label>اسم الطالب<input id="xn"></label><label>الاستنتاج بأسلوبك<textarea id="xc" rows="3"></textarea></label><button class="xopt" id="xd">نزّل التقرير</button><p>افتح الملف اللي نزل، واطبعه أو احفظه PDF من المتصفح.</p>';
      const id = cur(), n = body.querySelector('#xn'), c = body.querySelector('#xc');
      n.value = get('lab_name'); c.value = get('lab_concl_' + id);
      n.oninput = () => set('lab_name', n.value); c.oninput = () => set('lab_concl_' + id, c.value);
      body.querySelector('#xd').onclick = () => {
        const D = (window.LAB_DATA || {})[id] || {};
        let rows = []; try { rows = JSON.parse(get('lab_rows_' + id) || '[]'); } catch (e) {}
        const pend = id === 'pendulum';
        if (!pend && rows.length) { const last = Math.max(...rows.map(r => r.run)); rows = rows.filter(r => r.run === last).sort((a, b) => a.t - b.t); }
        const head = pend ? ['L (cm)', 'r (cm)', 'زمن الذبذبات (s)', 'عددها', 'T (s)'] : ['t (s)', 'V (volt)', 'ln V'];
        const cells = rows.map(r => pend ? [r.L, r.r, r.t, r.N, (r.t / r.N).toFixed(3)] : [r.t, r.V, r.V > 0 ? Math.log(r.V).toFixed(3) : '-']);
        const pts = pend ? rows.map(r => [(r.L + r.r) / 100, (r.t / r.N) ** 2]) : rows.filter(r => r.V > 0).map(r => [r.t, Math.log(r.V)]);
        let res = 'القراءات مش كفاية لحساب النتيجة (محتاج قراءتين على الأقل).';
        if (pts.length > 1) { const m = slope(pts), v = pend ? 4 * Math.PI ** 2 / m : -1 / m, ref = pend ? 9.81 : 100;
          if (isFinite(v)) res = (pend ? 'g = ' + v.toFixed(2) + ' m/s²' : 'τ = ' + v.toFixed(1) + ' s') + ' ، نسبة الخطأ ' + (Math.abs(v - ref) / ref * 100).toFixed(1) + '%'; }
        const tr = (a, t) => '<tr>' + a.map(x => '<' + t + '>' + x + '</' + t + '>').join('') + '</tr>';
        const html = '<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><title>تقرير</title><style>body{font-family:Tahoma;max-width:720px;margin:24px auto;padding:0 16px;line-height:1.8}table{width:100%;border-collapse:collapse;text-align:center}td,th{border:1px solid #444;padding:4px}</style>' +
          '<h1>' + ar(D.title) + '</h1><p>الطالب: ' + esc(n.value) + ' | التاريخ: ' + new Date().toLocaleDateString('ar-EG') + '</p><h2>الهدف</h2><p>' + ar(D.goal) + '</p><h2>النظرية</h2>' + [].concat(ar(D.theory)).map(p => '<p>' + p + '</p>').join('') +
          '<h2>القراءات</h2><table>' + tr(head, 'th') + cells.map(a => tr(a, 'td')).join('') + '</table><h2>النتيجة</h2><p>' + res + '</p><h2>مصادر الخطأ</h2>' + list(ERR[id]) +
          '<h2>الأمان</h2>' + list(SAFE) + '<h2>الاستنتاج</h2><p>' + esc(c.value) + '</p><p>درجة الاختبار: ' + (get('lab_quiz_' + id) || 'لم يُحل') + '</p></html>';
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'report-' + id + '.html'; a.click();
      };
    }
  };
  ov.querySelector('.xhead').onclick = e => { const t = e.target.dataset.t; if (!t) return; if (t === 'x') ov.hidden = true; else views[t](); };
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'pill'; btn.textContent = '📋 ملف التجربة';
  btn.onclick = () => { if (!cur()) return; ov.hidden = false; views.safe(); };
  document.getElementById('more').prepend(btn);
  window.addEventListener('hashchange', () => { ov.hidden = true; });
})();
