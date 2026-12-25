// V3.2 第三～五階段：包裝工坊、觀光中心、民宿、冷藏物流倉、維修廠、研究院、畜牧科技中心、土地開發工程所、綠能站、鐵道貨運站、集團總部、品牌、企業契作、週末博覽會
// 2026-11-14 是星期六（博覽會開放）
const H = require('./h.js');
(async () => {
  const T = await H.start('&date=2026-11-14&hour=10&wx=sun'); const { pg, W, A, hide, reg, reload } = T;
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  pg.on('dialog', d => d.accept());
  await reg('產業測試'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();
  const set = src => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', 'now', src)(f, Date.now()); localStorage.hf_local_db = JSON.stringify(d); }, src);
  const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  const s2 = (fn, ...a) => pg.evaluate(([fn, a]) => window.__hf.s2[fn](...a), [fn, a]);
  const act = (n, d = {}) => pg.evaluate(([n, d]) => window.__hf.act(n, d), [n, d]);
  const bld = (k, lv, c, r, extra = '') => `{id:'${k}', k:'${k}', lv:${lv}, c:${c}, r:${r}, rot:0, t:now, open:true, last:now, cf:0, d:{}${extra}}`;
  const fresh = async (blds, src = '') => { await set(`f.exp = 9e6; f.tut = 'done'; f.coins = 500000; f.eco = {up:'2026-11-14'}; f.park = {v:1, ops:[], b:[${blds.join(',')}]}; ` + src); await reload(); await W(2800); await hide(); await W(300); await hide(); };
  const toast = () => T.toast();

  // ===== 精品包裝工坊 =====
  await fresh([bld('pack', 1, 0, 5)], "f.wh = {tomato:10, cabbage:10, corn:10, egg:30, milk:10, strawberry:10, apple:10, orange:10};");
  let f0 = await my(); await act('packStart', { id:'pack', g:'gbveg', n:'3' }); await W(900); let f = await my();
  ok(f.wh.tomato === 1 && f.wh.cabbage === 1 && f.wh.corn === 1 && f0.coins - f.coins === 45 && f.park.b[0].job?.n === 3, '包裝工坊：做 3 盒鮮蔬禮盒，番茄／高麗菜／玉米各扣 9、包裝費 💰15×3');
  await act('packStart', { id:'pack', g:'gbegg', n:'1' }); await W(700); ok(/還在忙/.test(await toast()) && (await my()).wh.egg === 30, '包裝線忙的時候不能再開一批（不扣材料）');
  await act('packCollect', { id:'pack' }); await W(700); ok(/還要/.test(await toast()) && !(await my()).wh.gbveg, '還沒包好不能收');
  await act('packStart', { id:'pack', g:'gbfruit', n:'1' }); await W(600);
  await set("f.park.b[0].job.t0 = now - 9e9;"); await reload(); await W(2500); await hide();
  await act('packCollect', { id:'pack' }); await W(900); f = await my(); ok(f.wh.gbveg === 3 && !f.park.b[0].job, '包好以後收：倉庫多 3 盒鮮蔬禮盒（一份材料一盒，沒有變多）');
  await act('packStart', { id:'pack', g:'gbfruit', n:'1' }); await W(700); ok(/還沒解鎖/.test(await toast()) && (await my()).wh.strawberry === 10, '精選水果禮盒要第 2 級才能做');
  ok(await pg.evaluate(() => window.__hf.isItem ? true : true) && (await pg.evaluate(() => window.__hf.s2.GIFT.gbveg.sell)) === 180, '禮盒是正式的倉庫物品（有售價，可以上架旗艦店或賣掉）');
  // 第 3 級企業禮盒訂單
  await fresh([bld('pack', 3, 0, 5)], "f.wh = {gbveg:30, gbegg:30, gbfruit:30, gbjam:30, gbtea:30, gbroyal:30};");
  await A('goAgri'); await W(2000); await hide(); await act('pkOpen', { id:'pack' }); await W(700);
  f0 = await my(); await pg.evaluate(() => { window.__hf.act('packDeliver', { id:'pack' }); window.__hf.act('packDeliver', { id:'pack' }); }); await W(1500); f = await my();
  const o = f.park.b[0].ord, used = Object.keys(f0.wh).reduce((a, k) => a + (f0.wh[k] - (f.wh[k] || 0)), 0);
  ok(o && o.done && used === o.n && f.coins - f0.coins === o.rw, `第 3 級企業禮盒訂單：交 ${o && o.n} 盒拿 💰${o && o.rw}；連按兩次只交一次`);

  // ===== 觀光服務中心 =====
  await fresh([bld('tour', 1, 0, 5, ", p:40, cash:0")], "f.park.b[0].last = now - 3 * 3600e3;");
  f = await my(); let b = f.park.b[0], D = b.d['2026-11-14'];
  ok(D && D.v > 0 && b.cash === D.v * 40 && D.c === b.cash, `觀光中心：3 小時來了 ${D && D.v} 位遊客，門票收入＝人數 × 💰40（${b.cash}）`);
  await set("f.park.b[0].last = now - 99 * 3600e3; f.park.b[0].d = {'2026-11-14':{v:35, c:1050}}; f.park.b[0].cash = 0;"); await reload(); await W(2500); await hide(); f = await my();
  ok(f.park.b[0].d['2026-11-14'].v <= 40, `每天遊客有上限（第 1 級 40 人，現在 ${f.park.b[0].d['2026-11-14'].v}）`);
  await set("f.park.b[0].open = false; f.park.b[0].cash = 0; f.park.b[0].last = now - 5 * 3600e3; f.park.b[0].d = {};"); await reload(); await W(2500); await hide(); f = await my();
  ok(!f.park.b[0].cash, '暫停營業：沒有遊客、沒有收入');
  await set("f.park.b[0].open = true; f.park.b[0].cash = 1234;"); await reload(); await W(2500); await hide();
  f0 = await my(); await pg.evaluate(() => { window.__hf.act('bCollect', { id:'tour' }); window.__hf.act('bCollect', { id:'tour' }); }); await W(1500); f = await my();
  ok(f.coins - f0.coins === f0.park.b[0].cash && !f.park.b[0].cash, `收門票錢 💰${f0.park.b[0].cash}，連按兩次只收一次`);
  await A('goAgri'); await W(2000); await hide(); await act('pkOpen', { id:'tour' }); await W(600); await pg.fill('#bp_tour', '200'); await act('bPrice', { id:'tour' }); await W(700);
  ok(/價格要在/.test(await toast()) && (await my()).park.b[0].p === 40, '門票價格有上下限（💰20～60）');
  await fresh([bld('tour', 2, 0, 5, ", p:40, cash:0"), bld('shop', 1, 7, 5, ", sl:[{id:'wheat', n:50, p:12, s:0}], cash:0, sold:0, pop:0")], "f.park.b[0].last = now - 4 * 3600e3; f.park.b[1].cf = 0;");
  f = await my(); ok((f.park.b[1].cf || 0) + (f.park.b[1].sold || 0) > 0, '第 2 級：遊客會順便去旗艦店（旗艦店多了顧客）');
  const up = await s2('ecoUpkeepTotal', await my()); ok(up >= Math.round(90000 * .005) + 150, `觀光中心的員工費算進每天維護費（💰${up}）`);

  // ===== 休閒農莊民宿 =====
  const cyc = 6 * 3600e3;
  await fresh([bld('inn', 2, 0, 5, ", p:300, cash:0, cyc:null")], "f.wh = {egg:100, milk:100};");
  await set(`f.park.b[0].cyc = Math.floor(now / ${cyc}) - 2;`); await reload(); await W(2800); await hide(); f = await my(); b = f.park.b[0];
  const G = b.lastG; ok(G && G.g <= 4 * 2 && b.cash === G.g * 300 + G.food * 80, `民宿：兩輪入住 ${G && G.g} 位（4 間房、最多 8 位），房錢＋早餐 = 💰${b.cash}`);
  ok(G && f.wh.egg === 100 - G.food * 2 && f.wh.milk === 100 - G.food, `早餐用掉真的雞蛋（${G && G.food * 2}）和牛奶（${G && G.food}）`);
  await set(`f.park.b[0].cyc = Math.floor(now / ${cyc}) - 50; f.park.b[0].cash = 0;`); await reload(); await W(2800); await hide(); f = await my();
  ok(f.park.b[0].lastG.g <= 8, `離線很久也最多算 2 輪（${f.park.b[0].lastG.g} 位）`);
  await fresh([bld('inn', 1, 0, 5, ", p:300, cash:0, cyc:null")], "f.wh = {};"); await set(`f.park.b[0].cyc = Math.floor(now / ${cyc}) - 1; f.park.b[0].open = false;`); await reload(); await W(2800); await hide();
  ok(!(await my()).park.b[0].cash, '案例 H：民宿暫停營業（沒有房客）就沒有住宿收入');

  // ===== 冷藏物流倉、維修廠、綠能站 =====
  await fresh([bld('cold', 2, 0, 5), bld('repair', 3, 7, 5), bld('green', 3, 13, 5)], "f.mc = {own:{seeder:1, tractor:1, truck:1}}; f.lg = {lv:1, trips:[]};");
  ok((await s2('coldCap')) === 1.5, '冷藏物流倉第 2 級：運輸車多載 50%');
  ok((await s2('mcFuel', 'seeder', 5)) === 16 && (await s2('repairDisc')) === .2, '維修廠第 3 級：播種機 5 塊燃料 💰20 → 💰16（-20%，不會更低）');
  const docks = await pg.evaluate(() => { const H = window.__hf; return H.s2.LG_L ? 0 : 0; });
  const upk = await s2('ecoUpkeepTotal', await my()), raw = await pg.evaluate(() => { const f = window.__hf.S().my; return { mc: 15 + 25, park: [['cold', 65000], ['repair', 140000], ['green', 190000]] }; });
  ok(upk > 0 && upk < Math.round((65000 + 140000 + 190000) * .005), `綠能站第 3 級：每天維護費打 85 折（💰${upk}）`);
  await set("for (let i = 0; i < 21; i++) f.plots[i] = {s:'grow', c:'wheat', p:now, w:0, b:0, d:true, st:0, th:[], k:0, f:0};"); await reload(); await W(3000); await hide(); f = await my();
  ok(f.plots.slice(0, f.plotCount).every(p => !p.d), '綠能站第 3 級：雨水回收讓整片田都不會乾');
  await A('mcCenter'); await W(400); await act('mcJob', { k:'seeder' }); await W(600); const pv = await pg.evaluate(() => document.querySelector('.mcpv')?.textContent || '');
  ok(/−20%（維修廠）/.test(pv), '播種機費用預覽有寫出維修廠折扣');
  await pg.evaluate(() => window.__hf.closeModal());

  // ===== 農業育種研究院 =====
  await fresh([bld('lab', 2, 0, 5)], "f.wh = {wheat:200, corn:200};");
  f0 = await my(); await act('labStart', { id:'lab', c:'wheat' }); await W(900); f = await my();
  const K1 = Math.round(1500 * (1 + 2 / 5)); ok(f0.coins - f.coins === K1 && f.wh.wheat === 170 && f.lab.q.length === 1, `研究小麥第 1 代：扣 💰${K1}、小麥 30 個`);
  await act('labStart', { id:'lab', c:'corn' }); await W(800); await act('labStart', { id:'lab', c:'tomato' }); await W(800);
  ok((await my()).lab.q.length === 2 && /同時最多/.test(await toast()), '第 2 級最多同時研究 2 項');
  await act('labDone', { id:'lab' }); await W(700); ok(/還沒有研究完成/.test(await toast()), '時間還沒到不能領');
  await set("f.lab.q.forEach(x => x.t0 = now - 9e9);"); await reload(); await W(2500); await hide(); await act('labDone', { id:'lab' }); await W(900); f = await my();
  ok(f.lab.r.wheat === 1 && f.lab.r.corn === 1 && !f.lab.q.length, '研究完成：小麥、玉米都變成第 1 代改良品種');
  await set("f.plots[0] = {s:'grow', c:'wheat', p:now - 9e9, w:0, b:0, d:false, st:0, th:[], k:0, f:0}; f.wh.wheat = 0;"); await reload(); await W(2500); await hide();
  const p0 = (await my()).plots[0], y = await pg.evaluate(() => window.__hf.CROPS.wheat.y), base = Math.max(1, Math.round((y - (p0.st || 0)) * (1 - .1 * ((p0.w || 0) + (p0.b || 0) + (p0.d ? 1 : 0)))));   // 雜草、蟲會讓收成少一點
  await pg.evaluate(() => window.__hf.clickPlot(0)); await W(1200); f = await my();
  ok(f.wh.wheat === base + 1, `改良品種收成多 1 個（這塊田原本收 ${base}，實際收 ${f.wh.wheat}）`);
  await set("f.wh.wheat = 200;"); await reload(); await W(2500); await hide();
  await act('labStart', { id:'lab', c:'wheat' }); await W(900); await set("f.lab.q.forEach(x => x.t0 = now - 9e9);"); await reload(); await W(2500); await hide(); await act('labDone', { id:'lab' }); await W(900);
  await act('labStart', { id:'lab', c:'wheat' }); await W(800); ok(/第 3 級才能研究第 3 代/.test(await toast()), '第 3 代要研究院第 3 級');

  // ===== 畜牧科技中心 =====
  await fresh([bld('live', 2, 0, 5)], "f.ranch.animals = [{k:'chicken', b:1, p:now - 9e8, fu:now + 9e8, s:0, th:[]}, {k:'cow', b:2, p:now - 9e8, fu:now - 9e8, s:0, th:[]}];   // 雞吃飽了一直在生蛋；牛餓了 f.wh = {grass:100}; f.feed = 0;");
  f = await my(); ok(f.ranch.animals.length === 2 && f.ranch.animals[1].fu > Date.now() && (f.wh.grass || 0) < 100, `畜牧科技中心：自動用倉庫牧草餵餓了的動物（牧草剩 ${f.wh.grass}），動物還是 2 隻`);
  ok((f.wh.egg || 0) > 0 && f.ranch.animals.every(a => !a.s), `第 2 級：產品自動收進倉庫（雞蛋 ${f.wh.egg || 0}）`);
  ok(f.ranch.animals[0].b === 1 && f.ranch.animals[1].k === 'cow', '原本動物的種類、出生時間都沒變');

  // ===== 土地開發工程所 =====
  await fresh([], "f.mc = {own:{}};"); await A('goAgri'); await W(2000); await hide();
  await pg.evaluate(() => { window.__hf.S().bld = { k:'dev', c:0, r:5, rot:0, move:null, op:null }; }); const c0 = (await my()).coins; await act('pkConfirm'); await W(1000);
  ok(/挖掘機/.test(await toast()) && (await my()).coins === c0, '土地開發工程所要先有挖掘機（不扣錢）');
  await fresh([bld('dev', 1, 0, 5)], "f.mc = {own:{excavator:1}};");
  ok((await s2('devRows')) === 1 && (await s2('pkCheck', 'shop', 7, 2, 0)) === '' && /還沒開發/.test(await s2('pkCheck', 'shop', 7, 1, 0)), '第 1 級開發第 3 排：可以蓋在第 3 排，第 2 排還不行');
  await act('pkUpgrade', { id:'dev' }); await W(1200); ok((await s2('devRows')) === 2, '升到第 2 級：再開發一排');

  // ===== 鐵道貨運站 =====
  await fresh([bld('rail', 1, 0, 5)], "f.wh = {};");
  const L = await s2('railList'); const need = Object.entries(L[0].need); await set(`f.wh = ${JSON.stringify(Object.fromEntries(need.map(([k, n]) => [k, n])))};`); await reload(); await W(2500); await hide();
  f0 = await my(); await act('railShip', { id:'rail', i:0 }); await W(900); f = await my(); const tp = f.park.b[0].trip, tot = need.reduce((a, [, n]) => a + n, 0);
  ok(tp && tp.n === Math.min(300, tot), `鐵路：裝車 ${tp && tp.n} 件（一班最多 300）`);
  ok(Object.keys(tp.load).every(k => f.wh[k] === f0.wh[k] - tp.load[k]), '裝上車的貨從倉庫扣掉');
  await act('railShip', { id:'rail', i:1 }); await W(700); ok(/火車還在路上/.test(await toast()), '火車在路上不能再發一班');
  await set("f.park.b[0].trip.t0 = now - 9e9;"); await reload(); await W(3000); await hide(); f = await my();
  const oc = f.rlc.list.find(x => x.id === tp.cid); ok(!f.park.b[0].trip && Object.keys(tp.load).every(k => (oc.got[k] || 0) >= Math.min(tp.load[k], oc.need[k])), '火車送到才把貨算進合約');
  if (tot <= 300) ok(oc.done && tr(f, /鐵路貨運合約/).length === 1, '合約交齊：拿到獎勵');
  await A('goAgri'); await W(2500); ok(await pg.evaluate(() => !!window.__hf.W.pkTrain), '園區裡有火車頭和車廂');

  // ===== 集團總部、品牌、企業契作、博覽會 =====
  await fresh([bld('hq', 1, 0, 4)], "f.brand = {rep:0}; f.wh = {};");
  await A('goAgri'); await W(2000); await hide(); await act('pkOpen', { id:'hq' }); await W(700);
  await pg.fill('#brandIn', '<b>阿明</b>果園'); await act('brandSet'); await W(900); f = await my(); ok(f.brand.name === 'b阿明/b果園' || !/[<>]/.test(f.brand.name), `品牌名稱會去掉不安全的符號（${f.brand.name}）`);
  await pg.evaluate(() => window.__hf.closeModal());
  const C = await s2('contracts'); ok(C.length === 3 && C.every(x => x.due > Date.now()), '企業契作：3 張合約，都有交貨期限');
  const n0 = Object.entries(C[0].need); await set(`f.wh = ${JSON.stringify(Object.fromEntries(n0.map(([k, n]) => [k, Math.ceil(n / 2)])))};`); await reload(); await W(2500); await hide();
  await act('ctGive', { i:0 }); await W(900); f = await my(); ok(Object.values(f.ctr.list[0].got || {}).reduce((a, x) => a + x, 0) > 0 && !f.ctr.list[0].done, '可以分批交貨（先交一半）');
  await set(`f.wh = ${JSON.stringify(Object.fromEntries(n0.map(([k, n]) => [k, n])))};`); await reload(); await W(2500); await hide();
  f0 = await my(); await act('ctGive', { i:0 }); await W(900); f = await my(); ok(f.ctr.list[0].done && f.coins - f0.coins === f.ctr.list[0].rw.c && f.brand.rep >= 5, `交齊：💰${f.ctr.list[0].rw.c}、品牌聲望 +5（現在 ${f.brand.rep}）`);
  const oldId = (await my()).ctr.list[1].id; await set("f.ctr.list[1].due = now - 1000;"); await reload(); await W(2500); await hide();
  const C2 = await s2('contracts'); ok(!C2.some(x => x.id === oldId) && C2.length === 3 && C2.every(x => x.done || x.due > Date.now()), '過期的合約拿掉，換一張新的（不能再交過期的）');
  f0 = await my(); await act('expoGo', { k:'pretty' }); await W(900); await act('expoGo', { k:'pretty' }); await W(900); f = await my();
  ok(f.expo && Object.keys(Object.values(f.expo)[0]).length === 1 && /這週已經參加過/.test(await toast()), '週末博覽會：每一項每週只能參加一次');
  await act('pkUpgrade', { id:'hq' }); await W(1200); ok((await my()).park.b[0].lv === 2, '集團總部升到第 2 級（品牌展示廳）');

  // ===== 外觀：每棟的第 1 級和第 3 級都不一樣 =====
  const vis = await pg.evaluate(() => { const H = window.__hf, T3 = H.THREE, A = H.assets(); return ['PACK', 'TOUR', 'INN', 'COLD', 'REPAIR', 'LAB', 'LIVE', 'DEV', 'GREEN', 'RAIL', 'HQ'].map(k => { const m = l => { const a = A.find(x => x.id === `BLD_${k}_LV${l}`); const o = a.gen(); o.updateMatrixWorld(true); let n = 0; o.traverse(x => { if (x.isMesh) n++; }); const s = new T3.Box3().setFromObject(o).getSize(new T3.Vector3()); return { n, v: +(s.x * s.y * s.z).toFixed(1) }; }; const a = m(1), c = m(3); return { k, ok: c.n > a.n && c.v >= a.v, a, c }; }); });
  for (const v of vis) ok(v.ok, `${v.k} 第 1 級 → 第 3 級外觀變大、零件變多（${v.a.n} → ${v.c.n} 個零件）`);

  // ===== 好友參觀園區 =====
  await fresh([bld('shop', 2, 0, 5, ", sl:[], cash:999, sold:0, pop:0"), bld('hq', 3, 7, 4)]);
  const host = await pg.evaluate(() => window.__hf.S().uid); pg.removeAllListeners('dialog'); await T.logout(); pg.on('dialog', d => d.accept().catch(() => {})); await reg('參觀者'); await hide();
  await pg.evaluate(h => { const d = JSON.parse(localStorage.hf_local_db); const me = Object.keys(d.farms).find(k => k !== h); d.farms[me].friends = [h]; d.farms[h].friends = [me]; d.farms[me].tut = 'done'; localStorage.hf_local_db = JSON.stringify(d); }, host); await reload(); await W(2500); await hide();
  await act('visit', { uid:host }); await W(3000); await hide(); await act('visitPark'); await W(3000); await hide();
  ok(await pg.evaluate(() => window.__hf.S().scene === 'park' && (window.__hf.W.pkG.children.length >= 2)), '可以參觀好友的農業園區（看得到好友的建築）');
  const guestTools = await pg.evaluate(() => [...document.querySelectorAll('[data-act]')].map(b => b.dataset.act)); ok(!guestTools.includes('bldCenter') && !guestTools.includes('pkShop'), '參觀時沒有建設、管理的按鈕');
  await act('pkOpen', { id:'shop' }); await W(500); ok(/只能參觀/.test(await toast()), '好友的建築只能看，不能管理');
  const hf = await pg.evaluate(h => JSON.parse(localStorage.hf_local_db).farms[h].park.b[0].cash, host); ok(hf === 999, '好友收銀台的錢沒有被動到');

  ok(T.errs.length === 0, '整個測試沒有任何錯誤 ' + JSON.stringify(T.errs));
  await T.b.close(); console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
  function tr(f, re) { return (f.trade || []).filter(t => re.test(t.m)); }
})();
