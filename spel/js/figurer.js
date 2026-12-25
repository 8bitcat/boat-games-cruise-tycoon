// Figurerna: gäster med hattar och väskor, besättningen och skeppskatten Tross. Ca 24 bildpunkter höga, stort runt huvud.
import { F, H, bild, rund, mix, mul, hash } from './pix.js';
const V = F.vitt, G = H.massing, R = F.rod, K = F.kontur;
export const FB = 20, FH = 28;
const HAR = [0x5a3828, 0x3c2a2c, 0xc88a3c, 0xe8c878, 0x9c4c30, 0xb8b0a8, 0x7c5a44];
const TROJA = [R, H.hav, G, F.bla, F.gras, F.lila, H.rosa, V, H.skorst, F.skiffer];
const BYX = [H.natt, F.jord, F.skiffer, F.sten, F.bla, F.lila];
const HARR = { 0x5a3828: [0x85573c, 0x5a3828, 0x3c241c], 0x3c2a2c: [0x64484c, 0x3c2a2c, 0x261a1e], 0xc88a3c: [0xecb866, 0xc88a3c, 0x96602a], 0xe8c878: [0xfff0b0, 0xe8c878, 0xbc9448], 0x9c4c30: [0xcc7448, 0x9c4c30, 0x6c3024], 0xb8b0a8: [0xe0dad2, 0xb8b0a8, 0x8c847e], 0x7c5a44: [0xa88064, 0x7c5a44, 0x543a2e] };
const harramp = (c) => HARR[c] || [mix(c, 0xffffff, .35), c, mul(c, .72)];
// u: { hy, har, tr, by, hatt, vask, frisyr, knappar, forklade, halsduk, glas } · dir: 1 höger, -1 vänster · ben 0–3 (gång), 4 står, 5 sitter, 6 vinkar, 7 blundar
function kropp(P, u, ben){
  const hy = F.hud[u.hy], tr = u.tr, by = u.by, h = harramp(u.har), gar = ben < 4, y = 3 - (gar ? ben % 2 : 0) + (ben === 6 ? -1 : 0), sitt = ben === 5, sko = [F.jord[3], F.jord[4]];
  const a = ben === 0 ? 1 : ben === 2 ? -1 : 0;
  // väskan
  if(u.vask && !sitt && ben < 5){ const vy = 18 - (gar ? ben % 2 : 0); P.rect(2, vy - 2, 3, 1, F.jord[3]); P.px(1, vy - 1, F.jord[3]); P.px(5, vy - 1, F.jord[3]); rund(P, 0, vy, 7, 8, u.vask); P.rect(2, vy + 1, 1, 6, u.vask[2]); P.rect(5, vy + 1, 1, 6, u.vask[2]); P.px(3, vy + 1, G[0]); }
  // bortre armen
  if(ben === 6){ P.rect(15, y + 13, 2, 4, tr[2]); P.rect(15, y + 17, 2, 1, hy[2]); } else { P.rect(14 + (a > 0 ? 1 : 0), y + 13, 2, 4, tr[2]); P.rect(14 + a, y + 17, 2, 2, hy[2]); }
  // benen
  const L = u.klanning ? hy : by;
  if(sitt){ P.rect(8, 22, 8, 2, by[1]); P.rect(8, 22, 8, 1, by[0]); P.rect(14, 24, 2, 2, by[2]); P.rect(14, 26, 3, 1, sko[0]); }
  else {
    const s = [[6, 12, 0, 1], [8, 11, 0, 2], [11, 7, 1, 0], [10, 8, 2, 0]][ben] || [7, 11, 0, 0];
    P.rect(s[1], 21, 3, 4 - s[3], L[2]); P.rect(s[1], 25 - s[3], 4, 1, sko[1]);
    P.rect(s[0], 21, 3, 4 - s[2], L[1]); P.rect(s[0], 21, 1, 4 - s[2], L[0]); P.rect(s[0], 25 - s[2], 4, 1, sko[0]);
  }
  // kroppen: rundade axlar, ljus till vänster
  P.rect(8, y + 11, 6, 1, hy[2]); P.rect(7, y + 12, 8, 1, tr[1]); P.rect(6, y + 13, 9, 6, tr[1]); P.rect(6, y + 13, 1, 6, tr[0]); P.rect(7, y + 12, 4, 1, tr[0]); P.rect(13, y + 13, 2, 6, tr[2]);
  if(u.rand) for(const d of [14, 16, 18]) P.rect(6, y + d, 9, 1, d > 16 ? V[1] : V[0]);
  if(u.klanning){ P.rect(6, y + 17, 9, 1, tr[2]); P.rect(5, y + 18, 11, 3, tr[1]); P.rect(5, y + 18, 2, 3, tr[0]); P.rect(13, y + 18, 3, 3, tr[2]); P.rect(5, y + 21, 11, 1, tr[2]); }
  else { P.rect(6, y + 19, 9, 1, by[2]); P.px(11, y + 19, G[1]); }
  if(u.knappar){ P.rect(10, y + 12, 2, 1, V[0]); for(const d of [14, 16, 18]) P.px(11, y + d, G[1]); P.rect(6, y + 13, 2, 1, G[1]); }
  if(u.forklade){ P.rect(8, y + 14, 6, 7, 0xffffff); P.rect(13, y + 14, 1, 7, V[2]); P.rect(8, y + 20, 6, 1, V[2]); P.px(9, y + 12, R[1]); P.px(10, y + 13, R[1]); P.px(11, y + 12, R[1]); }
  if(u.halsduk){ P.rect(7, y + 12, 7, 1, u.halsduk[1]); P.rect(11, y + 13, 2, 3, u.halsduk[1]); P.px(12, y + 15, u.halsduk[2]); }
  // hitre armen
  if(ben === 6){ P.rect(3, y + 9, 2, 3, tr[1]); P.rect(4, y + 11, 3, 3, tr[1]); P.rect(3, y + 9, 1, 2, tr[0]); P.rect(2, y + 6, 3, 3, hy[1]); P.px(2, y + 5, hy[0]); P.px(4, y + 5, hy[0]); }
  else { const ax = 5 - (a > 0 ? 1 : 0); P.rect(ax, y + 13, 2, 4, tr[1]); P.rect(ax, y + 13, 1, 4, tr[0]); P.rect(ax + (a < 0 ? 1 : 0), y + 17, 2, 2, hy[1]); }
  // huvudet: runt, ansiktet åt höger
  P.rect(7, y + 2, 7, 10, hy[1]); P.rect(6, y + 3, 9, 8, hy[1]); P.rect(5, y + 4, 11, 6, hy[1]); P.rect(7, y + 11, 7, 1, hy[2]); P.rect(14, y + 10, 1, 1, hy[2]); P.rect(9, y + 5, 3, 1, hy[0]);
  if(ben === 6){ P.rect(10, y + 6, 2, 1, K); P.px(9, y + 7, K); P.rect(14, y + 6, 1, 1, K); P.px(13, y + 7, K); P.px(15, y + 7, K); } else if(ben === 7){ P.rect(9, y + 7, 3, 1, K); P.rect(13, y + 7, 3, 1, K); } else { P.rect(10, y + 6, 1, 2, K); P.rect(14, y + 6, 1, 2, K); }
  if(u.hy >= 2 && ben < 6){ P.px(11, y + 6, V[0]); P.px(15, y + 6, V[0]); }
  const kind = mix(hy[1], R[0], .7); P.rect(8, y + 8, 2, 1, kind); P.px(15, y + 8, kind); P.px(12, y + 8, hy[2]);
  if(ben === 6){ P.rect(11, y + 9, 3, 1, R[2]); P.px(12, y + 10, R[0]); } else { const m = mix(hy[2], R[3], .55); P.px(11, y + 9, m); P.rect(12, y + 10, 2, 1, m); }
  // håret: volym med ljus uppifrån vänster
  P.rect(7, y, 7, 1, h[1]); P.rect(5, y + 1, 10, 1, h[1]); P.rect(4, y + 2, 12, 2, h[1]); P.rect(4, y + 4, 4, 1, h[1]); P.rect(4, y + 5, 3, 3, h[1]); P.rect(5, y + 8, 1, 2, h[2]); P.rect(4, y + 7, 2, 1, h[2]);
  P.rect(6, y + 1, 5, 1, h[0]); P.rect(5, y + 2, 2, 1, h[0]); P.rect(14, y + 3, 2, 2, h[2]); P.rect(9, y + 4, 3, 1, h[2]); P.px(7, y + 7, hy[2]); P.px(6, y + 7, hy[1]);
  if(u.frisyr === 1){ P.rect(3, y + 3, 3, 10, h[1]); P.rect(3, y + 4, 1, 7, h[0]); P.rect(4, y + 11, 2, 3, h[2]); P.rect(6, y + 7, 1, 3, h[2]); }
  if(u.frisyr === 2){ P.rect(1, y + 3, 3, 4, h[1]); P.rect(1, y + 3, 2, 1, h[0]); P.rect(1, y + 7, 2, 3, h[2]); P.rect(4, y + 4, 1, 2, R[1]); }
  if(u.frisyr === 3){ P.rect(8, y - 2, 4, 1, h[0]); P.rect(6, y - 1, 8, 1, h[1]); P.px(4, y + 1, h[1]); P.px(15, y + 1, h[1]); P.rect(3, y + 4, 1, 3, h[1]); }
  if(u.skagg){ const s = harramp(u.skagg); P.rect(8, y + 9, 7, 3, s[1]); P.rect(6, y + 8, 2, 3, s[1]); P.rect(9, y + 12, 5, 1, s[2]); P.rect(8, y + 9, 3, 1, s[0]); P.rect(11, y + 10, 3, 1, R[2]); }
  if(u.glas){ P.rect(9, y + 6, 3, 2, 0x4a3a40); P.rect(13, y + 6, 3, 2, 0x4a3a40); P.px(9, y + 6, H.hav[0]); P.px(13, y + 6, H.hav[0]); P.px(12, y + 6, 0x4a3a40); }
  hatt(P, u.hatt, y);
}
function hatt(P, t, y){
  const N = H.natt, S = F.sand;
  if(t === 1){ P.rect(2, y + 2, 16, 1, S[0]); P.rect(3, y + 3, 14, 1, S[2]); P.rect(6, y - 1, 8, 3, S[1]); P.rect(7, y - 2, 6, 1, S[0]); P.rect(6, y - 1, 2, 2, S[0]); P.rect(12, y - 1, 2, 2, S[2]); P.rect(6, y + 1, 8, 1, R[1]); P.px(9, y - 1, S[2]); }                     // stråhatt
  else if(t === 2){ const c = H.hav; P.rect(5, y, 10, 3, c[1]); P.rect(6, y - 1, 8, 1, c[0]); P.rect(5, y, 2, 2, c[0]); P.rect(12, y, 3, 3, c[2]); P.rect(12, y + 2, 7, 1, c[2]); P.rect(13, y + 3, 5, 1, c[3]); }                                  // keps
  else if(t === 3){ P.rect(5, y, 10, 2, R[1]); P.rect(6, y - 1, 8, 1, R[1]); P.rect(6, y - 1, 3, 1, R[0]); P.rect(4, y + 2, 12, 2, V[1]); P.rect(4, y + 2, 12, 1, V[0]); for(const x of [6, 9, 12]) P.px(x, y + 3, V[2]); P.rect(9, y - 4, 3, 3, V[0]); P.px(11, y - 2, V[2]); P.rect(13, y, 2, 2, R[2]); }   // toppluva
  else if(t === 4){ P.rect(1, y + 2, 18, 1, V[0]); P.rect(2, y + 3, 16, 1, V[2]); P.rect(5, y - 1, 10, 3, V[0]); P.rect(6, y - 2, 8, 1, V[0]); P.rect(12, y - 1, 3, 2, V[2]); P.rect(5, y + 1, 10, 1, F.lila[1]); P.rect(5, y, 3, 2, R[1]); P.px(6, y, F.gul[0]); }                       // solhatt
  else if(t === 5){ P.rect(5, y - 1, 10, 3, N[1]); P.rect(6, y - 3, 8, 2, N[1]); P.rect(7, y - 3, 3, 1, N[0]); P.rect(5, y - 1, 2, 1, N[0]); P.rect(12, y - 2, 3, 3, N[2]); P.rect(5, y + 1, 10, 1, G[1]); P.rect(4, y + 2, 13, 1, N[2]); P.rect(10, y - 1, 2, 2, G[0]); }                         // piccolomössa
  else if(t === 6){ P.rect(4, y - 2, 12, 3, V[0]); P.rect(5, y - 3, 10, 1, 0xffffff); P.rect(3, y - 1, 1, 1, V[1]); P.rect(13, y - 2, 4, 2, V[2]); P.rect(5, y + 1, 11, 2, N[2]); P.rect(5, y + 1, 11, 1, N[1]); P.rect(12, y + 2, 6, 1, N[2]); P.rect(11, y + 3, 7, 1, N[3]); P.rect(11, y - 1, 3, 3, G[1]); P.px(11, y - 1, G[0]); }   // skepparmössa
  else if(t === 7){ P.rect(5, y - 6, 4, 4, V[0]); P.rect(8, y - 7, 5, 5, 0xffffff); P.rect(12, y - 6, 4, 4, V[1]); P.rect(4, y - 5, 13, 2, V[0]); P.rect(15, y - 5, 2, 2, V[2]); P.rect(6, y - 2, 9, 4, V[0]); P.rect(13, y - 2, 2, 4, V[2]); P.px(8, y - 3, V[2]); P.px(11, y - 3, V[2]); P.rect(6, y + 1, 9, 1, V[2]); }   // kockmössa
  else if(t === 8){ P.rect(4, y + 2, 12, 1, F.gras[2]); for(const [x, r] of [[4, R], [7, G], [10, H.rosa], [13, F.lila]]){ P.rect(x, y + 1, 2, 2, r[1]); P.px(x, y + 1, r[0]); } }                                       // blomkrans
}
const KLAR = new Map();
export function fig(u, nyckel, ben, dir = 1){
  const k = `f:${nyckel}:${ben}`; let c = KLAR.get(k + dir); if(c) return c;
  c = bild(k, FB, FH + 6, (P) => { const Q = P; const o = { px: (x, y, ...r) => P.px(x, y + 5, ...r), rect: (x, y, ...r) => P.rect(x, y + 5, ...r), linje: (a, b, d, e, r) => P.linje(a, b + 5, d, e + 5, r), ellips: (a, b, ...r) => P.ellips(a, b + 5, ...r) }; kropp(o, u, ben); return Q; });
  if(dir < 0){ const s = document.createElement('canvas'); s.width = c.width; s.height = c.height; const g = s.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); c = s; }
  KLAR.set(k + dir, c); return c;
}
export function gast(n){
  const x = (i, m) => Math.floor(hash(n, i, 77) * m), hi = x(2, HAR.length), h = HAR[hi], kl = x(8, 3) === 0;
  return { id: 'g' + n, u: { hy: x(1, 5), har: h, tr: TROJA[x(3, TROJA.length)], by: BYX[x(4, BYX.length)], hatt: x(5, 9) > 5 ? [8, 0, 0][x(5, 9) - 6] : x(5, 9), frisyr: x(6, 4), rand: x(7, 4) === 0, klanning: kl, vask: [F.jord, R, H.hav, G, F.lila][x(9, 5)], skagg: x(10, 9) === 0 && !kl ? h : 0, glas: x(11, 7) === 0, halsduk: x(12, 6) === 0 ? [R, H.hav, G][x(13, 3)] : 0 } };
}
export const GASTER = 24;
const bas = { hy: 0, har: HAR[0], tr: H.natt, by: H.natt, hatt: 0, frisyr: 0 };
export const NPC = {
  folke:     { ...bas, hy: 1, har: 0xd8d0c8, tr: H.natt, by: H.natt.slice(1).concat(F.kontur), hatt: 6, skagg: 0xe0d8d0, knappar: 1 },
  berit:     { ...bas, hy: 0, har: 0xd87840, tr: G, by: F.bla, hatt: 6, frisyr: 2, halsduk: R },
  majvor:    { ...bas, hy: 1, har: 0xe8e0dc, tr: F.lila, by: F.lila, hatt: 4, klanning: 1, frisyr: 3, halsduk: G },
  steward:   { ...bas, hy: 2, tr: R, by: H.natt, hatt: 5, knappar: 1 },
  kock:      { ...bas, hy: 3, har: HAR[1], tr: V, by: F.skiffer, hatt: 7, forklade: 1 },
  badvakt:   { ...bas, hy: 1, har: HAR[3], tr: R, by: F.gul.slice(1).concat(F.jord[3]), hatt: 2, frisyr: 3 },
  musiker:   { ...bas, hy: 4, har: HAR[1], tr: F.lila, by: H.natt, hatt: 5, halsduk: G },
  vardinna:  { ...bas, hy: 0, har: HAR[4], tr: H.hav, by: H.hav, hatt: 0, klanning: 1, frisyr: 1, halsduk: R },
  maskinist: { ...bas, hy: 2, har: HAR[5], tr: F.bla, by: F.bla, hatt: 3, skagg: HAR[5], knappar: 1 },
};
export const npc = (id, ben = 4, dir = 1) => fig(NPC[id], id, ben, dir);
// stamgästerna, i samma ordning som STAMGASTER i data.js. De är gäst nummer 1000 och uppåt.
const st = (o) => ({ hy: 1, har: HAR[0], tr: H.natt, by: F.jord, hatt: 0, frisyr: 0, vask: 0, ...o });
export const STAM = [
  st({ har: HAR[5], tr: F.bla, by: H.natt, hatt: 2, knappar: 1, skagg: HAR[5], vask: F.jord }), st({ hy: 0, har: 0xe0d8d0, tr: H.rosa, by: F.lila, klanning: 1, frisyr: 3, glas: 1, halsduk: R }),
  st({ hy: 2, har: HAR[1], tr: V, by: F.skiffer, hatt: 7, forklade: 1, skagg: HAR[1] }), st({ hy: 3, har: HAR[1], tr: H.hav, by: H.hav, hatt: 2, frisyr: 2, halsduk: G }),
  st({ hy: 3, har: HAR[1], tr: F.gras, by: F.jord, glas: 1, skagg: HAR[1] }), st({ hy: 0, har: HAR[4], tr: H.natt, by: H.natt, klanning: 1, frisyr: 1, halsduk: G }),
  st({ har: HAR[5], tr: H.natt, by: F.bla, hatt: 6, skagg: 0xe0d8d0, rand: 1 }), st({ hy: 4, har: HAR[1], tr: H.skorst, by: H.natt, frisyr: 2, glas: 1 }),
  st({ hy: 1, har: HAR[1], tr: R, by: F.bla, hatt: 3, frisyr: 1, halsduk: G }), st({ hy: 4, har: HAR[1], tr: G, by: F.gras, hatt: 8, frisyr: 3 }),
  st({ hy: 0, har: HAR[5], tr: F.skiffer, by: H.natt, hatt: 3, glas: 1, skagg: 0xe8e4e0, halsduk: H.hav }), st({ hy: 2, har: HAR[5], tr: F.lila, by: H.natt, hatt: 6, knappar: 1, halsduk: G }),
];
export const stamBild = (i, ben = 4, dir = 1, utan) => fig(utan ? { ...STAM[i], vask: 0, hatt: utan > 1 ? 0 : STAM[i].hatt } : STAM[i], 's' + i + (utan ? 'u' + utan : ''), ben, dir);
export const stamAnsikte = (i) => { const k = 'stamansikte:' + i; let c = KLAR.get(k); if(c) return c; c = document.createElement('canvas'); c.width = 18; c.height = 18; c.getContext('2d').drawImage(stamBild(i), -1, -2); KLAR.set(k, c); return c; };
export const gastBild = (n, ben, dir, utan) => { if(n >= 1000) return stamBild(n - 1000, ben, dir, utan); const g = gast(n % GASTER); return utan ? fig({ ...g.u, vask: 0, hatt: utan > 1 ? 0 : g.u.hatt }, g.id + 'u' + utan, ben, dir) : fig(g.u, g.id, ben, dir); };
// ansiktet på en hedersgäst, till knappen på däck
export const ansikte = (i) => { const k = 'ansikte:' + i; let c = KLAR.get(k); if(c) return c; c = document.createElement('canvas'); c.width = 18; c.height = 18; c.getContext('2d').drawImage(hedersgast(i), -1, -1); KLAR.set(k, c); return c; };
export const hedersgast = (i, ben = 4, dir = 1) => { const g = gast(100 + i * 7); return fig({ ...g.u, hatt: [4, 6, 5, 1, 3, 5, 8][i % 7], vask: 0 }, 'h' + i, ben, dir); };

// Tross: grårandig skeppskatt med rött halsband. lage 0–3 går, 4 sitter, 5 sover, 6 sitter med viftande svans
export const tross = (l, dir = 1) => {
  const f = [0xc8b8a6, 0xa08e80, 0x7c695f], m = 0x5c4a44, v = V[0];
  const huvud = (P, x, y, blund) => {
    P.rect(x, y - 2, 2, 3, f[1]); P.rect(x + 7, y - 2, 2, 3, f[2]); P.px(x + 1, y - 1, H.rosa[1]); P.px(x + 7, y - 1, H.rosa[2]);
    P.rect(x + 1, y, 7, 7, f[1]); P.rect(x, y + 1, 9, 5, f[1]); P.rect(x + 1, y, 3, 1, f[0]); P.rect(x, y + 1, 1, 3, f[0]); P.rect(x + 3, y, 1, 2, m); P.rect(x + 5, y, 1, 2, m); P.px(x, y + 4, m); P.px(x + 8, y + 4, m);
    P.rect(x + 3, y + 4, 4, 3, v); P.px(x + 5, y + 4, R[1]); P.px(x + 5, y + 5, m);
    if(blund){ P.rect(x + 2, y + 3, 2, 1, K); P.rect(x + 6, y + 3, 2, 1, K); } else { P.rect(x + 2, y + 2, 1, 2, K); P.rect(x + 7, y + 2, 1, 2, K); }
  };
  const c = bild('tross:' + l, 24, 17, (P) => {
    if(l === 5){ P.ellips(14, 12, 7, 3, f[1]); P.rect(10, 9, 7, 1, f[0]); P.rect(9, 14, 12, 1, f[2]); for(const x of [13, 16, 19]) P.rect(x, 10, 1, 3, m); P.rect(5, 14, 9, 2, f[1]); P.rect(5, 15, 9, 1, f[2]); huvud(P, 2, 7, 1); return; }
    if(l >= 4){ const s = l === 6 ? -2 : 0; P.rect(9, 8, 8, 7, f[1]); P.rect(8, 10, 9, 5, f[1]); P.rect(8, 10, 1, 4, f[0]); for(const y of [9, 11, 13]) P.rect(9, y, 3, 1, m); P.rect(14, 9, 3, 6, v); P.rect(8, 15, 10, 1, f[2]); P.rect(15, 14, 3, 2, v); P.rect(4, 14, 5, 2, f[1]); P.rect(3, 10 + s, 2, 5 - s, f[1]); P.rect(3, 10 + s, 2, 2, m); }
    else { const b = [0, 1, 2, 1][l]; P.rect(5, 7, 13, 5, f[1]); P.rect(5, 7, 12, 1, f[0]); P.rect(6, 11, 11, 1, f[2]); for(const x of [7, 10, 13]) P.rect(x, 7, 1, 3, m); P.rect(5 + b, 12, 2, 3, f[1]); P.rect(9 - b, 12, 2, 3, f[2]); P.rect(13 + b, 12, 2, 3, f[1]); P.rect(17 - b, 12, 2, 3, f[2]); P.rect(5 + b, 15, 2, 1, v); P.rect(13 + b, 15, 2, 1, v); P.rect(2, 3 + (l % 2), 2, 5, f[1]); P.rect(3, 7, 3, 2, f[1]); P.rect(2, 3 + (l % 2), 2, 1, m); }
    const y = l >= 4 ? 3 : 4; huvud(P, 14, y); P.rect(14, y + 7, 7, 1, R[1]); P.rect(17, y + 7, 2, 2, G[1]); P.px(17, y + 7, G[0]);
  });
  return dir > 0 ? c : spegel('tross-:' + l, c);
};
const SP = new Map();
export function spegel(k, c){ let s = SP.get(k); if(s) return s; s = document.createElement('canvas'); s.width = c.width; s.height = c.height; const g = s.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); SP.set(k, s); return s; }
