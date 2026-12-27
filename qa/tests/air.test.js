// V3.3 好友共用國際機場：5 個獨立帳號（同一個瀏覽器的 5 個分頁，本機測試資料庫）一起測
// 飛機購買／停機位、航班狀態（裝貨→滑行→起飛→去程→送達結算→返航→降落→滑回停機位→待命）、好友同步、防重複交易、舊存檔與網路異常
const H = require('./h.js');
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  const SHOT = process.env.SHOT_DIR || '/tmp';
  const T = await H.start('&date=2026-11-10&hour=10&wx=sun', { width: 1280, height: 720 }); const ctx = T.pg.context(); const errs = { A: T.errs };
  const URL0 = 'http://localhost:8766/index.html?local&debug&date=2026-11-10&hour=10&wx=sun';
  const U = {};
  async function user(id, name, g, p) {
    if (!p) { p = await ctx.newPage(); await p.setViewportSize({ width: 560, height: 420 }); }   // 其他帳號用小視窗：5 個 3D 畫面同時跑，測試機只有 2 顆 CPU
    p.setDefaultTimeout(120000); p.on('dialog', d => d.accept()); if (id !== 'A') { errs[id] = []; p.on('pageerror', e => errs[id].push(e.message)); await p.goto(URL0 + '&tab=' + id); await p.waitForTimeout(900); }
    await p.click('[data-t=reg]'); await p.fill('#aName', name); await p.fill('#aPass', '123456'); await p.fill('#aPass2', '123456'); await p.click('#aGo'); await p.waitForSelector('#game:not([hidden])'); await p.waitForTimeout(2200);
    const hide = () => p.evaluate(() => { document.querySelector('#modal').hidden = true; }), A = (k, d) => p.evaluate(([k, d]) => window.__hf.act(k, d || {}), [k, d]);
    await hide(); await A('setGender', { g }).catch(() => {}); await hide();
    await p.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const uid = window.__hf.S().uid, f = d.farms[uid]; let e = 0; while (window.__hf.levelOf(e).L < 30) e += 500; f.exp = e; f.coins = 3e6; f.tut = 'done'; f.eco = { up: '2026-11-10' }; Object.assign(f.wh ??= {}, { wheat: 900, corn: 600, tomato: 300, egg: 300, milk: 200 }); localStorage.hf_local_db = JSON.stringify(d); });
    await p.reload(); await p.waitForSelector('#game:not([hidden])'); await p.waitForTimeout(2200); await hide();
    const uid = await p.evaluate(() => window.__hf.S().uid);
    return U[id] = { id, p, A, hide, uid, name, W: t => p.waitForTimeout(t * (+process.env.SLOW || 1)), my: () => p.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my))), ap: () => p.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().air?.ap || null))), toast: () => p.evaluate(() => document.querySelector('#toast')?.innerText || '') };
  }
  const a = await user('A', '機場主人阿周', 'boy', T.pg); const b = await user('B', '好友小美', 'girl'), c = await user('C', '好友阿德', 'boy'), d = await user('D', '好友美玉', 'girl'), e = await user('E', '好友小豆', 'boy');
  const ALL = [a, b, c, d, e];
  // 平移某人某架飛機的航班時間（農場存檔＋機場公開資料一起改），讓「現在」落在航班的某個時間點
  const shift = (who, k, key, off) => a.p.evaluate(([uid, k, key, off]) => { const D = JSON.parse(localStorage.hf_local_db); const f = D.farms[uid], fl = f.air.p[k].fl, dd = Date.now() - (fl.t[key] + off); for (const x of Object.keys(fl.t)) fl.t[x] += dd; const ap = D.airports[f.air.ap]; if (ap?.pub?.[uid]?.p?.[k]?.fl) for (const x of Object.keys(ap.pub[uid].p[k].fl.t)) ap.pub[uid].p[k].fl.t[x] += dd; localStorage.hf_local_db = JSON.stringify(D); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); }, [who.uid, k, key, off]);
  const ship = async (u, k, dest, auto = true) => { await u.A('airShipOpen', { k }); await u.W(250); await u.A('airDest', { id: dest }); await u.W(200); if (auto) await u.A('airAuto'); await u.W(200); await u.A('airGo'); await u.W(1500); await u.hide(); };
  const plane = (u, key) => u.p.evaluate(key => { const V = window.__hf.W.airPl?.get(key); if (!V) return null; const m = V.m, U2 = m.userData; return { x: m.position.x, y: m.position.y, z: m.position.z, vis: m.visible, gear: U2.gear.scale.y, door: U2.door.rotation.z, tug: V.tug.visible, ld: V.ld.visible, ry: m.rotation.y }; }, key);
  const phase = (u, key) => u.p.evaluate(key => { const H = window.__hf, E = H.s2.airList().find(x => x.key === key); return E ? H.s2.flPhase(E.p.fl) : 'NONE'; }, key);

  // ===== 機場建立、成員 =====
  const cc0 = (await a.my()).coins; await a.A('airCreate'); await a.W(2200); await a.hide(); const apId = (await a.my()).air?.ap; ok(!!apId && (await a.my()).coins === cc0 - 120000, `A 建立好友機場（扣 12 萬，機場 ${apId}）`);
  for (const u of [b, c, d, e]) await a.A('airInvite', { uid: u.uid }); await a.W(600);
  await b.A('airHome'); await b.W(700); ok(/好友機場|加入/.test(await b.p.evaluate(() => document.querySelector('#mb')?.innerText || '')), 'B 打開國際機場看得到好友機場的邀請');
  for (const u of [b, c, d, e]) { await u.A('airJoin', { id: apId }); await u.W(1500); await u.hide(); }
  const mem = await Promise.all(ALL.map(u => u.ap().then(x => (x?.members || []).join())));
  ok(mem.every(m => m === mem[0]) && mem[0].split(',').length === 5, `5 位成員看到的成員名單一致（${mem[0].split(',').length} 人）`);
  // ===== 飛機購買、停機位 =====
  await b.A('airBuy', { t: 'm' }); await b.W(800); ok(!(await b.my()).air.p?.p0, '機場 1 級時不能買中型貨機');
  const c0 = (await a.my()).coins; await a.A('airBuy', { t: 's' }); await a.W(900); ok((await a.my()).coins === c0 - 80000 && (await a.my()).air.p.p0?.t === 's', 'A 買小型貨機，剛好扣 8 萬');
  await a.A('airUpgrade'); await a.W(900); await a.A('airUpgrade'); await a.W(900); ok((await a.ap()).lv === 3, '機場升到 3 級（國際航空物流機場）');
  await b.A('airBuy', { t: 'l' }); await b.W(900); await c.A('airBuy', { t: 'm' }); await c.W(900); await d.A('airBuy', { t: 's' }); await d.W(900); await e.A('airBuy', { t: 's' }); await e.W(900);
  await a.A('airBuy', { t: 'm' }); await a.W(900); await a.A('airBuy', { t: 'l' }); await a.W(900); await a.A('airBuy', { t: 's' }); await a.W(900);
  ok(Object.keys((await a.my()).air.p).length === 3, '每人最多 3 架貨機（第 4 架買不了）');
  let ap = await a.ap(); const stands = Object.values(ap.pub).flatMap(P => Object.values(P.p).map(p => p.st));
  ok(stands.length === 7 && new Set(stands).size === 7, `7 架飛機的停機位都不重疊（${stands.join(',')}）`);
  await a.p.evaluate(async () => { const Bk = window.__hf.s2.Bk; await Bk.txAir(window.__hf.S().my.air.ap, window.__hf.S().uid, (f, ap) => { ap.lv = 1; return {}; }); });   // 測試用：把機場等級降回 1，看停機位滿了會不會排到遠端機坪
  await a.W(800); const st6 = (await a.ap()); await c.A('airBuy', { t: 's' }); await c.W(900); const cst = Object.values((await c.my()).air.p).map(p => p.st);
  ok(cst.some(s => s >= 100), `停機位超過機場容量時排到遠端機坪（${cst.join(',')}）`);
  await a.p.evaluate(async () => { const Bk = window.__hf.s2.Bk; await Bk.txAir(window.__hf.S().my.air.ap, window.__hf.S().uid, (f, ap) => { ap.lv = 3; return {}; }); }); await a.W(800);
  for (const u of ALL) { await u.A('goAir'); await u.W(2600); await u.hide(); }
  const cnt = await Promise.all(ALL.map(u => u.p.evaluate(() => window.__hf.W.airPl?.size || 0)));
  ok(cnt.every(n => n === cnt[0]) && cnt[0] === 8, `5 個人的畫面都看到同樣 8 架飛機（${cnt.join(',')}）`);
  const own = await b.p.evaluate(uid => window.__hf.s2.airList().filter(x => x.me).every(x => x.uid === uid), b.uid); ok(own, '不會把別人的飛機當成自己的（me 只標在自己的飛機）');
  // 航空公司塗裝、名稱
  await a.A('airMine'); await a.W(400); await a.p.fill('#alN', '小周農場航空'); await a.A('alPick', { f: 'col', v: '#c62828' }); await a.W(200); await a.A('alSave'); await a.W(1200); await a.hide();
  ok((await b.ap()).pub[a.uid].al.n === '小周農場航空' && (await b.ap()).pub[a.uid].al.col === '#c62828', '自訂航空公司名稱、塗裝，好友那邊也看到');
  await a.A('airMine'); await a.W(300); await a.p.fill('#alN', '<b>超長的航空公司名稱一二三四五六七八'); await a.A('alSave'); await a.W(1000); await a.hide(); const nm = (await a.my()).air.al.n;
  ok(!/[<>]/.test(nm) && nm.length <= 12, `名稱會拿掉特殊符號、最多 12 字（${nm}）`);
  await a.A('airMine'); await a.W(300); await a.p.fill('#alN', '白癡航空'); await a.A('alSave'); await a.W(800); await a.hide(); ok((await a.my()).air.al.n !== '白癡航空', '不適合的名稱擋下');
  // ===== 航班：防重複、成本、收入 =====
  let m0 = await a.my(); const whW0 = m0.wh.wheat;
  await a.A('airShipOpen', { k: 'p0' }); await a.W(250); await a.A('airDest', { id: 'tyo' }); await a.W(200); await a.A('airAuto'); await a.W(200);
  const quote = await a.p.evaluate(() => { const H = window.__hf, S2 = H.S(); return H.s2.airQuoteF(S2.my, S2.my.air.p.p0.t, 'tyo', S2.airCargo); });
  await a.p.evaluate(() => { window.__hf.act('airGo'); window.__hf.act('airGo'); window.__hf.act('airGo'); }); await a.W(2000); await a.hide();
  let m1 = await a.my(); const fl = m1.air.p.p0.fl;
  ok(!!fl && m1.coins === m0.coins - quote.cost, `連點 3 次確認起飛：只出發一趟、只扣一次成本（${quote.cost}）`);
  ok(Object.values(fl.cargo).reduce((x, y) => x + y, 0) === quote.n && quote.n === 80, `裝貨 ${quote.n} 件（小型貨機 80 件），倉庫只扣一次`);
  ok(fl.inc === quote.gross && fl.paid === false, `收入 ${fl.inc} 等到送達才發（出發時還沒發）`);
  const T1 = fl.t; ok(T1.ld <= T1.tx && T1.tx <= T1.to && T1.to < T1.dv && T1.dv <= T1.rs && T1.rs < T1.la && T1.la <= T1.rd, '航班時間順序：裝貨 ≤ 滑行 ≤ 起飛 < 送達 ≤ 返航 < 降落 ≤ 待命');
  await a.hide(); await a.A('airShipOpen', { k: 'p0' }); await a.W(300); ok((await a.p.evaluate(() => document.querySelector('#modal').hidden)) && /回到停機位待命以後/.test(await a.toast()), '同一架飛機在航班中：按出貨會直接提示，不會打開出貨畫面'); await a.hide();
  await a.p.evaluate(() => window.__hf.act('airGo')); await a.W(800); ok((await a.my()).air.p.p0.fl.id === fl.id, '同一架飛機不能同時飛兩個國家（航班沒有被覆蓋）');
  // 商品不足、金幣不足
  await d.p.evaluate(() => { const D = JSON.parse(localStorage.hf_local_db); const f = D.farms[window.__hf.S().uid]; f.coins = 100; localStorage.hf_local_db = JSON.stringify(D); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); }); await d.W(1500);
  const dw0 = (await d.my()).wh.wheat; await ship(d, 'p0', 'sel'); ok(!(await d.my()).air.p.p0.fl && (await d.my()).wh.wheat === dw0, '金幣不夠付航空成本：不出發、不扣貨');
  await d.p.evaluate(() => { const D = JSON.parse(localStorage.hf_local_db); const f = D.farms[window.__hf.S().uid]; f.coins = 3e6; localStorage.hf_local_db = JSON.stringify(D); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); }); await d.W(1500);
  ok(await d.p.evaluate(async () => { const r = await (async () => { const H = window.__hf; H.S().airShipK = 'p0'; H.S().airDest = 'sel'; H.S().airCargo = { wheat: 99999 }; await H.act('airGo'); return H.S().my.air.p.p0.fl; })(); return !r; }), '商品不足（要裝 99999 個小麥）：擋下');
  // 網路中斷：交易失敗 → 不扣任何東西，之後可以重試
  const ec0 = (await e.my()).coins; await e.p.evaluate(() => { const Bk = window.__hf.s2.Bk, o = Bk.txAir; Bk.txAir = async () => { Bk.txAir = o; throw new Error('network-request-failed'); }; });
  await ship(e, 'p0', 'sel'); ok(!(await e.my()).air.p.p0.fl && (await e.my()).coins === ec0 && /沒有成功/.test(await e.toast()), '網路中斷：出貨失敗、沒有扣金幣和貨物，提示重試');
  await ship(e, 'p0', 'sel'); ok(!!(await e.my()).air.p.p0.fl, '網路恢復後重試：成功出貨');
  // ===== 跑道排程：同時出發的航班不衝突 =====
  await ship(b, 'p0', 'tyo'); await ship(c, 'p0', 'bkk');
  ap = await a.ap(); const fls = Object.values(ap.pub).flatMap(P => Object.values(P.p).map(p => p.fl).filter(Boolean));
  const win = fls.flatMap(F => [[F.t.to - 15e3, F.t.to + 25e3], [F.t.la - 35e3, F.t.la + 20e3]]).sort((x, y) => x[0] - y[0]);
  ok(fls.length === 4 && win.every((w, i) => !i || win[i - 1][1] <= w[0]), `${fls.length} 個航班的起飛、降落時段都不重疊（跑道不會同時有兩架）`);
  // ===== 航班狀態（把時間平移到各階段，5 個人同時看）=====
  const KA = a.uid + ':p0';
  await shift(a, 'p0', 'ld', 30e3); await a.W(1500); let P = await plane(b, KA);
  ok((await phase(b, KA)) === 'LOADING' && P.door < -.5 && P.ld, '裝貨中：貨艙門打開、升降平台靠在飛機旁（好友畫面）');
  await shift(a, 'p0', 'tx', 6e3); await a.W(1200); P = await plane(b, KA); ok((await phase(b, KA)) === 'TAXI_OUT' && P.tug, '推出：拖車頂著飛機倒退出停機位');
  await shift(a, 'p0', 'to', -4e3); await a.W(1200); P = await plane(c, KA); ok(Math.abs(P.z - 32) < .5, '對正跑道：飛機在跑道中心線上等候起飛');
  await shift(a, 'p0', 'to', 8e3); await a.W(1200); const p8 = await plane(d, KA); ok(p8.y < 3 && p8.x > -2100 && p8.gear > .9, '起飛滾行：在跑道上加速，還沒離地（不會垂直升空）');
  await shift(a, 'p0', 'to', 30e3); await a.W(1200); const p30 = await plane(d, KA); ok(p30.y > 20 && p30.x > p8.x + 150 && p30.gear < .2, `爬升：離地 ${p30.y.toFixed(0)} 公尺、起落架收起`);
  await shift(a, 'p0', 'to', 60e3); await a.W(1200); P = await plane(e, KA); ok(!P.vis && (await phase(e, KA)) === 'OUTBOUND', '飛出機場可視範圍：去程飛行中（看板和世界地圖顯示進度）');
  await e.A('airMap'); await e.W(500); ok(/去程/.test(await e.p.evaluate(() => document.querySelector('#mb')?.innerText || '')), '世界航線地圖顯示好友的飛機在去程'); await e.hide();
  const coinA0 = (await a.my()).coins; await shift(a, 'p0', 'dv', 5e3); await a.W(7000);
  const mA = await a.my(); ok(mA.air.p.p0.fl?.paid === true && mA.coins === coinA0 + fl.inc + 3000, `送達：一次發收入 💰${fl.inc}（＋第一次國際出貨成就 3000）`);
  await a.W(6000); const mA2 = await a.my(); ok(mA2.coins === mA.coins && mA2.trade.filter(t => /航空訂單完成/.test(t.m)).length === 1, '收入只發一次（等到下一輪也不會重複發）');
  ok((await phase(b, KA)) === 'ARRIVED', '好友看到：已送達、正在卸貨');
  await shift(a, 'p0', 'rs', 60e3); await a.W(1500); ok((await phase(c, KA)) === 'RETURN' && !(await plane(c, KA)).vis, '自動返航（不用按按鈕）：好友看到「返航中」');
  await a.A('airShipOpen', { k: 'p0' }); await a.W(300); const txt = await a.p.evaluate(() => document.querySelector('#mb')?.innerText || ''); await a.hide();
  await a.p.evaluate(() => window.__hf.act('airGo')); await a.W(800); ok((await a.my()).air.p.p0.fl.id === fl.id, '飛機還在返航：不能再次出貨');
  await shift(a, 'p0', 'la', -20e3); await a.W(1200); P = await plane(b, KA); ok(P.vis && P.y > 5 && P.gear > .9 && (await phase(b, KA)) === 'LANDING', `進場：飛機出現在天空、起落架放下（高度 ${P.y.toFixed(0)}）`);
  await shift(a, 'p0', 'la', 0); await a.W(1100); P = await plane(b, KA); ok(Math.abs(P.y - 2.5) < 3 && Math.abs(P.z - 32) < .5, '降落：主輪接觸跑道');
  await shift(a, 'p0', 'la', 30e3); await a.W(1200); ok((await phase(d, KA)) === 'TAXI_IN', '減速以後滑回停機位');
  await shift(a, 'p0', 'rd', 3e3); await a.W(7000); const sx = await a.p.evaluate(st => window.__hf.s2.standXZ(st), (await a.my()).air.p.p0.st); P = await plane(e, KA);
  ok((await phase(e, KA)) === 'IDLE' && Math.abs(P.x - (-1950 + sx[0])) < .1 && Math.abs(P.z - sx[1]) < .1, '停回自己被分配的停機位、待命中');
  ok(!(await a.my()).air.p.p0.fl, '航班結束：飛機恢復待命（不會一直顯示送貨中）');
  ok(Object.keys((await a.my()).air.p).length === 3, '返航後沒有多出第二架一樣的飛機');
  await ship(a, 'p0', 'sel'); ok(!!(await a.my()).air.p.p0.fl && (await a.my()).air.p.p0.fl.id !== fl.id, '待命以後可以重新選航線、再次出貨');
  // ===== 好友同步 =====
  const KB = b.uid + ':p0'; await shift(b, 'p0', 'to', 10e3); await b.W(1200);
  const tFix = await a.p.evaluate(() => window.__hf.s2.airNow());
  const poses = await Promise.all(ALL.map(u => u.p.evaluate(([key, t]) => { const H = window.__hf, E = H.s2.airList().find(x => x.key === key); return JSON.stringify(H.s2.flPose(E.p.fl, E.p.st, t)); }, [KB, tFix])));
  ok(poses.every(x => x === poses[0]), '同一時刻 5 個人算出 B 飛機的位置完全一樣（同一份航班資料）');
  const real = await Promise.all(ALL.map(u => plane(u, KB))); ok(real.every(r => Math.abs(r.x - real[0].x) < 40 && r.vis), `5 個畫面都看到 B 的飛機在跑道上起飛（位置差 ${Math.max(...real.map(r => Math.abs(r.x - real[0].x))).toFixed(1)} 公尺以內，因為截取時間不同）`);
  const boards = await Promise.all(ALL.map(async u => { await u.A('airBoard'); await u.W(400); const t2 = await u.p.evaluate(() => [...document.querySelectorAll('#mb tr')].slice(1).map(r => r.cells[0]?.innerText.split('\n')[0] + '|' + r.cells[1]?.innerText).join(';')); await u.hide(); return t2; }));
  if (!boards.every(x => x === boards[0])) console.log('BOARDS', JSON.stringify(boards)); ok(boards.every(x => x === boards[0]) && boards[0].split(';').length === 8, `5 個人的航班看板內容一樣（${boards[0].split(';').length} 架）`);
  ok(await b.p.evaluate(uid => window.__hf.S().here.some(p => p.uid === uid), a.uid), '同一座機場的成員在場景裡碰面（B 的畫面有 A）');
  const hereA = await a.p.evaluate(() => { const S2 = window.__hf.S(); return S2.place === 'air' && S2.my.air.ap; }); ok(hereA === apId, '在機場時，位置代碼帶著機場編號（不同機場的人不會碰面）');
  await b.A('airPlane', { key: KA }); await b.W(400); const btn = await b.p.evaluate(() => document.querySelector('#mb')?.innerText || ''); await b.hide();
  ok(!/出貨/.test(btn) && /機號/.test(btn), '點好友的飛機：只能看航班資訊，沒有替好友出貨的按鈕');
  await b.A('airCam', { key: KA }); await b.W(1200); ok((await b.p.evaluate(() => window.__hf.s2.airFollow)) === KA, '鏡頭可以移到好友的飛機（跟著看起飛、降落）');
  // A 離線（關掉分頁）：B 還是看得到 A 的航班照時間推進；A 重新登入不會重複建立航班
  const flA = (await a.my()).air.p.p0.fl.id; await shift(a, 'p0', 'to', 15e3);
  const pageA = a.p; const ctxA = pageA; await ctxA.goto('about:blank'); await b.W(1500);
  ok((await phase(b, KA)) === 'TAKEOFF', 'A 斷線：B 還是看到 A 的飛機照時間起飛');
  ctxA.setDefaultTimeout(120000); await ctxA.goto(URL0); await ctxA.waitForTimeout(1200); if (!(await ctxA.$('#game:not([hidden])'))) { await ctxA.click('[data-t=login]').catch(() => {}); await ctxA.fill('#aName', a.name).catch(() => {}); await ctxA.fill('#aPass', '123456').catch(() => {}); await ctxA.click('#aGo').catch(() => {}); } await ctxA.waitForSelector('#game:not([hidden])'); await ctxA.waitForTimeout(2500); await a.hide();
  const mR = await a.my(); ok(mR.air.p.p0.fl.id === flA && Object.keys(mR.air.p).length === 3, 'A 重新登入：航班沒有重複建立、飛機沒有消失');
  // 兩台裝置同時登入同一個帳號
  const a2 = await ctx.newPage(); await a2.setViewportSize({ width: 560, height: 420 }); a2.setDefaultTimeout(120000); a2.on('dialog', x => x.accept()); errs.A2 = []; a2.on('pageerror', x => errs.A2.push(x.message)); await a2.goto(URL0 + '&tab=A2'); await a2.waitForTimeout(900);
  await a2.click('[data-t=login]'); await a2.fill('#aName', a.name); await a2.fill('#aPass', '123456'); await a2.click('#aGo'); await a2.waitForSelector('#game:not([hidden])'); await a2.waitForTimeout(2500);
  const k1 = await a2.evaluate(() => Object.values(window.__hf.S().my.air.p).map(p => p.fl?.id || '-').join()); ok(k1 === Object.values((await a.my()).air.p).map(p => p.fl?.id || '-').join(), '兩台裝置同時登入：看到一樣的飛機和航班');
  await a2.evaluate(() => { const H = window.__hf; H.S().airShipK = 'p0'; H.S().airDest = 'tyo'; H.S().airCargo = { corn: 10 }; return H.act('airGo'); }); await a2.waitForTimeout(1200);
  ok((await a.my()).air.p.p0.fl.id === flA, '第二台裝置不能讓同一架飛機重複出發');
  // 退出機場：飛機、金幣、倉庫保留；其他人看不到他的飛機
  const em0 = await e.my(); await shift(e, 'p0', 'rd', 5e3); await e.W(7000); await e.A('airLeave'); await e.W(1500);
  const em1 = await e.my(); ok(!em1.air.ap && Object.keys(em1.air.p).length === Object.keys(em0.air.p).length, 'E 退出機場：自己的飛機還在');
  await b.W(1000); ok(!(await b.p.evaluate(uid => window.__hf.s2.airList().some(x => x.uid === uid), e.uid)), '其他成員的畫面不再顯示 E 的飛機');
  ok(!!(await c.my()).air.p.p0?.fl, 'C 有飛機在航班中'); await c.A('airLeave'); await c.W(800);
  ok((await c.my()).air.ap === apId, '飛機還在航班中：不能退出機場');
  // 世界地圖、看板、全景
  await c.A('airLook', { k: 'all' }); await c.W(1500); await c.p.screenshot({ path: `${SHOT}/air-c-overview.jpg`, quality: 72 });
  const calls = await c.p.evaluate(() => window.__hf.W.renderer.info.render.calls); ok(calls < 420, `機場全景（8 架飛機）draw calls ${calls}`);
  for (const [id, E] of Object.entries(errs)) ok(!E.length, `${id} 沒有程式錯誤 ${E.slice(0, 2).join(' | ')}`);
  await T.b.close();
  console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
