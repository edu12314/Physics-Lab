/* قائمة السيكشنز (التجارب).
   لإضافة تجربة جديدة:
   1) اعمل فولدر جديد جوه Data (زي Data/pendulum)
   2) اعمل فيه ملف بيانات زي pendulum.js
   3) غيّر ready إلى true وحط مسار الملف في file
*/
window.LAB_SECTIONS = [
  { id: 'pendulum', ready: true,  file: 'Data/pendulum/pendulum.js',
    title: { ar: 'البندول البسيط', en: 'Simple Pendulum' },
    desc: { ar: 'قياس عجلة الجاذبية g من زمن 10 ذبذبات لأطوال مختلفة.', en: 'Measure g from the time of 10 oscillations at different lengths.' } },
  { id: 'capacitor', ready: true, file: 'Data/capacitor/real.js',
    title: { ar: 'المكثف (تفريغ RC)', en: 'Capacitor (RC discharge)' },
    desc: { ar: 'تفريغ مكثف 1000µF خلال مقاومة 100kΩ، ورسم V–t و ln V–t وحساب ثابت الزمن τ.', en: 'Discharge a 1000µF capacitor through 100kΩ, plot V–t and ln V–t and find the time constant τ.' } },
  { id: 'exp3', ready: false, title: { ar: 'التجربة 3', en: 'Experiment 3' } },
  { id: 'exp4', ready: false, title: { ar: 'التجربة 4', en: 'Experiment 4' } },
  { id: 'exp5', ready: false, title: { ar: 'التجربة 5', en: 'Experiment 5' } },
  { id: 'exp6', ready: false, title: { ar: 'التجربة 6', en: 'Experiment 6' } }
];
window.LAB_DATA = window.LAB_DATA || {};
