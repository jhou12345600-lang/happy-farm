#!/usr/bin/env node
/*
 * 改版前後效能比較（8.12 表格）：讀 qa/performance/before-*.json、after-*.json → qa/performance/report.md
 * 用法：node tools/perf-compare.mjs
 * 只用量測檔裡的數字；沒量到的一律寫「未驗證」。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'qa/performance');
// 用法：node tools/perf-compare.mjs [--before before] [--after after] [--out report.md] [--title 標題]
const ARG = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, A) => (x.startsWith('--') ? a.push([x.slice(2), A[i + 1]]) : 0, a), [])), BL = ARG.before || 'before', AL = ARG.after || 'after', OUT = ARG.out || 'report.md';
const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch { return null; } };
const PROF = ['desktop-high', 'mobile-std', 'mobile-save'], NAME = { 'desktop-high': '桌機高畫質（1920×1080）', 'mobile-std': '手機標準畫質（390×844，DPR 2）', 'mobile-save': '手機省電畫質（390×844，DPR 2）' };
const FPS_T = { 'desktop-high': [60, 45, 20], 'mobile-std': [30, 24, 40], 'mobile-save': [24, 20, 42] };   // 平均 FPS、1% Low、P95 畫格（ms）
let md = `# ${ARG.title || '效能量測報告（改版前 vs 改版後）'}\n\n比較：\`${BL}\` → \`${AL}\`\n\n產生時間：${new Date().toISOString()}\n\n`;
md += `**量測環境限制（請先看）**：這些數字是在沒有 GPU 的雲端容器裡，用 headless Chromium＋SwiftShader（軟體繪圖）量的。\n`;
md += `- **Draw Calls、三角形、幾何／貼圖數量** 跟裝置無關，可以直接對照第八部分的預算判定。\n`;
md += `- **FPS、畫格時間** 是用 CPU 模擬 GPU 畫出來的，只能拿來比「改版前後」，**不能當成任何桌機或手機的成績**；對預算一律寫「未驗證」。\n`;
md += `- 網路是本機伺服器，沒有模擬 30／10 Mbps，所以載入時間也只能前後比較；沒有 Firebase 登入時間（用本機模式）。\n- 每個場景跑 3 次（省電模式 1 次），每次 5 秒（規範要求 60 秒、15 分鐘、30 分鐘的長時間測試，要在實機上做，這次**沒有做**）。\n\n`;
for (const p of PROF) {
  const B = rd(`${BL}-${p}.json`), A = rd(`${AL}-${p}.json`), BM = BL === 'before' ? rd(`before-market-${p}.json`) : null; if (!B && !A) continue;
  const bud = (A || B).budget, scen = new Map();
  for (const s of B?.scenes || []) scen.set(s.id, { b: s });
  for (const s of BM?.scenes || []) scen.set(s.id, { ...(scen.get(s.id) || {}), b: s, bFix: 1 });
  if (BL === 'before' && !BM && scen.has('SCN-MARKET')) scen.set('SCN-MARKET', { ...scen.get('SCN-MARKET'), b: null, bBad: 1 });   // 改版前那次是週四，夜市沒開，量到的其實是農場 → 不採用
  for (const s of A?.scenes || []) scen.set(s.id, { ...(scen.get(s.id) || {}), a: s });
  md += `## ${NAME[p]}\n\n預算：Draw Calls ≤ ${bud.calls}、三角形 ≤ ${bud.tris.toLocaleString()}\n\n| 場景 | Draw Calls 前 → 後 | 三角形 前 → 後 | 預算 | 幾何數 前 → 後 | JS Heap MB 前 → 後 | FPS（軟體）前 → 後 | P95 ms（軟體）前 → 後 |\n|---|---|---|---|---|---|---|---|\n`;
  for (const [id, { a, b, bFix, bBad }] of scen) {
    const ok = a ? (a.drawCalls <= bud.calls && a.triangles <= bud.tris ? '✅ 符合' : `❌ ${a.drawCalls > bud.calls ? 'Draw Calls 超標' : ''}${a.triangles > bud.tris ? ' 三角形超標' : ''}`) : BL === 'before' ? '（已移除）' : '（這次沒有重量）';
    md += `| ${id}${bFix ? '¹' : bBad ? '²' : ''} | ${b?.drawCalls ?? '—'} → ${a?.drawCalls ?? (BL === 'before' ? '已移除' : '沒量')} | ${b?.triangles?.toLocaleString() ?? '—'} → ${a?.triangles?.toLocaleString() ?? '—'} | ${ok} | ${b?.geometries ?? '—'} → ${a?.geometries ?? '—'} | ${b?.jsHeapMB ?? '—'} → ${a?.jsHeapMB ?? '—'} | ${b?.avgFps ?? '—'} → ${a?.avgFps ?? '—'} | ${b?.p95FrameMs ?? '—'} → ${a?.p95FrameMs ?? '—'} |\n`;
  }
  const S = (J, k) => J?.scenes?.length ? Math.max(...J.scenes.filter(s => !(s.id === 'SCN-MARKET' && J === B && !BM)).map(s => s[k] ?? 0)) : null, Lo = J => J?.scenes?.length ? Math.round(J.scenes.reduce((a, s) => a + s.registerToPlayableMs, 0) / J.scenes.length) : null;
  const [tf, tl, tp] = FPS_T[p];
  md += `\n**8.12 驗收表（${NAME[p]}）**\n\n| 項目 | 改版前 | 改版後 | 目標 | 是否通過 |\n|---|---|---|---|---|\n`;
  md += `| FPS（平均） | 軟體 ${S(B, 'avgFps')} 以下 | 軟體 ${S(A, 'avgFps')} 以下 | ≥ ${tf}（1% Low ≥ ${tl}） | 未驗證（無實機／無 GPU） |\n`;
  md += `| Frame Time（P95） | 軟體 ${S(B, 'p95FrameMs')} ms | 軟體 ${S(A, 'p95FrameMs')} ms | ≤ ${tp} ms | 未驗證（無實機／無 GPU） |\n`;
  md += `| Draw Calls（最差場景） | ${S(B, 'drawCalls')} | ${S(A, 'drawCalls')} | ≤ ${bud.calls} | ${S(A, 'drawCalls') <= bud.calls ? '是' : '否'} |\n`;
  md += `| Triangles（最差場景） | ${S(B, 'triangles')?.toLocaleString()} | ${S(A, 'triangles')?.toLocaleString()} | ≤ ${bud.tris.toLocaleString()} | ${S(A, 'triangles') <= bud.tris ? '是' : '否'} |\n`;
  md += `| 載入時間（註冊到可操作，本機） | ${Lo(B)} ms | ${Lo(A)} ms | ${p === 'desktop-high' ? '首次 8 秒內（30 Mbps）' : '首次 15 秒內（10 Mbps）'} | 未驗證（沒有模擬網路、沒有實機） |\n`;
  md += `| 記憶體（JS Heap 最大） | ${S(B, 'jsHeapMB')} MB | ${S(A, 'jsHeapMB')} MB | ≤ ${p === 'desktop-high' ? 450 : 200} MB | ${S(A, 'jsHeapMB') <= (p === 'desktop-high' ? 450 : 200) ? '是（短時間量測；30 分鐘長測未做）' : '否'} |\n\n`;
}
{ const G = BL === 'before' ? rd('heap-gc.json') : null; if (G) { const av = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10; md += `## 記憶體（強制垃圾回收後，比較準）\n\n上面表格的 JS Heap 是某一瞬間的讀數，會受垃圾回收時機影響（同一版本前後差到 20～30 MB）。所以另外用強制垃圾回收後的數字比較：\n\n| | 改版前 | 改版後 |\n|---|---|---|\n| JS Heap（MB，平均） | ${av(G.before)} | ${av(G.after)} |\n| 幾何／貼圖數 | ${G.geometries.before}／${G.textures.before} | ${G.geometries.after}／${G.textures.after} |\n\n${G.note}\n\n`; } }
md += `² 這個畫質沒有重量改版前的夜市（第一次量測切不進夜市，量到的是農場，數字無效，所以不列）。\n`;
md += `¹ 夜市只在週一晚上開。改版前的第一次量測用的日期是週四，切不進夜市（量到的是農場），所以另外用週一晚上重新量了改版前的夜市。\n`;
md += `\n## 主要瓶頸（從數字看）\n\n- **Draw Calls 是最大問題**：農場、魚塭、夜市、展覽館在桌機高畫質就超過 400，手機標準畫質幾乎每個主要場景都超過 180。原因是每塊田、每隻動物、每個裝飾都是很多個獨立的小方塊網格，加上陰影要再畫一次。\n- **三角形數量都在預算內**：目前模型很簡單，三角形不是瓶頸；之後換成半寫實模型，三角形會大幅增加，必須同時做合併網格／InstancedMesh／LOD。\n- 改善方向（第四階段）：同一種作物、草叢、圍欄用 InstancedMesh；靜態建築合併成少數幾個網格；遠處用 LOD；陰影只讓近處主要物件投射。\n`;
fs.writeFileSync(path.join(DIR, OUT), md); console.log('saved qa/performance/' + OUT);
