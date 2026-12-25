// Världen: havet, hamnen, fartyget i genomskärning, gästerna och allt som rör sig. Ritar bara, reglerna ligger i resa.js.
import * as R from './ritare.js';
import * as H8 from './hav.js';
import * as FA from './fartyg.js';
import * as FI from './figurer.js';
import { rumBild, tomPlats, morkt, RB, RH } from './rum.js';
import * as OM from './ombord.js';
import { ikon, rumIkon, dekorIkon, VAGG } from './ikon.js';
import { F, H, hash, mix } from './pix.js';
import * as B from './balans.js';
import { S, V, platser, rumInk, paResa, kvar, stil } from './resa.js';
export const FULLT = 1.25;                                         // så länge full fart syns innan fartyget är framme
import { RUMNAMN, HAMNNAMN, PERSONALNAMN } from './data.js';

export const NAV = 32, REMSA = 28;
export const K = { y: 0, v: 0, max: 0, mal: null };                 // kameran: hur långt upp man har rullat
export const E = { kaj: 1, sma: [], flyg: [], gaster: [], ko: [], rok: [], masar: [], pop: {}, nytt: {}, dackN: 0, skaka: 0, tross: { x: 60, m: 60, l: 4, t: 0, d: 0 }, konf: 0, gunga: 0, visaKo: true, disk: 0, diskA: 1, full: 0, solk: 0 };
const rnd = (a, b) => a + Math.random() * (b - a);
export let ox = 0, wy = 300;
export const dackAntal = () => Math.ceil(platser() / 3);
const dackY = (d) => wy - FA.SKROV - (d + 1) * FA.DACK + Math.round(K.y);
export const plats = (i) => ({ x: ox + FA.RX(i % 3), y: dackY(Math.floor(i / 3)) + E.gunga });
export const taketY = () => dackY(dackAntal() - 1);
export function visaPlats(i){ const y = wy - FA.SKROV - (Math.floor(i / 3) + 1) * FA.DACK, mitt = (R.TOPP + 60 + wy) / 2; K.mal = Math.max(0, Math.min(K.max, mitt - y - 17)); }
export function ton(){ const id = S.resa ? (kvar() > (S.resa.fram - S.resa.start) / 2000 ? S.hamn || 'masvik' : S.resa.till) : S.ank ? S.ank.hamn : S.hamn; return H8.TON[HAMNNAMN[id || 'masvik'].ton]; }
const hamnNu = () => (S.resa ? null : S.ank ? S.ank.hamn : S.hamn || 'masvik');

// ---------- partiklar ----------
export function gnista(x, y, n = 8, c = [0xfff0a0, 0xf0b541, 0xfff8ec], f = 40){ for(let i = 0; i < n; i++){ const a = Math.random() * 6.28, s = rnd(.3, 1) * f; E.sma.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 15, l: rnd(.4, .8), c: c[i % c.length], g: 90, s: i % 3 ? 1 : 2 }); } if(E.sma.length > 260) E.sma.splice(0, E.sma.length - 260); }
export function konfetti(n = 60){ const c = [F.rod[1], F.gul[1], H.hav[1], F.lila[1], F.gras[1], F.vitt[0]]; for(let i = 0; i < n; i++) E.sma.push({ x: rnd(0, R.W), y: rnd(-50, R.HJ * .3), vx: rnd(-12, 12), vy: rnd(20, 60), l: rnd(1.4, 2.6), c: c[i % 6], g: 12, s: 2, k: 1 }); }
// en ikon som flyger till räknaren och sedan ropar klar
export function flyg(bild, x, y, tx, ty, klar, o = {}){ if(E.flyg.length > 40){ klar?.(); return; } E.flyg.push({ b: bild, x0: x, y0: y, tx, ty, t: -(o.vanta || 0), d: o.d || .55, bx: rnd(-26, 26), by: rnd(-30, 6), klar }); }
export function text(t, x, y, c = 0xfff8ec){ E.flyg.push({ txt: t, x0: x, y0: y, t: 0, d: 1.1, c }); }

// ---------- gästerna ----------
let nr = 0;
const rumPa = (d) => { const l = []; for(let i = d * 3; i < d * 3 + 3; i++) if(S.rum[i]) l.push(i); return l; };
function nyGast(d, x){ const l = rumPa(d); if(!l.length) return; const i = l[Math.floor(Math.random() * l.length)]; const q = { n: nr++, d, x: x ?? FA.RX(i % 3) + rnd(6, 34), i, t: 0, l: 'ga', dir: 1, f: Math.random(), ny: x != null }; valjPlats(q); E.gaster.push(q); }
// en ledig plats i rummet (säng, stol, löpband …). Är alla tagna står gästen och tittar.
function valjPlats(q){ const r = S.rum[q.i], l = r ? OM.PLATSER[r.t] || [] : [], upp = new Set(E.gaster.filter((o) => o !== q && o.i === q.i).map((o) => o.sp)); const fria = l.map((_, j) => j).filter((j) => !upp.has(j)); q.typ = r?.t; q.sp = fria.length ? fria[Math.floor(Math.random() * fria.length)] : null; q.mx = FA.RX(q.i % 3) + (q.sp == null ? rnd(4, 32) : l[q.sp][0]); }
function stegGast(q, dt){
  if(q.l === 'ga'){ const v = 16 * dt; q.dir = q.mx > q.x ? 1 : -1; if(Math.abs(q.mx - q.x) <= v){ q.x = q.mx; q.l = 'gor'; q.ny = false; q.t = q.sp == null ? rnd(2, 5) : rnd(7, 16); } else q.x += v * q.dir; q.f += dt * 7; }
  else { q.t -= dt; q.f += dt * 4; if(q.t <= 0 || S.rum[q.i]?.t !== q.typ){ const d = Math.random() < .25 ? Math.floor(Math.random() * dackAntal()) : q.d, l = rumPa(d); if(d !== q.d && l.length){ q.d = d; q.x = 14; } const m = rumPa(q.d); if(m.length){ q.i = m[Math.floor(Math.random() * m.length)]; } valjPlats(q); q.l = 'ga'; } }
}
export function ombord(n = 3){ for(let i = 0; i < n; i++) E.ko.push({ n: nr++, x: R.W + 10 + i * 17, l: 'in', f: i * .3 }); }
export function iland(n = 3){ for(let i = 0; i < n; i++) E.ko.push({ n: nr++, x: ox + 26, l: 'ut', v: .7 + i * .45, f: 0 }); }

export function steg(dt){
  ox = Math.floor((R.W - 195) / 2); wy = R.HJ - R.BOTTEN - NAV - REMSA - 38;
  const hojd = dackAntal() * FA.DACK + FA.SKROV + (S.klass > 1 ? 74 : 42); K.max = Math.max(0, hojd - (wy - R.TOPP - 58));
  if(K.mal != null){ K.y += (K.mal - K.y) * Math.min(1, dt * 7); if(Math.abs(K.mal - K.y) < .6){ K.y = K.mal; K.mal = null; } } else if(!K.drag){ K.y += K.v * dt; K.v *= Math.exp(-dt * 4); if(Math.abs(K.v) < 3) K.v = 0; }
  K.y = Math.max(0, Math.min(K.max, K.y));
  const res = !!S.resa; E.kaj += ((res ? 0 : 1) - E.kaj) * Math.min(1, dt * (res ? 1.6 : 4.5)); E.full = Math.max(0, E.full - dt); E.diskA += ((K.y > 6 ? 0 : 1) - E.diskA) * Math.min(1, dt * 9); { const sol = V.hand?.typ === 'solnedgang' ? 1 : 0; E.solk = Math.max(0, Math.min(1, E.solk + (sol ? dt / 2 : -dt / 1.5))); if(sol) E.solp = 1 - V.hand.kvar / V.hand.tid; } if(E.kaj < .01 && res) E.kaj = 0; if(E.kaj > .99 && !res) E.kaj = 1;
  const t = performance.now() / 1000; E.gunga = res ? Math.round(Math.sin(t * 1.6) * .9) : 0;
  const mal = Math.min(14, Math.ceil(S.rum.filter(Boolean).length * .8) + 1); if(E.gaster.length < mal && !(S.guide.steg < 1 && !S.guide.klar) && Math.random() < dt * 2) nyGast(Math.floor(Math.random() * dackAntal())); if(E.gaster.length > mal + 3) E.gaster.shift();
  // stamgästen som är med på resan går omkring bland de andra
  { const s = S.resa?.stam ?? null; if(E.stam !== s && E.gaster.length){ if(E.stam != null) for(const q of E.gaster) if(q.n >= 1000) q.n = nr++; E.stam = s; } if(s != null && E.gaster.length && !E.gaster.some((q) => q.n === 1000 + s)) E.gaster[E.gaster.length - 1].n = 1000 + s; }
  for(const q of E.gaster) stegGast(q, dt);
  if(!res && E.kaj === 1 && !E.ko.length && Math.random() < dt * .16) ombord(1 + Math.floor(Math.random() * 2));
  const dorrX = ox + 26; for(const q of E.ko){ if(q.v > 0){ q.v -= dt; continue; } q.f += dt * 7; if(q.l === 'in'){ q.x -= 22 * dt; if(q.x <= dorrX + 2){ q.bort = 1; if(E.gaster.length < 15) nyGast(0, 14); } } else if(q.l === 'ut'){ q.x += 24 * dt; if(q.x > R.W + 14) q.bort = 1; } } E.ko = E.ko.filter((q) => !q.bort && !(res && E.kaj < .3));
  // Tross
  const c = E.tross; c.t -= dt; if(c.l < 4){ const d = c.m > c.x ? 1 : -1; c.dir = d; c.x += d * 15 * dt; if(Math.abs(c.x - c.m) < 1){ c.l = Math.random() < .4 ? 5 : 4; c.t = rnd(5, 12); } } else if(c.t <= 0){ c.m = rnd(16, 160); c.l = 0; }
  if(Math.random() < dt * (E.full > 0 ? 26 : res ? 3 : .8)) E.rok.push({ x: 0, y: 0, l: 0, s: rnd(2, 4) }); for(const r of E.rok) r.l += dt; E.rok = E.rok.filter((r) => r.l < 2.2);
  for(const p of E.sma){ p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; if(p.k) p.x += Math.sin(p.l * 6 + p.c) * .3; } E.sma = E.sma.filter((p) => p.l > 0);
  for(const f of E.flyg){ f.t += dt; if(f.t >= f.d && !f.slut){ f.slut = 1; f.klar?.(); } } E.flyg = E.flyg.filter((f) => !f.slut);
  for(const k in E.pop) if((E.pop[k] -= dt) <= 0) delete E.pop[k]; for(const k in E.nytt) if((E.nytt[k] -= dt) <= 0) delete E.nytt[k];
  E.skaka = Math.max(0, E.skaka - dt); E.dackT = Math.max(0, (E.dackT || 0) - dt); if(E.disk > 0) E.disk -= dt;
}

// ---------- rita ----------
let varp = 0;
// solnedgången färgar himlen och havet i sju steg
const SKYM = [0xe0704c, 0xf49a54, 0xffcc84], skymda = new Map();
function solton(q){ const k = Math.round(E.solk * 6); if(!k) return q; const id = q.h[0] + ':' + k; let u = skymda.get(id); if(!u){ u = { ...q, natt: k > 2 ? 0 : q.natt, sol: k > 2 ? 0 : q.sol, h: q.h.map((c, i) => mix(c, SKYM[i], k / 6)), hav: q.hav.map((c, i) => mix(c, [0xffd8a0, 0xe89878, 0xa86c80, 0x7c5074, 0x583c5c][i], k / 6 * .6)) }; skymda.set(id, u); } return u; }
export function rita(dt, o = {}){
  const t = performance.now() / 1000, T0 = solton(ton()), hor = wy - 26 + Math.round(K.y * .35), res = !!S.resa; varp += dt * (E.full > 0 ? 26 + 230 * Math.sin(Math.min(1, (FULLT - E.full) / FULLT) * Math.PI) : res ? 26 : 2);
  // himlen i tre platta band
  const h1 = Math.max(R.TOPP + 70, Math.round(hor * .42)), h2 = Math.round(hor * .74); R.rect(0, 0, R.W, h1, T0.h[0]); R.rect(0, h1, R.W, h2 - h1, T0.h[1]); R.rect(0, h2, R.W, hor - h2 + 1, T0.h[2]);
  for(let x = 0; x < R.W; x += 4){ R.rect(x, h1 - 1, 2, 1, T0.h[1]); R.rect(x, h2 - 1, 2, 1, T0.h[2]); }
  if(T0.natt){ for(let i = 0; i < 40; i++){ if(Math.sin(t * 1.5 + i * 3) > -.6) R.rect(hash(i, 1) * R.W, hash(i, 2) * hor * .7, 1, 1, i % 5 ? 0xfff8ec : 0xfff0a0); } R.spr(H8.manen(), R.W - 48, R.TOPP + 70); } else if(T0.sol) R.spr(H8.solen(), R.W - 48, R.TOPP + 70);
  if(E.solk > .4){ const p = E.solp || 0, y = R.TOPP + 62 + (hor - R.TOPP - 70) * p; R.alfa(Math.min(1, (E.solk - .4) * 3), () => R.spr(H8.kvallssol(), R.W * .3 - 25, y)); }
  if(T0.norrsken) for(let x = 0; x < R.W; x += 3){ const y = R.TOPP + 86 + Math.sin(x / 20 + t * .6) * 12 + Math.sin(x / 9 - t) * 4; R.alfa(.55, () => { R.rect(x, y, 3, 14, 0x7ce0a8); R.rect(x, y + 14, 3, 10, 0x4ca89c); }); }
  for(let i = 0; i < 4; i++){ const v = (i % 2 ? .5 : .3) * (res ? 5 : 1.6), x = R.W + 30 - ((varp * v * .12 + t * 1.2 + i * 73) % (R.W + 90)); if(!T0.natt || i < 2) R.alfa(T0.natt ? .35 : 1, () => R.spr(H8.moln(i), x, R.TOPP + 66 + (i * 37) % 90)); }
  // hamnen vid horisonten glider in och ut
  const hamn = hamnNu(), gl = (id, dx) => R.spr(H8.hamnBild(id, HAMNNAMN[id].ton), Math.round((R.W - H8.HB) / 2 + dx), hor - H8.HO + 1);
  if(hamn) gl(hamn, Math.round((1 - E.kaj) * 240)); else { const fran = S.hamn || 'masvik'; if(E.kaj > 0) gl(fran, Math.round(-(1 - E.kaj) * 260)); const k = E.full > 0 ? Math.min(kvar(), E.full * 7) : kvar(); if(k < 9) gl(S.resa.till, Math.round(k * 28)); if(E.full > 0) for(let i = 0; i < 5; i++){ const x = R.W + 40 - ((varp * 1.3 + i * 97) % (R.W + 120)); R.rect(x, hor - 5 - i % 3, 34 + i * 5, 6 + i % 3, mix(T0.k[1], T0.h[2], .45)); R.rect(x + 5, hor - 8 - i % 3, 20, 4, mix(T0.k[0], T0.h[2], .45)); } }
  // havet bakom
  R.rect(0, hor, R.W, wy - hor + 4, T0.hav[1]); R.rect(0, hor, R.W, 1, T0.hav[0]);
  for(let i = 0; i < 26; i++){ const y = hor + 3 + (i * 7) % Math.max(8, wy - hor), x = ((hash(i, 3) * 400 - varp * (.3 + i % 3 * .1)) % (R.W + 20) + R.W + 20) % (R.W + 20) - 10; R.rect(x, y, 4 + i % 4, 1, i % 3 ? T0.hav[0] : T0.hav[2]); }
  // flottan: fartygen man har sjösatt förut seglar förbi längre bort
  (S.flotta || []).forEach((f, i) => { const x = ((t * (5 + i * 2) + i * 130 + 40) % (R.W + 160)) - 60; R.spr(FA.batprov(f.farg), x, hor - 17 + i * 3 + Math.round(Math.sin(t * 1.2 + i))); R.rect(x + 2, hor + 6 + i * 3, 32, 1, T0.hav[0]); });
  if(T0.sol || T0.natt) for(let y = hor + 2, i = 0; y < wy - 1; y += 3, i++){ const b = 4 + i * 2 + Math.round(Math.sin(t * 2 + i * 1.7) * 2); R.rect(R.W - 31 - b / 2, y, b, 1, T0.natt ? 0xf6ecd0 : 0xfff4c0); }
  for(let i = 0; i < 3; i++){ const x = ((t * (9 + i * 3) + i * 90) % (R.W + 60)) - 20; R.spr(H8.mas(Math.floor(t * 4 + i) % 2), x, R.TOPP + 92 + i * 17 + Math.sin(t + i * 2) * 5); }
  fartyg(t, dt, o);
  // havet framför: skum vid skrovet, tre djup och vågkammar
  const y0 = wy + E.gunga; R.rect(0, wy, R.W, R.HJ - wy, T0.hav[2]); R.rect(0, wy + 20, R.W, R.HJ, T0.hav[3]); for(const [yv, k, c, f] of [[wy + 9, 14, T0.hav[1], .9], [wy + 20, 18, T0.hav[2], -.6], [wy + 34, 22, T0.hav[2], .5]]) for(let x = -k; x < R.W + k; x += k){ const u = Math.round(((x - t * 6 * f - varp * .5) % (R.W + k * 2) + R.W + k * 2) % (R.W + k * 2)) - k; R.rect(u, yv, k * .4, 1, c); R.rect(u + k * .4, yv - 1, k * .3, 1, c); }
  for(let x = -6; x < R.W; x += 6){ const f = Math.round(Math.sin(x * .3 + t * 2.4 + varp * .1)); R.rect(x, wy - 1 + f, 6, 2, T0.hav[1]); R.rect(x + 1, wy - 1 + f, 3, 1, F.vitt[0]); }
  if(res){ for(let i = 0; i < 9; i++){ const x = ox + 182 - ((varp * 1.4 + i * 21) % 190); R.rect(x, wy + 1 + (i % 3) * 2, 8 - i % 4, 1, F.vitt[0]); } for(let i = 0; i < 4; i++) R.rect(ox + 178 + i * 3 + Math.sin(t * 9 + i), y0 - 4 + i * 2, 4, 2, F.vitt[0]); }
  if(E.full > 0){ for(let i = 0; i < 16; i++){ const x = ox + 190 - ((varp * 1.1 + i * 13) % 200), h = 2 + (i * 7) % 4; R.rect(x, wy + 1 - h + (i % 4) * 3, 10 + i % 5 * 2, h, i % 3 ? F.vitt[0] : T0.hav[0]); } for(let i = 0; i < 7; i++) R.rect(ox + 176 + i * 3, wy - 3 - ((t * 60 + i * 9) % 14), 3, 3, F.vitt[0]); for(let i = 0; i < 6; i++){ const y = R.TOPP + 90 + (i * 53) % Math.max(60, wy - R.TOPP - 110); R.alfa(.5, () => R.rect(R.W - ((varp * 2.2 + i * 61) % (R.W + 60)), y, 26 + i * 4, 1, F.vitt[0])); } }
  for(let i = 0; i < 20; i++){ const y = wy + 5 + (i * 11) % 60, x = ((hash(i, 8) * 400 - varp * (.8 + i % 3 * .3)) % (R.W + 20) + R.W + 20) % (R.W + 20) - 10; R.rect(x, y, 5 + i % 5, 1, y < wy + 20 ? T0.hav[1] : T0.hav[2]); }
  if(E.kaj > 0) kajen(t, o);
  if(E.solk > .2) for(let y = wy + 4, i = 0; y < wy + 40; y += 3, i++){ const b = 34 - i * 2 + Math.round(Math.sin(t * 3 + i * 1.7) * 4); R.alfa(E.solk, () => R.rect(R.W * .3 - b / 2 + Math.sin(t * 2 + i) * 2, y, b, i % 3 ? 1 : 2, i % 2 ? 0xffe8a0 : 0xffb45c)); }
  if(V.hand) handelse(t, o);
  for(const p of E.sma) R.rect(p.x, p.y, p.s, p.s, p.c);
}
function fartyg(t, dt, o){
  const n = platser(), dn = dackAntal(), guld = S.klass >= 9;
  const fall = E.dackT > 0 ? Math.round(Math.max(0, E.dackT - .4) ** 2 * 60) : 0;
  // taket: skorsten, brygga, flaggor
  const ty = taketY() + E.gunga - fall, rest = n % 3, full = rest === 0, takA = ty, takB = full ? ty : ty + FA.DACK;
  const sx = ox + 48; for(const r of E.rok){ const x = sx + 14 + r.l * (E.full > 0 ? -34 : S.resa ? -16 : -5) + Math.sin(r.l * 3 + r.s) * 2, y = takA - 34 - r.l * 15, s = Math.round(r.s + r.l * 3); R.alfa(Math.max(0, .8 - r.l * .36), () => { R.rect(x - s / 2, y - s / 2 + 1, s, s - 2, 0xf4ece0); R.rect(x - s / 2 + 1, y - s / 2, s - 2, s, 0xf4ece0); }); }
  if(S.klass >= 4) R.spr(FA.flaggor(), sx + 20, takA - 32);
  if(S.klass >= 7) R.spr(FA.skorsten(S.farg, S.klass), sx - 30, takA - 32); R.spr(FA.skorsten(S.farg, S.klass), sx, takA - 34);
  R.spr(FA.brygga(S.klass), ox + 126, (full ? ty : takB) - 38); if(S.ager.berit) R.klippa(ox + 143, (full ? ty : takB) - 22, 34, 8, () => R.spr(FI.npc('berit', 4, 1), ox + 150, (full ? ty : takB) - 27));
  if(S.pers.maskinist) { R.spr(FI.npc('maskinist', 4, 1), ox + 84, takA - 31); R.spr(OM.nyckel(Math.floor(t * 3) % 2), ox + 98, takA - 16); } if(S.ager.klocka) R.spr(FA.klocka(true), ox + 114, (full ? ty : takB) - 15);
  if(dn === 1 || full){ R.spr(FA.racke(36), ox + 12, takA - 10); }
  else if(rest === 1) R.spr(FA.racke(57), ox + 70, takB - 10);
  R.spr(FA.skrov(S.farg, S.klass), ox, wy - FA.SKROV + E.gunga); R.rect(ox + 186, wy - FA.SKROV - 9 + E.gunga, 1, 9, 0xf0e4cc); R.rect(ox + 5, wy - FA.SKROV - 9 + E.gunga, 1, 9, 0xf0e4cc);
  // maskinen går när fartyget seglar
  const my = wy - FA.SKROV + E.gunga, a = S.resa ? t * 5 : t * .7; for(const d of [0, 1]){ const px = ox + 92 + d * 9, py = my + 19 + Math.round(Math.sin(a + d * 3.1) * 2); R.rect(px, my + 16, 5, 10, 0x3c5068); R.rect(px + 1, py, 3, 5, 0xd8d0c0); R.rect(px + 1, py, 3, 1, 0xfff8ec); } if(Math.floor(t * 6) % 2) R.rect(ox + 74, my + 20, 3, 2, 0xfff0a0);
  R.txt(S.namn || 'Saltbullen', ox + 133, my + 17.5, { s: 7, c: 0xfff8ec, max: 36 }); if(E.kaj > .5) R.spr(FA.dorr(), ox + 24, my + 12);
  for(let d = 0; d < dn; d++){
    const y = dackY(d) + E.gunga - (d === dn - 1 ? fall : 0); if(y > wy || y < -40) continue; const k = Math.min(3, n - d * 3); R.spr(FA.dack(k, S.klass), ox, y);
    for(let i = d * 3; i < d * 3 + k; i++) rum(i, ox + FA.RX(i % 3), y, t, o);
    gasterna(d, y, t);
  }
  for(let i = 0; i < n; i++) bubblor(i, t, o);
}
// streckad ram på alla platser dit rummet kan flyttas
function flyttram(x, y, t){ const o = Math.floor(t * 6) % 6, c = 0xb8e070; for(let i = o - 6; i < RB; i += 6){ const a = Math.max(0, i), b = Math.min(RB, i + 4) - a; if(b > 0){ R.rect(x + a, y, b, 2, c); R.rect(x + RB - a - b, y + RH - 2, b, 2, c); } } for(let i = o - 6; i < RH; i += 6){ const a = Math.max(0, i), b = Math.min(RH, i + 4) - a; if(b > 0){ R.rect(x + RB - 2, y + a, 2, b, c); R.rect(x, y + RH - a - b, 2, b, c); } } }
function rum(i, x, y, t, o){
  const r = S.rum[i]; if(y < R.TOPP + 6) { /* bakom räknarna */ }
  if(!r){ R.spr(tomPlats(), x, y); const m = o.kanBygga; const p = m && Math.floor(t * 2) % 2; R.platta(x + 17, y + 6, 22, 22, p ? R.FARG.gul : R.FARG.papper); R.spr(ikon('plus'), x + 19, y + 8); if(o.markera != null) flyttram(x, y, t); o.hit?.('rum:' + i, x, y, RB, RH); return; }
  R.spr(rumBild(r.t, r.n, stil(r.t)), x, y);
  if(r.d){ const v = VAGG.has(r.d); R.spr(dekorIkon(r.d), x + (v ? 37 : 39), y + (v ? 1 : 15)); }
  liv(r.t, x, y, t);
  for(const id in PERSONALNAMN) if(S.pers[id] && PERSONALNAMN[id].sort === RUMNAMN[r.t].sort && S.rum.findIndex((q) => q && RUMNAMN[q.t].sort === PERSONALNAMN[id].sort) === i) OM.ritaPersonal(id, r.t, x, y, t);
  if(E.nytt[i]){ const n = E.nytt[i]; if(n > .7) R.spr(FA.stallning(), x + 4, y - 4), R.spr(FA.stallning(), x + 38, y - 4); if(Math.random() < .3) gnista(x + rnd(4, 50), y + rnd(4, 30), 2, [0xfff8ec, 0xe8b878, 0xfff0a0], 22); }
  if(E.pop[i]) { R.g.strokeStyle = '#fff0a0'; R.g.lineWidth = 1; R.rect(x, y, RB, 1, 0xfff0a0); R.rect(x, y + RH - 1, RB, 1, 0xfff0a0); R.rect(x, y, 1, RH, 0xfff0a0); R.rect(x + RB - 1, y, 1, RH, 0xfff0a0); }
  // nivåskylten
  const s = String(r.n), w = r.n > 9 ? 12 : 8; const gu = r.n >= 20; R.rect(x + 2, y + 1, w, 9, gu ? 0x7c4a1c : 0x3c2218); R.rect(x + 1, y + 2, w + 2, 7, gu ? 0x7c4a1c : 0x3c2218); R.rect(x + 2, y + 2, w, 7, gu ? 0xc88830 : 0x6c4028); R.rect(x + 2, y + 2, w, 1, gu ? 0xf0b541 : 0x94603c); R.txt(s, x + 2 + w / 2, y + 7.7, { s: 6, c: 0xfff0a0, a: 'm' });
  if(o.markera != null && o.markera !== i) flyttram(x, y, t);
  if(o.markera === i){ const c = Math.floor(t * 4) % 2 ? 0xfff0a0 : 0xffffff; R.rect(x - 1, y - 1, RB + 2, 2, c); R.rect(x - 1, y + RH - 1, RB + 2, 2, c); R.rect(x - 1, y, 2, RH, c); R.rect(x + RB - 1, y, 2, RH, c); }
  o.hit?.('rum:' + i, x, y, RB, RH);
}
const klarHamta = (r) => r.k >= Math.max(2, rumInk(r) / 60 * 10);
export const harMynt = (i) => { const r = S.rum[i]; return !!r && klarHamta(r); };
function bubblor(i, t, o){
  const r = S.rum[i]; if(!r) return; const p = plats(i), on = V.onsk.find((q) => q.plats === i); if(p.y > wy) return;
  if(klarHamta(r) && !o.utanMynt){ const y = p.y + 5 + Math.round(Math.sin(t * 3 + i) * 1.4), full = r.k >= rumInk(r) / 60 * B.KASSA_TAK * .98; const bx = p.x + (on ? 6 : 19); R.spr(FA.myntbubbla(), bx, y + 2); if(full){ const k = Math.floor(t * 2) % 2; R.rect(bx + 13, y, 6, 8, 0x7c2226); R.rect(bx + 12, y + 1, 8, 6, 0x7c2226); R.rect(bx + 13, y + 1, 6, 6, k ? 0xf07058 : 0xd9573f); R.rect(bx + 15, y + 2, 2, 2, 0xfff8ec); R.rect(bx + 15, y + 5, 2, 1, 0xfff8ec); } }
  if(on){ const y = p.y - 2 + Math.round(Math.sin(t * 3.4 + i * 2) * 1.2); R.spr(FA.bubbla(true), p.x + 28, y); if(on.stam != null) R.klippa(p.x + 31, y + 1, 18, 17, () => R.spr(FI.stamAnsikte(on.stam), p.x + 31, y + 1)); else R.spr(rumIkon(on.t), p.x + 31, y); R.rect(p.x + 32, y + 18, 16, 2, 0xd8c8ac); R.rect(p.x + 32, y + 18, Math.round(16 * on.kvar / B.ONSKAN.tid), 2, on.kvar < 10 ? 0xd9573f : 0x67a63e); o.hit?.('onsk:' + on.id, p.x + 27, y - 1, 26, 26, { onsk: on.id }); }
}
function gasterna(d, y, t){
  const c = E.tross; if(c.d === d) R.spr(FI.tross(c.l < 4 ? Math.floor(t * 7) % 4 : c.l === 4 && Math.floor(t * 1.5) % 3 === 0 ? 6 : c.l, c.dir || 1), ox + c.x, y + 34 - 17);
  if(S.folke && d === 0){ const x = 90 + Math.sin(t * .25) * 60, dir = Math.cos(t * .25) > 0 ? 1 : -1; R.spr(FI.npc('folke', Math.floor(t * 6) % 4, dir), ox + x, y + 1); }
  for(const q of E.gaster) if(q.d === d){
    const rx = ox + FA.RX(q.i % 3), s = q.l === 'gor' && q.sp != null ? OM.PLATSER[q.typ]?.[q.sp] : null;
    if(s && s[1] === 'badar'){ const g = Math.round(Math.sin(t * 3 + q.n)), spa = q.typ === 'spa'; R.klippa(rx + s[0], y - 4, 20, spa ? 22 : 27, () => R.spr(FI.gastBild(q.n, Math.floor(t + q.n) % 6 === 0 ? 7 : 4, s[2], 1), rx + s[0], y + (spa ? -1 : 3) + g)); R.rect(rx + s[0] + 3, y + (spa ? 18 : 23), 13, 1, 0xffffff); }
    else if(s) OM.ritaGast(q, s, rx, y, t, S.rum[q.i]);
    else R.spr(FI.gastBild(q.n, q.l === 'ga' ? Math.floor(q.f) % 4 : 4, q.dir, q.ny ? 0 : 1), ox + q.x, y + 1);
  }
}
// det som lever i rummen
function liv(typ, x, y, t){
  if(typ === 'akvarium') for(let i = 0; i < 4; i++){ const d = i % 2 ? 1 : -1, fx = x + 8 + (((t * (5 + i * 2) * d + i * 11) % 28) + 28) % 28, fy = y + 10 + i * 4 + Math.round(Math.sin(t * 2 + i)); const c = [0xf0a040, 0xe8604c, 0xfff0a0, 0xe0b8f0][i]; R.rect(fx, fy, 4, 2, c); R.rect(fx + (d > 0 ? -1 : 4), fy - 1, 1, 4, c); }
  else if(typ === 'bio'){ if(Math.floor(t * 3) % 2) R.rect(x + 8, y + 7, 5, 1, 0xfff8ec); R.rect(x + 13 + Math.round(Math.sin(t) * 3), y + 10, 10, 3, 0xfff8ec); }
  else if(typ === 'spa' || typ === 'kaffe'){ for(let i = 0; i < 3; i++){ const l = (t * .7 + i * .33) % 1; R.alfa(1 - l, () => R.rect(x + (typ === 'spa' ? 12 + i * 6 : 10 + i) + Math.sin(l * 6) * 1.5, y + (typ === 'spa' ? 16 : 12) - l * 9, 2, 2, 0xfff8ec)); } }
  else if(typ === 'minigolf'){ const a = Math.floor(t * 3) % 2; if(a){ R.rect(x + 22, y + 5, 1, 18, 0xc98e52); R.rect(x + 13, y + 14, 19, 1, 0xc98e52); } }
  else if(typ === 'balsal'){ for(let i = 0; i < 3; i++) if(Math.sin(t * 3 + i * 2) > 0) R.rect(x + 22 + i * 6, y + 2, 1, 1, 0xffffff); const n = (t * .5) % 1; R.alfa(1 - n, () => { R.rect(x + 34 + Math.sin(n * 7) * 2, y + 15 - n * 10, 2, 2, 0x4a2c20); R.rect(x + 35 + Math.sin(n * 7) * 2, y + 11 - n * 10, 1, 4, 0x4a2c20); }); }
  else if(typ === 'pool'){ for(let i = 0; i < 4; i++) R.rect(x + 6 + ((i * 9 + t * 4) % 32), y + 25 + i % 2 * 3, 3, 1, 0xd8f8f4); }
  else if(typ === 'observatorium'){ const n = (t * .25) % 1; if(n < .2) R.rect(x + 8 + n * 160, y + 3 + n * 40, 3, 1, 0xffffff); }
}
function kajen(t, o){
  const dy = Math.round((1 - E.kaj) * 150), y = wy + 9 + dy; R.spr(FA.kaj(), Math.floor((R.W - 240) / 2), y); R.spr(FA.pollare(), ox + 92, y - 5); R.spr(FA.pollare(), ox + 162, y - 5);
  if(E.kaj > .9){ R.rect(ox + 97, y - 14, 1, 10, 0xc8a062); R.spr(FA.landgang(), ox + 30, wy - 11 + E.gunga); }
  for(const [n, x] of [[1, 4], [3, 172], [0, 196]]) if(ox + x < R.W) R.spr(FA.kajsak(n), ox + x, y - 28);
  const dx = ox + 118, matt = !o.vantar && E.diskA < .98; if(E.visaKo) R.alfa(matt ? Math.max(.22, E.diskA) : 1, () => { R.spr(FI.npc('majvor', o.vinkar && Math.floor(t * 3) % 2 ? 6 : 4, -1), dx + 10, y - 25); R.spr(FA.disken(), dx, y - 25 + (E.disk > 0 && Math.floor(E.disk * 20) % 2 ? 1 : 0));
    if(o.vantar) for(let i = 0; i < 3; i++) R.spr(FI.gastBild(i, i === 1 && Math.floor(t * 2) % 3 === 0 ? 6 : 4, 1), dx - 22 - i * 17, y - 21); if(!matt) o.hit?.('disk', dx - 2, y - 28, 44, 38); });
  for(const q of E.ko) if(!(q.v > 0)){ const p = Math.max(0, Math.min(1, (ox + 74 - q.x) / 42)); R.spr(FI.gastBild(q.n, Math.floor(q.f) % 4, q.l === 'in' ? -1 : 1), q.x, y - 16 - Math.round(p * 20)); }
}
function handelse(t, o){
  const h = V.hand, l = Math.floor(t * 3) % 2, p = 1 - h.kvar / h.tid, sol = h.typ === 'solnedgang'; let x = sol ? R.W * .3 - 17 : R.W + 10 - p * (R.W + 50), y = sol ? wy + 4 : wy + 2 + Math.round(Math.sin(t * 2.2) * 5); if(!sol) x = Math.max(8, Math.min(R.W - 42, x));
  E.handX = x + 17; E.handY = y + 12; if(h.tagen){ if(!sol && Math.floor(t * 10) % 2) R.spr(H8.HAND[h.typ](l), x, y - (1.6 - h.kvar) * 12); return; }
  const k = Math.floor(t * 3) % 2; R.alfa(.55, () => { R.g.fillStyle = '#fff0a0'; for(let i = 0; i < 12; i++){ const a = i / 12 * 6.28 + t; R.rect(x + 17 + Math.cos(a) * (19 + k), y + 12 + Math.sin(a) * (15 + k), 2, 2, 0xfff0a0); } }); if(!sol) R.spr(H8.HAND[h.typ](l), x, y); o.hit?.('hand', x - 2, y - 2, 38, 28);
}
