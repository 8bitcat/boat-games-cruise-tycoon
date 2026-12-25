// provköp av varje produkt från varje plats: tacktexten, vad som låstes upp och vad som skickas till statistiken
// node kop.cjs [1|avbrutet|fel] [bara den här varan]
const SV = process.argv[2] || '1';
const FALL = [['startkista', 'butik'], ['alltombord', 'butik'], ['berit', 'butik'], ['tropik', 'butik'], ['polar', 'butik'], ['polar', 'erbj'], ['parlpase', 'butik'], ['parlskatt', 'butik'], ['startkista', 'erbj'], ['tropik', 'erbj'], ['berit', 'borta'], ['parlpase', 'brist'], ['alltombord', 'butik', 'berit'], ['berit', 'butik', 'alltombord']].filter((f) => !process.argv[3] || f[0] === process.argv[3]);
require('./pw.cjs').kor(async (_, b, __, bl) => {
  const ett = async ([k, plats, fore]) => { const c = await bl.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true }), p = await c.newPage(); p.on('pageerror', (e) => console.log('SIDFEL', e.message));
    await p.goto(b + `/index.html?lang=en&notch=59,34&spela=1&utanguide=1&testkop=${SV}&testnotis=1`); await p.waitForFunction(() => window.__spel); await p.waitForTimeout(400);
    const r = await p.evaluate(async ([k, plats, fore]) => {
      const s = __spel, st = [], v = (ms) => new Promise((r) => setTimeout(r, ms)); s.forsta(false); s.slutaGuide?.(); await v(80); s.KO.length = 0; s.stang(); await v(250); s.KO.length = 0;
      const o = window.stats8 || {}; for (const n of Object.keys(o)) if (typeof o[n] === 'function') { const f = o[n]; try { o[n] = (...a) => { if (/kop|butik|^h$/i.test(n)) st.push(n + ':' + a.slice(0, 2).join('/')); return f.apply(o, a); }; } catch { /* frusen */ } }
      if (fore) s.G.ge(fore);
      const S = s.S(), f0 = { p: S.parlor, a: JSON.stringify(S.ager), f: S.folke };
      if (plats === 'butik') s.oppna('butik'); if (plats === 'erbj') { S.erbj[k] = Date.now(); s.oppna('erbj', { k }); }
      if (plats === 'borta') s.oppna('borta', { b: { sek: 20000, mynt: 5400, fullt: 1, tak: 14400, merMedBerit: 3000 }, ber: 1 }); if (plats === 'brist') s.oppna('brist', { p: 900, valuta: 'p' });
      const id = { butik: 'kop:' + k, erbj: 'erbkop', borta: 'bortaberit', brist: 'bkop' }[plats]; let hit; await v(450); for (let i = 0; i < 40 && !(hit = s.R.HIT.find((h) => h.id === id) || s.R.HIT.find((h) => plats === 'butik' && String(h.id).endsWith(k))); i++) { if (i === 3 && s.P()) s.P().y = 9999; await v(150); } const alla = s.R.HIT.map((h) => h.id);
      if (!hit) return { saknas: id, alla: alla.slice(-12) };
      (hit.f || hit.fn || hit.gor)?.(); await v(500); for (let i = 0; i < 40 && !['tack', 'svar'].includes(s.P()?.id); i++) await v(150);
      return { ruta: s.P()?.id, ut: s.P()?.d?.ut, svar: s.P()?.d?.t, parlor: S.parlor - f0.p, ager: JSON.stringify(S.ager), folke: S.folke !== f0.f, st: st.filter((x) => !/^h:(?!pengar|kop|erb)/.test(x)) };
    }, [k, plats, fore]);
    console.log(`${k} från ${plats}${fore ? ' efter ' + fore : ''}:`, JSON.stringify(r)); await c.close();
  };
  for (let i = 0; i < FALL.length; i += 2) await Promise.all(FALL.slice(i, i + 2).map(ett));
}).catch((e) => console.log(e.message));
