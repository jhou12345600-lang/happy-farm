// Firestore 權限規則測試（Firestore 模擬器）
// 用法：先開模擬器（java -jar cloud-firestore-emulator.jar --host=127.0.0.1 --port=8085），
//       再跑 node qa/rules/rules.test.mjs [真實存檔備份.json]
// 不帶備份檔：用程式產生的假農場測。帶備份檔：另外把每一個真實農場都拿來跑一次「訪客的正常動作」，確認沒有誤擋。
// 寫入方式和遊戲一樣：先把存檔補上預設值（normalize），改完以後只送出有變的最上層欄位（遊戲的 B.tx 也是這樣做）。
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, setDoc, updateDoc, getDoc } from 'firebase/firestore';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const env = await initializeTestEnvironment({ projectId: 'happy-farm-rules-test', firestore: { rules: fs.readFileSync(path.join(here, '../../firestore.rules'), 'utf8'), host: '127.0.0.1', port: +(process.env.FS_PORT || 8085) } });
const fails = []; let pass = 0;
const ok = async (p, m) => { try { await p; pass++; console.log('PASS', m); } catch (e) { fails.push(m); console.log('FAIL', m, String(e.message || e).slice(0, 160)); } };
const clone = x => JSON.parse(JSON.stringify(x));
// 和遊戲 normalize 一樣補預設值（只補這些規則有關的欄位）
function norm(f) { f = clone(f); f.plots ??= []; while (f.plots.length < 21) f.plots.push({ s: 'empty' }); f.fish ??= { n: 2, ponds: [] }; f.fish.ponds ??= []; while (f.fish.ponds.length < 11) f.fish.ponds.push({ s: 'empty' });
  f.fac ??= { own: {}, q: {} }; f.fac.own ??= {}; f.fac.q ??= {}; f.deco ??= {}; f.deco.inv ??= {}; f.deco.at ??= []; f.deco.likes ??= 0; f.ranch ??= { animals: [], poop: 0, pt: 0 }; f.ranch.poop ??= 0; f.friends ??= []; f.log ??= []; return f; }
const changed = (a, b) => Object.fromEntries(Object.keys(b).filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k])).map(k => [k, b[k]]));
const addLog = (f, m) => { f.log.push({ t: Date.now(), m }); if (f.log.length > 40) f.log = f.log.slice(-40); };
async function seed(uid, data) { await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'farms', uid), data); }); }
async function stored(uid) { let d; await env.withSecurityRulesDisabled(async c => { d = (await getDoc(doc(c.firestore(), 'farms', uid))).data(); }); return d; }
// as：誰在寫；mut：照遊戲的動作改資料（在補好預設值的版本上改）
async function write(as, uid, mut) { const base = norm(await stored(uid)), c = clone(base); mut(c); const ch = changed(base, c); return updateDoc(doc(env.authenticatedContext(as).firestore(), 'farms', uid), ch); }
const now = Date.now();
const grow = (c, p = now - 9e8) => ({ s: 'grow', c, p, w: 0, b: 0, d: false, st: 0, th: [], k: 0, f: 0 });
function farm(name, extra = {}) {
  return { username: name, coins: 50000, exp: 300000, plotCount: 21, friends: ['bob'], log: [], wh: {},
    plots: Array.from({ length: 21 }, (_, i) => i < 6 ? grow('wheat') : i < 9 ? grow('corn', now) : { s: 'empty' }),
    ranch: { animals: [{ k: 'cow', b: 1, p: now - 9e8, fu: now, s: 5, th: [] }, { k: 'chicken', b: 2, p: now, fu: now, s: 3 }], poop: 2, pt: 0 },
    fish: { n: 4, ponds: [{ s: 'grow', c: 'tilapia', p: now - 9e8, g: 2, st: 0, th: [], k: 0 }, ...Array.from({ length: 10 }, () => ({ s: 'empty' }))] },
    fac: { own: { mill: 1 }, q: { mill: { s: now, j: [{ r: 'flour', cut: 0, h: [] }] } }, L: 1 },
    deco: { inv: { bench: 1 }, at: [{ id: 'bench', x: 1, z: 2 }], likes: 3 },
    town: { tp: { lv: 0, got: {}, by: {} }, stall: { sl: [{ id: 'wheat', p: 30, n: 10, s: 0 }], last: 0, pend: [] }, qian: { d: '2026-12-25', r: 1 } }, ...extra };
}

// ===== 自己的農場 =====
await seed('alice', farm('alice'));
await ok(assertSucceeds(write('alice', 'alice', f => { f.coins -= 100; f.plots[10] = grow('wheat', now); })), '本人：正常播種、扣錢可以');
await ok(assertSucceeds(write('alice', 'alice', f => { f.coins += 1000000; })), '本人：一次賺 100 萬可以（大訂單獎勵）');
await ok(assertFails(write('alice', 'alice', f => { f.coins = -1; })), '本人：金幣不能變成負數');
await ok(assertFails(write('alice', 'alice', f => { f.coins += 6000000; })), '本人：一次加 600 萬擋下（直接改成天文數字）');
await ok(assertFails(write('alice', 'alice', f => { f.coins = 'lots'; })), '本人：金幣不能存成文字');
await ok(assertFails(write('alice', 'alice', f => { f.username = 'admin'; })), '本人：帳號名稱不能改');
await ok(assertFails(write('alice', 'alice', f => { f.plotCount = 30; })), '本人：土地不能超過 21 塊');
await ok(assertSucceeds(setDoc(doc(env.authenticatedContext('newbie').firestore(), 'farms', 'newbie'), { username: 'newbie', coins: 300, exp: 0, plotCount: 6, plots: [] })), '新玩家建立農場（300 金幣）可以');
await ok(assertFails(setDoc(doc(env.authenticatedContext('cheat').firestore(), 'farms', 'cheat'), { username: 'cheat', coins: 9999999, exp: 0, plotCount: 6 })), '新玩家不能一開始就填 999 萬金幣');
await ok(assertFails(setDoc(doc(env.authenticatedContext('bob').firestore(), 'farms', 'carol'), { username: 'carol', coins: 300, exp: 0, plotCount: 6 })), '不能幫別人建立農場');
await ok(assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'farms', 'alice'))), '沒登入不能讀農場');

// ===== 好友來訪：正常動作都要可以 =====
await seed('alice', farm('alice'));
await ok(assertSucceeds(write('bob', 'alice', f => { const p = f.plots[0]; p.th = [...p.th, 'bob']; p.st += 2; addLog(f, 'bob 偷走了 2 個小麥'); })), '訪客：偷菜（偷菜紀錄＋留言）可以');
await ok(assertSucceeds(write('bob', 'alice', f => { f.plots[7].w = 1; addLog(f, 'bob 放了雜草'); })), '訪客：惡作劇放雜草可以');
await ok(assertSucceeds(write('bob', 'alice', f => { f.plots[7].w = 0; addLog(f, 'bob 幫你除草'); })), '訪客：幫忙除草可以');
await ok(assertSucceeds(write('bob', 'alice', f => { const a = f.ranch.animals[0]; a.th = ['bob']; a.s--; addLog(f, 'bob 偷了牛奶'); })), '訪客：偷動物產品可以');
await ok(assertSucceeds(write('bob', 'alice', f => { f.ranch.animals[1].fu = now + 1000; f.ranch.poop--; addLog(f, 'bob 幫忙餵食、清便便'); })), '訪客：餵動物、清便便可以');
await ok(assertSucceeds(write('bob', 'alice', f => { const q = f.fish.ponds[0]; q.th = ['bob']; q.st = 1; q.g--; addLog(f, 'bob 撈魚'); })), '訪客：偷撈魚、撈垃圾可以');
await ok(assertSucceeds(write('bob', 'alice', f => { const j = f.fac.q.mill.j[0]; j.cut = 60000; j.h = ['bob']; addLog(f, 'bob 加速'); })), '訪客：幫加工廠加速可以');
await ok(assertSucceeds(write('bob', 'alice', f => { f.deco.likeBy = { bob: '2026-12-26' }; f.deco.likes++; addLog(f, 'bob 按讚'); })), '訪客：按讚可以');
await ok(assertSucceeds(write('bob', 'alice', f => { const s = f.town.stall.sl[0]; s.s = 2; f.town.stall.pend.push({ by: 'bob', id: 'wheat', n: 2, c: 60, t: now }); })), '訪客：買市集攤位的東西可以');
await ok(assertSucceeds(write('bob', 'alice', f => { f.town.tp.got.coin = 500; f.town.tp.by.bob = 500; addLog(f, 'bob 捐獻'); })), '訪客：捐獻蓋廟可以');
await ok(assertSucceeds(write('dave', 'alice', f => { f.friends.push('dave'); })), '訪客：把自己加進好友名單可以');
await ok(assertSucceeds(write('bob', 'alice', f => { f.friends = f.friends.filter(u => u !== 'bob'); })), '訪客：把自己從好友名單移除可以');

// ===== 好友來訪：破壞性動作都要擋下 =====
await seed('alice', farm('alice'));
await ok(assertFails(write('bob', 'alice', f => { f.plots[0] = { s: 'empty' }; })), '訪客：不能把別人的作物剷掉');
await ok(assertFails(write('bob', 'alice', f => { f.plots[0].c = 'grass'; })), '訪客：不能改別人的作物種類');
await ok(assertFails(write('bob', 'alice', f => { f.plots[7].p = now - 9e9; })), '訪客：不能改種下時間（讓作物馬上成熟）');
await ok(assertFails(write('bob', 'alice', f => { f.plots = f.plots.slice(0, 10); })), '訪客：不能把田變少');
await ok(assertFails(write('bob', 'alice', f => { f.ranch.animals = []; })), '訪客：不能把別人的動物刪掉');
await ok(assertFails(write('bob', 'alice', f => { f.ranch.animals[0].k = 'chicken'; })), '訪客：不能把牛換成雞');
await ok(assertFails(write('bob', 'alice', f => { f.fish.ponds[0] = { s: 'empty' }; })), '訪客：不能清空別人的魚池');
await ok(assertFails(write('bob', 'alice', f => { f.fac.own = {}; })), '訪客：不能拿走別人的加工機器');
await ok(assertFails(write('bob', 'alice', f => { f.fac.L = 3; })), '訪客：不能改別人的工廠等級');
await ok(assertFails(write('bob', 'alice', f => { f.deco.inv = {}; f.deco.at = []; })), '訪客：不能拿走別人的裝飾');
await ok(assertFails(write('bob', 'alice', f => { f.town.stall.sl[0].p = 1; })), '訪客：不能改別人攤位的價錢');
await ok(assertFails(write('bob', 'alice', f => { f.town.qian = {}; })), '訪客：不能改別人的籤');
await ok(assertFails(write('bob', 'alice', f => { f.friends.push('eve'); })), '訪客：不能把第三個人加進別人的好友名單');
await ok(assertFails(write('dave', 'alice', f => { f.friends = []; })), '訪客：不能清空別人的好友名單');
await ok(assertFails(write('bob', 'alice', f => { f.coins += 99999; })), '訪客：不能改別人的金幣');
await ok(assertFails(write('bob', 'alice', f => { f.wh = { wheat: 0 }; })), '訪客：不能動別人的倉庫');
await ok(assertFails(write('bob', 'alice', f => { f.log = Array.from({ length: 500 }, () => ({ t: 1, m: 'spam' })); })), '訪客：不能用 500 筆留言洗版');

// ===== V3.2 農業園區（建築、旗艦店）=====
await seed('alice', farm('alice', { park: { v: 1, ops: [], b: [{ id: 'b1', k: 'shop', lv: 1, c: 0, r: 5, rot: 0, sl: [{ id: 'wheat', n: 10, p: 12, s: 0 }], cash: 500, open: true }] } }));
await ok(assertSucceeds(write('alice', 'alice', f => { f.park.b[0].cash = 0; f.coins += 500; })), '本人：收旗艦店收銀台的錢可以');
await seed('alice', farm('alice', { park: { v: 1, ops: [], b: [{ id: 'b1', k: 'shop', lv: 1, c: 0, r: 5, rot: 0, sl: [{ id: 'wheat', n: 10, p: 12, s: 0 }], cash: 500, open: true }] } }));   // 重新放回有錢的收銀台
await ok(assertFails(write('bob', 'alice', f => { f.park.b[0].cash = 0; })), '訪客：不能拿走別人旗艦店收銀台的錢');
await ok(assertFails(write('bob', 'alice', f => { f.park.b = []; })), '訪客：不能拆掉別人的建築');
await ok(assertFails(write('bob', 'alice', f => { f.park.b[0].sl[0].p = 1; })), '訪客：不能改別人旗艦店的價錢');

// ===== 舊存檔（18 塊田、8 個魚池、沒有裝飾和小鎮資料）=====
const old = farm('olduser'); old.plots = old.plots.slice(0, 18); old.plotCount = 18; old.fish.ponds = old.fish.ponds.slice(0, 8); delete old.deco; delete old.town;
await seed('olduser', old);
await ok(assertSucceeds(write('bob', 'olduser', f => { const p = f.plots[0]; p.th = ['bob']; p.st = 1; addLog(f, '偷'); })), '舊存檔（18 塊田）：遊戲自動補成 21 塊空地，偷菜照樣可以');
await ok(assertSucceeds(write('bob', 'olduser', f => { const q = f.fish.ponds[0]; q.th = ['bob']; q.st = 1; })), '舊存檔（8 個魚池）：自動補成 11 個空池，偷撈魚照樣可以');
await ok(assertSucceeds(write('bob', 'olduser', f => { f.deco.likeBy = { bob: '2026-12-26' }; f.deco.likes = 1; })), '舊存檔（沒有裝飾資料）：按讚照樣可以');
await ok(assertFails(write('bob', 'olduser', f => { f.plots[19] = grow('wheat'); })), '舊存檔：補上去的田一定是空地，不能偷塞作物');

// ===== 真實存檔：每個農場都跑一次訪客正常動作（只在本機用，不放進 repo）=====
const bk = process.argv[2];
if (bk) {
  const d = JSON.parse(fs.readFileSync(bk, 'utf8')); const F = Object.entries(d.farms).map(([id, x]) => [id, x.data || x]); let n = 0;
  for (const [id, f0] of F) {
    const uid = 'real' + (n++); await seed(uid, f0); const nf = norm(f0);
    const m = nf.plots.findIndex(p => p.s === 'grow'); if (m >= 0) await ok(assertSucceeds(write('vis', uid, f => { f.plots[m].th = [...(f.plots[m].th || []), 'vis']; f.plots[m].st = (f.plots[m].st || 0) + 1; addLog(f, '偷'); })), `真實農場 ${n}：偷菜可以`);
    await ok(assertSucceeds(write('vis', uid, f => { f.deco.likeBy = { ...(f.deco.likeBy || {}), vis: '2026-12-26' }; f.deco.likes = (f.deco.likes || 0) + 1; addLog(f, '讚'); })), `真實農場 ${n}：按讚可以`);
    if (nf.ranch.animals.length) await ok(assertSucceeds(write('vis', uid, f => { f.ranch.animals[0].th = ['vis']; addLog(f, '偷牛奶'); })), `真實農場 ${n}：偷動物產品可以`);
    await ok(assertSucceeds(write('vis', uid, f => { f.friends = [...f.friends, 'vis']; })), `真實農場 ${n}：加好友可以`);
    await ok(assertFails(write('vis', uid, f => { f.plots[0] = { s: 'grow', c: 'grass', p: 1 }; })), `真實農場 ${n}：剷掉別人的田擋下`);
  }
}
await env.cleanup();
console.log(`通過 ${pass}，失敗 ${fails.length}`, fails); process.exit(fails.length ? 1 : 0);
