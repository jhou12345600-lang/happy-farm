// V3.3 AIR-01：物流園區（停車場、分貨中心、堆高機、調度辦公室、地磅、維修洗車、能源站、大門、司機休息站、景觀、工作人員）
const H = require('./h.js');
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  for (const [vw, tag] of [[{ width: 1280, height: 720 }, '桌機'], [{ width: 390, height: 844 }, '手機']]) {
    const T = await H.start('&date=2026-11-10&hour=10&wx=sun', vw); const { pg, W, A, hide, reg, reload } = T; pg.on('dialog', d => d.accept());
    await reg('物流園區' + (tag === '桌機' ? 'D' : 'M')); await hide(); await A('setGender', { g: 'boy' }).catch(() => {}); await hide();
    await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; let e = 0; while (window.__hf.levelOf(e).L < 24) e += 500; f.exp = e; f.coins = 5e5; f.tut = 'done'; f.eco = { up: '2026-11-10' }; f.lg = { lv: 3, trips: [] }; f.mc = { own: { truck: 1 } }; localStorage.hf_local_db = JSON.stringify(d); });
    await reload(); await W(2000); await hide(); await A('goLogi'); await W(3000); await hide();
    const st = () => pg.evaluate(() => { const F = window.__hf.W.lgFx, X = window.__hf.s2.LOGI_X; return { fk: F.fk.map(K => ({ x: K.m.position.x - X, z: K.m.position.z, fy: K.m.userData.forks.position.y, pal: K.pal.visible })), box: F.boxes[0].position.x - X, npcT: F.npcTruck ? [F.npcTruck.position.x - X, F.npcTruck.position.z, F.npcTruck.visible] : null, npc: F.npc.map(N => [N.role, N.m.position.x - X, N.m.position.z]), arm: F.arm.rotation.x }; });
    const s1 = await st(); await W(2500); const s2 = await st();
    ok(s1.fk.length >= 1 && (Math.abs(s1.fk[0].x - s2.fk[0].x) + Math.abs(s1.fk[0].z - s2.fk[0].z) + Math.abs(s1.fk[0].fy - s2.fk[0].fy)) > .2, `${tag}：堆高機在動（位置或貨叉高度有變）`);
    ok(s1.box !== s2.box, `${tag}：輸送帶上的貨箱在移動（倉庫 → 分貨中心）`);
    // 堆高機整個循環：不穿牆（一直在倉庫、分貨中心外面的作業區）、貨叉升降、有載貨的時段
    const cyc = await pg.evaluate(() => { const out = []; for (let t = 0; t < 27.5; t += .25) out.push(window.__hf.s2.fkAt ? window.__hf.s2.fkAt(t) : null); return out; });
    ok(cyc[0] && cyc.every(p => p.z > -4.4 && p.z < .2 && p.x > 13 && p.x < 26), `${tag}：堆高機一整圈都在作業區裡（不會穿過倉庫或分貨中心的牆）`);
    ok(cyc.some(p => p.carry && p.fy >= .45) && cyc.some(p => !p.carry && p.fy < .2), `${tag}：取貨時貨叉升起載著棧板、放下後空車回去`);
    ok(s1.npc.length >= (tag === '桌機' ? 6 : 6) && s1.npc.some(n => n[0] === 'guard'), `${tag}：有工作人員（裝卸工人、保全、司機、技師共 ${s1.npc.length} 位）`);
    const loaders = s1.npc.filter(n => n[0].startsWith('load')), loaders2 = s2.npc.filter(n => n[0].startsWith('load')); ok(loaders.some((n, i) => Math.abs(n[1] - loaders2[i][1]) > .1), `${tag}：裝卸工人在走動`);
    // NPC 貨車：只在停車場和西邊（不會開上玩家貨車的路段 x > -10）
    const np = await pg.evaluate(async () => { const out = []; for (let i = 0; i < 12; i++) { await new Promise(r => setTimeout(r, 400)); const m = window.__hf.W.lgFx.npcTruck; if (m) out.push([m.position.x - window.__hf.s2.LOGI_X, m.position.z, m.visible]); } return out; });
    ok(!np.length || np.every(([x, , v]) => !v || x < -10), `${tag}：背景 NPC 貨車只在停車場、西邊車道活動（不會撞到玩家的貨車，也不會產生任何交易）`);
    // 大門柵欄：玩家貨車經過時升起；地磅：貨車在磅台上顯示重量
    const L = await pg.evaluate(() => window.__hf.s2.lgList(window.__hf.S().my)); await pg.evaluate(L => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; for (const o of L) for (const [id, n] of Object.entries(o.need)) f.wh[id] = (f.wh[id] || 0) + n; localStorage.hf_local_db = JSON.stringify(d); }, L);
    await reload(); await W(1500); await hide(); await A('goLogi'); await W(2500); await hide(); await A('lgShip', { i: 0 }); const t0 = Date.now();
    let armUp = 0, scale = 0; for (let i = 0; i < 30; i++) { await W(400); const r = await pg.evaluate(() => [window.__hf.W.lgFx.arm.rotation.x, window.__hf.W.lgScaleTx?.[1]?.visible]); if (r[0] < -.6) armUp = 1; if (r[1]) scale = 1; if (Date.now() - t0 > 15000) break; }
    ok(armUp, `${tag}：玩家貨車開到大門時，柵欄自動升起`);
    ok(scale, `${tag}：貨車經過地磅時顯示重量「放行」`);
    const trip = (await pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my.lg.trips)))); ok(trip.length === 1, `${tag}：原本的貨車配送照常（出貨成功、在路上）`);
    // 調度辦公室、往機場入口
    await A('lgOffice'); await W(500); const off = await pg.evaluate(() => document.querySelector('#mb')?.innerText || '');
    ok(/車位/.test(off) && /今天完成配送/.test(off) && /航空貨運/.test(off) && /燃料/.test(off), `${tag}：調度辦公室顯示車隊狀態、今日配送、燃料成本、航空貨運入口`); await hide();
    ok(await pg.evaluate(() => { let n = 0; window.__hf.W.scene.traverse(o => { if (o.userData?.hit?.act === 'goAir') n++; }); return n > 0; }), `${tag}：E 區有「往國際航空貨運機場」的入口牌（點了會去機場）`);
    // 夜間路燈、效能
    const lit = await pg.evaluate(() => { let n = 0; window.__hf.W.scene.traverse(o => { if (o.isMesh && o.material === window.__hf.W.lampMat) n++; }); return n; }); ok(lit >= 15, `${tag}：路燈使用夜間會亮的燈泡材質（${lit} 個）`);
    const calls = await pg.evaluate(() => window.__hf.W.renderer.info.render.calls); ok(calls < 400, `${tag}：物流園區 draw calls ${calls}`);
    await A('pkView'); await W(1500); await pg.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/logi-park-${tag === '桌機' ? 'desktop' : 'mobile'}.jpg`, quality: 72 });
    ok(!T.errs.length, `${tag}：沒有程式錯誤 ${T.errs.slice(0, 2).join(' | ')}`);
    await T.b.close();
  }
  console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
