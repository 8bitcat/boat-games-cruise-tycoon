// Fartyget: skrovet i spelarens färg, däcken i genomskärning, bryggan, skorstenen och kajen. Bredd 195 bildpunkter.
import { F, H, bild, boll, lada, rund, cyl, brada, mix, mul, hash } from './pix.js';
const V = F.vitt, G = H.massing, T = F.tra, S = F.sten, K = H.kram, N = H.natt;
export const FARG = { rod: H.skorst, bla: F.bla, gron: [0x9cdcb8, 0x4ca084, 0x34786a, 0x24544e], gul: [0xfff0a0, 0xf0c04c, 0xc89030, 0x8c5c20], lila: F.lila, korall: [0xffc0b0, 0xf4887c, 0xcc5c60, 0x903c4c], natt: H.natt, kanel: [0xd8a070, 0xa8683c, 0x7c4828, 0x542c18], gradde: [0xffffff, 0xf6e8d0, 0xd8c0a0, 0xa88c70], saffran: [0xffd890, 0xf0a030, 0xc87420, 0x8c4c18] };
export const SB = 195, SKROV = 34, DACK = 36, RX = (i) => 13 + i * 57;
const ventil = (P, x, y, r = 4) => { P.ellips(x, y, r, r, G[2]); P.ellips(x, y, r - 1, r - 1, F.vatten[2]); P.ellips(x - 1, y - 1, r - 2, r - 2, F.vatten[1]); P.rect(x - 2, y - 2, 2, 1, V[0]); P.px(x - 2, y - 1, V[0]); P.rect(x - 1, y - r, 3, 1, G[0]); P.rect(x - r, y - 1, 1, 2, G[0]); };
// skrovet: 34 över vattnet och 14 under. Relingen svänger upp mot fören, plåtarna har nitar och fogar.
export const skrov = (farg, klass) => bild(`skrov:${farg}:${Math.min(4, klass)}:${klass >= 9}`, SB, SKROV + 14, (P) => {
  const r = FARG[farg], guld = klass >= 9;
  for(let y = 0; y < SKROV + 12; y++){
    const v = 3 + (y < 8 ? 0 : Math.round(((y - 8) / 38) ** 1.4 * 14)), h = 193 - Math.round(y < 6 ? 0 : ((y - 6) / 40) ** .85 * 21), w = h - v;
    const q = y < 7 ? [K[0], K[1], K[2]] : y < 9 ? (guld ? G : V) : y < SKROV - 4 ? r : y < SKROV - 2 ? V : y < SKROV + 1 ? [r[1], r[2], r[3] ?? r[2]] : [r[2], r[3] ?? r[2], mul(r[3] ?? r[2], .8)];
    P.rect(v, y, w, 1, q[1]); P.rect(v, y, 3, 1, q[0]); P.rect(h - 17 + Math.round(y * .1), y, 17 - Math.round(y * .1), 1, mix(q[1], q[2], .5)); P.rect(h - 6, y, 6, 1, q[2]);
  }
  P.rect(3, 0, 190, 1, 0xffffff); P.rect(3, 6, 188, 1, K[2]); P.rect(6, 9, 176, 1, r[0]); P.rect(7, 25, 174, 2, mix(r[1], r[2], .6)); P.rect(7, 25, 172, 1, mix(r[1], r[0], .35));
  for(let x = 12; x < 184; x += 8){ P.rect(x, 2, 4, 2, K[2]); P.rect(x, 2, 4, 1, K[3]); }                      // spygatten i relingen
  for(const x of [33, 60, 135, 156]) P.rect(x, 11, 1, 13, mix(r[1], r[2], .55));                              // plåtfogar
  for(let x = 10; x < 180; x += 5) if(x < 62 || x > 132) P.px(x, 23, mix(r[1], r[2], .7));                     // nitar
  // maskinrummet i genomskärning
  rund(P, 64, 11, 66, 20, [G[2], G[2], G[3]]); P.rect(65, 12, 64, 18, 0x4c3a34); P.rect(65, 12, 64, 1, 0x34261f); for(let x = 69; x < 128; x += 9) P.rect(x, 13, 1, 13, 0x5c4840);
  P.rect(65, 26, 64, 4, T[3]); P.rect(65, 26, 64, 1, T[1]); for(let x = 70; x < 128; x += 7) P.rect(x, 27, 1, 3, T[4]);
  rund(P, 68, 15, 17, 11, H.skorst); P.rect(70, 17, 1, 7, H.skorst[0]); P.ellips(76, 20, 3, 3, N[2]); P.ellips(76, 20, 2, 2, F.gul[2]); P.rect(75, 20, 3, 2, F.gul[0]); P.px(83, 17, G[0]); P.px(83, 23, G[0]); P.rect(75, 12, 4, 3, S[2]); P.rect(75, 12, 1, 3, S[1]);
  P.rect(85, 14, 24, 2, G[2]); P.rect(85, 14, 24, 1, G[0]); P.rect(88, 16, 1, 4, G[2]); P.rect(87, 24, 24, 2, N[1]); P.rect(87, 24, 24, 1, N[0]);
  rund(P, 111, 16, 15, 10, S); P.ellips(116, 20, 3, 3, V[0]); P.linje(116, 20, 118, 18, F.rod[2]); P.rect(121, 18, 3, 2, F.gras[1]); P.rect(121, 21, 3, 1, F.rod[1]); P.rect(121, 23, 3, 1, G[1]);
  // runda fönster, ankarklys och ankare
  for(const x of [20, 40, 51]) ventil(P, x, 18, 4);
  P.ellips(173, 13, 3, 2, N[2]); P.ellips(173, 13, 2, 1, N[3]); P.rect(172, 14, 2, 10, G[1]); P.rect(172, 14, 1, 10, G[0]); P.rect(169, 17, 8, 1, G[1]); P.linje(167, 20, 171, 24, G[1]); P.linje(178, 20, 174, 24, G[2]); P.rect(171, 24, 4, 1, G[2]); P.px(167, 19, G[0]); P.px(178, 19, G[1]);
  if(guld) for(let x = 10; x < 182; x += 6) P.px(x, 7, G[0]);
  if(klass < 2){ for(const [x, y, w, h] of [[27, 23, 7, 3], [30, 26, 3, 3], [135, 11, 6, 2], [146, 25, 8, 3], [150, 28, 2, 3], [12, 13, 3, 5]]){ P.rect(x, y, w, h, 0x9c5a34); P.rect(x, y, w - 1, 1, 0xc08048); } rund(P, 140, 12, 9, 7, [r[0], mix(r[1], r[2], .35), r[2]]); for(const [a, b] of [[141, 13], [147, 13], [141, 17], [147, 17]]) P.px(a, b, r[2]); }   // rost och en lagad plåt på den lilla färjan
});
export const dorr = () => bild('dorr', 14, 22, (P) => { P.rect(1, 0, 12, 21, G[2]); P.rect(1, 0, 12, 1, G[0]); P.rect(2, 1, 10, 20, 0x4a3428); P.rect(2, 1, 10, 3, 0x34241c); P.rect(4, 6, 6, 1, G[1]); P.rect(5, 7, 4, 2, F.gul[0]); P.rect(3, 14, 8, 7, 0x8a5c38); P.rect(3, 14, 8, 1, 0xa87848); }, false);
// ett däck: ytterväggar med fönster och golv. Rummen läggs i de tre facken.
export const dack = (n, klass) => bild(`dack:${n}:${klass >= 5}:${klass >= 9}`, SB, DACK, (P) => {
  const b = n * 57 + 5, g = klass >= 9; P.rect(10, 0, b, DACK, K[1]); P.rect(10, 0, 1, DACK, 0xffffff); P.rect(10 + b - 1, 0, 1, DACK, K[3]); P.rect(10 + b - 2, 0, 1, DACK, K[2]);
  P.rect(9, 33, b + 2, 1, g ? G[0] : 0xffffff); P.rect(9, 34, b + 2, 1, g ? G[1] : K[1]); P.rect(9, 35, b + 2, 1, g ? G[3] : K[3]);
  for(const x of [11, 10 + b - 3]) for(const y of [6, 18]){ P.rect(x, y, 2, 7, F.vatten[2]); P.rect(x, y, 2, 3, F.vatten[0]); P.rect(x, y - 1, 2, 1, klass >= 5 ? G[1] : K[2]); }
}, false);
export const racke = (w) => bild('racke' + w, w, 11, (P) => { P.rect(1, 1, w - 2, 1, 0xffffff); P.rect(1, 2, w - 2, 1, V[2]); P.rect(1, 5, w - 2, 1, V[1]); for(let x = 1; x < w; x += 7){ P.rect(x, 1, 1, 9, V[1]); P.px(x, 1, G[1]); } P.rect(1, 9, w - 2, 1, K[2]); if(w > 40){ const m = Math.round(w / 2); P.ellips(m, 5, 3, 3, F.rod[1]); for(const [x, y] of [[0, -3], [0, 3], [-3, 0], [3, 0]]) P.px(m + x, 5 + y, V[0]); P.ellips(m, 5, 1, 1, H.hav[1]); } });
// bryggan. Fönstret ligger på x 17–51, y 16–24: där syns lotsen Berit.
export const brygga = (klass) => bild('brygga' + (klass >= 6) + (klass >= 9), 58, 40, (P) => {
  const g = klass >= 9, tk = g ? G : F.rod; P.rect(3, 12, 50, 26, K[1]); P.rect(3, 12, 1, 26, 0xffffff); P.rect(49, 12, 4, 26, K[2]); P.rect(52, 12, 1, 26, K[3]); P.rect(3, 12, 50, 1, K[2]);
  P.rect(2, 8, 53, 1, tk[0]); P.rect(1, 9, 55, 2, tk[1]); P.rect(1, 11, 55, 1, tk[2]); for(let x = 5; x < 54; x += 6) P.px(x, 10, tk[0]);
  P.rect(15, 14, 38, 12, N[2]); P.rect(15, 14, 38, 1, N[0]); P.rect(17, 16, 35, 8, F.vatten[1]); P.rect(17, 16, 35, 2, F.vatten[0]); P.rect(17, 23, 35, 1, F.vatten[2]); for(const x of [20, 31, 43]){ P.linje(x, 22, x + 4, 17, 0xe0f8fc); P.linje(x + 1, 22, x + 5, 17, 0xe0f8fc); } for(const x of [25, 34, 43]) P.rect(x, 15, 1, 10, V[1]);
  rund(P, 5, 17, 8, 21, T); P.rect(6, 19, 6, 6, G[2]); P.rect(7, 20, 4, 4, F.vatten[1]); P.px(7, 20, V[0]); P.rect(6, 28, 6, 1, T[2]); P.px(11, 31, G[0]);
  P.rect(15, 26, 38, 1, K[2]); P.ellips(36, 31, 4, 4, F.rod[1]); for(const [x, y] of [[36, 27], [36, 35], [32, 31], [40, 31]]) P.rect(x - 1, y, 2, 1, V[0]); P.ellips(36, 31, 2, 2, K[2]); P.ellips(36, 32, 1, 1, K[1]);      // livbojen
  rund(P, 19, 29, 8, 6, G); P.rect(21, 31, 4, 1, G[3]); P.rect(21, 33, 3, 1, G[3]); P.px(46, 30, F.gul[0]); P.rect(45, 31, 3, 3, F.gul[1]); P.rect(45, 34, 3, 1, G[3]);
  cyl(P, 27, 2, 2, 7, S); P.rect(23, 3, 10, 1, S[1]); P.rect(23, 3, 4, 1, S[0]); boll(P, 28, 1, 1, 1, G); P.rect(9, 5, 3, 3, F.gras[1]); P.px(9, 5, F.gras[0]); if(klass >= 6){ cyl(P, 45, 3, 2, 6, S); P.ellips(46, 3, 5, 1, V[0]); P.rect(42, 4, 9, 1, V[2]); }
});
export const skorsten = (farg, klass) => bild(`skorst:${farg}:${klass >= 9}`, 28, 36, (P) => { const r = FARG[farg === 'natt' ? 'rod' : farg], g = klass >= 9;
  for(let y = 3; y < 34; y++){ const x = 4 + Math.round((35 - y) * .1), c = y < 9 ? N : y === 9 || y === 24 ? (g ? G : V) : y > 13 && y < 22 ? V : r; P.rect(x, y, 18, 1, c[1]); P.rect(x + 1, y, 3, 1, c[0]); P.rect(x + 12, y, 6, 1, mix(c[1], c[2], .5)); P.rect(x + 15, y, 3, 1, c[2]); }
  P.rect(8, 2, 16, 1, N[1]); P.rect(9, 3, 13, 1, N[3]); P.ellips(15, 17, 3, 3, g ? G[1] : H.hav[2]); P.rect(15, 15, 1, 5, V[0]); P.rect(13, 18, 5, 1, V[0]); P.rect(14, 15, 3, 1, V[0]);   // ankaret i märket
  P.rect(2, 32, 23, 1, K[0]); P.rect(2, 33, 23, 2, K[2]); });
export const klocka = (guld) => bild('skeppsklocka' + guld, 14, 14, (P) => { const c = guld ? G : S; P.rect(6, 1, 2, 2, T[2]); P.rect(5, 3, 4, 1, c[1]); P.rect(4, 4, 6, 6, c[1]); P.rect(4, 4, 1, 5, c[0]); P.rect(5, 3, 2, 1, c[0]); P.rect(8, 4, 2, 6, c[2]); P.rect(3, 10, 8, 1, c[1]); P.rect(3, 11, 8, 1, c[2]); P.rect(6, 12, 2, 1, F.kontur); });
export const flaggor = () => bild('flaggor', 90, 26, (P) => { const yy = (i) => 2 + Math.round(18 * (i / 88) + 3 * Math.sin(i / 88 * 3.14)); for(let i = 0; i < 88; i++){ const y = yy(i); P.px(i, y, T[2]); if(i % 9 === 4){ const c = [F.rod, G, H.hav, V, F.lila][(i / 9 | 0) % 5]; P.rect(i, y + 1, 5, 2, c[1]); P.rect(i, y + 1, 2, 1, c[0]); P.rect(i + 1, y + 3, 3, 1, c[1]); P.px(i + 2, y + 4, c[2]); } } });
export const kaj = () => bild('kaj', 240, 130, (P) => {
  P.rect(0, 0, 240, 130, T[3]); for(let y = 5; y < 130; y += 8){ const o = (y * 13) % 46; for(let x = o - 46, j = 0; x < 240; x += 46, j++){ const m = hash(j, y, 3), r = m > .7 ? [T[0], mix(T[1], T[0], .28), T[2]] : m < .25 ? [mix(T[0], T[1], .5), mix(T[1], T[2], .35), T[2]] : T; brada(P, x, y, 45, 7, r, j); P.px(x + 1, y + 2, T[3]); P.px(x + 43, y + 2, T[3]); } }
  P.rect(0, 0, 240, 5, T[2]); P.rect(0, 0, 240, 1, T[0]); P.rect(0, 1, 240, 2, T[1]); P.rect(0, 5, 240, 1, T[4]); for(let x = 8; x < 240; x += 30){ P.rect(x, 1, 2, 3, N[1]); P.px(x, 1, N[0]); }
}, false);
export const pollare = () => bild('pollare', 12, 14, (P) => { cyl(P, 3, 4, 6, 9, N); rund(P, 1, 1, 10, 4, N); P.rect(2, 1, 5, 1, 0x8ca0b8); P.rect(2, 7, 8, 1, F.sand[0]); P.rect(2, 8, 8, 1, F.sand[2]); P.rect(2, 9, 8, 1, F.sand[1]); P.rect(2, 10, 8, 1, F.sand[3]); });
// sakerna på kajen: tunna, koffertar, repring och lykta
export const kajsak = (n) => bild('kajsak' + n, 24, 40, (P) => {
  if(n === 0){ cyl(P, 7, 26, 11, 13, T); P.rect(6, 28, 13, 9, T[1]); P.rect(7, 28, 2, 9, T[0]); P.rect(15, 28, 4, 9, T[2]); for(const y of [28, 35]) { P.rect(6, y, 13, 1, S[1]); P.rect(6, y + 1, 13, 1, S[3]); } P.rect(8, 25, 9, 1, T[0]); }
  else if(n === 1){ rund(P, 3, 30, 16, 9, F.jord); P.rect(6, 31, 1, 7, G[1]); P.rect(15, 31, 1, 7, G[1]); P.rect(9, 29, 4, 1, F.jord[3]); rund(P, 5, 22, 12, 7, H.hav); P.rect(5, 25, 12, 1, H.hav[2]); P.rect(9, 21, 4, 1, F.jord[3]); P.px(11, 25, G[0]); }
  else if(n === 2){ for(const [y, w] of [[36, 9], [33, 8], [30, 6]]){ P.ellips(12, y, w, 2, F.sand[2]); P.ellips(12, y - 1, w, 1, F.sand[0]); for(let x = -w + 1; x < w; x += 3) P.px(12 + x, y, F.sand[3]); } P.ellips(12, 29, 3, 1, T[3]); }
  else { P.rect(11, 12, 2, 26, N[1]); P.rect(11, 12, 1, 26, N[0]); rund(P, 8, 36, 8, 3, N); rund(P, 8, 3, 8, 9, [F.gul[0], F.gul[0], F.gul[1]]); P.rect(11, 5, 2, 5, 0xffffff); P.rect(7, 2, 10, 1, N[1]); P.rect(9, 1, 6, 1, N[0]); P.rect(8, 12, 8, 1, N[1]); P.rect(11, 3, 1, 9, N[1]); }
});
export const landgang = () => bild('landgang', 46, 26, (P) => { for(let i = 0; i < 42; i++){ const y = 8 + Math.round(i * .34); P.rect(1 + i, y, 1, 3, T[1]); P.px(1 + i, y, i % 4 ? T[0] : T[2]); P.px(1 + i, y + 2, T[3]); if(i % 8 === 0){ P.rect(1 + i, y - 7, 1, 7, V[1]); P.px(1 + i, y - 7, G[1]); } const s = Math.round(Math.sin((i % 8) / 8 * 3.14) * 1.4); if(i % 8) P.px(1 + i, y - 6 + s, F.rod[1]); } });
export const disken = () => bild('disken', 40, 34, (P) => {
  P.rect(3, 6, 2, 25, T[2]); P.rect(3, 6, 1, 25, T[1]); P.rect(35, 6, 2, 25, T[3]); P.rect(35, 6, 1, 25, T[2]);
  for(let i = 0; i < 9; i++){ const c = i % 2 ? V : [H.hav[1], H.hav[2], H.hav[3]]; P.rect(2 + i * 4, 1, 4, 6, c[1]); P.rect(2 + i * 4, 1, 4, 2, c[0]); P.rect(2 + i * 4, 6, 4, 1, c[2]); P.rect(3 + i * 4, 7, 2, 1, c[1]); } P.rect(2, 0, 36, 1, T[1]);
  P.rect(4, 20, 32, 12, T[1]); for(let x = 4; x < 36; x += 5){ P.rect(x, 20, 1, 12, T[0]); P.rect(x + 4, 20, 1, 12, T[2]); } P.rect(4, 31, 32, 1, T[3]); P.rect(2, 17, 36, 1, T[0]); P.rect(2, 18, 36, 1, T[1]); P.rect(2, 19, 36, 1, T[3]);
  rund(P, 25, 12, 9, 5, N); P.rect(26, 13, 5, 2, H.hav[0]); P.px(32, 13, F.rod[1]); boll(P, 8, 15, 2, 1, G); P.px(8, 13, G[0]); P.rect(6, 16, 5, 1, G[3]);                                  // kassan och bordsklockan
  rund(P, 14, 22, 12, 8, V); P.rect(19, 23, 2, 6, H.skorst[1]); P.rect(17, 26, 6, 1, H.skorst[1]); P.px(16, 25, H.skorst[1]); P.px(23, 25, H.skorst[1]); P.rect(18, 24, 4, 1, H.skorst[1]); });
export const stallning = () => bild('stallning', 14, 40, (P) => { P.rect(2, 1, 1, 38, S[1]); P.rect(11, 1, 1, 38, S[2]); for(let i = 0; i < 4; i++){ P.linje(3, 9 + i * 9, 10, 3 + i * 9, S[1]); P.linje(3, 3 + i * 9, 10, 9 + i * 9, S[2]); } for(let y = 1; y < 39; y += 9) brada(P, 1, y, 12, 2, T); });
export const bubbla = (stor) => bild('bubbla' + stor, 24, 26, (P) => { const c = stor ? [0xffffff, 0xfff8ec, 0xe8d8b8] : [0xfff8d0, 0xffe48c, 0xe0b050]; P.rect(4, 1, 16, 19, c[1]); P.rect(2, 3, 20, 15, c[1]); P.rect(3, 2, 18, 17, c[1]); P.rect(1, 5, 22, 11, c[1]); P.rect(4, 19, 16, 1, c[2]); P.rect(3, 18, 18, 1, c[2]); P.rect(4, 1, 13, 1, c[0]); P.rect(10, 20, 5, 1, c[1]); P.rect(11, 21, 3, 1, c[1]); P.px(12, 22, c[1]); });
// myntbubblan över ett rum: liten, så att rummet syns bakom
export const myntbubbla = () => bild('myntbubbla', 18, 20, (P) => { P.rect(4, 1, 10, 15, 0xfff8ec); P.rect(2, 2, 14, 13, 0xfff8ec); P.rect(1, 4, 16, 9, 0xfff8ec); P.rect(3, 15, 12, 1, V[2]); P.rect(7, 16, 4, 1, 0xfff8ec); P.rect(8, 17, 2, 1, V[2]); P.ellips(9, 8, 5, 5, G[2]); P.ellips(8, 7, 4, 4, G[1]); P.linje(5, 7, 8, 4, G[0]); P.linje(5, 8, 9, 4, G[0]); P.rect(9, 5, 1, 6, G[3]); P.rect(8, 5, 3, 1, G[3]); P.rect(7, 9, 5, 1, G[3]); });
// varvets modell: hela fartyget i halv storlek av ett rum per fack. nya = antal nya platser som lyser
export const modell = (farg, klass, platser, nya) => bild(`modell:${farg}:${klass}:${nya}`, 74, 92, (P) => {
  const r = FARG[farg], dn = Math.ceil(platser / 3), by = 72, sx = 26, topp = by - dn * 8;
  const rest = platser % 3, bx = 40; const ty = rest === 0 ? topp : topp + 8;
  cyl(P, sx, topp - 11, 9, 11, r); P.rect(sx, topp - 11, 9, 3, N[1]); P.rect(sx, topp - 11, 3, 3, N[0]); P.rect(sx, topp - 6, 9, 2, V[0]); if(klass >= 7){ cyl(P, sx - 13, topp - 10, 8, 10, r); P.rect(sx - 13, topp - 10, 8, 3, N[1]); }
  P.rect(bx + (rest === 2 && rest ? 7 : 0), ty - 9, 17, 9, K[1]); P.rect(bx + (rest === 2 ? 7 : 0), ty - 9, 1, 9, 0xffffff); P.rect(bx - 1 + (rest === 2 ? 7 : 0), ty - 10, 19, 2, F.rod[1]); P.rect(bx + 3 + (rest === 2 ? 7 : 0), ty - 6, 12, 3, F.vatten[1]); P.rect(bx + 3 + (rest === 2 ? 7 : 0), ty - 6, 12, 1, F.vatten[0]);
  const c = [[F.rod[1], K[1]], [H.hav[1], H.mint[0]], [G[1], H.rosa[0]], [F.gras[1], F.sand[0]], [F.lila[1], 0xf0dcf0]];
  for(let d = 0; d < dn; d++) for(let j = 0; j < 3 && d * 3 + j < platser; j++){ const i = d * 3 + j, x = 8 + j * 18, y = by - (d + 1) * 8, ny = i >= platser - nya, q = c[(i * 7 + d) % 5]; P.rect(x, y, 19, 8, 0xffffff); P.rect(x + 1, y + 1, 17, 6, ny ? 0xe0f4b0 : q[1]); P.rect(x + 1, y + 6, 17, 1, T[1]); if(ny){ P.rect(x + 8, y + 2, 2, 4, F.gras[2]); P.rect(x + 7, y + 3, 4, 2, F.gras[2]); } else { P.rect(x + 3, y + 4, 6, 2, q[0]); P.rect(x + 12, y + 3, 3, 3, T[2]); P.px(x + 13, y + 2, F.gul[0]); } P.rect(x, y + 7, 19, 1, K[3]); }
  for(let y = 0; y < 11; y++){ const a = 2 + Math.round((y / 10) ** 1.5 * 5), b = 72 - Math.round(y * .7), q = y < 2 ? K : y === 2 ? V : y < 9 ? r : V; P.rect(a, by + y, b - a, 1, q[1]); P.rect(a, by + y, 2, 1, q[0]); P.rect(b - 6, by + y, 6, 1, q[2]); }
  for(let x = 12; x < 58; x += 7){ P.rect(x, by + 4, 3, 3, G[2]); P.px(x + 1, by + 5, F.vatten[0]); }
});
// ett litet fartyg i skrovfärgen, till färgvalet i varvet
export const batprov = (farg) => bild('batprov:' + farg, 38, 25, (P) => { const c = FARG[farg]; P.rect(15, 1, 6, 7, c[1]); P.rect(15, 1, 2, 7, c[0]); P.rect(19, 1, 2, 7, c[2]); P.rect(15, 1, 6, 2, N[2]); P.rect(9, 7, 20, 4, V[0]); P.rect(9, 10, 20, 1, V[2]); P.rect(5, 11, 28, 4, V[0]); P.rect(5, 14, 28, 1, V[2]); for(let x = 11; x < 27; x += 4) P.rect(x, 8, 2, 2, F.vatten[1]); for(let x = 8; x < 31; x += 4) P.rect(x, 12, 2, 1, G[1]); for(let j = 0; j < 8; j++){ const a = 1 + Math.round(j * .6), b = 36 - Math.round(j * 1.1); P.rect(a, 15 + j, b - a, 1, j === 0 ? c[0] : j > 5 ? c[2] : c[1]); P.rect(b - 7, 16 + j, 6, 1, c[2]); } P.rect(2, 16, 26, 1, V[0]); P.rect(31, 17, 1, 3, G[1]); P.rect(30, 18, 3, 1, G[1]); });
