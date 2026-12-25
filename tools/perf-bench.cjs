#!/usr/bin/env node
/*
 * 效能基準量測（第八部分）
 * 用法：node tools/perf-bench.cjs --label before --url http://localhost:8766/index.html [--profile desktop-high|mobile-std|mobile-save] [--runs 3] [--secs 5] [--vendor DIR]
 *
 * 每個場景：切過去 → 等鏡頭停 → 解除 FPS 上限 → 量 N 秒（每幀 renderer.info、render() 的 CPU 時間、rAF 間隔）→ 截圖。
 * 用本機模式（?local）開一個測試帳號，不會碰正式資料庫。
 *
 * 注意：在沒有 GPU 的環境（headless Chromium + SwiftShader 軟體繪圖）量到的 FPS／畫格時間
 * 只能拿來比較「改版前後」，不能當成任何真機的成績；Draw Calls、三角形數、資源數量則與裝置無關，可以直接比預算。
 */
const fs = require('fs'), path = require('path');
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, A) => (x.startsWith('--') ? a.push([x.slice(2), A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : '1']) : 0, a), []));
const PW = args.playwright || process.env.PLAYWRIGHT || 'playwright';
const { chromium } = require(PW);
const LABEL = args.label || 'run', URL = args.url || 'http://localhost:8766/index.html', RUNS = +(args.runs || 3), SECS = +(args.secs || 5), VENDOR = args.vendor || process.env.VENDOR_DIR;
const PROFILES = {
  'desktop-high': { vp: { width: 1920, height: 1080 }, perf: 'high', mobile: false },
  'mobile-std':  { vp: { width: 390, height: 844 }, perf: 'std', mobile: true },
  'mobile-save': { vp: { width: 390, height: 844 }, perf: 'save', mobile: true },
};
const PROF = args.profile || 'desktop-high', P = PROFILES[PROF];
const BUDGET = { 'desktop-high': { calls: 400, tris: 1500000 }, 'mobile-std': { calls: 180, tris: 500000 }, 'mobile-save': { calls: 120, tris: 250000 } }[PROF];
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'qa', 'performance'), SHOT = path.join(ROOT, 'qa', 'screenshots');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOT, { recursive: true });
// 場景 ID → 怎麼切過去（act 名稱與參數）
const SCENES = JSON.parse(args.scenes || 'null') || [
  ['SCN-FARM-DAY', [['scene', { s: 'farm' }]], '&hour=12&wx=sun'],
  ['SCN-FARM-NIGHT', [['scene', { s: 'farm' }]], '&hour=22&wx=sun'],
  ['SCN-FARM-RAIN', [['scene', { s: 'farm' }]], '&hour=12&wx=rain'],
  ['SCN-RANCH', [['scene', { s: 'ranch' }]], '&hour=12&wx=sun'],
  ['SCN-STABLE', [['scene', { s: 'stable' }]], '&hour=12&wx=sun'],
  ['SCN-FISHPOND', [['scene', { s: 'fish' }]], '&hour=12&wx=sun'],
  ['SCN-FACTORY', [['scene', { s: 'factory' }]], '&hour=12&wx=sun'],
  ['SCN-GREENHOUSE', [['scene', { s: 'green' }]], '&hour=12&wx=sun'],
  ['SCN-TOWN', [['scene', { s: 'town' }]], '&hour=12&wx=sun'],
  ['SCN-TEMPLE', [['scene', { s: 'temple' }]], '&hour=12&wx=sun'],
  ['SCN-RESTAURANT', [['scene', { s: 'rest' }]], '&hour=12&wx=sun'],
  ['SCN-HARBOR', [['goHarbor']], '&hour=12&wx=sun'],
  ['SCN-MARKET', [['goMarket']], '&date=2026-12-21&hour=21&wx=sun'],   // 夜市只有週一晚上開
  ['SCN-MUSEUM', [['goMuseum']], '&hour=12&wx=sun'],
  ['SCN-VILLAGE', [['goVillage']], '&hour=12&wx=sun'],
  ['SCN-GOLF', [['goGolf']], '&hour=12&wx=sun'],
  ...(args.removed === '0' ? [] : [['SCN-DOCK', [['goDock']], '&hour=12&wx=sun'], ['SCN-HILL', [['goHill']], '&hour=12&wx=sun'], ['SCN-PARK', [['goPark']], '&hour=12&wx=sun']]),
];
const pct = (a, p) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p / 100 * s.length))]; };
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, r1 = x => x == null ? null : Math.round(x * 10) / 10;

(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-precise-memory-info'] });
  const gpuInfo = { renderer: null }, results = [];
  for (const [id, steps, q] of SCENES) {
    const runs = [];
    for (let run = 0; run < RUNS; run++) {
      const ctx = await b.newContext({ viewport: P.vp, hasTouch: P.mobile, isMobile: P.mobile, deviceScaleFactor: P.mobile ? 2 : 1 });
      if (VENDOR) await ctx.route('https://cdn.jsdelivr.net/**', r => { const u = r.request().url(); r.fulfill({ body: fs.readFileSync(path.join(VENDOR, u.includes('OrbitControls') ? 'OrbitControls.js' : 'three.module.js')), contentType: 'application/javascript' }); });
      await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
      await ctx.addInitScript(pm => { try { localStorage.hf_perf = pm; } catch {} }, P.perf);
      const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
      const t0 = Date.now();
      await pg.goto(URL + '?local&debug' + (q.includes('date=') ? '' : '&date=2026-12-24') + q);
      const tAuth = Date.now() - t0;
      await pg.click('[data-t=reg]'); await pg.fill('#aName', '效能測試' + run); await pg.fill('#aPass', '123456'); await pg.fill('#aPass2', '123456');
      const tReg = Date.now(); await pg.click('#aGo'); await pg.waitForSelector('#game:not([hidden])');
      await pg.waitForFunction(() => window.__hf?.W?.renderer && !document.getElementById('loading'));
      const tPlayable = Date.now() - tReg;
      await pg.evaluate(() => { document.querySelector('#modal').hidden = true; try { localStorage.setItem('hf_mailnag_' + window.__hf.S().uid, Date.now()); } catch {} });
      for (const [k, d] of steps) { await pg.evaluate(([k, d]) => window.__hf.act(k, d || {}), [k, d]); await pg.waitForTimeout(400); }
      await pg.waitForTimeout(2500); await pg.evaluate(() => { document.querySelector('#modal').hidden = true; });
      if (!gpuInfo.renderer) gpuInfo.renderer = await pg.evaluate(() => { const gl = window.__hf.W.renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); });
      const m = await pg.evaluate(async secs => {
        const W = window.__hf.W, R = W.renderer, cap0 = W.fpsCap; W.fpsCap = 0; R.info.autoReset = true;
        const orig = R.render.bind(R), cpu = [], calls = [], tris = [], gaps = []; let last = performance.now();
        R.render = (s, c) => { const a = performance.now(); orig(s, c); cpu.push(performance.now() - a); calls.push(R.info.render.calls); tris.push(R.info.render.triangles); };
        await new Promise(res => { const end = performance.now() + secs * 1000; const f = () => { const n = performance.now(); gaps.push(n - last); last = n; if (n < end) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
        R.render = orig; W.fpsCap = cap0;
        let meshes = 0, vis = 0, inst = 0; W.scene.traverse(o => { if (o.isMesh) { meshes++; if (o.visible) vis++; if (o.isInstancedMesh) inst++; } });
        return { cpu, calls, tris, gaps: gaps.slice(1), mem: R.info.memory, programs: R.info.programs?.length, pr: R.getPixelRatio(), meshes, vis, inst, heap: performance.memory ? performance.memory.usedJSHeapSize / 1048576 : null, shadow: R.shadowMap.enabled ? W.sun.shadow.mapSize.x : 0 };
      }, SECS);
      if (run === 0) await pg.screenshot({ path: path.join(SHOT, `${id}-${LABEL}-${PROF}.jpg`), type: 'jpeg', quality: 80 });
      const fps = m.gaps.map(g => 1000 / g).sort((a, b) => a - b), low1 = fps.slice(0, Math.max(1, Math.floor(fps.length / 100)));
      runs.push({ run: run + 1, loadMs: { authScreen: tAuth, registerToPlayable: tPlayable }, frames: m.gaps.length, avgFps: r1(1000 / avg(m.gaps)), low1Fps: r1(avg(low1)), p95FrameMs: r1(pct(m.gaps, 95)), renderCpuMsAvg: r1(avg(m.cpu)), renderCpuMsP95: r1(pct(m.cpu, 95)),
        drawCalls: Math.max(...m.calls), triangles: Math.max(...m.tris), geometries: m.mem.geometries, textures: m.mem.textures, programs: m.programs, meshes: m.meshes, visibleMeshes: m.vis, instancedMeshes: m.inst, pixelRatio: m.pr, shadowMap: m.shadow, jsHeapMB: r1(m.heap), pageErrors: errs });
      await ctx.close();
    }
    const S = k => runs.map(r => r[k]);
    const sum = { id, runs, avgFps: r1(avg(S('avgFps'))), low1Fps: r1(avg(S('low1Fps'))), p95FrameMs: r1(avg(S('p95FrameMs'))), drawCalls: Math.max(...S('drawCalls')), triangles: Math.max(...S('triangles')), geometries: Math.max(...S('geometries')), textures: Math.max(...S('textures')), jsHeapMB: r1(Math.max(...S('jsHeapMB'))), registerToPlayableMs: Math.round(avg(runs.map(r => r.loadMs.registerToPlayable))) };
    sum.budget = { drawCalls: sum.drawCalls <= BUDGET.calls ? 'PASS' : 'FAIL', triangles: sum.triangles <= BUDGET.tris ? 'PASS' : 'FAIL', fps: '未驗證（無真機／無 GPU）' };
    results.push(sum); console.log(id, `calls ${sum.drawCalls} tris ${sum.triangles} geo ${sum.geometries} tex ${sum.textures} fps(sw) ${sum.avgFps} p95 ${sum.p95FrameMs}ms heap ${sum.jsHeapMB}MB`, sum.budget.drawCalls, sum.budget.triangles);
  }
  await b.close();
  const out = { label: LABEL, profile: PROF, viewport: P.vp, perfMode: P.perf, budget: BUDGET, date: new Date().toISOString(), runsPerScene: RUNS, secondsPerRun: SECS,
    environment: { browser: 'Chromium (Playwright, headless)', gl: gpuInfo.renderer, note: '沒有 GPU 的雲端容器、SwiftShader 軟體繪圖；FPS 與畫格時間只能比較改版前後，不代表任何真機成績。網路為本機伺服器，未模擬 30／10 Mbps。' },
    scenes: results };
  fs.writeFileSync(path.join(OUT, `${LABEL}-${PROF}.json`), JSON.stringify(out, null, 1));
  console.log('saved', path.join(OUT, `${LABEL}-${PROF}.json`));
})().catch(e => { console.error(e); process.exit(1); });
