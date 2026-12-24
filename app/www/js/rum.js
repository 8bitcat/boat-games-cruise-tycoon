// Rummen i genomskärning: 56×34 bildpunkter. Varje rum byter utseende vid nivå 5, 10, 15 och 20 (u = 0–4).
import { F, H, bild, nyPix, pa, boll, lada, skiva, blad, mix, mul, hash } from './pix.js';
export const RB = 56, RH = 34, GOLV = 29;
const V = F.vitt, T = F.tra, G = H.massing, R = F.rod, B = F.bla, S = F.sten, HV = H.hav, GR = F.gras;
export const utseende = (n) => n >= 20 ? 4 : n >= 15 ? 3 : n >= 10 ? 2 : n >= 5 ? 1 : 0;

// ---- möbler (fot = raden de står på) ----
const bord = (P, x, y, w, duk) => { P.rect(x, y, w, 2, duk ? duk[1] : T[1]); P.rect(x, y, w, 1, duk ? duk[0] : T[0]); if(duk) P.rect(x + 1, y + 2, w - 2, 2, duk[2]); P.rect(x + (w >> 1) - 1, y + 2 + (duk ? 2 : 0), 2, GOLV - y - 1 - (duk ? 2 : 0) + 1, T[2]); P.rect(x + (w >> 1) - 2, 30, 4, 1, T[3]); };
const stol = (P, x, vand, r = T) => { P.rect(x, 25, 4, 1, r[0]); P.rect(x, 26, 4, 1, r[2]); P.rect(vand ? x + 3 : x, 20, 1, 6, r[1]); P.rect(x, 27, 1, 4, T[3]); P.rect(x + 3, 27, 1, 4, T[3]); };
const ventil = (P, x, y, r = 4, himmel = F.vatten[0]) => { P.ellips(x, y, r, r, G[2]); P.ellips(x, y, r - 1, r - 1, himmel); P.rect(x - r + 1, y + 1, r * 2 - 1, r - 2, HV[1]); P.px(x - 1, y - 2, V[0]); P.px(x - 2, y - 1, V[0]); P.px(x, y - r, G[0]); };
const taklampa = (P, x, y, r = F.gul) => { P.rect(x, 1, 1, y - 1, T[3]); P.rect(x - 2, y, 5, 2, G[2]); P.rect(x - 1, y + 2, 3, 1, r[0]); };
const krona = (P, x) => { P.rect(x, 1, 1, 3, G[2]); P.rect(x - 6, 4, 13, 1, G[1]); for(const d of [-6, -3, 0, 3, 6]){ P.rect(x + d, 2 + (d ? 0 : 1), 1, 2, F.gul[0]); P.px(x + d, 5, V[0]); } P.rect(x - 3, 5, 7, 1, G[2]); P.px(x, 6, V[0]); };
const kruka = (P, x, h = 7) => { lada(P, x, 27, 5, 4, F.tak); blad(P, x + 2, 26, -3, -h + 3); blad(P, x + 2, 26, 3, -h + 2); blad(P, x + 2, 26, 0, -h); };
const flaskor = (P, x, y, n) => { const c = [GR[1], R[1], G[1], F.lila[1], HV[1]]; for(let i = 0; i < n; i++){ P.rect(x + i * 3, y, 2, 4, c[i % 5]); P.px(x + i * 3, y - 1, V[1]); P.px(x + i * 3, y, V[0]); } };
const disk = (P, x, w, r, topp = T) => { lada(P, x, 22, w, 9, r); P.rect(x - 1, 20, w + 2, 2, topp[1]); P.rect(x - 1, 20, w + 2, 1, topp[0]); for(let i = x + 4; i < x + w - 1; i += 5) P.rect(i, 23, 1, 7, r[2]); };
const bocker = (P, x, y, w, s) => { const c = [R[1], B[1], GR[2], G[1], F.lila[1], V[1], HV[2]]; for(let i = 0; i < w; i++){ const k = Math.floor(hash(i, y, s) * 7), h = 4 + Math.floor(hash(i, y, s + 9) * 2); P.rect(x + i, y + 6 - h, 1, h, i % 2 ? mul(c[k], .85) : c[k]); } };
const palm = (P, x, y) => { for(let i = 0; i < 31 - y; i++) P.rect(x + (i > 8 ? -1 : 0), y + i, 2, 1, i % 3 ? T[1] : T[2]); for(const [dx, dy] of [[-7, 2], [-6, -2], [7, 2], [6, -2], [0, -4]]) blad(P, x + 1, y, dx, dy); P.px(x, y + 1, T[4]); P.px(x + 2, y + 1, T[4]); };

// golvfärg, väggfärg (ljus, bas, skugga) och möbleringen för varje rum
const RUM = {
  hytt: { v: [0xf8e4b8, 0xf0d29c, 0xd8b478], g: T, r(P, u){
    ventil(P, 14, 11, 5); const tk = [R, B, HV, F.lila, G][u];
    P.rect(4, 18, 2, 13, T[2]); P.rect(4, 17, 2, 1, T[0]); P.rect(27, 21, 2, 10, T[2]); P.rect(5, 24, 23, 3, V[1]); P.rect(6, 22, 6, 3, V[0]); P.rect(13, 22, 15, 5, tk[1]); P.rect(13, 22, 15, 1, tk[0]); P.rect(13, 26, 15, 1, tk[2]); P.rect(13, 23, 2, 3, V[0]); P.rect(5, 27, 23, 1, T[3]);
    lada(P, 32, 24, 6, 7, T); P.px(35, 27, G[1]); P.rect(34, 20, 2, 4, G[2]); P.rect(33, 17, 4, 3, F.gul[0]); P.rect(32, 19, 6, 1, F.gul[1]);
    if(u > 0){ lada(P, 26, 6, 10, 8, T); P.rect(27, 7, 8, 6, HV[0]); P.rect(27, 10, 8, 3, HV[2]); P.rect(30, 8, 2, 3, V[0]); }
    if(u > 1){ lada(P, 42, 11, 10, 20, T); P.rect(47, 12, 1, 18, T[3]); P.px(45, 21, G[1]); P.px(49, 21, G[1]); }
    if(u > 3) for(let i = 0; i < 25; i++) P.rect(4 + i, 1 + Math.round(3 * Math.abs(Math.sin(i / 25 * Math.PI * 2))), 1, 2, tk[i % 4 ? 1 : 0]); } },
  kaffe: { v: [0xf0dcc0, 0xe0c094, 0xc49c6c], g: T, r(P, u){
    skiva(P, 5, 12, 20, T); flaskor(P, 6, 8, 3); P.rect(17, 9, 3, 3, V[0]); P.rect(21, 9, 3, 3, R[1]);
    disk(P, 5, 27, F.tak); lada(P, 7, 13, 8, 7, S); P.rect(9, 17, 4, 2, F.kontur); P.rect(8, 14, 2, 1, R[1]); P.rect(17, 17, 3, 3, V[0]); P.px(20, 18, V[2]); boll(P, 26, 17, 3, 2, F.jord); P.rect(23, 19, 7, 1, V[0]);
    P.rect(35, 5, 12, 9, T[2]); P.rect(36, 6, 10, 7, H.natt[2]); P.rect(37, 7, 5, 1, V[1]); P.rect(37, 9, 7, 1, V[1]); P.rect(37, 11, 4, 1, V[1]);
    stol(P, 37, 0); if(u > 0) taklampa(P, 27, 5); if(u > 1){ taklampa(P, 12, 5); P.rect(31, 16, 1, 4, G[1]); P.rect(30, 15, 3, 1, G[0]); } if(u > 2) lada(P, 6, 24, 24, 3, G); if(u > 3) stol(P, 45, 1, R); } },
  pool: { ute: 1, v: [0xc8ecec, 0xa4dcdc, 0x84c8cc], g: V, r(P, u){
    P.rect(3, 22, 38, 9, HV[1]); P.rect(3, 22, 38, 1, V[0]); P.rect(3, 23, 38, 1, HV[0]); P.rect(3, 30, 38, 1, HV[2]); for(let i = 0; i < 6; i++) P.rect(6 + i * 6, 25 + (i % 2) * 2, 3, 1, HV[0]); for(let i = 3; i < 41; i += 4) P.px(i, 29, HV[2]);
    P.rect(37, 17, 1, 9, S[0]); P.rect(40, 17, 1, 9, S[1]); P.rect(37, 17, 4, 1, S[0]); P.rect(37, 20, 4, 1, S[1]); P.rect(37, 23, 4, 1, S[1]);
    P.ellips(14, 23, 4, 2, R[1]); P.ellips(14, 23, 2, 1, HV[1]); P.rect(11, 22, 2, 1, V[0]); P.rect(16, 22, 2, 1, V[0]);
    if(u > 0){ P.rect(47, 9, 1, 21, T[1]); for(let i = 0; i < 5; i++) P.rect(47 - i * 1.6, 5 + i, 1 + i * 3, 1, i % 2 ? V[0] : R[1]); } if(u > 1){ boll(P, 27, 21, 2, 2, G); } if(u > 2) for(let i = 0; i < 9; i++) P.px(5 + i * 4, 21, i % 2 ? G[0] : R[1]); if(u > 3){ P.rect(20, 12, 8, 2, S[1]); for(let i = 0; i < 9; i++) P.rect(21 + (i % 3) * 2, 14 + i, 1, 1, V[0]); P.rect(21, 14, 6, 8, HV[0]); } } },
  matsal: { v: [0xf6d8c0, 0xe8b89c, 0xc89078], g: F.tak, r(P, u){
    P.rect(17, 5, 22, 10, T[2]); P.rect(18, 6, 20, 8, F.vatten[0]); P.rect(18, 10, 20, 4, HV[1]); P.rect(27, 6, 1, 8, T[1]); P.rect(18, 6, 4, 1, V[0]); P.rect(15, 4, 3, 12, R[1]); P.rect(38, 4, 3, 12, R[2]);
    stol(P, 4, 0); bord(P, 9, 21, 12, V); stol(P, 22, 1); stol(P, 30, 0); bord(P, 35, 21, 10, V); stol(P, 46, 1);
    P.rect(11, 20, 3, 1, V[0]); P.px(12, 19, R[1]); P.rect(17, 18, 1, 3, G[1]); P.px(17, 17, F.gul[0]); P.rect(38, 20, 3, 1, V[0]); P.px(39, 19, GR[1]);
    if(u > 0) taklampa(P, 9, 4); if(u > 1) taklampa(P, 46, 4); if(u > 2) krona(P, 28); if(u > 3){ P.rect(9, 23, 12, 1, G[1]); P.rect(35, 23, 10, 1, G[1]); } } },
  solstolar: { ute: 1, v: [0xffe8c0, 0xffd8a0, 0xf4c088], g: T, r(P, u){
    boll(P, 44, 9, 4, 4, F.gul); const ss = (x, r) => { P.linje(x, 20, x + 5, 27, r[1]); P.linje(x, 21, x + 5, 28, r[2]); P.linje(x + 1, 20, x + 6, 27, r[0]); P.rect(x + 5, 27, 10, 1, r[0]); P.rect(x + 5, 28, 10, 1, r[2]); P.rect(x + 3, 29, 1, 2, T[3]); P.rect(x + 13, 29, 1, 2, T[3]); };
    P.rect(19, 9, 1, 21, T[1]); for(let i = 0; i < 6; i++) P.rect(19 - i * 2, 4 + i, 1 + i * 4, 1, i % 2 ? V[0] : R[1]); P.rect(8, 10, 23, 1, R[2]);
    ss(3, B); ss(22, R); if(u > 0){ P.rect(40, 25, 5, 1, T[0]); P.rect(42, 26, 1, 5, T[2]); P.rect(41, 21, 3, 4, G[1]); P.px(43, 20, R[1]); } if(u > 1) lada(P, 47, 25, 7, 6, HV); if(u > 2){ P.rect(3, 13, 50, 1, V[1]); for(let i = 0; i < 9; i++) P.px(5 + i * 5, 14, G[0]); } if(u > 3) palm(P, 50, 12); } },
  lekrum: { v: [0xd8f0dc, 0xb8e0c4, 0x90c4a4], g: G, r(P, u){
    lada(P, 4, 23, 24, 8, B); const c = [R[1], G[1], GR[0], V[0], F.lila[1]]; for(let i = 0; i < 22; i++) P.rect(5 + (i * 2) % 22, 21 + (i % 3), 2, 2, c[i % 5]);
    P.linje(30, 14, 41, 29, R[1]); P.linje(31, 14, 42, 29, R[0]); P.linje(30, 15, 41, 30, R[2]); P.rect(28, 13, 3, 2, R[1]); P.rect(28, 15, 1, 16, T[1]); P.rect(26, 15, 1, 16, T[2]); for(let y = 18; y < 30; y += 4) P.rect(26, y, 3, 1, T[0]);
    lada(P, 45, 26, 5, 5, R); lada(P, 50, 26, 5, 5, G); lada(P, 47, 21, 5, 5, B);
    if(u > 0) for(let i = 0; i < 7; i++) P.rect(5 + i * 3, 5 + (i % 2), 2, 3, c[i % 5]); if(u > 1){ boll(P, 11, 16, 3, 3, F.jord); boll(P, 9, 13, 1, 1, F.jord); boll(P, 13, 13, 1, 1, F.jord); P.px(10, 16, F.kontur); P.px(12, 16, F.kontur); } if(u > 2){ boll(P, 40, 7, 2, 3, R); P.rect(40, 11, 1, 5, V[1]); boll(P, 46, 6, 2, 3, B); P.rect(46, 10, 1, 5, V[1]); } if(u > 3) for(let i = 0; i < 9; i++) P.rect(3 + i * 6, 2, 3, 1, c[i % 5]); } },
  butik: { v: [0xf0dcf0, 0xe0c0e0, 0xc098c4], g: T, r(P, u){
    for(const y of [9, 17]){ P.rect(4, y, 24, 2, T[1]); P.rect(4, y, 24, 1, T[0]); } const c = [R, HV, G, F.lila, GR]; for(let i = 0; i < 6; i++){ boll(P, 6 + i * 4, 7, 1, 1, c[i % 5]); lada(P, 5 + i * 4, 13, 3, 4, c[(i + 2) % 5]); }
    disk(P, 30, 15, F.lila); lada(P, 33, 15, 7, 5, S); P.rect(34, 16, 5, 1, GR[0]); lada(P, 6, 24, 6, 7, R); P.rect(8, 24, 2, 7, G[1]); lada(P, 14, 26, 6, 5, HV); P.rect(16, 26, 2, 5, V[0]); P.rect(22, 21, 1, 10, T[2]); P.rect(20, 20, 6, 3, T[0]);
    if(u > 0){ P.rect(33, 5, 14, 5, R[1]); P.rect(33, 5, 14, 1, R[0]); for(let i = 0; i < 4; i++) P.rect(35 + i * 3, 7, 2, 1, V[0]); } if(u > 1) taklampa(P, 30, 3); if(u > 2) lada(P, 31, 24, 13, 2, G); if(u > 3){ P.ellips(50, 12, 3, 3, G[1]); P.ellips(50, 12, 2, 2, V[0]); } } },
  fruktbar: { v: [0xffe8b0, 0xfcd488, 0xe4b060], g: T, r(P, u, tiki){
    if(tiki){ for(let i = 0; i < 6; i++) P.rect(5 - 0 + (5 - i), 3 + i, 34 + i * 2 - 5, 1, i % 2 ? F.sand[1] : F.sand[2]); for(let x = 2; x < 43; x += 3) P.rect(x, 9, 2, 2 + (x % 2), F.sand[1]); P.rect(5, 9, 2, 22, T[2]); P.rect(38, 9, 2, 22, T[2]); }
    else for(let i = 0; i < 9; i++){ P.rect(4 + i * 4, 4, 4, 5, i % 2 ? V[0] : GR[1]); P.rect(5 + i * 4, 9, 2, 1, i % 2 ? V[1] : GR[2]); }
    disk(P, 6, 32, tiki ? F.jord : GR); boll(P, 11, 17, 2, 2, [0xffd090, 0xf0a040, 0xc87820]); boll(P, 15, 17, 2, 2, R); boll(P, 13, 14, 2, 2, GR); P.rect(20, 14, 4, 6, HV[0]); P.rect(20, 16, 4, 4, R[0]); P.rect(20, 13, 4, 1, S[2]); P.rect(28, 15, 3, 5, G[0]); P.px(30, 14, R[1]); P.rect(33, 15, 3, 5, HV[0]); P.px(33, 14, G[1]); if(tiki){ P.ellips(50, 14, 4, 6, T[1]); P.rect(47, 11, 2, 2, V[0]); P.rect(51, 11, 2, 2, V[0]); P.rect(47, 16, 6, 2, R[1]); }
    stol(P, 42, 0, G); if(u > 0) taklampa(P, 22, 10 - 5 * !tiki); if(u > 1) boll(P, 35, 13, 1, 1, G); if(u > 2) lada(P, 7, 24, 29, 2, G); if(u > 3) kruka(P, 49, 9); } },
  bibliotek: { v: [0xc8a884, 0xb08c64, 0x8c6844], g: T, r(P, u){
    lada(P, 3, 3, 25, 28, T); for(let y = 5; y < 28; y += 8){ P.rect(5, y, 21, 7, T[4]); bocker(P, 5, y + 1, 21, 3 + u); P.rect(4, y + 7, 23, 1, T[0]); }
    lada(P, 36, 16, 10, 10, GR.slice(1)); lada(P, 34, 22, 4, 7, GR.slice(1)); lada(P, 45, 22, 4, 7, GR.slice(1)); P.rect(37, 24, 9, 4, GR[1]); P.rect(35, 29, 2, 2, T[3]); P.rect(46, 29, 2, 2, T[3]);
    P.rect(31, 12, 1, 19, G[2]); P.rect(29, 8, 5, 4, F.gul[0]); P.rect(28, 11, 7, 1, F.gul[1]); if(u > 0) ventil(P, 44, 8, 4); if(u > 1){ P.rect(20, 4, 1, 26, T[0]); P.rect(24, 4, 1, 26, T[0]); for(let y = 7; y < 30; y += 4) P.rect(20, y, 5, 1, T[1]); } if(u > 2){ P.rect(50, 24, 5, 1, T[0]); P.rect(52, 25, 1, 6, T[2]); boll(P, 52, 21, 2, 2, HV); } if(u > 3) lada(P, 3, 2, 25, 2, G); } },
  bio: { v: [0x5a4878, 0x483a64, 0x36294c], g: R, m: 1, r(P, u){
    P.rect(5, 4, 26, 15, F.kontur); P.rect(6, 5, 24, 13, F.vatten[0]); P.rect(6, 13, 24, 5, HV[2]); P.rect(14, 10, 9, 3, V[0]); P.rect(17, 7, 2, 3, R[1]); P.px(9, 7, V[0]); P.px(25, 8, V[0]); if(u > 0){ P.rect(2, 3, 3, 17, R[1]); P.rect(31, 3, 3, 17, R[2]); }
    const sat = (x, y) => { lada(P, x, y, 6, 7, R); P.rect(x, y + 6, 6, 3, R[2]); }; for(let i = 0; i < 4; i++) sat(5 + i * 8, 22); lada(P, 43, 16, 8, 5, S); P.rect(41, 17, 2, 3, F.gul[0]); P.rect(46, 21, 1, 10, S[2]); boll(P, 45, 13, 2, 2, S); boll(P, 49, 13, 2, 2, S);
    if(u > 1){ lada(P, 38, 24, 4, 7, V); P.rect(38, 22, 4, 2, F.gul[0]); P.rect(39, 24, 1, 7, R[1]); P.rect(41, 24, 1, 7, R[1]); } if(u > 2) for(let i = 0; i < 7; i++) P.px(5 + i * 4, 2, F.gul[0]); if(u > 3) P.rect(4, 20, 28, 1, G[1]); } },
  gym: { v: [0xd0e0f0, 0xb0c8e0, 0x8ca8c8], g: H.natt, r(P, u){
    lada(P, 4, 28, 16, 3, S); P.rect(5, 28, 14, 1, H.natt[2]); P.linje(18, 27, 20, 17, S[1]); P.rect(17, 16, 5, 2, S[2]); P.px(19, 16, GR[0]);
    P.rect(27, 24, 16, 1, S[1]); P.rect(28, 21, 2, 7, H.natt[1]); P.rect(25, 22, 3, 5, H.natt[1]); P.rect(40, 21, 2, 7, H.natt[1]); P.rect(42, 22, 3, 5, H.natt[1]); P.rect(27, 28, 2, 3, S[2]); P.rect(41, 28, 2, 3, S[2]);
    P.rect(26, 5, 18, 10, S[1]); P.rect(27, 6, 16, 8, 0xd8f0f4); P.linje(29, 12, 34, 7, V[0]); P.linje(31, 12, 36, 7, V[0]); if(u > 0){ boll(P, 50, 27, 3, 3, R); } if(u > 1){ P.rect(8, 6, 8, 1, S[1]); P.rect(6, 5, 2, 3, R[1]); P.rect(16, 5, 2, 3, R[1]); P.rect(8, 10, 8, 1, S[1]); P.rect(6, 9, 2, 3, B[1]); P.rect(16, 9, 2, 3, B[1]); } if(u > 2){ P.rect(49, 4, 1, 5, T[3]); lada(P, 47, 9, 5, 12, R); } if(u > 3) P.rect(25, 4, 20, 1, G[1]); } },
  spa: { v: [0xe8f0d8, 0xd0e0b8, 0xaac490], g: T, r(P, u){
    for(const x of [47, 50, 53]){ P.rect(x, 3, 2, 26, GR[1]); P.rect(x, 3, 1, 26, GR[0]); for(let y = 7 + x % 3; y < 28; y += 7) P.rect(x, y, 2, 1, GR[3]); }
    lada(P, 6, 20, 26, 11, T); for(let x = 10; x < 31; x += 4) P.rect(x, 21, 1, 9, T[2]); P.rect(6, 23, 26, 1, G[2]); P.rect(6, 28, 26, 1, G[2]); P.rect(7, 18, 24, 2, HV[0]); for(let i = 0; i < 6; i++) P.rect(9 + i * 4, 17, 2, 1, V[0]);
    P.rect(36, 25, 8, 1, T[0]); P.rect(37, 26, 1, 5, T[2]); P.rect(42, 26, 1, 5, T[2]); P.rect(37, 21, 6, 2, V[0]); P.rect(37, 23, 6, 2, H.rosa[1]); if(u > 0){ P.rect(10, 9, 14, 1, T[1]); for(const x of [11, 16, 21]){ P.rect(x, 5, 2, 4, V[0]); P.px(x, 4, F.gul[1]); } } if(u > 1) boll(P, 40, 19, 1, 1, S); if(u > 2){ P.rect(33, 6, 9, 8, G[1]); P.rect(34, 7, 7, 6, H.rosa[0]); P.ellips(37, 10, 2, 1, H.rosa[2]); } if(u > 3) for(let i = 0; i < 6; i++) boll(P, 9 + i * 4, 18, 1, 0, R); } },
  minigolf: { ute: 1, v: [0xc8ecf0, 0xa8dce8, 0x88c4d8], g: GR, r(P, u){
    P.rect(2, 28, 42, 3, GR[1]); P.rect(2, 28, 42, 1, GR[0]); P.ellips(37, 29, 3, 1, GR[4]); P.rect(37, 14, 1, 15, V[0]); P.rect(38, 14, 6, 4, R[1]); P.rect(38, 14, 6, 1, R[0]); P.rect(11, 27, 2, 1, V[0]);
    P.rect(18, 16, 10, 13, V[1]); P.rect(18, 16, 2, 13, V[0]); P.rect(26, 16, 2, 13, V[2]); for(let i = 0; i < 5; i++) P.rect(22 - i, 11 + i, 2 + i * 2, 1, R[1]); P.rect(21, 24, 4, 5, F.kontur); P.linje(15, 8, 30, 20, T[1]); P.linje(30, 8, 15, 20, T[1]); P.rect(22, 13, 2, 2, G[1]);
    if(u > 0){ P.linje(6, 17, 8, 27, S[1]); P.rect(7, 27, 3, 1, S[2]); } if(u > 1){ P.ellips(47, 28, 5, 2, HV[1]); P.rect(45, 27, 3, 1, HV[0]); } if(u > 2) for(const x of [4, 31, 33]) { P.px(x, 27, R[1]); P.px(x + 1, 27, G[1]); } if(u > 3){ P.rect(38, 18, 6, 1, G[1]); boll(P, 37, 13, 1, 1, G); } } },
  teater: { v: [0x8c3c4c, 0x742e40, 0x582232], g: T, m: 1, r(P, u){
    P.rect(4, 25, 40, 6, T[1]); P.rect(4, 25, 40, 1, T[0]); for(let x = 8; x < 44; x += 6) P.rect(x, 26, 1, 5, T[3]); P.rect(9, 6, 30, 19, H.natt[1]); P.ellips(24, 13, 5, 5, F.gul[0]); P.rect(14, 19, 20, 6, HV[2]); for(let i = 0; i < 5; i++) P.rect(14 + i * 4, 18, 2, 1, HV[1]);
    for(let i = 0; i < 6; i++){ const c = i % 2 ? R[1] : R[2]; P.rect(4 + i, 3, 1, 22 - i, c); P.rect(43 - i, 3, 1, 22 - i, c); } for(let x = 4; x < 44; x++) P.rect(x, 2, 1, 4 + Math.round(2 * Math.abs(Math.sin(x / 40 * Math.PI * 4))), x % 3 ? R[1] : R[0]); P.rect(4, 2, 40, 1, G[1]);
    if(u > 0) for(let i = 0; i < 6; i++) P.rect(9 + i * 6, 24, 2, 1, F.gul[0]); if(u > 1){ lada(P, 47, 18, 7, 13, T); P.rect(48, 20, 5, 1, V[0]); P.rect(48, 23, 5, 4, V[1]); } if(u > 2){ P.ellips(24, 3, 3, 2, G[1]); P.px(23, 3, F.kontur); P.px(25, 3, F.kontur); } if(u > 3) P.rect(4, 30, 40, 1, G[1]); } },
  glassbar: { v: [0xffdce0, 0xf8c0cc, 0xdc98a8], g: V, r(P, u){
    for(let i = 0; i < 9; i++){ P.rect(4 + i * 4, 3, 4, 5, i % 2 ? V[0] : H.rosa[2]); P.rect(5 + i * 4, 8, 2, 1, i % 2 ? V[1] : R[1]); }
    disk(P, 6, 32, H.rosa, S); P.rect(8, 15, 16, 5, 0xd8f0f4); P.rect(8, 15, 16, 1, V[0]); [[R[0]], [F.gul[0]], [GR[0]], [F.jord[1]]].forEach((c, i) => P.ellips(10 + i * 4, 18, 1, 1, c[0]));
    for(let i = 0; i < 6; i++) P.rect(30 + i * .5, 14 + i, 6 - i, 1, i % 2 ? T[0] : T[1]); boll(P, 33, 12, 3, 2, V); boll(P, 33, 9, 2, 2, H.rosa); P.px(33, 6, R[1]); if(u > 0) stol(P, 42, 0, H.rosa); if(u > 1) taklampa(P, 45, 5, V); if(u > 2) lada(P, 7, 24, 30, 2, G); if(u > 3){ stol(P, 49, 1, HV); } } },
  akvarium: { v: [0x5a8ca0, 0x44748c, 0x305870], g: H.natt, m: 1, r(P, u){
    lada(P, 4, 4, 38, 26, H.natt); P.rect(6, 6, 34, 21, HV[2]); P.rect(6, 6, 34, 5, HV[1]); P.rect(6, 6, 34, 1, HV[0]); P.rect(6, 25, 34, 2, F.sand[1]); P.rect(10, 18, 1, 7, GR[1]); P.rect(12, 15, 1, 10, GR[2]); P.rect(11, 20, 1, 5, GR[0]); P.rect(33, 20, 2, 5, R[1]); P.rect(31, 18, 1, 4, R[1]); P.rect(36, 17, 1, 5, R[0]); P.rect(31, 21, 6, 1, R[1]);
    if(u > 0){ lada(P, 20, 21, 8, 4, T); P.rect(21, 20, 6, 1, G[1]); } if(u > 1) boll(P, 26, 11, 0, 0, V); if(u > 2) P.rect(4, 3, 38, 1, G[1]); if(u > 3) P.rect(4, 29, 38, 1, G[1]); P.rect(46, 25, 9, 2, T[1]); P.rect(47, 27, 1, 4, T[2]); P.rect(53, 27, 1, 4, T[2]); } },
  rutschkana: { ute: 1, v: [0xd0f0f4, 0xb0e0ec, 0x90ccdc], g: V, r(P, u){
    P.rect(26, 24, 26, 7, HV[1]); P.rect(26, 24, 26, 1, V[0]); P.rect(28, 26, 4, 1, HV[0]); P.rect(38, 27, 4, 1, HV[0]); P.rect(5, 8, 2, 23, S[1]); P.rect(11, 8, 2, 23, S[2]); for(let y = 11; y < 30; y += 3) P.rect(5, y, 8, 1, S[0]); P.rect(3, 7, 12, 2, T[1]);
    const c = [G, R, F.lila, H.rosa, G][u]; for(let i = 0; i < 28; i++){ const x = 14 + i, y = 7 + Math.round(i * .55 + 2 * Math.sin(i / 4)); P.rect(x, y, 1, 4, c[1]); P.px(x, y, c[0]); P.rect(x, y + 1, 1, 1, HV[0]); P.px(x, y + 3, c[2]); } if(u > 0){ P.linje(9, 2, 9, 7, T[2]); P.rect(10, 1, 5, 3, R[1]); } if(u > 1) P.ellips(46, 25, 3, 1, R[1]); if(u > 2) palm(P, 51, 9); if(u > 3) P.rect(3, 6, 12, 1, G[0]); } },
  galleri: { v: [0xf4f0e4, 0xe8e0d0, 0xccc0ac], g: T, r(P, u){
    lada(P, 5, 5, 13, 11, G); P.rect(7, 7, 9, 7, HV[0]); P.rect(7, 11, 9, 3, HV[2]); P.rect(10, 9, 4, 2, V[0]); lada(P, 22, 6, 9, 9, T); P.rect(23, 7, 7, 7, F.lila[0]); boll(P, 26, 10, 2, 2, R); lada(P, 35, 5, 8, 12, G); P.rect(36, 6, 6, 10, F.sand[1]); boll(P, 39, 9, 1, 2, F.hud[0]); P.rect(37, 12, 5, 4, GR[2]);
    lada(P, 23, 24, 8, 7, S); P.rect(25, 18, 4, 6, S[0]); boll(P, 27, 16, 2, 2, S); P.rect(24, 19, 1, 3, S[1]); P.rect(6, 26, 11, 2, R[1]); P.rect(7, 28, 1, 3, T[2]); P.rect(15, 28, 1, 3, T[2]);
    if(u > 0) for(const x of [11, 26, 39]) P.rect(x - 1, 3, 3, 1, F.gul[0]); if(u > 1){ P.rect(34, 23, 1, 8, G[1]); P.rect(43, 23, 1, 8, G[1]); P.linje(35, 24, 39, 26, R[1]); P.linje(39, 26, 43, 24, R[1]); } if(u > 2) lada(P, 47, 6, 7, 8, G); if(u > 3) P.rect(24, 17, 1, 1, G[0]); } },
  observatorium: { v: [0x4a5a90, 0x36447a, 0x28325c], g: H.natt, m: 1, r(P, u){
    for(let i = 0; i < 26 + u * 6; i++){ const x = 3 + Math.floor(hash(i, 3) * 50), y = 2 + Math.floor(hash(i, 7) * 17); P.px(x, y, i % 4 ? V[1] : F.gul[0]); } boll(P, 45, 8, 4, 4, F.gul); P.ellips(43, 7, 3, 3, 0x36447a);
    P.linje(12, 22, 28, 10, G[1]); P.linje(12, 23, 28, 11, G[1]); P.linje(12, 24, 28, 12, G[2]); P.linje(12, 21, 28, 9, G[0]); P.rect(27, 8, 3, 6, G[2]); P.rect(10, 21, 3, 4, H.natt[0]); P.linje(19, 19, 14, 30, T[1]); P.linje(19, 19, 24, 30, T[1]); P.rect(19, 19, 1, 12, T[2]);
    if(u > 0){ lada(P, 33, 23, 10, 2, T); P.rect(34, 25, 1, 6, T[2]); P.rect(41, 25, 1, 6, T[2]); P.rect(35, 21, 5, 2, V[0]); } if(u > 1){ P.ellips(9, 8, 3, 1, G[1]); boll(P, 9, 8, 2, 2, R); } if(u > 2) P.rect(2, 1, 52, 1, G[1]); if(u > 3){ P.linje(33, 3, 28, 7, V[0]); } } },
  balsal: { v: [0xffe8c8, 0xf8d0a4, 0xe0ac7c], g: V, r(P, u){
    for(const x of [3, 47]){ P.rect(x, 4, 5, 25, V[1]); P.rect(x, 4, 1, 25, V[0]); P.rect(x + 4, 4, 1, 25, V[2]); P.rect(x - 1, 2, 7, 2, G[1]); P.rect(x - 1, 28, 7, 3, G[1]); } P.rect(12, 6, 11, 17, F.vatten[1]); P.ellips(17, 6, 5, 3, F.vatten[1]); P.rect(17, 3, 1, 20, T[1]); P.rect(33, 6, 11, 17, F.vatten[1]); P.ellips(38, 6, 5, 3, F.vatten[1]); P.rect(38, 3, 1, 20, T[1]);
    P.rect(10, 4, 3, 20, R[1]); P.rect(23, 4, 2, 20, R[2]); P.rect(31, 4, 3, 20, R[1]); P.rect(44, 4, 2, 20, R[2]); krona(P, 28); lada(P, 25, 24, 7, 7, T); for(let i = 0; i < 5; i++) P.rect(28 + i, 21 - i, 2, 2 + i, G[1]); if(u > 0) for(const x of [12, 40]) kruka(P, x, 6); if(u > 1) P.rect(8, 1, 38, 1, G[1]); if(u > 2) krona(P, 14); if(u > 3) krona(P, 42); } },
};
export const rumBild = (t, n, tropisk) => { const u = utseende(n), q = RUM[t], k = `r:${t}:${u}:${tropisk ? 1 : 0}`;
  return bild(k, RB, RH, (P) => {
    const v = q.v, g = q.g; P.rect(0, 0, RB, GOLV, v[1]); P.rect(0, 0, RB, 1, v[2]);
    if(q.ute){ P.rect(0, 14, RB, 10, HVT(v)); P.rect(0, 14, RB, 1, V[0]); for(let x = 2; x < RB; x += 9) P.rect(x + (x % 2), 17 + (x % 3), 4, 1, HV[0]); }   // havet syns bakom räcket
    else { for(let x = 3; x < RB; x += 6) P.rect(x, 1, u > 0 ? 2 : 1, GOLV - 9, u > 0 ? v[0] : mix(v[1], v[0], .6)); P.rect(0, 20, RB, 1, v[2]); P.rect(0, 21, RB, 8, mix(v[1], v[2], .45)); }
    if(q.ute){ P.rect(0, 23, RB, 1, V[1]); for(let x = 3; x < RB; x += 7) P.rect(x, 24, 1, 5, V[1]); }
    P.rect(0, GOLV, RB, 5, g[1]); P.rect(0, GOLV, RB, 1, g[0]); P.rect(0, 33, RB, 1, g[2]); for(let x = 5; x < RB; x += 9) P.rect(x, 30, 1, 3, g[2]);
    if(t === 'balsal') for(let x = 0; x < RB; x += 4) P.rect(x, 30 + (x / 4 % 2) * 2, 4, 2, mix(G[1], V[1], .4));
    if(u >= 2){ P.rect(0, 0, RB, 1, G[2]); P.rect(0, 1, RB, 1, u >= 3 ? G[1] : v[0]); }
    if(u >= 4) for(let x = 2; x < RB; x += 6) P.px(x, 2, G[0]);
    const Q = nyPix(RB, RH); q.r(Q, u, tropisk); if(tropisk && t === 'pool'){ palm(Q, 5, 12); palm(Q, 50, 9); } Q.kontur(); pa(P, Q);
  }, false); };
const HVT = () => HV[1];
export const morkt = (t) => !!RUM[t].m;
// tom plats: en brädvägg med streckad ram
export const tomPlats = () => bild('tom', RB, RH, (P) => { P.rect(0, 0, RB, RH, T[2]); for(let y = 0; y < RH; y += 6){ P.rect(0, y, RB, 5, mix(T[1], T[2], .5)); P.rect(0, y, RB, 1, T[1]); P.px((y * 7) % 50 + 2, y + 2, T[3]); P.px((y * 7) % 50 + 3, y + 2, T[3]); } for(let x = 4; x < 52; x += 6){ P.rect(x, 3, 3, 1, V[1]); P.rect(x, 30, 3, 1, V[1]); } for(let y = 3; y < 30; y += 6){ P.rect(4, y, 1, 3, V[1]); P.rect(51, y, 1, 3, V[1]); } }, false);
