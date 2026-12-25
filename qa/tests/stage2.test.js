// V3 第二階段：農機、工廠產能、物流中心、農場經營
const H = require('./h.js');
(async () => {
  const T = await H.start('&date=2026-11-10&hour=12&wx=sun'); const { pg, W, A, hide, reg, reload, errs } = T; const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  pg.on('dialog', d => d.accept());
  await reg('二階段'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();
  const set = src => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', 'now', src)(f, Date.now()); localStorage.hf_local_db = JSON.stringify(d); }, src);
  const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  const S2 = (fn, ...a) => pg.evaluate(([fn, a]) => window.__hf.s2[fn](window.__hf.S().my, ...a), [fn, a]);
  const waitRun = async (ms = 40000) => { const t0 = Date.now(); while (Date.now() - t0 < ms && await pg.evaluate(() => !!window.__hf.s2.mcRun)) await W(400); };
  // --- 等級不夠不能買
  await A('mcBuy', { k: 'harvester' }); await W(900); ok(/Lv\.10/.test(await T.toast()), 'Lv.1 不能買收割機');
  // --- 買拖拉機、升級
  await set("f.exp = 600000; f.coins = 200000; f.tut = 'done'; f.plotCount = 21; while (f.plots.length < 21) f.plots.push({s:'empty'});"); await reload(); await W(1500);
  let c0 = (await my()).coins; await A('mcBuy', { k: 'tractor' }); await W(1500); let f = await my();
  const tb = (f.trade || []).filter(t => /買拖拉機/.test(t.m)).reduce((x, t) => x + t.c, 0); ok(f.mc?.own?.tractor === 1 && tb === -3000, `買拖拉機第 1 級 💰3000（交易紀錄 ${tb}）`);
  await A('mcBuy', { k: 'tractor' }); await W(1500); f = await my(); ok(f.mc.own.tractor === 2, '升級拖拉機到第 2 級');
  // --- 拖拉機：5 塊枯地一鍵翻好，燃料費 = 2 × 5，機器真的開過去（動畫跑完才全部換樣子）
  await set("for (let i = 0; i < 5; i++) f.plots[i] = {s:'dead', c:'wheat'}; for (let i = 5; i < 21; i++) f.plots[i] = {s:'grow', c:'wheat', p:now, w:0, b:0, d:false, st:0, th:[], k:0, f:0};"); await reload(); await W(1500);
  c0 = (await my()).coins; const e0 = (await my()).exp; await A('mcTractor'); await W(700);
  f = await my(); const held = await pg.evaluate(() => Object.keys(window.__hf.s2.mcHold || {}).length), running = await pg.evaluate(() => !!window.__hf.s2.mcRun);
  ok(f.plots.slice(0, 5).every(p => p.s === 'empty') && f.coins === c0 - 10 && f.exp === e0 + 5, `一鍵翻地 5 塊：資料立刻存好、燃料 💰10、+5 經驗`);
  ok(running && held === 5, `拖拉機開出去了，5 塊田等機器開到才換樣子（hold ${held}）`);
  await waitRun(); ok(!(await pg.evaluate(() => window.__hf.s2.mcRun)) && !(await pg.evaluate(() => window.__hf.s2.mcHold)), '拖拉機開完回棚子，田全部換成新樣子');
  await A('mcTractor'); await W(600); ok(/沒有要翻的枯地/.test(await T.toast()), '沒有枯地時不會扣燃料費');
  // --- 播種機＋自動施肥：5 塊空地，種子袋 2 包、其他買；化肥 10 包
  await A('mcBuy', { k: 'seeder' }); await W(1200); await A('mcBuy', { k: 'fertilizer' }); await W(1200);
  await set("f.seeds = {wheat:2}; f.fert = 10; f.wh.manure = 0; f.mc.seed = 'wheat';"); await reload(); await W(1500);
  c0 = (await my()).coins; await A('mcSeeder'); await W(1200); f = await my();
  const cost = await pg.evaluate(() => window.__hf.CROPS.wheat.cost);
  // V3.2：沒有玩家同意不能自動買種子 → 直接呼叫播種機（沒有勾選購買）只用種子袋的 2 包
  ok(f.plots.slice(0, 5).filter(p => p.s === 'grow' && p.c === 'wheat').length === 2, '播種機只用種子袋的 2 包種了 2 塊（V3.2：沒同意不買種子）');
  ok(f.seeds.wheat === 0 && f.coins === c0 - 2 * 4, `沒有買種子，只付燃料 💰4×2（${c0} → ${f.coins}）`);
  ok(f.plots.slice(0, 5).filter(p => p.s === 'grow').every(p => p.f > 0) && f.fert === 8, `自動施肥機同時施肥 2 塊、用掉 2 包化肥（剩 ${f.fert}）`);
  await waitRun();
  // --- 收割機第 2 級：每塊多收 1 個，收完順便翻地
  await A('mcBuy', { k: 'harvester' }); await W(1200); await A('mcBuy', { k: 'harvester' }); await W(1200);
  await set("for (let i = 0; i < 21; i++) f.plots[i] = i < 4 ? {s:'grow', c:'wheat', p:now - 9e9, w:0, b:0, d:false, st:0, th:[], k:99, f:0} : {s:'empty'}; f.wh.wheat = 0;"); await reload(); await W(1500);
  const y = await pg.evaluate(() => window.__hf.CROPS.wheat.y); await A('mcHarvest'); await W(1200); f = await my();
  ok(f.wh.wheat >= 4 * (y + 1) && f.plots.slice(0, 4).every(p => p.s === 'empty'), `收割機收 4 塊：每塊 ${y}＋多收 1，共 ${f.wh.wheat}，收完翻好地`);
  await waitRun();
  // --- 灌溉系統：第 1 級裝 7 塊，有灑水器的田不會乾，沒有的照樣會乾
  await A('mcBuy', { k: 'irrigation' }); await W(1200);
  await set("for (let i = 0; i < 21; i++) f.plots[i] = {s:'grow', c:'wheat', p:now, w:0, b:0, d:true, st:0, th:[], k:0, f:0};"); await reload(); await W(2500); f = await my();
  ok(f.plots.slice(0, 7).every(p => !p.d) && f.plots.slice(7).every(p => p.d), '灌溉系統：前 7 塊自動澆水，後面沒灑水器的還是乾的');
  // --- 工廠：升級成中型加工廠 → 排程 5 個、×2 批量、自動排程
  await set("f.fac.own.mill = 1; f.wh.wheat = 200; f.wh.flour = 0; f.fac.q = {};"); await reload(); await W(1200);
  ok(await S2('maxQ') === 3, '小型加工廠排程 3 個');
  await A('facUp'); await W(1300); f = await my(); ok(f.fac.L === 2 && await S2('maxQ') === 5, '升級成中型加工廠：排程 5 個');
  const need = await pg.evaluate(() => Object.entries(window.__hf.PROC).find(([id, P]) => P.m === 'mill')); const [pid, P] = need, [mat0, n0] = Object.entries(P.need)[0];
  await set(`f.wh['${mat0}'] = 200;`); await reload(); await W(1000);
  await A('startProc', { k: 'mill', r: pid, m: 2 }); await W(1300); f = await my();
  ok(f.fac.q.mill.j[0].m === 2 && f.wh[mat0] === 200 - n0 * 2, `一次做 ×2 批：材料扣兩倍（${200 - f.wh[mat0]}）`);
  await set("f.fac.q.mill.s = now - 9e9;"); await reload(); await W(1500); await A('collectMach', { k: 'mill' }); await W(1200); f = await my();
  const PN = await pg.evaluate(() => window.__hf.s2.PROC_N); ok((f.wh[pid] || 0) === PN * 2, `×2 批做好收到 ${f.wh[pid]} 個（${PN}×2）`);
  // 自動排程：庫存目標 30，材料夠 → 自動排滿；做好的自動收
  await A('facAuto', { k: 'mill', r: pid, keep: 30 }); await W(2500); f = await my();
  ok(f.fac.auto?.mill?.keep === 30 && f.fac.q.mill?.j?.length >= 1, `自動排程開了，自己排了 ${f.fac.q.mill?.j?.length} 個工作`);
  await set("f.fac.q.mill.s = now - 9e9;"); await reload(); await W(2500); f = await my();
  ok((f.wh[pid] || 0) > PN * 2, `做好的自動收進倉庫（庫存 ${f.wh[pid]}）`);
  await A('facAuto', { k: 'mill', r: pid, keep: 0 }); await W(1200); f = await my(); ok(!f.fac.auto?.mill, '自動排程可以關掉');
  // --- 物流中心：沒有運輸車／物流站不能出貨；蓋好後出貨 → 路上不算交貨 → 到了才算，交齊發一次獎
  await pg.evaluate(() => window.__hf.act('goLogi')); await W(2500); await hide();
  await A('lgBuild'); await W(1300); f = await my(); ok(f.lg?.lv === 1, '蓋小型物流站');
  let L = await S2('lgList'); ok(L.length === 3 && L.every(o => Object.values(o.need).reduce((a, b) => a + b, 0) >= 30), '3 張配送合約，都是中階以上（≥30 件）');
  await A('lgShip', { i: 0 }); await W(900); ok(/運輸車/.test(await T.toast()), '沒有運輸車不能出貨');
  await A('mcBuy', { k: 'truck' }); await W(1300);
  const o = L[0], fill = Object.fromEntries(Object.entries(o.need).map(([id, n]) => [id, n]));
  await set(`Object.assign(f.wh, ${JSON.stringify(fill)});`); await reload(); await W(1500);
  const cap = (await S2('mcSpec', 'truck')).cap, tot = Object.values(o.need).reduce((a, b) => a + b, 0);
  await A('lgShip', { i: 0 }); await W(1500); f = await my();
  const trip = f.lg.trips[0], loaded = Object.values(trip?.load || {}).reduce((a, b) => a + b, 0);
  ok(trip && loaded === Math.min(cap, tot), `裝車 ${loaded} 件（運輸車一趟 ${cap}、合約 ${tot}）`);
  ok((f.lgc?.list?.[0]?.got && Object.values(f.lgc.list[0].got).reduce((a, b) => a + b, 0)) === 0, '貨車在路上時合約還沒算交貨');
  await A('lgShip', { i: 0 }); await W(900); ok(/都出去送貨|貨車都/.test(await T.toast()), '只有 1 個月台時，第二台不能同時出去');
  const paid0 = (await my()).trade.filter(t => /配送合約/.test(t.m)).length;
  await set("for (const T of f.lg.trips) T.t0 = now - T.dur - 1000;"); await reload(); await W(2500); f = await my();
  const got1 = Object.values(f.lgc.list.find(x => x.id === o.id).got).reduce((a, b) => a + b, 0);
  ok(f.lg.trips.length === 0 && got1 === loaded, `貨車到了才算交貨：合約收到 ${got1} 件`);
  // 沒送完就繼續送，直到交齊；交齊只發一次獎
  for (let k = 0; k < 8 && got1 < tot; k++) { const x = (await S2('lgList')).find(y => y.id === o.id); if (!x || x.done) break; await A('lgShip', { i: 0 }); await W(1200); await set("for (const T of f.lg.trips) T.t0 = now - T.dur - 1000;"); await reload(); await W(2200); }
  f = await my(); const done = f.lgc.list.find(x => x.id === o.id), paid = f.trade.filter(t => /配送合約/.test(t.m)).length - paid0;
  ok(done?.done === 1 && paid === 1, `合約交齊、獎勵只發一次（發了 ${paid} 次）`);
  // --- 經營：市場行情、收支帳、維護費、規模
  const M = await pg.evaluate(() => window.__hf.s2.mktToday('2026-11-10')); ok(Object.values(M).every(v => v >= .85 && v <= 1.15), '市場行情在 85%～115%：' + JSON.stringify(M));
  const base = await pg.evaluate(() => window.__hf.CROPS.wheat.sell), sp = await pg.evaluate(() => window.__hf.s2.sellOf('wheat'));
  ok(sp === Math.max(1, Math.round(base * M.crop)), `倉庫賣價跟著行情（小麥 ${base} × ${M.crop} = ${sp}）`);
  f = await my(); const day = Object.values(f.eco?.d || {})[0]; ok(day && day.o.invest > 0 && day.o.fuel > 0, '收支帳有記到投資、燃料（V3.2 起播種機沒同意不買種子，所以這裡沒有種子支出）');
  // 維護費：每天第一次上線收一次、最多金幣 10%、少於 1000 不收、不會變負數
  const up = await S2('ecoUpkeepTotal'); ok(up > 0, `每天維護費 💰${up}`);
  await set("f.eco.up = '2026-11-09'; f.coins = 500;"); await reload(); await W(2000); f = await my(); ok(f.coins === 500, '金幣少於 1000：今天免收維護費');
  await set("f.eco.up = '2026-11-09'; f.coins = 3000;"); await reload(); await W(2000); f = await my(); ok(f.coins === 3000 - Math.min(up, 300), `金幣 3000：最多收 10%（收了 ${3000 - f.coins}）`);
  await reload(); await W(2000); ok((await my()).coins === f.coins, '同一天重新整理不會再收一次');
  const st = await S2('ecoStage'), av = await S2('ecoAssets'); f = await my(); ok(st >= 2 && f.eco?.stg === st, `農場規模：資產 💰${av} → 第 ${st + 1} 階，升級獎勵有發`);
  ok(errs.length === 0, '沒有錯誤 ' + JSON.stringify(errs));
  console.log('FAILS', fails.length, fails); await T.b.close(); process.exit(fails.length ? 1 : 0);
})();
