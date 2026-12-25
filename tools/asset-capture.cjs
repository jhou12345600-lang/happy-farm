#!/usr/bin/env node
/*
 * 3D 資產實測（7.11～7.13 第一道「自動檢查」的資料來源）
 * 用法：node tools/asset-capture.cjs [--url http://localhost:8766/index.html] [--playwright PATH] [--vendor DIR] [--only CAT,CAT]
 *
 * 遊戲裡的 3D 物件目前都是 Three.js 程式產生（程序化資產），沒有 GLB 檔。
 * 這支程式在真正的遊戲頁面（?local&debug，不連正式資料庫）裡，把 assetRegistry() 登記的每一個資產單獨建出來：
 *   ・實際數三角形、網格（單獨畫時的 draw calls）、材質數與材質種類、貼圖數、骨架、LOD
 *   ・量世界尺寸（1 單位＝1 公尺）
 *   ・固定鏡頭、固定燈光截一張圖到 qa/screenshots/assets/<ID>.jpg
 * 結果寫到 qa/asset-capture.json，再由 tools/asset-audit.mjs 判定狀態。不會手動填任何數字。
 */
const fs = require('fs'), path = require('path');
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, A) => (x.startsWith('--') ? a.push([x.slice(2), A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : '1']) : 0, a), []));
const { chromium } = require(args.playwright || process.env.PLAYWRIGHT || 'playwright');
const URL = args.url || 'http://localhost:8766/index.html', VENDOR = args.vendor || process.env.VENDOR_DIR, ONLY = args.only ? args.only.split(',') : null;
const ROOT = path.resolve(__dirname, '..'), SHOT = path.join(ROOT, 'qa', 'screenshots', 'assets');
fs.mkdirSync(SHOT, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 800, height: 600 } });
  if (VENDOR) await ctx.route('https://cdn.jsdelivr.net/**', r => { const u = r.request().url(); r.fulfill({ body: fs.readFileSync(path.join(VENDOR, u.includes('OrbitControls') ? 'OrbitControls.js' : 'three.module.js')), contentType: 'application/javascript' }); });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const pg = await ctx.newPage(), perr = []; pg.on('pageerror', e => perr.push(e.message));
  await pg.goto(URL + '?local&debug&date=2026-12-24&hour=12');
  await pg.waitForFunction(() => window.__hf?.assets, null, { timeout: 30000 });
  const list = await pg.evaluate(() => window.__hf.assets().map(a => ({ id: a.id, cat: a.cat })));
  const ids = list.filter(a => !ONLY || ONLY.includes(a.cat)).map(a => a.id);
  console.log('assets', ids.length);
  const out = { date: new Date().toISOString(), url: URL, three: null, gl: null, assets: [] };
  // 頁面裡準備一個獨立的小畫布：跟遊戲同一套燈光（半球光＋太陽光）、sRGB 輸出
  await pg.evaluate(() => {
    const T = window.__hf.THREE, r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(256, 256); r.setPixelRatio(1); r.outputColorSpace = T.SRGBColorSpace; r.shadowMap.enabled = true;
    const sc = new T.Scene(); sc.background = new T.Color('#dfe9f2'); sc.add(new T.HemisphereLight('#e3f4ff', '#5d8f3a', 1.25)); const sun = new T.DirectionalLight('#fff1d0', 1.9); sun.position.set(3, 5, 4); sc.add(sun);
    const ground = new T.Mesh(new T.PlaneGeometry(400, 400), new T.MeshLambertMaterial({ color: '#c8d6c0' })); ground.rotation.x = -Math.PI / 2; sc.add(ground);
    window.__cap = { T, r, sc, cam: new T.PerspectiveCamera(30, 1, .01, 2000), ground };
    const gl = r.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); window.__capGL = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  });
  out.three = await pg.evaluate(() => window.__hf.THREE.REVISION); out.gl = await pg.evaluate(() => window.__capGL);
  for (let i = 0; i < ids.length; i += 20) {
    const batch = ids.slice(i, i + 20);
    const res = await pg.evaluate(batch => {
      const { T, r, sc, cam, ground } = window.__cap, all = window.__hf.assets(), R = [];
      for (const id of batch) {
        const a = all.find(x => x.id === id), m = { id, cat: a.cat, name: a.n, fn: a.fn, extra: Object.fromEntries(Object.entries(a).filter(([k]) => !['id', 'cat', 'n', 'fn', 'gen'].includes(k))) };
        let o; const t0 = performance.now();
        try { o = a.gen(); } catch (e) { m.error = String(e.message || e); R.push(m); continue; }
        m.buildMs = Math.round((performance.now() - t0) * 10) / 10;
        o.updateMatrixWorld(true);
        let tris = 0, meshes = 0, skinned = 0, bones = 0, lod = 0, sprites = 0; const mats = new Map(), geos = new Set(), types = new Set(); let maps = 0, normalMaps = 0, roughMaps = 0;
        o.traverse(x => {
          if (x.isLOD) lod++;
          if (x.isBone) bones++;
          if (x.isSprite) { sprites++; tris += 2; meshes++; return; }
          if (!x.isMesh || x.visible === false) return;
          meshes++; if (x.isSkinnedMesh) skinned++;
          const g = x.geometry; geos.add(g.uuid); const n = g.index ? g.index.count / 3 : (g.attributes.position?.count || 0) / 3; tris += n * (x.isInstancedMesh ? x.count : 1);
          for (const mt of [].concat(x.material)) { if (!mt || mats.has(mt.uuid)) continue; mats.set(mt.uuid, mt); types.add(mt.type); if (mt.map) maps++; if (mt.normalMap) normalMaps++; if (mt.roughnessMap) roughMaps++; }
        });
        const bb = new T.Box3().setFromObject(o), sz = bb.getSize(new T.Vector3()), c = bb.getCenter(new T.Vector3());
        Object.assign(m, { tris: Math.round(tris), meshes, materials: mats.size, materialTypes: [...types], geometries: geos.size, textures: maps, normalMaps, roughnessMaps: roughMaps, skinned, bones, lod, sprites,
          size: { w: +sz.x.toFixed(3), h: +sz.y.toFixed(3), d: +sz.z.toFixed(3) }, minY: +bb.min.y.toFixed(3), children: o.children.length });
        // 固定鏡頭：從右前上方 30° 看，距離依物體大小，地面放在物體底下
        const rad = Math.max(sz.x, sz.y, sz.z, .05); ground.position.y = bb.min.y - .001; sc.add(o);
        cam.position.set(c.x + rad * 1.35, c.y + rad * .95, c.z + rad * 1.9); cam.lookAt(c); cam.near = rad / 100; cam.far = rad * 60; cam.updateProjectionMatrix();
        r.info.reset(); r.render(sc, cam); m.drawCallsIsolated = r.info.render.calls - 1;   // 扣掉地面
        m.jpg = r.domElement.toDataURL('image/jpeg', .78); sc.remove(o);
        R.push(m);
      }
      return R;
    }, batch);
    for (const m of res) { if (m.jpg) { fs.writeFileSync(path.join(SHOT, m.id + '.jpg'), Buffer.from(m.jpg.split(',')[1], 'base64')); m.screenshot = `qa/screenshots/assets/${m.id}.jpg`; delete m.jpg; } out.assets.push(m); }
    process.stdout.write(`\r${Math.min(i + 20, ids.length)}/${ids.length}`);
  }
  out.pageErrors = perr;
  fs.writeFileSync(path.join(ROOT, 'qa', 'asset-capture.json'), JSON.stringify(out, null, 1));
  console.log('\nsaved qa/asset-capture.json', out.assets.length, 'errors', out.assets.filter(a => a.error).length, 'pageErrors', perr.length);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
