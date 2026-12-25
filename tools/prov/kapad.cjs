// söker avhuggna texter på varje språk: alla hamnar, rum, flikar, erbjudanden och hedersgäster på den smalaste telefonen
const L = (process.argv[2] || 'sv,en,de,fr,es,it,pt,nl,da,nb,fi,pl,tr,id,ms').split(',');
require('./pw.cjs').kor(async (_, b, __, bl) => { const ett = async (l) => { const c = await bl.newContext({ viewport: { width: 375, height: 760 }, deviceScaleFactor: 1 }), p = await c.newPage(); p.on('pageerror', (e) => console.log('SIDFEL', l, e.message));
  await p.goto(b + `/index.html?lang=${l}&notch=20,0&spela=1&testkop=1&testnotis=1`); await p.waitForFunction(() => window.__spel); await p.waitForTimeout(500);
  const r = await p.evaluate(async () => { const s = __spel, S = s.S(), v = (n) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); }); s.forsta(false); s.slutaGuide?.(); await v(5);
    const typer = ['kaffe', 'pool', 'matsal', 'solstolar', 'lekrum', 'butik', 'fruktbar', 'hytt', 'bibliotek', 'bio', 'gym', 'spa', 'minigolf', 'teater', 'glassbar', 'akvarium', 'rutschkana', 'galleri', 'observatorium', 'balsal'];
    Object.assign(S, { klass: 10, stj: 3000, mynt: 12345678, parlor: 1234, hamn: 'citronstad' }); S.rum = typer.map((t, i) => ({ t, n: 1 + i, k: 0 }));
    const vy = async (id, d) => { s.KO.length = 0; s.byt(id, d); await v(14); };
    for (const h of Object.keys(s.B.HAMN)) await vy('karta', { val: h });
    S.resa = null; S.stj = 100; for (const h of Object.keys(s.B.HAMN)) await vy('karta', { val: h });
    for (let i = 0; i < 20; i++) await vy('rum', { i });
    for (const st of [0, 60, 300, 700, 1000, 1500, 1900, 2300, 2900]) { S.stj = st; s.KO.length = 0; s.stang(); await v(8); }
    for (let k = 1; k < 10; k++) { S.klass = k; S.stj = 3000; await vy('bygg', { flik: 'varv' }); S.stj = 0; await vy('bygg', { flik: 'varv' }); }
    S.klass = 10; for (const f of ['farg', 'rum']) await vy('bygg', { flik: f }); await vy('personal', {}); S.stj = 3000; S.pers = { steward: 1, kock: 2, badvakt: 3, musiker: 4, vardinna: 9, maskinist: 10 }; await vy('personal', {});
    for (let i = 0; i < 7; i++) for (const typ of ['onsk', 'resa', 'barg', 'bygg']) { S.dag.gast = { typ, vem: i, n: 1, tagen: false }; try { await vy('kajuta', { flik: 'gast' }); } catch { /* typen finns inte */ } }
    for (const k of ['startkista', 'alltombord', 'berit', 'tropik', 'polar', 'parlpase']) { S.erbj[k] = Date.now(); await vy('erbj', { k }); }
    for (const h of Object.keys(s.B.HAMN)) for (const g of [1, 5]) { S.ank = { hamn: h, mynt: 987654, stj: 30, betyg: g, souv: g === 5 ? 3 : null }; await vy('framme', {}); } S.ank = null;
    await vy('brist', { p: 9e8, valuta: 'm' }); await vy('brist', { p: 9e4, valuta: 'p' }); await vy('butik', {}); await vy('inst', {}); await vy('paus', {});
    // nya skärmarna ur apprapporten: i land, lägg till, stamgäster, veckans kryssning, sjösättning, vännens fartyg
    const G = s.G, D = s.D || {}; S.ager = { polar: 1, tropik: 1 }; S.stam = {}; for (const k of ['edvin', 'signe', 'boris', 'lotta', 'ahmed', 'mira', 'nils', 'carla', 'aila', 'kiko', 'frost', 'zephyr']) S.stam[k] = 12;
    for (const h of Object.keys(s.B.HAMN)) { S.hamn = h; S.land = h; S.dag.land = 0; await vy('land', {}); }
    S.land = 'dimmo'; await vy('land', {}); try { s.P().d.svar = G.gaIland(1); await v(8); } catch { /* visas i f3 */ }
    await vy('stam', {}); for (let y = 0; y < 6; y++) { if (s.P()) s.P().y = y * 160; await v(5); }
    for (let i = 0; i < 12; i++) await vy('stamkort', { i, nytt: i % 2 });
    await vy('kryss', {}); await vy('sjosatt', { i: 0 }); await vy('bygg', { flik: 'varv' }); await vy('kajuta', { flik: 'hylla' }); await vy('kajuta', { flik: 'vanner' });
    await vy('inred', { i: 1 }); for (let y = 0; y < 8; y++) { if (s.P()) s.P().y = y * 110; await v(5); }
    await vy('skepp', { kod: '123456' }); await v(6);
    s.KO.length = 0; s.stang(); await v(20); G.avgang('fyrholmen'); if (S.resa) { S.resa.start = Date.now() - 1e5; S.resa.fram = Date.now() + 9000; await v(20); await vy('lagg', {}); }
    return [...s.R.trunk]; });
  console.log(l, r.length ? JSON.stringify(r) : 'inget avhugget'); await c.close(); };
  for (let i = 0; i < L.length; i += 4) await Promise.all(L.slice(i, i + 4).map(ett)); }).catch((e) => console.log(e.message));
