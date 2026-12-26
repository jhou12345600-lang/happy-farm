// V3 第三階段：PBR 材質、色調、環境光、時間光影、雨天、作物生長階段、人物比例
const H = require('./h.js');
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  const open = async (q, perf = 'std') => { const T = await H.start('&date=2026-11-10' + q); await T.pg.evaluate(p => { localStorage.hf_perf = p; }, perf); await T.pg.reload(); await T.W(800); await T.reg('三階段' + Math.random().toString(36).slice(2, 6)); await T.hide(); await T.pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await T.hide(); await T.W(2500); return T; };
  let T = await open('&hour=12&wx=sun'); let { pg } = T;
  const info = await pg.evaluate(() => { const H = window.__hf, W = H.W, R = W.renderer, mats = new Set(); W.scene.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) mats.add(m.type); });
    return { tm: R.toneMapping, exp: R.toneMappingExposure, env: !!W.scene.environment, types: [...mats], ground: W.ground.material.type, gmap: !!W.ground.material.map, gnorm: !!W.ground.material.normalMap, sunY: W.sun.position.y - W.controls.target.y, cs: R.outputColorSpace }; });
  ok(info.types.includes('MeshStandardMaterial'), '標準畫質用 PBR 材質（MeshStandardMaterial）');
  ok(info.tm === 5 && info.env, '色調對應（Custom）＋環境光貼圖');
  ok(info.cs === 'srgb', '輸出色彩空間 sRGB');
  ok(info.ground === 'MeshStandardMaterial' && info.gmap && info.gnorm, '草地有顏色貼圖＋法線貼圖');
  const tex = await pg.evaluate(() => { const M = window.__hf.mat; const soil = M('#8b5a2b'), wood = M('#c8915a'); return { soilMap: soil.map?.colorSpace, soilNorm: soil.normalMap?.colorSpace, wood: !!wood.map, rough: soil.roughness }; });
  ok(tex.soilMap === 'srgb' && tex.soilNorm === '', `泥土：顏色貼圖 sRGB、法線貼圖線性（${tex.soilMap} / ${tex.soilNorm || '線性'}）`);
  ok(tex.wood, '木頭有木紋貼圖');
  const noonY = info.sunY, noonExp = info.exp;
  await T.b.close();
  T = await open('&hour=7&wx=sun'); ({ pg } = T); const morn = await pg.evaluate(() => { const W = window.__hf.W; return { y: W.sun.position.y - W.controls.target.y, c: W.sun.color.getHexString() }; }); await T.b.close();
  ok(morn.y < noonY - 8, `早上太陽比較低（影子比較長）：早上 ${morn.y.toFixed(1)}、中午 ${noonY.toFixed(1)}`);
  ok(parseInt(morn.c.slice(4, 6), 16) < parseInt(morn.c.slice(0, 2), 16) - 10, `早上陽光偏暖色（#${morn.c}）`);
  T = await open('&hour=21&wx=sun'); ({ pg } = T); const night = await pg.evaluate(() => { const W = window.__hf.W; return { exp: W.renderer.toneMappingExposure, hemi: W.hemi.intensity, lamp: W.lights.some(l => l.intensity > 0) }; }); await T.b.close();
  ok(night.exp < noonExp && night.hemi < .6, `晚上比較暗（曝光 ${night.exp.toFixed(2)} < 中午 ${noonExp.toFixed(2)}）`);
  ok(night.lamp, '晚上路燈會亮（還看得到人和路）');
  T = await open('&hour=12&wx=rain'); ({ pg } = T); const rain = await pg.evaluate(() => { const W = window.__hf.W, M = window.__hf.mat; return { g: W.ground.material.roughness, s: M('#8b5a2b').roughness, rain: W.rain.visible }; }); await T.b.close();
  ok(rain.rain && rain.g < .9 && rain.s < tex.rough && rain.s > .4, `下雨：地面和泥土變濕（粗糙度 ${rain.s.toFixed(2)}，不是鏡面）`);
  // 省電模式維持輕量材質
  T = await open('&hour=12&wx=sun', 'save'); ({ pg } = T); const save = await pg.evaluate(() => { const W = window.__hf.W, t = new Set(); W.scene.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) t.add(m.type); }); return { std: t.has('MeshStandardMaterial'), tm: W.renderer.toneMapping }; }); await T.b.close();
  ok(!save.std && save.tm === 0, '省電模式不用 PBR、不做色調對應（手機省電）');
  // 作物：發芽、幼苗每種作物都不一樣；人物比例
  T = await open('&hour=12&wx=sun'); ({ pg } = T);
  const g = await pg.evaluate(() => { const A = window.__hf.assets(), T3 = window.__hf.THREE, sig = id => { const a = A.find(x => x.id === id), o = a.gen(); o.updateMatrixWorld(true); let n = 0; o.traverse(x => { if (x.isMesh) n++; }); const s = new T3.Box3().setFromObject(o).getSize(new T3.Vector3()); return n + ':' + s.x.toFixed(2) + ':' + s.y.toFixed(2); };
    const ids = ['TOMATO', 'CORN', 'CABBAGE', 'CARROT', 'WHEAT']; const st1 = ids.map(i => sig(`CRP_${i}_STAGE_01`)), st2 = ids.map(i => sig(`CRP_${i}_STAGE_02`));
    const hgt = id => { const a = A.find(x => x.id === id), o = a.gen(); o.updateMatrixWorld(true); const head = o.userData.head; if (head) head.visible = true; return new T3.Box3().setFromObject(o).getSize(new T3.Vector3()).y; };
    return { st1, st2, boy: hgt('CHR_BOY_DEFAULT'), girl: hgt('CHR_GIRL_DEFAULT'), vil: hgt('NPC_TU') }; });
  ok(new Set(g.st1).size === 5, '發芽階段 5 種作物 5 種樣子：' + g.st1.join(' '));
  ok(new Set(g.st2).size === 5, '幼苗階段 5 種作物 5 種樣子');
  ok(g.girl >= 1.55 && g.girl <= 2.0 && g.vil >= 1.55 && g.vil <= 2.0, `人物身高（含帽子）：女生 ${g.girl.toFixed(2)}、村民 ${g.vil.toFixed(2)} 公尺`);
  const head = await pg.evaluate(() => { window.__hf.s2.skinOff(true); const A = window.__hf.assets(), T3 = window.__hf.THREE, o = A.find(x => x.id === 'CHR_GIRL_DEFAULT').gen(); window.__hf.s2.skinOff(false); /* V3.2 第六階段起人物會烘成蒙皮網格：量頭身比時用烘之前的零件 */ o.updateMatrixWorld(true); const face = o.userData.head.children[0], hb = new T3.Box3().setFromObject(face), all = new T3.Box3().setFromObject(o); return (hb.max.y - all.min.y) / (hb.max.y - hb.min.y); });   // 頭＝臉的球（不含帽子和頭髮）
  ok(head >= 6, `頭身比 ${head.toFixed(1)} 頭身（不含帽子；原本約 2.5）`);
  // 手機太卡的最後一步：拿掉法線貼圖和環境反光（材質、顏色、貼圖保留），之後新建的材質也一樣
  const lite = await pg.evaluate(async () => { const H = window.__hf, W = H.W; H.gfxLite(); await new Promise(r => setTimeout(r, 1200)); let nm = 0, std = 0, map = 0; W.scene.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (m.isMeshStandardMaterial) { std++; if (m.normalMap) nm++; if (m.map) map++; } }); const fresh = H.mat('#123457'); return { nm, std, map, env: !!W.scene.environment, fresh: !!fresh.normalMap, hemi: W.hemi.intensity }; });
  ok(lite.std > 50 && lite.nm === 0 && lite.map > 20 && !lite.env && !lite.fresh, `省效能模式：${lite.std} 個材質都拿掉法線貼圖，顏色貼圖還在（${lite.map}），新材質也沒有法線貼圖`);
  ok(lite.hemi > .9, `省效能模式白天天光補亮（${lite.hemi.toFixed(2)}）`);
  ok(T.errs.length === 0, '沒有錯誤 ' + JSON.stringify(T.errs)); await T.b.close();
  console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
