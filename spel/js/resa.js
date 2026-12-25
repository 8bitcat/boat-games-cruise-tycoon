// Spelets regler utan en enda bildpunkt: fartyget, rummen, resorna, önskningarna och dagliga saker.
// Går att köra i Node (balansagenten): steg(dt), borta(), nollstall() och ge(köp). Tid = Date.now(), slump = Math.random().
import * as B from './balans.js';
import { RUMNAMN, HAMNNAMN, PERSONALNAMN, TROPIK, POLAR, TEMA, GASTUPPDRAG, FARGER, UTFLYKTER, STAMGASTER, FLOTTNAMN } from './data.js';
import { NYCKEL } from './config.js';

export const SPARNYCKEL = NYCKEL + '.spar';
const TOM = () => ({
  v: 1, mynt: B.START.mynt, parlor: B.START.parlor, stj: 0, klass: 1,
  rum: [{ t: 'hytt', n: 1, k: 0 }, { t: 'kaffe', n: 1, k: 0 }, null],     // t = typ, n = nivå, k = mynt i kassan, d = dekoration
  pers: {}, hamn: null, resa: null, ank: null, souv: {}, rader: {}, byggda: { hytt: 1, kaffe: 1 }, last: 1,
  dekor: [], tema: {}, farger: ['rod'], farg: 'rod', stil: {}, ager: {}, folke: false, hoppat: 0,
  dag: { d: '', i: 0, gava: '', flaska: '', barg: 0, gast: null, land: 0, pres: 0 }, dagar: [], pass: 0, erbj: {}, erbjPass: -1, tak: 0,
  guide: { steg: 0, klar: false }, tips: {}, resor: 0, onskade: 0, skapad: Date.now(), sist: Date.now(), tx: [], vk: 0,
  land: null, stam: {}, kryss: null, kryssn: [], namn: 'Saltbullen', flotta: [],
});
export let S = TOM();
export const V = { onsk: [], hand: null, tOnsk: 6, tHand: 25, tFolke: 0, idn: 1 };   // det som inte sparas
let horare = () => {};
export const lyssna = (f) => { horare = f; };
const ropa = (n, d) => { try { horare(n, d); } catch(e){ console.warn(n, e); } };

// ---------- spara och ladda ----------
export function spara(){ S.sist = Date.now(); try { localStorage.setItem(SPARNYCKEL, JSON.stringify(S)); } catch { /* fullt */ } }
export function nollstall(){ S = TOM(); Object.assign(V, { onsk: [], hand: null, tOnsk: 6, tHand: 25, tFolke: 0 }); }
export function ladda(){
  nollstall();
  try { const j = JSON.parse(localStorage.getItem(SPARNYCKEL) || 'null'); if(j && j.v === 1){ const t = TOM(); S = { ...t, ...j, dag: { ...t.dag, ...j.dag }, guide: { ...t.guide, ...j.guide } }; } } catch { /* trasig */ }
  while(S.rum.length < platser()) S.rum.push(null);
  S.pass++; nyDag(); return S;
}
export const dagNu = (ms = Date.now()) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export function nyDag(){
  const d = dagNu(); if(S.dag.d === d) return false;
  if(!S.dagar.includes(d)) S.dagar = [...S.dagar.slice(-60), d];
  const typer = Object.keys(GASTUPPDRAG), nr = S.dagar.length;
  S.dagStj = 0; S.dag = { ...S.dag, d, barg: 0, land: 0, pres: 0, gast: { typ: typer[nr % typer.length], vem: nr % 7, n: 0, tagen: false } };
  return true;
}

// ---------- vad som är upplåst ----------
export const platser = (k = S.klass) => B.KLASS[k - 1].platser;
export const kravFor = (typ, id) => B.LASUPP.find((l) => l[0] === typ && l[1] === id)?.[2] ?? 0;
export const oppen = (typ, id) => S.stj >= kravFor(typ, id);
export const nastaMal = () => { const kl = S.klass + 1; if(kl <= B.KLASS.length && oppen('klass', kl)) return ['klass', kl, kravFor('klass', kl)]; return B.LASUPP.find((l) => l[2] > S.stj) || null; };
export const forraKrav = () => B.LASUPP.filter((l) => l[2] <= S.stj).at(-1)?.[2] || 0;
export const allt = () => S.klass === B.KLASS.length && !B.LASUPP.some((l) => l[2] > S.stj);
export const antal = (t) => S.rum.filter((r) => r?.t === t).length;
export const harRum = (t) => S.rum.some((r) => r?.t === t);
export const kanByggas = (t) => oppen('rum', t) && (t === 'hytt' ? antal('hytt') < B.HYTTER[S.klass - 1] : !harRum(t));
export const ledig = () => S.rum.findIndex((r) => !r);

// ---------- inkomster (mynt per minut) ----------
const sortNiva = (sort) => { for(const id in PERSONALNAMN) if(PERSONALNAMN[id].sort === sort) return S.pers[id] || 0; return 0; };
export const samlat = () => Object.keys(S.rader).length;
export const faktor = () => (1 + B.KLASSINK * (S.klass - 1)) * (1 + B.SOUVRAD.ink * samlat()) * (1 + B.FLOTTA.ink * S.flotta.length);
export function rumInk(r, n = r?.n){
  if(!r) return 0;
  let x = B.RUM[r.t].ink * (1 + B.NIVA.ink * (n - 1));
  for(const m in B.MILSTOLPE) if(n >= +m) x *= B.MILSTOLPE[m];
  return x * (1 + B.PERSONAL.ink * sortNiva(RUMNAMN[r.t].sort)) * (1 + (r.d ? B.DEKOR_INK : 0)) * faktor();
}
export const takt = () => S.rum.reduce((a, r) => a + rumInk(r), 0);
export const paResa = () => !!S.resa && Date.now() < S.resa.fram;
const fart = () => (paResa() ? 1 : B.KAJFART);

// ---------- mynt och pärlor ----------
export function mynt(n, fran){ n = Math.round(n); S.mynt += n; ropa('mynt', { n, fran }); return n; }
export function parlor(n, fran){ S.parlor += n; ropa('parlor', { n, fran }); return n; }
function stjarnor(n, fran){
  const f = S.stj; S.stj += n; S.dagStj = (S.dagStj || 0) + n; ropa('stj', { n, fran });
  const nya = B.LASUPP.filter((l) => l[2] > f && l[2] <= S.stj); if(nya.length) ropa('upplast', nya);
}
const betala = (p) => { if(S.mynt < p) return false; S.mynt -= p; return true; };

// ---------- bygga ----------
export const byggPris = (t) => t === 'hytt' ? Math.round(B.RUM.hytt.pris * B.HYTTPRIS ** antal('hytt') / 5) * 5 : snygg(B.RUM[t].pris);
const snygg = (x) => { const m = x < 100 ? 5 : x < 1000 ? 10 : x < 10000 ? 50 : x < 100000 ? 500 : 5000; return Math.round(x / m) * m; };
export function bygg(plats, t){
  if(S.rum[plats] || plats >= platser() || !kanByggas(t) || !betala(byggPris(t))) return false;
  S.rum[plats] = { t, n: 1, k: 0 }; const forst = !S.byggda[t]; S.byggda[t] = 1; gastUppdrag('bygg');
  ropa('byggt', { plats, t, forst }); if(forst) stjarnor(B.NYTT_RUM_STJ, 'bygg'); return true;
}
export const nivaPris = (r) => !r || r.n >= B.NIVA.max ? null : snygg(B.RUM[r.t].pris * (r.t === 'hytt' ? 1.6 : 1) * B.NIVA.pris * B.NIVA.vaxt ** (r.n - 1));
export function hoj(plats){
  const r = S.rum[plats], p = nivaPris(r); if(p == null || !betala(p)) return false;
  r.n++; gastUppdrag('bygg'); ropa('hojt', { plats, n: r.n, stor: !!B.MILSTOLPE[r.n] }); return true;
}
export function flytta(a, b){ [S.rum[a], S.rum[b]] = [S.rum[b], S.rum[a]]; }
export const klassPris = () => B.KLASS[S.klass]?.pris ?? null;
export function nyKlass(){
  const p = klassPris(); if(p == null || !oppen('klass', S.klass + 1) || !betala(p)) return false;
  S.klass++; while(S.rum.length < platser()) S.rum.push(null);
  parlor(B.KLASSPARLOR, 'klass'); ropa('klass', S.klass); return true;
}
export const personalPris = (id) => (S.pers[id] || 0) >= B.PERSONAL.max ? null : snygg(B.PERSONALPRIS[id] * B.PERSONALVAXT ** (S.pers[id] || 0));
export function anstall(id){ const p = personalPris(id); if(p == null || !oppen('personal', id) || !betala(p)) return false; S.pers[id] = (S.pers[id] || 0) + 1; ropa('anstalld', id); return true; }

// ---------- inredningen ----------
export const agerDekor = (id) => S.dekor.includes(id) || (id in TROPIK && !!S.ager.tropik) || (id in POLAR && !!S.ager.polar) || (TEMA.some((t) => t.id === id) && !!S.tema[id]);
export function kopDekor(id){ const d = B.DEKOR[id]; if(!d || agerDekor(id)) return false; if(d.m ? !betala(d.m) : !drag(d.p)) return false; S.dekor.push(id); ropa('dekor', id); return true; }
export function inred(plats, id){ const r = S.rum[plats]; if(!r || (id && !agerDekor(id))) return false; r.d = id || undefined; ropa('inrett', { plats, id }); return true; }
export const drag = (p) => { if(S.parlor < p) return false; S.parlor -= p; ropa('drag', p); return true; };
export const agerFarg = (f) => S.farger.includes(f) || (!!FARGER[f].kop && !!S.ager.farger);
export function kopFarg(f){ if(agerFarg(f) || FARGER[f].kop || FARGER[f].flotta || !drag(B.FARGPRIS)) return false; S.farger.push(f); S.farg = f; return true; }
export const valjFarg = (f) => agerFarg(f) && (S.farg = f, true);

// ---------- hämta mynten i rummen ----------
export function hamta(plats, tyst){
  const r = S.rum[plats]; if(!r || r.k < 1) return 0;
  const n = Math.floor(r.k); r.k -= n; S.mynt += n; if(!tyst) gastUppdrag('samla'); ropa('hamtat', { plats, n, tyst }); return n;
}
export const incheckning = () => { mynt(B.START.incheck, 'incheck'); };

// ---------- resorna ----------
export const biljett = (id) => Math.round(Math.max(takt(), 20) * B.biljettMin(B.HAMN[id].tid) * (1 + B.PERSONAL.ink * (S.pers.maskinist || 0)));
export function avgang(id){
  if(S.resa || S.ank || !oppen('hamn', id)) return false;
  const nu = Date.now(); S.resa = { till: id, start: nu, fram: nu + B.HAMN[id].tid * 1000, onsk: 0, bilj: biljett(id), stam: valjStam() }; S.hamn = S.hamn || null; S.land = null;
  V.tHand = 18; ropa('avgang', id); return true;
}
// kraven för fem stjärnor: önskningar under resan och olika sorters rum
export const onskMal = (id) => Math.min(5, 1 + Math.floor(B.HAMN[id].tid / 90));
export const typAntal = () => new Set(S.rum.filter(Boolean).map((x) => x.t)).size;
export const typMal = (borta) => (borta ? 5 : 3) + S.klass;
// hamnen som är ett bra val för den som är ny: flest stjärnor bland de korta resorna
export const braVal = () => Object.keys(B.HAMN).filter((i) => oppen('hamn', i) && B.HAMN[i].tid <= 600).sort((a, b) => B.HAMN[b].stj - B.HAMN[a].stj)[0];
export const kvar = () => S.resa ? Math.max(0, (S.resa.fram - Date.now()) / 1000) : 0;
export const hoppPris = () => !S.resa ? 0 : S.hoppat === 0 ? 0 : B.hoppPris(kvar());
export function hoppa(){ if(!S.resa) return false; const p = hoppPris(); if(p && !drag(p)) return false; S.hoppat++; S.resa.fram = Date.now(); ropa('hopp', p); framme(); return true; }
function framme(borta = false){
  const r = S.resa; if(!r) return; const h = B.HAMN[r.till], typer = typAntal();
  // betyget: önskningarna under resan och hur många sorters rum som finns. En resa medan man är borta får sitt betyg av rummen.
  const po = 3 + (typer >= typMal() ? 1 : 0) + (borta ? (typer >= typMal(true) ? 1 : 0) : r.onsk >= onskMal(r.till) ? 1 : 0);
  const har = S.souv[r.till] || 0, ny = har < 4;
  S.ank = { hamn: r.till, mynt: Math.round(r.bilj * (1 + (r.sjalv || 0))), sjalv: r.sjalv || 0, stj: h.stj + (po >= 5 ? Math.ceil(h.stj * B.BETYG.femBonus) : 0), betyg: po, souv: ny ? har : -1, borta, onsk: r.onsk, onskMal: onskMal(r.till), typ: typer, typMal: typMal(borta) };
  S.resa = null; V.hand = null; ropa('framme', S.ank);
}
export function taAnkomst(){
  const a = S.ank; if(!a) return null; S.ank = null; S.hamn = a.hamn; S.resor++; S.vk++; S.land = S.guide.klar && S.dag.land < B.UTFLYKT.perDag ? a.hamn : null;
  mynt(a.mynt, 'biljett'); if(a.souv >= 0) S.souv[a.hamn] = a.souv + 1; else mynt(takt() * B.BETYG.dubblettMin, 'dubblett');
  stjarnor(a.stj, 'resa'); gastUppdrag('resa');
  a.rad = a.souv === 3 && !S.rader[a.hamn];
  if(a.rad){ S.rader[a.hamn] = 1; parlor(B.SOUVRAD.p, 'rad'); stjarnor(B.SOUVRAD.stj, 'rad'); ropa('rad', a.hamn); }
  const kr = S.guide.klar ? kryss() : null;
  if(kr && kr.steg < 3 && kr.l[kr.steg] === a.hamn){ kr.steg++; a.kryss = kr.steg; if(kr.steg === 3){ S.kryssn = [...S.kryssn.slice(-60), kr.v]; parlor(B.KRYSS.p, 'kryss'); stjarnor(B.KRYSS.stj, 'kryss'); ropa('kryss', kr.v); } }
  const m = temaNyckel(); S.temaN = S.temaM === m ? (S.temaN || 0) + 1 : 1; S.temaM = m;
  const t = TEMA[new Date().getMonth()].id; if(S.temaN >= B.TEMARESA.resor && !S.tema[t]){ S.tema[t] = 1; ropa('tema', t); }
  return a;
}
const temaNyckel = () => dagNu().slice(0, 7);
export const temaLage = () => ({ n: Math.min(B.TEMARESA.resor, S.temaM === temaNyckel() ? S.temaN || 0 : 0), av: B.TEMARESA.resor, id: TEMA[new Date().getMonth()].id, mon: new Date().getMonth() });

// ---------- önskningar och händelser till sjöss ----------
function nyOnskan(){
  const byggda = S.rum.map((r, i) => r && i).filter((x) => x !== null && x !== false); if(!byggda.length) return;
  const upptagna = new Set(V.onsk.map((o) => o.plats)), l = byggda.filter((i) => !upptagna.has(i)); if(!l.length) return;
  let plats = l[Math.floor(Math.random() * l.length)];
  // stamgästen på resan önskar sig helst något i sitt favoritrum
  const st = S.resa?.stam, stam = st != null && Math.random() < B.STAM.del ? st : null; if(stam != null){ const f = l.find((i) => S.rum[i].t === STAMGASTER[stam].rum); if(f != null) plats = f; }
  const o = { id: V.idn++, plats, t: S.rum[plats].t, kvar: B.ONSKAN.tid, vem: Math.floor(Math.random() * 1e6), stam }; V.onsk.push(o); ropa('onskan', o);
}
export function uppfyll(id, vem = 'du'){
  const i = V.onsk.findIndex((o) => o.id === id); if(i < 0) return 0; const o = V.onsk.splice(i, 1)[0];
  const n = Math.max(3, Math.round(takt() * B.ONSKAN.dricksMin)); S.mynt += n; S.onskade++; if(S.resa) S.resa.onsk++; if(vem === 'du') gastUppdrag('onsk');
  if(o.stam != null){ const id = STAMGASTER[o.stam].id, a = S.stam[id] = (S.stam[id] || 0) + 1, k = B.STAM.kapitel.indexOf(a); if(k >= 0){ parlor(B.STAM.p[k], 'stam'); ropa('kapitel', { i: o.stam, k }); } }
  ropa('uppfylld', { o, n, vem }); return n;
}
const HANDELSER = ['delfin', 'kista', 'solnedgang', 'val', 'flygfisk'];
export function taHandelse(){ const h = V.hand; if(!h || h.tagen) return 0; h.tagen = true; h.kvar = Math.min(h.kvar, 1.6); const n = Math.max(4, Math.round(takt() * B.HANDELSE.mynt)); S.mynt += n; ropa('handelse', { h, n }); return n; }

export function steg(dt){
  const f = fart(), guide = !S.guide.klar;
  for(const r of S.rum) if(r){ const ink = rumInk(r); r.k = Math.min(r.k + ink / 60 * dt * f, ink / 60 * B.KASSA_TAK); }
  if(S.ager.berit) for(let i = 0; i < S.rum.length; i++){ const r = S.rum[i]; if(r && r.k >= rumInk(r) / 60 * 12) hamta(i, true); }
  if(S.resa && Date.now() >= S.resa.fram) framme();
  for(const o of V.onsk) o.kvar -= dt;
  if(V.onsk.some((o) => o.kvar <= 0)) V.onsk = V.onsk.filter((o) => o.kvar > 0);
  if(!guide){ V.tOnsk -= dt; if(V.tOnsk <= 0){ V.tOnsk = B.ONSKAN.var * (0.8 + Math.random() * 0.4); if(V.onsk.length < B.ONSKAN.max) nyOnskan(); } }
  if(S.folke){ V.tFolke += dt; if(V.tFolke >= B.FOLKE.var && V.onsk.length){ V.tFolke = 0; uppfyll(V.onsk[0].id, 'folke'); } }
  if(V.hand){ V.hand.kvar -= dt; if(V.hand.kvar <= 0) V.hand = null; }
  else if(paResa() && !guide){ V.tHand -= dt; if(V.tHand <= 0 && kvar() > 6){ V.tHand = B.HANDELSE.var * (0.8 + Math.random() * 0.4); V.hand = { typ: HANDELSER[Math.floor(Math.random() * HANDELSER.length)], kvar: B.HANDELSE.tid, tid: B.HANDELSE.tid }; ropa('handelseNy', V.hand); } }
}
export const guideOnskan = () => { if(!V.onsk.length) nyOnskan(); };

// ---------- medan man är borta ----------
export const bortaTak = () => S.ager.berit ? B.BORTA.takBerit : B.BORTA.tak;
export function borta(nu = Date.now()){
  const sek = Math.max(0, (nu - S.sist) / 1000); S.sist = nu; if(sek < 60 || !S.guide.klar) { if(S.resa && nu >= S.resa.fram) framme(); return null; }
  const r = S.resa, kom = r && nu >= r.fram; if(kom) framme(sek > 120);
  const raknad = Math.min(sek, bortaTak()), n = Math.round(takt() * raknad / 60 * B.BORTA.andel), fullt = sek > bortaTak();
  if(fullt) S.tak++;
  if(n < 1) return null; S.mynt += n; return { sek, mynt: n, fullt, tak: bortaTak(), merMedBerit: S.ager.berit ? 0 : Math.round(takt() * Math.min(sek, B.BORTA.takBerit) / 60 * B.BORTA.andel) - n };
}

// ---------- dagens saker ----------
export const gavaIdag = () => S.dag.gava !== S.dag.d;
export const ge1 = (g, fran) => { if(g.min) mynt(Math.max(40, takt() * g.min), fran); if(g.p) parlor(g.p, fran); };
export function taGava(){ if(!gavaIdag()) return null; const i = S.dag.i % 7, g = B.GAVA[i]; S.dag.gava = S.dag.d; S.dag.i++; ge1(g, 'gava'); return { i, g }; }
export const flaskaIdag = () => S.dag.flaska !== S.dag.d && S.guide.klar && S.resor >= 1;
export function taFlaska(){ if(!flaskaIdag()) return null; S.dag.flaska = S.dag.d; ge1(B.FLASKPOST, 'flaska'); ropa('flaska'); return B.FLASKPOST; }
export function gastUppdrag(typ){ const g = S.dag.gast; if(!g || g.typ !== typ || g.tagen) return; const av = GASTUPPDRAG[typ].n; if(g.n < av){ g.n++; if(g.n === av) ropa('gastKlar', g); } }
export const gastKlar = () => { const g = S.dag.gast; return !!g && !g.tagen && g.n >= GASTUPPDRAG[g.typ].n; };
export function taGast(){ if(!gastKlar()) return false; S.dag.gast.tagen = true; parlor(B.HEDERSGAST.p, 'gast'); stjarnor(B.HEDERSGAST.stj, 'gast'); return true; }
export const bargningMynt = () => snygg(Math.max(60, takt() * B.BARGNING.min));
export function barga(){ if(S.dag.barg >= B.BARGNING.perDag || !drag(B.BARGNING.parlor)) return 0; S.dag.barg++; return mynt(bargningMynt(), 'barg'); }

// ---------- köpen ----------
export const ager = (k) => k === 'startkista' ? !!S.ager.startkista : k === 'berit' ? !!S.ager.berit : k === 'tropik' ? !!S.ager.tropik : k === 'alltombord' ? !!S.ager.alltombord : k === 'polar' ? !!S.ager.polar : false;
// ger köpet och svarar med det som faktiskt låstes upp (tom lista = inget). ater = återställt köp: engångspärlorna ges bara första gången.
export function ge(k){
  const p = B.KOP[k], ut = []; if(!p) return ut;
  for(const x of ['berit', 'tropik', 'polar', 'farger', 'klocka']) if(p[x] && !S.ager[x]){ S.ager[x] = 1; ut.push(x); }
  if(p.folke && !S.folke){ S.folke = true; ut.push('folke'); }
  const engang = k === 'startkista' || k === 'alltombord';
  if(p.p && !(engang && S.ager[k])){ parlor(p.p, 'kop'); ut.push('parlor'); }
  if(engang) S.ager[k] = 1;
  spara(); ropa('kopt', { k, ut }); return ut;
}
// högst ett erbjudande per pass, räknat över alla sorter
export function farErbjuda(k){
  if(!S.guide.klar || S.erbjPass === S.pass || ager(k)) return false;
  if(k === 'startkista') return S.pass >= B.ERBJ.startFranPass && S.resor >= 1 && !S.erbj.startkista;
  if(k === 'berit') return S.pass >= 2 && S.tak >= 1 && (S.erbj.beritN || 0) < 2 && !(S.erbj.berit && Date.now() - S.erbj.berit < 3 * 864e5);
  if(k === 'tropik') return S.pass >= 2 && !S.erbj.tropik && !!HAMNNAMN[S.hamn]?.tropisk;
  if(k === 'polar') return S.pass >= 2 && !S.erbj.polar && !!HAMNNAMN[S.hamn]?.polar;
  if(k === 'alltombord') return S.pass >= B.ERBJ.alltFranPass && !S.erbj.alltombord;
  return false;
}
// efter en bortavaro när Berit redan har visats två gånger (eller är köpt): Pärlpåsen och Allt ombord turas om, högst var tredje dag
export function bortaErbjudande(){
  if(!S.guide.klar || S.erbjPass === S.pass || S.pass < 4 || (!ager('berit') && (S.erbj.beritN || 0) < 2)) return null;
  if(Date.now() - Math.max(S.erbj.berit || 0, S.erbj.parlpase || 0, S.erbj.alltombord || 0, S.erbj.startkista || 0) < 3 * 864e5) return null;
  const allt1 = !ager('alltombord') && !(ager('berit') && ager('tropik')); return allt1 && (S.erbj.parlpase || 0) >= (S.erbj.alltombord || 0) ? 'alltombord' : 'parlpase';
}
export function erbjod(k){ if(k === 'berit') S.erbj.beritN = (S.erbj.beritN || 0) + 1; S.erbj[k] = Date.now(); S.erbjPass = S.pass; }
export const startkistaKvar = () => !S.erbj.startkista || S.ager.startkista ? 0 : Math.max(0, S.erbj.startkista + B.ERBJ.startTimmar * 36e5 - Date.now());

// ---------- rummens stil: Tropikpaketet gör om poolen och fruktbaren, Polarpaketet kaffehörnan och spat ----------
export const STILRUM = { tropik: ['pool', 'fruktbar'], polar: ['kaffe', 'spa'] };
export const stil = (t) => S.ager.tropik && STILRUM.tropik.includes(t) ? 't' : S.ager.polar && STILRUM.polar.includes(t) ? 'p' : '';

// ---------- i land ----------
export const kanIland = () => !!S.land && !S.resa && !S.ank && S.dag.land < B.UTFLYKT.perDag;
const traffad = (i) => S.stam[STAMGASTER[i].id] != null;
export const utflyktMynt = (extra) => Math.round(Math.max(30, takt() * (extra ? B.UTFLYKT.extra : B.UTFLYKT.min)));
// vad den andra vägen ger just nu: hamnens gäst, hamnens sak eller mer mynt
export function utflyktGava(id){ const u = UTFLYKTER[id]; if(u.gast != null && !traffad(u.gast)) return { typ: 'gast', i: u.gast }; if(u.dekor && !agerDekor(u.dekor)) return { typ: 'dekor', id: u.dekor }; return { typ: 'mynt', n: utflyktMynt(1) }; }
export function gaIland(vag){
  if(!kanIland()) return null; const g = vag ? utflyktGava(S.land) : { typ: 'mynt', n: utflyktMynt(0) }; S.dag.land++; S.land = null;
  if(g.typ === 'gast') S.stam[STAMGASTER[g.i].id] = 0; else if(g.typ === 'dekor') S.dekor.push(g.id); else mynt(g.n, 'utflykt'); ropa('utflykt', g); return g;
}

// ---------- lägga till själv ----------
export const kanLaggaTill = () => !!S.resa && S.guide.klar && S.resa.sjalv == null && S.resa.fram - S.resa.start >= 60000 && kvar() <= B.SJALV.fonster && kvar() > 1.5;
export function laggTill(hur){ if(!S.resa || S.resa.sjalv != null) return 0; S.resa.sjalv = hur === 'perfekt' ? B.SJALV.perfekt : hur === 'bra' ? B.SJALV.bra : 0; S.resa.fram = Math.min(S.resa.fram, Date.now() + 900); return S.resa.sjalv; }

// ---------- veckans kryssning ----------
export function veckan(ms = Date.now()){ const d = new Date(ms); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7); const f = new Date(d.getFullYear(), 0, 4, 12); return `${d.getFullYear()}-${String(1 + Math.round(((d - f) / 864e5 - 3 + (f.getDay() + 6) % 7) / 7)).padStart(2, '0')}`; }
const tal = (s) => { let h = 7; for(const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export function kryss(){
  const v = veckan(); if(S.kryss?.v === v && S.kryss.l.every((h) => oppen('hamn', h) || S.kryss.steg > 2)) return S.kryss;
  const o = Object.keys(B.HAMN).filter((h) => oppen('hamn', h)); if(o.length < 3 || S.kryssn.includes(v)) return S.kryss?.v === v ? S.kryss : null;
  const l = []; [600, 3600, 10800].forEach((tak, i) => { const fria = o.filter((h) => !l.includes(h)), k = fria.filter((h) => B.HAMN[h].tid <= tak), m = k.length ? k : fria; l.push(m[tal(v + i) % m.length]); });
  S.kryss = { v, l, steg: 0 }; return S.kryss;
}

// ---------- stamgästerna ----------
// ombord: de sex första efter ett visst antal resor, resten när man har träffat dem i land
export const stamOmbord = (i) => i < B.STAM.resor.length ? S.resor >= B.STAM.resor[i] : traffad(i);
export const stamKap = (i) => B.STAM.kapitel.filter((k) => (S.stam[STAMGASTER[i].id] || 0) >= k).length;
function valjStam(){ if(!S.guide.klar) return null; const l = STAMGASTER.map((_, i) => i).filter((i) => stamOmbord(i) && stamKap(i) < 3); return l.length ? l[Math.floor(Math.random() * l.length)] : null; }

// ---------- flottan ----------
export const kanSjosatta = () => allt() && S.flotta.length < B.FLOTTA.max && !S.resa && !S.ank;
export function sjosatt(i){
  const f = FLOTTNAMN[i]; if(!f || !kanSjosatta() || S.namn === f.namn || S.flotta.some((q) => q.namn === f.namn)) return false;
  S.flotta.push({ namn: S.namn, farg: S.farg, klass: S.klass }); if(!S.farger.includes(f.farg)) S.farger.push(f.farg);
  const t = TOM(); Object.assign(S, { namn: f.namn, farg: f.farg, mynt: Math.max(500, t.mynt), stj: 0, klass: 1, rum: t.rum, pers: {}, byggda: t.byggda, land: null, kryss: null }); Object.assign(V, { onsk: [], hand: null });
  ropa('sjosatt', f); return true;
}

// ---------- vännernas presenter ----------
export function taPresenter(n){ n = Math.min(n, B.PRESENT.perDag - (S.dag.pres || 0)); if(n < 1) return 0; S.dag.pres = (S.dag.pres || 0) + n; return mynt(Math.max(40, takt() * B.PRESENT.min) * n, 'present'); }
export const skeppet = () => ({ k: S.klass, f: S.farg, n: S.namn, r: S.rum.map((r) => r ? [r.t, r.n, r.d || ''] : 0) });
