(function () {
  const en = () => document.documentElement.lang === 'en';
  const T = (a, e) => en() ? e : a;
  const pick = v => v && v.ar !== undefined ? (en() ? v.en : v.ar) : v || '';
  const Q = {
    pendulum: { ar: [
      ['الزمن الدوري للبندول البسيط بيعتمد على', ['طول الخيط', 'كتلة الكرة', 'لون الكرة'], 'T = 2π√(L/g) ومفيهاش كتلة.'],
      ['لو الطول زاد 4 مرات، الزمن الدوري', ['يتضاعف', 'يزيد 4 مرات', 'يقل للنص'], 'T يتناسب مع الجذر التربيعي للطول.'],
      ['ليه بنقيس زمن 10 ذبذبات مش واحدة؟', ['عشان نقلل نسبة خطأ التوقيت', 'عشان g تزيد', 'عشان السعة تثبت'], 'خطأ رد الفعل بيتقسم على 10.'],
      ['ميل الخط بين T² و L يساوي', ['4π²/g', 'g/4π²', '2π/g'], 'T² = (4π²/g) L'],
      ['زاوية الإزاحة لازم تكون', ['صغيرة', 'كبيرة جدًا', 'تسعين درجة'], 'القانون مبني على تقريب الزوايا الصغيرة.']], en: [
      ['The period of a simple pendulum depends on', ['The string length', 'The bob mass', 'The bob colour'], 'T = 2π√(L/g) has no mass in it.'],
      ['If the length becomes 4 times longer, the period', ['Doubles', 'Becomes 4 times longer', 'Halves'], 'T is proportional to the square root of L.'],
      ['Why do we time 10 oscillations, not one?', ['To reduce the timing error', 'To increase g', 'To keep the amplitude fixed'], 'The reaction error is divided by 10.'],
      ['The slope of T² against L equals', ['4π²/g', 'g/4π²', '2π/g'], 'T² = (4π²/g) L'],
      ['The release angle should be', ['Small', 'Very large', 'Ninety degrees'], 'The law uses the small angle approximation.']] },
    viscosity: { ar: [
      ['السرعة الحدّية معناها', ['الكورة نازلة بسرعة ثابتة', 'الكورة واقفة', 'السرعة بتزيد باستمرار'], 'القوى متزنة فمفيش عجلة.'],
      ['لو الجلسرين برد، اللزوجة', ['تزيد', 'تقل', 'تفضل ثابتة'], 'السائل بيتقل في البرد.'],
      ['لو نصف القطر اتضاعف، السرعة الحدّية', ['تزيد 4 مرات', 'تتضاعف', 'تقل للنص'], 'w تتناسب مع r².'],
      ['عشان تجيب r بالسنتي من قراءة المايكروميتر بالملّي', ['تقسم على 2 وعلى 10', 'تضرب في 2', 'تربّع على طول'], 'القطر ضعف نصف القطر، والسنتي 10 ملّي.']], en: [
      ['Terminal velocity means', ['The ball falls at a constant speed', 'The ball is at rest', 'The speed keeps increasing'], 'The forces balance, so there is no acceleration.'],
      ['If glycerin gets colder, its viscosity', ['Increases', 'Decreases', 'Stays the same'], 'The liquid gets thicker in the cold.'],
      ['If the radius doubles, the terminal velocity', ['Becomes 4 times larger', 'Doubles', 'Halves'], 'w is proportional to r².'],
      ['To get r in cm from a micrometer reading in mm, you', ['Divide by 2 and by 10', 'Multiply by 2', 'Square it directly'], 'The diameter is twice the radius and 1 cm is 10 mm.']] },
    capacitor: { ar: [
      ['ثابت الزمن τ يساوي', ['R × C', 'R ÷ C', 'C ÷ R'], 'τ = RC'],
      ['قيمة τ لمقاومة 1MΩ ومكثف 100µF', ['100 ثانية', '10 ثواني', '1000 ثانية'], '10⁶ × 10⁻⁴ = 100'],
      ['بعد زمن τ من التفريغ يتبقى من الجهد حوالي', ['37%', '63%', '50%'], 'e⁻¹ ≈ 0.37'],
      ['رسم ln V مع الزمن شكله', ['خط مستقيم ميله سالب', 'منحنى صاعد', 'خط أفقي'], 'ln V = ln V₀ − t/τ'],
      ['المكثف الإلكتروليتي لازم', ['نراعي قطبيته', 'نوصله بأي اتجاه', 'نسخنه قبل الاستخدام'], 'عكس القطبية ممكن يتلفه.']], en: [
      ['The time constant τ equals', ['R × C', 'R ÷ C', 'C ÷ R'], 'τ = RC'],
      ['τ for a 1MΩ resistor and a 100µF capacitor', ['100 s', '10 s', '1000 s'], '10⁶ × 10⁻⁴ = 100'],
      ['After one τ of discharge the voltage left is about', ['37%', '63%', '50%'], 'e⁻¹ ≈ 0.37'],
      ['ln V against time is', ['A straight line with negative slope', 'A rising curve', 'A horizontal line'], 'ln V = ln V₀ − t/τ'],
      ['With an electrolytic capacitor you must', ['Respect its polarity', 'Connect it either way', 'Heat it first'], 'Reversed polarity can damage it.']] },
    ohm: { ar: [
      ['قانون أوم هو', ['V = I × R', 'V = I ÷ R', 'V = R ÷ I'], 'الجهد يتناسب طرديًا مع التيار.'],
      ['ميل الخط بين V و I يساوي', ['المقاومة R', 'مقلوب المقاومة', 'القدرة'], 'V = R I'],
      ['المقاومة المكافئة لمقاومتين توالي', ['R₁ + R₂', 'R₁R₂/(R₁+R₂)', 'R₁ − R₂'], 'في التوالي المقاومات بتتجمع.'],
      ['المقاومة المكافئة للتوازي بتكون', ['أصغر من أصغر مقاومة', 'أكبر من أكبر مقاومة', 'مجموع المقاومتين'], 'التوازي بيفتح مسار زيادة للتيار.']], en: [
      ["Ohm's law is", ['V = I × R', 'V = I ÷ R', 'V = R ÷ I'], 'Voltage is proportional to current.'],
      ['The slope of V against I equals', ['The resistance R', '1 / R', 'The power'], 'V = R I'],
      ['Two resistors in series are equivalent to', ['R₁ + R₂', 'R₁R₂/(R₁+R₂)', 'R₁ − R₂'], 'Series resistances add.'],
      ['A parallel combination is', ['Smaller than the smallest resistor', 'Larger than the largest resistor', 'The sum of both'], 'Parallel gives the current an extra path.']] },
    exp5: { ar: [
      ['الفرق الحراري في طريقة التصفير بيتقاس من', ['80°C وإنت نازل', 'درجة حرارة الغرفة 20°C', '85°C'], 'الساعة بتتصفّر عند 80°C فالانكماش بيتقاس من 80°C.'],
      ['ليه بنقفل السخّان قبل القراءات؟', ['عشان القراءة تثبت ومفيش بخار جديد', 'عشان الساق تبرد بسرعة', 'عشان الساعة تشتغل'], 'البخار بيفضل يحرك الساعة والقراءة مش بتستقر.'],
      ['α = ΔL ÷ (L × ΔT): لو ΔT زاد والقراءة هي هي، يبقى α', ['أقل', 'أكبر', 'زي ما هي'], 'α ثابت للمعدن، فلو ΔT كبر في المقام الناتج يقل.'],
      ['وحدات L لازم تبقى', ['زي وحدات ΔL', 'أي وحدة', 'بالسنتيمتر بس'], 'لو ΔL بالمليمتر يبقى L بالمليمتر: 61 سم = 610 مم.'],
      ['ميل خط ΔL مع (80 − T) بيساوي', ['α × L', 'α ÷ L', 'α'], 'ΔL = α L (80 − T) فالميل = α L.']], en: [
      ['In the zeroing method the temperature difference is measured from', ['80°C on the way down', 'Room temperature, 20°C', '85°C'], 'The gauge is zeroed at 80°C, so the contraction is measured from 80°C.'],
      ['Why switch the heater off before reading?', ['So the reading settles and no fresh steam moves the gauge', 'To cool the rod faster', 'To start the gauge'], 'Steam keeps moving the gauge and the reading never settles.'],
      ['α = ΔL / (L × ΔT): if ΔT grows with the same reading, α is', ['Smaller', 'Larger', 'The same'], 'α is fixed for a metal, so a larger ΔT in the denominator gives a smaller result.'],
      ['L must be in', ['The same unit as ΔL', 'Any unit', 'Centimetres only'], 'If ΔL is in mm then L is in mm: 61 cm = 610 mm.'],
      ['The slope of ΔL against (80 − T) equals', ['α × L', 'α ÷ L', 'α'], 'ΔL = α L (80 − T), so the slope is α L.']] }
  };
  const SAFE = () => T(['اتأكد إن المصدر مقفول قبل التوصيل أو الفك.', 'راعي قطبية المكثف (الموجب مع الموجب).', 'متلمسش الأطراف المكشوفة والمصدر شغال.', 'ثبّت حامل البندول كويس وابعد وشك عن مسار الكرة.', 'ممنوع الأكل والشرب في المعمل.', 'اعرف مكان طفاية الحريق، ورتّب مكانك بعد التجربة.'],
    ['Make sure the supply is off before connecting or disconnecting.', 'Respect capacitor polarity.', 'Do not touch bare terminals while the supply is on.', 'Clamp the pendulum stand firmly and keep your face away from the bob.', 'No food or drink in the lab.', 'Know where the fire extinguisher is and tidy up afterwards.']);
  const ERR = { viscosity: { ar: ['زمن رد الفعل عند تشغيل وإيقاف الساعة.', 'خطأ قراءة المايكروميتر.', 'تغير درجة حرارة الجلسرين.', 'تأثير جدار الأنبوبة على الكورة.'], en: ['Reaction time on the stopwatch.', 'Micrometer reading error.', 'Change in glycerin temperature.', 'Effect of the tube wall on the ball.'] },
    pendulum: { ar: ['زمن رد الفعل عند تشغيل وإيقاف الساعة.', 'خطأ قراءة المسطرة.', 'زاوية إزاحة كبيرة.', 'مقاومة الهواء.'], en: ['Reaction time on the stopwatch.', 'Ruler reading error.', 'Large release angle.', 'Air resistance.'] },
    capacitor: { ar: ['زمن رد الفعل عند أخذ القراءة.', 'سماحية قيمة المقاومة والمكثف.', 'المقاومة الداخلية للملتيميتر.', 'تيار التسريب في المكثف.'], en: ['Reaction time when reading.', 'Resistor and capacitor tolerance.', 'Multimeter internal resistance.', 'Capacitor leakage current.'] },
    ohm: { ar: ['سماحية قيمة المقاومات.', 'مقاومة الأسلاك ونقط التوصيل.', 'تذبذب قراءة الأجهزة.', 'ارتفاع حرارة المقاومة.'], en: ['Resistor tolerance.', 'Wire and contact resistance.', 'Flickering meter readings.', 'Heating of the resistor.'] },
    exp5: { ar: ['الصفر مش بالظبط عند 80°C.', 'الحساس بيقيس حرارة الجاكيت مش المعدن نفسه.', 'الساعة مش بتستقر قبل القراءة.', 'الساق مش سايبة تتمدد بحرية (احتكاك في الحوامل).', 'قراءة المسطرة L بخطأ 1 مم.'], en: ['The zero was not exactly at 80°C.', 'The probe reads the jacket, not the metal itself.', 'The gauge had not settled before reading.', 'The rod is not free to expand (friction in the supports).', 'The metre rule reading of L has a 1 mm error.'] } };
  const cur = () => Object.keys(Q).find(k => location.hash.includes(k));
  const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const list = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const slope = p => { const n = p.length, mx = p.reduce((s, q) => s + q[0], 0) / n, my = p.reduce((s, q) => s + q[1], 0) / n;
    return p.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0) / p.reduce((s, q) => s + (q[0] - mx) ** 2, 0); };
  const ov = document.createElement('div'); ov.className = 'xov'; ov.hidden = true;
  ov.innerHTML = '<div class="xbox"><div class="xhead"><button data-t="safe"></button><button data-t="quiz"></button><button data-t="report"></button><button data-t="x">×</button></div><div class="xbody"></div></div>';
  document.body.appendChild(ov);
  const body = ov.querySelector('.xbody');
  ov.addEventListener('keydown', e => e.stopPropagation());
  const results = (id, rows) => {
    const no = T('القراءات مش كفاية لحساب النتيجة (محتاج قراءتين على الأقل).', 'Not enough readings (at least two are needed).');
    const err = (v, ref) => ' (' + T('نسبة الخطأ ', 'error ') + (Math.abs(v - ref) / ref * 100).toFixed(1) + '%)';
    if (id === 'ohm') {
      const out = [['R1', 'R1', 98], ['R2', 'R2', 218], ['Rs', T('توالي', 'Series'), 316], ['Rp', T('توازي', 'Parallel'), 98 * 218 / 316]].map(([k, name, ref]) => {
        const p = rows.filter(r => r.kind === k).map(r => [r.I / 1000, r.V]); if (p.length < 2) return '';
        const v = slope(p); return isFinite(v) ? '<p>' + name + ': R = ' + v.toFixed(1) + ' Ω' + err(v, ref) + '</p>' : '';
      }).join('');
      return out || no;
    }
    if (id === 'viscosity' || id === 'capacitor') {
      let a = {}; try { a = JSON.parse(get('lab_slope_' + id)) || {}; } catch (e) {}
      const q = a[id === 'viscosity' ? 0 : 1] || {}, num = x => parseFloat(String(x || '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[٫,]/g, '.').replace('−', '-')), v = num(q.res), m = num(q.m);
      if (!isFinite(v)) return T('لسه ما حسبتش الميل والنتيجة في كشكولك.', 'The slope and result are not calculated in your notebook yet.');
      return (isFinite(m) ? T('الميل = ', 'Slope = ') + '\u2066' + m + '\u2069' + ' ، ' : '') + (id === 'viscosity' ? 'η = ' + v + ' poise' + err(v, 13.7) : 'τ = ' + v + ' s' + err(v, 100));
    }
    if (id === 'exp5') {
      const ex = (window.LAB_DATA.exp5 || {}).experiment || { L: 610, mats: [] }, by = {};
      rows.forEach(r => { (by[r.mat] = by[r.mat] || []).push([r.tz - r.T, r.dL]); });
      const out = Object.keys(by).map(k => {
        const p = by[k], m = ex.mats.find(x => x.id === k) || {};
        if (p.length < 2) return '';
        const a = slope(p) / ex.L;
        return '<p>' + (m.tag || k) + ': α = ' + (a * 1e5).toFixed(2) + ' × 10⁻⁵ /°C' + (m.alpha ? err(a, m.alpha) : '') + '</p>';
      }).join('');
      return out || no;
    }
    const pend = id === 'pendulum';
    if (!pend) return no;
    const pts = rows.map(r => [(r.L + r.r) / 100, (r.t / r.N) ** 2]);
    if (pts.length < 2) return no;
    const v = 4 * Math.PI ** 2 / slope(pts);
    return isFinite(v) ? 'g = ' + v.toFixed(2) + ' m/s²' + err(v, 9.81) : no;
  };
  const views = {
    safe() { body.innerHTML = '<h3>' + T('قواعد الأمان في المعمل', 'Lab safety rules') + '</h3>' + list(SAFE()); },
    quiz() {
      const id = cur(), qs = Q[id][en() ? 'en' : 'ar']; let done = 0, score = 0;
      body.innerHTML = '<h3>' + T('اختبر نفسك', 'Test yourself') + '</h3><p class="xs"></p>';
      qs.forEach(([q, opts, why], i) => {
        const d = document.createElement('div'); d.innerHTML = '<p><b>' + (i + 1) + '. ' + q + (q.endsWith('؟') || q.endsWith('?') ? '' : T('؟', '…')) + '</b></p>';
        opts.map((t, j) => [t, j]).sort(() => Math.random() - 0.5).forEach(([t, j]) => {
          const b = document.createElement('button'); b.className = 'xopt'; b.textContent = t;
          b.onclick = () => {
            if (d.dataset.done) return; d.dataset.done = 1; done++; if (!j) score++;
            b.classList.add(j ? 'no' : 'ok'); d.insertAdjacentHTML('beforeend', '<p>' + (j ? T('الصح: ', 'Correct answer: ') + opts[0] + '. ' : T('برافو. ', 'Correct. ')) + why + '</p>');
            body.querySelector('.xs').textContent = T('درجتك: ' + score + ' من ' + done, 'Score: ' + score + ' of ' + done);
            if (done === qs.length) set('lab_quiz_' + id, score + ' / ' + done);
          };
          d.appendChild(b);
        });
        body.appendChild(d);
      });
    },
    report() {
      body.innerHTML = '<h3>' + T('تقرير التجربة', 'Experiment report') + '</h3><label>' + T('اسم الطالب', 'Student name') + '<input id="xn"></label><label>' + T('الاستنتاج بأسلوبك', 'Your conclusion') + '<textarea id="xc" rows="3"></textarea></label><button class="xopt" id="xd">' + T('نزّل التقرير', 'Download report') + '</button><p>' + T('افتح الملف اللي نزل، واطبعه أو احفظه PDF من المتصفح.', 'Open the downloaded file, then print it or save it as PDF.') + '</p>';
      const id = cur(), n = body.querySelector('#xn'), c = body.querySelector('#xc');
      n.value = get('lab_name'); c.value = get('lab_concl_' + id);
      n.oninput = () => set('lab_name', n.value); c.oninput = () => set('lab_concl_' + id, c.value);
      body.querySelector('#xd').onclick = () => {
        const D = (window.LAB_DATA || {})[id] || {};
        let rows = []; try { rows = JSON.parse(get('lab_rows_' + id) || '[]'); } catch (e) {}
        if (id === 'capacitor' && rows.length) { const last = Math.max(...rows.map(r => r.run)); rows = rows.filter(r => r.run === last).sort((a, b) => a.t - b.t); }
        const head = id === 'pendulum' ? ['L (cm)', 'r (cm)', T('زمن الذبذبات (s)', 'Time (s)'), T('عددها', 'Count'), 'T (s)'] : id === 'ohm' ? [T('الدايرة', 'Circuit'), 'V (volt)', 'I (mA)'] : id === 'viscosity' ? ['r (cm)', 'r² (cm²)', 't (s)', 'w (cm/s)'] : id === 'exp5' ? [T('الساق', 'Rod'), 'T (°C)', '80 − T (°C)', 'ΔL (mm)'] : ['t (s)', 'V (volt)', 'ln V'];
        const cells = rows.map(r => id === 'pendulum' ? [r.L, r.r, r.t, r.N, (r.t / r.N).toFixed(3)] : id === 'ohm' ? [r.kind, r.V, r.I] : id === 'viscosity' ? [(r.d / 20).toFixed(3), ((r.d / 20) ** 2).toFixed(3), r.t, (r.s / r.t).toFixed(2)] : id === 'exp5' ? [r.mat, r.T, (r.tz - r.T).toFixed(1), r.dL] : [r.t, r.V, r.V > 0 ? Math.log(r.V).toFixed(3) : '-']);
        const tr = (a, t) => '<tr>' + a.map(x => '<' + t + '>' + x + '</' + t + '>').join('') + '</tr>';
        const html = '<!doctype html><html dir="' + T('rtl', 'ltr') + '" lang="' + T('ar', 'en') + '"><meta charset="utf-8"><title>' + T('تقرير', 'Report') + '</title><style>body{font-family:Tahoma;max-width:720px;margin:24px auto;padding:0 16px;line-height:1.8}table{width:100%;border-collapse:collapse;text-align:center}td,th{border:1px solid #444;padding:4px}</style>' +
          '<h1>' + pick(D.title) + '</h1><p>' + T('الطالب: ', 'Student: ') + esc(n.value) + ' | ' + T('التاريخ: ', 'Date: ') + new Date().toLocaleDateString(T('ar-EG', 'en-GB')) + '</p><h2>' + T('الهدف', 'Aim') + '</h2><p>' + pick(D.goal) + '</p><h2>' + T('النظرية', 'Theory') + '</h2>' + [].concat(pick(D.theory)).map(p => '<p>' + p + '</p>').join('') +
          '<h2>' + T('القراءات', 'Readings') + '</h2><table>' + tr(head, 'th') + cells.map(a => tr(a, 'td')).join('') + '</table><h2>' + T('النتيجة', 'Result') + '</h2>' + results(id, rows) + '<h2>' + T('مصادر الخطأ', 'Sources of error') + '</h2>' + list(ERR[id][en() ? 'en' : 'ar']) +
          '<h2>' + T('الأمان', 'Safety') + '</h2>' + list(SAFE()) + '<h2>' + T('الاستنتاج', 'Conclusion') + '</h2><p>' + esc(c.value) + '</p><p>' + T('درجة الاختبار: ', 'Quiz score: ') + (get('lab_quiz_' + id) || T('لم يُحل', 'not taken')) + '</p></html>';
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'report-' + id + '.html'; a.click();
      };
    }
  };
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'pill';
  const paint = () => {
    ov.dir = T('rtl', 'ltr'); btn.textContent = T('ملف التجربة', 'Lab file');
    const b = k => ov.querySelector('[data-t="' + k + '"]');
    b('safe').textContent = T('الأمان', 'Safety'); b('quiz').textContent = T('اختبر نفسك', 'Quiz'); b('report').textContent = T('التقرير', 'Report');
    b('x').setAttribute('aria-label', T('إغلاق', 'Close'));
  };
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  ov.querySelector('.xhead').onclick = e => { const t = e.target.dataset.t; if (!t) return; if (t === 'x') ov.hidden = true; else views[t](); };
  btn.onclick = () => { if (!cur()) return; paint(); ov.hidden = false; views.safe(); };
  document.getElementById('more').prepend(btn);
  window.addEventListener('hashchange', () => { ov.hidden = true; });
})();
