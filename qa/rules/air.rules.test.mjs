// ✈️ V3.3 好友共用機場、航班的 Firestore 權限規則測試（Firestore 模擬器，5 個獨立帳號）
// 用法：先開模擬器（java -jar cloud-firestore-emulator.jar --host=127.0.0.1 --port=8085），再跑 node qa/rules/air.rules.test.mjs
// 時間：模擬器的 request.time 是真實時間，所以測試用 Date.now() 推出各種「太早／太晚」的情況
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, setDoc, updateDoc, getDoc, deleteDoc, runTransaction } from 'firebase/firestore';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const env = await initializeTestEnvironment({ projectId: 'happy-farm-air-test', firestore: { rules: fs.readFileSync(path.join(here, '../../firestore.rules'), 'utf8'), host: '127.0.0.1', port: +(process.env.FS_PORT || 8085) } });
const fails = []; let pass = 0;
const ok = async (p, m) => { try { await p; pass++; console.log('PASS', m); } catch (e) { fails.push(m); console.log('FAIL', m, String(e.message || e).slice(0, 160)); } };
const clone = x => JSON.parse(JSON.stringify(x));
const db = u => env.authenticatedContext(u).firestore();
const U = ['ann', 'ben', 'cat', 'dan', 'eve'];   // 5 個獨立帳號
async function seed(col, id, data) { await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), col, id), data); }); }
async function stored(col, id) { let d; await env.withSecurityRulesDisabled(async c => { d = (await getDoc(doc(c.firestore(), col, id))).data(); }); return d; }
const farm = n => ({ username: n, coins: 2000000, exp: 999999, plotCount: 6, plots: [], wh: { wheat: 500 }, air: { p: {}, ops: [] } });
// 跟遊戲一樣：農場和機場在同一筆交易裡改，只送出有變的欄位
async function txAir(as, apId, fn) { const D = db(as); return runTransaction(D, async t => { const fr = doc(D, 'farms', as), fs2 = await t.get(fr), ar = apId ? doc(D, 'airports', apId) : null, as2 = ar ? await t.get(ar) : null;
  const f0 = fs2.data(), f = clone(f0), a0 = as2 && as2.exists() ? as2.data() : null, a = a0 ? clone(a0) : null; const r = fn(f, a) || {};
  const ch = Object.fromEntries(Object.keys(f).filter(k => JSON.stringify(f[k]) !== JSON.stringify(f0[k])).map(k => [k, f[k]]));
  if (r.newAp) t.set(doc(D, 'airports', r.newAp.id), r.newAp.data); else if (ar && a) { if (r.delAp) t.delete(ar); else t.set(ar, a); } if (Object.keys(ch).length) t.update(fr, ch); }); }
const T0 = () => Date.now();
const sched = (t0, oneMin = 40) => { const ld = t0, tx = ld + 90e3, to = tx + 40e3, dv = to + oneMin * 60e3, rs = dv + 300e3, la = rs + oneMin * 60e3, rd = la + 70e3; return { ld, tx, to, dv, rs, la, rd }; };
const flight = (id, t, extra = {}) => ({ id, op: 'op' + id, ap: 'AP1', dest: 'tyo', cargo: { wheat: 80 }, n: 80, inc: 9000, xp: 36, cost: 1500, t, paid: false, v: 1, ...extra });
const pubOf = (f, n) => ({ n, al: { n: n + '航空' }, p: Object.fromEntries(Object.entries(f.air.p).map(([k, p]) => [k, { t: p.t, reg: p.reg, st: p.st, fl: p.fl ? { id: p.fl.id, dest: p.fl.dest, t: p.fl.t, paid: p.fl.paid } : null }])) });

for (const u of U) await seed('farms', u, farm(u));
// ===== 建立機場、邀請、加入、拒絕、讀取權限 =====
await ok(assertSucceeds(txAir('ann', null, f => { f.coins -= 120000; f.air.ap = 'AP1'; return { newAp: { id: 'AP1', data: { name: 'ann的好友機場', owner: 'ann', members: ['ann'], invites: [], lv: 1, don: { ann: 120000 }, pub: { ann: pubOf(f, 'ann') }, at: T0(), v: 1 } } }; })), '建立機場：主人＋扣 12 萬，同一筆交易成功');
await ok(assertFails(setDoc(doc(db('ben'), 'airports', 'APX'), { name: 'x', owner: 'ann', members: ['ann'], invites: [], lv: 1, don: {}, pub: {} })), '不能幫別人建立機場（owner 不是自己）');
await ok(assertFails(setDoc(doc(db('ben'), 'airports', 'APY'), { name: 'x', owner: 'ben', members: ['ben'], invites: [], lv: 3, don: {}, pub: {} })), '建立機場不能直接是 3 級');
await ok(assertFails(getDoc(doc(db('ben'), 'airports', 'AP1'))), '非成員、沒被邀請：讀不到機場（看不到別人的航班）');
await ok(assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'airports', 'AP1'))), '沒登入：讀不到機場');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { a.invites = [...a.invites, 'ben', 'cat', 'dan', 'eve']; })), '成員可以邀請好友');
await ok(assertSucceeds(getDoc(doc(db('ben'), 'airports', 'AP1'))), '被邀請的人讀得到機場（才能決定要不要加入）');
for (const u of ['ben', 'cat', 'dan']) await ok(assertSucceeds(txAir(u, 'AP1', (f, a) => { a.members = [...a.members, u]; a.invites = a.invites.filter(x => x !== u); f.air.ap = 'AP1'; a.pub = { ...a.pub, [u]: pubOf(f, u) }; })), `${u} 接受邀請加入機場`);
await ok(assertSucceeds(txAir('eve', 'AP1', (f, a) => { a.invites = a.invites.filter(x => x !== 'eve'); })), 'eve 拒絕邀請（只把自己從邀請名單拿掉）');
await ok(assertFails(txAir('eve', 'AP1', (f, a) => { a.members = [...a.members, 'eve']; })), '拒絕以後（不在邀請名單）不能自己加入');
await seed('airports', 'AP2', { name: 'x', owner: 'ann', members: ['ann'], invites: [], lv: 1, don: {}, pub: {} });
await ok(assertFails(updateDoc(doc(db('eve'), 'airports', 'AP2'), { members: ['ann', 'eve'] })), '沒被邀請不能加入別人的機場');
const ap1 = await stored('airports', 'AP1'); await ok(Promise.resolve(JSON.stringify(ap1.members) === JSON.stringify(['ann', 'ben', 'cat', 'dan']) ? 1 : Promise.reject(new Error(JSON.stringify(ap1.members)))), '機場成員一致：ann、ben、cat、dan');
// ===== 成員只能改自己那一格 =====
await ok(assertFails(txAir('ben', 'AP1', (f, a) => { a.pub.ann.p = { p0: { t: 'l', st: 0, fl: null } }; })), '成員不能改別人的公開資料（不能把別人的飛機當自己的）');
await ok(assertFails(txAir('ben', 'AP1', (f, a) => { a.owner = 'ben'; })), '成員不能搶機場主人');
await ok(assertFails(txAir('ben', 'AP1', (f, a) => { a.name = '被改名'; })), '只有主人可以改機場名稱');
await ok(assertFails(txAir('ben', 'AP1', (f, a) => { a.lv = 3; })), '升級一次只能升一級');
await ok(assertFails(txAir('ben', 'AP1', (f, a) => { a.members = a.members.filter(x => x !== 'cat'); })), '成員不能踢掉別人');
await ok(assertFails(txAir('ben', 'AP1', (f, a) => { a.don = { ...a.don, ann: 0 }; })), '不能改別人的貢獻紀錄');
await ok(assertSucceeds(txAir('ben', 'AP1', (f, a) => { f.coins -= 350000; a.lv = 2; a.don = { ...a.don, ben: 350000 }; })), '成員出錢升級機場（升一級、記在自己的貢獻）');
// ===== 買飛機（停機位由交易分配，不重疊）=====
const buy = (u, k, t, st) => txAir(u, 'AP1', (f, a) => { f.coins -= 80000; f.air.p[k] = { t, reg: 'HF-' + u, st, fl: null }; a.pub = { ...a.pub, [u]: pubOf(f, u) }; });
await ok(assertSucceeds(buy('ann', 'p0', 's', 0)), 'ann 買小型貨機（A01）'); await ok(assertSucceeds(buy('ben', 'p0', 'm', 1)), 'ben 買中型貨機（A02）'); await ok(assertSucceeds(buy('cat', 'p0', 's', 2)), 'cat 買貨機（A03）'); await ok(assertSucceeds(buy('dan', 'p0', 's', 3)), 'dan 買貨機（A04）');
await ok(assertFails(txAir('ann', 'AP1', (f, a) => { f.air.p.p3 = { t: 's', st: 9 }; })), '每人最多 3 架（第 4 格 p3 擋下）');
// ===== 航班：伺服器時間檢查 =====
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.coins -= 1500; f.wh.wheat -= 80; f.air.p.p0.fl = flight('F1', sched(T0())); a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '出貨：扣貨、扣成本、排好航班（時間跟伺服器一致）');
await ok(assertFails(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl = flight('F2', sched(T0())); })), '同一架飛機還沒回來：不能再出一趟（不能同時飛兩個國家）');
await ok(assertFails(txAir('ben', null, f => { f.air.p.p0.fl = flight('B1', sched(T0() + 3600e3)); })), '改手機時間（出發時間在 1 小時後）擋下');
await ok(assertFails(txAir('ben', null, f => { f.air.p.p0.fl = flight('B1', sched(T0() - 3600e3)); })), '改手機時間（出發時間在 1 小時前、想直接送達）擋下');
await ok(assertFails(txAir('ben', null, f => { const t = sched(T0()); t.dv = t.to + 60e3; f.air.p.p0.fl = flight('B1', t); })), '航程太短（1 分鐘就送達）擋下');
await ok(assertFails(txAir('ben', null, f => { const t = sched(T0()); t.la = t.rs - 1; f.air.p.p0.fl = flight('B1', t); })), '時間順序錯（降落比返航早）擋下');
await ok(assertFails(txAir('ben', null, f => { f.air.p.p0.fl = flight('B1', sched(T0()), { paid: true }); })), '新航班不能一出發就標成已結算');
await ok(assertFails(txAir('ben', null, f => { f.air.p.p0.fl = flight('B1', sched(T0()), { inc: 80 * 5000 }); })), '收入超過上限（每件 3000）擋下');
await ok(assertFails(txAir('ann', null, f => { f.air.p.p0.fl.paid = true; f.coins += 9000; })), '還沒到送達時間就領收入：擋下');
await ok(assertFails(txAir('ann', null, f => { f.air.p.p0.fl = null; })), '還沒回到停機位就結束航班：擋下');
// 送達時間已過的航班（直接寫入資料庫模擬「時間到了」）
const fa = await stored('farms', 'ann'); const tPast = sched(T0() - 50 * 60e3); tPast.rd = T0() + 3600e3; fa.air.p.p0.fl = flight('F1', tPast); await seed('farms', 'ann', fa);
await ok(assertFails(txAir('ann', null, f => { f.air.p.p0.fl.paid = true; f.air.p.p0.fl.inc = 99999; f.coins += 99999; })), '結算時不能改收入金額');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl.paid = true; f.coins += 9000; a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '送達時間到了：一次發收入（paid=true）');
await ok(assertSucceeds(txAir('ann', null, f => { f.coins += 1; })), '已結算的航班保持不變時，其他存檔照常可以寫');
await ok(assertFails(txAir('ann', null, f => { f.air.p.p0.fl = flight('F3', sched(T0())); })), '已結算但飛機還在返航：不能再出貨');
await ok(assertFails(txAir('ann', null, f => { f.air.p.p0.fl = null; })), '返航中（還沒到回停機位時間）不能結束航班');
const fa2 = await stored('farms', 'ann'); fa2.air.p.p0.fl.t.la = T0() - 120e3; fa2.air.p.p0.fl.t.rd = T0() - 50e3; await seed('farms', 'ann', fa2);
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl = null; a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '降落、滑回停機位以後：結束航班，恢復待命');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl = flight('F4', sched(T0())); a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '待命以後可以再次出貨');
// 離線期間送達、也回到停機位了（上一趟還沒結算）：要先發收入、再結束航班，分兩次存；遊戲要照這個順序做，飛機才不會卡在待命
const fa3 = await stored('farms', 'ann'); Object.assign(fa3.air.p.p0.fl.t, { dv: T0() - 900e3, rs: T0() - 600e3, la: T0() - 120e3, rd: T0() - 50e3 }); await seed('farms', 'ann', fa3);
await ok(assertFails(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl = flight('F5', sched(T0())); })), '上一趟還沒結算：不能直接出下一趟');
await ok(assertFails(txAir('ann', 'AP1', (f, a) => { f.coins += 9000; f.air.p.p0.fl = null; })), '發收入和結束航班不能在同一次存檔（舊版卡住的原因）');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl.paid = true; f.coins += 9000; a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '第一次存檔：發收入');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl = null; a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '第二次存檔：結束航班，恢復待命');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.p.p0.fl = flight('F5', sched(T0())); a.pub = { ...a.pub, ann: pubOf(f, 'ann') }; })), '接著就能再出貨');
// 別人不能動我的航班
await ok(assertFails(updateDoc(doc(db('ben'), 'farms', 'ann'), { air: { p: {} } })), '好友不能改我的飛機和航班（訪客不能動 air）');
await ok(assertFails(updateDoc(doc(db('ben'), 'farms', 'ann'), { coins: 0 })), '好友不能改我的金幣');
// ===== 退出：飛機、金幣、倉庫都保留 =====
const before = await stored('farms', 'dan');
await ok(assertSucceeds(txAir('dan', 'AP1', (f, a) => { f.air.ap = null; f.air.p.p0.st = null; a.members = a.members.filter(x => x !== 'dan'); const p = { ...a.pub }; delete p.dan; a.pub = p; })), 'dan 退出機場');
const after = await stored('farms', 'dan'); await ok(Promise.resolve(after.coins === before.coins && after.air.p.p0.t === 's' && after.wh.wheat === before.wh.wheat ? 1 : Promise.reject(new Error('變了'))), '退出後：飛機、金幣、倉庫都還在');
await ok(assertFails(getDoc(doc(db('dan'), 'airports', 'AP1'))), '退出後讀不到機場的航班資料');
await ok(assertFails(deleteDoc(doc(db('ben'), 'airports', 'AP1'))), '不是主人不能刪除機場');
await ok(assertFails(deleteDoc(doc(db('ann'), 'airports', 'AP1'))), '主人在還有其他成員時不能刪除機場');
await ok(assertSucceeds(txAir('ann', 'AP1', (f, a) => { f.air.ap = null; a.members = a.members.filter(x => x !== 'ann'); a.owner = a.members[0]; const p = { ...a.pub }; delete p.ann; a.pub = p; })), '主人退出：主人換成下一位成員');
await ok(assertSucceeds(getDoc(doc(db('ben'), 'airports', 'AP1'))), '其他成員還讀得到機場');
await env.cleanup();
console.log('PASS', pass, 'FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
