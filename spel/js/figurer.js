// Figurerna: gäster med hattar och väskor, besättningen och skeppskatten Tross. Ca 23 bildpunkter höga, stort huvud, 2 punkters ögon.
import { F, H, bild, boll, lada, hash } from './pix.js';
const V = F.vitt, G = H.massing, R = F.rod, K = F.kontur;
export const FB = 20, FH = 28;
const HAR = [0x5a3828, 0x3c2a2c, 0xc88a3c, 0xe8c878, 0x9c4c30, 0xb8b0a8, 0x7c5a44];
const TROJA = [R, H.hav, G, F.bla, F.gras, F.lila, H.rosa, V, H.skorst, F.skiffer];
const BYX = [H.natt, F.jord, F.skiffer, F.sten, F.bla, F.lila];
// u: { hy, har, tr, by, hatt, vask, frisyr } · dir: 1 höger, -1 vänster · ben 0–3 (gång), 4 står, 5 sitter, 6 vinkar/hoppar
function kropp(P, u, ben){
  const hy = F.hud[u.hy], tr = u.tr, by = u.by, h = u.har, g = ben < 4 ? (ben % 2) : 0, y = 3 - g + (ben === 6 ? -1 : 0), sitt = ben === 5;
  // ben
  if(sitt){ P.rect(8, 22, 7, 2, by[1]); P.rect(13, 22, 2, 4, by[2]); P.rect(13, 26, 3, 1, K); }
  else { const s = [[7, 11], [8, 10], [11, 7], [10, 8]][ben] || [7, 11]; P.rect(s[1], 22 - g, 3, 3 + g, by[2]); P.rect(s[1], 25, 4, 1, F.jord[4]); P.rect(s[0], 22 - g, 3, 3 + g, by[1]); P.rect(s[0], 25, 4, 1, F.jord[3]); }
  // kropp och armar
  P.rect(6, y + 12, 9, 8, tr[1]); P.rect(6, y + 12, 9, 1, tr[0]); P.rect(6, y + 12, 1, 8, tr[0]); P.rect(14, y + 12, 1, 8, tr[2]); P.rect(6, y + 19, 9, 1, tr[2]);
  if(u.rand) for(const d of [14, 16, 18]) P.rect(6, y + d, 9, 1, V[0]);
  if(u.klanning) { P.rect(5, y + 18, 11, 3, tr[1]); P.rect(5, y + 20, 11, 1, tr[2]); }
  const a = ben === 0 ? 1 : ben === 2 ? -1 : 0;
  if(ben === 6){ P.rect(4, y + 7, 2, 6, tr[1]); P.rect(4, y + 5, 2, 2, hy[1]); P.rect(15, y + 7, 2, 6, tr[2]); P.rect(15, y + 5, 2, 2, hy[1]); }
  else { P.rect(5 - a, y + 13, 2, 4, tr[1]); P.rect(5 - a, y + 17, 2, 2, hy[1]); P.rect(14 + a, y + 13, 2, 4, tr[2]); P.rect(14 + a, y + 17, 2, 2, hy[2]); }
  // huvud: stort och runt, ansiktet åt höger
  P.rect(5, y + 3, 11, 8, hy[1]); P.rect(6, y + 2, 9, 10, hy[1]); P.rect(6, y + 3, 4, 1, hy[0]); P.rect(6, y + 11, 9, 1, hy[2]); P.rect(5, y + 9, 1, 2, hy[2]);
  P.rect(10, y + 6, 1, 2, K); P.rect(14, y + 6, 1, 2, K); P.px(10, y + 6, V[0]); P.px(12, y + 8, hy[2]); P.px(9, y + 9, R[0]); P.px(15, y + 9, R[0]); P.rect(11, y + 10, 3, 1, ben === 6 ? R[2] : hy[2]);
  // hår
  P.rect(5, y + 1, 11, 3, h); P.rect(4, y + 3, 3, 5, h); P.rect(6, y, 8, 1, h); P.rect(7, y + 1, 4, 1, u.harl);
  if(u.frisyr === 1) P.rect(3, y + 4, 3, 9, h); if(u.frisyr === 2){ P.rect(2, y + 4, 3, 3, h); P.px(4, y + 5, R[1]); } if(u.frisyr === 3) P.rect(5, y - 1, 5, 2, h);
  if(u.skagg){ P.rect(8, y + 9, 8, 4, u.skagg); P.rect(11, y + 10, 3, 1, R[2]); }
  hatt(P, u.hatt, y);
  if(u.vask && !sitt && ben < 5){ lada(P, 1, 20 - g, 6, 6, u.vask); P.rect(3, 18 - g, 2, 2, F.jord[3]); P.rect(3, 20 - g, 1, 6, u.vask[2]); }
}
function hatt(P, t, y){
  if(t === 1){ P.rect(3, y + 2, 15, 2, F.sand[1]); P.rect(3, y + 2, 15, 1, F.sand[0]); P.rect(6, y - 2, 9, 4, F.sand[1]); P.rect(6, y + 1, 9, 1, R[1]); }            // stråhatt
  else if(t === 2){ P.rect(5, y - 1, 11, 4, H.hav[2]); P.rect(5, y - 1, 6, 1, H.hav[0]); P.rect(13, y + 2, 5, 1, H.hav[3]); }                                      // keps
  else if(t === 3){ P.rect(5, y - 1, 11, 4, R[1]); P.rect(5, y + 2, 11, 1, V[1]); P.rect(9, y - 3, 3, 2, V[0]); }                                                  // toppluva
  else if(t === 4){ P.rect(2, y + 2, 17, 2, V[0]); P.rect(5, y - 1, 10, 3, V[1]); P.rect(5, y + 1, 10, 1, F.lila[1]); P.px(6, y, R[1]); P.px(7, y, R[1]); }            // solhatt
  else if(t === 5){ P.rect(6, y - 3, 9, 5, H.natt[2]); P.rect(4, y + 2, 13, 1, H.natt[1]); P.rect(6, y + 1, 9, 1, G[1]); }                                          // plommonstop
  else if(t === 6){ P.rect(4, y - 2, 13, 3, V[0]); P.rect(4, y - 2, 13, 1, 0xffffff); P.rect(5, y + 1, 11, 1, H.natt[2]); P.rect(9, y + 2, 9, 1, H.natt[3]); P.rect(10, y - 1, 2, 2, G[1]); }   // skepparmössa
  else if(t === 7){ P.rect(5, y - 6, 11, 5, V[0]); P.rect(4, y - 5, 13, 3, V[0]); P.rect(6, y - 1, 9, 3, V[1]); P.rect(9, y - 5, 1, 3, V[2]); }                       // kockmössa
  else if(t === 8){ P.rect(5, y + 1, 11, 1, G[1]); P.px(14, y, R[1]); P.px(6, y, R[1]); P.px(10, y, F.lila[1]); }                                                  // blomkrans
}
const KLAR = new Map();
export function fig(u, nyckel, ben, dir = 1){
  const k = `f:${nyckel}:${ben}`; let c = KLAR.get(k + dir); if(c) return c;
  c = bild(k, FB, FH + 6, (P) => { const Q = P; const o = { px: (x, y, ...r) => P.px(x, y + 5, ...r), rect: (x, y, ...r) => P.rect(x, y + 5, ...r), linje: (a, b, d, e, r) => P.linje(a, b + 5, d, e + 5, r), ellips: (a, b, ...r) => P.ellips(a, b + 5, ...r) }; kropp(o, u, ben); return Q; });
  if(dir < 0){ const s = document.createElement('canvas'); s.width = c.width; s.height = c.height; const g = s.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); c = s; }
  KLAR.set(k + dir, c); return c;
}
export function gast(n){
  const x = (i, m) => Math.floor(hash(n, i, 77) * m), hi = x(2, HAR.length), h = HAR[hi];
  return { id: 'g' + n, u: { hy: x(1, 5), har: h, harl: [0x7c5440, 0x5c4448, 0xe8b060, 0xfff0b0, 0xc87048, 0xd8d0c8, 0xa07c5c][hi], tr: TROJA[x(3, TROJA.length)], by: BYX[x(4, BYX.length)], hatt: x(5, 9) > 5 ? [8, 0, 0][x(5, 9) - 6] : x(5, 9), frisyr: x(6, 4), rand: x(7, 4) === 0, klanning: x(8, 3) === 0, vask: [F.jord, R, H.hav, G, F.lila][x(9, 5)], skagg: x(10, 9) === 0 ? h : 0 } };
}
export const GASTER = 24;
const bas = { hy: 0, har: HAR[0], harl: 0x7c5440, tr: H.natt, by: H.natt, hatt: 0, frisyr: 0 };
export const NPC = {
  folke:     { ...bas, hy: 1, har: 0xd8d0c8, harl: 0xf0e8e0, tr: H.natt, by: H.natt.slice(1).concat(F.kontur), hatt: 6, skagg: 0xe0d8d0 },
  berit:     { ...bas, hy: 0, har: 0xd87840, harl: 0xf0a060, tr: G, by: F.bla, hatt: 6, frisyr: 2 },
  majvor:    { ...bas, hy: 1, har: 0xe8e0dc, harl: 0xfff8f4, tr: F.lila, by: F.lila, hatt: 4, klanning: 1, frisyr: 3 },
  steward:   { ...bas, hy: 2, tr: R, by: H.natt, hatt: 5 },
  kock:      { ...bas, hy: 3, har: HAR[1], tr: V, by: F.skiffer, hatt: 7 },
  badvakt:   { ...bas, hy: 1, har: HAR[3], harl: 0xfff0b0, tr: R, by: F.gul.slice(1).concat(F.jord[3]), hatt: 2, frisyr: 3 },
  musiker:   { ...bas, hy: 4, har: HAR[1], tr: F.lila, by: H.natt, hatt: 5 },
  vardinna:  { ...bas, hy: 0, har: HAR[4], harl: 0xc87048, tr: H.hav, by: H.hav, hatt: 0, klanning: 1, frisyr: 1 },
  maskinist: { ...bas, hy: 2, har: HAR[5], tr: F.bla, by: F.bla, hatt: 3, skagg: HAR[5] },
};
export const npc = (id, ben = 4, dir = 1) => fig(NPC[id], id, ben, dir);
export const gastBild = (n, ben, dir) => { const g = gast(n % GASTER); return fig(g.u, g.id, ben, dir); };
export const hedersgast = (i, ben = 4, dir = 1) => { const g = gast(100 + i * 7); return fig({ ...g.u, hatt: [4, 6, 5, 1, 3, 5, 8][i % 7], vask: 0 }, 'h' + i, ben, dir); };

// Tross: grårandig skeppskatt med rött halsband. lage 0–3 går, 4 sitter, 5 sover, 6 sitter med viftande svans
export const tross = (l, dir = 1) => { const f = [0xb8a898, 0x9c8a7c, 0x7a685e], m = 0x5c4a44;
  const c = bild('tross:' + l, 24, 17, (P) => {
    if(l === 5){ P.ellips(12, 12, 7, 3, f[1]); P.rect(8, 9, 8, 1, f[0]); for(const x of [9, 12, 15]) P.rect(x, 9, 1, 3, m); boll(P, 6, 12, 3, 2, f); P.px(4, 9, f[2]); P.px(8, 9, f[2]); P.rect(5, 12, 2, 1, F.kontur); P.rect(10, 14, 9, 1, f[2]); return; }
    if(l >= 4){ P.rect(9, 7, 7, 8, f[1]); P.rect(9, 7, 1, 7, f[0]); for(const y of [8, 10, 12]) P.rect(9, y, 4, 1, m); P.rect(14, 8, 2, 6, V[1]); const s = l === 6 ? -1 : 0; P.rect(5, 12 + s, 5, 2, f[1]); P.rect(4, 9 + s * 2, 2, 4, f[1]); P.px(4, 9 + s * 2, m); }
    else { const b = l % 2; P.rect(6, 7, 11, 5, f[1]); P.rect(6, 7, 11, 1, f[0]); for(const x of [8, 11, 14]) P.rect(x, 7, 1, 3, m); P.rect(7 + b, 12, 2, 3, f[1]); P.rect(11 - b, 12, 2, 3, f[2]); P.rect(14 + b, 12, 2, 3, f[1]); P.rect(3, 3 + b, 2, 5, f[1]); P.rect(4, 7, 3, 2, f[1]); P.px(3, 3 + b, m); }
    const y = l >= 4 ? 1 : 3; P.rect(14, y + 1, 8, 6, f[1]); P.rect(14, y + 1, 5, 1, f[0]); P.rect(14, y - 1, 2, 2, f[1]); P.rect(20, y - 1, 2, 2, f[2]); P.rect(17, y + 1, 1, 2, m); P.rect(19, y + 1, 1, 2, m); P.px(17, y + 3, F.kontur); P.px(20, y + 3, F.kontur); P.px(17, y + 4, G[1]); P.rect(18, y + 5, 3, 2, V[0]); P.px(19, y + 5, R[0]); P.rect(14, y + 7, 6, 1, R[1]); P.px(18, y + 8, G[1]);
  });
  if(dir > 0) return c; const k = 'tross-:' + l; return spegel(k, c); };
const SP = new Map();
export function spegel(k, c){ let s = SP.get(k); if(s) return s; s = document.createElement('canvas'); s.width = c.width; s.height = c.height; const g = s.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); SP.set(k, s); return s; }
