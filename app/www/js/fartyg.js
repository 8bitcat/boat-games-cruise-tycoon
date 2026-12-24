// Fartyget: skrovet i spelarens färg, däcken i genomskärning, bryggan, skorstenen och varvet. Bredd 195 bildpunkter.
import { F, H, bild, boll, lada, mix, mul } from './pix.js';
const V = F.vitt, G = H.massing, T = F.tra, S = F.sten, K = H.kram;
export const FARG = { rod: H.skorst, bla: F.bla, gron: [0x9cdcb8, 0x4ca084, 0x34786a, 0x24544e], gul: [0xfff0a0, 0xf0c04c, 0xc89030, 0x8c5c20], lila: F.lila, korall: [0xffc0b0, 0xf4887c, 0xcc5c60, 0x903c4c], natt: H.natt };
export const SB = 195, SKROV = 34, DACK = 36, RX = (i) => 13 + i * 57;
// skrovet: 34 över vattnet och 12 under
export const skrov = (farg, klass) => bild(`skrov:${farg}:${Math.min(4, klass)}:${klass >= 9}`, SB, SKROV + 14, (P) => {
  const r = FARG[farg];
  for(let y = 0; y < SKROV + 12; y++){ const v = 3 + Math.round(y < 10 ? 0 : (y - 10) * .32), h = 193 - Math.round(y * .42), w = h - v;
    const c = y < 7 ? K[1] : y < 9 ? (klass >= 9 ? G[1] : V[0]) : y < SKROV - 3 ? r[1] : y < SKROV ? V[0] : r[3] ?? r[2];
    P.rect(v, y, w, 1, c); P.rect(v, y, 2, 1, mix(c, 0xffffff, .35)); P.rect(h - 5, y, 5, 1, mul(c, .84)); }
  P.rect(3, 0, 190, 1, K[0]); P.rect(3, 6, 188, 1, K[2]); P.rect(6, 10, 176, 1, r[0]); P.rect(9, SKROV - 5, 168, 2, r[2]);
  for(let x = 14; x < 180; x += 6) P.px(x, 3, K[3]);
  // maskinrummet i genomskärning
  P.rect(66, 13, 62, 18, H.natt[2]); P.rect(67, 14, 60, 16, 0x5a4438); P.rect(67, 26, 60, 4, T[3]); P.rect(67, 26, 60, 1, T[1]);
  lada(P, 71, 17, 13, 9, H.skorst); P.rect(73, 19, 5, 4, F.gul[1]); P.rect(74, 20, 3, 2, F.gul[0]); P.rect(76, 14, 3, 3, S[2]); P.rect(86, 15, 1, 11, S[1]); P.rect(86, 15, 22, 1, S[1]); lada(P, 110, 18, 14, 8, S); P.ellips(117, 21, 2, 2, V[0]); P.px(117, 20, F.rod[2]);
  // runda fönster och ankare
  for(const x of [20, 40, 52]){ P.ellips(x, 20, 4, 4, G[2]); P.ellips(x, 20, 3, 3, F.vatten[1]); P.rect(x - 2, 18, 2, 1, V[0]); }
  P.rect(172, 15, 2, 10, G[1]); P.rect(169, 17, 8, 1, G[1]); P.linje(168, 21, 172, 25, G[2]); P.linje(177, 21, 173, 25, G[2]);
  if(klass < 2){ for(const [x, y, w, h] of [[28, 24, 7, 3], [30, 27, 3, 3], [134, 12, 6, 2], [146, 26, 8, 3], [102, 9, 5, 2], [10, 14, 3, 5]]){ P.rect(x, y, w, h, 0x9c5a34); P.rect(x, y, w - 1, 1, 0xb87444); } }   // rosten på den lilla färjan
});
export const dorr = () => bild('dorr', 14, 22, (P) => { P.rect(1, 1, 12, 20, V[0]); P.rect(2, 2, 10, 19, 0x4a3428); P.rect(2, 2, 10, 2, 0x34241c); P.rect(3, 15, 8, 6, 0x7a5638); }, false);
// ett däck: ytterväggar och golv. Rummen läggs i de tre facken.
export const dack = (n, klass) => bild(`dack:${n}:${klass >= 5}:${klass >= 9}`, SB, DACK, (P) => {
  const b = n * 57 + 5; P.rect(10, 0, b, DACK, K[1]); P.rect(10, 0, 1, DACK, K[0]); P.rect(10 + b - 1, 0, 1, DACK, K[2]); P.rect(10, 34, b, 1, klass >= 9 ? G[1] : K[0]); P.rect(10, 35, b, 1, K[3]);
  for(const x of [11, 10 + b - 3]){ P.rect(x, 4, 2, 5, F.vatten[1]); P.rect(x, 4, 1, 5, F.vatten[0]); P.rect(x, 16, 2, 5, F.vatten[1]); }
}, false);
export const racke = (w) => bild('racke' + w, w, 11, (P) => { P.rect(1, 1, w - 2, 1, V[0]); P.rect(1, 5, w - 2, 1, V[1]); for(let x = 1; x < w; x += 7) P.rect(x, 1, 1, 9, V[1]); P.rect(1, 9, w - 2, 1, K[2]); if(w > 40){ P.ellips(Math.round(w / 2), 5, 3, 3, F.rod[1]); P.ellips(Math.round(w / 2), 5, 1, 1, V[0]); } });
export const brygga = (klass) => bild('brygga' + (klass >= 6) + (klass >= 9), 58, 40, (P) => {
  P.rect(2, 12, 52, 26, K[1]); P.rect(2, 12, 52, 1, K[0]); P.rect(2, 12, 1, 26, K[0]); P.rect(52, 12, 2, 26, K[2]); P.rect(0, 9, 57, 3, klass >= 9 ? G[1] : F.rod[1]); P.rect(0, 9, 57, 1, klass >= 9 ? G[0] : F.rod[0]);
  P.rect(16, 15, 36, 10, H.natt[1]); P.rect(17, 16, 34, 8, F.vatten[1]); P.rect(17, 16, 34, 2, F.vatten[0]); for(const x of [25, 34, 43]) P.rect(x, 15, 1, 10, V[1]); P.rect(5, 18, 8, 20, T[1]); P.rect(5, 18, 8, 1, T[0]); P.rect(7, 20, 4, 5, F.vatten[0]); P.px(11, 29, G[1]);
  P.ellips(36, 31, 4, 4, T[1]); P.ellips(36, 31, 2, 2, K[1]); P.rect(31, 31, 11, 1, T[2]); P.rect(36, 26, 1, 11, T[2]); P.rect(28, 1, 1, 8, S[2]); P.rect(24, 3, 9, 1, S[1]); boll(P, 28, 2, 1, 1, G); if(klass >= 6){ P.rect(46, 2, 1, 7, S[2]); P.ellips(46, 3, 3, 1, S[0]); }
});
export const skorsten = (farg, klass) => bild(`skorst:${farg}:${klass >= 9}`, 28, 36, (P) => { const r = FARG[farg === 'natt' ? 'rod' : farg]; for(let y = 3; y < 35; y++){ const x = 4 + Math.round((35 - y) * .1), c = y < 9 ? H.natt : y >= 16 && y < 22 ? V : r; P.rect(x, y, 18, 1, c[1]); P.rect(x, y, 3, 1, c[0]); P.rect(x + 14, y, 4, 1, c[2]); } P.rect(7, 3, 17, 1, H.natt[0]); P.rect(11, 17, 5, 3, klass >= 9 ? G[1] : H.hav[2]); P.rect(3, 33, 22, 2, K[2]); });
export const klocka = (guld) => bild('skeppsklocka' + guld, 14, 14, (P) => { const c = guld ? G : S; P.rect(6, 1, 2, 2, T[2]); P.ellips(7, 6, 3, 3, c[1]); P.rect(4, 6, 7, 4, c[1]); P.rect(3, 10, 9, 1, c[2]); P.rect(5, 4, 1, 5, c[0]); P.rect(6, 11, 2, 1, F.kontur); });
export const flaggor = () => bild('flaggor', 90, 26, (P) => { for(let i = 0; i < 88; i++){ const y = 2 + Math.round(18 * (i / 88) ** 1.0 + 3 * Math.sin(i / 88 * 3.14)); P.px(i, y, T[2]); if(i % 9 === 4){ const c = [F.rod, G, H.hav, V, F.lila][(i / 9 | 0) % 5]; P.rect(i, y + 1, 4, 2, c[1]); P.rect(i + 1, y + 3, 2, 1, c[1]); } } });
export const kaj = () => bild('kaj', 240, 130, (P) => { P.rect(0, 0, 240, 130, T[2]); for(let y = 0; y < 130; y += 7){ P.rect(0, y, 240, 6, y % 14 ? T[1] : mix(T[1], T[0], .3)); P.rect(0, y, 240, 1, T[0]); P.rect(0, y + 6, 240, 1, T[3]); for(let x = (y * 13) % 40; x < 240; x += 46) P.rect(x, y, 1, 6, T[3]); } P.rect(0, 0, 240, 2, T[0]); P.rect(0, 2, 240, 1, T[3]); }, false);
export const pollare = () => bild('pollare', 12, 14, (P) => { P.rect(3, 4, 6, 9, H.natt[1]); P.rect(3, 4, 2, 9, H.natt[0]); P.rect(1, 2, 10, 3, H.natt[1]); P.rect(1, 2, 10, 1, H.natt[0]); P.rect(2, 7, 8, 2, F.sand[1]); });
export const landgang = () => bild('landgang', 46, 26, (P) => { for(let i = 0; i < 42; i++){ const y = 7 + Math.round(i * .36); P.rect(1 + i, y, 1, 3, i % 5 ? T[1] : T[2]); P.px(1 + i, y, T[0]); if(i % 8 === 0) P.rect(1 + i, y - 6, 1, 6, V[1]); P.px(1 + i, y - 6, V[0]); } });
export const disken = () => bild('disken', 40, 34, (P) => { P.rect(2, 5, 1, 27, T[2]); P.rect(36, 5, 1, 27, T[2]); for(let i = 0; i < 9; i++){ P.rect(1 + i * 4, 1, 4, 6, i % 2 ? V[0] : H.hav[2]); P.rect(2 + i * 4, 7, 2, 1, i % 2 ? V[1] : H.hav[3]); } lada(P, 3, 20, 34, 12, T); P.rect(2, 18, 36, 2, T[0]); for(let x = 9; x < 36; x += 6) P.rect(x, 21, 1, 10, T[2]); P.rect(26, 14, 7, 4, H.hav[1]); P.rect(27, 13, 6, 1, V[0]); P.rect(16, 24, 9, 5, G[1]); P.rect(20, 25, 1, 3, G[3]); P.rect(18, 26, 5, 1, G[3]); });
export const stallning = () => bild('stallning', 14, 40, (P) => { for(let y = 1; y < 39; y += 9) P.rect(1, y, 12, 2, T[1]); P.rect(2, 1, 1, 38, S[2]); P.rect(11, 1, 1, 38, S[2]); for(let i = 0; i < 4; i++) P.linje(3, 9 + i * 9, 10, 3 + i * 9, S[1]); });
export const bubbla = (stor) => bild('bubbla' + stor, 24, 26, (P) => { const c = stor ? [0xffffff, 0xfff8ec, 0xe8d8b8] : [0xfff0a0, 0xffe48c, 0xe0b050]; P.rect(3, 1, 18, 19, c[1]); P.rect(2, 2, 20, 17, c[1]); P.rect(1, 4, 22, 13, c[1]); P.rect(3, 19, 18, 1, c[2]); P.rect(4, 1, 14, 1, c[0]); P.rect(10, 20, 5, 1, c[1]); P.rect(11, 21, 3, 1, c[1]); P.px(12, 22, c[1]); });
