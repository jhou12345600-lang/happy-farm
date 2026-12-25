// 多裝置／斷線：用 Firestore 模擬器＋正式的權限規則，兩個「裝置」（各自的 Firestore 用戶端）同時對同一個農場做交易。
// 交易寫法和遊戲的 B.tx 一樣：runTransaction 讀最新資料 → 檢查 → 只送出有變的最上層欄位；衝突時 Firestore 會用最新資料重跑。
// 用法：node qa/rules/multi.test.mjs（模擬器要先開在 127.0.0.1:8085）
import { initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, runTransaction } from 'firebase/firestore';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const env = await initializeTestEnvironment({ projectId: 'happy-farm-multi', firestore: { rules: fs.readFileSync(process.env.RULES || path.join(here, '../../firestore.rules'), 'utf8'), host: '127.0.0.1', port: +(process.env.FS_PORT || 8085) } });
const fails = []; let pass = 0; const ok = (c, m) => { if (c) pass++; else fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
const clone = x => JSON.parse(JSON.stringify(x));
const dev = () => env.authenticatedContext('alice').firestore();   // 每呼叫一次＝一台新的裝置
async function tx(db, fn) { return runTransaction(db, async t => { const ref = doc(db, 'farms', 'alice'), s = await t.get(ref), base = s.data(), c = clone(base), r = fn(c) || {}; if (r.abort) return r;
  const ch = {}; for (const k of Object.keys(c)) if (JSON.stringify(c[k]) !== JSON.stringify(base[k])) ch[k] = c[k]; if (Object.keys(ch).length) t.update(ref, ch); return r; }); }
const ab = msg => ({ abort: 1, msg });
async function seed(extra = {}) { await env.withSecurityRulesDisabled(async c => setDoc(doc(c.firestore(), 'farms', 'alice'), { username: 'alice', coins: 200000, exp: 9e6, plotCount: 21, wh: { wheat: 100 }, trade: [], park: { v: 1, ops: [], b: [] }, ...extra })); }
async function read() { let d; await env.withSecurityRulesDisabled(async c => { d = (await getDoc(doc(c.firestore(), 'farms', 'alice'))).data(); }); return d; }
// 和遊戲一樣的交易內容（index.html 的 pkConfirm／pkUpgrade／旗艦店收錢）
const place = op => f => { const K = f.park; if (K.ops.includes(op)) return ab('這棟已經蓋好了'); if (K.b.some(b => b.k === 'shop')) return ab('已經有了'); if (f.coins < 15000) return ab('金幣不夠'); f.coins -= 15000; K.b.push({ id: 'b' + op, k: 'shop', lv: 1, c: 0, r: 5, rot: 0, sl: [], cash: 0 }); K.ops = [...K.ops, op].slice(-20); f.trade.push({ m: '蓋農場品牌旗艦店', c: -15000 }); return {}; };
const upgrade = lv0 => f => { const b = f.park.b[0]; if (b.lv !== lv0) return ab('等級已經變了'); const cost = [15000, 40000, 95000][lv0]; if (f.coins < cost) return ab('金幣不夠'); f.coins -= cost; b.lv = lv0 + 1; f.trade.push({ m: '升級', c: -cost }); return {}; };
const collect = f => { const b = f.park.b[0], c = b.cash || 0; if (!c) return ab('收銀台沒有錢'); b.cash = 0; f.coins += c; f.trade.push({ m: '旗艦店賣東西的營收', c }); return { c }; };
const list = f => { if ((f.wh.wheat || 0) < 60) return ab('倉庫裡不夠'); f.wh.wheat -= 60; f.park.b[0].sl.push({ id: 'wheat', n: 60, p: 12, s: 0 }); return {}; };

// 案例 B＋C：同一個操作送兩次（連按、或斷線後重送）→ 只蓋一棟、只扣一次
await seed(); const A = dev();
const r1 = await tx(A, place('op1')), r2 = await tx(A, place('op1')); let f = await read();
ok(!r1.abort && r2.abort && f.park.b.length === 1 && f.coins === 185000, '案例 C：蓋好後斷線重送同一個操作，不會重複蓋、不會重複扣錢');
// 兩台裝置同時蓋（不同操作編號）
await seed(); const [p1, p2] = await Promise.all([tx(dev(), place('x1')), tx(dev(), place('x2'))]); f = await read();
ok(f.park.b.length === 1 && f.coins === 185000 && [p1, p2].filter(r => r.abort).length === 1, '兩台裝置同時按蓋旗艦店：只蓋 1 棟、只扣 💰15000');
// 案例 D：兩台裝置同時升級
await seed({ park: { v: 1, ops: [], b: [{ id: 'b1', k: 'shop', lv: 1, c: 0, r: 5, rot: 0, sl: [], cash: 0 }] } });
const ups = await Promise.all([tx(dev(), upgrade(1)), tx(dev(), upgrade(1)), tx(dev(), upgrade(1))]); f = await read();
ok(f.park.b[0].lv === 2 && f.coins === 160000 && ups.filter(r => r.abort).length === 2, '案例 D：三台裝置同時升級，只升 1 級、只扣 💰40000，其他兩台被拒絕');
// 兩台裝置同時收錢
await seed({ park: { v: 1, ops: [], b: [{ id: 'b1', k: 'shop', lv: 1, c: 0, r: 5, rot: 0, sl: [], cash: 777 }] } });
const cs = await Promise.all([tx(dev(), collect), tx(dev(), collect)]); f = await read();
ok(f.coins === 200777 && f.park.b[0].cash === 0 && cs.filter(r => !r.abort).length === 1, '兩台裝置同時收旗艦店的錢：只收到一次 💰777');
// 兩台裝置同時上架同一批貨（倉庫只夠一次）
await seed({ wh: { wheat: 100 }, park: { v: 1, ops: [], b: [{ id: 'b1', k: 'shop', lv: 1, c: 0, r: 5, rot: 0, sl: [], cash: 0 }] } });
await Promise.all([tx(dev(), list), tx(dev(), list)]); f = await read();
ok(f.wh.wheat === 40 && f.park.b[0].sl.length === 1, '兩台裝置同時上架 60 件（倉庫只有 100）：只上架一次，倉庫不會變負數');
// 規則：就算用戶端被改過，金幣也不能變負數
await seed(); let denied = false; try { await tx(dev(), f2 => { f2.coins = -5; return {}; }); } catch (e) { denied = /PERMISSION_DENIED/.test(String(e)); }
ok(denied && (await read()).coins === 200000, '被改過的用戶端想把金幣寫成負數：伺服器的規則擋下');
await env.cleanup(); console.log(`通過 ${pass}，失敗 ${fails.length}`, fails); process.exit(fails.length ? 1 : 0);
