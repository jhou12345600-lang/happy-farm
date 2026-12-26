// 農業園區修正：園區加大（往左多 14 欄），12 棟建築不用開發土地也蓋得下；原本的座標不變；鏡頭可以拖曳移動、全景看到整個園區
const H = require('./h.js');
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  const ORDER = ['hq', 'inn', 'rail', 'tour', 'cold', 'lab', 'pack', 'repair', 'live', 'green', 'dev'];
  for (const [vw, tag] of [[{ width: 1280, height: 720 }, '桌機'], [{ width: 390, height: 844 }, '手機']]) {
    const T = await H.start('&date=2026-11-10&hour=10&wx=sun', vw); const { pg, W, A, hide, reg, reload } = T;
    pg.on('dialog', d => d.accept());
    await reg('園區修正' + (tag === '桌機' ? 'D' : 'M')); await hide();
    const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
    const E = await pg.evaluate(() => { let e = 0; while (window.__hf.levelOf(e).L < 35) e += 500; return e; });
    // 舊存檔：已經在第 13 欄蓋了旗艦店（原本的座標系統）
    await pg.evaluate(E => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; f.exp = E; f.coins = 3e6; f.tut = 'done'; f.eco = { up: '2026-11-10' }; f.mc = { own: { excavator: 1 } };
      delete f.park; localStorage.hf_local_db = JSON.stringify(d); }, E);
    await reload(); await W(2500); await hide(); await A('goAgri'); await W(3000); await hide();
    await A('pkStart', { k: 'shop' }); await W(700); await pg.evaluate(() => window.__hf.act('pkConfirm')); await W(1200); await hide();
    await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; const b = f.park.b.find(b => b.k === 'shop'); b.id = 'old1'; b.c = 13; b.r = 5; b.rot = 0; localStorage.hf_local_db = JSON.stringify(d); });
    await reload(); await W(2500); await hide(); await A('goAgri'); await W(3000); await hide();
    const g0 = await pg.evaluate(() => { const H = window.__hf, s = H.s2, [x, z] = s.pkXZ(13, 5); return { x, z, PX: s.PARK_X, chk: s.pkCheck('shop', 13, 5, 0, 'old1'), out: s.pkCheck('pack', -15, 4, 0), road: s.pkCheck('pack', -1, 4, 0), road2: s.pkCheck('pack', -8, 4, 0), left: s.pkCheck('pack', -14, 5, 0), scene: H.S().scene }; });
    ok(g0.scene === 'park', `${tag}：進得去農業園區`);
    ok(Math.abs(g0.x - (g0.PX + (13 - 8 + .5) * 4)) < 1e-6 && Math.abs(g0.z - (5 - 4 + .5) * 4) < 1e-6 && g0.chk === '', `${tag}：舊存檔第 13 欄的旗艦店位置完全不變，而且還是合法位置`);
    ok(g0.out === '超出園區範圍' && /道路/.test(g0.road) && /道路/.test(g0.road2) && g0.left === '', `${tag}：新加的左邊 14 欄可以蓋（第 -14 欄）、第 -1、-8 欄是新道路、第 -15 欄超出範圍`);
    // 用真的建設流程（建設中心 → 自動找位置 → 確認）把其他 11 棟一棟一棟蓋起來
    ok((await my()).park.b.find(b => b.id === 'old1')?.c === 13, `${tag}：舊存檔的旗艦店讀得進來`);
    const c0 = (await my()).coins; let cost = 0; const miss = [];
    for (const k of ORDER) { await A('pkStart', { k }); await W(700); const P = await pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.s2.bld || null)));
      if (!P) { miss.push(k + '(沒有位置)'); await pg.evaluate(() => window.__hf.closeModal()); continue; }
      await pg.evaluate(() => window.__hf.act('pkConfirm')); await W(900); await hide();
      const f = await my(); if (f.park.b.some(b => b.k === k)) cost += await pg.evaluate(k => window.__hf.s2.BLD ? window.__hf.s2.BLD[k].c[0] : 0, k); else miss.push(k); }
    const f1 = await my();
    ok(f1.park.b.length === 12 && !miss.length, `${tag}：沒有開發土地，12 棟全部蓋得下（${f1.park.b.length} 棟${miss.length ? '，沒蓋到：' + miss.join('、') : ''}）`);
    ok(f1.park.b.every(b => b.r >= 3), `${tag}：全部蓋在已開發的土地上（沒有用到待開發的前 3 排）`);
    const bc = await pg.evaluate(() => !!window.__hf.s2.BLD);
    if (bc) ok(c0 - f1.coins === cost, `${tag}：扣的金幣剛好等於 11 棟的價錢（${c0 - f1.coins} / ${cost}）`);
    // 鏡頭
    const cam = await pg.evaluate(() => { const C = window.__hf.W.controls, T3 = window.__hf.THREE; return { pan: C.enablePan, max: C.maxDistance, left: C.mouseButtons.LEFT === T3.MOUSE.PAN, one: C.touches.ONE === T3.TOUCH.PAN }; });
    ok(cam.pan && cam.max >= 120 && cam.left && cam.one, `${tag}：園區裡可以拖曳移動畫面（左鍵／單指）、可以拉遠到 ${cam.max} 公尺`);
    await pg.setViewportSize(tag === '桌機' ? { width: 700, height: 900 } : { width: 844, height: 390 }); await W(1500); await pg.setViewportSize(vw); await W(1500);
    const cam2 = await pg.evaluate(() => { const C = window.__hf.W.controls, T3 = window.__hf.THREE; return { pan: C.enablePan, max: C.maxDistance, left: C.mouseButtons.LEFT === T3.MOUSE.PAN }; });
    ok(cam2.pan && cam2.max === cam.max && cam2.left, `${tag}：手機轉方向（畫面重新設定鏡頭）後，園區的拖曳和最遠距離還在（${cam2.max} 公尺）`);
    const inView = () => pg.evaluate(() => { const H = window.__hf, T3 = H.THREE, cm = H.W.camera, f = H.S().my; cm.updateMatrixWorld(); let n = 0; const st = document.getElementById('stage').getBoundingClientRect(), hud = Math.max(...[...document.querySelectorAll('#stage > *')].filter(e => e.id !== 'hint' && e.id !== 'tip' && getComputedStyle(e).position === 'absolute' && e.getBoundingClientRect().top - st.top < 30 && e.getBoundingClientRect().height < st.height * .4).map(e => e.getBoundingClientRect().bottom - st.top), 0), TOP = 1 - 2 * hud / st.height;   // 不能被上方的按鈕列蓋住
      for (const b of f.park.b) { const F = H.s2.pkFoot(b.k, b.c, b.r, b.rot); for (const [c, r] of [[b.c, b.r], [b.c + F.w - 1, b.r + F.d - 1]]) { const [x, z] = H.s2.pkXZ(c, r); const v = new T3.Vector3(x, 0, z).project(cm); if (Math.abs(v.x) <= .97 && v.y <= TOP && v.y >= -.97) n++; } }
      return { n, all: f.park.b.length * 2, d: +cm.position.distanceTo(H.W.controls.target).toFixed(1) }; });
    await A('pkView'); await W(1500); await hide(); const v1 = await inView();
    ok(v1.n === v1.all, `${tag}：按「全景」看得到全部 12 棟（${v1.n / 2} / ${v1.all / 2} 棟的兩個角都在畫面裡、沒被上方按鈕擋住，鏡頭距離 ${v1.d}）`);
    await pg.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/park-fix-${tag === '桌機' ? 'desktop' : 'mobile'}-overview.jpg`, quality: 72 });
    ok(/近看/.test(await pg.evaluate(() => document.querySelector('[data-act=pkView]')?.textContent || '')), `${tag}：全景時按鈕變成「近看」`);
    const fogA = await pg.evaluate(() => window.__hf.W.scene.fog.far);
    await A('pkView'); await W(1500); const v2 = await inView(); const fogB = await pg.evaluate(() => [window.__hf.W.scene.fog.near, window.__hf.W.scene.fog.far]);
    ok(fogA >= 400 && fogB[0] === 80 && fogB[1] === 230, `${tag}：全景時霧推遠（${fogA}），回近看恢復（${fogB.join('～')}）`);
    ok(v2.d < v1.d, `${tag}：再按一次回到近看（距離 ${v1.d} → ${v2.d}）`);
    // ◀ ▶ 左右移動
    const tx = () => pg.evaluate(() => window.__hf.W.controls.target.x);
    const vis = () => pg.evaluate(() => ['pkL', 'pkR'].map(id => { const e = document.getElementById(id), r = e.getBoundingClientRect(); return !e.hidden && r.width > 0 && getComputedStyle(e).display !== 'none'; }));
    const cornerIn = c => pg.evaluate(c => { const H = window.__hf, cm = H.W.camera; cm.updateMatrixWorld(); const [x, z] = H.s2.pkXZ(c, 5); const v = new H.THREE.Vector3(x, 0, z).project(cm); return Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1; }, c);
    ok((await vis()).every(Boolean), `${tag}：園區畫面左右兩邊有 ◀ ▶ 按鈕`);
    const hold = async (id, ms) => { const b = await pg.$('#' + id).then(e => e.boundingBox()); await pg.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await pg.mouse.down(); await W(ms); await pg.mouse.up(); await W(300); };
    await hold('pkL', 6000); const lx = await tx(), ld = await pg.evaluate(() => document.getElementById('pkL').disabled);
    await pg.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/park-fix-${tag === '桌機' ? 'desktop' : 'mobile'}-left.jpg`, quality: 72 });
    ok(await cornerIn(-14) && ld && lx >= -1552 - .1, `${tag}：按住 ◀ 一直往左，可以看到最左邊（第 -14 欄在畫面裡），到底時 ◀ 變淡（x=${lx.toFixed(0)}）`);
    await hold('pkR', 8000); const rx = await tx(), rd = await pg.evaluate(() => document.getElementById('pkR').disabled);
    await pg.screenshot({ path: `${process.env.SHOT_DIR || '/tmp'}/park-fix-${tag === '桌機' ? 'desktop' : 'mobile'}-right.jpg`, quality: 72 });
    ok(await cornerIn(15) && rd && rx <= -1424 + .1 && rx > lx, `${tag}：按住 ▶ 一直往右，可以看到最右邊（第 15 欄在畫面裡），到底時 ▶ 變淡（x=${rx.toFixed(0)}，可以移動 ${(rx - lx).toFixed(0)} 公尺）`);
    const span = rx - lx, step = Math.min(24, span);
    let x0 = await tx(); await pg.click('#pkL'); await W(900); let x1 = await tx();
    ok(Math.abs((x0 - x1) - step) < 1.5, `${tag}：點一下 ◀ 移一段（${(x0 - x1).toFixed(1)} 公尺，最多 24）`);
    await hold('pkL', 6000); x0 = await tx(); await pg.click('#pkR'); await W(900); x1 = await tx();
    ok(Math.abs((x1 - x0) - step) < 1.5, `${tag}：點一下 ▶ 移一段（${(x1 - x0).toFixed(1)} 公尺）`);
    await hold('pkR', 8000); x0 = await tx(); await hold('pkL', 1200); x1 = await tx();
    ok(x0 - x1 > Math.min(20, span) * .8, `${tag}：按住 ◀ 會一直移動（1.2 秒移了 ${(x0 - x1).toFixed(1)} 公尺）`);
    if (tag === '桌機') { await hold('pkR', 3000); x0 = await tx(); await pg.keyboard.down('ArrowLeft'); await W(1000); await pg.keyboard.up('ArrowLeft'); await W(300); ok(x0 - await tx() > Math.min(15, span * .7), `${tag}：鍵盤 ← 也可以左右移動`); }
    const before = (await my()).park.b.length; ok(before === 12, `${tag}：按 ◀ ▶ 不會誤點到建築或放置（建築數 ${before}）`);
    await pg.evaluate(() => { const C = window.__hf.W.controls; C.target.x = -5000; C.target.z = 400; }); await W(600);
    const tg = await pg.evaluate(() => { const t = window.__hf.W.controls.target; return { x: t.x, z: t.z }; });
    ok(tg.x > -1560 && tg.x < -1420 && Math.abs(tg.z) < 30, `${tag}：鏡頭拖不出園區（被拉回 x=${tg.x.toFixed(0)}, z=${tg.z.toFixed(0)}）`);
    await A('leaveP'); await W(2500); await hide();
    const back = await pg.evaluate(() => { const C = window.__hf.W.controls, T3 = window.__hf.THREE; return { scene: window.__hf.S().scene, pan: C.enablePan, max: C.maxDistance, left: C.mouseButtons.LEFT === T3.MOUSE.ROTATE }; });
    ok(!(await vis()).some(Boolean), `${tag}：離開園區 ◀ ▶ 按鈕就不見`);
    ok(back.scene !== 'park' && !back.pan && back.max === 36 && back.left, `${tag}：離開園區，鏡頭操作恢復原本（旋轉、最遠 36 公尺）`);
    await reload(); await W(2500); await hide(); const f2 = await my();
    ok(f2.park.b.length === 12 && f2.park.b.find(b => b.id === 'old1')?.c === 13, `${tag}：重新整理後 12 棟都還在，舊的旗艦店沒被移動`);
    const errs = (T.errs || []).filter(e => !/favicon|fonts/.test(e)); ok(!errs.length, `${tag}：沒有程式錯誤 ${errs.slice(0, 2).join(' | ')}`);
    await T.b.close();
  }
  console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
