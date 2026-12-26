// 選產品出貨不會跳來跳去：手機（手指點）和桌機（滑鼠點）各跑一次，真的點按鈕，量點之前和點之後按鈕在畫面上的位置
// 機場出貨 +10／-10／自動裝滿、物流中心裝車出貨（上面多出「貨車在路上」）、農業園區旗艦店上架、鐵路裝車出發、放著不動幾秒
const H = require('./h.js');
const VW = process.env.VW === 'd' ? { width: 1280, height: 720 } : { width: 390, height: 760 };
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); }; const TAG = process.env.VW === 'd' ? '桌機' : '手機';
  const T = await H.start('&date=2026-11-10&hour=10&wx=sun', VW, { hasTouch: process.env.VW !== 'd', isMobile: process.env.VW !== 'd' }); const { pg, W, A, hide, reg, reload } = T;
  pg.on('dialog', d => d.accept());
  await reg('跳動測試'); await hide();
  await pg.evaluate(() => { const H = window.__hf, d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; let e = 0; while (H.levelOf(e).L < 35) e += 500; f.exp = e; f.coins = 9e6; f.tut = 'done'; f.eco = { up: '2026-11-10' };
    f.wh ??= {}; for (const id of ['wheat', 'corn', 'tomato', 'carrot', 'potato', 'cabbage', 'pumpkin', 'strawberry', 'egg', 'milk', 'wool', 'rice', 'soy', 'tea', 'grape', 'watermelon']) f.wh[id] = 500;
    f.mc = { own: { truck: 1, excavator: 1 } }; localStorage.hf_local_db = JSON.stringify(d); });
  await reload();
  // 監測器：每一格畫面記錄視窗位置、捲動、指定元素的位置
  const arm = sel => pg.evaluate(sel => { const box = () => document.querySelector('#modal .box'), mb = document.querySelector('#mb'); window.__J = []; window.__sel = sel; cancelAnimationFrame(window.__raf);
    const f = () => { const b = box()?.getBoundingClientRect(), el = document.querySelector(window.__sel), r = el?.getBoundingClientRect(); window.__J.push([Math.round(b?.top ?? -1), Math.round(b?.height ?? -1), Math.round(mb.scrollTop), r ? Math.round(r.top) : null, mb.scrollHeight]); window.__raf = requestAnimationFrame(f); }; f(); }, sel);
  const read = () => pg.evaluate(() => { const J = window.__J; const ch = []; for (let i = 1; i < J.length; i++) if (J[i].slice(0, 4).join() !== J[i - 1].slice(0, 4).join()) ch.push(`${i}:${J[i - 1].join('/')}→${J[i].join('/')}`); return ch; });
  const click = async (sel, label) => { const before = await pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center' }); return null; }, sel); await W(300); await arm(sel); const r0 = await pg.evaluate(s => Math.round(document.querySelector(s)?.getBoundingClientRect().top), sel); if (process.env.VW !== 'd') await pg.tap(sel); else await pg.click(sel); await W(1500); const r1 = await pg.evaluate(s => Math.round(document.querySelector(s.replace(':not([disabled])', ''))?.getBoundingClientRect().top ?? -999), sel); const ch = await read(); ok(r1 !== -999 && Math.abs(r1 - r0) <= 2, `${TAG}：${label}，按的按鈕沒有移動（${r0}→${r1}）`); };
  const idle = async (sel, label, ms = 6000) => { await arm(sel); await W(ms); const ch = await read(); ok(!ch.length, `${TAG}：${label}放著 ${ms / 1000} 秒，畫面不動`); };
  const tap = s => pg.click(s);

  // ===== 機場 =====
  await A('airCreate'); await W(2000); await hide(); await A('airBuy', { t: 's' }); await W(1500); await hide();
  await A('airShipOpen', { k: 'p0' }); await W(500); await A('airDest', { id: 'tyo' }); await W(500);
  await idle('#mb [data-act=airQ][data-n="10"][data-id=corn]', '機場出貨視窗');
  for (const id of ['tomato', 'egg', 'corn', 'milk']) await click(`#mb [data-act=airQ][data-n="10"][data-id=${id}]`, `機場 +10 ${id}`);
  await click('#mb [data-act=airQ][data-n="-10"][data-id=egg]', '機場 -10 egg');
  // 伺服器回來的倉庫順序和本機不一樣（Firestore 會把欄位重新排序）：清單順序不能跟著變
  const rowIds = () => pg.evaluate(() => [...document.querySelectorAll('#mb [data-act=airQ][data-n="10"]')].map(b => b.dataset.id).join());
  const o1 = await rowIds(); await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.wh = Object.fromEntries(Object.entries(f.wh).reverse()); localStorage.hf_local_db = JSON.stringify(d); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); }); await W(1500);
  ok(o1 === await rowIds(), `${TAG}：倉庫資料的順序變了，機場出貨清單的順序不變`);
  await click('#mb [data-act=airAuto]', '機場 自動裝滿');
  await hide();

  // ===== 物流 =====
  await A('goLogi'); await W(2500); await hide(); await A('lgBuild'); await W(1200); await hide(); await A('lgBuild').catch(() => {}); await W(800); await hide();
  await pg.evaluate(() => { const H = window.__hf, s2 = H.s2, L = s2.lgList(H.S().my); const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; for (const o of L) for (const id of Object.keys(o.need)) f.wh[id] = 400; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await A('goLogi'); await W(2500); await hide();
  await A('logi');
  await W(600);
  const lgOpen = await pg.evaluate(() => !document.querySelector('#modal').hidden && document.querySelector('#mt').textContent);
  console.log('物流視窗', lgOpen,  await pg.evaluate(() => document.querySelectorAll('#mb [data-act=lgShip]').length), '張合約');
  await idle('#mb [data-act=lgShip][data-i="2"]', '物流視窗');
  for (const i of [1, 2]) await click(`#mb [data-act=lgShip][data-i="${i}"]:not([disabled])`, `物流 裝車出貨 #${i}`);
  await idle('#mb [data-act=lgShip][data-i="2"]', '物流視窗（貨車在路上）', 8000);
  await hide();
  // ===== 農業園區：旗艦店上架、鐵路出貨 =====
  await A('goAgri'); await W(2500); await hide();
  for (const k of ['shop', 'rail']) { await A('pkStart', { k }); await W(700); await A('pkConfirm'); await W(1200); await hide(); }
  await pg.evaluate(() => { const H = window.__hf, d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; const L = H.s2.railList ? H.s2.railList(H.S().my) : []; for (const o of L) for (const id of Object.keys(o.need)) f.wh[id] = 400; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await A('goAgri'); await W(2500); await hide();
  const ids = await pg.evaluate(() => Object.fromEntries(window.__hf.S().my.park.b.map(b => [b.k, b.id])));
  console.log('園區建築', JSON.stringify(ids));
  await A('pkOpen', { id: ids.shop }); await W(600);
  await idle('#mb [data-act=flagList]', '旗艦店視窗', 3000);
  for (let i = 0; i < 3; i++) { await pg.selectOption('#shopItem', { index: i + 1 }); await W(400); await click('#mb [data-act=flagList]', `旗艦店 上架第 ${i + 1} 樣`); }
  await hide();
  await A('pkOpen', { id: ids.rail }); await W(600);
  console.log('鐵路', await pg.evaluate(() => document.querySelectorAll('#mb [data-act=railShip]:not([disabled])').length), '張可出貨');
  await click('#mb [data-act=railShip][data-i="1"]', '鐵路 裝車出發 #1');
  await hide();
  ok(!T.errs.length, `${TAG}：沒有錯誤 ${T.errs.slice(0, 2).join(' ')}`);
  await T.b.close(); console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
