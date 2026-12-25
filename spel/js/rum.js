// Rummen i genomskärning: 56×34 bildpunkter. Varje rum byter utseende vid nivå 5, 10, 15 och 20 (u = 0–4).
// Övre vänstra hörnet (12×9) täcks av nivåskylten, och till höger om x 37 står personalen och dekorationen.
import { F, H, bild, nyPix, pa, boll, lada, rund, cyl, brada, skiva, blad, mix, mul, hash } from './pix.js';
export const RB = 56, RH = 34, GOLV = 29;
const V = F.vitt, T = F.tra, G = H.massing, R = F.rod, B = F.bla, S = F.sten, HV = H.hav, GR = F.gras, N = H.natt, L = F.lila, K = F.kontur, W = 0xffffff;
export const utseende = (n) => n >= 20 ? 4 : n >= 15 ? 3 : n >= 10 ? 2 : n >= 5 ? 1 : 0;

// ---- möbler (fot = raden de står på) ----
const bord = (P, x, y, w, duk) => { const m = x + (w >> 1); P.rect(m - 1, y + 2, 2, 29 - y - 2, T[2]); P.px(m - 1, y + 3, T[1]); P.rect(m - 3, 30, 6, 1, T[2]); P.rect(m - 2, 29, 4, 1, T[1]); if(duk){ P.rect(x, y, w, 2, duk[1]); P.rect(x, y, w, 1, duk[0]); P.rect(x + 1, y + 2, w - 2, 2, duk[1]); for(let i = x + 1; i < x + w - 1; i += 3){ P.rect(i, y + 2, 1, 2, duk[2]); P.px(i + 1, y + 4, duk[1]); } } else { P.rect(x, y, w, 1, T[0]); P.rect(x, y + 1, w, 1, T[2]); } };
const stol = (P, x, vand, r = T) => { const b = vand ? x + 4 : x; P.rect(b, 18, 1, 13, r[1]); P.rect(b, 18, 1, 5, r[0]); P.px(b, 17, r[0]); P.rect(x, 25, 5, 1, r[0]); P.rect(x, 26, 5, 1, r[2]); P.rect(x + (vand ? 0 : 4), 27, 1, 4, r[2]); P.rect(vand ? x + 3 : x + 1, 19, 1, 4, r[2]); };
const ventil = (P, x, y, r = 4, himmel = F.vatten[0]) => { P.ellips(x, y, r, r, G[2]); P.ellips(x, y, r - 1, r - 1, himmel); for(let j = 1; j < r; j++){ const b = Math.floor(Math.sqrt((r - .65) ** 2 - j * j)); P.rect(x - b, y + j, b * 2 + 1, 1, j === 1 ? HV[0] : HV[1]); } P.rect(x - 2, y - 2, 2, 1, W); P.px(x - 2, y - 1, W); P.rect(x - 1, y - r, 3, 1, G[0]); P.rect(x - r, y - 1, 1, 2, G[0]); for(const [a, b] of [[-r + 1, -r + 1], [r - 1, r - 1]]) P.px(x + a, y + b, G[1]); };
const taklampa = (P, x, y, r = F.gul) => { P.rect(x, 1, 1, y - 1, G[3]); P.rect(x - 1, y - 1, 3, 1, G[1]); P.rect(x - 2, y, 5, 1, G[1]); P.rect(x - 3, y + 1, 7, 1, G[2]); P.px(x - 2, y, G[0]); P.rect(x - 1, y + 2, 3, 1, r[0]); P.px(x, y + 3, W); };
const krona = (P, x) => { P.rect(x, 1, 1, 3, G[2]); P.rect(x - 6, 5, 13, 1, G[1]); P.rect(x - 4, 6, 9, 1, G[2]); P.rect(x - 6, 5, 4, 1, G[0]); for(const d of [-6, -3, 0, 3, 6]){ P.rect(x + d, 3, 1, 2, F.gul[0]); P.px(x + d, 2, W); P.px(x + d, 7 + (d ? 0 : 1), F.vatten[0]); } P.px(x, 7, W); };
const kruka = (P, x, h = 7) => { for(const [dx, dy] of [[-4, 3 - h], [4, 2 - h], [-2, -h], [2, 1 - h]]) blad(P, x + 2, 26, dx, dy); P.rect(x + 2, 26 - h, 1, h, GR[1]); P.px(x + 2, 25 - h, GR[0]); rund(P, x, 27, 6, 4, F.tak); P.rect(x, 26, 6, 1, F.tak[0]); };
const flaskor = (P, x, y, n) => { const c = [GR, R, G, L, HV]; for(let i = 0; i < n; i++){ const q = c[i % 5]; P.rect(x + i * 3, y, 2, 4, q[1]); P.rect(x + i * 3, y, 1, 3, q[0]); P.px(x + i * 3, y - 1, q[2]); } };
// bardisk med paneler och skiva
const disk = (P, x, w, r, topp = T) => { P.rect(x, 22, w, 9, r[1]); P.rect(x, 22, w, 1, r[2]); for(let i = x + 1; i < x + w - 4; i += 6){ const b = Math.min(5, x + w - 1 - i); P.rect(i, 24, b, 5, r[2]); P.rect(i + 1, 25, b - 1, 4, r[0]); P.rect(i + 1, 25, b - 2, 3, mix(r[1], r[0], .4)); } P.rect(x, 30, w, 1, r[2]); P.rect(x + w - 1, 22, 1, 9, r[2]); P.rect(x - 1, 19, w + 2, 1, topp[0]); P.rect(x - 1, 20, w + 2, 1, topp[1]); P.rect(x - 1, 21, w + 2, 1, topp[3] ?? topp[2]); };
const bocker = (P, x, y, w, s) => { const c = [R, B, GR, G, L, V, HV]; for(let i = 0; i < w;){ const k = c[Math.floor(hash(i, y, s) * 7)], h = 4 + Math.floor(hash(i, y, s + 9) * 3), b = hash(i, y, s + 4) > .6 && i < w - 1 ? 2 : 1; P.rect(x + i, y + 6 - h, b, h, k[1]); P.rect(x + i, y + 6 - h, 1, 1, k[0]); if(b > 1) P.rect(x + i + 1, y + 6 - h, 1, h, k[2]); if(h > 4) P.px(x + i, y + 8 - h, k[0]); i += b; } };
const palm = (P, x, y) => { for(let i = 0; i < 31 - y; i++){ const d = i > 9 ? -1 : 0; P.rect(x + d, y + i, 3, 1, i % 3 ? T[1] : T[2]); P.px(x + d, y + i, T[0]); } for(const [dx, dy] of [[-8, 3], [-7, -1], [8, 3], [7, -1], [-3, -4], [4, -4]]){ blad(P, x + 1, y, dx, dy); P.px(x + 1 + dx, y + dy + 1, GR[2]); } boll(P, x, y + 2, 1, 1, F.jord); boll(P, x + 3, y + 2, 1, 1, F.jord); };
const parasoll = (P, x, y, b, r = R) => { P.rect(x, y + 3, 1, 28 - y, V[1]); P.rect(x - 2, 30, 5, 1, S[1]); for(let i = 0; i < 6; i++){ const w = Math.round(b * (i + 1.4) / 6.4); for(let q = -w; q <= w; q++){ const s = Math.abs(Math.floor((q + w) / (w * 2 + 1) * 5)) % 2; P.px(x + q, y + i, s ? V[q > w / 2 ? 2 : 0] : r[q > w / 2 ? 2 : i < 1 ? 0 : 1]); } } for(let q = -b; q <= b; q += 3) P.px(x + q, y + 6, r[2]); P.rect(x, y - 2, 1, 2, G[1]); };
const markis = (P, x, y, n, r) => { P.rect(x, y, n * 4, 1, T[2]); for(let i = 0; i < n; i++){ const c = i % 2 ? V : r; P.rect(x + i * 4, y + 1, 4, 5, c[1]); P.rect(x + i * 4, y + 1, 4, 2, c[0]); P.rect(x + i * 4, y + 5, 4, 1, c[2]); P.rect(x + i * 4 + 1, y + 6, 2, 1, c[1]); } };
const tavla = (P, x, y, w, h, bak, ram = G) => { P.rect(x, y, w, h, ram[1]); P.rect(x, y, w, 1, ram[0]); P.rect(x, y, 1, h, ram[0]); P.rect(x, y + h - 1, w, 1, ram[2]); P.rect(x + w - 1, y, 1, h, ram[2]); P.rect(x + 1, y + 1, w - 2, h - 2, bak); };
const ljus = (P, x, y) => { P.rect(x, y, 1, 3, V[0]); P.px(x, y - 1, F.gul[1]); P.px(x, y - 2, F.gul[0]); };
const kopp = (P, x, y) => { P.rect(x, y, 3, 2, W); P.px(x + 3, y, V[1]); P.rect(x, y + 1, 3, 1, V[1]); };
const vatten = (P, x, y, w, h) => { P.rect(x, y, w, h, HV[1]); P.rect(x, y, w, 1, W); P.rect(x, y + 1, w, 1, HV[0]); P.rect(x, y + h - 2, w, 2, HV[2]); for(let i = 0; i < w * h / 34; i++){ const a = Math.floor(hash(i, w, 5) * (w - 5)), b = 2 + Math.floor(hash(i, w, 6) * (h - 4)); P.rect(x + a + 1, y + b, 3, 1, i % 3 ? HV[0] : HV[2]); } };

// v: vägg (ljus, bas, skugga) · g: golv · t: tapet · r(P, u): möbleringen
const RUM = {
  hytt: { v: [0xfbeac4, 0xf2d8a4, 0xd8b478], g: T, t: 'rand', r(P, u){
    const tk = [R, B, HV, L, G][u]; ventil(P, 18, 11, 5);
    P.rect(4, 16, 2, 15, T[1]); P.rect(4, 16, 1, 15, T[0]); boll(P, 4, 15, 1, 1, T); P.rect(28, 20, 2, 11, T[2]); P.px(28, 19, T[0]);
    P.rect(6, 27, 22, 2, T[2]); P.rect(6, 25, 22, 2, V[1]); P.rect(6, 20, 7, 4, W); P.rect(6, 23, 7, 2, V[1]); P.rect(12, 21, 1, 3, V[2]); P.rect(12, 22, 16, 4, tk[1]); P.rect(13, 21, 14, 1, tk[0]); P.rect(12, 22, 2, 4, W); P.rect(26, 22, 2, 5, tk[2]); P.rect(14, 25, 14, 1, tk[2]); for(let x = 16; x < 26; x += 4) P.px(x, 23, tk[0]);
    rund(P, 32, 24, 7, 7, T); P.rect(33, 27, 5, 1, T[2]); P.px(35, 25, G[0]); P.px(35, 29, G[0]); P.rect(35, 21, 1, 3, G[2]); P.rect(33, 23, 5, 1, G[1]); P.rect(34, 17, 3, 1, F.gul[0]); P.rect(33, 18, 5, 2, F.gul[0]); P.rect(32, 20, 7, 1, F.gul[1]);
    if(u > 0){ tavla(P, 28, 5, 10, 8, HV[0], T); P.rect(29, 10, 8, 2, HV[2]); P.rect(32, 9, 4, 1, R[1]); P.rect(33, 7, 1, 2, W); P.px(34, 8, W); }
    if(u > 1){ rund(P, 42, 9, 12, 21, T); P.rect(43, 30, 2, 1, T[3]); P.rect(51, 30, 2, 1, T[3]); P.rect(48, 10, 1, 19, T[3]); for(const x of [44, 50]){ P.rect(x, 12, 3, 6, T[2]); P.rect(x, 20, 3, 7, T[2]); } P.px(46, 19, G[0]); P.px(50, 19, G[0]); P.rect(41, 8, 14, 1, T[0]); }
    if(u > 2){ P.rect(7, 31, 20, 1, tk[1]); for(let x = 7; x < 27; x += 3) P.px(x, 31, W); }
    if(u > 3) for(let i = 0; i < 24; i++){ const y = 2 + Math.round(3 * Math.abs(Math.sin(i / 24 * Math.PI * 2))); P.rect(14 + i, y - 1, 1, 2, tk[i % 4 ? 1 : 0]); if(i % 12 === 0) P.px(14 + i, y + 1, G[0]); } } },
  kaffe: { v: [0xf4e2c8, 0xe4c8a0, 0xc49c6c], g: T, t: 'panel', r(P, u){
    skiva(P, 14, 12, 18, T); P.px(16, 14, T[3]); P.px(29, 14, T[3]); flaskor(P, 15, 8, 2); kopp(P, 22, 10); kopp(P, 27, 10); P.rect(22, 8, 3, 2, V[1]);
    disk(P, 5, 29, F.tak);
    rund(P, 7, 10, 11, 9, S); P.rect(8, 9, 9, 1, S[2]); P.rect(8, 11, 2, 5, S[0]); P.rect(10, 15, 6, 3, K); P.rect(9, 18, 8, 1, S[2]); P.rect(12, 13, 2, 2, S[3]); P.rect(11, 16, 3, 2, W); P.px(10, 12, R[1]); P.px(12, 12, GR[0]); P.px(15, 12, G[0]);
    P.rect(22, 18, 9, 1, V[1]); boll(P, 24, 16, 1, 1, F.jord); boll(P, 27, 16, 1, 1, [0xffd0c0, 0xf0a090, 0xc87060]); boll(P, 26, 14, 1, 1, F.jord); P.ellips(26, 16, 5, 4, 0xd8f0f4, .35);
    tavla(P, 37, 5, 13, 10, N[2], T); P.rect(39, 7, 5, 1, V[0]); P.rect(39, 9, 8, 1, V[1]); P.rect(39, 11, 6, 1, V[1]); P.px(47, 7, R[0]); P.px(48, 12, G[0]);
    stol(P, 38, 0); if(u > 0) taklampa(P, 34, 5); if(u > 1){ taklampa(P, 21, 4); P.rect(32, 15, 1, 4, G[1]); P.rect(31, 14, 3, 1, G[0]); } if(u > 2){ P.rect(6, 23, 27, 1, G[1]); P.rect(6, 29, 27, 1, G[1]); } if(u > 3){ bord(P, 43, 22, 8, V); kopp(P, 45, 20); stol(P, 50, 1, R); } } },
  pool: { ute: 1, v: [0xd8f4f0, 0xaee0e4, 0x84c8cc], g: V, r(P, u){
    P.rect(2, 21, 40, 10, HV[2]); vatten(P, 3, 22, 38, 8); P.rect(2, 21, 40, 1, W); P.rect(2, 30, 40, 1, V[2]); for(let i = 4; i < 41; i += 4){ P.px(i, 21, HV[2]); P.px(i, 30, HV[1]); }
    P.rect(36, 16, 1, 11, S[0]); P.rect(40, 16, 1, 11, S[1]); P.rect(36, 16, 2, 1, W); P.rect(39, 16, 2, 1, S[0]); P.rect(36, 19, 5, 1, S[0]); P.rect(36, 22, 5, 1, S[1]); P.rect(36, 25, 5, 1, S[1]);
    P.ellips(13, 24, 4, 2, R[1]); P.rect(9, 23, 2, 1, W); P.rect(15, 23, 2, 1, W); P.rect(12, 25, 3, 1, W); P.rect(12, 24, 3, 1, HV[2]); P.rect(11, 22, 4, 1, R[0]);
    rund(P, 45, 26, 8, 4, V); P.rect(46, 27, 6, 1, R[1]); P.rect(45, 30, 8, 1, T[2]);
    if(u > 0) parasoll(P, 49, 8, 6); if(u > 1){ boll(P, 28, 21, 2, 2, V); P.rect(28, 19, 1, 5, R[1]); P.px(30, 21, B[1]); P.px(26, 21, G[1]); } if(u > 2) for(let i = 0; i < 10; i++) P.px(4 + i * 4, 20, i % 2 ? G[0] : R[1]);
    if(u > 3){ rund(P, 17, 11, 10, 3, S); P.rect(18, 14, 8, 8, HV[0]); for(let i = 0; i < 8; i++){ P.rect(18 + (i * 3) % 8, 14 + i, 1, 2, W); } P.rect(16, 21, 12, 2, W); } } },
  matsal: { v: [0xfae0cc, 0xecc0a4, 0xc89078], g: F.tak, t: 'medaljong', r(P, u){
    P.rect(18, 4, 21, 11, T[1]); P.rect(18, 4, 21, 1, T[0]); P.rect(19, 5, 19, 9, F.vatten[0]); P.rect(19, 10, 19, 4, HV[1]); P.rect(19, 10, 19, 1, HV[0]); P.rect(28, 5, 1, 9, T[1]); P.rect(21, 7, 4, 1, W); P.rect(32, 9, 4, 1, W); P.rect(33, 7, 1, 2, R[1]);
    for(const [x, d] of [[15, 0], [38, 1]]){ P.rect(x, 4, 4, 13, R[1]); P.rect(x + (d ? 3 : 0), 4, 1, 13, R[2]); P.rect(x + 1, 4, 1, 13, R[0]); P.rect(x, 12, 4, 1, G[1]); } P.rect(13, 3, 31, 1, G[1]); P.px(13, 3, G[0]);
    stol(P, 3, 0); stol(P, 21, 1); bord(P, 8, 21, 13, V); stol(P, 28, 0); stol(P, 45, 1); bord(P, 33, 21, 12, V);
    P.rect(9, 20, 4, 1, W); P.px(10, 19, R[1]); P.px(11, 19, GR[1]); ljus(P, 14, 18); P.rect(17, 19, 2, 2, HV[0]); P.rect(34, 20, 4, 1, W); P.px(35, 19, F.gul[1]); P.px(36, 19, R[1]); ljus(P, 39, 18); P.rect(42, 19, 1, 2, R[2]);
    if(u > 0) taklampa(P, 48, 4); if(u > 1){ rund(P, 47, 14, 7, 3, G); P.ellips(50, 13, 2, 1, S[0]); } if(u > 2) krona(P, 28); if(u > 3){ for(const [x, w] of [[9, 11], [34, 10]]) P.rect(x, 23, w, 1, G[1]); } } },
  solstolar: { ute: 1, v: [0xfff0cc, 0xffdca8, 0xf4c088], g: T, r(P, u){
    boll(P, 46, 7, 4, 4, F.gul);
    const ss = (x, r) => { for(let i = 0; i < 7; i++){ P.rect(x + i, 18 + i, 3, 1, i % 2 ? W : r[1]); P.px(x + i, 18 + i, r[0]); } for(let i = 0; i < 11; i++) P.rect(x + 7 + i, 25, 1, 2, i % 4 < 2 ? r[1] : W); P.rect(x + 7, 27, 11, 1, T[2]); P.rect(x + 1, 17, 3, 1, W); P.linje(x + 5, 27, x + 3, 30, T[1]); P.linje(x + 7, 27, x + 8, 30, T[2]); P.rect(x + 16, 28, 1, 3, T[2]); };
    ss(1, B); ss(22, R); parasoll(P, 20, 5, 12); if(u > 0){ P.rect(41, 24, 7, 1, T[0]); P.rect(44, 25, 1, 6, T[2]); P.rect(42, 30, 5, 1, T[1]); P.rect(43, 20, 3, 4, 0xf0a040); P.rect(43, 20, 1, 4, 0xffd090); P.linje(45, 19, 47, 17, R[1]); } if(u > 1){ rund(P, 48, 25, 7, 6, HV); P.rect(48, 24, 7, 2, V[0]); P.rect(50, 23, 3, 1, V[2]); } if(u > 2){ P.rect(3, 12, 50, 1, T[3]); for(let i = 0; i < 9; i++){ P.px(4 + i * 6, 13, [G, R, HV][i % 3][1]); P.px(4 + i * 6, 14, F.gul[0]); } } if(u > 3) palm(P, 51, 11); } },
  lekrum: { v: [0xe4f6e6, 0xc4e8d0, 0x90c4a4], g: G, t: 'moln', r(P, u){
    const c = [R, G, GR, V, L, B]; for(let i = 0; i < 26; i++){ const q = c[i % 5], x = 4 + (i * 5) % 21, y = 19 + Math.floor(i / 9); P.rect(x, y, 3, 2, q[1]); P.px(x, y, q[0]); }
    P.rect(3, 22, 24, 9, B[1]); P.rect(3, 22, 24, 1, B[0]); P.rect(3, 30, 24, 1, B[2]); P.rect(26, 22, 1, 9, B[2]); for(const [x, q] of [[6, R], [13, G], [20, GR]]) { boll(P, x, 26, 2, 2, q); }
    P.rect(27, 13, 2, 18, T[1]); P.rect(31, 13, 2, 18, T[2]); for(let y = 16; y < 30; y += 3) P.rect(28, y, 4, 1, T[0]); P.rect(26, 11, 8, 2, G[1]); P.rect(26, 11, 8, 1, G[0]); for(let i = 0; i < 13; i++){ const y = 13 + Math.round(i * i / 11); P.rect(33 + i, y, 1, 4, R[1]); P.px(33 + i, y, R[0]); P.px(33 + i, Math.min(30, y + 3), R[2]); } P.rect(44, 28, 5, 2, R[1]); P.rect(44, 28, 5, 1, R[0]);
    rund(P, 49, 25, 6, 6, G); P.rect(51, 27, 2, 2, W);
    if(u > 0) for(let i = 0; i < 7; i++){ const q = c[i % 5]; P.rect(15 + i * 5, 4 + (i % 2), 4, 2, q[1]); P.rect(16 + i * 5, 6 + (i % 2), 2, 1, q[2]); } if(u > 1){ boll(P, 9, 15, 3, 3, F.jord); boll(P, 6, 12, 1, 1, F.jord); boll(P, 12, 12, 1, 1, F.jord); P.px(8, 14, K); P.px(10, 14, K); P.rect(8, 16, 3, 2, F.jord[0]); P.px(9, 16, K); } if(u > 2){ rund(P, 49, 19, 6, 6, HV); P.rect(51, 21, 2, 2, W); boll(P, 41, 11, 2, 2, R); P.rect(41, 14, 1, 7, V[1]); boll(P, 47, 10, 2, 2, B); P.rect(47, 13, 1, 6, V[1]); } if(u > 3){ P.ellips(20, 13, 5, 2, G[1]); boll(P, 20, 10, 2, 2, L); P.rect(17, 14, 1, 2, F.gul[0]); P.rect(22, 14, 1, 2, F.gul[0]); } } },
  butik: { v: [0xf6e6f6, 0xe6cce8, 0xc098c4], g: T, t: 'rand', r(P, u){
    for(const y of [11, 18]) skiva(P, 4, y, 24, T); const c = [R, HV, G, L, GR];
    for(let i = 0; i < 4; i++){ const q = c[i % 5], x = 14 + i * 4; boll(P, x, 9, 1, 1, q); P.px(x, 7, q[2]); } for(let i = 0; i < 6; i++){ const q = c[(i + 2) % 5]; rund(P, 5 + i * 4, 14, 3, 4, q); P.px(6 + i * 4, 13, G[1]); }
    disk(P, 31, 15, L); rund(P, 34, 13, 9, 6, S); P.rect(35, 14, 6, 2, GR[0]); P.rect(35, 17, 7, 1, S[3]); P.rect(36, 12, 3, 1, V[0]);
    rund(P, 4, 23, 8, 8, R); P.rect(7, 23, 2, 8, G[1]); P.rect(4, 26, 8, 1, G[1]); P.rect(6, 21, 2, 2, G[1]); P.rect(9, 21, 2, 2, G[0]); rund(P, 14, 26, 6, 5, HV); P.rect(16, 26, 2, 5, W); rund(P, 22, 24, 6, 7, F.sand); P.rect(23, 22, 1, 2, F.sand[3]); P.rect(26, 22, 1, 2, F.sand[3]); boll(P, 25, 27, 1, 1, R);
    if(u > 0){ rund(P, 31, 4, 17, 6, R); for(let i = 0; i < 4; i++) P.rect(34 + i * 3, 6, 2, 2, W); P.px(32, 5, F.gul[0]); P.px(46, 8, F.gul[0]); } if(u > 1) taklampa(P, 29, 3); if(u > 2){ P.rect(32, 23, 13, 1, G[1]); P.rect(32, 29, 13, 1, G[1]); } if(u > 3){ P.rect(51, 14, 1, 17, G[2]); P.rect(49, 30, 5, 1, G[2]); for(const [y, q] of [[14, R], [18, HV], [22, L]]){ P.rect(48, y, 7, 1, F.sand[0]); P.rect(50, y - 2, 3, 2, F.sand[1]); P.rect(50, y - 1, 3, 1, q[1]); } } } },
  fruktbar: { v: [0xfff0c4, 0xfcdc98, 0xe4b060], g: T, t: 'panel', r(P, u, tiki){
    if(tiki){ P.rect(5, 9, 2, 22, T[2]); P.rect(38, 9, 2, 22, T[2]); for(let y = 11; y < 20; y += 3){ P.rect(5, y, 2, 1, T[0]); P.rect(38, y, 2, 1, T[0]); } for(let i = 0; i < 6; i++) for(let x = 9 - i; x < 37 + i; x++) P.px(x, 3 + i, [F.sand[0], F.sand[1], F.sand[2]][(x + i * 2) % 3]); for(let x = 3; x < 43; x += 2) P.rect(x, 9, 1, 2 + (x % 3), F.sand[x % 4 ? 1 : 2]); }
    else { P.rect(6, 9, 1, 12, T[2]); P.rect(38, 9, 1, 12, T[2]); markis(P, 4, 2, 9, GR); }
    disk(P, 6, 32, tiki ? F.jord : GR);
    P.rect(8, 18, 12, 1, T[2]); boll(P, 10, 16, 2, 2, [0xffd090, 0xf0a040, 0xc87820]); boll(P, 14, 16, 2, 2, R); boll(P, 18, 16, 2, 2, F.gul); boll(P, 12, 13, 2, 2, GR); boll(P, 16, 13, 2, 2, [0xffd090, 0xf0a040, 0xc87820]); P.px(14, 14, GR[2]);
    P.rect(23, 13, 5, 6, 0xd8f4f4); P.rect(24, 15, 3, 3, R[0]); P.rect(23, 12, 5, 1, S[2]); P.rect(23, 18, 5, 1, S[2]); P.px(23, 13, W); P.rect(31, 14, 3, 5, G[0]); P.rect(31, 16, 3, 3, F.gul[1]); P.linje(33, 13, 35, 11, R[1]); P.px(31, 13, GR[1]);
    if(tiki){ rund(P, 46, 7, 9, 16, T); P.rect(46, 7, 9, 2, GR[1]); P.rect(48, 11, 2, 2, W); P.rect(52, 11, 2, 2, W); P.px(49, 12, K); P.px(52, 12, K); P.rect(50, 13, 1, 3, T[3]); P.rect(48, 18, 6, 2, R[1]); P.rect(49, 18, 4, 1, W); P.rect(46, 23, 9, 1, T[3]); }
    stol(P, 42, 0, G); if(u > 0) taklampa(P, 22, 9); if(u > 1){ ljus(P, 36, 16); } if(u > 2){ P.rect(7, 23, 30, 1, G[1]); P.rect(7, 29, 30, 1, G[1]); } if(u > 3) kruka(P, 49, 9); } },
  bibliotek: { v: [0xd4b48c, 0xba966c, 0x8c6844], g: T, t: 'panel', r(P, u){
    P.rect(2, 2, 28, 29, T[2]); P.rect(2, 2, 28, 1, T[0]); P.rect(2, 2, 1, 29, T[0]); P.rect(29, 2, 1, 29, T[3]); for(let y = 5; y < 28; y += 8){ P.rect(4, y, 24, 7, T[4]); P.rect(4, y, 24, 1, 0x3c2014); bocker(P, 4, y + 1, 24, 3 + u); P.rect(3, y + 7, 26, 1, T[0]); }
    P.rect(24, 9, 3, 3, G[1]); P.px(25, 8, G[0]);
    const f = GR.slice(1); rund(P, 37, 15, 12, 12, f); P.rect(39, 17, 1, 6, f[0]); P.px(42, 19, f[2]); P.px(45, 19, f[2]); P.rect(38, 24, 10, 3, f[1]); P.rect(38, 24, 10, 1, f[0]); rund(P, 34, 21, 5, 8, f); rund(P, 47, 21, 5, 8, f); P.rect(35, 29, 2, 2, T[3]); P.rect(49, 29, 2, 2, T[3]); P.rect(39, 28, 8, 1, f[2]);
    P.rect(32, 13, 1, 18, G[2]); P.rect(30, 30, 5, 1, G[2]); P.rect(31, 7, 4, 1, F.gul[0]); P.rect(30, 8, 6, 3, F.gul[0]); P.rect(29, 11, 8, 1, F.gul[1]);
    if(u > 0) ventil(P, 45, 8, 4); if(u > 1){ P.linje(17, 3, 21, 30, T[0]); P.linje(22, 3, 26, 30, T[1]); for(let y = 6; y < 30; y += 4) P.rect(17 + Math.round((y - 3) * .15), y, 6, 1, T[0]); } if(u > 2){ P.rect(51, 23, 5, 1, T[0]); P.rect(53, 24, 1, 7, T[2]); boll(P, 53, 19, 2, 2, HV); P.px(52, 19, GR[1]); P.rect(53, 22, 1, 1, G[1]); } if(u > 3){ P.rect(2, 1, 28, 2, G[1]); P.rect(2, 1, 28, 1, G[0]); P.rect(36, 27, 14, 1, G[1]); } } },
  bio: { v: [0x64508a, 0x4c3c6c, 0x36294c], g: R, m: 1, t: 'rand', r(P, u){
    P.rect(5, 3, 29, 16, G[2]); P.rect(5, 3, 29, 1, G[1]); P.rect(6, 4, 27, 14, K); P.rect(7, 5, 25, 12, 0xffd8b0); P.rect(7, 5, 25, 3, 0xf6b0a8); boll(P, 13, 10, 3, 3, F.gul); P.rect(7, 12, 25, 5, HV[2]); P.rect(7, 12, 25, 1, HV[0]); P.rect(10, 14, 6, 1, F.gul[0]); P.rect(20, 11, 9, 2, W); P.rect(21, 13, 7, 1, R[1]); P.rect(23, 8, 2, 3, R[1]); P.rect(26, 9, 1, 2, W);
    if(u > 0){ for(const x of [2, 34]) for(let i = 0; i < 3; i++) P.rect(x + i, 2, 1, 19, R[(i + 1) % 3]); P.rect(2, 2, 35, 1, G[1]); }
    for(let i = 0; i < 4; i++){ const x = 4 + i * 8; rund(P, x, 21, 7, 8, R); P.rect(x + 2, 23, 3, 1, R[2]); P.rect(x - 1, 25, 2, 5, R[2]); P.rect(x, 29, 7, 2, R[3]); } P.rect(35, 25, 2, 5, R[2]);
    rund(P, 42, 14, 9, 7, S); P.rect(40, 15, 2, 4, F.gul[0]); P.ellips(48, 17, 1, 1, S[3]); P.rect(46, 21, 2, 9, S[2]); P.linje(46, 24, 42, 30, S[2]); P.linje(47, 24, 51, 30, S[3]); boll(P, 44, 11, 2, 2, S); boll(P, 49, 11, 2, 2, S); P.px(44, 11, K); P.px(49, 11, K);
    if(u > 1){ P.rect(37, 24, 5, 7, W); P.rect(38, 24, 1, 7, R[1]); P.rect(40, 24, 1, 7, R[1]); P.rect(37, 22, 5, 2, F.gul[0]); P.px(38, 21, F.gul[0]); P.px(40, 21, W); P.px(41, 22, F.gul[2]); } if(u > 2) for(let i = 0; i < 9; i++){ P.px(6 + i * 3, 2, i % 2 ? F.gul[0] : W); P.px(6 + i * 3, 19, i % 2 ? W : F.gul[0]); } if(u > 3){ P.rect(4, 31, 33, 1, G[1]); stjarna(P, 45, 5); stjarna(P, 51, 7); } } },
  gym: { v: [0xe0ecf8, 0xc0d4e8, 0x8ca8c8], g: N, t: 'kakel', r(P, u){
    P.rect(23, 4, 21, 13, S[0]); P.rect(24, 5, 19, 11, 0xdcf4f8); P.rect(24, 13, 19, 3, 0xb8dce8); P.linje(27, 14, 34, 6, W); P.linje(28, 14, 35, 6, W); P.linje(33, 14, 39, 7, W);
    P.rect(2, 28, 19, 3, S[2]); P.rect(2, 27, 19, 1, N[2]); P.rect(3, 27, 17, 1, N[1]); for(let x = 4; x < 20; x += 4) P.px(x, 27, N[0]); P.rect(2, 28, 19, 1, S[1]); P.rect(17, 14, 2, 14, S[1]); P.rect(17, 14, 1, 14, S[0]); P.rect(13, 12, 8, 3, N[1]); P.rect(14, 13, 3, 1, GR[0]); P.px(18, 13, R[1]); P.rect(11, 17, 7, 1, S[1]); P.px(11, 16, R[1]);
    P.rect(26, 21, 18, 1, S[0]); P.rect(26, 22, 18, 1, S[2]); for(const [x, h] of [[24, 7], [26, 9], [42, 9], [44, 7]]){ rund(P, x, 26 - h + (h > 7 ? 0 : -1), 2, h, N); } P.rect(28, 23, 2, 8, S[2]); P.rect(40, 23, 2, 8, S[2]); P.rect(27, 30, 4, 1, S[3]); P.rect(39, 30, 4, 1, S[3]); P.rect(32, 27, 6, 2, R[1]); P.rect(32, 27, 6, 1, R[0]); P.rect(33, 29, 1, 2, S[3]); P.rect(36, 29, 1, 2, S[3]);
    if(u > 0) boll(P, 50, 27, 3, 3, L); if(u > 1){ P.rect(3, 12, 8, 1, S[2]); for(const [x, q] of [[3, R], [6, G], [9, B]]){ P.rect(x, 10, 2, 5, q[1]); P.px(x, 10, q[0]); } } if(u > 2){ P.rect(50, 1, 1, 5, S[3]); rund(P, 48, 6, 6, 14, R); P.rect(48, 9, 6, 1, W); P.rect(48, 16, 6, 1, W); } if(u > 3){ P.rect(23, 4, 21, 1, G[0]); P.rect(23, 16, 21, 1, G[1]); P.rect(2, 28, 19, 1, G[1]); } } },
  spa: { v: [0xf0f6e4, 0xdce8c8, 0xaac490], g: T, t: 'panel', r(P, u){
    for(const x of [46, 49, 52]){ cyl(P, x, 2, 2, 27, GR); for(let y = 5 + (x % 4) * 2; y < 28; y += 7){ P.rect(x, y, 2, 1, GR[3]); P.px(x, y + 1, GR[0]); } } blad(P, 48, 9, -4, -3); blad(P, 51, 16, 4, -3);
    P.rect(4, 19, 28, 12, T[1]); for(let x = 4; x < 32; x += 4){ P.rect(x, 20, 1, 11, T[0]); P.rect(x + 3, 20, 1, 11, T[2]); } for(const y of [22, 28]){ P.rect(4, y, 28, 1, G[1]); P.rect(4, y + 1, 28, 1, G[3]); } P.rect(3, 19, 30, 1, T[0]); P.rect(5, 17, 26, 2, HV[1]); P.rect(5, 17, 26, 1, HV[0]); for(const [x, y, r] of [[8, 16, 1], [12, 16, 2], [17, 16, 1], [24, 16, 2], [28, 16, 1]]) P.ellips(x, y, r, 1, W);
    P.rect(35, 24, 9, 1, T[0]); P.rect(35, 25, 9, 1, T[2]); P.rect(36, 26, 1, 5, T[2]); P.rect(42, 26, 1, 5, T[3]); rund(P, 36, 21, 7, 3, V); P.rect(36, 19, 7, 2, H.rosa[1]); P.rect(36, 19, 7, 1, H.rosa[0]);
    if(u > 0){ skiva(P, 12, 11, 16, T); for(const x of [14, 18, 25]) ljus(P, x, 8); P.rect(20, 8, 3, 3, HV[1]); P.px(20, 8, HV[0]); P.rect(21, 7, 1, 1, T[3]); } if(u > 1){ boll(P, 39, 17, 2, 1, S); P.rect(38, 15, 3, 1, S[2]); } if(u > 2){ tavla(P, 32, 4, 11, 10, H.rosa[0]); for(const [x, y] of [[37, 7], [35, 9], [39, 9], [36, 11], [38, 11]]) P.px(x, y, H.rosa[2]); P.ellips(37, 9, 1, 1, H.rosa[1]); P.px(37, 9, F.gul[0]); } if(u > 3) for(let i = 0; i < 5; i++){ P.rect(7 + i * 5, 17, 2, 1, R[i % 2]); } } },
  minigolf: { ute: 1, v: [0xd8f2f4, 0xb0e0ec, 0x88c4d8], g: GR, r(P, u){
    P.rect(1, 27, 44, 4, GR[1]); P.rect(1, 27, 44, 1, GR[0]); P.rect(1, 30, 44, 1, GR[2]); for(let x = 3; x < 44; x += 5) P.px(x, 28 + (x % 2), GR[0]); P.rect(1, 31, 44, 1, T[2]); P.ellips(38, 28, 3, 1, GR[3]); P.rect(38, 11, 1, 18, W); P.rect(39, 11, 7, 5, R[1]); P.rect(39, 11, 7, 1, R[0]); P.rect(44, 12, 2, 4, R[2]); P.ellips(9, 27, 1, 1, W);
    for(let i = 0; i < 14; i++){ const b = 5 + Math.floor(i / 5); P.rect(23 - b, 14 + i, b * 2 + 1, 1, V[1]); P.rect(23 - b, 14 + i, 2, 1, W); P.rect(23 + b - 1, 14 + i, 2, 1, V[2]); } for(let i = 0; i < 6; i++){ P.rect(23 - i - 1, 8 + i, i * 2 + 3, 1, i % 2 ? R[1] : R[2]); P.px(23 - i - 1, 8 + i, R[0]); } P.rect(21, 23, 5, 5, K); P.rect(22, 22, 3, 1, K); P.rect(22, 17, 3, 3, F.vatten[1]); P.px(22, 17, W);
    for(const [a, b, c, d] of [[14, 5, 32, 19], [32, 5, 14, 19]]) { P.linje(a, b, c, d, T[1]); P.linje(a, b + 1, c, d + 1, T[2]); } for(const [x, y] of [[13, 5], [30, 5], [13, 16], [30, 16]]){ P.rect(x, y, 4, 4, V[1]); P.px(x + 1, y + 1, V[2]); P.px(x + 2, y + 2, V[2]); } P.rect(22, 11, 3, 3, G[1]); P.px(22, 11, G[0]);
    if(u > 0){ P.linje(4, 15, 7, 27, S[1]); P.rect(6, 27, 4, 1, S[2]); P.rect(3, 13, 2, 3, R[1]); } if(u > 1){ P.ellips(48, 28, 6, 2, HV[1]); P.rect(45, 27, 4, 1, HV[0]); P.rect(49, 26, 2, 1, W); P.px(48, 26, G[1]); } if(u > 2) for(const [x, q] of [[3, R], [12, G], [32, L], [35, R]]){ P.rect(x, 25, 1, 2, GR[2]); P.rect(x - 1, 24, 3, 1, q[1]); P.px(x, 23, q[0]); P.px(x, 24, F.gul[0]); } if(u > 3){ P.rect(39, 16, 7, 1, G[1]); boll(P, 38, 10, 1, 1, G); P.rect(20, 28, 7, 1, G[1]); } } },
  teater: { v: [0x9c4a58, 0x803648, 0x582232], g: T, m: 1, t: 'medaljong', r(P, u){
    P.rect(9, 4, 30, 21, N[2]); P.rect(9, 4, 30, 6, N[3]); for(const [x, y] of [[13, 9], [18, 7], [33, 8], [36, 12]]) P.px(x, y, F.gul[0]); boll(P, 25, 12, 5, 5, F.gul); for(let x = 9; x < 39; x++){ const y = 18 + Math.round(1.4 * Math.sin(x / 2)); P.rect(x, y, 1, 25 - y, HV[2]); P.px(x, y, HV[0]); } P.rect(19, 17, 11, 3, T[1]); P.rect(20, 20, 9, 1, T[2]); P.rect(24, 10, 1, 7, T[3]); P.rect(20, 11, 4, 5, W); P.rect(25, 12, 3, 4, V[1]);
    for(let i = 0; i < 7; i++){ const h = 22 - (i > 4 ? 3 : 0); P.rect(3 + i, 4, 1, h, R[[0, 1, 2, 1][i % 4]]); P.rect(44 - i, 4, 1, h, R[[2, 1, 0, 1][i % 4]]); } P.rect(3, 17, 6, 1, G[1]); P.rect(39, 17, 6, 1, G[1]);
    for(let x = 2; x < 46; x++){ const h = 4 + Math.round(2 * Math.abs(Math.sin((x - 2) / 44 * Math.PI * 4))); P.rect(x, 2, 1, h, R[x % 3 ? 1 : 0]); P.px(x, 2 + h, G[1]); } P.rect(2, 1, 44, 1, G[0]);
    P.rect(2, 25, 44, 6, T[1]); P.rect(2, 25, 44, 1, T[0]); P.rect(2, 26, 44, 1, T[3]); for(let x = 6; x < 46; x += 6){ P.rect(x, 27, 1, 4, T[2]); } P.rect(2, 30, 44, 1, T[2]);
    if(u > 0) for(let i = 0; i < 6; i++){ P.rect(8 + i * 6, 23, 3, 2, G[1]); P.rect(8 + i * 6, 23, 3, 1, F.gul[0]); } if(u > 1){ rund(P, 48, 16, 7, 15, G); P.rect(49, 18, 5, 11, V[0]); P.rect(50, 19, 3, 3, R[1]); P.rect(49, 24, 5, 1, S[2]); P.rect(49, 26, 4, 1, S[2]); } if(u > 2){ rund(P, 20, 1, 9, 6, G); P.rect(22, 3, 2, 1, K); P.rect(25, 3, 2, 1, K); P.rect(23, 5, 3, 1, K); } if(u > 3){ P.rect(2, 28, 44, 1, G[1]); for(let x = 4; x < 46; x += 4) P.px(x, 28, G[0]); } } },
  glassbar: { v: [0xffe8ea, 0xfccfd8, 0xdc98a8], g: V, t: 'prick', r(P, u){
    P.rect(6, 9, 1, 11, V[1]); P.rect(38, 9, 1, 11, V[1]); markis(P, 4, 2, 9, H.rosa); disk(P, 6, 32, H.rosa, V);
    P.rect(8, 13, 18, 6, 0xd8f4f8); P.rect(8, 13, 18, 1, W); P.rect(8, 18, 18, 1, S[1]); [R, F.gul, GR, F.jord, L].forEach((c, i) => { P.ellips(10 + i * 3 + (i > 2 ? 1 : 0), 17, 1, 1, c[0]); P.px(10 + i * 3 + (i > 2 ? 1 : 0), 17, c[1]); }); P.linje(9, 16, 11, 14, W);
    for(let i = 0; i < 6; i++) P.rect(30 + (i >> 1), 13 + i, 7 - i, 1, i % 2 ? T[0] : T[1]); boll(P, 31, 11, 2, 2, V); boll(P, 35, 11, 2, 2, HV); boll(P, 33, 8, 2, 2, H.rosa); P.px(33, 5, R[1]); P.px(34, 4, GR[2]);
    if(u > 0) stol(P, 42, 0, H.rosa); if(u > 1) taklampa(P, 46, 5, V); if(u > 2){ P.rect(7, 23, 30, 1, G[1]); P.rect(7, 29, 30, 1, G[1]); } if(u > 3){ stol(P, 50, 1, HV); P.rect(46, 23, 5, 1, W); P.rect(48, 24, 1, 7, S[1]); P.rect(47, 20, 2, 3, H.rosa[1]); P.px(47, 19, W); } } },
  akvarium: { v: [0x68a0b4, 0x4c7f98, 0x305870], g: N, m: 1, t: 'rand', r(P, u){
    rund(P, 3, 3, 40, 28, N); P.rect(5, 5, 36, 22, HV[2]); P.rect(5, 5, 36, 6, HV[1]); P.rect(5, 5, 36, 1, W); P.rect(5, 6, 36, 1, HV[0]); for(const x of [12, 22, 32]) for(let i = 0; i < 14; i++) P.rect(x - (i >> 1), 7 + i, 3, 1, mix(HV[1], HV[2], .5));
    P.rect(5, 25, 36, 2, F.sand[1]); P.rect(5, 25, 36, 1, F.sand[0]); for(let i = 0; i < 9; i++) P.px(6 + i * 4, 26, F.sand[2]);
    for(const [x, h, c] of [[8, 10, 1], [10, 14, 2], [12, 8, 0], [38, 9, 1]]) for(let i = 0; i < h; i++) P.px(x + (Math.sin(i / 1.7) > 0 ? 1 : 0), 24 - i, GR[c]); P.rect(32, 18, 2, 7, R[1]); P.rect(30, 19, 1, 4, R[1]); P.rect(30, 22, 6, 1, R[1]); P.rect(35, 17, 1, 6, R[0]); P.px(32, 17, R[0]); P.ellips(17, 24, 2, 1, S[2]); P.rect(15, 23, 3, 1, S[1]); P.rect(24, 24, 3, 1, H.rosa[1]); P.px(25, 23, H.rosa[0]);
    for(const [x, y] of [[20, 10], [21, 14], [20, 18]]) P.px(x, y, W); P.linje(7, 13, 11, 8, 0xc8f0f0); P.rect(4, 28, 38, 2, N[2]); P.px(38, 28, GR[0]);
    if(u > 0){ rund(P, 19, 20, 9, 5, T); P.rect(20, 19, 7, 2, G[1]); P.px(22, 18, G[0]); P.px(25, 19, G[0]); P.rect(23, 21, 1, 2, G[2]); } if(u > 1){ P.ellips(27, 9, 3, 2, L[1]); P.rect(26, 11, 1, 3, L[0]); P.rect(28, 11, 1, 3, L[0]); P.rect(25, 8, 3, 1, L[0]); } if(u > 2){ P.rect(3, 3, 40, 1, G[0]); P.rect(3, 4, 40, 1, G[2]); } if(u > 3){ P.rect(3, 30, 40, 1, G[1]); P.rect(3, 4, 1, 26, G[1]); P.rect(42, 4, 1, 26, G[2]); } P.rect(45, 25, 10, 1, T[0]); P.rect(45, 26, 10, 1, T[2]); P.rect(46, 27, 1, 4, T[2]); P.rect(53, 27, 1, 4, T[3]); } },
  rutschkana: { ute: 1, v: [0xe0f6f8, 0xbce6f0, 0x90ccdc], g: V, r(P, u){
    P.rect(25, 23, 29, 8, HV[2]); vatten(P, 26, 24, 27, 7); P.rect(25, 23, 29, 1, W); P.rect(38, 22, 6, 2, W); P.px(37, 21, W); P.px(44, 20, W);
    P.rect(4, 9, 2, 22, S[1]); P.rect(4, 9, 1, 22, S[0]); P.rect(11, 9, 2, 22, S[2]); for(let y = 12; y < 30; y += 3){ P.rect(6, y, 5, 1, S[0]); P.rect(6, y + 1, 5, 1, S[2]); } P.rect(2, 7, 13, 1, T[0]); P.rect(2, 8, 13, 1, T[2]); P.rect(2, 3, 1, 4, V[1]); P.rect(2, 3, 9, 1, W);
    const c = [G, R, L, H.rosa, GR][u]; for(let i = 0; i < 30; i++){ const x = 13 + i, y = 5 + Math.round(i * .52 + 2.4 * Math.sin(i / 3.6)); P.rect(x, y, 1, 5, c[1]); P.px(x, y, c[0]); P.rect(x, y + 1, 1, 2, i % 5 ? HV[0] : W); P.px(x, y + 4, c[2]); if(i === 12 || i === 24) P.rect(x, y + 5, 1, 25 - y, S[2]); }
    if(u > 0){ P.rect(10, 1, 1, 6, T[2]); P.rect(11, 1, 6, 3, R[1]); P.rect(11, 1, 6, 1, R[0]); } if(u > 1){ P.ellips(48, 26, 3, 1, G[1]); P.rect(47, 26, 3, 1, HV[2]); P.rect(46, 25, 3, 1, G[0]); } if(u > 2) palm(P, 52, 9); if(u > 3){ P.rect(2, 6, 13, 1, G[1]); boll(P, 4, 2, 1, 1, G); } } },
  galleri: { v: [0xfaf6ec, 0xeee6d8, 0xccc0ac], g: T, t: 'slat', r(P, u){
    tavla(P, 14, 4, 14, 12, HV[0]); P.rect(15, 11, 12, 4, HV[2]); P.rect(15, 11, 12, 1, W); P.rect(18, 10, 6, 1, R[1]); P.rect(20, 6, 1, 4, T[3]); P.rect(21, 7, 3, 3, W); boll(P, 25, 7, 1, 1, F.gul);
    tavla(P, 3, 11, 9, 8, L[0], T); boll(P, 7, 15, 2, 2, R); P.px(7, 15, F.gul[0]); P.px(5, 13, W); tavla(P, 32, 3, 10, 14, F.sand[1]); P.rect(33, 4, 8, 5, F.vatten[1]); boll(P, 37, 8, 2, 2, F.hud[0]); P.rect(35, 5, 5, 2, F.jord[3]); P.rect(34, 11, 6, 5, GR[2]); P.rect(34, 11, 6, 1, GR[1]); P.px(37, 13, G[0]);
    rund(P, 20, 25, 10, 6, S); P.rect(19, 24, 12, 1, S[0]); P.rect(22, 18, 6, 6, S[1]); P.rect(22, 18, 2, 6, S[0]); P.rect(27, 19, 1, 5, S[2]); boll(P, 25, 15, 2, 2, S); P.rect(23, 21, 4, 1, S[2]);
    P.rect(3, 24, 13, 1, R[0]); P.rect(3, 25, 13, 2, R[1]); P.rect(3, 27, 13, 1, R[3]); P.rect(4, 28, 1, 3, T[2]); P.rect(14, 28, 1, 3, T[3]);
    if(u > 0) for(const x of [20, 36]){ P.rect(x - 1, 2, 4, 1, G[1]); P.rect(x, 3, 2, 1, F.gul[0]); } if(u > 1){ for(const x of [33, 43]){ P.rect(x, 21, 1, 9, G[1]); P.rect(x - 1, 30, 3, 1, G[2]); boll(P, x, 20, 1, 1, G); } for(let i = 1; i < 10; i++) P.rect(33 + i, 22 + Math.round(3 * Math.sin(i / 10 * Math.PI)), 1, 2, R[1]); } if(u > 2){ tavla(P, 46, 5, 8, 9, N[1]); boll(P, 50, 9, 2, 2, F.gul); P.rect(47, 12, 6, 1, HV[2]); } if(u > 3){ P.rect(20, 25, 10, 1, G[1]); P.rect(23, 28, 4, 1, G[1]); P.rect(23, 12, 5, 1, G[1]); } } },
  observatorium: { v: [0x4a5a90, 0x36447a, 0x28325c], g: N, m: 1, r(P, u){
    for(let i = 0; i < 26 + u * 6; i++){ const x = 14 + Math.floor(hash(i, 3) * 41), y = 2 + Math.floor(hash(i, 7) * 17); P.px(x, y, i % 4 ? 0xc8d0f0 : F.gul[0]); } boll(P, 45, 8, 4, 4, F.gul); P.ellips(43, 7, 3, 3, 0x36447a);
    for(let i = 0; i < 20; i++){ const x = 10 + i, y = 22 - Math.round(i * .72), h = i > 14 ? 5 : i > 7 ? 4 : 3; P.rect(x, y - (h >> 1), 1, h, G[1]); P.px(x, y - (h >> 1), G[0]); P.px(x, y - (h >> 1) + h - 1, G[2]); if(i === 7 || i === 14) P.rect(x, y - (h >> 1), 1, h, G[3]); } P.rect(30, 5, 2, 7, G[2]); P.rect(30, 5, 1, 7, G[0]); P.rect(8, 21, 2, 4, N[0]); P.rect(17, 19, 5, 2, T[2]); P.linje(18, 20, 12, 30, T[1]); P.linje(19, 20, 13, 30, T[2]); P.linje(20, 20, 26, 30, T[1]); P.linje(21, 20, 27, 30, T[2]); P.rect(19, 21, 2, 10, T[2]);
    P.rect(1, 14, 7, 17, T[1]); P.rect(1, 14, 7, 1, T[0]); for(let y = 16; y < 30; y += 7){ P.rect(2, y, 5, 6, T[4]); bocker(P, 2, y, 5, y); }
    if(u > 0){ P.rect(33, 23, 12, 1, T[0]); P.rect(33, 24, 12, 1, T[2]); P.rect(34, 25, 1, 6, T[2]); P.rect(43, 25, 1, 6, T[3]); P.rect(35, 21, 7, 2, F.papper[0]); P.rect(36, 21, 4, 1, B[1]); ljus(P, 43, 20); } if(u > 1){ P.ellips(26, 24, 0, 0, G[1]); boll(P, 49, 25, 4, 4, HV); P.rect(47, 22, 3, 2, F.sand[1]); P.rect(50, 25, 2, 2, F.sand[2]); P.rect(48, 30, 3, 1, G[2]); } if(u > 2){ P.rect(1, 1, 54, 1, G[1]); for(let x = 3; x < 54; x += 5) P.px(x, 2, G[0]); } if(u > 3){ P.linje(29, 3, 36, 6, W); P.linje(24, 1, 29, 3, 0x8c98c8); const l = [[33, 14], [37, 12], [41, 15], [46, 14]]; l.forEach(([x, y], i) => { if(i) P.linje(l[i - 1][0], l[i - 1][1], x, y, 0x6c7cb0); }); l.forEach(([x, y]) => P.px(x, y, F.gul[0])); } } },
  balsal: { v: [0xfff0d8, 0xfcdcb4, 0xe0ac7c], g: V, t: 'medaljong', r(P, u){
    for(const x of [2, 48]){ cyl(P, x, 4, 5, 25, V); P.rect(x - 1, 3, 7, 1, G[0]); P.rect(x - 1, 4, 7, 1, G[2]); P.rect(x - 1, 28, 7, 1, G[0]); P.rect(x - 1, 29, 7, 2, G[1]); }
    for(const x of [13, 32]){ P.ellips(x + 5, 8, 5, 5, F.vatten[1]); P.rect(x, 8, 11, 15, F.vatten[1]); P.rect(x, 17, 11, 6, HV[1]); P.rect(x, 17, 11, 1, W); P.rect(x + 5, 3, 1, 20, V[0]); P.rect(x, 12, 11, 1, V[0]); P.linje(x + 1, 10, x + 3, 7, W); P.rect(x - 1, 23, 13, 1, G[1]); }
    for(const [x, d] of [[10, 0], [23, 1], [29, 0], [42, 1]]){ P.rect(x, 3, 3, 21, R[1]); P.rect(x + (d ? 2 : 0), 3, 1, 21, d ? R[2] : R[0]); P.rect(x, 16, 3, 1, G[1]); } P.rect(9, 2, 37, 1, G[1]);
    krona(P, 27); P.rect(23, 24, 9, 7, T[1]); P.rect(23, 24, 9, 1, T[0]); P.rect(31, 24, 1, 7, T[3]); P.rect(24, 26, 7, 4, T[2]); P.rect(24, 26, 7, 1, F.gul[2]); P.linje(27, 23, 31, 18, G[1]); for(let i = 0; i < 5; i++) P.rect(30 + i, 17 - i, 1, 3 + i, i ? G[1] : G[2]); P.rect(34, 12, 1, 8, G[0]);
    if(u > 0) for(const x of [12, 38]) kruka(P, x, 6); if(u > 1){ P.rect(8, 1, 40, 1, G[0]); for(let x = 10; x < 46; x += 6) P.px(x, 2, W); } if(u > 2) krona(P, 13); if(u > 3) krona(P, 41); } },
};
function stjarna(P, x, y){ P.px(x, y - 1, F.gul[0]); P.rect(x - 1, y, 3, 1, F.gul[1]); P.px(x, y + 1, F.gul[1]); }
// ---- väggarna ----
const TAPET = {
  rand(P, v, u){ for(let x = 2; x < RB; x += 6){ P.rect(x, 2, 3, 17, v[0]); if(u > 1) P.rect(x + 1, 2, 1, 17, mix(v[0], G[1], .35)); } },
  panel(P, v){ for(let x = 0; x < RB; x += 7){ P.rect(x, 2, 1, 17, mix(v[1], v[2], .55)); P.rect(x + 1, 2, 1, 17, v[0]); if(hash(x, 4) > .5) P.rect(x + 3, 5 + Math.floor(hash(x, 5) * 10), 1, 4, mix(v[1], v[2], .3)); } },
  medaljong(P, v){ for(let y = 4; y < 19; y += 6) for(let x = (y % 4 ? 3 : 7); x < RB; x += 8){ P.px(x, y - 1, v[0]); P.rect(x - 1, y, 3, 1, v[0]); P.px(x, y + 1, v[0]); P.px(x, y, v[2]); } },
  prick(P, v){ for(let y = 4; y < 19; y += 4) for(let x = (y % 8 ? 2 : 5); x < RB; x += 6) P.rect(x, y, 2, 1, v[0]); },
  kakel(P, v){ for(let y = 5; y < 20; y += 5) P.rect(0, y, RB, 1, v[0]); for(let y = 1; y < 20; y += 5) for(let x = (y % 2 ? 0 : 4); x < RB; x += 8) P.rect(x, y, 1, 4, v[0]); },
  moln(P, v){ for(const [x, y] of [[16, 9], [38, 7], [50, 14]]){ P.ellips(x, y, 4, 1, v[0]); P.ellips(x, y - 1, 2, 1, v[0]); } },
  slat(P, v){ P.rect(0, 2, RB, 1, v[0]); },
};
// Polarpaketets rum: isbaren i stället för kaffehörnan och bastun i stället för spat. Badtunnan och disken står på samma ställen.
const IS = [W, 0xc8e8f4, 0x90c0d8, 0x5c94b4];
const snofonster = (P, x, y, w, h) => { P.rect(x, y, w, h, T[1]); P.rect(x, y, w, 1, T[0]); P.rect(x + 1, y + 1, w - 2, h - 2, 0x2c3c68); P.rect(x + 1, y + 2, w - 2, 1, 0x7ce0a8); P.rect(x + 2, y + 3, w - 5, 1, 0x4ca89c); P.rect(x + 1, y + h - 3, w - 2, 2, W); P.rect(x + (w >> 1), y + 1, 1, h - 2, T[1]); };
const POLAR = {
  kaffe: { v: [0xe4f6fc, 0xbcdcec, 0x84b0cc], g: IS, t: 'kakel', r(P, u){
    for(let i = 0; i < 9; i++){ const h = 2 + (i * 5) % 4; P.rect(3 + i * 6, 1, 2, h, W); P.px(3 + i * 6, 1 + h, IS[1]); }
    skiva(P, 14, 12, 18, IS); flaskor(P, 15, 8, 3); kopp(P, 26, 10); disk(P, 5, 29, IS.slice(0, 3), IS);
    rund(P, 7, 9, 10, 10, IS); P.rect(9, 11, 5, 6, F.gul[1]); P.rect(10, 11, 3, 4, F.gul[0]); P.rect(8, 10, 1, 7, W); P.rect(22, 15, 3, 4, F.rod[1]); P.rect(22, 14, 3, 1, W); P.px(25, 16, F.rod[2]); P.rect(28, 13, 3, 6, HV[1]); P.rect(28, 13, 1, 6, W); P.px(29, 12, F.rod[1]);
    snofonster(P, 37, 5, 14, 11); stol(P, 38, 0, IS); P.rect(37, 24, 6, 2, W);
    if(u > 0) taklampa(P, 34, 5); if(u > 1){ boll(P, 20, 28, 0, 0, V); P.rect(7, 24, 25, 1, W); for(let x = 8; x < 32; x += 6) P.px(x, 27, W); } if(u > 2){ P.rect(6, 23, 27, 1, G[1]); P.rect(6, 29, 27, 1, G[1]); } if(u > 3){ bord(P, 43, 22, 8, V); kopp(P, 45, 20); stol(P, 50, 1, IS); } } },
  spa: { v: [0xf0c890, 0xd09a5c, 0x94602e], g: T, t: 'panel', r(P, u){
    snofonster(P, 14, 4, 17, 10); P.rect(4, 19, 28, 12, T[2]); for(let x = 4; x < 32; x += 4){ P.rect(x, 20, 1, 11, T[1]); P.rect(x + 3, 20, 1, 11, T[3]); } for(const y of [22, 28]){ P.rect(4, y, 28, 1, S[1]); P.rect(4, y + 1, 28, 1, S[3]); } P.rect(3, 19, 30, 1, T[0]); P.rect(5, 17, 26, 2, HV[1]); P.rect(5, 17, 26, 1, HV[0]); for(const [x, r] of [[9, 1], [16, 2], [25, 2]]) P.ellips(x, 16, r, 1, W);
    P.rect(43, 1, 3, 15, S[2]); P.rect(43, 1, 1, 15, S[1]); rund(P, 38, 17, 13, 14, S); P.rect(41, 22, 7, 5, K); P.rect(42, 23, 5, 3, F.rod[1]); P.rect(43, 24, 3, 2, F.gul[1]); P.px(44, 23, F.gul[0]); for(const [x, y] of [[39, 16], [42, 15], [45, 16], [48, 15]]) boll(P, x + 1, y, 1, 1, S);
    P.rect(34, 26, 3, 5, T[1]); P.rect(34, 26, 3, 1, T[0]); P.linje(35, 25, 37, 20, T[0]);
    if(u > 0){ P.rect(33, 8, 5, 1, T[3]); P.rect(33, 9, 2, 5, W); P.rect(36, 9, 2, 4, F.rod[1]); } if(u > 1){ kopp(P, 52, 27); P.rect(51, 29, 5, 1, T[0]); P.rect(53, 30, 1, 1, T[2]); } if(u > 2){ P.rect(3, 19, 30, 1, G[0]); P.rect(38, 17, 13, 1, G[1]); } if(u > 3){ for(let i = 0; i < 9; i++) P.px(5 + i * 5, 2 + i % 2, i % 2 ? F.gul[0] : W); P.rect(5, 6, 6, 1, T[0]); P.rect(7, 7, 2, 7, F.gras[2]); P.rect(6, 9, 4, 4, F.gras[1]); } } },
};
export const rumBild = (t, n, tropisk) => { const polar = tropisk === 'p' && POLAR[t], u = utseende(n), q = polar || RUM[t], k = `r:${t}:${u}:${tropisk === 'p' ? 'p' : tropisk ? 1 : 0}`; if(tropisk === 'p') tropisk = 0;
  return bild(k, RB, RH, (P) => {
    const v = q.v, g = q.g; P.rect(0, 0, RB, GOLV, v[1]);
    if(q.ute){   // öppet däck: himmel, moln, hav och räcke
      P.rect(0, 0, RB, 6, mix(v[1], v[2], .35)); P.rect(0, 11, RB, 4, v[0]); for(const [x, y] of [[20, 5], [42, 9]]){ P.ellips(x, y, 5, 1, W); P.ellips(x + 1, y - 1, 3, 1, W); }
      P.rect(0, 14, RB, 10, HV[1]); P.rect(0, 14, RB, 1, W); P.rect(0, 15, RB, 1, HV[0]); P.rect(0, 20, RB, 4, mix(HV[1], HV[2], .4)); for(let x = 2; x < RB; x += 9) P.rect(x + (x % 2), 17 + (x % 3), 4, 1, HV[0]);
      P.rect(0, 22, RB, 1, W); P.rect(0, 23, RB, 1, V[2]); P.rect(0, 26, RB, 1, V[1]); for(let x = 3; x < RB; x += 7){ P.rect(x, 22, 1, 7, V[0]); } P.rect(0, 27, RB, 2, mix(HV[1], HV[2], .4));
    } else {
      TAPET[q.t]?.(P, v, u); P.rect(0, 1, RB, 1, mix(v[1], v[2], .5));
      if(t !== 'observatorium'){ P.rect(0, 19, RB, 1, v[0]); P.rect(0, 20, RB, 1, v[2]); P.rect(0, 21, RB, 8, mix(v[1], v[2], .38)); for(let x = 1; x < RB; x += 9){ P.rect(x, 22, 7, 5, mix(v[1], v[2], .72)); P.rect(x + 1, 23, 6, 4, mix(v[1], v[2], .22)); } P.rect(0, 28, RB, 1, v[2]); }
      else { P.rect(0, 20, RB, 9, v[2]); P.rect(0, 20, RB, 1, v[0]); }
    }
    P.rect(0, 0, RB, 1, u >= 2 ? G[2] : v[2]); if(u >= 3) P.rect(0, 1, RB, 1, G[1]); if(u >= 4) for(let x = 2; x < RB; x += 6) P.px(x, 2, G[0]);
    // golvet: plank i två rader, eller schackrutor i balsalen
    P.rect(0, GOLV, RB, 5, g[1]); P.rect(0, GOLV, RB, 1, g[0]); P.rect(0, 31, RB, 1, mix(g[1], g[2], .6)); P.rect(0, 33, RB, 1, g[2]); for(let x = 5; x < RB; x += 11){ P.rect(x, 30, 1, 1, g[2]); P.rect(x + 5, 32, 1, 1, g[2]); }
    if(t === 'balsal') for(let y = 0; y < 2; y++) for(let x = 0; x < RB; x += 8) P.rect(x + y * 4, 30 + y * 2, 4, 2, mix(G[1], V[1], .4));
    if(q.g === GR) for(let x = 1; x < RB; x += 5) P.px(x, 30 + (x % 3), GR[0]);
    const Q = nyPix(RB, RH); q.r(Q, u, tropisk); if(tropisk && t === 'pool'){ palm(Q, 4, 11); palm(Q, 50, 8); } Q.kontur();
    for(let x = 0; x < RB; x++) if(Q.d[30 * RB + x] >= 0) for(let y = 31; y < 33; y++) P.px(x + y - 30, y, mul(g[1], .74));   // skuggan mot golvet
    pa(P, Q);
  }, false); };
export const morkt = (t) => !!RUM[t].m;
// tom plats: plankvägg under bygge, med ställning, färghink och ritning
export const tomPlats = () => bild('tom', RB, RH, (P) => {
  for(let y = 0; y < RH; y += 7) for(let x = -((y * 3) % 17), j = 0; x < RB; x += 28, j++) brada(P, x, y, 28, 7, [mix(T[0], T[1], .7), mix(T[1], T[2], .5 + .2 * hash(j, y)), T[2]], j + y);
  for(let y = 0; y < RH; y += 7) for(let x = 6; x < RB; x += 21) P.px(x, y + 3, T[3]);
  P.rect(0, 29, RB, 5, T[2]); P.rect(0, 29, RB, 1, T[0]); P.rect(0, 33, RB, 1, T[3]);
  const Q = nyPix(RB, RH); Q.rect(3, 2, 1, 29, S[1]); Q.rect(14, 2, 1, 29, S[2]); for(const y of [4, 14, 24]){ brada(Q, 2, y, 14, 2, T); } Q.linje(4, 13, 13, 6, S[1]); Q.linje(4, 23, 13, 16, S[2]);
  rund(Q, 43, 24, 8, 7, S); Q.rect(43, 24, 8, 2, R[1]); Q.rect(45, 26, 2, 2, R[1]); Q.linje(48, 23, 52, 17, T[1]); Q.rect(6, 27, 5, 4, G[1]); Q.rect(6, 27, 5, 1, G[0]);
  tavla(Q, 41, 5, 12, 9, B[1], [V[0], V[1], V[2]]); Q.rect(43, 11, 8, 1, W); Q.rect(45, 8, 4, 3, W); Q.rect(46, 9, 2, 1, B[1]); Q.kontur(); pa(P, Q);
}, false);
