/* تجربة البندول البسيط
   الجزء الأول (بيانات): نصوص وأدوات وخطوات وجدول الدكتور - عدّل فيها براحتك.
   الجزء التاني create(E): بيبني الأدوات 3D ويشغّل الخطوات والمحاكاة. */
window.LAB_DATA = window.LAB_DATA || {};
window.LAB_DATA.pendulum = {

  title: { ar: 'البندول البسيط', en: 'Simple Pendulum' },
  formula: 'T = 2π √(L / g)',
  zoom: 0,
  table: window.matchMedia('(pointer:coarse)').matches ? { pitch: -0.02 } : {},
  board: { ar: 'T² = (4π² / g) · L', en: 'T² = (4π² / g) · L' },

  goal: {
    ar: 'إيجاد عجلة الجاذبية الأرضية g من قياس زمن 10 ذبذبات لبندول بسيط بأطوال مختلفة، ورسم العلاقة بين T² و L.',
    en: 'Find g by timing 10 oscillations of a simple pendulum at different lengths and plotting T² against L.'
  },
  theory: {
    ar: [
      'البندول البسيط كرة صغيرة معلقة في خيط خفيف لا يستطيل، وبتتحرك حركة توافقية بسيطة لما تكون زاوية الإزاحة صغيرة.',
      'زمن الذبذبة T مش بيعتمد على كتلة الكرة ولا على سعة الاهتزاز (للزوايا الصغيرة)، بيعتمد على الطول L وعجلة الجاذبية g.',
      'من القانون: T² = (4π² / g) × L، فالعلاقة بين T² و L خط مستقيم يمر بنقطة الأصل وميله = 4π² / g.',
      'الطول L هو المسافة من نقطة التعليق لحد مركز الكرة، يعني طول الخيط + نصف قطر الكرة (L + r). نصف القطر r بنقيسه بالورنية.',
      'إذن: g = 4π² / الميل.'
    ],
    en: [
      'A simple pendulum is a small bob on a light inextensible thread; it moves in simple harmonic motion for small angles.',
      'The period T does not depend on the bob mass or on the amplitude (small angles). It depends on L and g.',
      'From T² = (4π² / g) × L, the graph of T² against L is a straight line through the origin with slope 4π² / g.',
      'L is measured from the suspension point to the centre of the bob: thread length + radius (L + r). The radius r is measured with the vernier caliper.',
      'So: g = 4π² / slope.'
    ]
  },
  precautions: {
    ar: [
      'الزاوية الابتدائية لا تزيد عن 10° عشان القانون يصح.',
      'الطول بيتقاس من الفلينتين (نقطة التعليق) لحد مركز الكرة: طول الخيط + r.',
      'ابدأ الساعة والكرة بتعدي من أخفض نقطة، مش من الطرف.',
      'احسب 10 ذبذبات كاملة وقسّم الزمن على 10 عشان تقلل خطأ الضغط على الساعة.',
      'خلّي الحركة في مستوى واحد (مش دايرية).'
    ],
    en: [
      'Keep the starting angle at or below 10 degrees.',
      'Measure from the corks (suspension point) to the centre of the bob: thread length + r.',
      'Start the stopwatch as the bob passes the lowest point, not at the extreme.',
      'Time 10 full oscillations and divide by 10 to reduce reaction-time error.',
      'Keep the motion in one plane (not circular).'
    ]
  },

  /* الأدوات: needed = مطلوبة، غير كده = مش مطلوبة (للتشتيت) */
  items: {
    corks:     { needed: true, station: 'benchL', color: '#b98a52', name: { ar: 'فلينتان مشقوقتان', en: 'Split cork pair' },
                 where: { ar: 'على دكة الشمال (جنب الرف)، في صينية زرقا.', en: 'On the left bench, in a blue tray.' } },
    thread:    { needed: true, station: 'benchL', color: '#f2efe6', name: { ar: 'بوبينة خيط', en: 'Thread spool' },
                 where: { ar: 'على دكة الشمال، جنب صينية الفلين.', en: 'On the left bench, next to the cork tray.' } },
    bob:       { needed: true, station: 'benchL', color: '#cfd3d6', name: { ar: 'كرة البندول', en: 'Pendulum bob' },
                 where: { ar: 'على دكة الشمال، في علبة صغيرة.', en: 'On the left bench, in a small box.' } },
    caliper:   { needed: true, station: 'benchB', color: '#9aa7b2', name: { ar: 'ورنية', en: 'Vernier caliper' },
                 where: { ar: 'على الدكة اللي تحت السبورة.', en: 'On the bench under the whiteboard.' } },
    ruler:     { needed: true, station: 'benchB', color: '#e8d27a', name: { ar: 'مسطرة متر', en: 'Metre ruler' },
                 where: { ar: 'على الدكة اللي تحت السبورة، مرمية بالطول.', en: 'On the bench under the whiteboard, lying flat.' } },
    stopwatch: { needed: true, station: 'benchL', color: '#c0392b', name: { ar: 'ساعة إيقاف', en: 'Stopwatch' },
                 where: { ar: 'على دكة الشمال، قرب نهايتها.', en: 'On the left bench, near the far end.' } },
    beaker:    { needed: false, color: '#9ccbe3', name: { ar: 'كأس زجاجي', en: 'Beaker' },
                 wrong: { ar: 'ده كأس زجاجي، مش داخل في تجربة البندول.', en: 'A beaker. Not part of this experiment.' } },
    spring:    { needed: false, color: '#9aa7b2', name: { ar: 'زنبرك', en: 'Spring' },
                 wrong: { ar: 'الزنبرك بيتستخدم في تجربة الحركة التوافقية للزنبرك، مش البندول.', en: 'A spring belongs to the spring oscillation experiment.' } },
    masses:    { needed: false, color: '#777', name: { ar: 'أثقال مشقوقة', en: 'Slotted masses' },
                 wrong: { ar: 'الأثقال مش مطلوبة هنا. كتلة الكرة مش بتأثر على زمن الذبذبة.', en: 'Not needed. The bob mass does not affect the period.' } }
  },

  /* خطوات التركيب. الجهاز (القاعدة والساق والذراع) متركب أصلًا على ترابيزتك */
  steps: [
    { item: 'corks',
      title: { ar: 'ثبّت الفلينتين في الذراع', en: 'Clamp the corks on the arm' },
      text: { ar: 'خد الفلينتين من على الدكة، وحطهم في الذراع الأفقي. هتحط الخيط بينهم، فنقطة التعليق هتبقى ثابتة وما يتحركش.',
              en: 'Pick up the corks and put them on the horizontal arm. The thread goes between them so the suspension point stays fixed.' },
      tip: { ar: 'اضغط على الدايرة الصفرا اللي على الذراع.', en: 'Click the yellow ring on the arm.' } },
    { item: 'thread',
      title: { ar: 'علّق الخيط بين الفلينتين', en: 'Hang the thread between the corks' },
      text: { ar: 'الخيط لازم يكون خفيف ولا يستطيل، عشان نهمل كتلته ونثبّت الطول وقت الاهتزاز.',
              en: 'The thread must be light and inextensible so its mass is negligible and L stays constant.' },
      tip: { ar: 'الخيط هيتعلق من تحت الفلينتين.', en: 'It hangs from under the corks.' } },
    { item: 'bob',
      title: { ar: 'اربط الكرة في طرف الخيط', en: 'Tie the bob to the end of the thread' },
      text: { ar: 'اربط الكرة بعقدة محكمة بحيث الخيط يعدي على مركزها.',
              en: 'Tie it firmly so the thread line passes through the centre of the bob.' },
      tip: { ar: 'الدايرة الصفرا عند طرف الخيط.', en: 'The ring is at the free end of the thread.' } },
    { item: 'caliper',
      title: { ar: 'قيس قطر الكرة بالورنية', en: 'Measure the bob diameter with the vernier' },
      text: { ar: 'عشان نعرف الطول الحقيقي L لازم نعرف نصف قطر الكرة r، لأن L بيتقاس لحد مركزها.',
              en: 'L is measured to the centre of the bob, so we need its radius r.' },
      tip: { ar: 'امسك الورنية واضغط على الدايرة اللي عند الكرة.', en: 'Hold the caliper and click the ring at the bob.' } },
    { item: 'ruler',
      title: { ar: 'حط المسطرة جنب الخيط', en: 'Place the ruler beside the thread' },
      text: { ar: 'المسطرة بتخليك تظبط طول الخيط. بعد ما تحطها هيظهرلك شريط تتحكم منه في الطول L.',
              en: 'The ruler lets you set the thread length. After placing it, a length control appears.' },
      tip: { ar: 'الدايرة جنب الخيط.', en: 'The ring is next to the thread.' } },
    { item: 'stopwatch',
      title: { ar: 'حط ساعة الإيقاف على الترابيزة', en: 'Put the stopwatch on the bench' },
      text: { ar: 'هتستخدمها لقياس زمن 10 ذبذبات كاملة. بعد كده التركيب يخلص وتبدأ القياس.',
              en: 'You will time 10 full oscillations with it. Then assembly is done and you start measuring.' },
      tip: { ar: 'الدايرة على حرف الترابيزة قدامك.', en: 'The ring is on the bench in front of you.' } }
  ],

  experiment: { defaultL: 80, minL: 40, maxL: 95, defaultAngle: 8, maxAngle: 10, nOsc: 10, r: 0.9, g: 9.81, suggestL: [50, 60, 70, 80, 90, 95] },

  /* قراءات الدكتور من المعمل (L = طول الخيط ، r = 0.9 سم ، t10 = زمن 10 ذبذبات) */
  reference: {
    r: 0.9,
    headers: { ar: ['L (سم)', 'L + r (سم)', 't₁₀ (ث)', 'T (ث)', 'T² (ث²)'], en: ['L (cm)', 'L + r (cm)', 't₁₀ (s)', 'T (s)', 'T² (s²)'] },
    rows: [
      [50, 50.9, 13, 1.30, 1.69],
      [59, 59.9, 16, 1.60, 2.56],
      [69, 69.9, 16.3, 1.63, 2.65],
      [79, 79.9, 17.6, 1.76, 3.09],
      [86, 86.9, 18.3, 1.83, 3.34],
      [92, 92.9, 18.6, 1.86, 3.45]
    ],
    slopeText: { ar: 'الميل = Δy / Δx ≈ 0.04 ث²/سم  (يعني ≈ 4 ث²/م)', en: 'Slope = Δy / Δx ≈ 0.04 s²/cm  (that is ≈ 4 s²/m)' },
    gText: { ar: 'g = 4π² / الميل (بالمتر) ≈ 9.85 م/ث²', en: 'g = 4π² / slope (in metres) ≈ 9.85 m/s²' },
    tableImage: 'Data/pendulum/doctor-table.jpg',
    graphImage: 'Data/pendulum/doctor-graph.jpg'
  },

  /* ============================================================ */
  create(E) {
    const D = this, T = E.THREE, tr = E.tr, std = E.std, ex = D.experiment;
    const guided = E.mode === 'guided', hitK = guided ? 1.7 : 1;
    const V = (x, y, z) => new T.Vector3(x, y, z);
    const XS = {
      ar: {
        itemsH: 'الأدوات اللي لازم تلاقيها', stepsH: 'خطوات التركيب', hintBtn: 'تلميح: فين القطعة؟',
        picked: 'مسكت: ', needFind: 'لسه ملقتش «{n}». دوّر عليها في المعمل (جرّب زر التلميح).',
        needSel: 'اختار «{n}» من الشنطة اللي تحت الأول عشان تمسكها.', wrongItem: 'دي مش الأداة المناسبة للخطوة دي. المطلوب: «{n}».',
        useHint: 'معاك «{n}». افتح الشنطة (زرار الشنطة أو B) واسحبها وسيبها على الدايرة الصفرا في الجهاز.',
        goHint: 'اتمشى ناحية الدكة بزرار التنقل فوق، أو بـ WASD.',
        runGuide: 'القياس: 1) اظبط L. 2) اسحب الكرة بزاوية ≤ 10°. 3) سيبها. 4) شغّل الساعة وهي بتعدي من أخفض نقطة. 5) وقّف بعد 10 ذبذبات. 6) سجّل. كرر 6 مرات بأطوال مختلفة.',
        done: 'خلصت التركيب! ',
        panelT: 'لوحة التجربة', len: 'طول الخيط L (سم)', ltot: 'L + r = {v} سم (r = {r} سم)',
        rulerRead: 'المسطرة عند طرف الخيط', angle: 'زاوية الإزاحة (درجة)',
        angWarn: 'الزاوية أكبر من 10°، القانون مش هيصح والنتيجة هتطلع غلط.',
        release: 'اسحب وسيب', stop: 'وقّف وارجع', start: 'ابدأ', stopSw: 'وقّف', resetSw: 'صفّر',
        n: 'ذبذبات:', cnt: 'عدد الذبذبات N', record: 'سجّل في الجدول',
        startFirst: 'سيب البندول الأول بزر «اسحب وسيب».', swRun: 'وقّف الساعة الأول قبل التسجيل.',
        swEmpty: 'شغّل الساعة وقّفها بعد العد، وبعدين سجّل.', nDiff: 'العدد اللي كتبته مختلف عن الذبذبات اللي حصلت فعلًا. راجعه.',
        added: 'اتسجلت القراءة. روح لـ «جدولي ونتائجي» تشوف الجراف.',
        theoryB: 'النظري', resB: 'جدولي ونتائجي',
        calT: 'قياس قطر الكرة', calP1: 'القراءة على الورنية: <b>D = 1.80 سم</b>', calP2: 'نصف القطر: <b>r = D / 2 = 0.90 سم</b>',
        calP3: 'يعني الطول L اللي بنحسب بيه = طول الخيط + 0.90 سم.', cols: ['L (سم)', 'L + r (سم)', 't (ث)', 'N', 'T (ث)', 'T² (ث²)'],
        empty: 'مفيش قراءات لسه', clear: 'امسح الجدول', myT: 'قراءاتي', grT: 'العلاقة بين T² و (L + r)',
        need2: 'سجّل قراءتين على الأقل بأطوال مختلفة عشان يتحسب الميل.',
        slope: 'الميل', gv: 'g', err: 'الخطأ عن 9.81', docT: 'قراءات الدكتور في المعمل', legMine: 'قراءاتي', legDoc: 'الدكتور',
        goal: 'الهدف', theory: 'الفكرة النظرية', prec: 'احتياطات وأخطاء شائعة',
        barStep: 'خطوة {i} من {n}', goBtn: 'خدني للقطعة', useBtn: 'ركّب القطعة', barWhere: 'مكانها: ',
        auto: 'ساعة أوتوماتيك (تبدأ عند أخفض نقطة وتقف بعد N ذبذبة)', armed: 'مستنية الكرة تعدي من أخفض نقطة...', autoRun: 'هتقف لوحدها بعد N ذبذبة.',
        autoDone: 'الساعة وقفت: t = {t} ث لـ {n} ذبذبة. دوس «سجّل في الجدول».',
        prog: 'القراءات: {k} من {n}', sugg: 'الأطوال المقترحة (سم)', allDone: 'خلصت كل القراءات! افتح «جدولي ونتائجي» تشوف الميل وg.',
        nextL: 'الطول التالي: {v} سم.',
        pts: 'نقطتين على الخط المستقيم: ({x1} ، {y1}) و ({x2} ، {y2})',
        sl1: 'الميل = Δy / Δx = ({y2} − {y1}) / ({x2} − {x1}) = <b>{m}</b> ث²/سم',
        sl2: 'نحوّل لمتر (× 100): الميل = <b>{ms}</b> ث²/م',
        gSt: 'g = 4π² / الميل = 39.48 / {ms} = <b>{g}</b> م/ث²',
        errL: 'الخطأ عن 9.81', hintsT: 'ملاحظات لتحسين النتيجة:',
        hAng: 'بعض القراءات اتاخدت بزاوية أكبر من 10°. خلّي الزاوية 10° أو أقل.',
        hFew: 'سجّل 5 قراءات على الأقل (الأفضل 6) بأطوال مختلفة.',
        hSpr: 'الأطوال متقاربة. وسّعها (من 50 لحد 95 سم مثلًا) عشان الميل يبقى أدق.',
        hOk: 'نتيجة ممتازة، قريبة جدًا من 9.81.', hGen: 'راجع القراءات: الطول L + r، والزاوية ≤ 10°، وعدد الذبذبات N.'
      },
      en: {
        itemsH: 'Equipment to find', stepsH: 'Assembly steps', hintBtn: 'Hint: where is it?',
        picked: 'Picked up: ', needFind: 'You have not found the "{n}" yet. Look around the lab (try the hint button).',
        needSel: 'Select "{n}" in the bag below first to hold it.', wrongItem: 'Wrong tool for this step. You need: "{n}".',
        useHint: 'You have "{n}". Open the bag (bag button or B) and drag it onto the yellow ring on the apparatus.',
        goHint: 'Use the quick-travel buttons above or WASD to walk over.',
        runGuide: 'Measuring: 1) set L. 2) pull the bob to 10 degrees or less. 3) release. 4) start the stopwatch at the lowest point. 5) stop after 10 oscillations. 6) record. Repeat for 6 lengths.',
        done: 'Assembly complete! ',
        panelT: 'Experiment panel', len: 'Thread length L (cm)', ltot: 'L + r = {v} cm (r = {r} cm)',
        rulerRead: 'Ruler at the end of the thread', angle: 'Displacement angle (deg)',
        angWarn: 'The angle is above 10 degrees; the formula will not hold and g will be off.',
        release: 'Pull and release', stop: 'Stop and reset', start: 'Start', stopSw: 'Stop', resetSw: 'Reset',
        n: 'Oscillations:', cnt: 'Number of oscillations N', record: 'Add to table',
        startFirst: 'Release the pendulum first.', swRun: 'Stop the stopwatch before recording.',
        swEmpty: 'Run the stopwatch and stop it after counting, then record.', nDiff: 'The N you typed differs from what actually happened. Check it.',
        added: 'Reading added. Open "My table and results" to see the graph.',
        theoryB: 'Theory', resB: 'My table and results',
        calT: 'Measuring the bob diameter', calP1: 'Vernier reading: <b>D = 1.80 cm</b>', calP2: 'Radius: <b>r = D / 2 = 0.90 cm</b>',
        calP3: 'So the L used in calculations = thread length + 0.90 cm.', cols: ['L (cm)', 'L + r (cm)', 't (s)', 'N', 'T (s)', 'T² (s²)'],
        empty: 'No readings yet', clear: 'Clear table', myT: 'My readings', grT: 'T² against (L + r)',
        need2: 'Record at least two readings with different lengths to get the slope.',
        slope: 'Slope', gv: 'g', err: 'Error from 9.81', docT: "The doctor's lab readings", legMine: 'Mine', legDoc: 'Doctor',
        goal: 'Aim', theory: 'Theory', prec: 'Precautions and common mistakes',
        barStep: 'Step {i} of {n}', goBtn: 'Take me to it', useBtn: 'Install it', barWhere: 'Where: ',
        auto: 'Auto stopwatch (starts at the lowest point, stops after N oscillations)', armed: 'Waiting for the bob to pass the lowest point...', autoRun: 'It stops by itself after N oscillations.',
        autoDone: 'Stopwatch stopped: t = {t} s for {n} oscillations. Press "Add to table".',
        prog: 'Readings: {k} of {n}', sugg: 'Suggested lengths (cm)', allDone: 'All readings done! Open "My table and results" to see the slope and g.',
        nextL: 'Next length: {v} cm.',
        pts: 'Two points on the straight line: ({x1} , {y1}) and ({x2} , {y2})',
        sl1: 'Slope = Δy / Δx = ({y2} − {y1}) / ({x2} − {x1}) = <b>{m}</b> s²/cm',
        sl2: 'Convert to metres (× 100): slope = <b>{ms}</b> s²/m',
        gSt: 'g = 4π² / slope = 39.48 / {ms} = <b>{g}</b> m/s²',
        errL: 'Error from 9.81', hintsT: 'Notes to improve the result:',
        hAng: 'Some readings were taken above 10 degrees. Keep the angle at 10 degrees or less.',
        hFew: 'Record at least 5 readings (6 is best) at different lengths.',
        hSpr: 'The lengths are too close together. Spread them out (e.g. 50 to 95 cm) for a better slope.',
        hOk: 'Excellent result, very close to 9.81.', hGen: 'Check the readings: length L + r, angle at most 10 degrees, and the number of oscillations N.'
      }
    };
    const X = () => XS[E.lang()];
    const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);

    const S = {
      step: 0, found: {}, L: ex.defaultL, r: ex.r, ang: ex.defaultAngle,
      theta: 0, omega: 0, prev: 0, simT: 0, cross: 0, released: false, speed: guided ? 2 : 1, auto: guided, autoDone: null,
      sw: { on: false, t0: 0, c0: 0, val: 0, n: 0 }, rows: [], rulerOn: false, phase: 'asm'
    };
    try { S.rows = JSON.parse(localStorage.getItem('lab_rows_pendulum') || '[]'); } catch (e) { S.rows = []; }
    const saveRows = () => { try { localStorage.setItem('lab_rows_pendulum', JSON.stringify(S.rows)); } catch (e) {} };

    /* ---------- خامات ---------- */
    const steel = std(0xc9ced2, { metalness: 1, roughness: 0.22 });
    const chrome = std(0xe2e6e9, { metalness: 1, roughness: 0.12 });
    const dark = std(0x2a2e31, { metalness: 0.7, roughness: 0.45 });
    const corkMat = std(0xb98a52, { roughness: 1 });
    const threadMat = std(0xf2efe6, { roughness: 0.9 });
    const plastic = c => std(c, { roughness: 0.45 });
    const mkHit = (parent, w, h, d, x, y, z) => {
      const m = new T.Mesh(new T.BoxGeometry(w * hitK, h * hitK, d * hitK), new T.MeshBasicMaterial({ visible: false }));
      m.position.set(x || 0, y || 0, z || 0); parent.add(m); return m;
    };

    /* ---------- الجهاز المتركب على ترابيزة الطالب ---------- */
    const P = V(0.15, 1.94, 0.5);
    const stand = new T.Group(); E.root.add(stand);
    E.box(0.22, 0.02, 0.15, dark, -0.40, 0.91, 0.5, stand);
    E.cyl(0.006, 0.006, 1.1, chrome, -0.40, 1.47, 0.5, stand, 18);
    E.box(0.035, 0.035, 0.035, dark, -0.40, 1.97, 0.5, stand);
    const knob = E.cyl(0.007, 0.007, 0.03, dark, -0.40, 1.97, 0.53, stand, 12); knob.rotation.x = Math.PI / 2;
    const arm = E.cyl(0.005, 0.005, 0.6, chrome, -0.10, 1.97, 0.5, stand, 14); arm.rotation.z = Math.PI / 2;
    E.sphere(0.005, chrome, 0.20, 1.97, 0.5, stand);

    /* الفلينتين المركبتين */
    const corksM = new T.Group(); corksM.position.set(P.x, 1.953, P.z); E.root.add(corksM); corksM.visible = false;
    E.box(0.032, 0.024, 0.012, corkMat, 0, 0, -0.0065, corksM); E.box(0.032, 0.024, 0.012, corkMat, 0, 0, 0.0065, corksM);

    /* البندول: مجموعة عند نقطة التعليق بتتدوّر حوالين z */
    const pend = new T.Group(); pend.position.copy(P); E.root.add(pend);
    const tg = new T.CylinderGeometry(0.0011, 0.0011, 1, 6); tg.translate(0, -0.5, 0);
    const thread = new T.Mesh(tg, threadMat); thread.castShadow = true; thread.visible = false; pend.add(thread);
    const bob = E.sphere(window.matchMedia('(pointer:coarse)').matches ? 0.018 : 0.009, steel, 0, 0, 0, pend); bob.visible = false;

    /* المسطرة (متركبة رأسي جنب الخيط) */
    function rulerTexture() {
      return E.tex(2048, 64, (c, w, h) => {
        c.fillStyle = '#f1d98a'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#3a3210'; c.strokeStyle = '#3a3210'; c.font = '600 22px sans-serif'; c.textAlign = 'center';
        for (let mm = 0; mm <= 1000; mm++) {
          const x = mm * (w - 4) / 1000 + 2, len = mm % 10 === 0 ? 26 : (mm % 5 === 0 ? 17 : 10);
          c.lineWidth = mm % 10 === 0 ? 2 : 1; c.beginPath(); c.moveTo(x, h); c.lineTo(x, h - len); c.stroke();
          if (mm % 100 === 0) c.fillText(String(mm / 10), x + (mm === 0 ? 8 : mm === 1000 ? -10 : 0), h - 32);
        }
      }, 1, 1);
    }
    function makeRuler() {
      const g = new T.Group(), tx = rulerTexture();
      const face = new T.MeshStandardMaterial({ map: tx, roughness: 0.6 }), side = std(0xdcc473, { roughness: 0.6 });
      const m = new T.Mesh(new T.BoxGeometry(1.0, 0.03, 0.002), [side, side, side, side, face, side]);
      m.castShadow = true; m.receiveShadow = true; g.add(m); return g;
    }
    const rulerM = makeRuler(); rulerM.rotation.z = -Math.PI / 2; rulerM.position.set(P.x + 0.03, P.y - 0.5, 0.45);
    rulerM.visible = false; E.root.add(rulerM);
    const marker = new T.Mesh(new T.BoxGeometry(0.045, 0.0016, 0.004), new T.MeshBasicMaterial({ color: 0xff3b30 }));
    marker.visible = false; E.root.add(marker);

    /* ساعة الإيقاف */
    function makeStopwatch() {
      const g = new T.Group();
      const faceTex = E.tex(256, 256, (c, w, h) => {
        c.fillStyle = '#f5f5f0'; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2);
        c.strokeStyle = '#222'; c.fillStyle = '#222'; c.textAlign = 'center'; c.font = '600 22px sans-serif';
        for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.lineWidth = i % 5 ? 2 : 4; c.beginPath(); c.moveTo(0, -112); c.lineTo(0, i % 5 ? -102 : -94); c.stroke(); c.restore(); }
        for (let i = 5; i <= 60; i += 5) { const a = i * Math.PI / 30; c.fillText(String(i), Math.sin(a) * 76, -Math.cos(a) * 76 + 8); }
        c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(0, 14); c.lineTo(-3, 0); c.lineTo(0, -92); c.lineTo(3, 0); c.fill();
        c.fillStyle = '#222'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill();
      }, 1, 1);
      const body = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.014, 32), [chrome, new T.MeshStandardMaterial({ map: faceTex, roughness: 0.3 }), chrome]);
      body.position.y = 0.007; body.castShadow = true; g.add(body);
      const crown = E.cyl(0.006, 0.006, 0.012, chrome, 0, 0.007, -0.036, g, 12); crown.rotation.x = Math.PI / 2;
      const btn = E.cyl(0.005, 0.005, 0.008, chrome, 0, 0.018, 0, g, 12); btn.position.set(0.021, 0.012, -0.021);
      return g;
    }
    const swM = makeStopwatch(); swM.position.set(0.62, 0.9, 0.78); swM.visible = false; E.root.add(swM);

    /* ---------- الأدوات اللي في المعمل ---------- */
    const loose = {};
    function reg(id, group, hit, dist) {
      if (guided && !D.items[id].needed) { group.visible = false; return; }   /* الإرشادي: من غير أدوات تشتيت */
      const pk = E.addPickable({ mesh: hit, name: D.items[id].name, dist: dist || (guided ? 8 : 3.2), click() { onPick(id); } });
      loose[id] = { group: group, pk: pk };
    }
    function tray(parent, color) {
      const m = plastic(color);
      E.box(0.11, 0.008, 0.07, m, 0, 0.004, 0, parent);
      E.box(0.11, 0.02, 0.006, m, 0, 0.01, 0.032, parent); E.box(0.11, 0.02, 0.006, m, 0, 0.01, -0.032, parent);
      E.box(0.006, 0.02, 0.07, m, 0.052, 0.01, 0, parent); E.box(0.006, 0.02, 0.07, m, -0.052, 0.01, 0, parent);
    }
    /* دكة الشمال: السطح y = 0.9 ، x ≈ -3.62 */
    { // فلينتين
      const g = new T.Group(); g.position.set(-3.62, 0.9, 1.9); E.root.add(g); tray(g, 0x4a8fb8);
      E.box(0.032, 0.024, 0.012, corkMat, -0.02, 0.02, 0.01, g); E.box(0.032, 0.024, 0.012, corkMat, 0.02, 0.02, -0.012, g);
      reg('corks', g, mkHit(g, 0.14, 0.09, 0.1, 0, 0.04, 0));
    }
    { // بوبينة خيط
      const g = new T.Group(); g.position.set(-3.62, 0.9, 1.1); E.root.add(g);
      E.cyl(0.021, 0.021, 0.034, threadMat, 0, 0.022, 0, g, 24);
      E.cyl(0.027, 0.027, 0.004, plastic(0x2e5a8a), 0, 0.005, 0, g, 24); E.cyl(0.027, 0.027, 0.004, plastic(0x2e5a8a), 0, 0.041, 0, g, 24);
      reg('thread', g, mkHit(g, 0.08, 0.07, 0.08, 0, 0.03, 0));
    }
    { // كرة
      const g = new T.Group(); g.position.set(-3.62, 0.9, 0.3); E.root.add(g); tray(g, 0xd9d4c4);
      E.sphere(0.009, steel, 0, 0.018, 0, g);
      reg('bob', g, mkHit(g, 0.12, 0.08, 0.09, 0, 0.03, 0));
    }
    { // ساعة إيقاف
      const g = makeStopwatch(); g.position.set(-3.62, 0.9, -0.6); g.rotation.y = 0.5; E.root.add(g);
      reg('stopwatch', g, mkHit(g, 0.09, 0.05, 0.09, 0, 0.02, 0));
    }
    { // كأس
      const g = new T.Group(); g.position.set(-3.6, 0.9, -1.4); E.root.add(g);
      const gm = new T.MeshStandardMaterial({ color: 0xcfe6f2, transparent: true, opacity: 0.28, roughness: 0.05, side: T.DoubleSide, depthWrite: false });
      const w = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.1, 28, 1, true), gm); w.position.y = 0.05; g.add(w);
      g.add(new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.004, 28), gm));
      const wat = new T.Mesh(new T.CylinderGeometry(0.037, 0.037, 0.05, 28), new T.MeshStandardMaterial({ color: 0x7fb8d8, transparent: true, opacity: 0.5, roughness: 0.1 })); wat.position.y = 0.027; g.add(wat);
      reg('beaker', g, mkHit(g, 0.09, 0.11, 0.09, 0, 0.055, 0));
    }
    { // زنبرك
      const g = new T.Group(); g.position.set(-3.6, 0.916, -2.1); E.root.add(g);
      const c = new T.Curve(); c.getPoint = function (t) { const a = t * Math.PI * 2 * 14; return new T.Vector3(t * 0.14 - 0.07, Math.cos(a) * 0.016, Math.sin(a) * 0.016); };
      const sp = new T.Mesh(new T.TubeGeometry(c, 300, 0.0014, 6, false), steel); sp.castShadow = true; g.add(sp);
      reg('spring', g, mkHit(g, 0.16, 0.05, 0.06, 0, 0, 0));
    }
    /* دكة السبورة: السطح y = 0.9 ، z ≈ -3.15 */
    { // مسطرة متر (مفرودة)
      const g = makeRuler(); g.rotation.x = -Math.PI / 2; g.position.set(-1.25, 0.902, -3.1); E.root.add(g);
      reg('ruler', g, mkHit(g, 1.02, 0.06, 0.05, 0, 0, 0.01));
    }
    { // ورنية
      const g = new T.Group(); g.position.set(-0.2, 0.9, -3.15); g.rotation.y = 0.25; E.root.add(g);
      const beamTex = E.tex(512, 32, (c, w, h) => {
        c.fillStyle = '#cfd4d8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#222'; c.fillStyle = '#222'; c.font = '14px sans-serif'; c.textAlign = 'center';
        for (let i = 0; i <= 100; i++) { const x = 8 + i * 4.8; c.lineWidth = 1; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, i % 10 ? 8 : 14); c.stroke(); if (i % 10 === 0) c.fillText(String(i / 10), x, 28); }
      }, 1, 1);
      const fm = new T.MeshStandardMaterial({ map: beamTex, metalness: 0.6, roughness: 0.35 });
      const beam = new T.Mesh(new T.BoxGeometry(0.17, 0.016, 0.003), [steel, steel, steel, steel, fm, steel]); beam.position.set(0, 0.0085, 0); beam.castShadow = true; g.add(beam);
      E.box(0.004, 0.052, 0.003, steel, -0.083, 0.0085 - 0.018, 0, g); E.box(0.036, 0.024, 0.006, steel, -0.052, 0.0085 + 0.002, 0.004, g);
      E.box(0.004, 0.036, 0.003, steel, -0.067, 0.0085 - 0.01, 0, g); E.box(0.005, 0.03, 0.003, steel, 0.0, 0.0085, 0, g);
      g.rotation.x = -Math.PI / 2; g.position.y = 0.9 + 0.003;
      reg('caliper', g, mkHit(g, 0.19, 0.06, 0.05, 0, 0, 0));
    }
    { // أثقال
      const g = new T.Group(); g.position.set(0.9, 0.9, -3.12); E.root.add(g);
      [0, 1, 2].forEach(i => E.cyl(0.026 - i * 0.003, 0.026 - i * 0.003, 0.016, std(0x6e7378, { metalness: 0.9, roughness: 0.4 }), 0, 0.008 + i * 0.017, 0, g, 24));
      E.cyl(0.003, 0.003, 0.04, steel, 0, 0.07, 0, g, 8);
      reg('masses', g, mkHit(g, 0.08, 0.1, 0.08, 0, 0.045, 0));
    }

    /* ---------- علامات للقطع المطلوبة (الإرشادي بس): دايرة + سهم، دهبي للقطعة بتاعة الخطوة الحالية ---------- */
    const beacons = {}, tmpV = new T.Vector3();
    if (guided) Object.keys(loose).forEach(id => {
      const big = id === 'ruler', mat = new T.MeshBasicMaterial({ color: 0x4cd964, transparent: true, opacity: 0.95, depthTest: false });
      const ring = new T.Mesh(new T.TorusGeometry(big ? 0.2 : 0.09, 0.006, 8, 40), mat);
      const cone = new T.Mesh(new T.ConeGeometry(0.04, 0.11, 14), mat); cone.rotation.x = Math.PI;
      ring.renderOrder = 10; cone.renderOrder = 10; E.root.add(ring); E.root.add(cone);
      beacons[id] = { ring: ring, cone: cone, mat: mat };
    });
    function updateBeacons(t) {
      const cur = D.steps[S.step] ? D.steps[S.step].item : null;
      Object.keys(beacons).forEach(id => {
        const b = beacons[id], on = loose[id].group.visible; b.ring.visible = on; b.cone.visible = on; if (!on) return;
        loose[id].group.getWorldPosition(tmpV);
        const isCur = id === cur, pulse = 1 + 0.12 * Math.sin(t * 5);
        b.mat.color.setHex(isCur ? 0xffc247 : 0x4cd964);
        b.ring.position.set(tmpV.x, tmpV.y + 0.05, tmpV.z); b.ring.quaternion.copy(E.camera.quaternion); b.ring.scale.setScalar((isCur ? 1.5 : 1) * pulse);
        b.cone.position.set(tmpV.x, tmpV.y + (isCur ? 0.4 : 0.3) + 0.04 * Math.sin(t * 4), tmpV.z); b.cone.scale.setScalar(isCur ? 1.6 : 1.1);
      });
    }

    /* ---------- التقاط الأدوات ---------- */
    function onPick(id) {
      const meta = D.items[id];
      if (!meta.needed) { E.toast(tr(meta.wrong), 'bad'); return; }
      const o = loose[id]; o.group.visible = false; E.removePickable(o.pk);
      S.found[id] = true; E.addInv({ id: id, name: meta.name, color: meta.color });
      if (D.steps[S.step] && D.steps[S.step].item === id) E.hold(id);
      E.toast(X().picked + tr(meta.name) + (guided && D.steps[S.step] && D.steps[S.step].item === id ? '. «' + X().useBtn + '»' : ''), 'good'); refreshCheck();
    }

    /* ---------- نقاط الاستخدام (الدواير الصفرا) ---------- */
    function hotspot(getPos, onClick) {
      const ring = new T.Mesh(new T.TorusGeometry(guided ? 0.05 : 0.03, guided ? 0.004 : 0.0026, 8, 40), new T.MeshBasicMaterial({ color: 0xffc247, transparent: true, opacity: 0.95, depthTest: false }));
      ring.renderOrder = 10; ring.visible = false; E.root.add(ring);
      const hit = new T.Mesh(new T.SphereGeometry(guided ? 0.15 : 0.07, 10, 8), new T.MeshBasicMaterial({ visible: false })); ring.add(hit);
      const pk = E.addPickable({ mesh: hit, name: null, dist: guided ? 8 : 3.4, drop: true, click: onClick }); pk.on = false;
      return { ring: ring, pk: pk, getPos: getPos };
    }
    const bobWorld = () => V(P.x + Math.sin(S.theta) * (S.L + S.r) / 100, P.y - Math.cos(S.theta) * (S.L + S.r) / 100, P.z);
    const endWorld = () => V(P.x + Math.sin(S.theta) * S.L / 100, P.y - Math.cos(S.theta) * S.L / 100, P.z);
    const hs = [
      hotspot(() => V(P.x, P.y + 0.015, P.z), () => useStep(0)),
      hotspot(() => V(P.x, P.y - 0.05, P.z), () => useStep(1)),
      hotspot(() => endWorld(), () => useStep(2)),
      hotspot(() => bobWorld(), () => useStep(3)),
      hotspot(() => V(P.x + 0.03, P.y - 0.3, 0.5), () => useStep(4)),
      hotspot(() => V(0.62, 0.93, 0.78), () => useStep(5))
    ];
    const pop = obj => { obj.visible = true; obj.scale.setScalar(0.01); E.tween(0.4, k => obj.scale.setScalar(0.01 + 0.99 * k)); };

    const applyStep = [
      () => pop(corksM),
      () => { thread.visible = true; thread.scale.y = 0.001; E.tween(0.7, k => { thread.scale.y = Math.max(0.001, S.L / 100 * k); }); },
      () => pop(bob),
      () => {
        const x = X();
        E.modal(x.calT, '<p>' + x.calP1 + '</p><p>' + x.calP2 + '</p><p>' + x.calP3 + '</p>');
      },
      () => { pop(rulerM); marker.visible = true; S.rulerOn = true; buildPanel(); E.showPanel(true); },
      () => { pop(swM); S.phase = 'run'; buildPanel(); E.showPanel(true); E.toast(X().done + X().runGuide, 'good'); }
    ];

    function useStep(i) {
      if (S.step !== i) return;
      const st = D.steps[i], x = X(), meta = D.items[st.item], nm = tr(meta.name);
      if (guided && E.inv.find(q => q.id === st.item)) E.hold(st.item);    /* الإرشادي: القطعة الصح بتتمسك لوحدها */
      const held = E.getHeld();
      if (held !== st.item) {
        if (guided) { E.toast(fmt(x.needFind, { n: nm }) + ' ' + tr(meta.where), 'bad'); return; }
        if (held) E.toast(fmt(x.wrongItem, { n: nm }), 'bad');
        else if (E.inv.find(q => q.id === st.item)) E.toast(fmt(x.needSel, { n: nm }), 'bad');
        else E.toast(fmt(x.needFind, { n: nm }), 'bad');
        return;
      }
      applyStep[i](); E.removeInv(st.item); E.sit();
      S.step++; E.saveStep(S.step); updateHotspots(); refreshCheck();
    }
    function updateHotspots() {
      hs.forEach((h, i) => { const on = i === S.step; h.ring.visible = on; h.pk.on = on; });
    }

    /* ---------- محاكاة ---------- */
    function stepSim(dt) {
      const Lm = (S.L + S.r) / 100, h = 0.002; let t = dt;
      while (t > 0) {
        const s = Math.min(h, t);
        S.omega += -(ex.g / Lm) * Math.sin(S.theta) * s; S.theta += S.omega * s; S.simT += s; t -= s;
        if (S.prev !== 0 && (S.prev < 0) !== (S.theta < 0)) {
          S.cross++;
          if (S.sw.armed) S.sw = { on: true, auto: true, N: S.sw.N, t0: S.simT, c0: S.cross, val: 0, n: 0 };          /* بدأت من أخفض نقطة */
          else if (S.sw.on && S.sw.auto && S.cross - S.sw.c0 >= 2 * S.sw.N) {                                         /* N ذبذبة كاملة */
            S.autoDone = { t: S.simT - S.sw.t0, n: S.sw.N }; S.sw = { on: false, t0: 0, c0: 0, val: S.autoDone.t, n: S.autoDone.n };
          }
        }
        S.prev = S.theta;
      }
    }
    const swVals = () => S.sw.on ? { v: S.simT - S.sw.t0, n: (S.cross - S.sw.c0) / 2 } : { v: S.sw.val, n: S.sw.n };
    function resetPend() {
      S.released = false; S.theta = 0; S.omega = 0; S.prev = 0; S.simT = 0; S.cross = 0;
      S.sw = { on: false, t0: 0, c0: 0, val: 0, n: 0 }; updateReadouts();
    }
    function updatePend() {
      pend.rotation.z = S.theta; thread.scale.y = thread.visible && thread.scale.y < 0.01 ? thread.scale.y : S.L / 100;
      bob.position.y = -(S.L + S.r) / 100;
      marker.position.set(P.x + 0.03 - 0.0225 + 0.0225, P.y - S.L / 100, 0.451);
    }

    /* ---------- لوحة التجربة ---------- */
    let el = {};
    function buildPanel() {
      const x = X(), n = document.createElement('div');
      n.innerHTML =
        '<div id="pLen"' + (S.rulerOn ? '' : ' hidden') + '>' +
        '<div class="ctl"><label><span>' + x.len + '</span><output id="Lout"></output></label>' +
        '<input type="range" id="Lr" min="' + ex.minL + '" max="' + ex.maxL + '" step="0.5"></div>' +
        '<div class="swn" id="Ltot"></div>' +
        (guided ? '<div class="swn" id="prog"></div><div class="swn">' + x.sugg + '</div><div class="lchips" id="Lchips">' +
          ex.suggestL.map(v => '<button type="button" class="lchip" data-l="' + v + '">' + v + '</button>').join('') + '</div>' : '') + '</div>' +
        '<div id="pRun"' + (S.phase === 'run' ? '' : ' hidden') + '>' +
        '<div class="ctl"><label><span>' + x.angle + '</span><output id="Aout"></output></label>' +
        '<input type="range" id="Ar" min="1" max="30" step="1"><div class="warn" id="Awarn" hidden></div></div>' +
        '<div class="row"><button class="btn main" id="bRel" type="button">' + x.release + '</button>' +
        '<button class="btn" id="bStop" type="button">' + x.stop + '</button>' +
        '<select id="sSpd" aria-label="speed"><option value="1">×1</option><option value="2">×2</option><option value="4">×4</option></select></div>' +
        '<div class="sw"><label class="chk"><input type="checkbox" id="Aut"><span>' + x.auto + '</span></label>' +
        '<div class="swd" id="swd">0.00</div><div class="swn">' + x.n + ' <b id="nOsc">0</b></div><div class="swn" id="swStat"></div>' +
        '<div class="row" style="justify-content:center"><button class="btn main" id="bS1" type="button">' + x.start + '</button>' +
        '<button class="btn" id="bS2" type="button">' + x.stopSw + '</button><button class="btn" id="bS3" type="button">' + x.resetSw + '</button></div>' +
        '<div class="row" style="justify-content:center"><label>' + x.cnt + ' <input type="number" id="Nin" min="1" max="100" value="' + ex.nOsc + '"></label>' +
        '<button class="btn" id="bAdd" type="button">' + x.record + '</button></div></div></div>';
      const q = s => n.querySelector(s);
      el = { Lr: q('#Lr'), Lout: q('#Lout'), Ltot: q('#Ltot'), Ar: q('#Ar'), Aout: q('#Aout'), Awarn: q('#Awarn'), swd: q('#swd'), nOsc: q('#nOsc'), Nin: q('#Nin'), swStat: q('#swStat'), prog: q('#prog'), chips: q('#Lchips') };
      el.Lr.value = S.L; el.Ar.value = S.ang;
      el.Lr.oninput = e => { S.L = +e.target.value; resetPend(); updatePend(); };
      el.Ar.oninput = e => { S.ang = +e.target.value; resetPend(); };
      q('#sSpd').value = S.speed; q('#sSpd').onchange = e => { S.speed = +e.target.value; };
      const releaseNow = () => { resetPend(); S.theta = S.ang * Math.PI / 180; S.prev = S.theta; S.released = true; };
      const zeroSw = () => { S.sw = { on: false, t0: 0, c0: 0, val: 0, n: 0 }; };
      q('#Aut').checked = S.auto;
      q('#Aut').onchange = e => { S.auto = e.target.checked; zeroSw(); updateReadouts(); };
      if (el.chips) el.chips.onclick = e => { const b = e.target.closest('[data-l]'); if (b) setL(+b.dataset.l); };
      q('#bRel').onclick = releaseNow;
      q('#bStop').onclick = () => { resetPend(); updatePend(); };
      q('#bS1').onclick = () => {
        if (S.auto) {                                   /* أوتوماتيك: يسيب الكرة لو لسه، وبعدين يبدأ من أخفض نقطة */
          if (!S.released) releaseNow();
          const N = Math.max(1, Math.round(+el.Nin.value || ex.nOsc));
          S.sw = { on: false, t0: 0, c0: 0, val: 0, n: 0, armed: true, N: N }; updateReadouts(); return;
        }
        if (!S.released) return E.toast(X().startFirst, 'bad'); S.sw = { on: true, t0: S.simT, c0: S.cross, val: 0, n: 0 };
      };
      q('#bS2').onclick = () => { if (S.sw.armed) { zeroSw(); updateReadouts(); return; } if (!S.sw.on) return; const r = swVals(); S.sw = { on: false, t0: 0, c0: 0, val: r.v, n: r.n }; updateReadouts(); };
      q('#bS3').onclick = () => { zeroSw(); updateReadouts(); };
      q('#bAdd').onclick = addRow;
      E.setPanel(n, x.panelT); updateReadouts();
    }
    function updateReadouts() {
      if (!el.Lout) return;
      const x = X(), r = swVals();
      el.Lout.textContent = S.L.toFixed(1); el.Ltot.textContent = x.rulerRead + ': ' + S.L.toFixed(1) + ' cm  |  ' + fmt(x.ltot, { v: (S.L + S.r).toFixed(1), r: S.r.toFixed(2) });
      el.Aout.textContent = S.ang + '°'; el.Awarn.hidden = S.ang <= ex.maxAngle; el.Awarn.textContent = x.angWarn;
      el.swd.textContent = r.v.toFixed(2); el.nOsc.textContent = r.n % 1 ? r.n.toFixed(1) : r.n;
      if (el.swStat) el.swStat.textContent = S.sw.armed ? x.armed : (S.sw.on && S.sw.auto ? x.autoRun.replace('N', S.sw.N) : '');
      const key = S.rows.length + '|' + S.L;
      if (el.chips && key !== progKey) {
        progKey = key; const has = v => S.rows.some(r => Math.abs(r.L - v) < 0.01);
        el.prog.textContent = fmt(x.prog, { k: ex.suggestL.filter(has).length, n: ex.suggestL.length });
        el.chips.querySelectorAll('.lchip').forEach(b => { const v = +b.dataset.l; b.classList.toggle('done', has(v)); b.classList.toggle('cur', Math.abs(S.L - v) < 0.01); });
      }
    }
    let progKey = '';
    function setL(v) { S.L = v; if (el.Lr) el.Lr.value = v; resetPend(); updatePend(); }
    function addRow() {
      const x = X();
      if (S.sw.on) return E.toast(x.swRun, 'bad');
      if (S.sw.val <= 0) return E.toast(x.swEmpty, 'bad');
      const N = Math.max(1, Math.round(+el.Nin.value || 0));
      if (Math.abs(N - S.sw.n) >= 1) return E.toast(x.nDiff, 'bad');
      S.rows.push({ L: S.L, r: S.r, t: S.sw.val, N: N, a: S.ang }); saveRows(); progKey = '';
      if (!guided) return E.toast(x.added, 'good');
      const nxt = ex.suggestL.find(v => !S.rows.some(r => Math.abs(r.L - v) < 0.01));          /* الإرشادي: يروح للطول اللي بعده لوحده */
      if (nxt === undefined) { resetPend(); E.toast(x.allDone, 'good'); } else { setL(nxt); E.toast(x.added + ' ' + fmt(x.nextL, { v: nxt }), 'good'); }
    }

    /* ---------- قايمة المطلوب ---------- */
    function refreshCheck() {
      const x = X(), n = document.createElement('div');
      const needed = Object.keys(D.items).filter(k => D.items[k].needed);
      const usedIds = D.steps.slice(0, S.step).map(s => s.item);
      let h = '<h4>' + x.itemsH + '</h4><ul class="clist">' + needed.map(k => {
        const done = usedIds.indexOf(k) >= 0 || S.found[k];
        return '<li class="' + (done ? 'done' : '') + '">' + tr(D.items[k].name) + '</li>';
      }).join('') + '</ul><h4>' + x.stepsH + '</h4><ol class="clist" style="list-style:none">' + D.steps.map((s, i) =>
        '<li class="' + (i < S.step ? 'done' : (i === S.step ? 'cur' : '')) + '">' + tr(s.title) + '</li>').join('') + '</ol>';
      if (S.step < D.steps.length) {
        const st = D.steps[S.step];
        h += '<div class="stepbox"><b>' + tr(st.title) + '</b>' + tr(st.text) + '<br><i>' + tr(st.tip) + '</i></div>' +
          '<button class="small" id="hintB" type="button">' + x.hintBtn + '</button><div class="stepbox" id="hintT" hidden></div>';
      } else h += '<div class="stepbox">' + x.runGuide + '</div>';
      n.innerHTML = h; E.setCheck(n); refreshStepBar();
      const hb = n.querySelector('#hintB');
      if (hb) hb.onclick = () => {
        const st = D.steps[S.step], meta = D.items[st.item], t = n.querySelector('#hintT'); t.hidden = false;
        t.textContent = E.inv.find(q => q.id === st.item) ? fmt(x.useHint, { n: tr(meta.name) }) : tr(meta.where) + ' ' + x.goHint;
      };
    }

    /* ---------- شريط الخطوة الحالية (الإرشادي): خدني للقطعة ← ركّب القطعة ---------- */
    function refreshStepBar() {
      if (!guided || S.step >= D.steps.length) { E.setStepBar(null); return; }
      const x = X(), st = D.steps[S.step], meta = D.items[st.item], found = !!E.inv.find(q => q.id === st.item);
      const n = document.createElement('div');
      n.innerHTML = '<div class="sbhead"><span class="sbn">' + fmt(x.barStep, { i: S.step + 1, n: D.steps.length }) + '</span><b class="sbtitle">' + tr(st.title) + '</b></div>' +
        '<div class="sbtxt">' + tr(st.text) + (found ? '' : '<br><i>' + x.barWhere + tr(meta.where) + '</i>') + '</div><div class="sbbtns"></div>';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn main';
      if (!found) {
        b.textContent = x.goBtn;
        b.onclick = () => {                                   /* يقف قدام القطعة بالظبط وهو باصص عليها */
          const g = loose[st.item] ? loose[st.item].group.position : null;
          if (!g) return E.goTo(meta.station || 'benchL');
          E.goTo(meta.station === 'benchB' ? { x: g.x, z: -2.0, yaw: 0, pitch: -0.55 } : { x: -2.3, z: g.z, yaw: Math.PI / 2, pitch: -0.55 });
        };
      }
      else { b.textContent = x.useBtn; b.onclick = () => { E.goTo('table'); useStep(S.step); }; }
      n.querySelector('.sbbtns').appendChild(b); E.setStepBar(n);
    }

    /* ---------- النافذتين: النظري والنتايج ---------- */
    function showTheory() {
      const x = X(), li = a => '<ul>' + a.map(s => '<li>' + s + '</li>').join('') + '</ul>';
      E.modal(x.theoryB, '<h3>' + x.goal + '</h3><p>' + tr(D.goal) + '</p><h3>' + x.theory + '</h3>' +
        tr(D.theory).map(p => '<p>' + p + '</p>').join('') + '<div class="formula">' + D.formula + '</div>' +
        '<h3>' + x.prec + '</h3>' + li(tr(D.precautions)));
    }
    function fitLine(pts) {
      const n = pts.length; if (n < 2 || new Set(pts.map(p => p[0])).size < 2) return null;
      const mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
      let sxy = 0, sxx = 0; pts.forEach(p => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) * (p[0] - mx); });
      const m = sxy / sxx; return { m: m, b: my - m * mx };
    }
    function showResults() {
      const x = X(), ref = D.reference, root = document.createElement('div');
      const rows = S.rows.map(r => { const T0 = r.t / r.N; return { L: r.L, Lr: r.L + r.r, t: r.t, N: r.N, T: T0, T2: T0 * T0, a: r.a }; });
      let h = '<h3>' + x.myT + '</h3><div class="tw"><table><tr>' + x.cols.map(c => '<th>' + c + '</th>').join('') + '<th></th></tr>';
      if (!rows.length) h += '<tr><td colspan="7">' + x.empty + '</td></tr>';
      rows.forEach((r, i) => { h += '<tr><td>' + r.L + '</td><td>' + r.Lr.toFixed(1) + '</td><td>' + r.t.toFixed(2) + '</td><td>' + r.N + '</td><td>' + r.T.toFixed(3) + '</td><td>' + r.T2.toFixed(3) + '</td><td><button data-i="' + i + '" type="button" aria-label="delete">×</button></td></tr>'; });
      h += '</table></div><div class="row"><button class="btn" id="clr" type="button">' + x.clear + '</button></div>' +
        '<h3>' + x.grT + '</h3><canvas id="gr"></canvas><div class="gres" id="gres"></div>' +
        '<h3>' + x.docT + '</h3><div class="tw"><table><tr>' + (ref.headers[E.lang()] || ref.headers.ar).map(c => '<th>' + c + '</th>').join('') + '</tr>' +
        ref.rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table></div>' +
        '<p>' + tr(ref.slopeText) + '<br>' + tr(ref.gText) + '</p><img src="' + ref.tableImage + '" alt=""><img src="' + ref.graphImage + '" alt="">';
      root.innerHTML = h;
      E.modal(x.resB, root);
      const change = next => {
        const old = S.rows.slice(); S.rows = next; saveRows(); progKey = ''; showResults();
        E.undo(() => { S.rows = old.concat(S.rows.filter(r => !old.includes(r))); saveRows(); progKey = ''; showResults(); });
      };
      root.querySelector('#clr').onclick = () => change([]);
      root.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) change(S.rows.filter((r, i) => i !== +b.dataset.i)); });
      drawGraph(root.querySelector('#gr'), root.querySelector('#gres'), rows);
    }
    function drawGraph(g, out, rows) {
      const x = X(), dpr = window.devicePixelRatio || 1, w = g.clientWidth || 600, hh = g.clientHeight || 250;
      g.width = w * dpr; g.height = hh * dpr;
      const c = g.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mine = rows.map(r => [r.Lr, r.T2]), doc = D.reference.rows.map(r => [r[1], Math.pow(r[2] / 10, 2)]);
      const xmax = 100, ymax = Math.max(4, ...mine.map(p => p[1]), ...doc.map(p => p[1])) * 1.1;
      const ml = 44, mr = 12, mt = 12, mb = 34, pw = w - ml - mr, ph = hh - mt - mb;
      const X0 = v => ml + v / xmax * pw, Y0 = v => mt + ph - v / ymax * ph;
      c.font = '11px sans-serif'; c.strokeStyle = '#e1e8ec'; c.fillStyle = '#5d6d79'; c.lineWidth = 1;
      c.textAlign = 'center';
      for (let i = 0; i <= 5; i++) { const v = xmax * i / 5; c.beginPath(); c.moveTo(X0(v), mt); c.lineTo(X0(v), mt + ph); c.stroke(); c.fillText(Math.round(v), X0(v), hh - 18); }
      c.textAlign = 'right';
      for (let i = 0; i <= 5; i++) { const v = ymax * i / 5; c.beginPath(); c.moveTo(ml, Y0(v)); c.lineTo(ml + pw, Y0(v)); c.stroke(); c.fillText(v.toFixed(1), ml - 5, Y0(v) + 4); }
      c.strokeStyle = '#14212b'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(ml, mt); c.lineTo(ml, mt + ph); c.lineTo(ml + pw, mt + ph); c.stroke();
      c.fillStyle = '#14212b'; c.textAlign = 'center'; c.fillText('L + r (cm)', ml + pw / 2, hh - 4);
      c.save(); c.translate(11, mt + ph / 2); c.rotate(-Math.PI / 2); c.fillText('T² (s²)', 0, 0); c.restore();
      c.fillStyle = '#9aa7b2'; doc.forEach(p => { c.save(); c.translate(X0(p[0]), Y0(p[1])); c.rotate(Math.PI / 4); c.fillRect(-3.5, -3.5, 7, 7); c.restore(); });
      const f = fitLine(mine);
      if (f) { c.strokeStyle = '#d9962b'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0(0), Y0(f.b)); c.lineTo(X0(xmax), Y0(f.m * xmax + f.b)); c.stroke(); }
      c.fillStyle = '#1f6aa5'; mine.forEach(p => { c.beginPath(); c.arc(X0(p[0]), Y0(p[1]), 4, 0, 7); c.fill(); });
      c.textAlign = 'left'; c.fillStyle = '#1f6aa5'; c.fillText('● ' + x.legMine, ml + 8, mt + 12); c.fillStyle = '#7a8791'; c.fillText('◆ ' + x.legDoc, ml + 8, mt + 26);
      if (!f) { out.textContent = x.need2; return; }
      /* الميل من نقطتين على الخط (زي ورقة الدكتور)، وبعدين تحويل لمتر قبل ما نحسب g */
      const xs = mine.map(p => p[0]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = f.m * x1 + f.b, y2 = f.m * x2 + f.b;
      const ms = f.m * 100, gv = 4 * Math.PI * Math.PI / ms, er = Math.abs(gv - ex.g) / ex.g * 100, q1 = v => v.toFixed(1), q2 = v => v.toFixed(2);
      let h = '<div>' + fmt(x.pts, { x1: q1(x1), y1: q2(y1), x2: q1(x2), y2: q2(y2) }) + '</div>' +
        '<div>' + fmt(x.sl1, { x1: q1(x1), y1: q2(y1), x2: q1(x2), y2: q2(y2), m: f.m.toFixed(4) }) + '</div>' +
        '<div>' + fmt(x.sl2, { ms: q2(ms) }) + '</div><div>' + fmt(x.gSt, { ms: q2(ms), g: q2(gv) }) + '</div>' +
        '<div>' + x.errL + ': <b>' + er.toFixed(1) + '%</b></div>';
      const hints = [];
      if (rows.some(r => r.a > ex.maxAngle)) hints.push(x.hAng);
      if (rows.length < 5) hints.push(x.hFew);
      if (x2 - x1 < 25) hints.push(x.hSpr);
      if (!hints.length && er > 3) hints.push(x.hGen);
      h += hints.length ? '<div class="hints"><b>' + x.hintsT + '</b><ul>' + hints.map(t => '<li>' + t + '</li>').join('') + '</ul></div>' : '<div class="hints ok">' + x.hOk + '</div>';
      out.innerHTML = h;
    }

    /* ---------- حلقة التحديث ---------- */
    E.ticks.push((dt, t, real) => {
      E.keepAwake(S.released);
      if (S.released) {
        stepSim(real * S.speed); updatePend();
        if (S.autoDone) { E.toast(fmt(X().autoDone, { t: S.autoDone.t.toFixed(2), n: S.autoDone.n }), 'good'); S.autoDone = null; }
        updateReadouts();
      } else if (thread.visible) updatePend();
      if (guided) updateBeacons(t);
      hs.forEach(h => {
        if (!h.ring.visible) return;
        h.ring.position.copy(h.getPos()); h.ring.quaternion.copy(E.camera.quaternion); h.ring.scale.setScalar(1 + 0.14 * Math.sin(t * 5));
      });
    });

    E.mod = null;
    function menu() {
      const x = X();
      E.setMenu([{ label: x.theoryB, fn: showTheory }, { label: x.resB, fn: showResults }]);
    }
    updatePend(); updateHotspots(); menu(); refreshCheck();
    if (S.step === 0) E.toast({ ar: 'أنت في معمل الفيزياء. الجهاز متركب قدامك، دوّر على باقي الأدوات في المعمل.', en: 'You are in the physics lab. The stand is ready in front of you; find the rest of the equipment around the lab.' }[E.lang()]);

    /* استرجاع التركيب المحفوظ */
    const saved = Math.min(E.loadStep(), D.steps.length);
    for (let i = 0; i < saved; i++) {
      const id = D.steps[i].item, o = loose[id];
      if (o) { o.group.visible = false; E.removePickable(o.pk); }
      S.found[id] = true; if (i !== 3) applyStep[i]();   /* 3 = رسالة المعايرة */
    }
    if (saved) { S.step = saved; updateHotspots(); refreshCheck(); }

    return {
      onLang() { menu(); refreshCheck(); if (S.rulerOn || S.phase === 'run') buildPanel(); },
      onHold() {}
    };
  }
};
