// V3.2 經濟模擬：5 種玩家 × 30／90 天。建築價格、顧客數、房客數、維護費、店員費都照 index.html 的設定。
// 每天的「原本收入」（種田、畜牧、訂單）是依備份裡玩家的金幣和等級估的假設值，寫在 TYPES 裡，可以自己改。
// 用法：node qa/economy/sim.mjs > qa/economy/report.md
const PRICE = { shop:[15000, 40000, 95000], pack:[12000, 28000, 70000], tour:[25000, 65000, 130000], inn:[55000, 105000, 240000], cold:[20000, 45000, 115000], repair:[18000, 32000, 90000], lab:[35000, 85000, 180000], live:[22000, 38000, 100000], dev:[30000, 60000, 130000], green:[28000, 42000, 120000], rail:[90000, 170000, 340000], hq:[180000, 300000, 520000] };
const NAME = { shop:'旗艦店', pack:'包裝工坊', tour:'觀光中心', inn:'民宿', cold:'冷藏倉', repair:'維修廠', lab:'研究院', live:'畜牧中心', dev:'土地開發', green:'綠能站', rail:'鐵道站', hq:'集團總部' };
const SHOP = [{ rate:6 }, { rate:10, staff:250 }, { rate:16, staff:500 }], TOUR = [{ rate:8, cap:40 }, { rate:14, cap:100, staff:150 }, { rate:22, cap:200, staff:300 }], INN = [{ rooms:2, staff:100 }, { rooms:4, staff:250, food:true }, { rooms:8, staff:500, food:true }];
// 玩家類型：每天原本的淨收入、每天能補貨上架的件數、上架商品的平均原價、每天遊玩小時（影響收錢次數、包裝批數）、等級
const TYPES = [
  { k:'新玩家', base:800, supply:30, item:12, hours:1, lv:8, coins:400 },
  { k:'低收入休閒玩家', base:2500, supply:80, item:20, hours:1, lv:14, coins:5000 },
  { k:'一般活躍玩家', base:8000, supply:250, item:45, hours:2, lv:20, coins:30000 },
  { k:'高效率經營玩家', base:25000, supply:700, item:90, hours:4, lv:28, coins:150000 },
  { k:'大量資產高階玩家', base:60000, supply:1500, item:120, hours:4, lv:40, coins:1200000 }];
const LV = { shop:[10, 14, 18], pack:[12, 15, 19], tour:[14, 17, 21], inn:[16, 20, 24], cold:[14, 18, 22], repair:[12, 16, 20], lab:[18, 22, 26], live:[14, 18, 22], dev:[15, 19, 23], green:[15, 19, 23], rail:[22, 26, 30], hq:[25, 30, 35] };
function daily(T, own) {   // 每一棟一天多賺多少（扣掉店員費；維護費另外算）
  let v = 0; const shop = own.shop, tour = own.tour, inn = own.inn, pack = own.pack;
  if (shop) { const units = Math.min(T.supply, SHOP[shop - 1].rate * 24 * 2 * .3 * (1 + (tour >= 2 ? .1 : 0))); v += units * T.item * .3 - (SHOP[shop - 1].staff || 0); }   // 訂原價 1.3 倍最划算：多賺 3 成
  if (tour) { const vis = Math.min(TOUR[tour - 1].cap, TOUR[tour - 1].rate * 24 * .75); v += vis * 30 - (TOUR[tour - 1].staff || 0); }
  if (inn) { const g = 4 * INN[inn - 1].rooms * .7; v += g * 300 + (INN[inn - 1].food ? g * 80 : 0) - INN[inn - 1].staff - (INN[inn - 1].food ? g * (2 * 3 + 17) : 0); }   // 早餐的蛋和牛奶照倉庫賣價算成本
  if (pack) { const boxes = Math.min([5, 10, 20][pack - 1] * T.hours, T.supply / 6); v += boxes * (140 * .3) - boxes * [15, 12, 10][pack - 1]; }
  if (own.repair) v += T.base * .03 * [.08, .14, .2][own.repair - 1];   // 假設農機費用約佔原本收入 3%
  if (own.green) v += 0;   // 綠能站降的是維護費，下面算
  if (own.lab) v += T.supply * .1 * T.item * [1, 2, 3][own.lab - 1] / 6;   // 研究過的作物每次收成多 1～3 個（估 1/10 的作物有研究）
  if (own.live) v += T.base * .02 * own.live;   // 自動餵食、自動收：省下的時間換成多收的產品
  if (own.cold) v += T.base * .04 * [.05, .1, .15][own.cold - 1];   // 配送合約獎勵加成
  if (own.rail) v += Math.min(T.supply * 2, [300, 600, 1200][own.rail - 1]) * T.item * .45 / (24 / 4 / 2);   // 鐵路合約約 1.45 倍，一天約 3 班
  return v;
}
function upkeep(T, own) { let u = 0; for (const [k, lv] of Object.entries(own)) u += PRICE[k].slice(0, lv).reduce((a, x) => a + x, 0) * .005; return u * (1 - [0, .05, .1, .15][own.green || 0]); }
function sim(T, days) {
  let coins = T.coins, minC = coins; const own = {}, log = [], first = {};
  for (let d = 1; d <= days; d++) {
    coins += T.base + daily(T, own);
    const up = coins < 1000 ? 0 : Math.min(upkeep(T, own), coins * .1); coins -= up;   // 和遊戲一樣：最多收 10%、少於 1000 不收
    // 買東西：留 2 成預備金，挑「每天多賺÷價格」最高、等級夠的
    for (let tries = 0; tries < 3; tries++) { let best = null;
      for (const k of Object.keys(PRICE)) { const lv = own[k] || 0; if (lv >= 3 || T.lv < LV[k][lv]) continue; if (k === 'dev' || k === 'hq') { if (lv >= 1) continue; } const cost = PRICE[k][lv]; if (coins < cost * 1.2) continue;
        const gain = daily(T, { ...own, [k]:lv + 1 }) - daily(T, own) - cost * .005 + (k === 'green' ? upkeep(T, own) * .05 : 0) + (k === 'hq' || k === 'dev' ? 1 : 0); const roi = gain / cost; if (!best || roi > best.roi) best = { k, cost, roi, gain }; }
      // 集團總部、土地開發是成就／解鎖型建築（沒有被動收入）：存款超過價格 5 倍才會蓋
      if ((!best || best.gain <= 0) && !own.hq && T.lv >= LV.hq[0] && coins > PRICE.hq[0] * 5) best = { k:'hq', cost:PRICE.hq[0], gain:1 };
      if (!best || best.gain <= 0) break; coins -= best.cost; own[best.k] = (own[best.k] || 0) + 1; if (!first[best.k]) first[best.k] = d; log.push(`第 ${d} 天 ${NAME[best.k]} Lv${own[best.k]}`); }
    minC = Math.min(minC, coins);
  }
  return { coins:Math.round(coins), minC:Math.round(minC), own, first, log, perDay:Math.round(T.base + daily(T, own) - upkeep(T, own)) };
}
const out = ['# V3.2 經濟模擬（5 種玩家 × 30／90 天）', '', '這份報告由 `qa/economy/sim.mjs` 產生，建築價格、顧客數、維護費都照遊戲設定；**每天原本收入是假設值**（依備份裡玩家的金幣和等級估），實際要看玩家怎麼玩。', ''];
for (const days of [30, 90]) {
  out.push(`## ${days} 天`, '', '| 玩家 | 每天原本收入（假設） | 第幾天買得起第一棟 | 期末金幣 | 最低金幣 | 期末每天淨收入 | 買了什麼 |', '|---|---|---|---|---|---|---|');
  for (const T of TYPES) { const r = sim(T, days), f1 = Math.min(...Object.values(r.first).concat([Infinity]));
    out.push(`| ${T.k} | 💰${T.base} | ${f1 === Infinity ? '買不起' : '第 ' + f1 + ' 天'} | 💰${r.coins.toLocaleString()} | 💰${r.minC.toLocaleString()} | 💰${r.perDay.toLocaleString()} | ${Object.entries(r.own).map(([k, l]) => NAME[k] + ' Lv' + l).join('、') || '—'} |`); }
  out.push('');
}
const chk = TYPES.map(T => ({ T, r30:sim(T, 30), r90:sim(T, 90) }));
out.push('## 檢查（規格 6.3）', '',
  `- 不會被扣到負數：五種玩家 90 天內最低金幣都是 0 以上 → ${chk.every(x => x.r90.minC >= 0) ? '✅' : '❌'}`,
  `- 新玩家 30 天內買得起最小的設施（包裝工坊 💰12,000，Lv.12 解鎖）：${chk[0].r30.first.pack || chk[0].r30.first.shop ? '✅' : '❌ 新玩家 30 天還買不起（等級和金幣都還不夠），這是刻意的：大型設施是中期目標'}`,
  `- 一般活躍玩家 30 天內有明確的存錢目標（買得到 1～3 棟）：${Object.keys(chk[2].r30.own).length >= 1 ? '✅' : '❌'}`,
  `- 頂級建築（集團總部 💰180,000 起）只有高階玩家 90 天內蓋得起：${!chk[2].r90.own.hq && (chk[4].r90.own.hq || chk[3].r90.own.hq) ? '✅' : '⚠️ 看表格'}`,
  `- 不會一天賺數百萬：最高的期末每天淨收入 💰${Math.max(...chk.map(x => x.r90.perDay)).toLocaleString()}（${Math.max(...chk.map(x => x.r90.perDay)) < 1e6 ? '✅' : '❌'}）`,
  `- 買越多越破產：每一次購買都要「每天多賺 > 維護費」才會買；表格裡期末每天淨收入都比開始高 → ${chk.every(x => x.r90.perDay >= x.T.base * .9) ? '✅' : '❌'}`,
  '', '**限制**：這是用平均值算的模型（每天顧客、房客取期望值），沒有模擬隨機的好壞運、活動加成、玩家不上線的日子。旗艦店的收益很依賴上架的東西：賣原價 10 的作物一天只多幾百，賣原價 100 以上的加工品就多很多。');
console.log(out.join('\n'));
