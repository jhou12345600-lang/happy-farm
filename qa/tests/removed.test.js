// V3 第一階段：舊玩法移除驗證＋舊存檔轉換
const H = require('./h.js');
(async () => {
  const T = await H.start('&date=2026-12-24&hour=12'); const { pg, W, A, hide, reg, reload, errs, db, mb } = T; const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  await reg('移除測試'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();   // 先選好主角，選主角的視窗才不會蓋掉後面打開的地圖
  const acts = await pg.evaluate(() => ['goDock', 'fishGo', 'fishCast', 'aqShow', 'aqSell', 'fishDex', 'fishCup', 'fcEnter', 'goHill', 'hillGo', 'hillCh', 'goPark', 'pstroll', 'pwalkInfo', 'musF5', 'party', 'pjoin', 'partyGo', 'partyEnd', 'pSel'].filter(k => { try { window.__hf.act(k); return true; } catch { return false; } }));
  ok(acts.length === 0, '移除的操作都不存在：' + acts.join(','));
  await A('map'); const m = await mb(3000); ok(!/釣魚碼頭|後山|寵物公園/.test(m), '出門地圖沒有釣魚碼頭／後山／寵物公園'); ok(/五層樓/.test(m), '地圖寫五層樓展覽館'); await hide();
  await A('goMuseum'); await W(2000); await hide();
  const fl = await pg.evaluate(() => [...document.querySelectorAll('#tools button')].map(b => b.innerText.replace(/\s+/g, '')).filter(t => /F/.test(t)));
  ok(fl.length === 5, '展覽館 5 層樓按鈕：' + fl.join(' '));
  await A('musList'); const L = await mb(4000); ok(!/釣魚/.test(L) && /5F 👨‍🍳 米其林大廚/.test(L), '冠軍名單沒有釣魚、5F 是米其林大廚'); await hide();
  const txt = await pg.evaluate(() => document.body.innerText); ok(!/釣魚碼頭/.test(txt), '畫面上沒有釣魚碼頭字樣');
  // 舊存檔：魚缸 2 條魚、一場已公布沒領的釣魚大賽（只有我參加 → 我跟 3 個 NPC 比）、一場還沒公布的報名、後山和寵物公園紀錄
  await db(d => { const f = Object.values(d.farms)[0]; f.coins = 1000; delete f.v3r; f.dock = {aq:[{k:'d_tilapia', cm:30}, {k:'d_marlin', cm:280}], ent:{'2026-12-23':{k:'d_marlin', cm:500, t:1}, '2026-12-30':{k:'d_mahi', cm:120, t:2}}, cl:{}, dex:{d_tilapia:30}, mus:[]};
    f.hill = {d:'2026-12-24', st:2, log:['x']}; f.pwalk = {d:'2026-12-24', n:1, pl:[], w:1}; });
  await reload(); await W(6000);
  const f = await pg.evaluate(() => { const m = window.__hf.S().my; return {coins:m.coins, v3r:m.v3r, dock:!!m.dock, hill:!!m.hill, pwalk:!!m.pwalk, leg:Object.keys(m.legacy || {}), tr:(m.trophy || []).map(t => t.e + t.r), log:(m.log || []).slice(-3)}; });
  const exp = await pg.evaluate(() => { const H = window.__hf; return null; });
  console.log(JSON.stringify(f));
  ok(f.v3r === 1 && !f.dock && !f.hill && !f.pwalk, '舊欄位搬走、只轉換一次');
  ok(['dock', 'hill', 'pwalk'].every(k => f.leg.includes(k)), '舊資料保留在 legacy');
  ok(f.tr.includes('fishing1'), '已公布沒領的釣魚大賽冠軍獎盃照發');
  ok(f.coins > 1000 + 5000, '金幣：冠軍獎金 + 魚缸的魚 + 報名退費都有進帳（' + f.coins + '）');
  const c1 = f.coins; await reload(); await W(5000); const c2 = await pg.evaluate(() => window.__hf.S().my.coins); ok(c1 === c2, '重新整理後不會再發一次（' + c1 + ' → ' + c2 + '）');
  ok(errs.length === 0, '沒有錯誤 ' + JSON.stringify(errs));
  console.log('FAILS', fails.length);   // V3.3：農場派對停辦 → 進行中的派對退還布置費和食材，工具列沒有派對按鈕
  await db(d => { const f = Object.values(d.farms)[0]; f.coins = 1000; f.wh = { ...(f.wh || {}), tomato: 0, egg: 0 }; f.party = { t0: Date.now() - 1000, end: Date.now() + 864e5, dishes: ['tomato_egg'], guests: {} }; });
  await reload(); await W(6500); await hide();
  const pf = await pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  ok(!pf.party && pf.legacy?.party && pf.coins >= 1300 && pf.wh.tomato === 3 && pf.wh.egg === 2, `舊存檔進行中的派對：退還布置費（金幣 ${pf.coins}）、食材放回倉庫（番茄 ${pf.wh.tomato}、蛋 ${pf.wh.egg}）、舊資料搬到 legacy`);
  ok(!(await pg.evaluate(() => [...document.querySelectorAll('#tools [data-act]')].some(b => /party|pjoin/.test(b.dataset.act)))), '農場工具列沒有「辦派對」按鈕');
await T.b.close(); process.exit(fails.length ? 1 : 0);
})();
