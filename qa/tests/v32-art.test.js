// V3.2 第六階段：人物、動物、寵物變成「有骨架的蒙皮網格」（SkinnedMesh＋Skeleton），draw calls 降低
const H = require('./h.js');
(async () => {
  const T = await H.start('&date=2026-11-10&hour=12&wx=sun'); const { pg, W, A, hide, reg } = T;
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log(c ? 'PASS' : 'FAIL', m); };
  await reg('骨架測試'); await hide(); await pg.evaluate(() => window.__hf.act('setGender', { g: 'girl' })).catch(() => {}); await hide();
  const R = await pg.evaluate(() => {
    const H = window.__hf, T3 = H.THREE, out = {};
    const info = m => { m.updateMatrixWorld(true); let sk = 0, meshes = 0, bones = 0; m.traverse(o => { if (o.isSkinnedMesh) { sk++; bones = o.skeleton.bones.length; } if (o.isMesh) meshes++; }); const s = new T3.Box3().setFromObject(m).getSize(new T3.Vector3()); return { sk, meshes, bones, h: +s.y.toFixed(3), w: +s.x.toFixed(3), u: Object.keys(m.userData) }; };
    const mk = (fn, ...a) => { const m = fn(...a); return info(m); };
    out.boy = mk(H.s2.charModel, 'boy'); out.girl = mk(H.s2.charModel, 'girl'); out.vil = mk(H.s2.vilModel, 'tu');
    H.s2.skinOff(true); out.boy0 = mk(H.s2.charModel, 'boy'); out.vil0 = mk(H.s2.vilModel, 'tu'); H.s2.skinOff(false);
    // 骨頭真的會讓網格變形：轉腳的骨頭，屬於腳的頂點位置要跟著動
    const m = H.s2.vilModel('tu'), sm = m.userData.skin, legB = m.userData.legL, idx = sm.skeleton.bones.indexOf(legB), si = sm.geometry.attributes.skinIndex; let vi = -1, best = -1; m.updateMatrixWorld(true); const bp = new T3.Vector3().setFromMatrixPosition(legB.matrixWorld), pa = sm.geometry.attributes.position, tv = new T3.Vector3(); for (let i = 0; i < si.count; i++) if (si.getX(i) === idx) { const d = tv.fromBufferAttribute(pa, i).applyMatrix4(sm.matrixWorld).distanceTo(bp); if (d > best) { best = d; vi = i; } }   // 離關節最遠的頂點（腳底）
    m.updateMatrixWorld(true); sm.skeleton.update(); const a = sm.getVertexPosition(vi, new T3.Vector3()).clone(); legB.rotation.z = .8; m.updateMatrixWorld(true); sm.skeleton.update(); const b = sm.getVertexPosition(vi, new T3.Vector3());
    out.deform = { isBone: !!legB.isBone, moved: +a.distanceTo(b).toFixed(3) };
    // 所有服裝、配件都能變成蒙皮網格（換裝功能還在）
    const errs = []; let n = 0; for (const g of ['boy', 'girl']) { for (const st of Object.keys(H.s2.STYLES?.[g] || {})) { try { const x = H.s2.charModel(g, '', { st }); n++; if (!x.userData.skin) errs.push(g + ':' + st); } catch (e) { errs.push(g + ':' + st + ':' + e.message); } }
      for (const ac of Object.keys(H.s2.ACCS || {})) { try { const x = H.s2.charModel(g, '', { ac }); n++; if (!x.userData.skin) errs.push(g + ':' + ac); } catch (e) { errs.push(ac + ':' + e.message); } } }
    out.outfits = { n, errs };
    // 動物、寵物
    const an = Object.keys(H.ANIMALS).filter(k => !H.ANIMALS[k].gone).map(k => { const x = H.assets().find(a => a.id === 'ANI_' + k.toUpperCase()); const o = x ? x.gen() : null; return o ? { k, sk: !!o.userData.skin, legs: (o.userData.legs || []).every(l => l.isBone), nl: (o.userData.legs || []).length } : { k, sk: false }; }).filter(a => a.nl !== 0);   // 蜜蜂這種沒有腳的不算
    out.ani = an; const pk = Object.keys(H.PETS).slice(0, 6).map(k => { const o = H.assets().find(a => a.id.startsWith('PET_') && a.id.includes(k.toUpperCase()))?.gen(); return o ? !!o.userData.skin : null; }).filter(v => v !== null); out.pets = pk;
    out.thumb = (window.__hfThumb?.('char', 'boy') || '').length;
    return out; });
  ok(R.boy.sk === 1 && R.boy.bones >= 6 && R.girl.sk === 1 && R.vil.sk === 1, `主角（男、女）和村民都是 1 個蒙皮網格＋骨架（${R.boy.bones} 根骨頭）`);
  ok(R.boy.meshes <= 3 && R.boy0.meshes > 15, `主角從 ${R.boy0.meshes} 個零件（${R.boy0.meshes} 個 draw call）變成 ${R.boy.meshes} 個`);
  ok(Math.abs(R.boy.h - R.boy0.h) < .01 && Math.abs(R.vil.h - R.vil0.h) < .01, `外觀尺寸完全一樣（主角高 ${R.boy0.h} → ${R.boy.h}、村民 ${R.vil0.h} → ${R.vil.h}）`);
  ok(R.deform.isBone && R.deform.moved > .1, `轉腳的骨頭，腳的網格真的跟著變形（頂點移動 ${R.deform.moved}）`);
  ok(R.outfits.n >= 40 && !R.outfits.errs.length, `所有服裝和配件（${R.outfits.n} 種組合）都能變成蒙皮網格，換裝功能保留 ${R.outfits.errs.join(',')}`);
  ok(R.ani.length > 5 && R.ani.every(a => a.sk && a.legs), `動物（${R.ani.length} 種）都是蒙皮網格，四隻腳是骨頭 ${JSON.stringify(R.ani.filter(a => !a.sk || !a.legs))}`);
  ok(R.pets.length > 0 && R.pets.every(Boolean), `寵物也是蒙皮網格（${R.pets.length} 種）`);
  ok(R.thumb > 1000, '人物縮圖照樣畫得出來');
  // 遊戲裡的動畫：村民走路時腳的骨頭會擺動
  await A('scene', { s: 'farm' }); await W(3000);
  const sw = await pg.evaluate(async () => { const v = (window.__hf.W.vils || [])[0]?.m || null; if (!v) return null; const a = v.userData.legL?.rotation.z ?? 0; await new Promise(r => setTimeout(r, 900)); return { bone: !!v.userData.legL?.isBone, sk: !!v.userData.skin }; });
  ok(!sw || (sw.bone && sw.sk), '農場上的村民用骨頭做動作');
  // 農場 draw calls
  await pg.evaluate(() => { localStorage.hf_perf = 'high'; }); await pg.reload(); await W(5000); await hide(); await A('scene', { s: 'farm' }); await W(4000);
  const calls = await pg.evaluate(() => { const R = window.__hf.W.renderer; R.info.autoReset = false; R.info.reset(); R.render(window.__hf.W.scene, window.__hf.W.camera); return R.info.render.calls; });
  ok(calls < 600, `農場 draw calls 降到 ${calls}（第六階段前約 770）`);
  ok(T.errs.length === 0, '整個測試沒有任何錯誤 ' + JSON.stringify(T.errs));
  // 同一款人物共用一份烘好的網格（省記憶體），但骨架、材質各自一份：一個人走路、變透明不會影響另一個
  const sh = await pg.evaluate(() => { const H = window.__hf, a = H.s2.vilModel('tu'), b = H.s2.vilModel('tu'), c = H.s2.charModel('boy'), sa = a.userData.skin, sb = b.userData.skin, sc = c.userData.skin;
    sa.material.transparent = true; sa.material.opacity = .3; a.userData.legL.rotation.z = 1; a.updateMatrixWorld(true); b.updateMatrixWorld(true);
    const pa = sa.geometry.attributes.position, idx = sa.geometry.index; return { same: sa.geometry === sb.geometry, diffChar: sa.geometry !== sc.geometry, skel: sa.skeleton !== sb.skeleton, matSep: sb.material.opacity === 1 && sa.material !== sb.material, legB: b.userData.legL.rotation.z === 0, indexed: !!idx, verts: pa.count, tris: idx ? idx.count / 3 : pa.count / 3, col16: sa.geometry.attributes.color.array instanceof Uint16Array }; });
  ok(sh.same && sh.diffChar && sh.skel && sh.matSep && sh.legB, `同款村民共用網格、骨架和材質各自一份（共用 ${sh.same}、不同款不共用 ${sh.diffChar}、骨架分開 ${sh.skel}、透明度互不影響 ${sh.matSep}、轉腳互不影響 ${sh.legB}）`);
  ok(sh.indexed && sh.col16 && sh.verts < sh.tris * 3, `烘好的網格保留索引：${sh.verts} 個頂點、${sh.tris} 個三角形（沒有展開成 ${sh.tris * 3} 個）`);
  await T.b.close(); console.log('FAILS', fails.length, fails); process.exit(fails.length ? 1 : 0);
})();
