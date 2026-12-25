try { await import('file:///C:/GamesProjects/_lock/asc-vakt.mjs'); } catch { /* gemensam spärr för Apples timkvot, se APPSTORE-AUTOMATION.md */ }
// Prov av första bilden (rapporten p3): genomskärningen (dagens sida) mot avgången och sjökortet. En tredjedel av besökarna ser var och en.
// Kör först när 1.0.1 är ute, eftersom de omritade bilderna följer med den. Provet går i ett EGET inskick och startas efter godkännandet.
//   node asc/asc-ppo.mjs lista | skapa | skicka | starta
import fs from 'fs';
import crypto from 'crypto';

const ISS = '08e19ca3-bbeb-4a09-8096-06f1e3eb6e4b', KID = '94H7H2CY53', APP = '6851410035';
const KEYFILE = 'C:/Users/palss/Downloads/AuthKey_94H7H2CY53.p8';
const NAMN = 'Första bilden', VARIANTER = { 'Avgången först': 'iphone69-2', 'Sjökortet först': 'iphone69-3' };
const key = fs.readFileSync(KEYFILE, 'utf8');
const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
function jwt() {
  const now = Math.floor(Date.now() / 1000);
  const h = b64({ alg: 'ES256', kid: KID, typ: 'JWT' }), p = b64({ iss: ISS, iat: now - 60, exp: now + 1140, aud: 'appstoreconnect-v1' });
  return `${h}.${p}.${crypto.sign('sha256', Buffer.from(`${h}.${p}`), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`;
}
const API = 'https://api.appstoreconnect.apple.com';
async function call(method, p, body, forsok = 0) {
  const r = await fetch(p.startsWith('http') ? p : API + p, { method, headers: { Authorization: `Bearer ${jwt()}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 429 && forsok < 40) { console.log('ASC svarar 429 – väntar 60 s'); await new Promise((ok) => setTimeout(ok, 60_000)); return call(method, p, body, forsok + 1); }
  const txt = await r.text();
  let j = null; try { j = JSON.parse(txt); } catch { /* tomt svar */ }
  if (!r.ok) { const e = new Error(`${method} ${p} → ${r.status}: ${txt.slice(0, 700)}`); e.status = r.status; throw e; }
  return j;
}
async function alla(p) { const out = []; let next = p; while (next) { const j = await call('GET', next); out.push(...(j.data || [])); next = j.links?.next || null; } return out; }
const rel = (type, id) => ({ data: { type, id } });
const tester = () => alla(`/v1/apps/${APP}/appStoreVersionExperimentsV2?limit=50`);

const cmd = process.argv[2] || 'lista';
if (cmd === 'lista') {
  const t = await tester();
  if (!t.length) console.log('inga tester');
  for (const e of t) console.log(`${e.attributes.name}: ${e.attributes.state} · ${e.attributes.trafficProportion} % · start ${e.attributes.startDate || '–'} (${e.id})`);
}
if (cmd === 'skapa') {
  const ute = (await alla(`/v1/apps/${APP}/appStoreVersions?filter[platform]=IOS&filter[appStoreState]=READY_FOR_SALE&limit=5`));
  if (!ute.some((v) => v.attributes.versionString !== '1.0')) { console.log(`VÄNTA: de omritade bilderna kommer ut med 1.0.1 – till salu nu: ${ute.map((v) => v.attributes.versionString).join(', ') || 'ingen'}`); process.exit(2); }
  let e = (await tester()).find((x) => x.attributes.name === NAMN);
  if (!e) { e = (await call('POST', '/v2/appStoreVersionExperiments', { data: { type: 'appStoreVersionExperiments', attributes: { name: NAMN, platform: 'IOS', trafficProportion: 67 }, relationships: { app: rel('apps', APP) } } })).data; console.log(`+ test ${NAMN} (${e.id})`); }
  const beh = await alla(`/v2/appStoreVersionExperiments/${e.id}/appStoreVersionExperimentTreatments`);
  const sprak = (await alla(`/v1/appStoreVersions/${ute[0].id}/appStoreVersionLocalizations?limit=50`)).map((l) => l.attributes.locale);
  for (const [namn, forst] of Object.entries(VARIANTER)) {
    let t = beh.find((x) => x.attributes.name === namn);
    if (!t) { t = (await call('POST', '/v1/appStoreVersionExperimentTreatments', { data: { type: 'appStoreVersionExperimentTreatments', attributes: { name: namn }, relationships: { appStoreVersionExperimentV2: rel('appStoreVersionExperiments', e.id) } } })).data; console.log(`+ variant ${namn} (${t.id})`); }
    // Apple kopierar originalets bilder in i varianten: lägg variantens bild först på varje språk
    const lok = await alla(`/v1/appStoreVersionExperimentTreatments/${t.id}/appStoreVersionExperimentTreatmentLocalizations?limit=50`);
    for (const locale of sprak) {
      const l = lok.find((x) => x.attributes.locale === locale) || (await call('POST', '/v1/appStoreVersionExperimentTreatmentLocalizations', { data: { type: 'appStoreVersionExperimentTreatmentLocalizations', attributes: { locale }, relationships: { appStoreVersionExperimentTreatment: rel('appStoreVersionExperimentTreatments', t.id) } } })).data;
      for (const set of await alla(`/v1/appStoreVersionExperimentTreatmentLocalizations/${l.id}/appScreenshotSets`)) {
        const b = await alla(`/v1/appScreenshotSets/${set.id}/appScreenshots`), ar = (q) => (q.attributes.fileName || '').startsWith(forst), ord = [...b.filter(ar), ...b.filter((q) => !ar(q))];
        if (!b.some(ar)) { console.log(`  ✗ ${locale}: hittar inte ${forst}`); process.exitCode = 1; continue; }
        await call('PATCH', `/v1/appScreenshotSets/${set.id}/relationships/appScreenshots`, { data: ord.map((q) => ({ type: 'appScreenshots', id: q.id })) }); console.log(`  ${namn} ${locale}: ${ord.map((q) => q.attributes.fileName).join(', ')}`);
      }
    }
  }
  console.log('klart – skicka till granskning: node asc/asc-ppo.mjs skicka');
}
if (cmd === 'starta') {
  const e = (await tester()).find((x) => x.attributes.name === NAMN);
  if (!e) throw new Error('inget test ' + NAMN);
  await call('PATCH', `/v2/appStoreVersionExperiments/${e.id}`, { data: { type: 'appStoreVersionExperiments', id: e.id, attributes: { started: true } } });
  console.log(`✓ ${NAMN} startat`);
}
if (cmd === 'skicka') {
  const e = (await tester()).find((x) => x.attributes.name === NAMN);
  if (!e) throw new Error('inget test ' + NAMN + ' – kör skapa först');
  if (e.attributes.state !== 'PREPARE_FOR_SUBMISSION') { console.log(`${NAMN}: ${e.attributes.state} – inget att skicka`); process.exit(0); }
  const rs = (await call('POST', '/v1/reviewSubmissions', { data: { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: rel('apps', APP) } } })).data;
  try {
    await call('POST', '/v1/reviewSubmissionItems', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: rel('reviewSubmissions', rs.id), appStoreVersionExperimentV2: rel('appStoreVersionExperiments', e.id) } } });
    await call('PATCH', `/v1/reviewSubmissions/${rs.id}`, { data: { type: 'reviewSubmissions', id: rs.id, attributes: { submitted: true } } });
    console.log(`✓ ${NAMN} inskickat till granskning (${rs.id})`);
  } catch (err) {
    try { await call('PATCH', `/v1/reviewSubmissions/${rs.id}`, { data: { type: 'reviewSubmissions', id: rs.id, attributes: { canceled: true } } }); } catch { /* tomt utkast får ligga */ }
    throw err;
  }
}
