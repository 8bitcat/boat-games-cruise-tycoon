// Bilderna till App Store-händelsen «Snöresan»: fartyget till havs under norrskenet med isberg, snö och snögubbar i rummen. node tools/handelsebild.cjs
//   → app/store/event/sno/kort.jpg (1920×1080) och sida.jpg (1080×1920), utan text (App Store skriver namnet själv)
const fs = require('fs'), UT = 'app/store/event/sno';
require('./prov/pw.cjs').kor(async (_, b, __, bl) => { fs.mkdirSync(UT, { recursive: true });
  const ta = async (fil, w, h, dpr, ky) => { const c = await bl.newContext({ viewport: { width: w / dpr, height: h / dpr }, deviceScaleFactor: dpr }), p = await c.newPage(); p.on('pageerror', (e) => console.log('SIDFEL', e.message));
    await p.goto(b + '/index.html?lang=en&notch=0,0&spela=1&testkop=1&utanguide=1&testnotis=1'); await p.waitForFunction(() => window.__spel); await p.waitForTimeout(400);
    await p.evaluate(() => { const s = __spel, S = s.S(); s.forsta(false); s.slutaGuide(); s.KO.length = 0; const t = ['hytt', 'kaffe', 'spa', 'bibliotek', 'matsal', 'bio', 'hytt', 'glassbar', 'lekrum']; S.klass = 4; S.stj = 900; S.hamn = 'norrskar'; S.resa = { till: 'norrskar', start: Date.now() - 6e5, fram: Date.now() + 6e6, onsk: 0, tid: 7200 }; S.tema = { m1: 1 };
      S.rum = t.map((x, i) => ({ t: x, n: 12 + i, k: 0, d: i % 2 ? 'm1' : undefined })); S.pers = { steward: 3, kock: 2 }; s.stang(); });
    await p.waitForTimeout(4500);
    const d = await p.evaluate(async (ky) => { const { W, R } = __spel, H = await import('/js/hav.js'); __spel.V.onsk.length = 0; W.K.y = ky; W.E.kaj = 0; W.E.sma.length = 0; R.ram(); R.nyBild(); W.rita(0, { utanMynt: true }); const hor = W.wy - 26 + Math.round(ky * .35), is = H.hamnBild('isfjorden', 'norr'), v = Math.round(R.W / 2 - 93), h = Math.round(R.W / 2 + 92); R.g.save(); R.g.beginPath(); R.g.rect(0, 0, v, hor + 1); R.g.rect(h, 0, R.W, hor + 1); R.g.clip(); R.spr(is, v - is.width + 2, hor - H.HO + 1); R.spr(is, h - 2, hor - H.HO + 1); R.g.restore();
      let f = 7; const r = () => (f = (f * 16807) % 2147483647) / 2147483647; for (let i = 0; i < R.W * R.HJ / 260; i++) { const x = r() * R.W | 0, y = r() * R.HJ | 0, st = r() < .28 ? 2 : 1; R.rect(x, y, st, st, r() < .5 ? 0xfff8ec : 0xe0f0f8); }
      R.slutBild(); return [document.getElementById('spel').toDataURL('image/png'), R.W, R.HJ, R.U]; }, ky);
    console.log(fil, d.slice(1)); fs.writeFileSync(`${UT}/${fil}.png`, Buffer.from(d[0].split(',')[1], 'base64'));
    require('child_process').execFileSync('python', ['-c', `from PIL import Image\nim=Image.open('${UT}/${fil}.png').convert('RGB');print(im.size);im.resize((${w},${h}),Image.NEAREST).save('${UT}/${fil}.jpg',quality=93)`], { stdio: 'inherit' }); fs.unlinkSync(`${UT}/${fil}.png`); await c.close(); };
  await Promise.all([ta('kort', 1920, 1080, 4, +(process.argv[2] ?? -14)), ta('sida', 1080, 1920, 4, +(process.argv[3] ?? -90))]); });
