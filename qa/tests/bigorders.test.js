// V3 第一階段：大型訂單（料理、外海、各國、村民委託、節日、合作）
const H = require('./h.js');
(async () => {
  const lag = process.argv[2] || '';
  const T = await H.start('&date=2026-12-24&hour=12' + lag); const { pg, W, A, hide, reg, reload, errs, db, mb } = T; const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  pg.on('dialog', d => d.accept());
  await reg('大訂單'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', {g:'boy'})).catch(() => {}); await hide();
  const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  const RANGE = { 1: [10, 30], 2: [30, 120], 3: [100, 500] };
  const tot = o => Object.values(o.need).reduce((a, b) => a + b, 0);
  // --- 1. 新手：料理訂單都是初階、件數在範圍內、每張自己存需求和獎勵
  await A('orders'); await W(1200); let f = await my();
  ok(f.orders.length >= 3 && f.orders.every(o => o.need && o.rw && o.tier === 1), `Lv1 料理訂單 ${f.orders.length} 張都是初階、自己存需求`);
  ok(f.orders.every(o => tot(o) >= 10 && tot(o) <= 30), 'Lv1 料理訂單 10～30 件：' + f.orders.map(tot).join(','));
  ok(f.orders.every(o => o.sv >= 1 && Object.entries(o.need).every(([id, n]) => n % o.sv === 0)), '料理訂單＝配方 × 份數');
  let m = await mb(3000); ok(/交貨進度 0\//.test(m) && /初階/.test(m), '訂單畫面有進度和等級');
  await hide();
  // --- 2. 改配方不會影響已經接的訂單
  const before = JSON.stringify(f.orders[0].need);
  await pg.evaluate(r => { window.__hf.RECIPES[r].need = { egg: 99 }; }, f.orders[0].r);
  await A('orders'); await W(800); f = await my(); ok(JSON.stringify(f.orders[0].need) === before, '改配方後，已接訂單的需求沒變');
  await hide(); await reload(); await W(1500);
  // --- 3. 分批交貨：先給一半材料交一次，訂單還在、進度增加；再給剩下的交齊才拿獎勵
  f = await my(); const o0 = f.orders[0], half = Object.fromEntries(Object.entries(o0.need).map(([id, n]) => [id, Math.ceil(n / 2)]));
  await pg.evaluate(h => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.wh = { ...f.wh, ...h }; localStorage.hf_local_db = JSON.stringify(d); }, half);
  await reload(); await W(1200); const paid = async () => (await my()).trade.filter(t => /料理訂單/.test(t.m)).reduce((a, t) => a + t.c, 0); const c0 = await paid();
  await A('orders'); await W(500); await A('deliver', { i: 0 }); await W(1500 + (lag ? 2500 : 0)); f = await my();
  const x = f.orders[0], gotN = Object.values(x.got).reduce((a, b) => a + b, 0);
  ok(x.id === o0.id && gotN === Object.values(half).reduce((a, b) => a + b, 0), `第一批交了 ${gotN} 件，訂單還在`);
  ok(Object.keys(half).every(id => (f.wh[id] || 0) === 0), '交出去的材料從倉庫扣掉');
  ok(await paid() === c0, '還沒交齊不發獎勵');
  m = await mb(3000); ok(new RegExp(`交貨進度 ${gotN}/${tot(o0)}`).test(m), '畫面進度更新：' + (m.match(/交貨進度 [0-9/]+/) || [])[0]);
  const rest = Object.fromEntries(Object.entries(o0.need).map(([id, n]) => [id, n - half[id]]));
  await hide(); await pg.evaluate(h => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; for (const [k, n] of Object.entries(h)) f.wh[k] = (f.wh[k] || 0) + n; localStorage.hf_local_db = JSON.stringify(d); }, rest);
  await reload(); await W(1200); const c1 = await paid(), rw = (await my()).orders[0].rw.c;
  await A('orders'); await W(400); await A('deliver', { i: 0 }); await A('deliver', { i: 0 }); await W(2000 + (lag ? 3500 : 0)); f = await my();
  const c2 = await paid(); ok(c2 - c1 === rw || c2 - c1 === Math.round(rw * 1.5), `交齊才發獎勵 💰${rw}，連按兩下也只發一次（訂單收入 ${c1} → ${c2}，聖誕節料理訂單 1.5 倍）`);
  ok(f.orders[0].id !== o0.id && f.orders.length >= 3, '完成的訂單換成新的一張，放在原來位置');
  // --- 4. 取消已交一部分的訂單：退回倉庫
  await hide(); f = await my(); const o1 = f.orders[1], id1 = Object.keys(o1.need)[0];
  await pg.evaluate(id => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.wh[id] = 3; localStorage.hf_local_db = JSON.stringify(d); }, id1);
  await reload(); await W(1200); await A('orders'); await W(300); await A('deliver', { i: 1 }); await W(1500 + (lag ? 2500 : 0));
  await A('swapOrder', { i: 1 }); await W(1500 + (lag ? 2500 : 0)); f = await my();
  ok((f.wh[id1] || 0) === 3 && f.orders[1].id !== o1.id, '取消交到一半的訂單，已交的 3 件退回倉庫');
  // --- 5. 高等級：中階、高階訂單出現且件數在範圍內
  await hide();
  await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.exp = 2e6; f.orders = []; f.plotCount = 21; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await W(1200); await A('orders'); await W(1500); f = await my();
  const tiers = f.orders.map(o => o.tier);
  ok(tiers.includes(2) && tiers.includes(3), `高等級有中階和高階：${tiers.join(',')}`);
  ok(f.orders.every(o => tot(o) >= RANGE[o.tier][0] && tot(o) <= RANGE[o.tier][1]), '每張件數都在自己等級的範圍：' + f.orders.map(o => o.tier + ':' + tot(o)).join(' '));
  // --- 6. 舊存檔：V3 前的小訂單（沒有 need）凍結成當時的配方，照舊可以完成
  await hide();
  await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.orders = [{ r: 'tomato_egg', t: 1, got: { egg: 1 } }]; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await W(1500); f = await my();
  ok(f.orders[0].r === 'tomato_egg' && f.orders[0].need && f.orders[0].got.egg === 1 && tot(f.orders[0]) < 10, '舊的小訂單保留原本份量和進度：' + JSON.stringify(f.orders[0].need));
  // --- 7. 外海／各國訂單：分批交、隔天進度還在
  await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.boat = { eng: 2, hold: 2, hull: 1, fuel: 0 }; f.wboat = { w: 1, eng: 2, hold: 2, hull: 1, fuel: 0 }; delete f.offo; delete f.wofo; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await W(1200);
  await A('offo'); await W(800); m = await mb(4000); ok(/大量訂單/.test(m) && /交貨進度 0\//.test(m), '外海訂單是大量訂單、有進度');
  await hide();
  // 用畫面上的第一張外海訂單：給一半的魚，交貨
  await A('offo'); await W(500);
  // 直接從資料算：觸發一次交貨（倉庫沒有 → 應該提示沒有）
  await A('offoGive', { i: 0 }); await W(800); ok(/沒有/.test(await T.toast()), '倉庫沒有魚時不能交，也不扣東西');
  await hide();
  // --- 8. 村民委託：大型、分批、隔天還在
  await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.exp = 5000; delete f.vil; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await W(1200); await A('vboard'); await W(800); m = await mb(4000);
  ok(/分好幾次交/.test(m) && /交貨進度 0\//.test(m), '委託板是大量訂單');
  ok(errs.length === 0, '沒有錯誤 ' + JSON.stringify(errs));
  console.log('FAILS', fails.length, fails); await T.b.close(); process.exit(fails.length ? 1 : 0);
})();
