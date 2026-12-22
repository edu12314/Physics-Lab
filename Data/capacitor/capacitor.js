/* تجربة المكثف (تفريغ RC)
   الجزء الأول (بيانات): نصوص وأدوات وخطوات وقراءات ورقة المعمل - عدّل فيها براحتك.
   الجزء التاني create(E): بيبني الجهاز 3D (لوحة القطع + جهاز التدريب + الملتيميتر) ويشغّل الخطوات والمحاكاة. */
window.LAB_DATA = window.LAB_DATA || {};
window.LAB_DATA.capacitor = {

  title: { ar: 'المكثف (تفريغ RC)', en: 'Capacitor (RC discharge)' },
  formula: 'V = V₀ · e^(−t / RC)',
  board: { ar: 'ln V = ln V₀ − t / RC   ،   τ = RC', en: 'ln V = ln V₀ − t / RC   ,   τ = RC' },
  /* وقفة الطالب قدام الترابيزة (بتغيّر وقفة «ترابيزتي» للتجربة دي بس) */
  table: { x: 0.02, z: 1.3, yaw: 0, pitch: -0.78 },
  zoom: 17,   /* قد إيه الموبايل يقرّب وهو قاعد */
  /* أزرار تقريب على كل جهاز (بتظهر جنب أزرار التنقل) */
  stations: [
    { id: 'setView', label: { ar: 'لوحة القطع', en: 'Components' }, pos: { x: -0.62, z: 1.02, yaw: 0, pitch: -1.0 } },
    { id: 'kitView', label: { ar: 'جهاز التدريب', en: 'Training kit' }, pos: { x: 0.33, z: 1.02, yaw: 0, pitch: -1.0 } },
    { id: 'meterView', label: { ar: 'الملتيميتر', en: 'Multimeter' }, pos: { x: 0.86, z: 1.04, yaw: 0, pitch: window.matchMedia('(pointer:coarse)').matches ? -0.88 : -1.02 } }
  ],
  tut1: {
    ar: 'هتركّب دايرة فيها مكثف 100µF ومقاومة 1MΩ على جهاز التدريب، تشحن المكثف بـ 5V، تفصل المصدر وتسجّل الجهد بالملتيميتر كل 15 ثانية، وبعدين ترسم V–t و ln V–t وتطلّع ثابت الزمن τ.',
    en: 'You will build a circuit with a 100µF capacitor and a 1MΩ resistor on the training kit, charge it to 5V, disconnect the supply and log the voltage with the multimeter every 15 s, then plot V–t and ln V–t and find the time constant τ.'
  },

  goal: {
    ar: 'دراسة تفريغ مكثف خلال مقاومة، ورسم العلاقة بين الجهد والزمن (V–t) وبين ln V والزمن، وإيجاد ثابت الزمن τ = RC بطريقتين.',
    en: 'Study the discharge of a capacitor through a resistor, plot V–t and ln V–t, and find the time constant τ = RC in two ways.'
  },
  theory: {
    ar: [
      'لما نشحن مكثف سعته C لجهد V₀ وبعدين نوصّله بمقاومة R، بيبدأ يفرّغ والجهد عليه بينقص مع الزمن بشكل أُسّي: V = V₀ · e^(−t/RC).',
      'ثابت الزمن τ = RC هو الزمن اللي الجهد ينزل فيه لـ 37% من قيمته الابتدائية (V = 0.37 V₀، لأن 1/e ≈ 0.368).',
      'بأخذ اللوغاريتم الطبيعي: ln V = ln V₀ − t / RC، يعني رسم ln V مع t خط مستقيم ميله = −1/RC، وبالتالي τ = −1 / الميل، ومنها C = τ / R.',
      'الملتيميتر مقاومته الداخلية كبيرة (حوالي 10 MΩ) وبتتوصل على التوازي مع المكثف، وقيمة المكثف الحقيقية بتختلف شوية عن المكتوبة (تفاوت التصنيع)، عشان كده τ المقاسة بتطلع قريبة من RC النظرية مش مطابقة تمامًا.'
    ],
    en: [
      'Charge a capacitor C to V₀, then connect it across a resistor R. It discharges and its voltage falls exponentially: V = V₀ · e^(−t/RC).',
      'The time constant τ = RC is the time for the voltage to fall to 37% of its initial value (V = 0.37 V₀, since 1/e ≈ 0.368).',
      'Taking the natural log: ln V = ln V₀ − t / RC. So ln V against t is a straight line with slope −1/RC, and τ = −1 / slope, then C = τ / R.',
      'The multimeter has a large internal resistance (about 10 MΩ) in parallel with the capacitor, and the real capacitance differs a little from the printed value (tolerance), so the measured τ is close to, not exactly, the nominal RC.'
    ]
  },
  precautions: {
    ar: [
      'استنى المكثف يتشحن تمامًا (V ≈ 5.26 V) قبل ما تفصل المصدر.',
      'ظبّط مؤشر الملتيميتر على DCV مدى 20V عشان تقرا بدقة 0.01 فولت.',
      'ابدأ الساعة في نفس لحظة فصل المصدر، وسجّل الجهد عند أزمنة منتظمة (كل 15 ثانية مثلًا) لحد حوالي 165 ثانية.',
      'القطبية: المكثف الإلكتروليتي له طرف موجب (+) لازم يتوصّل بالموجب.',
      'ما تلمسش أطراف المكثف بإيدك وهو بيفرّغ عشان ما تأثرش على القراءة.'
    ],
    en: [
      'Wait for the capacitor to charge fully (V ≈ 5.26 V) before disconnecting the supply.',
      'Set the multimeter dial to DCV, 20V range, for 0.01 V resolution.',
      'Start the clock the moment you disconnect the supply, and read V at regular times (e.g. every 15 s) up to about 165 s.',
      'Polarity: the electrolytic capacitor has a (+) lead that must go to the positive side.',
      'Do not touch the capacitor leads while it discharges; it would change the reading.'
    ]
  },

  /* الأدوات: needed = مطلوبة، غير كده = مش مطلوبة (للتشتيت) */
  items: {
    cap:   { needed: true, station: 'table', color: '#2b2b2b', name: { ar: 'مكثف 100µF 25V', en: '100µF 25V capacitor' },
             where: { ar: 'على لوحة القطع (Plug-in Components Set) اللي على شمال الجهاز، في الصف البعيد: «100uF 25V».', en: 'On the Plug-in Components Set at the left of the kit, far row: "100uF 25V".' } },
    res:   { needed: true, station: 'table', color: '#d8d0b4', name: { ar: 'مقاومة 1MΩ 1W', en: '1MΩ 1W resistor' },
             where: { ar: 'على لوحة القطع، في الصف القريب منك: «1MΩ 1W».', en: 'On the components set, in the row nearest to you: "1MΩ 1W".' } },
    jumpers:{ needed: true, station: 'benchL', color: '#c62828', name: { ar: 'سلكين توصيل قصيرين', en: 'Two short jumper wires' },
             where: { ar: 'على دكة الشمال، في صينية زرقا.', en: 'On the left bench, in a blue tray.' } },
    leads: { needed: true, station: 'benchL', color: '#e53935', name: { ar: 'سلكين المصدر (أحمر وأسود)', en: 'Supply leads (red and black)' },
             where: { ar: 'على دكة الشمال، ملفوفين جنب الصينية الزرقا.', en: 'On the left bench, coiled next to the blue tray.' } },
    probes:{ needed: true, station: 'benchL', color: '#555555', name: { ar: 'سلكين الملتيميتر', en: 'Multimeter leads' },
             where: { ar: 'على دكة الشمال، في المنتصف.', en: 'On the left bench, in the middle.' } },
    stopwatch: { needed: true, station: 'benchL', color: '#c0392b', name: { ar: 'ساعة إيقاف', en: 'Stopwatch' },
             where: { ar: 'على دكة الشمال، قرب نهايتها.', en: 'On the left bench, near the far end.' } },
    battery: { needed: false, color: '#3a7d44', name: { ar: 'بطارية 9V', en: '9V battery' },
             wrong: { ar: 'البطارية مش مطلوبة، المصدر هو الـ 5V الثابت في جهاز التدريب.', en: 'No battery needed: the supply is the fixed 5V of the training kit.' } },
    bulb:  { needed: false, color: '#e8d27a', name: { ar: 'لمبة صغيرة', en: 'Small lamp' },
             wrong: { ar: 'اللمبة مش داخلة في التجربة دي.', en: 'A lamp is not part of this experiment.' } },
    c10:   { needed: false, color: '#d8d0b4', name: { ar: 'مكثف 10µF', en: '10µF capacitor' },
             wrong: { ar: 'ده مكثف 10µF. المطلوب 100µF (τ هتطلع 10 ثواني بس).', en: 'That is 10µF. You need 100µF.' } },
    c47:   { needed: false, color: '#d8d0b4', name: { ar: 'مكثف 47µF', en: '47µF capacitor' },
             wrong: { ar: 'ده مكثف 47µF. المطلوب 100µF.', en: 'That is 47µF. You need 100µF.' } },
    r470:  { needed: false, color: '#d8d0b4', name: { ar: 'مقاومة 470Ω', en: '470Ω resistor' },
             wrong: { ar: 'مقاومة 470Ω صغيرة جدًا والمكثف هيفرّغ في أجزاء من الثانية. المطلوب 1MΩ.', en: '470Ω is far too small; it would discharge in a fraction of a second. You need 1MΩ.' } },
    r1k:   { needed: false, color: '#d8d0b4', name: { ar: 'مقاومة 1kΩ', en: '1kΩ resistor' },
             wrong: { ar: 'مقاومة 1kΩ مش المطلوبة. المطلوب 1MΩ (مليون أوم).', en: '1kΩ is not the one. You need 1MΩ.' } },
    dio:   { needed: false, color: '#d8d0b4', name: { ar: 'ديود 1N4007', en: '1N4007 diode' },
             wrong: { ar: 'الديود مش داخل في تجربة تفريغ المكثف.', en: 'A diode is not part of the capacitor discharge experiment.' } }
  },

  /* خطوات التركيب. الجهاز (لوحة القطع وجهاز التدريب والملتيميتر) موجودين أصلًا على ترابيزتك */
  steps: [
    { item: 'cap',
      title: { ar: 'ركّب المكثف 100µF على المربع 12', en: 'Plug the 100µF capacitor into square 12' },
      text: { ar: 'خد المكثف من لوحة القطع وركّبه على جهاز التدريب في المربع رقم 12 (الدبوس + على الشمال).',
              en: 'Take the capacitor from the components set and plug it into square 12 of the training kit (+ pin on the left).' },
      tip: { ar: 'الدايرة الصفرا على المربع 12.', en: 'The ring is on square 12.' } },
    { item: 'res',
      title: { ar: 'ركّب المقاومة 1MΩ على المربع 19', en: 'Plug the 1MΩ resistor into square 19' },
      text: { ar: 'المقاومة هتتوصل على التوازي مع المكثف، وهي اللي هيفرّغ المكثف من خلالها. ركّبها في المربع 19 (تحت المكثف).',
              en: 'The resistor goes in parallel with the capacitor and the capacitor discharges through it. Plug it into square 19 (below the capacitor).' },
      tip: { ar: 'الدايرة على المربع 19.', en: 'The ring is on square 19.' } },
    { item: 'jumpers',
      title: { ar: 'وصّل المكثف بالمقاومة بالسلكين القصيرين', en: 'Join the capacitor and resistor with the short wires' },
      text: { ar: 'السلك الأحمر بين الطرفين الموجبين، والأسود بين الطرفين السالبين. كده بقوا على التوازي.',
              en: 'Red wire between the positive sides, black wire between the negative sides. Now they are in parallel.' },
      tip: { ar: 'الدايرة بين المربعين 12 و 19.', en: 'The ring is between squares 12 and 19.' } },
    { item: 'leads',
      title: { ar: 'وصّل المصدر 5V بالدايرة', en: 'Connect the 5V supply to the circuit' },
      text: { ar: 'الأحمر من فيش +5V في «FIXED DC VOLTAGE» والأسود من GND، وطرفهم التاني على المربع 12 (جنب المكثف).',
              en: 'Red from the +5V jack under "FIXED DC VOLTAGE", black from GND; the other ends go to square 12 beside the capacitor.' },
      tip: { ar: 'الدايرة على فيش +5V و GND في اللوحة.', en: 'The ring is on the +5V / GND jacks on the panel.' } },
    { item: 'probes',
      title: { ar: 'وصّل الملتيميتر على التوازي مع المكثف', en: 'Connect the multimeter across the capacitor' },
      text: { ar: 'الأحمر في فيش VΩ والأسود في COM، وطرفهم التاني على المربع 19 (نفس نقطتي المكثف). الفولتميتر دايمًا بيتوصل على التوازي.',
              en: 'Red into the VΩ jack and black into COM; the other ends go to square 19 (same nodes as the capacitor). A voltmeter always goes in parallel.' },
      tip: { ar: 'الدايرة عند فيشات الملتيميتر.', en: 'The ring is at the multimeter jacks.' } },
    { item: 'stopwatch',
      title: { ar: 'حط ساعة الإيقاف على الترابيزة', en: 'Put the stopwatch on the bench' },
      text: { ar: 'هتستخدمها لقياس زمن التفريغ. بعد كده التركيب يخلص وتبدأ القياس.',
              en: 'You will use it to time the discharge. Then assembly is done and you start measuring.' },
      tip: { ar: 'الدايرة على الترابيزة قدامك.', en: 'The ring is on the table in front of you.' } }
  ],

  experiment: { R: 1e6, Cn: 100e-6, Vs: 5.26, tau: 100, step: 15, tmax: 165, tauCharge: 0.35 },

  /* قراءات ورقة المعمل (V بالفولت ، ln V زي ما مكتوبة في الورقة) */
  reference: {
    headers: { ar: ['t (ث)', 'V (فولت)', 'ln V'], en: ['t (s)', 'V (volt)', 'ln V'] },
    rows: [[0, 5.26, 1.7], [15, 4.52, 1.5], [30, 3.87, 1.4], [45, 3.36, 1.2], [60, 2.84, 1.04], [75, 2.49, 0.91],
           [90, 2.15, 0.76], [105, 1.83, 0.6], [120, 1.58, 0.46], [135, 1.35, 0.3], [150, 1.17, 0.15], [165, 1.01, 0]],
    tauText: { ar: 'من رسم V–t: τ ≈ 94.5 ث  |  من ميل ln V–t: τ ≈ 87.5 ث  |  النظري RC = 100 ث', en: 'From V–t: τ ≈ 94.5 s  |  from the ln V–t slope: τ ≈ 87.5 s  |  nominal RC = 100 s' },
    image: 'Data/capacitor/doctor-notebook.jpg'
  },

  /* ============================================================ */
  create(E) {
    const D = this, T = E.THREE, tr = E.tr, std = E.std, ex = D.experiment;
    const guided = E.mode === 'guided', hitK = guided ? 1.7 : 1;
    const V = (x, y, z) => new T.Vector3(x, y, z);
    const TOP = 0.9, PI = Math.PI;
    const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k]);
    const rnd = (a, b) => a + Math.random() * (b - a);

    const XS = {
      ar: {
        itemsH: 'الأدوات اللي لازم تلاقيها', stepsH: 'خطوات التركيب', hintBtn: 'تلميح: فين القطعة؟',
        picked: 'مسكت: ', needFind: 'لسه ملقتش «{n}». دوّر عليها (جرّب زر التلميح).', needSel: 'اختار «{n}» من الشنطة الأول عشان تمسكها.',
        wrongItem: 'دي مش القطعة المناسبة للخطوة دي. المطلوب: «{n}».',
        useHint: 'معاك «{n}». افتح الشنطة (زرار الشنطة أو B) واسحبها وسيبها على الدايرة الصفرا في الجهاز.',
        goHint: 'اتمشى ناحية المكان بزرار التنقل فوق، أو بـ WASD.',
        barStep: 'خطوة {i} من {n}', goBtn: 'خدني للقطعة', useBtn: 'ركّب القطعة', barWhere: 'مكانها: ',
        runGuide: 'القياس: 1) شغّل المصدر واستنى المكثف يتشحن (حوالي 5.26 V). 2) افصل المصدر والساعة هتبدأ من صفر. 3) سجّل V كل 15 ثانية لحد 165 ثانية. 4) افتح «جدولي ونتائجي».',
        done: 'خلصت التركيب! ',
        panelT: 'لوحة التجربة', supT: 'مصدر الجهد (5V)', supOn: 'شغّل المصدر', supOff: 'افصل المصدر', supS0: 'المصدر مفصول', supS1: 'المصدر شغّال',
        rngT: 'مؤشر الملتيميتر (Dial)', swT: 'الساعة (ث)', off: 'مقفول (OFF)',
        charging: 'المكثف بيتشحن...', charged: 'المكثف اتشحن. تقدر تفصل المصدر دلوقتي.',
        early: 'فصلت بدري: المكثف لسه ما اتشحنش كفاية (استنى لحد ما القراءة توصل حوالي 5.26 V).',
        auto: 'ساعة أوتوماتيك: تبدأ لما تفصل المصدر وتقف كل 15 ثانية عشان تسجّل', start: 'ابدأ', stopSw: 'وقّف', resetSw: 'صفّر',
        record: 'سجّل القراءة', mark: 'الساعة وقفت عند t = {t} ث، والقراءة {v}. دوس «سجّل القراءة».',
        needWait: 'استنى لحد ما الساعة توقف عند {t} ث وبعدين سجّل.', noRead: 'الشاشة مفيهاش قراءة صالحة. راجع مؤشر الملتيميتر (DCV مدى 20V) والتوصيل.',
        dup: 'القراءة عند الزمن ده متسجلة قبل كده.', added: 'اتسجلت القراءة. ', allDone: 'خلصت القراءات لحد 165 ث! افتح «جدولي ونتائجي».',
        prog: 'القراءات: {k} من {n}', resetB: 'تفريغ سريع وإعادة', resetD: 'المكثف اتفرّغ والساعة اتصفّرت. شغّل المصدر تاني لو عايز تعيد.',
        rngWarn: 'المدى ده مش مناسب: القراءة هتبقى ناقصة الدقة أو (OL). استخدم DCV 20V.',
        idle: 'شغّل المصدر عشان يتشحن المكثف.', discharging: 'التفريغ شغّال. {c}', stopped: 'الساعة واقفة.', waitRec: 'سجّل القراءة عشان تكمّل.',
        theoryB: 'النظري', resB: 'جدولي ونتائجي', goal: 'الهدف', theory: 'الفكرة النظرية', prec: 'احتياطات وأخطاء شائعة',
        myT: 'قراءاتي', cols: ['t (ث)', 'V (فولت)', 'ln V'], empty: 'مفيش قراءات لسه', clear: 'امسح الجدول',
        g1: 'الرسم الأول: V مع t', g2: 'الرسم التاني: ln V مع t', docT: 'قراءات ورقة المعمل (مرجع)', legMine: 'قراءاتي', legDoc: 'الورقة المرجعية',
        need3: 'سجّل 3 قراءات على الأقل بأزمنة مختلفة (الأفضل 12 قراءة) عشان تتحسب النتايج.',
        v0: 'V₀ = {v} فولت', tgt: '0.37 × V₀ = {v} فولت',
        t1: 'من الرسم الأول: الزمن اللي الجهد ينزل فيه لـ 0.37 V₀ هو τ = <b>{t}</b> ث',
        t1none: 'الجهد ما نزلش لحد 37% من V₀. كمّل القياس لوقت أطول.',
        pts: 'نقطتين على الخط المستقيم: ({x1} ، {y1}) و ({x2} ، {y2})',
        sl: 'الميل = Δy / Δx = ({y2} − {y1}) / ({x2} − {x1}) = <b>{m}</b> ث⁻¹',
        t2: 'τ = −1 / الميل = <b>{t}</b> ث', cC: 'C = τ / R = {t} ث / 1MΩ = <b>{c}</b> µF',
        th: 'القيمة النظرية: RC = 1MΩ × 100µF = <b>100</b> ث', er1: 'الخطأ في τ (من الرسم الأول): <b>{e}%</b>', er2: 'الخطأ في τ (من الرسم التاني): <b>{e}%</b>',
        hintsT: 'ملاحظات لتحسين النتيجة:', hFew: 'سجّل قراءات أكتر (12 قراءة كل 15 ثانية لحد 165 ث).', hLate: 'كمّل القياس لحد حوالي 165 ث (أكبر من τ) عشان الخط المستقيم يتحدد كويس.',
        hStart: 'مفيش قراءة عند t = 0. القراءة الأولى (V₀) مهمة.', hRng: 'بعض القراءات اتاخدت على مدى غير 20V، فدقتها أقل.', hOk: 'نتيجة ممتازة وقريبة من القيمة النظرية.', hGen: 'راجع التوقيت والقراءات: ابدأ الساعة مع فصل المصدر بالظبط.',
        needOff: 'افصل المصدر الأول عشان يبدأ التفريغ.', dialTip: 'مؤشر الملتيميتر', swTip: 'زرار تشغيل المصدر', run: 'تشغيل {n}', lcdAlt: 'شاشة الملتيميتر'
      },
      en: {
        itemsH: 'Equipment to find', stepsH: 'Assembly steps', hintBtn: 'Hint: where is it?',
        picked: 'Picked up: ', needFind: 'You have not found "{n}" yet. Look around (try the hint button).', needSel: 'Select "{n}" in the bag first to hold it.',
        wrongItem: 'Wrong item for this step. You need: "{n}".',
        useHint: 'You have "{n}". Open the bag (button or B) and drag it onto the yellow ring on the apparatus.',
        goHint: 'Use the quick-travel buttons above or WASD to walk over.',
        barStep: 'Step {i} of {n}', goBtn: 'Take me to it', useBtn: 'Install it', barWhere: 'Where: ',
        runGuide: 'Measuring: 1) switch the supply on and wait for the capacitor to charge (about 5.26 V). 2) disconnect the supply; the clock starts at zero. 3) record V every 15 s up to 165 s. 4) open "My table and results".',
        done: 'Assembly complete! ',
        panelT: 'Experiment panel', supT: 'Voltage supply (5V)', supOn: 'Switch supply on', supOff: 'Disconnect supply', supS0: 'Supply disconnected', supS1: 'Supply on',
        rngT: 'Multimeter dial', swT: 'Clock (s)', off: 'OFF',
        charging: 'Capacitor is charging...', charged: 'Capacitor charged. You can disconnect the supply now.',
        early: 'Too early: the capacitor is not fully charged (wait until the reading is about 5.26 V).',
        auto: 'Auto clock: starts when you disconnect the supply and pauses every 15 s so you can record', start: 'Start', stopSw: 'Stop', resetSw: 'Reset',
        record: 'Record reading', mark: 'Clock paused at t = {t} s, reading {v}. Press "Record reading".',
        needWait: 'Wait until the clock pauses at {t} s, then record.', noRead: 'The display has no valid reading. Check the dial (DCV, 20V range) and the wiring.',
        dup: 'A reading at this time is already recorded.', added: 'Reading recorded. ', allDone: 'All readings up to 165 s done! Open "My table and results".',
        prog: 'Readings: {k} of {n}', resetB: 'Quick discharge and reset', resetD: 'Capacitor discharged and clock reset. Switch the supply on to repeat.',
        rngWarn: 'This range is not suitable: poor resolution or (OL). Use DCV 20V.',
        idle: 'Switch the supply on to charge the capacitor.', discharging: 'Discharging. {c}', stopped: 'Clock stopped.', waitRec: 'Record the reading to continue.',
        theoryB: 'Theory', resB: 'My table and results', goal: 'Aim', theory: 'Theory', prec: 'Precautions and common mistakes',
        myT: 'My readings', cols: ['t (s)', 'V (volt)', 'ln V'], empty: 'No readings yet', clear: 'Clear table',
        g1: 'Graph 1: V against t', g2: 'Graph 2: ln V against t', docT: 'Lab sheet readings (reference)', legMine: 'Mine', legDoc: 'Reference sheet',
        need3: 'Record at least 3 readings at different times (12 is best) to get results.',
        v0: 'V₀ = {v} volt', tgt: '0.37 × V₀ = {v} volt',
        t1: 'From graph 1: the time for V to fall to 0.37 V₀ is τ = <b>{t}</b> s',
        t1none: 'V never fell to 37% of V₀. Keep measuring for longer.',
        pts: 'Two points on the straight line: ({x1} , {y1}) and ({x2} , {y2})',
        sl: 'Slope = Δy / Δx = ({y2} − {y1}) / ({x2} − {x1}) = <b>{m}</b> s⁻¹',
        t2: 'τ = −1 / slope = <b>{t}</b> s', cC: 'C = τ / R = {t} s / 1MΩ = <b>{c}</b> µF',
        th: 'Nominal value: RC = 1MΩ × 100µF = <b>100</b> s', er1: 'Error in τ (graph 1): <b>{e}%</b>', er2: 'Error in τ (graph 2): <b>{e}%</b>',
        hintsT: 'Notes to improve the result:', hFew: 'Record more readings (12 readings, every 15 s up to 165 s).', hLate: 'Continue to about 165 s (longer than τ) to define the straight line well.',
        hStart: 'No reading at t = 0. The first reading (V₀) matters.', hRng: 'Some readings used a range other than 20V, so they are less precise.', hOk: 'Excellent result, close to the nominal value.', hGen: 'Check timing and readings: start the clock exactly when you disconnect the supply.',
        needOff: 'Disconnect the supply first to start the discharge.', dialTip: 'Multimeter dial', swTip: 'Supply power switch', run: 'Run {n}', lcdAlt: 'Multimeter display'
      }
    };
    const X = () => XS[E.lang()];

    /* ---------------- الحالة ---------------- */
    const RNG = [
      { id: 'off', lab: 'OFF' },
      { id: '200m', lab: 'DCV 200m', dec: 1, max: 199.9, k: 1000, unit: 'mV' },
      { id: '2', lab: 'DCV 2', dec: 3, max: 1.999, k: 1, unit: 'V' },
      { id: '20', lab: 'DCV 20', dec: 2, max: 19.99, k: 1, unit: 'V' },
      { id: '200', lab: 'DCV 200', dec: 1, max: 199.9, k: 1, unit: 'V' },
      { id: 'acv', lab: 'ACV', ac: true },
      { id: 'ohm', lab: 'Ω', ohm: true }
    ];
    const R20 = 3, DIAL_A = i => -2.2 + i * 0.62;
    const S = {
      step: 0, found: {}, phase: 'asm', supply: false, Vc: 0, V0: 0, tau: 100, rng: guided ? R20 : 0, auto: guided,
      clock: { on: false, t: 0 }, markT: null, pause: false, rows: [], run: 0, noise: 0, disp: { txt: '', val: null, over: false, unit: 'V' }
    };
    function newRun() { S.V0 = ex.Vs + rnd(-0.03, 0.03); S.tau = ex.tau * (1 + rnd(-0.015, 0.015)); }
    newRun();
    try { S.rows = JSON.parse(localStorage.getItem('lab_rows_capacitor') || '[]'); } catch (e) { S.rows = []; }
    S.run = S.rows.reduce((m, r) => Math.max(m, r.run || 0), 0);
    const saveRows = () => { try { localStorage.setItem('lab_rows_capacitor', JSON.stringify(S.rows)); } catch (e) {} };
    const curRows = () => S.rows.filter(r => r.run === S.run).sort((a, b) => a.t - b.t);

    /* ---------------- أدوات رسم ---------------- */
    const rr = (c, x, y, w, h, r) => {
      c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    };
    const mkTex = (w, h, draw) => { const t = E.tex(w, h, draw, 1, 1); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return t; };
    const lamb = o => new T.MeshLambertMaterial(o);
    const FONT = 'Segoe UI, Tahoma, Arial, sans-serif';

    /* رموز الدوائر الكهربية داخل مستطيل (حوالين المركز cx,cy) */
    function sym(c, k, cx, cy, w, h, col) {
      c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(1.8, h * 0.06); c.lineCap = 'round'; c.lineJoin = 'round';
      const hw = w / 2, hh = h / 2;
      const L = (a, b, d, e) => { c.beginPath(); c.moveTo(cx + a, cy + b); c.lineTo(cx + d, cy + e); c.stroke(); };
      const tri = (x0, dir) => { c.beginPath(); c.moveTo(cx + x0, cy - hh * 0.55); c.lineTo(cx + x0, cy + hh * 0.55); c.lineTo(cx + x0 + dir * hw * 0.5, cy); c.closePath(); c.fill(); };
      const arrows = (x0, y0) => { for (let i = 0; i < 2; i++) L(x0 + i * hw * 0.2, y0 + i * hh * 0.12, x0 + hw * 0.22 + i * hw * 0.2, y0 - hh * 0.35 + i * hh * 0.12); };
      const txt = (s, x, y, size) => { c.font = '700 ' + Math.round(size) + 'px ' + FONT; c.textAlign = 'center'; c.fillText(s, cx + x, cy + y); };
      switch (k) {
        case 'res': L(-hw, 0, -hw * 0.55, 0); L(hw * 0.55, 0, hw, 0); c.strokeRect(cx - hw * 0.55, cy - hh * 0.38, hw * 1.1, hh * 0.76); break;
        case 'cap': L(-hw, 0, -hw * 0.12, 0); L(hw * 0.12, 0, hw, 0); L(-hw * 0.12, -hh * 0.75, -hw * 0.12, hh * 0.75); L(hw * 0.12, -hh * 0.75, hw * 0.12, hh * 0.75); txt('+', -hw * 0.5, -hh * 0.35, h * 0.34); break;
        case 'ind': L(-hw, 0, -hw * 0.62, 0); L(hw * 0.62, 0, hw, 0); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(cx - hw * 0.465 + i * hw * 0.31, cy, hw * 0.155, PI, 0); c.stroke(); } break;
        case 'dio': L(-hw, 0, -hw * 0.28, 0); L(hw * 0.28, 0, hw, 0); tri(-hw * 0.28, 1); L(hw * 0.28, -hh * 0.55, hw * 0.28, hh * 0.55); break;
        case 'zen': L(-hw, 0, -hw * 0.28, 0); L(hw * 0.28, 0, hw, 0); tri(-hw * 0.28, 1); L(hw * 0.28, -hh * 0.55, hw * 0.28, hh * 0.55); L(hw * 0.28, -hh * 0.55, hw * 0.16, -hh * 0.72); L(hw * 0.28, hh * 0.55, hw * 0.4, hh * 0.72); break;
        case 'diac': L(-hw, 0, -hw * 0.4, 0); L(hw * 0.4, 0, hw, 0); tri(-hw * 0.4, 1); tri(hw * 0.4, -1); break;
        case 'led': L(-hw, 0, -hw * 0.28, 0); L(hw * 0.28, 0, hw, 0); tri(-hw * 0.28, 1); L(hw * 0.28, -hh * 0.55, hw * 0.28, hh * 0.55); arrows(-hw * 0.05, -hh * 0.45); break;
        case 'ldr': L(-hw, 0, -hw * 0.5, 0); L(hw * 0.5, 0, hw, 0); c.strokeRect(cx - hw * 0.4, cy - hh * 0.3, hw * 0.8, hh * 0.6); c.beginPath(); c.arc(cx, cy, hh * 0.75, 0, 7); c.stroke(); arrows(-hw * 0.75, -hh * 0.5); break;
        case 'ntc': case 'ptc': L(-hw, 0, -hw * 0.55, 0); L(hw * 0.55, 0, hw, 0); c.strokeRect(cx - hw * 0.55, cy - hh * 0.38, hw * 1.1, hh * 0.76); L(-hw * 0.7, hh * 0.7, hw * 0.7, -hh * 0.7); break;
        case 'sw': c.beginPath(); c.arc(cx - hw * 0.5, cy, hh * 0.13, 0, 7); c.fill(); c.beginPath(); c.arc(cx + hw * 0.5, cy, hh * 0.13, 0, 7); c.fill(); L(-hw * 0.5, 0, hw * 0.3, -hh * 0.55); break;
        case 'npn': case 'pnp': case 'fet': {
          c.beginPath(); c.arc(cx + hw * 0.05, cy, hh * 0.85, 0, 7); c.stroke();
          L(-hw * 0.85, 0, -hw * 0.12, 0); L(-hw * 0.12, -hh * 0.5, -hw * 0.12, hh * 0.5);
          L(-hw * 0.12, -hh * 0.25, hw * 0.4, -hh * 0.72); L(-hw * 0.12, hh * 0.25, hw * 0.4, hh * 0.72);
          c.font = '700 ' + Math.round(h * 0.2) + 'px ' + FONT; c.textAlign = 'center'; c.fillText('B', cx - hw * 0.62, cy - hh * 0.2);
          break;
        }
        case 'wire': L(-hw * 1.05, 0, hw * 1.05, 0); break;
        default: break;
      }
    }

    /* كتلة قطعة (مكعب كريمي عليه الرمز والقيمة) */
    function drawBlock(c, spec, x, y, w, h) {
      const p = spec.split(':'), k = p[0], a = p[1] || '', b = p[2] || '';
      const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#f8f4e6'); g.addColorStop(1, '#e2d9bc');
      c.fillStyle = g; rr(c, x + 2, y + 2, w - 4, h - 4, h * 0.13); c.fill(); c.strokeStyle = '#b3a782'; c.lineWidth = 1.5; c.stroke();
      const col = '#14171a';
      if (k === 'wire') { sym(c, 'wire', x + w / 2, y + h / 2, w * 0.82, h * 0.5, col); return; }
      if (k === 'ecap') {                                       /* مكثف إلكتروليتي على كارت أخضر */
        c.fillStyle = '#2f4a2e'; rr(c, x + w * 0.2, y + h * 0.14, w * 0.6, h * 0.72, 4); c.fill();
        const rg = c.createRadialGradient(x + w * 0.46, y + h * 0.44, 2, x + w / 2, y + h / 2, h * 0.34); rg.addColorStop(0, '#6a6a6a'); rg.addColorStop(1, '#151515');
        c.fillStyle = rg; c.beginPath(); c.arc(x + w / 2, y + h / 2, h * 0.3, 0, 7); c.fill();
        c.fillStyle = '#e6e6e6'; c.font = '700 ' + Math.round(h * 0.2) + 'px ' + FONT; c.textAlign = 'center'; c.fillText('+', x + w / 2 - h * 0.12, y + h * 0.56);
        c.fillStyle = '#b89a4a'; c.fillRect(x + w * 0.24, y + h * 0.3, 5, 5); c.fillRect(x + w * 0.24, y + h * 0.62, 5, 5); return;
      }
      const tc = (k === 'npn' || k === 'pnp' || k === 'fet');
      if (tc) {                                                 /* ستيكر أزرق + اسم الترانزستور */
        c.fillStyle = '#2a63b0'; rr(c, x + w * 0.07, y + h * 0.1, w * 0.16, h * 0.34, 4); c.fill();
        c.fillStyle = '#fff'; c.font = '700 ' + Math.round(h * 0.2) + 'px ' + FONT; c.textAlign = 'center'; c.fillText('A', x + w * 0.15, y + h * 0.34);
      }
      c.fillStyle = col; c.textAlign = tc ? 'right' : 'left';
      c.font = '700 ' + Math.round(h * 0.215) + 'px ' + FONT; c.fillText(a, tc ? x + w - 8 : x + 9, y + h * 0.27);
      if (b && !tc) { c.textAlign = 'right'; c.font = '600 ' + Math.round(h * 0.19) + 'px ' + FONT; c.fillText(b, x + w - 9, y + h * 0.27); }
      if (tc) { c.font = '600 ' + Math.round(h * 0.17) + 'px ' + FONT; c.textAlign = 'right'; c.fillText(b, x + w - 8, y + h * 0.9); }
      if (k === 'led') { c.textAlign = 'left'; c.font = '700 ' + Math.round(h * 0.17) + 'px ' + FONT; c.fillText(a, x + 9, y + h * 0.9); }
      if (k === 'ind') { c.textAlign = 'left'; }
      sym(c, k, x + w * (tc ? 0.5 : 0.5), y + h * 0.62, w * (tc ? 0.5 : 0.6), h * 0.42, col);
    }

    /* شاشة LCD سباعية القطع */
    const SEGS = { '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg', '4': 'bcfg', '5': 'acdfg', '6': 'acdefg', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', 'O': 'abcdef', 'L': 'def', ' ': '' };
    function drawLCD(c, w, h, txt, unit, on) {
      c.fillStyle = '#b4c1a2'; c.fillRect(0, 0, w, h);
      const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      const chars = [], dps = [];
      for (let i = 0; i < txt.length; i++) { if (txt[i] === '.') { if (chars.length) dps[chars.length - 1] = true; } else { chars.push(txt[i]); } }
      while (chars.length < 4) { chars.unshift(' '); dps.unshift(false); }
      const n = 4, dw = w * 0.17, dh = h * 0.62, gap = w * 0.055, t = dw * 0.17, x0 = w * 0.1, y0 = h * 0.2;
      c.save(); c.transform(1, 0, -0.1, 1, h * 0.06, 0);
      const seg = (x, y, ww, hh, lit) => { c.fillStyle = lit ? '#161c14' : 'rgba(40,55,35,.09)'; c.fillRect(x, y, ww, hh); };
      for (let i = 0; i < n; i++) {
        const ch = chars[i] === undefined ? ' ' : chars[i], lit = on ? (SEGS[ch] || '') : '', x = x0 + i * (dw + gap), y = y0;
        const S8 = { a: [x + t, y, dw - 2 * t, t], g: [x + t, y + dh / 2 - t / 2, dw - 2 * t, t], d: [x + t, y + dh - t, dw - 2 * t, t],
          f: [x, y + t, t, dh / 2 - t * 1.4], b: [x + dw - t, y + t, t, dh / 2 - t * 1.4], e: [x, y + dh / 2 + t * 0.4, t, dh / 2 - t * 1.4], c: [x + dw - t, y + dh / 2 + t * 0.4, t, dh / 2 - t * 1.4] };
        Object.keys(S8).forEach(k => seg(S8[k][0], S8[k][1], S8[k][2], S8[k][3], lit.indexOf(k) >= 0));
        if (on && dps[i]) seg(x + dw + gap * 0.25, y + dh - t, t, t, true);
      }
      c.restore();
      if (on) {
        c.fillStyle = '#161c14'; c.font = '700 ' + Math.round(h * 0.17) + 'px ' + FONT; c.textAlign = 'left'; c.fillText('DC', w * 0.04, h * 0.17);
        c.textAlign = 'right'; c.font = '700 ' + Math.round(h * 0.24) + 'px ' + FONT; c.fillText(unit || '', w * 0.97, h * 0.92);
      }
    }

    /* ---------------- دمج أجزاء صغيرة في Mesh واحد (ألوان على الرؤوس) ---------------- */
    const mergedMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15 });
    const _m4 = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _s = new T.Vector3(1, 1, 1), _p = new T.Vector3(), _c = new T.Color();
    function mergeParts(parts, mat) {
      const pos = [], nor = [], col = [];
      parts.forEach(p => {
        const g = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone();
        _p.set(p.pos ? p.pos[0] : 0, p.pos ? p.pos[1] : 0, p.pos ? p.pos[2] : 0);
        if (p.quat) _q.copy(p.quat); else { _e.set(p.rot ? p.rot[0] : 0, p.rot ? p.rot[1] : 0, p.rot ? p.rot[2] : 0); _q.setFromEuler(_e); }
        _m4.compose(_p, _q, _s); g.applyMatrix4(_m4);
        const a = g.attributes.position.array, n = g.attributes.normal.array; _c.setHex(p.color);
        for (let i = 0; i < a.length; i++) { pos.push(a[i]); nor.push(n[i]); }
        for (let i = 0; i < a.length / 3; i++) col.push(_c.r, _c.g, _c.b);
        g.dispose();
      });
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      const m = new T.Mesh(geo, mat || mergedMat); m.castShadow = true; m.receiveShadow = true; return m;
    }
    const BOXG = (w, h, d) => new T.BoxGeometry(w, h, d), CYLG = (r1, r2, h, s) => new T.CylinderGeometry(r1, r2, h, s || 14);
    const tubeG = (pts, r, seg) => new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg || Math.max(16, pts.length * 8), r, 6, false);
    const RED = 0xc62828, BLK = 0x1c1d1f, METAL = 0xc9ced2;
    const mkHit = (parent, w, h, d, x, y, z) => {
      const m = new T.Mesh(new T.BoxGeometry(w * hitK, h * hitK, d * hitK), new T.MeshBasicMaterial({ visible: false }));
      m.position.set(x || 0, y || 0, z || 0); parent.add(m); return m;
    };
    const steel = std(0xc9ced2, { metalness: 1, roughness: 0.22 }), chrome = std(0xe2e6e9, { metalness: 1, roughness: 0.12 });
    const plastic = c => std(c, { roughness: 0.45 });

    /* =============== لوحة القطع (Plug-in Components Set) =============== */
    const COLS = 9, ROWS = 10;
    const G = [
      ['npn:BD135:NPN', 'res:10kΩ:1W', 'dio:1N4007', 'ind:10uH:1W', 'cap:100uF:25V', 'cap:10uF:25V', 'res:470Ω:1W', 'res:100Ω:1W', 'res:220Ω:1W'],
      ['npn:BD139:NPN', 'wire', 'dio:1N4007', 'ind:100mH', 'cap:100uF:25V', 'cap:10uF:25V', 'res:470Ω:1W', 'res:680Ω:1W', 'res:470Ω:1W'],
      ['pnp:BD140:PNP', 'wire', 'diac:DB3', 'zen:C5V1:5.1V', 'ecap', 'cap:47uF:25V', 'res:330Ω:1W', 'res:1.5kΩ:1W', 'res:220Ω:1W'],
      ['pnp:BD136:PNP', 'wire', 'ldr:LDR', 'zen:C6V8:6.8V', 'ecap', 'cap:47uF:25V', 'res:330Ω:1W', 'res:1.5kΩ:1W', 'empty:res'],
      ['wire', 'wire', 'sw:ON:OFF', 'zen:C5V6:5.6V', 'ecap', 'cap:2.2uF:50V', 'res:10Ω:2W', 'res:2.2kΩ:1W', 'res:50Ω:1W'],
      ['fet:2N7000:FET', 'wire', 'ind:100uH:1W', 'zen:C5V6:5.6V', 'ecap', 'cap:2.2uF:50V', 'res:2.2kΩ:1W', 'res:10Ω:2W', 'res:50Ω:1W'],
      ['fet:2N7000:FET', 'wire', 'ntc:NTC:1W', 'zen:C9V1:9.1V', 'empty:cap', 'cap:1uF:100V', 'res:1kΩ:1W', 'res:1kΩ:1W', 'res:4.7kΩ:1W'],
      ['empty:npn', 'ind:330uH', 'ptc:PTC:1W', 'led:BLUE', 'empty:ind', 'wire', 'empty:res', 'res:100kΩ:3W', 'res:4.7kΩ:1W'],
      ['fet:2N7000:FET', 'res:100kΩ:3W', 'wire', 'led:RED', 'empty:cap', 'cap:0.1uF:50V', 'res:3.3kΩ:1W', 'ecap', 'res:1MΩ:1W'],
      ['empty:npn', 'empty:npn', 'led:GREEN', 'cap:1uF:100V', 'cap:0.1uF:50V', 'res:3.3kΩ:1W', 'res:1MΩ:1W', 'wire', 'wire']
    ];
    const INTER = { '0,4': 'cap', '0,5': 'c10', '2,5': 'c47', '0,6': 'r470', '6,6': 'r1k', '0,2': 'dio', '9,6': 'res' };
    const KS = 1.25, MS = 1.2;
    const SET = { x: -0.62, z: 0.50, W: 0.50, D: 0.40, tilt: 0.22, th: 0.012 };
    const GX0 = -0.235, GZ0 = -0.125, PX = 0.47 / COLS, PZ = 0.0315, BW = 0.047, BD = 0.0275, BH = 0.012;
    const cellXZ = (r, c) => ({ x: GX0 + (c + 0.5) * PX, z: GZ0 + (r + 0.5) * PZ });

    const setK = 1536 / SET.W;
    const setTop = mkTex(1536, Math.round(SET.D * setK), (c, w, h) => {
      const K = setK, px = x => (x + SET.W / 2) * K, pz = z => (z + SET.D / 2) * K;
      c.fillStyle = '#dde3e5'; c.fillRect(0, 0, w, h); c.strokeStyle = '#aab4b8'; c.lineWidth = 6; rr(c, 4, 4, w - 8, h - 8, 44); c.stroke();
      c.fillStyle = '#144a95'; c.textAlign = 'left'; c.font = 'italic 800 ' + Math.round(0.036 * K) + 'px ' + FONT; c.fillText('Arabia', px(-0.232), pz(-0.158));
      c.font = 'italic 600 ' + Math.round(0.0075 * K) + 'px ' + FONT; c.fillText('Arabia for science&technology', px(-0.228), pz(-0.145));
      c.strokeStyle = '#144a95'; c.lineWidth = 5; rr(c, px(-0.105), pz(-0.176), 0.205 * K, 0.028 * K, 0.014 * K); c.stroke();
      c.font = '800 ' + Math.round(0.0125 * K) + 'px ' + FONT; c.textAlign = 'center'; c.fillText('PLUG-IN COMPONENTS SET', px(-0.0025), pz(-0.1575));
      c.lineWidth = 4; rr(c, px(0.115), pz(-0.192), 0.12 * K, 0.054 * K, 0.008 * K); c.stroke();
      c.font = '800 ' + Math.round(0.0095 * K) + 'px ' + FONT; c.fillText('Contact Info:', px(0.175), pz(-0.1775));
      c.font = '600 ' + Math.round(0.0058 * K) + 'px ' + FONT;
      ['01233312660 - 01099973559', '01117293405 - 01065101051', 'info@arabia4science.com', 'sales@arabia4science.com'].forEach((t, i) => c.fillText(t, px(0.175), pz(-0.1655 + i * 0.0068)));
      for (let r = 0; r < ROWS; r++) for (let cc = 0; cc < COLS; cc++) {
        const q = cellXZ(r, cc), x = px(q.x - BW / 2) - 5, y = pz(q.z - BD / 2) - 5, bw = BW * K + 10, bh = BD * K + 10;
        c.fillStyle = '#cfd6d8'; rr(c, x, y, bw, bh, 12); c.fill(); c.strokeStyle = '#aeb8bb'; c.lineWidth = 3; c.stroke();
        const sp = G[r][cc].split(':');
        if (sp[0] === 'empty') sym(c, sp[1], x + bw / 2, y + bh / 2, bw * 0.55, bh * 0.45, '#8a9296');
      }
    });
    const setSlab = new T.Mesh(new T.BoxGeometry(SET.W, SET.th, SET.D),
      [lamb({ color: 0xd3d8da }), lamb({ color: 0xd3d8da }), lamb({ map: setTop }), lamb({ color: 0xdadede }), lamb({ color: 0xd3d8da }), lamb({ color: 0xd3d8da })]);
    setSlab.position.y = SET.th / 2; setSlab.receiveShadow = true; setSlab.castShadow = true;
    const setG = new T.Group(); setG.add(setSlab);
    setG.position.set(SET.x, TOP + (SET.D / 2) * KS * Math.sin(SET.tilt) + 0.002, SET.z); setG.rotation.x = SET.tilt; setG.scale.setScalar(KS); E.root.add(setG);

    /* كل الكتل الثابتة في Mesh واحد (أطلس خامات + هندسة مدموجة) */
    const CW = 144, CH = 84, AW = COLS * CW, AH = ROWS * CH + 8;
    const atlasTex = mkTex(AW, AH, (c, w, h) => {
      c.fillStyle = '#ece4cb'; c.fillRect(0, 0, w, h);
      G.forEach((row, r) => row.forEach((s, cc) => { if (s.split(':')[0] !== 'empty' && !INTER[r + ',' + cc]) drawBlock(c, s, cc * CW, r * CH, CW, CH); }));
    });
    (function () {
      const pos = [], nor = [], uvs = [], idx = []; let off = 0;
      for (let r = 0; r < ROWS; r++) for (let cc = 0; cc < COLS; cc++) {
        const s = G[r][cc]; if (s.split(':')[0] === 'empty' || INTER[r + ',' + cc]) continue;
        const q = cellXZ(r, cc), g = new T.BoxGeometry(BW, BH, BD); g.translate(q.x, SET.th + BH / 2, q.z);
        const uv = g.attributes.uv.array, u0 = cc * CW / AW, u1 = (cc + 1) * CW / AW, v0 = 1 - r * CH / AH, v1 = 1 - (r + 1) * CH / AH, vs = 1 - (ROWS * CH + 4) / AH;
        for (let i = 0; i < 24; i++) { uv[i * 2] = 0.5; uv[i * 2 + 1] = vs; }
        uv[16] = u0; uv[17] = v0; uv[18] = u1; uv[19] = v0; uv[20] = u0; uv[21] = v1; uv[22] = u1; uv[23] = v1;      /* وش الكتلة (py) = رؤوس 8..11 */
        const a = g.attributes.position.array, n = g.attributes.normal.array, ix = g.index.array;
        for (let i = 0; i < a.length; i++) { pos.push(a[i]); nor.push(n[i]); } for (let i = 0; i < uv.length; i++) uvs.push(uv[i]);
        for (let i = 0; i < ix.length; i++) idx.push(ix[i] + off); off += a.length / 3; g.dispose();
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
      geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); geo.setIndex(idx);
      const m = new T.Mesh(geo, lamb({ map: atlasTex })); m.castShadow = true; m.receiveShadow = true; setG.add(m);
    })();
    /* الكتل اللي تتلمس (مطلوبة + تشتيت): Mesh لكل واحدة بخامتها */
    const blockMeshes = {};
    function makeBlock(spec) {
      const tx = mkTex(288, 168, (c, w, h) => { c.fillStyle = '#ece4cb'; c.fillRect(0, 0, w, h); drawBlock(c, spec, 0, 0, w, h); });
      const side = lamb({ color: 0xece4cb });
      const m = new T.Mesh(new T.BoxGeometry(BW, BH, BD), [side, side, lamb({ map: tx }), side, side, side]); m.castShadow = true; m.receiveShadow = true; return m;
    }
    Object.keys(INTER).forEach(k => {
      const rc = k.split(',').map(Number), q = cellXZ(rc[0], rc[1]), id = INTER[k];
      const m = makeBlock(G[rc[0]][rc[1]]); m.position.set(q.x, SET.th + BH / 2, q.z); setG.add(m); blockMeshes[id] = m;
    });

    /* =============== جهاز التدريب (Plug-in & Instruments Training Kit) =============== */
    const KIT = { x: 0.33, z: 0.50, W: 0.62, D: 0.40, tilt: 0.20, th: 0.018 };
    const SP = 0.052, SGX = -0.07, SGZ = -0.095;
    const sqC = n => { const r = Math.floor((n - 1) / 7), c = (n - 1) % 7; return { x: SGX + (c + 0.5) * SP, z: SGZ + r * SP }; };
    const jackXZ = (n, corner) => { const q = sqC(n); return { x: q.x + (corner[1] === 'L' ? -0.021 : 0.021), z: q.z + (corner[0] === 'T' ? -0.021 : 0.021) }; };
    const PJ = { p5: { x: -0.27, z: -0.027 }, gnd: { x: -0.235, z: -0.027 } };
    const kitK = 1792 / KIT.W;
    const kitTop = mkTex(1792, Math.round(KIT.D * kitK), (c, w, h) => {
      const K = kitK, kx = x => (x + KIT.W / 2) * K, kz = z => (z + KIT.D / 2) * K, mm = v => v * K;
      const g0 = c.createLinearGradient(0, 0, w, h); g0.addColorStop(0, '#e3e8ea'); g0.addColorStop(1, '#d6dcde'); c.fillStyle = g0; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#2c64a6'; c.lineWidth = 5; rr(c, 16, 16, w - 32, h - 32, 46); c.stroke();
      const jack = (x, z, ring, label, dy) => {
        c.fillStyle = ring || '#2a2e32'; c.beginPath(); c.arc(kx(x), kz(z), mm(0.0058), 0, 7); c.fill();
        const rg = c.createRadialGradient(kx(x) - 3, kz(z) - 3, 1, kx(x), kz(z), mm(0.0042)); rg.addColorStop(0, '#f1f3f4'); rg.addColorStop(1, '#7d8489');
        c.fillStyle = rg; c.beginPath(); c.arc(kx(x), kz(z), mm(0.0041), 0, 7); c.fill();
        c.fillStyle = '#0b0c0d'; c.beginPath(); c.arc(kx(x), kz(z), mm(0.0016), 0, 7); c.fill();
        if (label) { c.fillStyle = '#2a3038'; c.font = '700 ' + Math.round(mm(0.0062)) + 'px ' + FONT; c.textAlign = 'center'; c.fillText(label, kx(x), kz(z) + mm(dy || 0.0145)); }
      };
      /* العنوان */
      c.textAlign = 'left'; c.fillStyle = '#144a95'; c.font = 'italic 800 ' + Math.round(mm(0.033)) + 'px ' + FONT; c.fillText('Arabia', kx(-0.292), kz(-0.168));
      c.font = 'italic 600 ' + Math.round(mm(0.0068)) + 'px ' + FONT; c.fillText('Arabia for science&technology', kx(-0.288), kz(-0.157));
      c.font = '800 ' + Math.round(mm(0.0108)) + 'px ' + FONT; c.fillText('PLUG-IN & INSTRUMENTS TRAINING KIT', kx(-0.178), kz(-0.1625));
      c.strokeStyle = '#2c64a6'; c.lineWidth = 3; rr(c, kx(0.185), kz(-0.19), mm(0.12), mm(0.05), mm(0.006)); c.stroke();
      c.fillStyle = '#144a95'; c.textAlign = 'center'; c.font = '800 ' + Math.round(mm(0.0085)) + 'px ' + FONT; c.fillText('Contact Info:', kx(0.245), kz(-0.1765));
      c.font = '600 ' + Math.round(mm(0.0052)) + 'px ' + FONT;
      ['01233312660 - 01099973559', '01117293405 - 01065101051', 'info@arabia4science.com'].forEach((t, i) => c.fillText(t, kx(0.245), kz(-0.1665 + i * 0.0062)));
      /* أقسام الأجهزة */
      const sec = (x0, z0, x1, z1, title) => {
        c.strokeStyle = '#5d7a99'; c.lineWidth = 3; rr(c, kx(x0), kz(z0), mm(x1 - x0), mm(z1 - z0), mm(0.007)); c.stroke();
        c.fillStyle = '#26323f'; c.textAlign = 'left'; c.font = '800 ' + Math.round(mm(0.0058)) + 'px ' + FONT; c.fillText(title, kx(x0 + 0.006), kz(z0 + 0.0095));
      };
      sec(-0.302, -0.126, -0.082, -0.064, 'DC POWER SUPPLY'); sec(-0.302, -0.057, -0.082, -0.004, 'FIXED DC VOLTAGE');
      sec(-0.302, 0.003, -0.082, 0.063, 'POTENTIOMETERS'); sec(-0.302, 0.07, -0.082, 0.192, 'FUNCTION GENERATOR');
      c.fillStyle = '#101214'; rr(c, kx(-0.296), kz(-0.11), mm(0.075), mm(0.026), mm(0.003)); c.fill();         /* شاشة المصدر */
      c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(kx(-0.296), kz(-0.11), mm(0.075), mm(0.011));
      c.fillStyle = 'rgba(255,60,40,.25)'; c.font = '700 ' + Math.round(mm(0.013)) + 'px monospace'; c.textAlign = 'center'; c.fillText('0.0.0', kx(-0.2585), kz(-0.0905));
      [[-0.27, 'RED', '+5V'], [-0.235, 'BLK', 'GND'], [-0.2, 'RED', '+12V'], [-0.165, 'BLK', '-12V']].forEach(a => jack(a[0], -0.027, a[1] === 'RED' ? '#c62828' : '#1b1d1f', a[2], 0.0145));
      c.fillStyle = '#26323f'; c.font = '700 ' + Math.round(mm(0.0052)) + 'px ' + FONT; c.textAlign = 'center';
      [-0.287, -0.27, -0.253].forEach((x, i) => jack(x, 0.045, i === 1 ? '#c62828' : '#1b1d1f', ['A', 'W', 'B'][i], 0.0125)); c.fillText('1K', kx(-0.27), kz(0.0215));
      [-0.185, -0.168, -0.151].forEach((x, i) => jack(x, 0.045, i === 1 ? '#c62828' : '#1b1d1f', ['A', 'W', 'B'][i], 0.0125)); c.fillText('10K', kx(-0.168), kz(0.0215));
      jack(-0.272, 0.172, '#c62828', 'OUTPUT', 0.0155); jack(-0.15, 0.172, '#1b1d1f', null); jack(-0.13, 0.172, '#c62828', null);
      c.fillStyle = '#26323f'; c.font = '700 ' + Math.round(mm(0.0048)) + 'px ' + FONT; c.fillText('FREQUENCY RANGE', kx(-0.14), kz(0.1865));
      [[-0.12, -0.095, 0.0135], [-0.213, 0.034, 0.011], [-0.113, 0.034, 0.011], [-0.262, 0.112, 0.012], [-0.198, 0.136, 0.012], [-0.13, 0.112, 0.012]].forEach(k => {
        c.strokeStyle = '#7b8791'; c.lineWidth = 2; c.beginPath(); c.arc(kx(k[0]), kz(k[1]), mm(k[2] + 0.005), 0, 7); c.stroke();
      });
      /* المربعات المرقمة وفيشاتها */
      for (let n = 1; n <= 42; n++) {
        const q = sqC(n), s = 0.0165;
        c.strokeStyle = '#4f86bf'; c.lineWidth = 4; rr(c, kx(q.x - s), kz(q.z - s), mm(2 * s), mm(2 * s), mm(0.003)); c.stroke();
        c.fillStyle = '#2b3138'; c.font = '800 ' + Math.round(mm(0.0125)) + 'px ' + FONT; c.textAlign = 'center'; c.fillText(String(n), kx(q.x), kz(q.z) + mm(0.0045));
        ['TL', 'TR', 'BL', 'BR'].forEach(cr => { const j = jackXZ(n, cr); jack(j.x, j.z, null); });
      }
    });
    const kitSide = lamb({ color: 0xd3d8da });
    const kitSlab = new T.Mesh(new T.BoxGeometry(KIT.W, KIT.th, KIT.D),
      [kitSide, kitSide, lamb({ map: kitTop }), lamb({ color: 0xcfd4d6 }), kitSide, kitSide]);
    kitSlab.position.y = KIT.th / 2; kitSlab.castShadow = true; kitSlab.receiveShadow = true;
    const kitG = new T.Group(); kitG.add(kitSlab);
    kitG.position.set(KIT.x, TOP + (KIT.D / 2) * KS * Math.sin(KIT.tilt) + 0.004, KIT.z); kitG.rotation.x = KIT.tilt; kitG.scale.setScalar(KS); E.root.add(kitG);
    /* مقابض (Potentiometers + Function generator + مصدر) في Mesh واحد */
    (function () {
      const parts = [];
      [[-0.12, -0.095, 0.0125, 0.016], [-0.213, 0.034, 0.0095, 0.013], [-0.113, 0.034, 0.0095, 0.013], [-0.262, 0.112, 0.011, 0.014], [-0.198, 0.136, 0.011, 0.014], [-0.13, 0.112, 0.011, 0.014]].forEach((k, i) => {
        parts.push({ geo: CYLG(k[2], k[2] * 1.08, k[3], 28), color: 0x17191b, pos: [k[0], KIT.th + k[3] / 2, k[1]] });
        parts.push({ geo: CYLG(k[2] * 0.82, k[2] * 0.82, 0.002, 24), color: 0x2c2f33, pos: [k[0], KIT.th + k[3] + 0.001, k[1]] });
        const a = [0.6, -0.9, 1.4, -0.4, 0.2, 1.0][i];
        parts.push({ geo: BOXG(0.0016, 0.0018, k[2] * 0.7), color: 0xf2f2f2, pos: [k[0] + Math.sin(a) * k[2] * 0.45, KIT.th + k[3] + 0.0021, k[1] - Math.cos(a) * k[2] * 0.45], rot: [0, a, 0] });
      });
      parts.push({ geo: BOXG(0.022, 0.012, 0.016), color: 0x9a1f1a, pos: [-0.19, KIT.th + 0.006, -0.097], rot: [0, 0, 0] });     /* زرار تشغيل أحمر */
      kitG.add(mergeParts(parts));
    })();
    const pwrSw = new T.Mesh(new T.BoxGeometry(0.016, 0.004, 0.012), std(0xd22b22, { roughness: 0.4 })); pwrSw.position.set(-0.19, KIT.th + 0.0135, -0.097); pwrSw.rotation.x = 0.18; kitG.add(pwrSw);
    const pwrLed = new T.Mesh(new T.SphereGeometry(0.0036, 12, 8), new T.MeshBasicMaterial({ color: 0x4a1410 })); pwrLed.position.set(-0.162, KIT.th + 0.003, -0.097); kitG.add(pwrLed);

    /* القطع المركّبة على الجهاز (بتظهر في الخطوات) */
    const capInst = makeBlock(G[0][4]), resInst = makeBlock(G[9][6]);
    const q12 = jackXZ(12, 'TL'), q19 = jackXZ(19, 'TL');
    capInst.position.set(sqC(12).x, KIT.th + BH / 2 + 0.004, q12.z); resInst.position.set(sqC(19).x, KIT.th + BH / 2 + 0.004, q19.z);
    capInst.visible = false; resInst.visible = false; kitG.add(capInst); kitG.add(resInst);

    /* =============== الملتيميتر (UNI-T) =============== */
    const MET = { x: 0.88, z: 0.62, yaw: -0.22, W: 0.084, L: 0.18 };
    const DX = 0, DZ = 0.012;
    const metK = 400 / MET.W;
    const metTop = mkTex(400, Math.round(MET.L * metK), (c, w, h) => {
      const K = metK, mx = x => (x + MET.W / 2) * K, mz = z => (z + MET.L / 2) * K, mm = v => v * K;
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d03024'); g.addColorStop(1, '#a31d14'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(0, 0, 8, h); c.fillRect(w - 8, 0, 8, h);
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 ' + Math.round(mm(0.0095)) + 'px ' + FONT; c.fillText('UNI-T', mx(-0.018), mz(-0.0805));
      c.font = '600 ' + Math.round(mm(0.0042)) + 'px ' + FONT; c.fillText('DIGITAL MULTIMETER', mx(0.016), mz(-0.0815));
      c.fillStyle = '#1a1c1e'; rr(c, mx(-0.0345), mz(-0.0765), mm(0.069), mm(0.0275), mm(0.003)); c.fill();
      [['SELECT', -0.025], ['HOLD', 0], ['RANGE', 0.025]].forEach(b => {
        c.fillStyle = '#2d6fb3'; rr(c, mx(b[1] - 0.0105), mz(-0.0405), mm(0.021), mm(0.0085), mm(0.002)); c.fill();
        c.fillStyle = '#fff'; c.font = '700 ' + Math.round(mm(0.0033)) + 'px ' + FONT; c.fillText(b[0], mx(b[1]), mz(-0.0345));
      });
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath(); c.arc(mx(DX), mz(DZ), mm(0.0385), 0, 7); c.stroke();
      c.fillStyle = '#fff'; c.font = '800 ' + Math.round(mm(0.0046)) + 'px ' + FONT;
      ['OFF', '200m', '2', '20', '200', 'V~', 'Ω'].forEach((t, i) => { const a = DIAL_A(i), r = 0.0285; c.fillText(t, mx(DX + Math.sin(a) * r), mz(DZ - Math.cos(a) * r) + mm(0.0016)); });
      c.font = '800 ' + Math.round(mm(0.0042)) + 'px ' + FONT; c.fillText('V ⎓', mx(DX + Math.sin(DIAL_A(2.5)) * 0.0445), mz(DZ - Math.cos(DIAL_A(2.5)) * 0.0445) + mm(0.0015));
      c.fillStyle = '#17191b'; rr(c, mx(-0.037), mz(0.0575), mm(0.074), mm(0.0305), mm(0.004)); c.fill();
      [[-0.025, '10A', '#c62828'], [0, 'COM', '#222'], [0.025, 'VΩ', '#c62828']].forEach(j => {
        c.fillStyle = j[2]; c.beginPath(); c.arc(mx(j[0]), mz(0.0745), mm(0.0068), 0, 7); c.fill();
        c.fillStyle = '#d9dde0'; c.beginPath(); c.arc(mx(j[0]), mz(0.0745), mm(0.0048), 0, 7); c.fill();
        c.fillStyle = '#0a0a0a'; c.beginPath(); c.arc(mx(j[0]), mz(0.0745), mm(0.002), 0, 7); c.fill();
        c.fillStyle = '#fff'; c.font = '700 ' + Math.round(mm(0.0038)) + 'px ' + FONT; c.fillText(j[1], mx(j[0]), mz(0.0625));
      });
    });
    const metO = new T.Group(); metO.position.set(MET.x, TOP, MET.z); metO.rotation.y = MET.yaw; metO.scale.setScalar(MS); E.root.add(metO);
    const metG = new T.Group(); const tilt = window.matchMedia('(pointer:coarse)').matches ? 1.15 : 0.46;   /* موبايل: الملتيميتر واقف */
    metG.position.y = MET.L / 2 * Math.sin(tilt) + 0.018 * Math.cos(tilt); metG.rotation.x = tilt; metO.add(metG);
    const holster = new T.Mesh(new T.BoxGeometry(MET.W + 0.01, 0.036, MET.L + 0.01), std(0x1b1c1e, { roughness: 0.9 })); holster.castShadow = true; holster.receiveShadow = true; metG.add(holster);
    const bodyM = new T.Mesh(new T.BoxGeometry(MET.W, 0.034, MET.L), [lamb({ color: 0xb42318 }), lamb({ color: 0xb42318 }), lamb({ map: metTop }), lamb({ color: 0x911a12 }), lamb({ color: 0xb42318 }), lamb({ color: 0xb42318 })]);
    bodyM.position.y = 0.0015; bodyM.castShadow = true; metG.add(bodyM);
    const lcdC = document.createElement('canvas'); lcdC.width = 256; lcdC.height = 96;
    const lcdTex = new T.CanvasTexture(lcdC); lcdTex.encoding = T.sRGBEncoding;
    const lcd = new T.Mesh(new T.PlaneGeometry(0.062, 0.0232), new T.MeshBasicMaterial({ map: lcdTex })); lcd.rotation.x = -PI / 2; lcd.position.set(0, 0.0192, -0.0617); metG.add(lcd);
    const dialG = new T.Group(); dialG.position.set(DX, 0.0187, DZ); metG.add(dialG);
    dialG.add(mergeParts([
      { geo: CYLG(0.0175, 0.0185, 0.012, 32), color: 0x17191b, pos: [0, 0.006, 0] },
      { geo: CYLG(0.0145, 0.0145, 0.002, 28), color: 0x2a2d31, pos: [0, 0.013, 0] },
      { geo: BOXG(0.0034, 0.0022, 0.0145), color: 0xf5f5f5, pos: [0, 0.0135, -0.0085] }
    ]));
    const metJack = { vo: V(0.025, 0.0186, 0.0745), com: V(0, 0.0186, 0.0745) };
    function setDial(i) { dialG.rotation.y = -DIAL_A(i); }
    setDial(S.rng);

    /* =============== ساعة الإيقاف =============== */
    function makeStopwatch() {
      const g = new T.Group();
      const faceTex = E.tex(256, 256, (c, w, h) => {
        c.fillStyle = '#f5f5f0'; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2);
        c.strokeStyle = '#222'; c.fillStyle = '#222'; c.textAlign = 'center'; c.font = '600 22px sans-serif';
        for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * PI / 30); c.lineWidth = i % 5 ? 2 : 4; c.beginPath(); c.moveTo(0, -112); c.lineTo(0, i % 5 ? -102 : -94); c.stroke(); c.restore(); }
        for (let i = 5; i <= 60; i += 5) { const a = i * PI / 30; c.fillText(String(i), Math.sin(a) * 76, -Math.cos(a) * 76 + 8); }
        c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(0, 14); c.lineTo(-3, 0); c.lineTo(0, -92); c.lineTo(3, 0); c.fill();
        c.fillStyle = '#222'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill();
      }, 1, 1);
      const body = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.014, 32), [chrome, new T.MeshStandardMaterial({ map: faceTex, roughness: 0.3 }), chrome]);
      body.position.y = 0.007; body.castShadow = true; g.add(body);
      const crown = E.cyl(0.006, 0.006, 0.012, chrome, 0, 0.007, -0.036, g, 12); crown.rotation.x = PI / 2;
      const btn = E.cyl(0.005, 0.005, 0.008, chrome, 0, 0.018, 0, g, 12); btn.position.set(0.021, 0.012, -0.021);
      return g;
    }
    const swM = makeStopwatch(); swM.scale.setScalar(1.3); swM.position.set(0.86, TOP, 0.88); swM.visible = false; E.root.add(swM);

    /* =============== أدوات على دكة الشمال =============== */
    const loose = {};
    function reg(id, group, hit, dist, keepVisibleWhenInert) {
      const meta = D.items[id];
      if (guided && !meta.needed) { if (!keepVisibleWhenInert) group.visible = false; return; }   /* الإرشادي: من غير أدوات تشتيت */
      const pk = E.addPickable({ mesh: hit, name: meta.name, dist: dist || (guided ? 8 : 3.2), click() { onPick(id); } });
      loose[id] = { group: group, pk: pk };
    }
    const spiral = (cx, cz, turns, r0, r1, y) => {
      const pts = [], n = turns * 12;
      for (let i = 0; i <= n; i++) { const a = i / 12 * 2 * PI, r = r0 + (r1 - r0) * i / n; pts.push(V(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r)); }
      return pts;
    };
    { // سلكين التوصيل القصيرين (في صينية زرقا)
      const g = new T.Group(); g.position.set(-3.62, TOP, 1.9); E.root.add(g);
      const tc = 0x4a8fb8, parts = [
        { geo: BOXG(0.11, 0.008, 0.07), color: tc, pos: [0, 0.004, 0] }, { geo: BOXG(0.11, 0.02, 0.006), color: tc, pos: [0, 0.01, 0.032] }, { geo: BOXG(0.11, 0.02, 0.006), color: tc, pos: [0, 0.01, -0.032] },
        { geo: BOXG(0.006, 0.02, 0.07), color: tc, pos: [0.052, 0.01, 0] }, { geo: BOXG(0.006, 0.02, 0.07), color: tc, pos: [-0.052, 0.01, 0] }];
      [[RED, 0.014], [BLK, -0.014]].forEach(w => {
        const z = w[1], s = z > 0 ? 1 : -1;
        parts.push({ geo: tubeG([V(-0.04, 0.014, z), V(-0.02, 0.022, z + 0.008 * s), V(0, 0.014, z), V(0.02, 0.022, z - 0.008 * s), V(0.04, 0.014, z)], 0.0019), color: w[0] });
        [-0.046, 0.046].forEach(x => { parts.push({ geo: CYLG(0.0048, 0.0048, 0.022, 12), color: w[0], pos: [x, 0.014, z], rot: [0, 0, PI / 2] }); });
      });
      g.add(mergeParts(parts)); reg('jumpers', g, mkHit(g, 0.12, 0.05, 0.08, 0, 0.02, 0), 3.2);
    }
    { // سلكين المصدر (ملفوفين)
      const g = new T.Group(); g.position.set(-3.62, TOP, 1.1); E.root.add(g);
      const parts = [];
      [[RED, 0.034], [BLK, -0.034]].forEach(w => {
        parts.push({ geo: tubeG(spiral(0, w[1], 3, 0.008, 0.028, 0.0045), 0.0021, 110), color: w[0] });
        parts.push({ geo: CYLG(0.0048, 0.0048, 0.022, 12), color: w[0], pos: [0.0, 0.0075, w[1]], rot: [0, 0, PI / 2] });
        parts.push({ geo: CYLG(0.0048, 0.0048, 0.022, 12), color: w[0], pos: [0.03, 0.0075, w[1] + 0.003], rot: [0, 0.2, PI / 2] });
      });
      g.add(mergeParts(parts)); reg('leads', g, mkHit(g, 0.14, 0.04, 0.14, 0, 0.015, 0), 3.2);
    }
    { // سلكين الملتيميتر (مع أقلام القياس)
      const g = new T.Group(); g.position.set(-3.62, TOP, 0.3); E.root.add(g);
      const parts = [];
      [[RED, 0.03, 1], [BLK, -0.03, -1]].forEach(w => {
        const z = w[1], s = w[2];
        parts.push({ geo: CYLG(0.0055, 0.0055, 0.1, 12), color: w[0], pos: [0.03, 0.0065, z], rot: [0, 0, PI / 2] });
        parts.push({ geo: CYLG(0.0008, 0.0024, 0.032, 8), color: METAL, pos: [0.096, 0.0065, z], rot: [0, 0, -PI / 2] });
        parts.push({ geo: tubeG([V(-0.02, 0.0065, z), V(-0.05, 0.0045, z + s * 0.022), V(-0.078, 0.0045, z + s * 0.012), V(-0.098, 0.0045, z - s * 0.014)], 0.0019), color: 0x2a2a2a });
        parts.push({ geo: CYLG(0.0048, 0.0048, 0.022, 12), color: w[0], pos: [-0.098, 0.0065, z - s * 0.014], rot: [0, 0.5, PI / 2] });
      });
      g.add(mergeParts(parts)); reg('probes', g, mkHit(g, 0.24, 0.04, 0.1, 0, 0.015, 0), 3.2);
    }
    { // ساعة إيقاف
      const g = makeStopwatch(); g.position.set(-3.62, TOP, -0.6); g.rotation.y = 0.5; E.root.add(g);
      reg('stopwatch', g, mkHit(g, 0.09, 0.05, 0.09, 0, 0.02, 0), 3.2);
    }
    { // بطارية 9V (تشتيت)
      const g = new T.Group(); g.position.set(-3.6, TOP, -1.4); g.rotation.y = 0.4; E.root.add(g);
      g.add(mergeParts([
        { geo: BOXG(0.026, 0.016, 0.048), color: 0x2f6f3a, pos: [0, 0.008, 0] }, { geo: BOXG(0.0262, 0.0165, 0.014), color: 0xc9a24a, pos: [0, 0.008, 0.012] },
        { geo: CYLG(0.0045, 0.0045, 0.004, 10), color: METAL, pos: [-0.006, 0.018, -0.02] }, { geo: CYLG(0.0035, 0.0035, 0.004, 10), color: METAL, pos: [0.006, 0.018, -0.02] }
      ]));
      reg('battery', g, mkHit(g, 0.05, 0.04, 0.07, 0, 0.012, 0), 3.2);
    }
    { // لمبة صغيرة (تشتيت)
      const g = new T.Group(); g.position.set(-3.6, TOP, -2.1); E.root.add(g);
      g.add(mergeParts([{ geo: CYLG(0.012, 0.014, 0.02, 16), color: 0xb9b9b9, pos: [0, 0.01, 0] }, { geo: CYLG(0.006, 0.006, 0.01, 10), color: 0x888888, pos: [0, 0.025, 0] }]));
      const gl = new T.Mesh(new T.SphereGeometry(0.019, 20, 14), new T.MeshStandardMaterial({ color: 0xfff2c6, transparent: true, opacity: 0.4, roughness: 0.1 })); gl.position.y = 0.044; g.add(gl);
      reg('bulb', g, mkHit(g, 0.05, 0.07, 0.05, 0, 0.035, 0), 3.2);
    }

    /* =============== كتل لوحة القطع (تتلمس) =============== */
    Object.keys(INTER).forEach(k => {
      const rc = k.split(',').map(Number), q = cellXZ(rc[0], rc[1]), id = INTER[k], m = blockMeshes[id];
      const hit = mkHit(setG, BW + 0.004, 0.03, BD + 0.004, q.x, SET.th + 0.012, q.z);
      reg(id, m, hit, guided ? 8 : 3.2, true);
    });

    /* =============== أسلاك الدايرة (بتظهر في الخطوات) =============== */
    E.root.updateMatrixWorld(true);
    const kitQ = kitG.getWorldQuaternion(new T.Quaternion()), kitUp = V(0, 1, 0).applyQuaternion(kitQ);
    const metUp = V(0, 1, 0).applyQuaternion(metG.getWorldQuaternion(new T.Quaternion()));
    const jw = (n, cr, lift) => { const j = jackXZ(n, cr); return kitG.localToWorld(V(j.x, KIT.th + (lift === undefined ? 0.003 : lift), j.z)); };
    const pjw = (o, lift) => kitG.localToWorld(V(o.x, KIT.th + (lift === undefined ? 0.003 : lift), o.z));
    const mjw = (v, lift) => metG.localToWorld(V(v.x, v.y + (lift || 0), v.z));
    function arcPts(A, B, h, side) {
      const d = B.clone().sub(A), len = d.length(), dir = d.clone().normalize(), perp = new T.Vector3().crossVectors(kitUp, dir).normalize(), pts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10, s = Math.sin(PI * t);
        pts.push(A.clone().add(d.clone().multiplyScalar(t)).add(kitUp.clone().multiplyScalar((0.004 + h * s) * KS)).add(perp.clone().multiplyScalar(side * Math.min(0.05, len * 0.14) * s)));
      }
      return pts;
    }
    function buildWire(pts, col, upA, upB) {
      const grp = new T.Group(), tg = tubeG(pts, 0.0019 * KS, 90);
      const tube = new T.Mesh(tg, std(col === BLK ? 0x26282b : col, { roughness: 0.5 })); tube.castShadow = true; grp.add(tube);
      const parts = [];
      [[pts[0], upA], [pts[pts.length - 1], upB]].forEach(e => {
        const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), e[1]);
        parts.push({ geo: CYLG(0.0047 * KS, 0.0047 * KS, 0.02 * KS, 12), color: col, pos: [e[0].x + e[1].x * 0.011 * KS, e[0].y + e[1].y * 0.011 * KS, e[0].z + e[1].z * 0.011 * KS], quat: q });
        parts.push({ geo: CYLG(0.0022 * KS, 0.0022 * KS, 0.012 * KS, 8), color: METAL, pos: [e[0].x - e[1].x * 0.003 * KS, e[0].y - e[1].y * 0.003 * KS, e[0].z - e[1].z * 0.003 * KS], quat: q });
      });
      grp.add(mergeParts(parts)); grp.visible = false; E.root.add(grp);
      return { grp: grp, tube: tube, total: tg.index.count };
    }
    const wJump = [buildWire(arcPts(jw(12, 'BL'), jw(19, 'BL'), 0.026, 1), RED, kitUp, kitUp), buildWire(arcPts(jw(12, 'BR'), jw(19, 'BR'), 0.026, -1), BLK, kitUp, kitUp)];
    const wLead = [buildWire(arcPts(pjw(PJ.p5, 0.003), jw(12, 'BL', 0.022), 0.04, 1), RED, kitUp, kitUp), buildWire(arcPts(pjw(PJ.gnd, 0.003), jw(12, 'BR', 0.022), 0.034, -1), BLK, kitUp, kitUp)];
    const wProbe = [buildWire(arcPts(mjw(metJack.vo, 0), jw(19, 'BL', 0.022), 0.05, 1), RED, metUp, kitUp), buildWire(arcPts(mjw(metJack.com, 0), jw(19, 'BR', 0.022), 0.044, -1), BLK, metUp, kitUp)];
    function showWires(list) {
      list.forEach(w => { w.grp.visible = true; w.tube.geometry.setDrawRange(0, 0); });
      E.tween(0.7, k => list.forEach(w => w.tube.geometry.setDrawRange(0, Math.floor(w.total * k / 6) * 6)));
    }

    /* =============== علامات القطع المطلوبة (الإرشادي) =============== */
    const beacons = {}, tmpV = new T.Vector3();
    if (guided) Object.keys(loose).forEach(id => {
      const big = false, mat = new T.MeshBasicMaterial({ color: 0x4cd964, transparent: true, opacity: 0.95, depthTest: false });
      const ring = new T.Mesh(new T.TorusGeometry(big ? 0.2 : 0.07, 0.005, 8, 40), mat);
      const cone = new T.Mesh(new T.ConeGeometry(0.035, 0.1, 14), mat); cone.rotation.x = PI;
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
        b.cone.position.set(tmpV.x, tmpV.y + (isCur ? 0.35 : 0.26) + 0.04 * Math.sin(t * 4), tmpV.z); b.cone.scale.setScalar(isCur ? 1.6 : 1.1);
      });
    }

    /* =============== التقاط وتركيب =============== */
    function onPick(id) {
      const meta = D.items[id];
      if (!meta.needed) { E.toast(tr(meta.wrong), 'bad'); return; }
      const o = loose[id]; o.group.visible = false; E.removePickable(o.pk);
      S.found[id] = true; E.addInv({ id: id, name: meta.name, color: meta.color });
      if (D.steps[S.step] && D.steps[S.step].item === id) E.hold(id);
      E.toast(X().picked + tr(meta.name) + (guided && D.steps[S.step] && D.steps[S.step].item === id ? '. «' + X().useBtn + '»' : ''), 'good'); refreshCheck();
    }
    function hotspot(getPos, onClick) {
      const ring = new T.Mesh(new T.TorusGeometry(guided ? 0.05 : 0.03, guided ? 0.004 : 0.0026, 8, 40), new T.MeshBasicMaterial({ color: 0xffc247, transparent: true, opacity: 0.95, depthTest: false }));
      ring.renderOrder = 10; ring.visible = false; E.root.add(ring);
      const hit = new T.Mesh(new T.SphereGeometry(guided ? 0.15 : 0.07, 10, 8), new T.MeshBasicMaterial({ visible: false })); ring.add(hit);
      const pk = E.addPickable({ mesh: hit, name: null, dist: guided ? 8 : 3.4, drop: true, click: onClick }); pk.on = false;
      return { ring: ring, pk: pk, getPos: getPos };
    }
    const hs = [
      hotspot(() => kitG.localToWorld(V(sqC(12).x, KIT.th + 0.02, q12.z)), () => useStep(0)),
      hotspot(() => kitG.localToWorld(V(sqC(19).x, KIT.th + 0.02, q19.z)), () => useStep(1)),
      hotspot(() => kitG.localToWorld(V(sqC(12).x, KIT.th + 0.03, (jackXZ(12, 'BL').z + jackXZ(19, 'BL').z) / 2)), () => useStep(2)),
      hotspot(() => kitG.localToWorld(V((PJ.p5.x + PJ.gnd.x) / 2, KIT.th + 0.025, PJ.p5.z + 0.004)), () => useStep(3)),
      hotspot(() => metG.localToWorld(V(0.0125, 0.04, 0.0745)), () => useStep(4)),
      hotspot(() => V(0.86, TOP + 0.04, 0.88), () => useStep(5))
    ];
    const pop = obj => { obj.visible = true; obj.scale.setScalar(0.01); E.tween(0.4, k => obj.scale.setScalar(0.01 + 0.99 * k)); };
    const applyStep = [
      () => pop(capInst),
      () => pop(resInst),
      () => showWires(wJump),
      () => showWires(wLead),
      () => showWires(wProbe),
      () => { pop(swM); S.phase = 'run'; buildPanel(); E.showPanel(true); E.toast(X().done + X().runGuide, 'good'); }
    ];
    function useStep(i) {
      if (S.step !== i) return;
      const st = D.steps[i], x = X(), meta = D.items[st.item], nm = tr(meta.name);
      if (guided && E.inv.find(q => q.id === st.item)) E.hold(st.item);        /* الإرشادي: القطعة الصح بتتمسك لوحدها */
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
    function updateHotspots() { hs.forEach((h, i) => { const on = i === S.step; h.ring.visible = on; h.pk.on = on; }); }

    /* زرار تشغيل المصدر (على الجهاز) ومؤشر الملتيميتر: بيتضغطوا من المشهد */
    const swHit = new T.Mesh(new T.BoxGeometry(0.04 * hitK, 0.03, 0.03 * hitK), new T.MeshBasicMaterial({ visible: false })); swHit.position.set(-0.19, KIT.th + 0.012, -0.097); kitG.add(swHit);
    E.addPickable({ mesh: swHit, name: { ar: XS.ar.swTip, en: XS.en.swTip }, dist: guided ? 8 : 3.4, click() { if (S.step >= 6) toggleSupply(); else E.toast(tr({ ar: 'كمّل التركيب الأول.', en: 'Finish the assembly first.' }), 'bad'); } });
    const dialHit = new T.Mesh(new T.CylinderGeometry(0.03 * hitK, 0.03 * hitK, 0.02, 12), new T.MeshBasicMaterial({ visible: false })); dialHit.position.set(0, 0.02, 0); dialG.add(dialHit);
    E.addPickable({ mesh: dialHit, name: { ar: XS.ar.dialTip, en: XS.en.dialTip }, dist: guided ? 8 : 3.4, click() { setRange((S.rng + 1) % RNG.length); } });

    /* موبايل: دوسة على الملتيميتر تقرّبك منه، وبعدها تقدر تلف المؤشر */
    let metFocus = null;
    if (window.matchMedia('(pointer:coarse)').matches) {
      const h = new T.Mesh(new T.BoxGeometry(MET.W + 0.05, 0.08, MET.L + 0.03), new T.MeshBasicMaterial({ visible: false })); metG.add(h);
      metFocus = E.addPickable({ mesh: h, name: null, dist: 8, click() { E.goTo('meterView'); E.zoom = 1.9; } });
    }

    /* =============== عرض الملتيميتر والمحاكاة =============== */
    function meterDisp() {
      const r = RNG[S.rng];
      if (r.id === 'off') return { txt: '', val: null, on: false, unit: '' };
      if (r.ohm) return { txt: 'OL', val: null, on: true, unit: 'Ω' };
      if (r.ac) return { txt: '0.00', val: null, on: true, unit: 'V' };
      const probes = S.step >= 5, v = probes ? Math.max(0, S.Vc + (S.Vc > 0.05 ? S.noise : 0)) : 0, shown = v * r.k;
      if (shown > r.max) return { txt: 'OL', val: null, on: true, unit: r.unit, over: true };
      const txt = shown.toFixed(r.dec);
      return { txt: txt, val: parseFloat(txt) / r.k, on: true, unit: r.unit };
    }
    let el = {}, lcdKey = '', uAcc = 0, noiseT = 0;
    function paintLCDs() {
      const d = S.disp, key = d.txt + '|' + d.on + '|' + d.unit; if (key === lcdKey) return; lcdKey = key;
      drawLCD(lcdC.getContext('2d'), 256, 96, d.txt, d.unit, d.on); lcdTex.needsUpdate = true;
      if (el.lcdP) drawLCD(el.lcdP.getContext('2d'), 220, 80, d.txt, d.unit, d.on);
    }
    function announceMark() {
      const d = S.disp; E.toast(fmt(X().mark, { t: S.markT, v: d.txt ? d.txt + ' ' + d.unit : '—' }), 'good'); updateReadouts(true);
    }
    function simTick(dt) {
      noiseT -= dt; if (noiseT <= 0) { noiseT = 0.5; S.noise = rnd(-0.006, 0.006); }
      if (S.step < 6 || S.pause) return;
      /* لو الوقت قفز (تاب مخفية) نقف عند لحظة القراءة بالظبط */
      if (S.clock.on && S.auto && S.markT !== null) dt = Math.min(dt, Math.max(0, S.markT - S.clock.t));
      if (S.supply) S.Vc += (S.V0 - S.Vc) * (1 - Math.exp(-dt / ex.tauCharge));
      else if (S.Vc > 0.0005) S.Vc *= Math.exp(-dt / S.tau);
      if (S.clock.on) {
        S.clock.t += dt;
        if (S.auto && S.markT !== null && S.clock.t >= S.markT) { S.clock.t = S.markT; S.pause = true; S.disp = meterDisp(); announceMark(); }
      }
    }
    function setSupply(on) {
      const x = X();
      if (on) { if (S.supply) return; S.supply = true; S.clock = { on: false, t: 0 }; S.markT = null; S.pause = false; }
      else {
        if (!S.supply) return;
        if (guided && S.Vc < S.V0 * 0.985) { E.toast(x.early, 'bad'); return; }
        S.supply = false; S.run++; S.pause = false; S.tau = ex.tau * (1 + rnd(-0.015, 0.015));
        if (S.auto) { S.clock = { on: true, t: 0 }; S.markT = 0; } else S.clock = { on: false, t: 0 };
      }
      pwrLed.material.color.setHex(S.supply ? 0xff3b2a : 0x4a1410); pwrSw.rotation.x = S.supply ? -0.18 : 0.18;
      updateReadouts(true);
    }
    function toggleSupply() { setSupply(!S.supply); }
    function setRange(i) {
      S.rng = i; setDial(i); S.disp = meterDisp(); const r = RNG[i];
      if (guided && r.id !== '20' && r.id !== 'off') E.toast(X().rngWarn, 'bad');
      if (el.sRng) el.sRng.value = i; updateReadouts(true);
    }
    function resetCircuit() {
      S.supply = false; S.Vc = 0; S.clock = { on: false, t: 0 }; S.markT = null; S.pause = false; newRun();
      pwrLed.material.color.setHex(0x4a1410); pwrSw.rotation.x = 0.18; E.toast(X().resetD, 'good'); updateReadouts(true);
    }
    function record() {
      const x = X(), d = S.disp;
      if (d.val === null || !(d.val > 0)) return E.toast(x.noRead, 'bad');
      if (S.supply) return E.toast(x.needOff, 'bad');
      let t;
      if (S.auto) {
        if (!S.pause || S.markT === null) return E.toast(S.markT === null ? x.idle : fmt(x.needWait, { t: S.markT }), 'bad');
        t = S.markT;
      } else t = +S.clock.t.toFixed(1);
      if (S.rows.some(r => r.run === S.run && Math.abs(r.t - t) < 0.9)) return E.toast(x.dup, 'bad');
      S.rows.push({ t: t, V: d.val, rng: RNG[S.rng].id, run: S.run }); saveRows();
      if (S.auto) {
        S.markT += ex.step;
        if (S.markT > ex.tmax) { S.clock.on = false; S.markT = null; S.pause = false; E.toast(x.added + x.allDone, 'good'); }
        else { S.pause = false; E.toast(x.added, 'good'); }
      } else E.toast(x.added, 'good');
      updateReadouts(true);
    }

    /* =============== لوحة التجربة =============== */
    function buildPanel() {
      const x = X(), n = document.createElement('div');
      let chips = ''; if (guided) { for (let t = 0; t <= ex.tmax; t += ex.step) chips += '<button type="button" class="lchip" data-t="' + t + '" tabindex="-1">' + t + '</button>'; }
      n.innerHTML =
        '<div class="ctl"><label><span>' + x.supT + '</span><output id="supS"></output></label>' +
        '<div class="row"><button class="btn main" id="bSup" type="button"></button><button class="btn" id="bRes" type="button">' + x.resetB + '</button></div></div>' +
        '<div class="ctl"><label><span>' + x.rngT + '</span></label><select id="sRng">' + RNG.map((r, i) => '<option value="' + i + '">' + r.lab + '</option>').join('') + '</select>' +
        '<canvas id="lcdP" width="220" height="80" aria-label="' + x.lcdAlt + '" style="width:220px;height:80px;display:block;margin:8px auto;border-radius:6px;border:2px solid #2b3a2a"></canvas>' +
        '<div class="warn" id="rWarn" hidden>' + x.rngWarn + '</div></div>' +
        '<div class="sw"><label class="chk"><input type="checkbox" id="Aut"><span>' + x.auto + '</span></label>' +
        '<div class="swn">' + x.swT + '</div><div class="swd" id="clk">0.0</div><div class="swn" id="stat"></div>' +
        '<div class="row" style="justify-content:center"><button class="btn main" id="bS1" type="button">' + x.start + '</button>' +
        '<button class="btn" id="bS2" type="button">' + x.stopSw + '</button><button class="btn" id="bS3" type="button">' + x.resetSw + '</button></div>' +
        '<div class="row" style="justify-content:center"><button class="btn main" id="bRec" type="button">' + x.record + '</button></div>' +
        '<div class="swn" id="prog"></div>' + (guided ? '<div class="lchips" id="tchips">' + chips + '</div>' : '') + '</div>';
      const q = s => n.querySelector(s);
      el = { supS: q('#supS'), bSup: q('#bSup'), sRng: q('#sRng'), lcdP: q('#lcdP'), rWarn: q('#rWarn'), aut: q('#Aut'), clk: q('#clk'), stat: q('#stat'), prog: q('#prog'), chips: q('#tchips'), s1: q('#bS1'), s2: q('#bS2') };
      el.sRng.value = S.rng; el.aut.checked = S.auto;
      el.bSup.onclick = toggleSupply; q('#bRes').onclick = resetCircuit;
      el.sRng.onchange = e => setRange(+e.target.value);
      el.aut.onchange = e => { S.auto = e.target.checked; S.clock = { on: false, t: 0 }; S.markT = null; S.pause = false; updateReadouts(true); };
      el.s1.onclick = () => { if (!S.auto) { S.clock.on = true; updateReadouts(true); } };
      el.s2.onclick = () => { if (!S.auto) { S.clock.on = false; updateReadouts(true); } };
      q('#bS3').onclick = () => { if (!S.auto) { S.clock = { on: false, t: 0 }; updateReadouts(true); } };
      q('#bRec').onclick = record;
      E.setPanel(n, x.panelT); lcdKey = ''; updateReadouts(true);
    }
    let rkey = '';
    function updateReadouts(force) {
      S.disp = meterDisp(); paintLCDs();
      if (!el.supS) return;
      const x = X(), has = t => S.rows.some(r => r.run === S.run && Math.abs(r.t - t) < 0.9);
      const st = S.supply ? (S.Vc < S.V0 * 0.985 ? x.charging : x.charged) : (S.Vc < 0.0005 && !S.clock.on ? x.idle : (S.pause ? x.waitRec : (S.clock.on ? fmt(x.discharging, { c: '' }) : x.stopped)));
      const key = [S.supply, S.auto, S.pause, S.clock.on, st, S.rows.length, S.run, S.markT, S.rng, E.lang()].join('|');
      el.clk.textContent = S.clock.t.toFixed(1);
      if (!force && key === rkey) return;
      rkey = key;
      el.supS.textContent = S.supply ? x.supS1 : x.supS0; el.bSup.textContent = S.supply ? x.supOff : x.supOn; el.bSup.classList.toggle('main', !S.supply);
      el.stat.textContent = st; el.aut.checked = S.auto; el.s1.disabled = el.s2.disabled = S.auto;
      const r = RNG[S.rng]; el.rWarn.hidden = !(S.rng !== R20 && !r.ohm && r.id !== 'off' ? true : (r.ohm || r.ac));
      const mine = S.rows.filter(q => q.run === S.run).length, total = Math.floor(ex.tmax / ex.step) + 1;
      el.prog.textContent = fmt(x.prog, { k: Math.min(mine, total), n: total });
      if (el.chips) el.chips.querySelectorAll('.lchip').forEach(b => { const t = +b.dataset.t; b.classList.toggle('done', has(t)); b.classList.toggle('cur', S.markT === t); });
    }

    /* =============== قايمة المطلوب وشريط الخطوة =============== */
    function refreshCheck() {
      const x = X(), n = document.createElement('div');
      const needed = Object.keys(D.items).filter(k => D.items[k].needed), usedIds = D.steps.slice(0, S.step).map(s => s.item);
      let h = '<h4>' + x.itemsH + '</h4><ul class="clist">' + needed.map(k => '<li class="' + (usedIds.indexOf(k) >= 0 || S.found[k] ? 'done' : '') + '">' + tr(D.items[k].name) + '</li>').join('') +
        '</ul><h4>' + x.stepsH + '</h4><ol class="clist" style="list-style:none">' + D.steps.map((s, i) => '<li class="' + (i < S.step ? 'done' : (i === S.step ? 'cur' : '')) + '">' + tr(s.title) + '</li>').join('') + '</ol>';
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
    function refreshStepBar() {
      if (!guided || S.step >= D.steps.length) { E.setStepBar(null); return; }
      const x = X(), st = D.steps[S.step], meta = D.items[st.item], found = !!E.inv.find(q => q.id === st.item), n = document.createElement('div');
      n.innerHTML = '<div class="sbhead"><span class="sbn">' + fmt(x.barStep, { i: S.step + 1, n: D.steps.length }) + '</span><b class="sbtitle">' + tr(st.title) + '</b></div>' +
        '<div class="sbtxt">' + tr(st.text) + (found ? '' : '<br><i>' + x.barWhere + tr(meta.where) + '</i>') + '</div><div class="sbbtns"></div>';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn main';
      if (!found) {
        b.textContent = x.goBtn;
        b.onclick = () => {
          if (meta.station !== 'benchL') return E.goTo('table');
          const g = loose[st.item] ? loose[st.item].group.position : null;
          if (!g) return E.goTo('benchL');
          E.goTo({ x: -2.3, z: g.z, yaw: PI / 2, pitch: -0.55 });
        };
      } else { b.textContent = x.useBtn; b.onclick = () => { E.goTo('table'); useStep(S.step); }; }
      n.querySelector('.sbbtns').appendChild(b); E.setStepBar(n);
    }

    /* =============== النظري والنتايج =============== */
    function showTheory() {
      const x = X(), li = a => '<ul>' + a.map(s => '<li>' + s + '</li>').join('') + '</ul>';
      E.modal(x.theoryB, '<h3>' + x.goal + '</h3><p>' + tr(D.goal) + '</p><h3>' + x.theory + '</h3>' + tr(D.theory).map(p => '<p>' + p + '</p>').join('') +
        '<div class="formula">' + D.formula + '   ⇒   ln V = ln V₀ − t / RC</div><h3>' + x.prec + '</h3>' + li(tr(D.precautions)));
    }
    function analyze(rows) {
      const pts = rows.filter(r => r.V > 0); if (pts.length < 3) return null;
      const lp = pts.map(r => [r.t, Math.log(r.V)]), n = lp.length, mx = lp.reduce((a, p) => a + p[0], 0) / n, my = lp.reduce((a, p) => a + p[1], 0) / n;
      let sxy = 0, sxx = 0; lp.forEach(p => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) * (p[0] - mx); });
      if (!sxx) return null; const m = sxy / sxx, b = my - m * mx; if (!(m < 0)) return null;
      const V0 = pts[0].t < 1 ? pts[0].V : Math.exp(b), tgt = 0.37 * V0; let t1 = null;
      for (let i = 1; i < pts.length; i++) if (pts[i].V <= tgt && pts[i - 1].V > tgt) { const a = pts[i - 1], c = pts[i]; t1 = a.t + (a.V - tgt) / (a.V - c.V) * (c.t - a.t); break; }
      const tmin = pts[0].t, tmax = pts[pts.length - 1].t, r5 = v => Math.round(v / 5) * 5;
      let x1 = r5(tmin + 0.2 * (tmax - tmin)), x2 = r5(tmin + 0.8 * (tmax - tmin)); if (x2 <= x1) { x1 = tmin; x2 = tmax; }
      return { pts: pts, m: m, b: b, V0: V0, tgt: tgt, t1: t1, tau2: -1 / m, x1: x1, x2: x2, y1: m * x1 + b, y2: m * x2 + b, tmin: tmin, tmax: tmax };
    }
    function showResults(pick) {
      const x = X(), ref = D.reference, root = document.createElement('div');
      const runs = [...new Set(S.rows.map(r => r.run))].sort((a, b) => a - b);
      const run = runs.includes(pick) ? pick : (runs.includes(S.run) ? S.run : runs[runs.length - 1]);
      const rows = S.rows.filter(r => r.run === run).sort((a, b) => a.t - b.t);
      let h = '<h3>' + x.myT + '</h3>' + (runs.length > 1 ? '<select id="runSel">' + runs.map((r, i) => '<option value="' + r + '"' + (r === run ? ' selected' : '') + '>' + (E.lang() === 'ar' ? 'محاولة ' : 'Run ') + (i + 1) + '</option>').join('') + '</select>' : '') + '<div class="tw"><table><tr>' + x.cols.map(c => '<th>' + c + '</th>').join('') + '<th></th></tr>';
      if (!rows.length) h += '<tr><td colspan="4">' + x.empty + '</td></tr>';
      rows.forEach(r => { h += '<tr><td>' + r.t + '</td><td>' + r.V + '</td><td>' + (r.V > 0 ? Math.log(r.V).toFixed(2) : '–') + '</td><td><button type="button" class="small" data-t="' + r.t + '" aria-label="delete">✕</button></td></tr>'; });
      h += '</table></div><div class="row"><button class="btn" id="clr" type="button">' + x.clear + '</button></div>' +
        '<h3>' + x.g1 + '</h3><canvas id="g1" style="width:100%;height:260px;display:block"></canvas>' +
        '<h3>' + x.g2 + '</h3><canvas id="g2" style="width:100%;height:260px;display:block"></canvas><div class="gres" id="gres"></div>' +
        '<h3>' + x.docT + '</h3><div class="tw"><table><tr>' + (ref.headers[E.lang()] || ref.headers.ar).map(c => '<th>' + c + '</th>').join('') + '</tr>' +
        ref.rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table></div><p>' + tr(ref.tauText) + '</p><img src="' + ref.image + '" alt="" style="max-width:100%">';
      root.innerHTML = h; E.modal(x.resB, root);
      const remove = test => {
        const old = S.rows.slice(); S.rows = old.filter(r => !test(r)); saveRows(); updateReadouts(true); showResults(run);
        E.undo(() => { S.rows = old.concat(S.rows.filter(r => !old.includes(r))); saveRows(); updateReadouts(true); showResults(run); });
      };
      const sel = root.querySelector('#runSel'); if (sel) sel.onchange = e => showResults(+e.target.value);
      root.querySelector('#clr').onclick = () => remove(r => r.run === run);
      root.addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (b) remove(r => r.run === run && String(r.t) === b.dataset.t); });
      const an = analyze(rows); drawGraphs(root.querySelector('#g1'), root.querySelector('#g2'), root.querySelector('#gres'), rows, an);
    }
    function frame2(cv, xmax, ymax, xs, ys, yfmt) {
      const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 600, hh = cv.clientHeight || 260; cv.width = w * dpr; cv.height = hh * dpr;
      const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ml = 44, mr = 14, mt = 12, mb = 34, pw = w - ml - mr, ph = hh - mt - mb, X0 = v => ml + v / xmax * pw, Y0 = v => mt + ph - v / ymax * ph;
      c.direction = 'ltr'; c.fillStyle = '#fff'; c.fillRect(0, 0, w, hh); c.font = '11px sans-serif'; c.lineWidth = 1;
      c.textAlign = 'center'; for (let v = 0; v <= xmax + 0.01; v += xs) { c.strokeStyle = v % (xs * 2) ? '#eef2f4' : '#dce3e8'; c.beginPath(); c.moveTo(X0(v), mt); c.lineTo(X0(v), mt + ph); c.stroke(); if (v % (xs * 2) === 0) { c.fillStyle = '#5d6d79'; c.fillText(v, X0(v), hh - 18); } }
      c.textAlign = 'right'; for (let v = 0; v <= ymax + 0.001; v += ys) { c.strokeStyle = '#e3e9ed'; c.beginPath(); c.moveTo(ml, Y0(v)); c.lineTo(ml + pw, Y0(v)); c.stroke(); c.fillStyle = '#5d6d79'; c.fillText(yfmt(v), ml - 5, Y0(v) + 4); }
      c.strokeStyle = '#14212b'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ml, mt); c.lineTo(ml, mt + ph); c.lineTo(ml + pw, mt + ph); c.stroke();
      c.fillStyle = '#14212b'; c.textAlign = 'center'; c.fillText('t (s)', ml + pw / 2, hh - 4);
      return { c: c, X0: X0, Y0: Y0, ml: ml, mt: mt, pw: pw, ph: ph, w: w, h: hh };
    }
    function drawGraphs(g1, g2, out, rows, an) {
      const x = X(), ref = D.reference, tmaxAll = Math.max(ex.tmax, ...rows.map(r => r.t)), xmax = Math.ceil((tmaxAll + 10) / 15) * 15;
      const docV = ref.rows.map(r => [r[0], r[1]]), docL = ref.rows.map(r => [r[0], r[2]]);
      const diamond = (c, px, py, col) => { c.save(); c.translate(px, py); c.rotate(PI / 4); c.fillStyle = col; c.fillRect(-3.5, -3.5, 7, 7); c.restore(); };
      /* الرسم الأول V-t */
      const ymaxV = Math.max(6, Math.ceil(Math.max(...rows.map(r => r.V), 0) + 0.5)), f1 = frame2(g1, xmax, ymaxV, 15, 1, v => v);
      f1.c.save(); f1.c.fillStyle = '#c3ccd2'; docV.forEach(p => diamond(f1.c, f1.X0(p[0]), f1.Y0(p[1]), '#c3ccd2')); f1.c.restore();
      if (rows.length) {
        f1.c.strokeStyle = '#1f6aa5'; f1.c.lineWidth = 2; f1.c.beginPath(); rows.forEach((r, i) => { i ? f1.c.lineTo(f1.X0(r.t), f1.Y0(r.V)) : f1.c.moveTo(f1.X0(r.t), f1.Y0(r.V)); }); f1.c.stroke();
        f1.c.fillStyle = '#1f6aa5'; rows.forEach(r => { f1.c.beginPath(); f1.c.arc(f1.X0(r.t), f1.Y0(r.V), 4, 0, 7); f1.c.fill(); });
      }
      f1.c.textAlign = 'left'; f1.c.fillStyle = '#1f6aa5'; f1.c.fillText('● ' + x.legMine, f1.ml + pwPad(), f1.mt + 14); f1.c.fillStyle = '#8f9ba4'; f1.c.fillText('◆ ' + x.legDoc, f1.ml + pwPad(), f1.mt + 28);
      if (an) {
        f1.c.setLineDash([5, 4]); f1.c.strokeStyle = '#d9962b'; f1.c.lineWidth = 1.6; f1.c.beginPath(); f1.c.moveTo(f1.ml, f1.Y0(an.tgt)); f1.c.lineTo(f1.ml + f1.pw, f1.Y0(an.tgt)); f1.c.stroke();
        if (an.t1 !== null) { f1.c.strokeStyle = '#c0392b'; f1.c.beginPath(); f1.c.moveTo(f1.X0(an.t1), f1.Y0(an.tgt)); f1.c.lineTo(f1.X0(an.t1), f1.Y0(0)); f1.c.stroke(); }
        f1.c.setLineDash([]); f1.c.fillStyle = '#b5761a'; f1.c.textAlign = 'right'; f1.c.fillText('0.37 V₀ = ' + an.tgt.toFixed(2), f1.ml + f1.pw - 4, f1.Y0(an.tgt) - 5);
        if (an.t1 !== null) { f1.c.fillStyle = '#c0392b'; f1.c.textAlign = 'center'; f1.c.fillText('τ = ' + an.t1.toFixed(1), f1.X0(an.t1), f1.Y0(0) - 6); }
      }
      /* الرسم التاني ln V - t */
      const f2 = frame2(g2, xmax, 2, 15, 0.5, v => v.toFixed(1));
      docL.forEach(p => diamond(f2.c, f2.X0(p[0]), f2.Y0(p[1]), '#c3ccd2'));
      f2.c.fillStyle = '#1f6aa5'; rows.filter(r => r.V > 0).forEach(r => { f2.c.beginPath(); f2.c.arc(f2.X0(r.t), f2.Y0(Math.log(r.V)), 4, 0, 7); f2.c.fill(); });
      f2.c.textAlign = 'left'; f2.c.fillStyle = '#1f6aa5'; f2.c.fillText('● ' + x.legMine, f2.ml + pwPad(), f2.mt + 14); f2.c.fillStyle = '#8f9ba4'; f2.c.fillText('◆ ' + x.legDoc, f2.ml + pwPad(), f2.mt + 28);
      if (!an) { out.textContent = x.need3; return; }
      const yy = v => Math.max(0, Math.min(2, v));
      f2.c.strokeStyle = '#d9962b'; f2.c.lineWidth = 2; f2.c.beginPath(); f2.c.moveTo(f2.X0(0), f2.Y0(yy(an.b))); const xe = Math.min(xmax, -an.b / an.m); f2.c.lineTo(f2.X0(xe), f2.Y0(yy(an.m * xe + an.b))); f2.c.stroke();
      f2.c.setLineDash([4, 4]); f2.c.strokeStyle = '#6b7a86'; f2.c.lineWidth = 1.3; f2.c.beginPath(); f2.c.moveTo(f2.X0(an.x1), f2.Y0(an.y1)); f2.c.lineTo(f2.X0(an.x2), f2.Y0(an.y1)); f2.c.lineTo(f2.X0(an.x2), f2.Y0(an.y2)); f2.c.stroke(); f2.c.setLineDash([]);
      f2.c.fillStyle = '#c0392b'; [[an.x1, an.y1], [an.x2, an.y2]].forEach(p => { f2.c.beginPath(); f2.c.arc(f2.X0(p[0]), f2.Y0(p[1]), 4.5, 0, 7); f2.c.fill(); });
      f2.c.font = '11px sans-serif'; f2.c.textAlign = 'left'; f2.c.fillText('(' + an.x1 + ', ' + an.y1.toFixed(2) + ')', f2.X0(an.x1) + 6, f2.Y0(an.y1) - 7); f2.c.textAlign = 'right'; f2.c.fillText('(' + an.x2 + ', ' + an.y2.toFixed(2) + ')', f2.X0(an.x2) - 6, f2.Y0(an.y2) + 14);
      /* النتايج */
      const f1d = v => v.toFixed(1), f2d = v => v.toFixed(2), C = an.tau2 / ex.R * 1e6, nom = ex.R * ex.Cn;
      let h = '<div>' + fmt(x.v0, { v: f2d(an.V0) }) + '</div><div>' + fmt(x.tgt, { v: f2d(an.tgt) }) + '</div><div>' + (an.t1 !== null ? fmt(x.t1, { t: f1d(an.t1) }) : x.t1none) + '</div><hr>' +
        '<div>' + fmt(x.pts, { x1: an.x1, y1: f2d(an.y1), x2: an.x2, y2: f2d(an.y2) }) + '</div><div>' + fmt(x.sl, { x1: an.x1, y1: f2d(an.y1), x2: an.x2, y2: f2d(an.y2), m: an.m.toFixed(4) }) + '</div>' +
        '<div>' + fmt(x.t2, { t: f1d(an.tau2) }) + '</div><div>' + fmt(x.cC, { t: f1d(an.tau2), c: C.toFixed(0) }) + '</div><hr><div>' + x.th + '</div>' +
        (an.t1 !== null ? '<div>' + fmt(x.er1, { e: (Math.abs(an.t1 - nom) / nom * 100).toFixed(1) }) + '</div>' : '') + '<div>' + fmt(x.er2, { e: (Math.abs(an.tau2 - nom) / nom * 100).toFixed(1) }) + '</div>';
      const hints = [], er = Math.abs(an.tau2 - nom) / nom * 100;
      if (rows.length < 8) hints.push(x.hFew);
      if (an.tmax < 120) hints.push(x.hLate);
      if (an.tmin >= 1) hints.push(x.hStart);
      if (rows.some(r => r.rng !== '20')) hints.push(x.hRng);
      if (!hints.length && er > 8) hints.push(x.hGen);
      h += hints.length ? '<div class="hints"><b>' + x.hintsT + '</b><ul>' + hints.map(t => '<li>' + t + '</li>').join('') + '</ul></div>' : '<div class="hints ok">' + x.hOk + '</div>';
      out.innerHTML = h;
    }
    const pwPad = () => 8;

    /* =============== حلقة التحديث =============== */
    E.ticks.push((dt, t, real) => {
      if (metFocus) metFocus.on = S.step >= 6 && !E.at('meterView');
      simTick(real); E.keepAwake(S.step >= 6 && (S.supply || S.clock.on)); if (guided) updateBeacons(t);
      hs.forEach(h => { if (!h.ring.visible) return; h.ring.position.copy(h.getPos()); h.ring.quaternion.copy(E.camera.quaternion); h.ring.scale.setScalar(1 + 0.14 * Math.sin(t * 5)); });
      uAcc += real; if (uAcc > 0.2) { uAcc = 0; updateReadouts(); }
    });
    function menu() { const x = X(); E.setMenu([{ label: x.theoryB, fn: showTheory }, { label: x.resB, fn: showResults }]); }
    S.disp = meterDisp(); paintLCDs(); updateHotspots(); menu(); refreshCheck();
    pwrLed.material.color.setHex(0x4a1410);
    if (S.step === 0) E.toast({ ar: 'أنت في معمل الفيزياء. لوحة القطع على شمالك وجهاز التدريب قدامك، دوّر على باقي الأدوات على دكة الشمال.', en: 'You are in the physics lab. The components set is on your left and the training kit in front of you; find the rest of the equipment on the left bench.' }[E.lang()], 'good');

    /* استرجاع التركيب المحفوظ */
    const saved = Math.min(E.loadStep(), D.steps.length);
    for (let i = 0; i < saved; i++) {
      const id = D.steps[i].item, o = loose[id];
      if (o) { o.group.visible = false; E.removePickable(o.pk); }
      S.found[id] = true; applyStep[i]();
    }
    if (saved) { S.step = saved; updateHotspots(); refreshCheck(); }

    return {
      onLang() { menu(); refreshCheck(); if (S.phase === 'run') buildPanel(); },
      onHold() {}
    };
  }
};
