// Skärmbilder till App Store ur det riktiga spelet, med en träskylt och en rubrik ovanför (tools/butik/rubriker.json).
//   node tools/storebilder.cjs en,sv,…   → app/store/skarmbilder/<språk>/iphone69-N.png (1320×2868, RGB)
//   node tools/storebilder.cjs iap       → app/store/iap/granskning.jpg (butiken med köpen, 1206×2622)
const fs = require('fs'), path = require('path'), ROT = path.resolve(__dirname, '..'), RUB = JSON.parse(fs.readFileSync(path.join(__dirname, 'butik/rubriker.json'), 'utf8'));
const IAP = process.argv[2] === 'iap', SPR = IAP ? ['en'] : (process.argv[2] || 'en').split(','), M = IAP ? { width: 402, height: 874 } : { width: 400, height: 800 };
const spar = () => { const d = new Date(), dag = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, K = 8, pl = 17;
  const t = ['hytt', 'kaffe', 'pool', 'bio', 'matsal', 'lekrum', 'glassbar', 'gym', 'akvarium', 'bibliotek', 'balsal', 'spa', 'solstolar', 'fruktbar', 'minigolf', 'teater', 'hytt'];
  const nu = [12, 11, 16, 20, 15, 17, 10, 15, 20, 11, 15, 16, 12, 10, 15, 16, 20], de = ['tavla', 'vaxt', null, 'lampa', 'blommor', null, 'vimpel'];
  localStorage.setItem('saltbullen.spar', JSON.stringify({ v: 1, mynt: 148200, parlor: 240, stj: 1290, klass: K, rum: t.slice(0, pl).map((t, i) => ({ t, n: nu[i], k: i % 4 ? 0 : 900, d: de[i % 7] || undefined })), pers: { steward: 5, kock: 4, badvakt: 3, musiker: 3, vardinna: 2 }, hamn: 'citronstad', souv: { masvik: 4, fyrholmen: 4, korallvik: 3, citronstad: 4, dimmo: 2, palmsund: 3, kryddhamn: 1 }, rader: { masvik: 1, fyrholmen: 1, citronstad: 1 }, byggda: Object.fromEntries(t.map((x) => [x, 1])), dekor: ['tavla', 'vaxt', 'lampa', 'blommor', 'vimpel'], guide: { steg: 13, klar: true }, tips: { hand: 1, onsk: 1 }, resor: 60, pass: 9, dagar: ['a', 'b', 'c', 'd', dag], dag: { d: dag, i: 4, gava: dag, flaska: dag, barg: 0, gast: { typ: 'onsk', vem: 3, n: 2, tagen: false } }, erbj: { startkista: IAPF ? Date.now() - 36e5 : 1, berit: Date.now(), tropik: 1, alltombord: 1 }, sist: Date.now() })); };
require('./prov/pw.cjs').kor(async (_, b, __, bl) => {
  const ett = async (L) => { const c = await bl.newContext({ viewport: M, deviceScaleFactor: 3, hasTouch: true }), p = await c.newPage(); p.on('pageerror', (e) => console.log('SIDFEL', L, e.message));
    await p.route(/8bitcat\.io|github\.io/, (r) => r.fulfill({ status: 503, body: '' })); await p.addInitScript(`(${spar.toString().replace('IAPF', IAP)})()`);
    await p.goto(b + `/index.html?lang=${L}&notch=${IAP ? '59,34' : '0,0'}&spela=1&testkop=1&testnotis=1`); await p.waitForFunction(() => window.__spel); await p.waitForTimeout(700); await p.evaluate(() => { __spel.KO.length = 0; __spel.stang(); });
    const ta = async (ms) => { await p.waitForTimeout(ms); return p.screenshot(); }, gor = (f, a) => p.evaluate(f, a), S = [];
    if (IAP) { await gor(() => { __spel.KO.length = 0; __spel.forsta(false); __spel.byt('butik', {}); }); await p.waitForTimeout(700); fs.mkdirSync(path.join(ROT, 'app/store/iap'), { recursive: true }); await p.screenshot({ path: path.join(ROT, 'app/store/iap/granskning.jpg'), type: 'jpeg', quality: 92 }); await gor(() => { __spel.byt('erbj', { k: 'polar' }); }); await p.waitForTimeout(2600); await p.screenshot({ path: path.join(ROT, 'app/store/iap/granskning-polar.jpg'), type: 'jpeg', quality: 92 }); await c.close(); return; }
    S.push(await ta(1800));
    S.push(null); S.push(await (async () => { await gor(() => { __spel.KO.length = 0; __spel.byt('karta', {}); }); return ta(700); })());
    await gor(() => { __spel.byt('rum', { i: 2 }); }); S.push(await ta(700));
    await gor(() => { const s = __spel, S = s.S(); S.resa = null; S.ank = { hamn: 'korallvik', mynt: 42600, stj: 7, betyg: 5, souv: 3 }; s.byt('framme'); }); S.push(await ta(2300));
    await gor(() => { const s = __spel; s.S().ank = null; s.KO.length = 0; s.stang(); s.S().farg = 'bla'; s.G.avgang('korallvik'); s.G.guideOnskan(); s.V.tHand = .5; }); await p.waitForTimeout(1500); await gor(() => __spel.G.guideOnskan()); await p.waitForTimeout(700); await gor(() => __spel.G.guideOnskan()); S[1] = await ta(1300);
    await p.goto(b + '/ikon/butik.html'); await p.waitForFunction(() => window.rita);
    const mapp = path.join(ROT, 'app/store/skarmbilder', L); fs.mkdirSync(mapp, { recursive: true });
    for (let i = 0; i < 5; i++) { const d = await p.evaluate(([s, r, i]) => window.rita('data:image/png;base64,' + s, r, i), [S[i].toString('base64'), RUB[L][i], i]); fs.writeFileSync(path.join(mapp, `iphone69-${i + 1}.png`), Buffer.from(d.split(',')[1], 'base64')); }
    require('child_process').execFileSync('python', ['-c', "import sys,glob;from PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.png'): Image.open(f).convert('RGB').save(f,optimize=True)", mapp]);
    console.log('✓', L); await c.close(); };
  for (let i = 0; i < SPR.length; i += 2) await Promise.all(SPR.slice(i, i + 2).map(ett));
}).catch((e) => console.log(e.message));
