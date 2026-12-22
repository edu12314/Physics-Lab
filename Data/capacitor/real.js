/* تجربة المكثف زي جهاز المعمل: بيقرا capacitor.js ويعدّل عليه قبل التشغيل */
(function () {
  const x = new XMLHttpRequest();
  x.open('GET', 'Data/capacitor/capacitor.js', false); x.send();
  const original = x.responseText;
  let src = original.replace(/1MΩ 1W/g, '100kΩ 3W').replace(/1MΩ(?!:)/g, '100kΩ')
    .replace(/100µF/g, '1000µF').replace(/100uF 25V»/g, '1000uF»').replace(/مليون أوم/g, 'مية ألف أوم');
  let ok = true;
  const rep = (a, b) => { if (src.indexOf(a) < 0) ok = false; src = src.replace(a, () => b); };

  rep("R: 1e6, Cn: 100e-6", "R: 1e5, Cn: 1000e-6");
  rep("'0,4': 'cap'", "'2,4': 'cap'");
  rep("'9,6': 'res'", "'7,7': 'res'");
  rep("makeBlock(G[0][4]), resInst = makeBlock(G[9][6])", "makeBlock('ecap'), resInst = makeBlock('res:100kΩ:3W')");
  rep("capInst.position.set(sqC(12).x, KIT.th + BH / 2 + 0.004, q12.z); resInst.position.set(sqC(19).x, KIT.th + BH / 2 + 0.004, q19.z);",
    "const put = (m, px, pz) => { m.position.set(px, KIT.th + BH / 2 + 0.004, pz); return m; };" +
    "put(capInst, -0.044, -0.09); put(resInst, -0.044, -0.119);" +
    "E.cyl(0.008, 0.008, 0.024, std(0x151515), 0, BH / 2 + 0.012, 0, capInst); E.cyl(0.0065, 0.0065, 0.002, std(0xd0d4d8), 0, BH / 2 + 0.025, 0, capInst);" +
    "const linkB = put(makeBlock('wire'), -0.082, -0.095), swB = put(makeBlock('sw:ON:OFF'), -0.0065, -0.095);" +
    "[linkB, swB].forEach(m => { m.rotation.y = PI / 2; m.visible = false; kitG.add(m); });" +
    "pwrSw.position.set(-0.0065, KIT.th + BH + 0.008, -0.095); pwrSw.visible = false;");
  rep("() => showWires(wJump),", "() => { pop(linkB); pop(swB); pwrSw.visible = true; },");
  rep("jw(12, 'BL', 0.022)", "pjw({ x: -0.0065, z: -0.078 }, 0.016)");
  rep("jw(12, 'BR', 0.022)", "pjw({ x: -0.082, z: -0.078 }, 0.016)");
  rep("jw(19, 'BL', 0.022)", "pjw({ x: -0.0065, z: -0.112 }, 0.016)");
  rep("jw(19, 'BR', 0.022)", "pjw({ x: -0.082, z: -0.112 }, 0.016)");
  rep("V(sqC(12).x, KIT.th + 0.02, q12.z)", "V(-0.044, KIT.th + 0.02, -0.09)");
  rep("V(sqC(19).x, KIT.th + 0.02, q19.z)", "V(-0.044, KIT.th + 0.02, -0.119)");
  rep("V(sqC(12).x, KIT.th + 0.03, (jackXZ(12, 'BL').z + jackXZ(19, 'BL').z) / 2)", "V(-0.0065, KIT.th + 0.03, -0.095)");
  rep("swHit.position.set(-0.19, KIT.th + 0.012, -0.097)", "swHit.position.set(-0.0065, KIT.th + 0.018, -0.095)");
  rep("supOn: 'شغّل المصدر', supOff: 'افصل المصدر'", "supOn: 'المفتاح ON (شحن)', supOff: 'المفتاح OFF (تفريغ)'");
  rep("supOn: 'Switch supply on', supOff: 'Disconnect supply'", "supOn: 'Switch ON (charge)', supOff: 'Switch OFF (discharge)'");

  (0, eval)(ok ? src : original);
  if (!ok) return;

  const D = window.LAB_DATA.capacitor;
  const set = (i, ar, en, tar, ten) => {
    D.steps[i].title = { ar: ar, en: en }; D.steps[i].text = { ar: tar, en: ten };
    D.steps[i].tip = { ar: 'دوس على الدايرة الصفرا.', en: 'Use the yellow ring.' };
  };
  set(0, 'ركّب المكثف 1000µF فوق مربع 1', 'Plug the 1000µF capacitor above square 1',
    'ركّب المكثف في الصف اللي فوق، عند مربع 1.', 'Plug the capacitor in the top row at square 1.');
  set(1, 'ركّب المقاومة 100kΩ 3W فوق المكثف', 'Plug the 100kΩ 3W resistor above the capacitor',
    'المقاومة على التوازي مع المكثف، وبيفرّغ من خلالها.', 'The resistor is in parallel; the capacitor discharges through it.');
  set(2, 'ركّب قطعة الوصلة ومفتاح ON/OFF', 'Plug the link block and the ON/OFF switch',
    'الوصلة على شمال المكثف والمفتاح على يمينه.', 'Link block left of the capacitor, switch on its right.');
  set(3, 'وصّل المصدر 5V', 'Connect the 5V supply',
    'الأحمر من +5V لأسفل المفتاح، والأسود من GND لأسفل الوصلة.', 'Red from +5V to the bottom of the switch, black from GND to the bottom of the link.');
  set(4, 'وصّل الملتيميتر', 'Connect the multimeter',
    'الأحمر (VΩ) لأعلى المفتاح، والأسود (COM) لأعلى الوصلة.', 'Red (VΩ) to the top of the switch, black (COM) to the top of the link.');
  D.items.jumpers.name = { ar: 'وصلة ومفتاح ON/OFF', en: 'Link block and ON/OFF switch' };
  D.items.jumpers.where = { ar: 'على دكة الشمال، في الصينية الزرقا.', en: 'On the left bench, in the blue tray.' };
})();
