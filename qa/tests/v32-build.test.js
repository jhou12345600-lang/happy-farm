// V3.2 第二階段：農業園區、農莊建設中心（放置、旋轉、碰撞、道路、土地）、建築購買升級的交易安全、農場品牌旗艦店營運
const H = require('./h.js');
(async () => {
  const T = await H.start('&date=2026-11-10&hour=10&wx=sun'); const { pg, W, A, hide, reg, reload } = T;
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  pg.on('dialog', d => d.accept());
  await reg('建設平台'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'girl' })).catch(() => {}); await hide();
  const set = src => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', 'now', src)(f, Date.now()); localStorage.hf_local_db = JSON.stringify(d); }, src);
  const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  const s2 = (fn, ...a) => pg.evaluate(([fn, a]) => window.__hf.s2[fn](...a), [fn, a]);
  const bld = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.s2.bld || null)));
  const expL = L => pg.evaluate(L => { let e = 0; while (window.__hf.levelOf(e).L < L) e += 100; return e; }, L);
  const fresh = async src => { await set("f.eco = {up:'2026-11-10'}; f.tut = 'done'; " + src); await reload(); await W(2500); await hide(); await W(400); await hide(); };
  const park = async () => { await A('goAgri'); await W(2500); await hide(); };
  const barTxt = () => pg.evaluate(() => document.getElementById('pkbar')?.textContent || '');
  const confirmDisabled = () => pg.evaluate(() => !!document.querySelector('#pkbar [data-act=pkConfirm]')?.disabled);
  const tr = (f, re) => (f.trade || []).filter(t => re.test(t.m));
  const E20 = await expL(20);

  // ===== 園區、建設中心 =====
  await fresh(`f.exp = ${E20}; f.coins = 300000; delete f.park;`);
  await A('mapOpen').catch(() => {}); await park();
  ok(await pg.evaluate(() => window.__hf.S().scene === 'park'), '從出門地圖可以到農業園區（舊存檔沒有園區資料也能進去）');
  ok(await pg.evaluate(() => [...document.querySelectorAll('[data-act=bldCenter]')].length > 0), '園區工具列有「建設中心」');
  await A('bldCenter'); await W(600);
  const cats = await pg.evaluate(() => document.querySelectorAll('[data-act=bcCat]').length); ok(cats === 8, `建設中心分 8 類（${cats}）`);
  let txt = await pg.evaluate(() => document.getElementById('mb').textContent);
  ok(/農場品牌旗艦店/.test(txt) && /15000/.test(txt) && /40000/.test(txt) && /95000/.test(txt) && /維護費/.test(txt) && /佔地 3×2 格/.test(txt), '旗艦店顯示三級價格、維護費、佔地、升級後的能力');
  ok(await pg.evaluate(() => /<img/.test(document.querySelector('.item .pic').innerHTML)), '建設中心有 3D 預覽圖');
  const allB = await pg.evaluate(() => Object.keys(window.__hf.s2.BLD).length); ok(allB === 12, `12 種建築都列出來了（${allB}）`);
  await pg.evaluate(() => window.__hf.act('bcCat', { c: 'tour' })); await W(400); txt = await pg.evaluate(() => document.getElementById('mb').textContent);
  ok(/農場觀光服務中心/.test(txt) && /休閒農莊民宿/.test(txt) && (await pg.evaluate(() => document.querySelectorAll('[data-act=pkStart]').length)) === 2, '觀光休閒類：觀光服務中心、民宿都可以選位置（第三階段開放）');

  // ===== 放置規則 =====
  await A('pkStart', { k: 'shop' }); await W(1500); let P = await bld();
  ok(P && P.k === 'shop' && (await s2('pkCheck', 'shop', P.c, P.r, P.rot)) === '', `進入放置模式，自動找到一個可以蓋的位置（第 ${P.c + 1} 欄、第 ${P.r + 1} 排）`);
  ok(/可以蓋這裡/.test(await barTxt()) && !(await confirmDisabled()), '底下工具列顯示 ✅ 可以蓋、確認按鈕可以按');
  ok(/不能蓋在道路上/.test(await s2('pkCheck', 'shop', 5, 4, 0)), '壓到園區道路：不能蓋');
  ok(/還沒開發/.test(await s2('pkCheck', 'shop', 0, 1, 0)), '最上面 3 排還沒開發：不能蓋');
  ok(/超出園區範圍/.test(await s2('pkCheck', 'shop', 15, 5, 0)), '超出園區：不能蓋');
  ok(/沒有接到道路/.test(await s2('pkCheck', 'shop', 2, 3, 0)), '沒有接到道路：不能蓋');   // 第 0 欄左邊現在有新道路（第 -1 欄），改用第 2 欄
  ok((await s2('pkCheck', 'shop', 0, 5, 0)) === '' && (await s2('pkCheck', 'shop', 7, 5, 0)) === '', '靠大馬路、靠園區道路的空地都可以蓋');
  const f0 = await s2('pkFoot', 'shop', 0, 0, 0), f1 = await s2('pkFoot', 'shop', 0, 0, 1); ok(f0.w === 3 && f0.d === 2 && f1.w === 2 && f1.d === 3, '旋轉 90°：佔地從 3×2 變成 2×3');
  await A('pkNudge', { dc: 2 - P.c, dr: 3 - P.r }); await W(500); ok(/沒有接到道路/.test(await barTxt()) && await confirmDisabled(), '往上移到沒接道路的地方：紅框、寫出原因、確認按鈕不能按');
  await A('pkRotate'); await W(400); P = await bld(); ok(P.rot === 1, '按旋轉：方向變了');
  await A('pkRotate'); await A('pkRotate'); await A('pkRotate'); await W(400);
  // 點園區地面移動建築
  const tap = await pg.evaluate(() => { const H = window.__hf, W = H.W, [x, z] = H.s2.pkXZ(8, 5); const v = new (H.THREE.Vector3)(x, 0, z).project(W.camera), r = W.renderer.domElement.getBoundingClientRect(); return { x:r.left + (v.x + 1) / 2 * r.width, y:r.top + (1 - v.y) / 2 * r.height }; });
  await pg.evaluate(t => window.__hf.s2.parkTap(t.x, t.y), tap); await W(400); P = await bld(); ok(Math.abs(P.c - 7) <= 1 && P.r >= 4, `點園區地面：建築移到點的地方（第 ${P.c + 1} 欄、第 ${P.r + 1} 排）`);
  // 案例 A：金幣不夠
  await A('pkCancel'); await set('f.coins = 1000;'); await reload(); await W(2500); await hide(); await park();
  await A('pkStart', { k: 'shop' }); await W(1200); ok(/金幣不夠/.test(await barTxt()) && await confirmDisabled(), '案例 A：金幣不夠，確認按鈕不能按');
  let c0 = (await my()).coins; await pg.evaluate(() => window.__hf.act('pkConfirm')); await W(1000); let f = await my();
  ok(f.coins === c0 && !(f.park?.b || []).length, '案例 A：硬按確認也不會扣錢、不會蓋出建築');
  await A('pkCancel');
  // 案例 B：連按兩次確認
  await set('f.coins = 300000;'); await reload(); await W(2500); await hide(); await park();
  await A('pkStart', { k: 'shop' }); await W(1200); c0 = (await my()).coins;
  await pg.evaluate(() => { window.__hf.act('pkConfirm'); window.__hf.act('pkConfirm'); }); await W(2000); f = await my();
  ok(f.park.b.length === 1 && c0 - f.coins === 15000 && tr(f, /蓋農場品牌旗艦店/).length === 1, `案例 B：連按兩次，只蓋 1 棟、只扣 💰15000（-${c0 - f.coins}）`);
  const B1 = f.park.b[0];
  // 斷線重試（同一個操作編號再送一次）
  await pg.evaluate(op => { const S = window.__hf.S(); S.bld = { k:'shop', c:0, r:5, rot:0, move:null, op }; }, f.park.ops[0]);
  c0 = (await my()).coins; await pg.evaluate(() => window.__hf.act('pkConfirm')); await W(1200); f = await my();
  ok(f.park.b.length === 1 && f.coins === c0, '斷線後同一個操作再送一次：不會重複蓋、不會重複扣錢');
  await A('pkStart', { k: 'shop' }); await W(500); ok(/已經有/.test(await T.toast()), '每種建築只能蓋 1 棟');
  ok(/和其他建築重疊/.test(await s2('pkCheck', 'pack', B1.c, B1.r, 0)), '別的建築不能蓋在旗艦店上面（重疊）');
  // 案例 K：重新整理後還在
  await reload(); await W(2500); await hide(); await park(); f = await my();
  const shown = await pg.evaluate(() => window.__hf.W.pkG.children.length); ok(f.park.b[0].c === B1.c && f.park.b[0].r === B1.r && shown >= 1, '案例 K：重新整理、重新進園區，建築位置一樣、3D 模型還在');
  ok(await pg.evaluate(() => /農產品專賣店/.test(document.getElementById('ovl').textContent)), '建築上方有名稱和狀態標籤');
  // 移動已經蓋好的建築（免費）
  await pg.evaluate(id => window.__hf.act('pkMove', { id }), B1.id); await W(800); await A('pkNudge', { dc: 7, dr: 0 }); await W(300);
  P = await bld(); const moveOk = (await s2('pkCheck', 'shop', P.c, P.r, P.rot, B1.id)) === '';
  c0 = (await my()).coins; if (moveOk) { await A('pkConfirm'); await W(1200); } f = await my();
  ok(moveOk && f.park.b[0].c === P.c && f.coins === c0, `移動旗艦店：免費、位置更新（第 ${f.park.b[0].c + 1} 欄）`);

  // ===== 升級 =====
  await set(`f.exp = ${await expL(13)};`); await reload(); await W(2500); await hide();
  c0 = (await my()).coins; await pg.evaluate(id => window.__hf.act('pkUpgrade', { id }), B1.id); await W(900); f = await my();
  ok(f.park.b[0].lv === 1 && f.coins === c0 && /Lv\.14/.test(await T.toast()), 'Lv.13 不能升到第 2 級（要 Lv.14），不扣錢');
  await set(`f.exp = ${E20};`); await reload(); await W(2500); await hide();
  const sz = await pg.evaluate(() => [1, 2, 3].map(l => { const H = window.__hf, m = H.s2.bldModel ? null : null; return l; }));
  c0 = (await my()).coins; await pg.evaluate(id => { window.__hf.act('pkUpgrade', { id }); window.__hf.act('pkUpgrade', { id }); }, B1.id); await W(1800); f = await my();
  ok(f.park.b[0].lv === 2 && c0 - f.coins === 40000, `連按兩次升級：只升 1 級、只扣 💰40000（-${c0 - f.coins}）`);
  c0 = (await my()).coins; await pg.evaluate(id => window.__hf.act('pkUpgrade', { id }), B1.id); await W(1200); f = await my();
  ok(f.park.b[0].lv === 3 && c0 - f.coins === 95000 && tr(f, /升級農場品牌旗艦店/).length === 2, '升到第 3 級：扣 💰95000，交易紀錄有兩筆升級');
  const dims = await pg.evaluate(() => { const H = window.__hf, T3 = H.THREE, A = H.assets(); return [1, 2, 3].map(l => { const a = A.find(x => x.id === 'BLD_FLAG_LV' + l); if (!a) return null; const o = a.gen(); o.updateMatrixWorld(true); let n = 0; o.traverse(x => { if (x.isMesh) n++; }); const s = new T3.Box3().setFromObject(o).getSize(new T3.Vector3()); return { n, h: +s.y.toFixed(2), w: +s.x.toFixed(2) }; }); });
  ok(dims.every(Boolean) && dims[2].h > dims[1].h && dims[1].h > dims[0].h - .01 && dims[1].n > dims[0].n && dims[2].n > dims[0].n, `三個等級的 3D 外觀不一樣（高度 ${dims.map(d => d && d.h).join(' → ')}、零件 ${dims.map(d => d && d.n).join(' → ')}）`);

  // ===== 旗艦店營運 =====
  const baseW = await pg.evaluate(() => window.__hf.CROPS.wheat.sell);
  await fresh(`f.exp = ${E20}; f.coins = 100000; f.wh = {wheat:300, corn:200, egg:50}; f.park = {v:1, ops:[], b:[{id:'s1', k:'shop', lv:1, c:0, r:5, rot:0, t:now, sl:[], cash:0, sold:0, pop:0, open:true, last:now, cf:0, d:{}}]};`);
  await park(); await A('pkShop'); await W(700);
  await pg.selectOption('#shopItem', 'wheat'); await W(500); await pg.fill('#shopN', '40'); await pg.fill('#shopP', String(Math.round(baseW * 1.2))); await pg.click('[data-act=flagList]'); await W(900); f = await my();
  ok(f.wh.wheat === 260 && f.park.b[0].sl[0].n === 40 && f.park.b[0].sl[0].p === Math.round(baseW * 1.2), '上架小麥 40 件：倉庫 -40、貨架 40 件、價格照設定');
  await pg.selectOption('#shopItem', 'corn'); await W(500); await pg.fill('#shopN', '10'); await pg.fill('#shopP', String(Math.floor(baseW * 0.1))); await pg.click('[data-act=flagList]'); await W(800); f = await my();
  ok(f.wh.corn === 200 && f.park.b[0].sl.length === 1 && /價格要在/.test(await T.toast()), '價格太低（低於原價 80%）：不能上架、倉庫不會少');
  await pg.fill('#shopN', '60'); const cornBase = await pg.evaluate(() => window.__hf.CROPS.corn.sell); await pg.fill('#shopP', String(cornBase)); await pg.click('[data-act=flagList]'); await W(800); f = await my();
  ok(f.wh.corn === 200 && /最多放 50/.test(await T.toast()), '第 1 級一格最多 50 件');
  for (const [it, n] of [['corn', 10], ['egg', 5], ['corn', 5]]) { await pg.selectOption('#shopItem', it); await W(400); await pg.fill('#shopN', String(n)); await pg.click('[data-act=flagList]'); await W(700); }
  f = await my(); ok(f.park.b[0].sl.length === 4 && !(await pg.evaluate(() => document.querySelector('[data-act=flagList]'))), '第 1 級最多 4 格貨架，滿了就不能再上架');
  // 案例 G：顧客買走真的庫存，售出、庫存、營收一致
  const sl0 = f.park.b[0].sl.map(s => ({ ...s })), wh0 = { ...f.wh };
  await set("f.park.b[0].last = now - 3 * 3600e3; f.park.b[0].cf = 0;"); await reload(); await W(3500); await hide(); f = await my();
  const b = f.park.b[0], sold = b.sl.reduce((a, s, i) => a + (sl0[i].n - s.n), 0), cash = b.sl.reduce((a, s, i) => a + (sl0[i].n - s.n) * s.p, 0);
  ok(sold > 0 && b.cash === cash && b.sold === sold && b.sl.every((s, i) => s.s - (sl0[i].s || 0) === sl0[i].n - s.n), `案例 G：3 小時賣出 ${sold} 件，貨架減少＝賣出數量，收銀台 💰${b.cash}＝每件售價加總`);
  ok(f.wh.wheat === wh0.wheat && f.wh.corn === wh0.corn, '顧客買的是貨架上的庫存，倉庫不會再被扣');
  ok(b.d['2026-11-10'] && b.d['2026-11-10'].n === sold && b.d['2026-11-10'].c === cash, '今天的營收統計正確');
  // 收錢
  c0 = f.coins; await A('pkShop'); await W(500); await pg.evaluate(() => { window.__hf.act('flagCollect'); window.__hf.act('flagCollect'); }); await W(1500); f = await my();
  ok(f.coins - c0 === cash && f.park.b[0].cash === 0 && tr(f, /旗艦店賣東西的營收/).filter(t => t.c === cash).length === 1, `收銀台收錢：金幣 +${cash}、收銀台歸零；連按兩次只收一次`);
  ok((Object.values(f.eco.d)[0]?.i?.sell || 0) >= cash, '收支帳把營收記在「賣東西」');
  // 下架
  const left0 = f.park.b[0].sl[0].n, whW = f.wh.wheat; await A('pkShop'); await W(400); await pg.click('[data-act=flagOff][data-i="0"]'); await W(800); f = await my();
  ok(f.wh.wheat === whW + left0 && f.park.b[0].sl.length === 3, `下架：剩下的 ${left0} 件放回倉庫`);
  // 沒有貨就沒有收入
  await set("f.park.b[0].sl = []; f.park.b[0].cash = 0; f.park.b[0].last = now - 10 * 3600e3;"); await reload(); await W(3500); await hide(); f = await my();
  ok(f.park.b[0].cash === 0 && (f.park.b[0].sold || 0) === b.sold, '貨架空的：放 10 小時也不會憑空產生收入');
  // 暫停營業
  await set("f.park.b[0].sl = [{id:'wheat', n:50, p:" + Math.round(baseW * 1.1) + ", s:0, keep:0}]; f.park.b[0].open = false; f.park.b[0].last = now - 5 * 3600e3;"); await reload(); await W(3500); await hide(); f = await my();
  ok(f.park.b[0].cash === 0 && f.park.b[0].sl[0].n === 50, '暫停營業：有貨也不會有顧客');
  // 離線最多算 12 小時
  await set("f.park.b[0].open = true; f.park.b[0].sl = [{id:'wheat', n:50, p:" + Math.round(baseW * .9) + ", s:0, keep:0}]; f.park.b[0].last = now - 100 * 3600e3; f.park.b[0].cf = 0; f.park.b[0].pop = 0;"); await reload(); await W(3500); await hide(); f = await my();
  const came = f.park.b[0].d['2026-11-10'].v - b.d['2026-11-10'].v; ok(came <= 6 * 12 + 1 && came > 0, `離線 100 小時：顧客最多照 12 小時算（來了 ${came} 位，上限 ${6 * 12}）`);
  // 價格越貴賣越少
  const sim = await pg.evaluate(base => { const H = window.__hf, f = H.S().my, b = f.park.b[0], R0 = Math.random; let seed = 7; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const run = p => { b.sl = [{id:'wheat', n:999, p, s:0, keep:0}]; b.last = Date.now() - 12 * 3600e3; b.cf = 0; b.open = true; b.lv = 3; H.s2.flagSettle(b.id); return 999 - b.sl[0].n; }; const cheap = run(Math.round(base * .9)), dear = run(Math.round(base * 1.55)); Math.random = R0; return { cheap, dear }; }, baseW);
  ok(sim.cheap > sim.dear * 2, `價格便宜賣得多、太貴很多人不買（9 折賣 ${sim.cheap} 件、1.55 倍賣 ${sim.dear} 件）`);
  await reload(); await W(2500); await hide();
  // 第 2 級：店員自動補貨、店員費、暫停不收
  await fresh(`f.exp = ${E20}; f.coins = 100000; f.wh = {wheat:100}; f.park = {v:1, ops:[], b:[{id:'s1', k:'shop', lv:2, c:0, r:5, rot:0, t:now, sl:[{id:'wheat', n:0, p:${baseW}, s:0, keep:30}], cash:0, sold:0, pop:0, open:true, last:now - 2 * 3600e3, cf:0, d:{}}]};`);
  f = await my(); ok(f.wh.wheat <= 70 && f.park.b[0].sl[0].s + f.park.b[0].sl[0].n === 100 - f.wh.wheat, `第 2 級店員自動補貨：從倉庫補 30 件（倉庫剩 ${f.wh.wheat}）`);
  const up1 = await pg.evaluate(() => window.__hf.s2.ecoUpkeepTotal(window.__hf.S().my)); ok(up1 === Math.round(55000 * .005) + 250, `維護費明細：旗艦店（價值 55000 × 0.5%）＋店員 💰250 = 💰${up1}`);
  await A('goAgri'); await W(1500); await hide(); await A('pkShop'); await W(500); await pg.click('[data-act=flagOpenT]'); await W(900);
  const up2 = await pg.evaluate(() => window.__hf.s2.ecoUpkeepTotal(window.__hf.S().my)); ok(up2 === Math.round(55000 * .005), `暫停營業不收店員費（💰${up2}）`);
  ok(await pg.evaluate(() => window.__hf.s2.ecoAssets(window.__hf.S().my)) >= 55000, '農場規模（資產）有算進旗艦店的投資');
  // 3D 顧客
  await pg.click('[data-act=flagOpenT]'); await W(600); await pg.evaluate(() => window.__hf.closeModal()); await set("f.park.b[0].sl[0].n = 30;"); await reload(); await W(2500); await hide(); await park(); await W(12000);
  const walkers = await pg.evaluate(() => (window.__hf.W.pkWalk || []).length); ok(walkers > 0, `營業中有貨：3D 場景裡有顧客走進店裡（${walkers} 位）`);
  // 手機版面、錯誤
  await pg.setViewportSize({ width: 390, height: 760 }); await W(800); await A('pkShop'); await W(600);
  const ov = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })); ok(ov.sw <= ov.cw, `手機寬度：旗艦店面板沒有左右超出（${ov.sw}/${ov.cw}）`);
  await pg.evaluate(() => window.__hf.closeModal()); await A('pkMove', { id: 's1' }); await W(800);
  const bw = await pg.evaluate(() => { const r = document.getElementById('pkbar').getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth }; }); ok(bw.l >= 0 && bw.r <= bw.w, '手機寬度：放置工具列沒有超出畫面');
  await A('pkCancel');
  ok(T.errs.length === 0, '整個測試沒有任何錯誤 ' + JSON.stringify(T.errs));
  await T.b.close(); console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
