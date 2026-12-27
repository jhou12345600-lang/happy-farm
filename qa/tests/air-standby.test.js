// 飛機回到停機位待命，但上一趟還沒結算（玩家離線時送達、也降落停好了）：上線後要能自動結算、恢復待命、再出貨
// 每一次存檔都用和正式權限規則一樣的條件檢查（flNew／flPay／flEnd）：發收入和結束航班不能在同一次存檔，否則正式網站會被擋、飛機一直卡在待命
const H = require('./h.js');
(async () => {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  const T = await H.start('&date=2026-11-10&hour=10&wx=sun', { width: 1100, height: 760 }); const { pg, W, A, hide, reg, reload } = T;
  pg.on('dialog', d => d.accept());
  await reg('待命出貨'); await hide();
  await pg.evaluate(() => { const H = window.__hf, d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; let e = 0; while (H.levelOf(e).L < 30) e += 500; f.exp = e; f.coins = 3e6; f.tut = 'done'; f.wh = { ...(f.wh || {}), wheat: 600, corn: 600, egg: 300 }; localStorage.hf_local_db = JSON.stringify(d); });
  await reload(); await A('airCreate'); await W(2000); await hide(); await A('airBuy', { t: 's' }); await W(1500); await hide(); await A('airBuy', { t: 's' }); await W(1500); await hide();
  // 正式權限規則的航班條件（和 firestore.rules 的 flNew／flPay／flEnd 相同）
  const arm = () => pg.evaluate(() => { const B = window.__hf.s2.Bk, o = B.txAir; window.__bad = []; window.__saves = [];
    const flOk = (a, b, tm) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null)
      || (b && b.id && (a == null || (a.id !== b.id && a.paid === true && tm >= a.t.rd)) && b.paid === false)
      || (a && b && a.id === b.id && a.paid === false && b.paid === true && tm >= a.t.dv && Object.keys(b).every(k => k === 'paid' || JSON.stringify(a[k]) === JSON.stringify(b[k])))
      || (a && b == null && a.paid === true && tm >= a.t.rd);
    B.txAir = async (ap, uid, fn) => { let before = null; const r = await o.call(B, ap, uid, (f, a) => { before = JSON.parse(JSON.stringify(f.air?.p || {})); return fn(f, a); });
      if (!r?.abort) { const after = window.__hf.S().my.air?.p || {}; for (const k of ['p0', 'p1', 'p2']) { const a = before?.[k]?.fl, b = after[k]?.fl; if (JSON.stringify(a ?? null) !== JSON.stringify(b ?? null)) window.__saves.push(`${k}:${a ? (a.paid ? '已結算' : '未結算') : '無'}→${b ? (b.paid ? '已結算' : '未結算') : '無'}`); if (!flOk(a, b, Date.now())) window.__bad.push(`${k}：${JSON.stringify(a)?.slice(0, 60)} → ${JSON.stringify(b)?.slice(0, 60)}`); } }
      return r; }; });
  // 兩架飛機都設成：離線期間已經送達、降落、回到停機位，但還沒結算
  const seedBack = () => pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0], n = Date.now();
    for (const [i, k] of ['p0', 'p1'].entries()) f.air.p[k].fl = { id: 'flOFF' + k + n, op: 'op' + k + n, ap: f.air.ap, dest: 'tyo', cargo: { wheat: 50 }, n: 50, inc: 7000 + i, xp: 20, cost: 900, paid: false, v: 1, t: { ld: n - 7200e3, tx: n - 7000e3, to: n - 6900e3, dv: n - 3600e3, rs: n - 3300e3, la: n - 400e3, rd: n - 300e3 } };
    f.coins = 3e6; localStorage.hf_local_db = JSON.stringify(d); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); });
  await arm(); await seedBack(); await W(300);
  const c0 = 3e6;
  // 情況一：一上線就馬上按「出貨」（還沒等到背景自動結算）
  await A('airShipOpen', { k: 'p0' }); await W(1500);
  const st1 = await pg.evaluate(() => ({ title: document.querySelector('#modal').hidden ? '' : document.querySelector('#mt').textContent, toast: document.querySelector('#toast')?.innerText || '', fl: window.__hf.S().my.air.p.p0.fl }));
  ok(/出貨/.test(st1.title), `一上線就按出貨：直接打開出貨視窗（${st1.title || '沒打開'}）`);
  ok(!/還沒回來|正在結算/.test(st1.toast), `沒有出現「還沒回來待命」的提示（${st1.toast.replace(/\n/g, ' ').slice(0, 40)}）`);
  ok(st1.fl == null, 'p0 上一趟已經結算並結束，飛機恢復待命');
  await hide();
  // 情況二：等背景自動結算（p1）
  await W(9000);
  const st2 = await pg.evaluate(() => ({ fl: window.__hf.S().my.air.p.p1.fl, coins: window.__hf.S().my.coins, hist: window.__hf.S().my.air.hist?.length || 0 }));
  ok(st2.fl == null, '沒有按任何東西：背景也會自動結算、結束航班，p1 恢復待命');
  ok(st2.coins - c0 >= 7000 + 7001, `兩趟收入都有發（金幣 +${st2.coins - c0}）`);
  ok(st2.hist >= 2, '兩趟都記進航班紀錄');
  // 收入只發一次：再等一輪也不會重複
  await W(6000); const c3 = await pg.evaluate(() => window.__hf.S().my.coins); ok(c3 - st2.coins < 7000, '收入只發一次（再等一輪沒有重複發）');
  // 接著真的出貨
  await A('airShipOpen', { k: 'p0' }); await W(600); await A('airDest', { id: 'tyo' }); await W(400); await A('airAuto'); await W(400);
  await A('airGo'); await W(2500);
  const fl = await pg.evaluate(() => window.__hf.S().my.air.p.p0.fl);
  ok(fl && fl.paid === false && fl.dest === 'tyo', '待命的飛機可以再次出貨（新航班已排好）');
  // 情況三（平常的航班）：送達了、飛機還在返航 → 先發收入；回到停機位以後 → 結束航班。中間這段時間不能出貨
  await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0], n = Date.now();
    f.air.p.p1.fl = { id: 'flRET' + n, op: 'opRET' + n, ap: f.air.ap, dest: 'tyo', cargo: { corn: 40 }, n: 40, inc: 5000, xp: 20, cost: 900, paid: false, v: 1, t: { ld: n - 7200e3, tx: n - 7000e3, to: n - 6900e3, dv: n - 60e3, rs: n - 30e3, la: n + 6e3, rd: n + 14e3 } };
    localStorage.hf_local_db = JSON.stringify(d); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); });
  await W(6500); const r1 = await pg.evaluate(() => window.__hf.S().my.air.p.p1.fl);
  ok(r1 && r1.paid === true, '送達了、飛機還在返航：收入先發（航班還在）');
  await A('airShipOpen', { k: 'p1' }); await W(800); const tt = await pg.evaluate(() => document.querySelector('#toast')?.innerText || ''); await hide();
  ok(/還沒|回到停機位/.test(tt) && await pg.evaluate(() => !!window.__hf.S().my.air.p.p1.fl), `返航中按出貨：提示要等回到停機位（${tt.replace(/\n/g, ' ').slice(0, 30)}）`);
  await W(14000); ok(await pg.evaluate(() => window.__hf.S().my.air.p.p1.fl == null), '回到停機位以後：結束航班，恢復待命');
  // 情況四：💰 結清按鈕（和截圖一樣：飛機停在停機位、顯示待命中，但上一趟還沒結清）
  await pg.evaluate(() => { window.__hf.S().airBusy = true; });   // 先擋住背景自動結算，確定按鈕看得到
  await pg.evaluate(() => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0], n = Date.now(); delete f.air.p.p0.fl;
    f.air.p.p1.fl = { id: 'flBTN' + n, op: 'opBTN' + n, ap: f.air.ap, dest: 'tyo', cargo: { corn: 40 }, n: 40, inc: 6000, xp: 20, cost: 900, paid: false, v: 1, t: { ld: n - 7200e3, tx: n - 7000e3, to: n - 6900e3, dv: n - 3600e3, rs: n - 3300e3, la: n - 400e3, rd: n - 300e3 } };
    localStorage.hf_local_db = JSON.stringify(d); window.dispatchEvent(new StorageEvent('storage', { key: 'hf_local_db' })); });
  await W(800); const uid = await pg.evaluate(() => window.__hf.S().uid), cb = await pg.evaluate(() => window.__hf.S().my.coins);
  await A('airPlane', { key: uid + ':p1' }); await W(600);
  const det = await pg.evaluate(() => ({ t: document.querySelector('#mb').innerText, btn: !!document.querySelector('#mb [data-act=airPayNow]') }));
  ok(det.btn && /待命中/.test(det.t) && /還沒結清/.test(det.t) && !/可以再次出貨/.test(det.t), '飛機資訊：待命中但還沒結清 → 看得到「💰 結清」按鈕和說明');
  await pg.screenshot({ path: require('path').join(__dirname, '../screenshots/air-settle-button.jpg'), quality: 80, type: 'jpeg' });
  const same = await pg.evaluate(async () => { const b = document.querySelector('#mb [data-act=airPayNow]'); await new Promise(r => setTimeout(r, 2500)); return b.isConnected; });
  ok(same, '結清按鈕放著 2.5 秒不會被重畫換掉（點得到）');
  await pg.evaluate(() => { window.__hf.S().airBusy = false; });
  await pg.click('#mb [data-act=airPayNow]', { timeout: 5000 }).catch(e => ok(false, '按得到結清按鈕 ' + e.message.split('\n')[0])); await W(2500);
  const af = await pg.evaluate(() => ({ fl: window.__hf.S().my.air.p.p1.fl, coins: window.__hf.S().my.coins, btn: !!document.querySelector('#mb [data-act=airPayNow]'), ship: !!document.querySelector('#mb [data-act=airShipOpen]') }));
  ok(af.fl == null && af.coins - cb >= 6000, `按「結清」：收入入帳（+${af.coins - cb}）、航班結束`);
  ok(!af.btn && af.ship, '結清以後按鈕消失，可以按「📦 出貨」');
  await hide(); await A('airMine'); await W(600);
  ok(await pg.evaluate(() => !document.querySelector('#mb [data-act=airPayNow]') && document.querySelectorAll('#mb [data-act=airShipOpen]').length >= 1), '我的航空公司：沒有要結清的飛機時不顯示結清按鈕');
  await hide();
  const sv = await pg.evaluate(() => window.__saves), bad = await pg.evaluate(() => window.__bad);
  console.log('存檔順序', sv.join('、'));
  ok(!bad.length, `每一次存檔都符合正式權限規則（發收入、結束航班分開存）${bad.length ? ' ' + bad.join(' | ') : ''}`);
  ok(!T.errs.length, `沒有錯誤 ${T.errs.slice(0, 2).join(' ')}`);
  await T.b.close(); console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
