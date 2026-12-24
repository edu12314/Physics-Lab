window.LAB_SECTIONS = [
  { id: 'pendulum', ready: true,  file: 'Data/pendulum/pendulum.js',
    title: { ar: 'البندول البسيط', en: 'Simple Pendulum' },
    desc: { ar: 'قياس عجلة الجاذبية g من زمن 10 ذبذبات لأطوال مختلفة.', en: 'Measure g from the time of 10 oscillations at different lengths.' } },
  { id: 'capacitor', ready: true, file: 'Data/capacitor/real.js',
    title: { ar: 'المكثف (تفريغ RC)', en: 'Capacitor (RC discharge)' },
    desc: { ar: 'تفريغ مكثف 1000µF خلال مقاومة 100kΩ، ورسم V–t و ln V–t وحساب ثابت الزمن τ.', en: 'Discharge a 1000µF capacitor through 100kΩ, plot V–t and ln V–t and find the time constant τ.' } },
  { id: 'viscosity', ready: true, file: 'Data/viscosity/viscosity.js',
    title: { ar: 'اللزوجة (قانون ستوكس)', en: "Viscosity (Stokes' law)" },
    desc: { ar: '3 كور في جلسرين: قياس القطر بالمايكروميتر وزمن النزول، ورسم r² مع w وحساب η.', en: '3 balls in glycerin: micrometer and fall time, plot r² against w and find η.' } },
  { id: 'ohm', ready: true, file: 'Data/ohm/ohm.js',
    title: { ar: 'قانون أوم', en: "Ohm's law" },
    desc: { ar: 'قياس التيار عند جهود مختلفة لمقاومة واحدة وللتوالي والتوازي، ورسم V–I.', en: 'Measure current against voltage for single, series and parallel resistors and plot V–I.' } },
  { id: 'exp5', ready: true,  file: 'Data/exp5/exp5.js',
    title: { ar: 'التمدد الحراري الخطي', en: 'Linear thermal expansion' },
    desc: { ar: 'ساق 61 سم في جهاز التمدد: بخار لحد 85°C، تصفير الساعة عند 80°C وإنت نازل، وقراءات الانكماش وهي بتبرد لحساب α ومقارنته بالقيمة المقبولة.', en: 'A 61 cm rod in the expansion apparatus: steam to 85°C, zero the gauge at 80°C on the way down, then read the contraction as it cools to get α and compare it with the accepted value.' } },
  { id: 'kirchhoff', ready: true, file: 'Data/kirchhoff/kirchhoff.js',
    title: { ar: 'قانونا كيرشوف', en: "Kirchhoff's laws" },
    desc: { ar: '3 مقاومات 100Ω: توالي (KVL)، توازي مع توالي (KCL)، و3 توازي.', en: 'Three 100Ω resistors: series (KVL), mixed (KCL) and all parallel.' } }
];
window.LAB_DATA = window.LAB_DATA || {};
