// 測試共用工具：本機模式（?local，資料存在瀏覽器，不會碰正式資料庫）開遊戲、註冊測試帳號、呼叫遊戲操作
// 環境變數：PLAYWRIGHT（playwright 路徑，預設 'playwright'）、VENDOR_DIR（離線用的 three.module.js／OrbitControls.js 資料夾，可省略）、BASE_URL（預設 http://localhost:8766/index.html）
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'); const fs = require('fs'), path = require('path'); const VENDOR = process.env.VENDOR_DIR, BASE = process.env.BASE_URL || 'http://localhost:8766/index.html';
exports.start = async (q = '', vp = { width: 390, height: 760 }, opts = {}) => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: vp, ...opts });
  if (VENDOR) await ctx.route('https://cdn.jsdelivr.net/**', r => { const u = r.request().url(); const f = u.includes('OrbitControls') ? 'OrbitControls.js' : 'three.module.js'; r.fulfill({ body: fs.readFileSync(path.join(VENDOR, f)), contentType: 'application/javascript' }); });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message + ' @' + ((e.stack || '').split('\n')[1] || '').trim()));
  const W = t => pg.waitForTimeout(t), A = (k, d) => pg.evaluate(([k, d]) => window.__hf.act(k, d || {}), [k, d]);
  const mb = (n = 400) => pg.evaluate(n => document.querySelector('#modal').hidden ? '(closed)' : document.querySelector('#mb').innerText.replace(/\n+/g, ' ').slice(0, n), n);
  const hide = () => pg.evaluate(() => { try { localStorage.setItem('hf_mailnag_' + window.__hf.S().uid, Date.now()); } catch {} document.querySelector('#modal').hidden = true; });
  const reg = async n => { await pg.click('[data-t=reg]'); await pg.fill('#aName', n); await pg.fill('#aPass', '123456'); await pg.fill('#aPass2', '123456'); await pg.click('#aGo'); await pg.waitForSelector('#game:not([hidden])'); await W(800); };
  const login = async n => { await pg.click('[data-t=login]'); await pg.fill('#aName', n); await pg.fill('#aPass', '123456'); await pg.click('#aGo'); await pg.waitForSelector('#game:not([hidden])'); await W(2500); await hide(); };
  const logout = async () => { pg.once('dialog', d => d.accept()); await hide(); await A('logout'); await pg.waitForSelector('#auth:not([hidden])'); };
  const db = fn => pg.evaluate(src => { const d = JSON.parse(localStorage.hf_local_db); new Function('db', src)(d); localStorage.hf_local_db = JSON.stringify(d); }, `(${fn})(db)`);
  const reload = async () => { await pg.reload(); await pg.waitForSelector('#game:not([hidden])'); await W(2500); await hide(); };
  const toast = () => pg.evaluate(() => document.querySelector('#toast')?.innerText || '');
  await pg.goto(BASE + '?local&debug' + q); await W(800);
  return { b, pg, errs, W, A, mb, hide, reg, login, logout, db, reload, toast };
};
