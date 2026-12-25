// V3.2 第一階段：智慧農機（播種機自選數量／指定田地／整排／3D 點選／費用預覽／種子要同意才買、拖拉機深耕、挖掘機開墾、工作計畫）
// 全部用真的遊戲頁面（本機模式）操作：點按鈕、輸入數字、點田，再檢查存檔裡的金幣、種子、田地。
const H = require('./h.js');
(async () => {
  const T = await H.start('&date=2026-11-10&hour=12&wx=sun'); const { pg, W, A, hide, reg, reload } = T;
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  pg.on('dialog', d => d.accept());
  await reg('智慧農機'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'boy' })).catch(() => {}); await hide();
  const set = src => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); const f = Object.values(d.farms)[0]; new Function('f', 'now', src)(f, Date.now()); localStorage.hf_local_db = JSON.stringify(d); }, src);
  const my = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.S().my)));
  const job = () => pg.evaluate(() => JSON.parse(JSON.stringify(window.__hf.s2.mcJob || null)));
  const waitRun = async (ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms && await pg.evaluate(() => !!window.__hf.s2.mcRun)) await W(400); await W(600); };
  const fresh = async src => { await set(src); await reload(); await W(2500); await hide(); await W(500); await hide(); };
  const click = async sel => { await pg.click(sel); await W(350); };
  const goDisabled = () => pg.evaluate(() => !!document.querySelector('[data-act=mcGo]')?.disabled);
  const tradesSince = (f, t0) => (f.trade || []).filter(t => t.t >= t0);
  const cost = await pg.evaluate(() => window.__hf.CROPS.wheat.cost);
  const BASE = "f.exp = 600000; f.eco = {up:'2026-11-10'}; f.coins = 100000; f.tut = 'done'; f.plotCount = 14; f.fert = 0; f.wh.manure = 0; for (let i = 0; i < 21; i++) f.plots[i] = {s:'empty'};";

  // ===== 播種機 =====
  await fresh(BASE + "f.mc = {own:{seeder:1}}; f.seeds = {wheat:30}; f.mc.seed = 'wheat'; f.plots[3] = {s:'grow', c:'wheat', p:now, w:0, b:0, d:false, st:0, th:[], k:0, f:0};");
  await A('mcCenter'); await W(500); await click('[data-act=mcJob][data-k=seeder]');
  let J = await job(); ok(J && J.k === 'seeder' && J.sel.length === 7, `打開智慧播種機：系統自動安排 7 塊（播種機第 1 級上限 7，空田 13 塊）`);
  ok(!J.sel.includes(3), '自動安排不會選到正在長的田（案例 F）');
  await click('[data-act=mcQtyP][data-n="5"]'); J = await job(); ok(J.sel.length === 5, '按「5 塊」只選 5 塊');
  await click('[data-act=mcQtyP][data-n="1"]'); J = await job(); ok(J.sel.length === 1, '按「1 塊」只選 1 塊');
  await pg.fill('#mcQtyN', '4'); await W(400); J = await job(); ok(J.sel.length === 4, '數字欄輸入 4 → 選 4 塊');
  await pg.fill('#mcQtyN', '99'); await W(400); J = await job(); ok(J.sel.length === 7, `數字欄輸入 99 → 最多只能選機器上限 7 塊（實際 ${J.sel.length}）`);
  await click('[data-act=mcNone]'); J = await job(); ok(J.sel.length === 0 && await goDisabled(), '清除後 0 塊，「出發」按鈕不能按');
  await click('[data-act=mcRow][data-r="0"]'); J = await job(); ok(J.sel.length === 6 && J.sel.every(i => i < 7) && !J.sel.includes(3), `選第 1 排：只選這排的 6 塊空田（跳過第 4 塊正在長的）`);
  await click('[data-act=mcRow][data-r="1"]'); J = await job(); ok(J.sel.length === 7, `再選第 2 排：超過上限 7 塊只加到 7 塊（${J.sel.length}）`);
  await click('[data-act=mcRow][data-r="0"]'); J = await job(); ok(J.sel.length === 1 && J.sel[0] >= 7, '再按一次第 1 排＝取消這一排');
  await click('[data-act=mcPick][data-i="10"]'); J = await job(); ok(J.sel.includes(10), '點格子單獨選第 11 塊');
  await click('[data-act=mcPick][data-i="10"]'); J = await job(); ok(!J.sel.includes(10), '再點一次取消第 11 塊');
  const dis3 = await pg.evaluate(() => { const b = [...document.querySelectorAll('.mcc')][3 + 1]; return !document.querySelector('[data-act=mcPick][data-i="3"]'); });
  ok(dis3, '正在長的第 4 塊不能選（沒有可以點的按鈕）');
  // 3D 農地點選
  await click('[data-act=mcNone]'); await click('[data-act=mcPick3D]');
  const inPick = await pg.evaluate(() => document.getElementById('modal').hidden && !!document.getElementById('mcbar'));
  ok(inPick, '「在農場上點選」：視窗收起、下面出現選田工具列');
  for (const i of [0, 1, 2]) await pg.evaluate(i => window.__hf.clickPlot ? window.__hf.clickPlot(i) : window.__hf.act('mcPick', { i }), i);
  await W(500); J = await job(); const bar = await pg.evaluate(() => document.getElementById('mcbar')?.textContent || '');
  ok(J.sel.length === 3 && /已選 3 塊/.test(bar), `在 3D 農地點 3 塊 → 已選 3 塊（工具列：${bar.slice(0, 30)}）`);
  const hl = await pg.evaluate(() => (window.__hf.W.mcSelM || []).filter(m => m.visible).length); ok(hl === 3, `3D 場景裡 3 塊田亮起來（${hl}）`);
  await click('[data-act=mcPickDone]'); ok(await pg.evaluate(() => !document.getElementById('modal').hidden && !!document.querySelector('.mcg')), '按「完成」回到播種設定');
  // 預覽數字
  await click('[data-act=mcQtyP][data-n="5"]'); const pv = await pg.evaluate(() => [...document.querySelectorAll('.mcpv>div')].map(d => d.textContent).join('|'));
  ok(/總計支出💰20/.test(pv.replace(/\s/g, '')) && /種子袋30包（這次用5包）/.test(pv.replace(/\s/g, '')) && /不用買/.test(pv), `預覽：種子袋 30 包、這次用 5 包、不用買、燃料 4×5、總計 💰20`);
  // 案例 E：選 5 塊只播 5 塊
  J = await job(); let f0 = await my(), t0 = Date.now(); await click('[data-act=mcGo]'); await W(800); let f = await my();
  const planted = f.plots.map((p, i) => p.s === 'grow' && p.c === 'wheat' && i !== 3 ? i : -1).filter(i => i >= 0);
  ok(planted.length === 5 && planted.every(i => J.sel.includes(i)), `案例 E：選 5 塊就只播那 5 塊（${planted.join(',')}）`);
  ok(f.seeds.wheat === 25 && f0.coins - f.coins === 20, `用掉 5 包種子、燃料 💰20（${f0.coins} → ${f.coins}）`);
  ok(tradesSince(f, t0).reduce((a, t) => a + t.c, 0) === -20 && !tradesSince(f, t0).some(t => /買小麥種子/.test(t.m)), '交易紀錄只有燃料費 -20，沒有買種子');
  ok(JSON.stringify(f.plots[3]) === JSON.stringify(f0.plots[3]), '正在長的作物完全沒被動到');
  await waitRun();

  // 種子不夠：沒勾選就不買
  await fresh(BASE + "f.mc = {own:{seeder:1}}; f.seeds = {wheat:2}; f.mc.seed = 'wheat';");
  await A('mcJob', { k: 'seeder' }); await W(500); await click('[data-act=mcQtyP][data-n="5"]');
  const pv2 = (await pg.evaluate(() => document.querySelector('.mcpv').textContent)).replace(/\s/g, '');
  ok(/播種2塊小麥（選了5塊，種子只夠2塊）/.test(pv2) && /3包×💰\d+=💰\d+（沒勾選，不會買）/.test(pv2), '種子不夠：預覽寫出只播 2 塊、缺 3 包、沒勾選不會買');
  f0 = await my(); t0 = Date.now(); await click('[data-act=mcGo]'); await W(800); f = await my();
  ok(f.plots.filter(p => p.s === 'grow').length === 2 && f.seeds.wheat === 0 && f0.coins - f.coins === 8, `沒同意購買：只播 2 塊、沒買種子、只付燃料 💰8（${f0.coins - f.coins}）`);
  await waitRun();
  // 勾選自動購買
  await fresh(BASE + "f.mc = {own:{seeder:1}}; f.seeds = {wheat:2}; f.mc.seed = 'wheat';");
  await A('mcJob', { k: 'seeder' }); await W(500); await click('[data-act=mcQtyP][data-n="5"]'); await pg.check('#mcBuyOn'); await W(400);
  J = await job(); ok(J.buy === true, '勾選「自動購買不足的種子」');
  f0 = await my(); t0 = Date.now(); await click('[data-act=mcGo]'); await W(800); f = await my();
  ok(f.plots.filter(p => p.s === 'grow').length === 5 && f0.coins - f.coins === 3 * cost + 20, `同意購買：播 5 塊，買 3 包＋燃料（-${f0.coins - f.coins}，應該 -${3 * cost + 20}）`);
  await waitRun();
  // 金幣不夠
  await fresh(BASE.replace('f.coins = 100000', 'f.coins = 10') + "f.mc = {own:{seeder:1}}; f.seeds = {}; f.mc.seed = 'wheat';");
  await A('mcJob', { k: 'seeder' }); await W(500); await click('[data-act=mcQtyP][data-n="5"]'); await pg.check('#mcBuyOn'); await W(400);
  ok(await goDisabled() && /金幣不夠/.test(await pg.evaluate(() => document.querySelector('.mcpv .bad')?.textContent || '')), '金幣不夠：預覽寫「金幣不夠」，出發按鈕不能按');
  f0 = await my(); await pg.evaluate(() => window.__hf.act('mcGo')); await W(800); f = await my(); ok(f.coins === f0.coins && f.coins >= 0 && !f.plots.some(p => p.s === 'grow'), '硬按出發也不會扣錢、不會播種、金幣不會變負數');
  // 連按兩次出發
  await fresh(BASE + "f.mc = {own:{seeder:1}}; f.seeds = {wheat:30}; f.mc.seed = 'wheat';");
  await A('mcJob', { k: 'seeder' }); await W(500); await click('[data-act=mcQtyP][data-n="3"]'); f0 = await my();
  await pg.evaluate(() => { window.__hf.act('mcGo'); window.__hf.act('mcGo'); }); await W(1500); f = await my();
  ok(f.plots.filter(p => p.s === 'grow').length === 3 && f0.coins - f.coins === 12 && f.seeds.wheat === 27, `連按兩次出發：只播 3 塊、只扣一次燃料 💰12（-${f0.coins - f.coins}）`);
  await waitRun();
  // 交易時田的狀態變了：不會覆蓋
  await fresh(BASE + "f.mc = {own:{seeder:1}}; f.seeds = {wheat:30}; f.mc.seed = 'wheat';");
  await A('mcJob', { k: 'seeder' }); await W(500); await click('[data-act=mcQtyP][data-n="3"]'); J = await job();
  await set(`f.plots[${J.sel[0]}] = {s:'grow', c:'corn', p:now, w:0, b:0, d:false, st:0, th:[], k:0, f:0};`);   // 伺服器上的資料變了（例如另一台裝置剛種下去），畫面還沒更新
  await click('[data-act=mcGo]'); await W(900); f = await my(); ok(f.plots[J.sel[0]].c === 'corn' && f.plots.filter(p => p.s === 'grow' && p.c === 'wheat').length === 2, '出發前有一塊田被種了別的：交易裡再檢查，不會覆蓋那塊玉米，只播另外 2 塊');
  await waitRun();
  // 不勾施肥就不用肥料
  await fresh(BASE + "f.mc = {own:{seeder:1, fertilizer:1}}; f.seeds = {wheat:30}; f.mc.seed = 'wheat'; f.fert = 10;");
  await A('mcJob', { k: 'seeder' }); await W(500); await click('[data-act=mcQtyP][data-n="3"]'); await pg.uncheck('#mcFertOn'); await W(300); await click('[data-act=mcGo]'); await W(900); f = await my();
  ok(f.fert === 10 && f.plots.filter(p => p.s === 'grow').every(p => !p.f), '取消「同時施肥」：一包肥料都沒用');
  await waitRun();

  // ===== 拖拉機 =====
  await fresh(BASE + "f.mc = {own:{tractor:2, seeder:1}}; f.seeds = {wheat:30}; f.mc.seed = 'wheat'; for (let i = 0; i < 4; i++) f.plots[i] = {s:'dead', c:'wheat'}; f.plots[5] = {s:'grow', c:'wheat', p:now, w:0, b:0, d:false, st:0, th:[], k:0, f:0}; f.plots[6] = {s:'empty', till:2};");
  await A('mcJob', { k: 'tractor' }); await W(500); J = await job();
  const el = await pg.evaluate(() => window.__hf.S().my.plots.slice(0, 14).map((p, i) => i).filter(i => !!document.querySelector(`[data-act=mcPick][data-i="${i}"]`)));
  ok(!el.includes(5) && !el.includes(6) && el.includes(0) && el.includes(4), `拖拉機只能選枯地和還沒深耕的空地（不含正在長的第 6 塊、已深耕的第 7 塊）`);
  for (const n of [1, 3, 5]) { await click(`[data-act=mcQtyP][data-n="${n}"]`); J = await job(); ok(J.sel.length === n, `拖拉機「翻 ${n} 塊」`); }
  await click('[data-act=mcNone]'); for (const i of [0, 1, 2, 4]) await click(`[data-act=mcPick][data-i="${i}"]`);
  f0 = await my(); await click('[data-act=mcGo]'); await W(800); f = await my();
  ok([0, 1, 2].every(i => f.plots[i].s === 'empty' && f.plots[i].till === 2) && f.plots[4].till === 2 && f.plots[3].s === 'dead', '指定的 4 塊翻好、標記深耕第 2 級；沒選的枯地沒動');
  ok(f.exp - f0.exp === 3 && f0.coins - f.coins === 4 * 2, `枯地 3 塊 +3 經驗、燃料 2×4 = 💰8（-${f0.coins - f.coins}）`);
  ok(f.plots[5].s === 'grow' && f.plots[5].p === f0.plots[5].p, '正在長的作物沒被拖拉機破壞');
  await waitRun(); await W(1200);
  J = await job(); ok(J && J.k === 'seeder' && [0, 1, 2, 4].every(i => J.sel.includes(i)), `翻完地自動打開播種設定，剛翻的 4 塊已經選好（${J && J.sel}）`);
  await click('[data-act=mcGo]'); await W(800); f = await my();
  const tl = await pg.evaluate(() => { const p = window.__hf.S().my.plots[0], T = window.__hf.s2.TILL; return { tl: p.tl, want: Math.round(window.__hf.CROPS.wheat.t * 1000 / (window.__hf.SPEED || 1) * T[2]) }; });
  ok(tl.tl > 0 && Math.abs(tl.tl - tl.want) <= 1, `深耕過的田播種：成熟時間少 8%（省 ${tl.tl} ms）`);
  await waitRun();

  // ===== 挖掘機 =====
  await fresh(BASE.replace('f.plotCount = 14', 'f.plotCount = 12') + "f.mc = {own:{}};");
  let c1 = (await my()).coins; await pg.evaluate(() => window.__hf.act('buyPlot')); await W(800); f = await my();
  ok(f.plotCount === 12 && f.coins === c1 && /挖掘機/.test(await T.toast()), '沒有挖掘機不能開墾第 13 塊（不扣錢）');
  await fresh(BASE.replace('f.plotCount = 14', 'f.plotCount = 8') + "f.mc = {own:{}};");
  c1 = (await my()).coins; await pg.evaluate(() => window.__hf.act('buyPlot')); await W(900); f = await my();
  ok(f.plotCount === 9 && c1 - f.coins === 500 + 2 * 400, `第 7～12 塊照舊可以直接買（第 9 塊 💰${c1 - f.coins}）`);
  await fresh(BASE.replace('f.plotCount = 14', 'f.plotCount = 12') + "f.mc = {own:{excavator:2}}; for (let i = 0; i < 12; i++) f.plots[i] = {s:'grow', c:'wheat', p:now, w:0, b:0, d:false, st:0, th:[], k:0, f:0};");
  await A('mcJob', { k: 'excavator' }); await W(500); J = await job(); ok(J.k === 'excavator' && J.q === 3, `挖掘機第 2 級：預設開墾 3 塊（${J.q}）`);
  const hl2 = await pg.evaluate(() => (window.__hf.W.mcSelM || []).filter(m => m.visible).length); ok(hl2 === 3, '要開墾的 3 塊在 3D 場景裡標成橘色');
  f0 = await my(); t0 = Date.now(); await click('[data-act=mcGo]'); await W(700); f = await my();
  const land = [13, 14, 15].reduce((a, n) => a + 500 + (n - 7) * 400, 0);
  ok(f.plotCount === 15 && f0.coins - f.coins === land + 3 * 20, `開墾 3 塊：土地 💰${land}＋燃料 💰60（-${f0.coins - f.coins}）`);
  ok(tradesSince(f, t0).some(t => /擴建土地 ×3（挖掘機開墾）/.test(t.m) && t.c === -land), '交易紀錄：擴建土地 ×3（挖掘機開墾）');
  ok(f.plots.slice(0, 12).every((p, i) => JSON.stringify(p) === JSON.stringify(f0.plots[i])), '案例 I：原本的 12 塊田一點都沒變');
  const lockShown = await pg.evaluate(() => [12, 13, 14].map(i => window.__hf.W.plots[i].key));
  ok(lockShown.some(k => k === 'lock' || k === 'next'), `挖掘機還沒挖到的地先顯示還沒開墾（${lockShown.join(',')}）`);
  const pose = await pg.evaluate(() => { const R = window.__hf.s2.mcRun; if (!R) return null; window.__hf.s2.excAnim(R, 1.2); const a = R.m.userData.up.rotation.y; window.__hf.s2.excAnim(R, .45); const b = R.m.userData.arm.rotation.x; window.__hf.s2.excAnim(R, 1.8); return { a, b, c:R.m.userData.up.rotation.y }; });
  ok(pose && Math.abs(pose.a - Math.PI / 2) < .01 && pose.b > .3 && Math.abs(pose.c) < .01, '挖掘機動作：挖土時大臂放下、卸土時上車身轉 90°、最後復位');
  await waitRun(); f = await my();
  const keys = await pg.evaluate(() => [12, 13, 14].map(i => window.__hf.W.plots[i].key)); ok(keys.every(k => k === 'e'), `挖完以後 3 塊新地變成空地（${keys.join(',')}）`);
  // 等級不夠：停在不能開的那塊
  await fresh(BASE.replace('f.plotCount = 14', 'f.plotCount = 12').replace('f.exp = 600000', 'f.exp = 0') + "f.mc = {own:{excavator:3}};");
  await set("f.exp = " + await pg.evaluate(() => { let e = 0; while (window.__hf.levelOf(e).L < 9) e += 50; return e; })); await reload(); await W(2500); await hide();
  await A('mcJob', { k: 'excavator' }); await W(500); await pg.fill('#mcQtyN', '5'); await W(400);
  ok(await goDisabled() && /Lv\.10/.test(await pg.evaluate(() => document.querySelector('.mcpv .bad')?.textContent || '')), 'Lv.9 選開墾 5 塊：預覽寫第 15 塊要 Lv.10，不能出發');
  await pg.fill('#mcQtyN', '2'); await W(400); f0 = await my(); await click('[data-act=mcGo]'); await W(800); f = await my(); ok(f.plotCount === 14, `改成 2 塊就可以開墾（第 13、14 塊）`);
  await waitRun();

  // ===== 工作計畫 =====
  await fresh(BASE + "f.mc = {own:{tractor:1, seeder:1, harvester:1}}; f.seeds = {wheat:2}; f.mc.seed = 'wheat'; for (let i = 0; i < 2; i++) f.plots[i] = {s:'dead', c:'wheat'};");
  await A('mcPlan'); await W(600); await pg.selectOption('#mcPlanSeed', 'wheat'); await W(300); await pg.fill('#mcPlanQ', '4'); await pg.press('#mcPlanQ', 'Tab'); await W(400);
  let pp = await pg.evaluate(() => window.__hf.s2.planPreview(window.__hf.S().mcPlanE || {}));
  ok(pp.plots.length === 4 && pp.n === 2 && pp.cost === 3 * 4 + 4 * 2, `工作計畫預覽：4 塊、種子只夠 2 塊（沒勾選購買）、翻地 3×4＋播種 4×2 = 💰${pp.cost}`);
  await pg.check('#mcPlanBuy'); await W(400); pp = await pg.evaluate(() => window.__hf.s2.planPreview(window.__hf.S().mcPlanE));
  ok(pp.n === 4 && pp.cost === 12 + 16 + 2 * cost, `勾選購買：播 4 塊，多買 2 包種子（💰${pp.cost}）`);
  await click('[data-act=mcPlanSave]'); f = await my(); ok((f.mc.plans || []).length === 1 && f.mc.plans[0].buy === undefined, '儲存方案（不存「自動購買」，每次要重新勾選）');
  f0 = await my(); await click('[data-act=mcPlanGo]'); await W(800); f = await my();
  ok(f.plots.slice(0, 2).every(p => p.s === 'empty' && p.till === 1), '工作計畫 ①：拖拉機先翻地');
  await waitRun(); await W(1500); await waitRun(); f = await my();
  const pl = f.plots.map((p, i) => p.s === 'grow' && p.c === 'wheat' ? i : -1).filter(i => i >= 0);
  ok(pl.length === 4 && f.mc.job && f.mc.job.plots.length === 4 && f0.coins - f.coins === 12 + 16 + 2 * cost, `工作計畫 ②：拖拉機回來後播種機接著種 4 塊，記下進行中的計畫（共花 💰${f0.coins - f.coins}）`);
  await set("for (const i of f.mc.job.plots) f.plots[i].p = now - 9e9; f.mc.job.t = now - 9e9;"); await reload(); await W(2500); await hide();   // 時間過了很久：種下去和計畫開始的時間一起往前
  await A('mcPlan'); await W(600); ok(await pg.evaluate(() => /成熟 4 \/ 4/.test(document.getElementById('mb').textContent)), '工作計畫卡片：成熟 4 / 4 塊');
  await click('[data-act=mcPlanHarvest]'); J = await job(); ok(J && J.k === 'harvester' && J.sel.length === 4, '按「收成」打開收割機，選好成熟的 4 塊');
  await pg.evaluate(() => window.__hf.closeModal ? window.__hf.closeModal() : document.querySelector('#modal .x')?.click());
  await A('mcPlan'); await W(500); const pid = (await my()).mc.plans[0].id; await pg.evaluate(id => window.__hf.act('mcPlanDel', { id }), pid); await W(800); f = await my(); ok(!(f.mc.plans || []).length, '刪除方案');

  // ===== 相容性、手機版面 =====
  await fresh("f.exp = 600000; f.coins = 50000; f.tut = 'done'; f.plotCount = 10; delete f.mc; for (let i = 0; i < 21; i++) f.plots[i] = {s:'empty'};");
  await A('mcCenter'); await W(600); ok(await pg.evaluate(() => /挖掘機/.test(document.getElementById('mb').textContent)), '舊存檔（沒有農機資料）打開農機中心正常，看得到挖掘機');
  await set("f.mc = {own:{seeder:1}}; f.seeds = {wheat:5};"); await reload(); await W(2500); await hide(); await A('mcJob', { k: 'seeder' }); await W(600);
  const ov = await pg.evaluate(() => { const m = document.querySelector('#modal .box') || document.getElementById('mb'); return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, mw: m.scrollWidth, mc: m.clientWidth }; });
  ok(ov.sw <= ov.cw && ov.mw <= ov.mc + 1, `手機寬度 390：作業面板沒有左右超出畫面（${JSON.stringify(ov)}）`);
  ok(T.errs.length === 0, '整個測試沒有任何錯誤 ' + JSON.stringify(T.errs));
  await T.b.close(); console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
