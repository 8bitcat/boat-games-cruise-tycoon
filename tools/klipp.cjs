// Tre korta stående filmer (1080×1920, 30 bilder/s) till egna kanaler. node tools/klipp.cjs [vaxer|avgang|pool …] → app/store/klipp/<namn>.mp4
// Klockan är pausad och varje bild ritas av spelets egen motor, utan menyer. Inget ljud: musiken väljs när klippet läggs upp.
const fs = require('fs'), { execFileSync } = require('child_process'), UT = 'app/store/klipp', F = 30;
const T = ['hytt', 'kaffe', 'pool', 'matsal', 'solstolar', 'lekrum', 'butik', 'fruktbar', 'hytt', 'bibliotek', 'bio', 'gym', 'spa', 'hytt', 'minigolf', 'teater', 'glassbar', 'akvarium', 'rutschkana', 'galleri', 'observatorium', 'balsal', 'hytt'], PL = [3, 5, 6, 8, 10, 12, 14, 17, 20, 23];
const FILM = {
  async vaxer(k) {
    await k.lage({ klass: 1, rum: [['hytt', 1], ['kaffe', 1]], hamn: 'masvik' }); k.text('It starts with a tiny ferry', 0); await k.ta(45); let n = 2;
    for (let c = 1; c <= 10; c++) { if (c > 1) { await k.e((c) => { const s = __spel; s.S().klass = c; s.W.konfetti(26); }, c); } if (c === 3) k.text('Add a room. Then another.', 0); if (c === 7) k.text('Keep building …', 0);
      while (n < PL[c - 1]) { await k.e(([i, t, n]) => { const s = __spel, W = s.W; s.S().rum[i] = { t, n, k: 0 }; W.E.nytt[i] = 1.2; W.E.pop[i] = 1.2; const p = W.plats(i); W.gnista(p.x + 28, p.y + 17, 14); }, [n, T[n], 3 + c * 2]); n++; await k.ta(c < 4 ? 13 : 9); } await k.ta(c < 4 ? 10 : 5); }
    k.text('Now she is an ocean liner!', 0); await k.e(() => __spel.W.konfetti(60)); await k.ta(75); await k.slut(); },
  async avgang(k) {
    await k.lage({ klass: 6, rum: T.slice(0, 12).map((t, i) => [t, 6 + i]), hamn: 'masvik' }); k.text('All aboard?', 0); await k.ta(50); k.text('Cast off!', 0);
    await k.e(() => { const s = __spel; s.G.avgang('korallvik'); s.V.onsk.length = 0; }); await k.ta(110); k.text('Look, a dolphin!', 0); await k.e(() => { __spel.V.hand = { typ: 'delfin', kvar: 14, tid: 14 }; }); await k.ta(120);
    k.text('Next stop: Coral Cove', 0); await k.e(() => { const r = __spel.S().resa, nu = Date.now(); r.start = nu - 590e3; r.fram = nu + 8500; __spel.V.hand = null; __spel.V.onsk.length = 0; }); await k.ta(150); await k.slut(); },
  async pool(k) {
    await k.lage({ klass: 6, rum: T.slice(0, 12).map((t, i) => [t, i === 2 ? 1 : 8 + i]), hamn: 'korallvik' }); await k.zoom(2); k.text('One pool. Five makeovers.', 0); await k.ta(60);
    for (const [n, t] of [[5, 'Level 5'], [10, 'Level 10'], [15, 'Level 15'], [20, 'Level 20']]) { k.text(t, 0); await k.e((n) => { const s = __spel, W = s.W, p = W.plats(2); s.S().rum[2].n = n; W.E.pop[2] = 1.2; W.gnista(p.x + 28, p.y + 17, 26); }, n); await k.ta(52); }
    k.text('Palm trees? Of course.', 0); await k.e(() => { const s = __spel, W = s.W, p = W.plats(2); s.S().ager = { tropik: 1 }; W.E.pop[2] = 1.2; W.gnista(p.x + 28, p.y + 17, 34); }); await k.ta(80); await k.zoom(null); k.text('Your ship, your holiday', 0); await k.ta(60); await k.slut(); },
};
const valda = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(FILM);
require('./prov/pw.cjs').kor(async (_, b, __, bl) => { fs.mkdirSync(UT, { recursive: true });
  await Promise.all(valda.map(async (namn) => { const c = await bl.newContext({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 }), p = await c.newPage(); p.on('pageerror', (e) => console.log('SIDFEL', namn, e.message)); await p.route(/8bitcat\.io|github\.io/, (r) => r.abort());
    await p.clock.install({ time: new Date('2026-06-15T11:00:00') }); await p.goto(b + '/index.html?lang=en&notch=0,30&spela=1&testkop=1&utanguide=1&testnotis=1'); await p.waitForFunction(() => window.__spel); await p.clock.runFor(600);
    await p.evaluate(() => { __spel.forsta(false); __spel.slutaGuide(); __spel.KO.length = 0; __spel.stang(); }); await p.clock.runFor(800); await p.clock.pauseAt((await p.evaluate(() => Date.now())) + 500);
    const D = `tools/out/klipp/${namn}`; fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); let nr = 0, z = null, tx = '', tn = 0, kort = 0;
    const k = { e: (f, a) => p.evaluate(f, a), text(t) { tx = t; tn = nr; }, zoom: async (i) => { z = i; },
      lage: (o) => p.evaluate((o) => { const s = __spel, S = s.S(); Object.assign(S, { klass: o.klass, hamn: o.hamn, resa: null, stj: 100, ager: {}, pers: { steward: 3, kock: 2, badvakt: 1, musiker: 1 } }); S.rum = o.rum.map(([t, n]) => ({ t, n, k: 0 })); S.guide.klar = true; s.KO.length = 0; }, o),
      async ta(n) { for (let i = 0; i < n; i++) { await p.clock.runFor(1000 / F); nr++;
        const d = await p.evaluate(([z, tx, a, kort, yt]) => { const { W, R, V } = __spel, g = R.g, c = document.getElementById('spel'); __spel.KO.length = 0; V.onsk.length = 0; for (const r of __spel.S().rum) if (r) r.k = 0; R.ram(); R.nyBild(); W.rita(0, { utanMynt: true }); for (const q of W.E.sma) R.rect(q.x, q.y, q.s, q.s, q.c);
          if (z != null) { const q = W.plats(z), f = 3, w = R.W / f, h = R.HJ / f, sx = Math.max(0, Math.min(R.W - w, q.x + 28 - w / 2)), sy = Math.max(0, q.y + 17 - h / 2), u = c.width / R.W; const t = document.createElement('canvas'); t.width = c.width; t.height = c.height; t.getContext('2d').drawImage(c, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(t, Math.round(sx) * u, Math.round(sy) * u, w * u, h * u, 0, 0, R.W, R.HJ); }
          const y0 = yt; if (kort) R.alfa(.55 * Math.min(1, kort / 10), () => R.rect(0, 0, R.W, R.HJ, 0x2a1c1e));
          const rad = (t, y, s, c1 = 0xfff8ec) => R.txt(t, R.W / 2, y, { a: 'm', s, c: c1, k: 0x4c2c1c, kb: 5, max: R.W - 24 });
          if (kort) { rad('Boat Games:', R.HJ * .4, 20); rad('Cruise Tycoon', R.HJ * .4 + 26, 24, 0xfff0a0); rad('Free on the App Store', R.HJ * .4 + 56, 14); } else if (tx) { const y = y0 + Math.round((1 - Math.min(1, a / 5)) * 6), b = Math.ceil(R.bredd(tx, 16, 1)) + 20, x = Math.round((R.W - b) / 2); R.rect(x - 2, y - 19, b + 4, 28, 0x4c2c1c); R.rect(x - 1, y - 20, b + 2, 30, 0x4c2c1c); R.rect(x, y - 18, b, 26, 0xfff8ec); R.rect(x, y + 6, b, 2, 0xe8d4a8); R.txt(tx, R.W / 2, y, { a: 'm', s: 16, c: 0x4a2c20 }); }
          return c.toDataURL('image/jpeg', .93); }, [z, tx, nr - tn, kort, namn === 'vaxer' ? 396 : 66]);
        if (kort) kort++; fs.writeFileSync(`${D}/f${String(nr).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); } },
      async slut() { z = null; kort = 1; await k.ta(70); } };
    await FILM[namn](k); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(F), '-i', `${D}/f%05d.jpg`, '-vf', 'scale=1080:1920:flags=neighbor', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${UT}/${namn}.mp4`]);
    console.log(namn, nr, 'bilder', (nr / F).toFixed(1), 's'); await c.close(); })); });
