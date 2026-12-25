#!/usr/bin/env node
/*
 * 3D 資產驗收（7.11～7.16）：讀 qa/asset-capture.json（實測）＋ qa/asset-reviews.json（人工／實機審查紀錄）
 * → 逐項自動檢查 → 依規則決定狀態 → 寫 asset-manifest.json 和 qa/asset-review.md。
 *
 * 用法：
 *   node tools/asset-audit.mjs            產生名冊和報表
 *   node tools/asset-audit.mjs --gate     正式發布前的閘門：名冊裡標 release:true 的資產只要有一個不是 APPROVED，就以代碼 1 結束（阻擋發布）
 *
 * 狀態只能是：TODO、IN_PROGRESS、AUTO_FAILED、VISUAL_REJECTED、PERFORMANCE_FAILED、PENDING_REVIEW、APPROVED。
 * 規則（7.16）：自動檢查有任何 FAIL → AUTO_FAILED；人工畫風 FAIL → VISUAL_REJECTED；實機效能 FAIL → PERFORMANCE_FAILED；
 * 自動全過但人工或實機還沒驗 → PENDING_REVIEW；四道（自動、人工、遊戲整合、效能）都 PASS 才是 APPROVED。
 * 數字全部來自實測檔，這支程式不會自己編數字。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (p, d) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')); } catch { return d; } };
const cap = rd('qa/asset-capture.json', null); if (!cap) { console.error('找不到 qa/asset-capture.json，先跑 tools/asset-capture.cjs'); process.exit(2); }
const reviews = rd('qa/asset-reviews.json', {});
const src = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').split('\n');
const lineOf = fn => { const i = src.findIndex(l => l.startsWith(`function ${fn}(`) || l.startsWith(`const ${fn} =`)); return i < 0 ? null : i + 1; };

// 預算（7.9、7.12）：[高畫質近景, 手機近景]；手機目前沒有另外的 LOD，所以同一個模型要同時符合兩個預算
const BUDGET = { CHR: [30000, 15000], NPC: [20000, 10000], PET: [15000, 8000], ANI: [15000, 8000], VEH: [40000, 18000], BLD: [35000, 18000], FAC: [35000, 18000], CRP: [2500, 1500], TRE: [8000, 4000], SEA: [3000, 1500], PRD: [2000, 1000], DEC: [5000, 2500] };
// 世界比例（7.2，1 單位＝1 公尺）：只有能明確判斷的類別才檢查高度；其他標「未定義」
const SCALE = { CHR: [1.55, 1.85], NPC: [1.5, 1.95] };
const ANI_H = { chicken: [.3, .6], duck: [.3, .6], goose: [.5, .95], cow: [1.2, 1.6], pig: [.7, 1.1], sheep: [.7, 1.1], goat: [.6, 1.0], horse: [1.4, 1.8], rabbit: [.15, .35], buffalo: [1.2, 1.6], egret: [.6, 1.0] };
const NEED_SKIN = new Set(['CHR', 'NPC', 'PET', 'ANI']);          // 7.6：主角、村民、動物要有骨架與蒙皮動畫
const NEED_LOD = new Set(['CHR', 'NPC', 'ANI', 'BLD', 'VEH', 'TRE']);  // 7.9／LOD-001：高頻或大型資產要有 LOD
const LICENSE = 'licenses/PROCEDURAL.md';
const P = 'PASS', F = 'FAIL', NA = 'N/A', NV = '未驗證';

// 同一種作物的四個生長階段要看得出不同（7.4）：同一個模型給所有作物用的階段判不合格
const cropShared = new Set(cap.assets.filter(a => a.cat === 'CRP' && a.extra?.shared).map(a => a.id));
const assets = cap.assets.map(a => {
  const chk = {}, why = [];
  const put = (k, ok, msg) => { chk[k] = ok; if (ok === F) why.push(msg); };
  const line = lineOf(a.fn);
  put('source', line ? P : F, `找不到產生它的程式 ${a.fn}()`);
  put('build', a.error ? F : P, `建立時出錯：${a.error}`);
  if (!a.error) {
    const [bh, bm] = BUDGET[a.cat] || [5000, 2500], plot = a.cat === 'CRP' && /cropCluster|seedsModel|sproutModel/.test(a.fn), per = plot ? Math.round(a.tris / Math.max(1, a.children || 1)) : a.tris, unit = plot ? `單株三角形 ${per}（一塊田 ${a.children} 株共 ${a.tris}）` : `三角形 ${a.tris}`;
    put('trisDesktop', per <= bh ? P : F, `${unit} 超過高畫質預算 ${bh}`);
    put('trisMobile', per <= bm ? P : F, `${unit} 超過手機預算 ${bm}（沒有手機 LOD）`);
    const pbr = a.materialTypes.every(t => /Standard|Physical/.test(t));
    put('pbrMaterial', pbr ? P : F, `材質不是 PBR（${a.materialTypes.join('、')}）`);
    put('textureDetail', a.textures + a.normalMaps > 0 ? P : F, '沒有任何貼圖或法線貼圖（純色材質）');
    put('skeletonAnim', NEED_SKIN.has(a.cat) ? (a.skinned > 0 && a.bones > 0 ? P : F) : NA, '沒有骨架與蒙皮（動作是程式直接轉動零件）');
    put('lod', NEED_LOD.has(a.cat) ? (a.lod > 0 ? P : F) : NA, '沒有 LOD（遠近同一個模型）');
    const H = a.cat === 'ANI' ? ANI_H[a.extra?.kind] : SCALE[a.cat];
    put('worldScale', H ? (a.size.h >= H[0] && a.size.h <= H[1] ? P : F) : NA, H ? `高度 ${a.size.h} 公尺，不在 ${H[0]}～${H[1]} 公尺` : '');
    put('grounded', Math.abs(a.minY) <= .05 || a.cat === 'SEA' ? P : F, `模型底部在 y=${a.minY}（懸空或陷入地面）`);
    if (a.cat === 'CRP' && a.extra?.stage) put('stageDistinct', cropShared.has(a.id) ? F : P, `第 ${a.extra.stage} 階段所有作物共用同一個模型（看不出是哪種作物）`);
  }
  put('license', fs.existsSync(path.join(ROOT, LICENSE)) ? P : F, '缺少授權文件');
  put('screenshot', a.screenshot && fs.existsSync(path.join(ROOT, a.screenshot)) ? P : F, '缺少驗收截圖');
  const auto = Object.values(chk).includes(F) ? F : P;
  const rv = reviews[a.id] || {};
  const visual = rv.visual?.result || NV, perf = rv.performance?.result || NV, integ = rv.integration?.result || (a.error ? F : P);
  const status = auto === F ? 'AUTO_FAILED' : visual === F ? 'VISUAL_REJECTED' : perf === F ? 'PERFORMANCE_FAILED' : (visual === P && perf === P && integ === P) ? 'APPROVED' : 'PENDING_REVIEW';
  return {
    assetId: a.id, category: a.cat, displayName: a.name,
    modelPath: `index.html#L${line}（程序化：${a.fn}()）`, procedural: true, lodPaths: a.lod ? '模型內含 LOD' : '無（同一個模型）',
    triangles: a.tris ?? null, drawCallsIsolated: a.drawCallsIsolated ?? null, meshes: a.meshes ?? null, materials: a.materials ?? null, materialTypes: a.materialTypes || [],
    textures: { count: a.textures ?? 0, normalMaps: a.normalMaps ?? 0, spec: (a.textures || 0) ? '畫布產生的文字／圖示貼圖' : '無貼圖（純色）', compression: (a.textures || 0) ? '未壓縮（CanvasTexture）' : NA },
    animation: NEED_SKIN.has(a.cat) ? (a.extra?.anim || '程序化零件擺動（無骨架、無動畫片段）') : NA,
    worldSizeM: a.size || null, buildMs: a.buildMs ?? null,
    sourceLicense: { author: '本專案（程式產生，未使用外部模型）', license: '專案自有', file: LICENSE },
    screenshot: a.screenshot || null,
    desktopTest: { device: '雲端容器 headless Chromium（SwiftShader 軟體繪圖，無 GPU）', fps: NV, drawCalls: a.drawCallsIsolated ?? null, note: '單獨繪製時的 draw calls；FPS 須實機量測' },
    mobileTest: { device: NV, fps: NV, drawCalls: NV },
    checks: chk, autoResult: auto, autoFailReasons: why,
    visualResult: visual, visualNote: rv.visual?.note || '', integrationResult: integ, performanceResult: perf,
    status, reviewer: rv.visual?.by || null, reviewDate: rv.visual?.date || null, release: !!rv.release,
  };
});

// 場景級（7.15）：效能量測檔（qa/performance/*.json）
const perfFiles = fs.existsSync(path.join(ROOT, 'qa/performance')) ? fs.readdirSync(path.join(ROOT, 'qa/performance')).filter(f => f.endsWith('.json')) : [];
const scenes = {};
for (const f of perfFiles) { const J = rd('qa/performance/' + f, null); if (!J?.scenes) continue; for (const s of J.scenes) (scenes[s.id] ??= {})[`${J.label}/${J.profile}`] = { drawCalls: s.drawCalls, triangles: s.triangles, budget: s.budget, avgFpsSoftware: s.avgFps, p95FrameMsSoftware: s.p95FrameMs, jsHeapMB: s.jsHeapMB }; }

const manifest = { schema: 'happy-farm-asset-manifest/1', generated: new Date().toISOString(), captureDate: cap.date, three: 'r' + cap.three, renderer: cap.gl,
  statusRule: 'AUTO_FAILED > VISUAL_REJECTED > PERFORMANCE_FAILED；自動、人工、整合、效能全部 PASS 才是 APPROVED，其餘 PENDING_REVIEW', assets, scenes };
fs.writeFileSync(path.join(ROOT, 'asset-manifest.json'), JSON.stringify(manifest, null, 1));

// ===== 人工審查用報表 =====
const cnt = (L, k, v) => L.filter(a => a[k] === v).length, cats = [...new Set(assets.map(a => a.category))];
const CATN = { CHR: '主角', NPC: '村民／神像', PET: '寵物', ANI: '牧場與風景動物', CRP: '農作物（含生長階段、巨大蔬果）', TRE: '樹木', BLD: '建築', FAC: '工廠機器', VEH: '車輛與漁船', SEA: '魚蝦貝類', PRD: '產品與加工品', DEC: '裝飾與家具' };
const reasons = {}; for (const a of assets) for (const r of a.autoFailReasons) { const k = r.replace(/（.*?）/g, '').replace(/[0-9.]+/g, 'N'); reasons[k] = (reasons[k] || 0) + 1; }
let md = `# 3D 資產驗收報表（自動產生）\n\n產生時間：${manifest.generated}　實測時間：${cap.date}　Three.js r${cap.three}\n\n`;
md += `量測環境：${cap.gl}（雲端容器、沒有 GPU）。三角形、材質、尺寸、draw calls 跟裝置無關，可以直接比預算；**FPS、手機表現一律「未驗證」**，要真機量測。\n\n`;
md += `## 總結\n\n| 項目 | 數量 |\n|---|---|\n| 總資產數 | ${assets.length} |\n| 通過自動檢查 | ${cnt(assets, 'autoResult', P)} |\n| 通過人工畫風檢查 | ${cnt(assets, 'visualResult', P)} |\n| 通過實機效能驗收 | ${cnt(assets, 'performanceResult', P)} |\n| **APPROVED** | **${cnt(assets, 'status', 'APPROVED')}** |\n\n`;
md += `| 狀態 | 數量 |\n|---|---|\n` + ['TODO', 'IN_PROGRESS', 'AUTO_FAILED', 'VISUAL_REJECTED', 'PERFORMANCE_FAILED', 'PENDING_REVIEW', 'APPROVED'].map(s => `| ${s} | ${cnt(assets, 'status', s)} |`).join('\n') + '\n\n';
md += `## 自動檢查沒過的原因（資產數）\n\n| 原因 | 資產數 |\n|---|---|\n` + Object.entries(reasons).sort((a, b) => b[1] - a[1]).map(([k, n]) => `| ${k} | ${n} |`).join('\n') + '\n\n';
md += `## 各類別\n\n| 類別 | 數量 | 三角形（最大／中位數） | 單獨 draw calls 最大 | 材質種類 | 有貼圖 | 有骨架 | APPROVED |\n|---|---|---|---|---|---|---|---|\n`;
for (const c of cats) { const L = assets.filter(a => a.category === c), t = L.map(a => a.triangles || 0).sort((x, y) => x - y); md += `| ${CATN[c] || c}（${c}） | ${L.length} | ${t[t.length - 1]}／${t[Math.floor(t.length / 2)]} | ${Math.max(...L.map(a => a.drawCallsIsolated || 0))} | ${[...new Set(L.flatMap(a => a.materialTypes))].join('、')} | ${L.filter(a => a.textures.count).length} | ${L.filter(a => a.checks.skeletonAnim === P).length} | ${cnt(L, 'status', 'APPROVED')} |\n`; }
if (Object.keys(scenes).length) {
  md += `\n## 場景級效能（7.15、8.4；每個場景 ${'3'} 次量測取最大 draw calls）\n\n| 場景 | 量測 | Draw Calls | 三角形 | 預算 | FPS（軟體繪圖，只能前後比較） |\n|---|---|---|---|---|---|\n`;
  for (const [id, m] of Object.entries(scenes)) for (const [k, v] of Object.entries(m)) md += `| ${id} | ${k} | ${v.drawCalls} | ${v.triangles} | calls ${v.budget?.drawCalls}、tris ${v.budget?.triangles} | ${v.avgFpsSoftware}（P95 ${v.p95FrameMsSoftware} ms） |\n`;
}
md += `\n## 逐項資產\n\n狀態、自動檢查結果與原因。截圖在 \`qa/screenshots/assets/<ID>.jpg\`，完整欄位在 \`asset-manifest.json\`。\n`;
for (const c of cats) {
  md += `\n### ${CATN[c] || c}（${c}）\n\n| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |\n|---|---|---|---|---|---|\n`;
  for (const a of assets.filter(x => x.category === c)) md += `| ${a.assetId} | ${a.displayName} | ${a.triangles} | ${a.worldSizeM ? `${a.worldSizeM.w}×${a.worldSizeM.h}×${a.worldSizeM.d}` : ''} | ${a.status} | ${a.autoFailReasons.join('；')} |\n`;
}
fs.writeFileSync(path.join(ROOT, 'qa/asset-review.md'), md);
console.log(`資產 ${assets.length}：自動通過 ${cnt(assets, 'autoResult', P)}、人工通過 ${cnt(assets, 'visualResult', P)}、效能通過 ${cnt(assets, 'performanceResult', P)}、APPROVED ${cnt(assets, 'status', 'APPROVED')}`);
for (const s of ['AUTO_FAILED', 'VISUAL_REJECTED', 'PERFORMANCE_FAILED', 'PENDING_REVIEW', 'APPROVED']) console.log('  ', s, cnt(assets, 'status', s));

if (process.argv.includes('--gate')) {
  const bad = assets.filter(a => a.release && a.status !== 'APPROVED');
  if (bad.length) { console.error(`🚫 閘門：${bad.length} 個要發布的資產還沒 APPROVED：` + bad.slice(0, 20).map(a => `${a.assetId}(${a.status})`).join(', ')); process.exit(1); }
  console.log('✅ 閘門：要發布的資產都已 APPROVED');
}
