// 物流中心貨車：出發時開出畫面、送貨途中不在畫面上、送完貨開回來停在原本的車位
const H = require('./h.js');
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  const SHOT = process.env.SHOT_DIR || '/tmp';
  for (const [vw, tag] of [[{ width: 1280, height: 720 }, '桌機'], [{ width: 390, height: 844 }, '手機']]) {
    const T = await H.start('&date=2026-11-10&hour=10&wx=sun', vw); const { pg, W, A, hide, reg, reload } = T;
    pg.on('dialog', d => d.accept());
    await reg('物流車' + (tag === '桌機' ? 'D' : 'M')); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();
    const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
    const set = src => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', 'now', src)(f, Date.now()); localStorage.hf_local_db = JSON.stringify(d); }, src);
    const E = await pg.evaluate(() => { let e = 0; while (window.__hf.levelOf(e).L < 24) e += 500; return e; });
    await set(`f.exp = ${E}; f.coins = 5e5; f.tut = 'done'; f.eco = {up:'2026-11-10'}; f.lg = {lv:3, trips:[]}; f.mc = {own:{truck:1}};`);
    await reload(); await W(2500); await hide(); await pg.evaluate(() => window.__hf.act('goLogi')); await W(2500); await hide();
    const L = await pg.evaluate(() => window.__hf.s2.lgList(window.__hf.S().my));
    await set(`for (const o of ${JSON.stringify(L)}) for (const [id, n] of Object.entries(o.need)) f.wh[id] = (f.wh[id] || 0) + n;`); await reload(); await W(2500); await hide();
    await pg.evaluate(() => window.__hf.act('goLogi')); await W(2500); await hide();

    // ---- 路線本身（依時間算的位置）
    const R = await pg.evaluate(() => {
      const H = window.__hf, s = H.s2, cm = H.W.camera, OUT = s.LG_OUT_S, IN = s.LG_IN_S, now = Date.now(), dur = 3600e3; cm.updateMatrixWorld();
      const at = (e, dock = 0) => s.lgTruckPos({ t0: now - e, dur, dock }), scr = p => { const v = new H.THREE.Vector3(p.x, 1, p.z).project(cm); return Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1; };
      const d0 = s.lgDock(0), p0 = at(0), pRev = at(1200), pEndOut = at(OUT - 150), pAway = at(OUT + 60e3), pAway2 = at(dur / 2), pInStart = at(dur - IN + 150), pDone = at(dur + 1000);
      let maxJump = 0, prev = null; for (let e = 0; e <= OUT; e += 100) { const p = at(e); if (prev) maxJump = Math.max(maxJump, Math.hypot(p.x - prev.x, p.z - prev.z)); prev = p; }
      let maxJ2 = 0; prev = null; for (let e = dur - IN; e <= dur; e += 100) { const p = at(e); if (prev && p.vis && prev.vis) maxJ2 = Math.max(maxJ2, Math.hypot(p.x - prev.x, p.z - prev.z)); prev = p; }
      const pInEnd = at(dur - 30);
      return { d0, p0, pRev, endOutOff: !scr(pEndOut), endOutX: pEndOut.x - s.LOGI_X, away: [pAway.vis, pAway2.vis, pAway.ph], inStartOff: !scr(pInStart), inEnd: [pInEnd.x - d0[0], pInEnd.z - d0[1]], done: pDone, maxJump, maxJ2, dockOn: scr({ x: d0[0], z: d0[1] }) };
    });
    ok(R.dockOn && Math.abs(R.p0.x - R.d0[0]) < .01 && R.p0.vis && R.p0.ph === 'out', `${tag}：出發那一刻貨車在車位上（車位在畫面裡）`);
    ok(R.pRev.z > R.d0[1] + .3 && R.pRev.z < 1.1 && Math.abs(R.pRev.ry - Math.PI) < 1e-6 && R.pRev.rev, `${tag}：先花 2.5 秒倒車出車位（1.2 秒時倒出 ${(R.pRev.z - R.d0[1]).toFixed(1)} 公尺，車頭還朝著倉庫）`);
    ok(R.endOutOff && R.endOutX > 60, `${tag}：出發 14 秒內開出畫面（最後在物流中心右邊 ${R.endOutX.toFixed(0)} 公尺，已經在畫面外）`);
    ok(!R.away[0] && !R.away[1] && R.away[2] === 'away', `${tag}：送貨途中貨車不在畫面上`);
    ok(R.inStartOff, `${tag}：回程從畫面外開進來`);
    ok(Math.hypot(...R.inEnd) < .6, `${tag}：快到時已經回到原本的車位旁邊（差 ${Math.hypot(...R.inEnd).toFixed(2)} 公尺）`);
    ok(R.done.vis && Math.abs(R.done.x - R.d0[0]) < .01 && Math.abs(R.done.ry - Math.PI) < 1e-6, `${tag}：送完貨停在原本的車位、車頭朝倉庫`);
    ok(R.maxJump < 2.5 && R.maxJ2 < 2.5, `${tag}：開出去、開回來都是連續移動，沒有瞬間跳位置（每 0.1 秒最多 ${Math.max(R.maxJump, R.maxJ2).toFixed(2)} 公尺）`);

    // ---- 真的出貨：看 3D 貨車真的開走
    await A('lgShip', { i: 0 }); const tShip = Date.now(); await W(1200); let f = await my();
    ok(f.lg.trips.length === 1, `${tag}：用正式流程出貨，貨車出發`);
    const truck = () => pg.evaluate(() => { const V = window.__hf.W.lgTrucks?.[0]; if (!V) return null; const p = V.m.position, cm = window.__hf.W.camera, v = p.clone().setY(1).project(cm); return { x: p.x, z: p.z, vis: V.m.visible, on: Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1, ry: V.m.rotation.y }; });
    const lblRaw = () => pg.evaluate(() => [...document.querySelectorAll('#ovl .ov')].map(e => e.innerText).filter(t => /🚚|🅿️/.test(t)).join(' | ')), lbl = lblRaw;
    const a1 = await truck(); await W(2300); const aMid = await truck(); ok(aMid && aMid.vis && aMid.on, `${tag}：剛出發時貨車在畫面裡看得到`); await W(2200); await pg.screenshot({ path: `${SHOT}/logi-${tag === '桌機' ? 'desktop' : 'mobile'}-depart.jpg`, quality: 72 });
    const a2 = await truck(), l2 = await lbl();
    ok(a1 && a2 && a2.vis && (a2.x - a1.x > 2 || a2.z - a1.z > .5), `${tag}：出發後貨車真的在動（x ${a1?.x.toFixed(1)} → ${a2?.x.toFixed(1)}）`);
    ok(/出發送貨/.test(l2), `${tag}：出發時標籤寫「出發送貨」（${l2.split('\n')[0]}）`);
    await W(Math.max(0, 15500 - (Date.now() - tShip)));
    const a3 = await truck(), l3 = await lbl();
    ok(a3 && !a3.vis, `${tag}：十幾秒後貨車開出畫面、不見了`);
    ok(/送貨中/.test(l3) && /還要/.test(l3), `${tag}：車位上顯示「送貨中、還要多久」（${l3.replace(/\n/g, ' ').slice(0, 40)}）`);

    // ---- 回程：把出發時間往前調到只剩 9 秒，看它開回來停好
    await set('for (const T of f.lg.trips) T.t0 = now - T.dur + 40000;'); await reload(); await W(2000); await hide();
    await pg.evaluate(() => window.__hf.act('goLogi')); await W(1500); await hide();
    const remMs = async () => pg.evaluate(() => { const T = window.__hf.S().my.lg.trips[0]; return T ? T.t0 + T.dur - Date.now() : -1; });
    let rm = await remMs(); ok(rm > 12000, `${tag}：回程測試開始時還沒到（剩 ${(rm / 1000).toFixed(0)} 秒）`); if (rm > 9000) await W(rm - 9000);
    const b1 = await truck(), l4 = await lbl(); await W(2500); await pg.screenshot({ path: `${SHOT}/logi-${tag === '桌機' ? 'desktop' : 'mobile'}-return.jpg`, quality: 72 });
    ok(b1 && b1.vis && /回來/.test(l4), `${tag}：快送完時貨車出現在路上往回開，標籤寫「送完貨回來了」`);
    await W(7000); const dk = await pg.evaluate(() => window.__hf.s2.lgDock(0)); const b2 = await truck(); f = await my();
    ok(b2 && b2.vis && Math.abs(b2.x - dk[0]) < .3 && Math.abs(b2.z - dk[1]) < .6 && b2.on, `${tag}：開回來停在物流區原本的車位（${b2?.x.toFixed(1)}, ${b2?.z.toFixed(1)}）`);
    await W(5000); f = await my();
    ok(f.lg.trips.length === 0 && Object.values(f.lgc.list[0].got || {}).reduce((a, b) => a + b, 0) > 0, `${tag}：到貨後交貨、貨車回到待命`);
    const l5 = await lbl(); ok(/待命/.test(l5), `${tag}：車位上的標籤變回「待命中」`);
    const errs = (T.errs || []).filter(e => !/favicon|fonts/.test(e)); ok(!errs.length, `${tag}：沒有程式錯誤 ${errs.slice(0, 2).join(' | ')}`);
    await T.b.close();
  }
  console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
