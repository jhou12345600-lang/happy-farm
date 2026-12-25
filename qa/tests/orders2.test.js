// V3 大型訂單：外海／各國／委託跨天保留進度、合作訂單獎勵沒有刷錢漏洞、節日訂單
const H = require('./h.js');
(async () => {
  let T = await H.start('&date=2026-11-10&hour=12'); let { pg, W, A, hide, reg, reload, errs } = T; const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  await reg('跨天測試'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();
  const set = fn => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', src)(f); localStorage.hf_local_db = JSON.stringify(d); }, fn);
  const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  await set("f.exp = 300000; f.boat = {own:1, eng:2, hold:2, hull:1, fuel:0}; f.wboat = {own:1, w:1, eng:2, hold:2, hull:1, fuel:0};"); await reload(); await W(1000);
  let L = await pg.evaluate(() => window.__hf.bo.offoList(window.__hf.S().my));
  const tot = o => Object.values(o.need).reduce((a, b) => a + b, 0);
  ok(L.length === 3 && L.every(o => o.need && o.rw && o.tier && tot(o) >= 10), '外海訂單 3 張大型訂單：' + L.map(o => o.tier + ':' + tot(o)).join(' '));
  const o0 = L[0], [id0, n0] = Object.entries(o0.need)[0], give = Math.max(1, Math.floor(n0 / 3));
  await set(`f.wh['${id0}'] = ${give};`); await reload(); await W(1000);
  await A('offo'); await W(400); await A('offoGive', { i: 0 }); await W(1500); let f = await my();
  ok(f.offo?.list?.[0]?.got?.[id0] === give && !f.offo.list[0].done, `外海訂單第一批交 ${give} 件，進度存起來`);
  await hide(); await T.b.close();
  T = await H.start('&date=2026-11-10&hour=12'); ({ pg, W, A, hide, reg, reload, errs } = T);
  const relog = async () => { await W(1500); if (!(await pg.$('#game:not([hidden])'))) { await pg.click('[data-t=login]'); await pg.fill('#aName', '跨天二'); await pg.fill('#aPass', '123456'); await pg.click('#aGo'); } await pg.waitForSelector('#game:not([hidden])'); await W(2500); await hide(); };
  await reg('跨天二'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();
  const set2 = fn => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', src)(f); localStorage.hf_local_db = JSON.stringify(d); }, fn);
  await set2("f.exp = 300000; f.boat = {own:1, eng:2, hold:2, hull:1, fuel:0};"); await pg.reload(); await pg.waitForSelector('#game:not([hidden])'); await W(2500); await hide();
  L = await pg.evaluate(() => window.__hf.bo.offoList(window.__hf.S().my)); const p0 = L[0], [pid, pn] = Object.entries(p0.need)[0];
  await set2(`f.wh['${pid}'] = 2;`); await pg.reload(); await pg.waitForSelector('#game:not([hidden])'); await W(2500); await hide();
  await A('offo'); await W(400); await A('offoGive', { i: 0 }); await W(1500); await hide();
  // 換到隔天（同一個分頁、同一份本機存檔）
  await pg.goto((process.env.BASE_URL || 'http://localhost:8766/index.html') + '?local&debug&date=2026-11-11&hour=12'); await W(600);
  await relog();
  L = await pg.evaluate(() => window.__hf.bo.offoList(window.__hf.S().my));
  ok(L.some(o => o.id === p0.id && o.got?.[pid] === 2), '隔天：交到一半的外海訂單和進度都還在');
  // 委託板：交一部分，隔天委託和進度還在
  let V = await pg.evaluate(() => window.__hf.bo.vilToday(window.__hf.S().my, window.__hf.S().uid)); const q0 = V[0], [vid] = Object.entries(q0.need)[0];
  ok(V.length === 3 && V.every(q => tot(q) >= 10), '委託板 3 張大型委託：' + V.map(q => q.tier + ':' + tot(q)).join(' '));
  await set2(`f.wh['${vid}'] = 1;`); await pg.reload(); await pg.waitForSelector('#game:not([hidden])'); await W(2500); await hide();
  await A('vilDo', { id: q0.v }); await W(1500); await hide();
  await pg.goto((process.env.BASE_URL || 'http://localhost:8766/index.html') + '?local&debug&date=2026-11-12&hour=12'); await W(600);
  await relog();
  V = await pg.evaluate(() => window.__hf.bo.vilToday(window.__hf.S().my, window.__hf.S().uid));
  ok(V.some(q => q.v === q0.v && q.got?.[vid] === 1 && !q.done), '隔天：交到一半的委託還在、進度留著');
  // 合作訂單：交 1 件的人只拿自己那 1 件的價錢，不會拿到全單 30%
  const r = await pg.evaluate(() => { const B = window.__hf.bo, c = { tier: 2, need: { tomato: 1000 }, got: { tomato: 1000 }, by: { a: { tomato: 999 }, b: { tomato: 1 } }, done: true, end: Date.now() + 1e9 }; return [B.coopReward(c, 'a'), B.coopReward(c, 'b')]; });
  const sell = await pg.evaluate(() => window.__hf.CROPS.tomato.sell);
  ok(r[1].c < sell * 3 + 40, `合作訂單：只交 1 件的人領 💰${r[1].c}（不是全單 30%）`);
  ok(r[0].c + r[1].c <= sell * 1000 * 1.76 + 60, `合作訂單總發放 ≤ 全單市價 × 1.75（${r[0].c + r[1].c} / 市價 ${sell * 1000}）`);
  const rx = await pg.evaluate(() => window.__hf.bo.coopReward({ tier: 2, need: { tomato: 1000 }, got: { tomato: 10 }, by: { a: { tomato: 10 } }, done: false, end: 1 }, 'a'));
  ok(rx.back && rx.c === sell * 10, `合作訂單過期：退回自己交的市價 💰${rx.c}`);
  const old = await pg.evaluate(() => window.__hf.bo.coopReward({ need: { tomato: 50 }, got: { tomato: 50 }, by: { a: { tomato: 50 } }, done: true, end: 1 }, 'a'));
  ok(old.c === Math.round(60 + sell * 50 * .3 + sell * 50 * .7), `V3 前發起的合作訂單照原本的獎勵規則（💰${old.c}）`);
  const off = await pg.evaluate(() => { const B = window.__hf.bo; return B.coopOffers(window.__hf.S().uid, 30).map(o => [o.per, Object.values(B.coopNeedFor(o, 8)).reduce((a, b) => a + b, 0)]); });
  ok(off.every(([per, t8]) => t8 >= 300), '8 人合作大訂單可達數百～上千件：' + off.map(x => x[1]).join(','));
  ok(errs.length === 0, '沒有錯誤 ' + JSON.stringify(errs));
  console.log('FAILS', fails.length, fails); await T.b.close(); process.exit(fails.length ? 1 : 0);
})();
