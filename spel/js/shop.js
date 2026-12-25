// Köpen i App Store (StoreKit 2 via @capgo/native-purchases). Id i App Store Connect: <bundle>.<nyckel>
// (asc/asc-iap.mjs skapar dem). once = engångsköp som går att återställa, annars förbrukas köpet.
// I webbläsaren svarar kop() 'web'. ?testkop=1 låtsas att köpet gick igenom (proven).
import { BUNDLE } from './config.js';
import { T } from './i18n.js';

const Q = (() => { try { return new URLSearchParams(location.search); } catch { return new URLSearchParams(); } })();
const ios = () => { try { return !!window.Capacitor?.isNativePlatform?.(); } catch { return false; } };
const NP = () => { try { return ios() ? window.Capacitor.Plugins?.NativePurchases || null : null; } catch { return null; } };
const st = () => window.stats8 || null;

// ordningen här är butikens ordning: startpaket, det som är för alltid, pärlorna sist
export const PRODUKTER = {
  startkista: { usd: '$0.99', kr: 12, once: true, ikon: 'kista', namn: ["Captain's Starter Chest", 'Kaptenens startkista'],
    text: ["100 pearls, a golden ship's bell and purser Folke, who grants a wish every minute.", '100 pärlor, en skeppsklocka i guld och pursern Folke, som uppfyller en önskan i minuten.'] },
  alltombord: { usd: '$9.99', kr: 119, once: true, ikon: 'krona', namn: ['All Aboard', 'Allt ombord'],
    text: ['Berit, the Tropical Pack, three hull colours and 300 pearls.', 'Berit, Tropikpaketet, tre skrovfärger och 300 pärlor.'],
    delar: ['berit', 'tropik'], deltext: ['Berit ({0}), the Tropical Pack ({1}), three hull colours and 300 pearls.', 'Berit ({0}), Tropikpaketet ({1}), tre skrovfärger och 300 pärlor.'] },
  berit: { usd: '$4.99', kr: 59, once: true, ikon: 'berit', namn: ['Pilot Berit', 'Lotsen Berit'],
    text: ['Collects the coins in every room and earns for 10 hours while you are away, instead of 4.', 'Hämtar mynten i alla rum och tjänar i 10 timmar medan du är borta, i stället för 4.'] },
  tropik: { usd: '$6.99', kr: 79, once: true, ikon: 't_palm', namn: ['Tropical Pack', 'Tropikpaketet'],
    text: ['A tiki bar, a palm pool and twelve tropical decorations.', 'Tikibar, palmpool och tolv tropiska dekorationer.'] },
  polar: { usd: '$6.99', kr: 79, once: true, nytt: true, ikon: 'p_pingvin', namn: ['Polar Pack', 'Polarpaketet'],
    text: ['An ice bar, a sauna with a hot tub and twelve winter decorations.', 'Isbar, bastu med badtunna och tolv vinterdekorationer.'] },
  parlpase: { parlor: true, usd: '$2.99', kr: 29, ikon: 'parlpase', namn: ['Pearl Pouch', 'Pärlpåse'], text: ['170 pearls.', '170 pärlor.'] },
  parlskatt: { parlor: true, usd: '$19.99', kr: 249, ikon: 'parlskatt', namn: ['Pearl Treasure', 'Pärlskatt'], text: ['1,300 pearls.', '1 300 pärlor.'], marke: ['Most pearls', 'Flest pärlor'] },
};
const FORLED = BUNDLE + '.';
const LATSAS = Q.has('testkop');
export const kanKopa = () => !!NP() || LATSAS;
const priser = {};
export const pris = (k) => priser[k] || (NP() ? '...' : PRODUKTER[k].usd);   // kopkollen: inget pris förrän App Store har svarat

// ett nytt köp syns först när App Store har svarat med ett pris för det (före godkännandet finns det inte där)
export const finns = (k) => !PRODUKTER[k].nytt || !NP() || !!priser[k];
// texten under namnet. Allt ombord visar vad delarna kostar var för sig, när priserna är hämtade.
export const text = (k) => { const p = PRODUKTER[k], d = (p.delar || []).map(pris); return d.length && !d.includes('...') ? T(p.deltext, ...d) : T(p.text); };

let ge = () => [], sett = () => false, minns = () => {}, ager = () => false;
export function kopplaKop(o){ ge = o.ge; sett = o.sett; minns = o.minns; ager = o.ager; }

// det som det senaste köpet verkligen låste upp: tacktexten bygger på det (APPLE-FEL D4)
export let senast = null;
function boka(tx){
  const id = String(tx?.productIdentifier || '');
  if(!id.startsWith(FORLED) || tx.revocationDate) return null;
  const k = id.slice(FORLED.length); if(!PRODUKTER[k]) return null;
  const tid = String(tx.transactionId || tx.id || '');
  if(tid && sett(tid)) return null;
  const gick = ge(k); if(tid) minns(tid); senast = { k, gick };
  return gick && gick.length ? k : null;
}
let pagar = false;
// svar: 'ok' | 'avbrutet' | 'vantar' | 'fel' | 'web' | 'agt'
export async function kop(k, plats){
  const p = PRODUKTER[k]; if(!p) return 'fel';
  if(p.once && ager(k)) return 'agt';
  try { st()?.kopStart(k, plats); } catch { /* inget */ }
  const np = NP();
  if(!np){ if(LATSAS){ const f = Q.get('testkop'); if(f === 'avbrutet' || f === 'fel'){ try { f === 'fel' ? st()?.kopFel(k, plats, 'testfel') : st()?.kopAvbrutet(k, plats, 'avbrot'); } catch { /* inget */ } return f; } senast = { k, gick: ge(k) }; try { st()?.kop(k, p.kr, 'SEK', plats); } catch { /* inget */ } return 'ok'; } return 'web'; }
  pagar = true;
  try {
    const tx = await np.purchaseProduct({ productIdentifier: FORLED + k, productType: 'inapp', quantity: 1, isConsumable: !p.once });
    senast = null; if(!boka(tx) && !tx?.transactionId) senast = { k, gick: ge(k) };
    const ps = String(pris(k));
    try { st()?.kop(k, parseFloat(ps.replace(/[^0-9.,]/g, '').replace(',', '.')) || p.kr, ps.replace(/[0-9.,\s]/g, '').slice(0, 3) || 'USD', plats); } catch { /* inget */ }
    return 'ok';
  } catch(e){
    const m = String(e?.message || e || '');
    const svar = /pending|deferred/i.test(m) ? 'vantar' : /cancel/i.test(m) ? 'avbrutet' : 'fel';
    try { if(svar === 'avbrutet') st()?.kopAvbrutet(k, plats, 'avbrot'); else if(svar === 'vantar') st()?.kopVantar(k, plats); else st()?.kopFel(k, plats, m.slice(0, 80)); } catch { /* inget */ }
    return svar;
  } finally { pagar = false; }
}
// antal engångsköp som kom tillbaka, eller 'web' / 'fel'
export async function aterstall(tyst = false){
  const np = NP(); if(!np) return LATSAS ? 0 : 'web';
  try {
    if(!tyst){ await np.restorePurchases(); try { st()?.aterstall(); } catch { /* inget */ } }
    const r = await np.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true });
    let n = 0; for(const tx of r?.purchases || []) if(boka(tx)) n++;
    return n;
  } catch { return 'fel'; }
}
export function startaKop(nyhet){
  const np = NP(); if(!np) return;
  try { np.addListener?.('transactionUpdated', (tx) => { const k = boka(tx); if(k){ if(!pagar) try { st()?.h('kop'); } catch { /* inget */ } nyhet?.(k); } }); } catch { /* inget */ }
  np.getProducts({ productIdentifiers: Object.keys(PRODUKTER).map(k => FORLED + k), productType: 'inapp', vantaTills: true }).then((r) => {
    for(const pr of r?.products || []){ const k = String(pr.identifier || pr.productIdentifier || '').slice(FORLED.length);
      if(PRODUKTER[k] && pr.priceString) priser[k] = String(pr.priceString).replace(/[\u00a0\u202f\u2009]/g, ' '); }
    nyhet?.(null);
  }).catch(() => {});
  setTimeout(() => aterstall(true).then(n => { if(n > 0) nyhet?.(null); }).catch(() => {}), 3000);
}
