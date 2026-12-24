// Ikonerna: 18×18 bildpunkter med en punkts marginal för konturen.
import { F, H, bild, boll, lada, blad, mix } from './pix.js';
const V = H.vitt || F.vitt, G = H.massing, T = F.tra;
const stj = (P, cx, cy, s, r) => { const rad = s > 5 ? [[0, 1], [0, 1], [1, 3], [2, 5], [7, 15], [5, 11], [4, 9], [4, 9], [5, 11], [4, 9]] : null;
  if(!rad){ P.px(cx, cy - 2, r[0]); P.rect(cx - 2, cy - 1, 5, 1, r[1]); P.rect(cx - 1, cy, 3, 1, r[1]); P.px(cx - 1, cy + 1, r[2]); P.px(cx + 1, cy + 1, r[2]); return; }
  const b = [1, 1, 3, 3, 13, 11, 9, 7, 7, 9, 9, 4]; b.forEach((w, j) => { const y = cy - 6 + j; if(j === 11){ P.rect(cx - 5, y, 3, 1, r[2]); P.rect(cx + 3, y, 3, 1, r[2]); return; } if(j >= 9 && j < 11){ P.rect(cx - (w >> 1), y, 4, 1, r[1]); P.rect(cx + 1, y, 4, 1, r[2]); if(j === 9) P.rect(cx - 1, y, 3, 1, r[1]); return; } P.rect(cx - (w >> 1), y, w, 1, r[1]); P.px(cx + (w >> 1), y, r[2]); });
  P.rect(cx - 5, cy - 2, 4, 1, r[0]); P.px(cx, cy - 5, r[0]); P.px(cx - 1, cy - 3, r[0]); P.px(cx - 2, cy, r[0]); };
export const hjarta = (P, x, y, r) => { P.rect(x + 1, y, 3, 1, r[1]); P.rect(x + 6, y, 3, 1, r[1]); P.rect(x, y + 1, 10, 3, r[1]); P.rect(x + 1, y + 4, 8, 1, r[1]); P.rect(x + 2, y + 5, 6, 1, r[2]); P.rect(x + 3, y + 6, 4, 1, r[2]); P.rect(x + 4, y + 7, 2, 1, r[2]); P.rect(x + 1, y + 1, 2, 2, r[0]); };
const R = {
  mynt(P){ P.ellips(9, 9, 7, 7, G[2]); P.ellips(8, 8, 6, 6, G[1]); P.ellips(9, 9, 5, 5, G[1]); P.linje(4, 7, 7, 4, G[0]); P.linje(4, 8, 8, 4, G[0]); P.rect(8, 6, 2, 7, G[3]); P.rect(6, 10, 6, 1, G[3]); P.px(6, 9, G[3]); P.px(11, 9, G[3]); P.rect(7, 5, 4, 1, G[3]); },   // ett litet ankare på myntet
  parla(P){ P.ellips(9, 9, 7, 7, 0xc8b0c8); P.ellips(8, 8, 6, 6, 0xf0dce4); P.ellips(7, 7, 4, 4, 0xfff4f0); P.rect(5, 5, 3, 2, 0xffffff); P.px(12, 12, 0xa8d8dc); P.px(11, 13, 0xa8d8dc); },
  stjarna(P){ stj(P, 8, 8, 7, G); },
  bygg(P){ lada(P, 9, 3, 6, 5, F.sten); P.rect(3, 4, 6, 3, F.sten[2]); P.rect(3, 4, 6, 1, F.sten[0]); for(let i = 0; i < 9; i++){ P.rect(9 - i * .75, 7 + i, 3, 1, T[1]); P.px(9 - i * .75, 7 + i, T[0]); P.px(11 - i * .75, 7 + i, T[3]); } },
  personal(P){ boll(P, 8, 10, 5, 4, [0xffe0c0, 0xf4c098, 0xd8986e]); lada(P, 3, 3, 11, 4, F.vitt); P.rect(3, 6, 11, 1, H.natt[2]); P.rect(2, 7, 13, 1, H.natt[3]); P.px(8, 4, G[1]); P.px(8, 5, G[1]); P.rect(6, 10, 1, 2, F.kontur); P.rect(10, 10, 1, 2, F.kontur); P.rect(3, 14, 11, 2, H.natt[1]); P.rect(7, 14, 3, 2, V[0]); },
  karta(P){ P.rect(2, 4, 13, 10, F.papper[1]); P.rect(6, 3, 4, 10, F.papper[0]); P.rect(6, 13, 4, 1, F.papper[3]); P.rect(5, 4, 1, 10, F.papper[3]); P.rect(10, 4, 1, 10, F.papper[3]); P.rect(2, 11, 3, 3, H.hav[1]); P.rect(11, 4, 4, 4, H.hav[1]); P.px(4, 7, F.rod[2]); P.px(7, 9, F.rod[2]); P.px(9, 7, F.rod[2]); P.linje(11, 9, 13, 11, F.rod[2]); P.linje(13, 9, 11, 11, F.rod[2]); },
  butik(P){ lada(P, 3, 8, 12, 7, F.papper); for(let i = 0; i < 6; i++){ P.rect(2 + i * 2 + (i ? 0 : 0), 3, 2, 5, i % 2 ? V[0] : H.skorst[1]); P.px(2 + i * 2, 8, i % 2 ? V[1] : H.skorst[2]); P.px(3 + i * 2, 8, i % 2 ? V[2] : H.skorst[2]); } P.rect(2, 3, 12, 1, T[1]); P.rect(5, 10, 4, 5, T[2]); P.rect(11, 10, 3, 3, H.hav[0]); },
  hytt(P){ lada(P, 2, 6, 14, 9, T); P.rect(4, 8, 5, 5, G[1]); P.rect(4, 8, 5, 1, G[0]); P.rect(11, 9, 3, 6, T[3]); P.rect(2, 4, 14, 2, V[1]); P.rect(2, 3, 14, 1, V[0]); P.px(12, 12, G[0]); },
  hylla(P){ P.rect(2, 2, 14, 14, T[3]); P.rect(3, 3, 12, 5, T[4]); P.rect(3, 9, 12, 5, T[4]); P.rect(2, 8, 14, 1, T[1]); P.rect(2, 14, 14, 1, T[1]); P.rect(2, 2, 14, 1, T[0]); boll(P, 5, 6, 1, 1, H.hav); P.rect(8, 4, 2, 4, F.rod[1]); P.px(8, 4, F.rod[0]); P.rect(12, 5, 2, 3, G[1]); P.rect(4, 11, 3, 3, V[1]); boll(P, 10, 12, 1, 1, F.lila); P.rect(12, 10, 2, 4, F.gras[1]); },
  kugge(P){ const c = F.sten; for(const [x, y] of [[8, 2], [8, 14], [2, 8], [14, 8], [4, 4], [12, 4], [4, 12], [12, 12]]) P.rect(x, y, 2, 2, c[2]); P.ellips(9, 9, 5, 5, c[1]); P.linje(5, 7, 7, 5, c[0]); P.ellips(9, 9, 2, 2, c[4]); },
  gava(P){ lada(P, 3, 8, 12, 7, F.rod); lada(P, 2, 5, 14, 3, F.rod); P.rect(8, 5, 2, 10, G[1]); P.px(8, 5, G[0]); P.rect(5, 2, 3, 2, G[1]); P.rect(10, 2, 3, 2, G[1]); P.rect(7, 4, 4, 1, G[2]); },
  flaska(P){ for(let i = 0; i < 9; i++) P.rect(3 + i, 13 - i, 4, 3, H.hav[1]); P.rect(3, 12, 1, 3, H.hav[0]); P.linje(4, 11, 9, 6, H.hav[0]); P.rect(12, 3, 3, 3, H.hav[2]); P.rect(14, 2, 2, 2, T[1]); P.rect(6, 9, 4, 4, F.papper[0]); P.rect(7, 11, 3, 1, F.rod[2]); },
  hatt(P){ lada(P, 5, 2, 8, 9, H.natt); P.rect(5, 9, 8, 2, F.rod[1]); P.rect(2, 11, 14, 2, H.natt[1]); P.rect(2, 11, 14, 1, H.natt[0]); stj(P, 9, 6, 3, G); },
  las(P){ P.rect(5, 3, 8, 2, F.sten[1]); P.rect(4, 5, 2, 4, F.sten[1]); P.rect(12, 5, 2, 4, F.sten[2]); lada(P, 3, 8, 12, 8, G); P.rect(8, 10, 2, 4, G[3]); },
  bock(P){ P.linje(3, 9, 7, 13, F.gras[1]); P.linje(3, 8, 7, 12, F.gras[0]); P.linje(3, 10, 7, 14, F.gras[2]); P.linje(7, 13, 14, 4, F.gras[1]); P.linje(7, 12, 14, 3, F.gras[0]); P.linje(8, 14, 15, 5, F.gras[2]); },
  kryss(P){ for(const d of [0, 1]){ P.linje(4 + d, 4, 13 + d, 13, d ? V[2] : V[0]); P.linje(13 + d, 4, 4 + d, 13, d ? V[2] : V[0]); } },
  klocka(P){ P.ellips(9, 9, 7, 7, G[2]); P.ellips(8, 8, 6, 6, G[1]); P.ellips(9, 9, 5, 5, V[0]); P.rect(9, 5, 1, 5, F.kontur); P.rect(9, 9, 4, 1, F.rod[2]); },
  vissla(P){ lada(P, 6, 4, 6, 9, G); P.rect(5, 3, 8, 2, G[0]); P.rect(7, 8, 4, 2, G[3]); P.rect(8, 13, 2, 3, G[2]); P.rect(12, 9, 4, 1, F.rod[1]); P.rect(15, 10, 1, 4, F.rod[2]); for(const [x, y] of [[3, 2], [2, 4], [14, 1], [15, 3]]) P.px(x, y, V[0]); },
  fart(P){ for(const d of [0, 6]){ P.linje(3 + d, 4, 7 + d, 8, G[0]); P.linje(3 + d, 5, 7 + d, 9, G[1]); P.linje(3 + d, 12, 7 + d, 8, G[1]); P.linje(3 + d, 13, 7 + d, 9, G[2]); } },
  hjarta(P){ hjarta(P, 4, 5, F.rod); },
  van(P){ boll(P, 6, 7, 3, 3, F.hud[0]); boll(P, 12, 7, 3, 3, F.hud[2]); P.rect(3, 3, 6, 2, F.rod[1]); P.rect(10, 3, 5, 2, F.jord[3]); lada(P, 2, 11, 7, 5, H.hav); lada(P, 10, 11, 6, 5, G); },
  spel(P){ lada(P, 2, 6, 14, 8, F.lila); P.rect(4, 9, 5, 1, V[0]); P.rect(6, 7, 1, 5, V[0]); P.px(12, 8, F.rod[1]); P.px(13, 10, G[1]); P.px(11, 10, F.gras[0]); },
  dela(P){ P.linje(5, 9, 13, 4, V[2]); P.linje(5, 9, 13, 14, V[2]); boll(P, 5, 9, 2, 2, H.hav); boll(P, 13, 4, 2, 2, H.hav); boll(P, 13, 14, 2, 2, H.hav); },
  not(P){ P.rect(6, 3, 1, 10, H.natt[2]); P.rect(13, 2, 1, 10, H.natt[2]); P.rect(6, 2, 8, 2, H.natt[1]); boll(P, 5, 13, 2, 1, H.natt); boll(P, 12, 12, 2, 1, H.natt); },
  ljud(P){ P.rect(3, 7, 3, 5, F.sten[1]); P.linje(6, 6, 9, 3, F.sten[0]); for(let i = 0; i < 4; i++) P.rect(6 + i, 6 - i, 1, 7 + i * 2, F.sten[1]); P.rect(11, 7, 1, 5, G[1]); P.rect(13, 5, 1, 9, G[1]); },
  skaka(P){ lada(P, 6, 2, 7, 14, H.natt); P.rect(7, 4, 5, 9, H.hav[1]); P.rect(3, 6, 1, 6, G[1]); P.rect(15, 6, 1, 6, G[1]); },
  notis(P){ P.ellips(9, 8, 4, 4, G[1]); P.rect(5, 8, 9, 4, G[1]); P.rect(4, 12, 11, 2, G[2]); P.rect(6, 6, 2, 5, G[0]); P.rect(8, 14, 3, 2, G[3]); P.rect(8, 2, 2, 2, G[2]); },
  bok(P){ lada(P, 3, 2, 12, 14, H.hav); P.rect(13, 3, 2, 12, V[1]); P.rect(5, 5, 6, 3, V[0]); P.rect(4, 2, 1, 14, H.hav[3]); },
  glob(P){ boll(P, 9, 9, 6, 6, F.bla); P.rect(6, 5, 4, 3, F.gras[1]); P.rect(5, 6, 3, 4, F.gras[1]); P.rect(10, 9, 4, 4, F.gras[2]); },
  brev(P){ lada(P, 2, 4, 14, 10, F.papper); P.linje(2, 4, 9, 10, F.papper[4]); P.linje(15, 4, 9, 10, F.papper[4]); },
  frank(P){ P.rect(3, 2, 12, 3, H.skorst[1]); P.rect(3, 5, 12, 9, V[0]); P.rect(5, 7, 8, 1, F.sten[2]); P.rect(5, 9, 8, 1, F.sten[2]); P.rect(5, 11, 5, 1, F.sten[2]); },
  tillbaka(P){ P.linje(10, 3, 4, 9, V[0]); P.linje(4, 9, 10, 15, V[1]); P.linje(11, 3, 5, 9, V[0]); P.linje(5, 9, 11, 15, V[2]); },
  plus(P){ P.rect(7, 3, 4, 12, F.gras[1]); P.rect(3, 7, 12, 4, F.gras[1]); P.rect(7, 3, 3, 1, F.gras[0]); P.rect(3, 7, 4, 1, F.gras[0]); P.rect(11, 10, 4, 1, F.gras[3]); P.rect(7, 14, 4, 1, F.gras[3]); },
  upp(P){ for(let i = 0; i < 6; i++) P.rect(8 - i, 3 + i, 2 + i * 2, 1, i < 2 ? F.gras[0] : F.gras[1]); P.rect(6, 9, 6, 6, F.gras[1]); P.rect(11, 9, 1, 6, F.gras[3]); P.rect(6, 14, 6, 1, F.gras[3]); },
  flytta(P){ P.rect(4, 8, 10, 2, F.bla[1]); P.linje(3, 8, 6, 5, F.bla[0]); P.linje(3, 9, 6, 12, F.bla[2]); P.linje(14, 8, 11, 5, F.bla[0]); P.linje(14, 9, 11, 12, F.bla[2]); },
  varv(P){ P.rect(2, 10, 14, 3, H.skorst[1]); P.rect(3, 13, 12, 2, H.skorst[2]); P.rect(4, 6, 10, 4, V[1]); P.rect(4, 6, 10, 1, V[0]); P.rect(6, 7, 2, 2, H.hav[2]); P.rect(10, 7, 2, 2, H.hav[2]); P.rect(8, 2, 3, 4, H.skorst[1]); P.rect(8, 2, 3, 1, H.natt[2]); },
  farg(P){ P.rect(4, 8, 8, 8, F.sten[1]); P.rect(4, 8, 2, 8, F.sten[0]); P.rect(4, 8, 8, 2, H.skorst[1]); P.rect(6, 10, 2, 3, H.skorst[1]); P.linje(10, 7, 14, 2, T[1]); P.linje(11, 7, 15, 2, T[3]); },
  onska(P){ P.ellips(9, 7, 6, 5, V[0]); P.rect(6, 12, 3, 3, V[0]); hjarta(P, 4, 4, F.rod); },
  // ---- köpen ----
  kista(P){ lada(P, 2, 8, 14, 7, T); P.ellips(9, 7, 7, 4, T[1]); P.rect(2, 8, 14, 1, T[3]); P.rect(4, 4, 1, 11, G[1]); P.rect(13, 4, 1, 11, G[2]); P.rect(8, 7, 2, 4, G[1]); P.px(8, 7, G[0]); P.rect(3, 5, 6, 1, T[0]); },
  krona(P){ P.rect(3, 12, 12, 3, G[1]); P.rect(3, 14, 12, 1, G[2]); for(const x of [3, 8, 13]){ P.rect(x, 5, 2, 7, G[1]); P.px(x, 4, G[0]); } P.rect(5, 9, 3, 3, G[1]); P.rect(10, 9, 3, 3, G[1]); P.px(9, 13, F.rod[1]); P.px(5, 13, H.hav[1]); P.px(12, 13, H.hav[1]); },
  parlpase(P){ boll(P, 9, 11, 6, 5, F.lila); P.rect(6, 5, 6, 2, F.lila[2]); P.rect(5, 3, 8, 2, F.lila[1]); P.rect(6, 6, 6, 1, G[1]); boll(P, 9, 11, 2, 2, [0xffffff, 0xf0dce4, 0xc8b0c8]); },
  parlskatt(P){ lada(P, 2, 9, 14, 6, T); P.rect(2, 3, 14, 3, T[2]); P.rect(3, 2, 12, 1, T[1]); for(const [x, y] of [[4, 8], [7, 7], [10, 7], [13, 8], [6, 9], [9, 9], [12, 9]]) boll(P, x, y, 1, 1, [0xffffff, 0xf0dce4, 0xc8b0c8]); P.rect(8, 11, 2, 2, G[1]); },
  // ---- inredningen ----
  vaxt(P){ lada(P, 6, 11, 6, 5, F.tak); blad(P, 9, 10, -5, -4); blad(P, 9, 10, 5, -5); blad(P, 9, 9, -2, -6); blad(P, 9, 9, 3, -6); },
  lampa(P){ P.rect(8, 8, 2, 7, G[1]); P.rect(6, 14, 6, 2, G[2]); P.rect(5, 6, 8, 2, F.gul[1]); P.rect(6, 4, 6, 2, F.gul[0]); P.rect(7, 2, 4, 2, F.gul[0]); },
  tavla(P){ lada(P, 2, 3, 14, 11, G); P.rect(4, 5, 10, 7, H.hav[0]); P.rect(4, 9, 10, 3, H.hav[2]); P.rect(7, 8, 5, 2, V[0]); P.rect(9, 5, 1, 3, V[0]); },
  matta(P){ for(let i = 0; i < 7; i++) P.rect(2 + i * 2, 10, 2, 5, i % 2 ? V[0] : H.skorst[1]); P.rect(2, 14, 14, 1, H.skorst[2]); P.rect(2, 10, 14, 1, H.skorst[0]); },
  vimpel(P){ P.linje(1, 4, 9, 7, T[2]); P.linje(9, 7, 16, 4, T[2]); [[2, 5, F.rod], [6, 7, G], [10, 7, F.gras], [14, 5, F.bla]].forEach(([x, y, r]) => { P.rect(x - 1, y, 4, 2, r[1]); P.rect(x, y + 2, 2, 2, r[1]); P.px(x, y + 4, r[2]); }); },
  blommor(P){ lada(P, 2, 11, 14, 4, T); [[4, F.rod], [7, G], [10, F.lila], [13, F.rod]].forEach(([x, r]) => { P.rect(x, 8, 1, 3, F.gras[2]); P.rect(x - 1, 6, 3, 3, r[1]); P.px(x, 7, F.gul[0]); }); },
  klocka2(P){ lada(P, 5, 1, 8, 15, T); P.ellips(9, 5, 2, 2, V[0]); P.px(9, 4, F.kontur); P.px(10, 5, F.kontur); P.rect(7, 9, 4, 5, T[4]); P.px(9, 12, G[1]); P.rect(9, 9, 1, 3, G[2]); },
  ankare(P){ P.rect(8, 4, 2, 11, G[1]); P.ellips(9, 3, 2, 2, G[1]); P.px(9, 3, G[3]); P.rect(5, 6, 8, 2, G[1]); P.linje(3, 10, 8, 15, G[2]); P.linje(14, 10, 9, 15, G[2]); P.linje(3, 9, 8, 14, G[1]); P.linje(14, 9, 9, 14, G[1]); P.rect(8, 4, 1, 8, G[0]); },
  akvariet(P){ P.ellips(9, 9, 6, 6, H.hav[1]); P.rect(5, 3, 8, 1, V[0]); P.rect(5, 5, 2, 3, H.hav[0]); P.rect(5, 13, 8, 2, F.sand[1]); P.rect(8, 8, 4, 3, F.gul[2]); P.px(12, 9, F.gul[1]); P.px(7, 8, F.gul[1]); P.px(7, 10, F.gul[1]); P.px(11, 9, F.kontur); },
  jukebox(P){ P.ellips(9, 7, 6, 5, F.rod[1]); lada(P, 3, 7, 12, 9, F.rod); P.ellips(9, 6, 4, 3, F.gul[1]); P.rect(5, 7, 8, 2, H.hav[1]); P.rect(5, 11, 8, 4, T[4]); P.rect(6, 12, 1, 2, G[1]); P.rect(8, 12, 1, 2, G[1]); P.rect(10, 12, 1, 2, G[1]); },
  globen(P){ boll(P, 9, 7, 5, 5, H.hav); P.rect(6, 4, 4, 3, F.sand[1]); P.rect(9, 8, 3, 3, F.sand[2]); P.rect(8, 13, 2, 2, G[2]); P.rect(5, 15, 8, 1, T[2]); P.linje(14, 3, 15, 9, G[1]); },
  tronstol(P){ lada(P, 4, 1, 10, 9, F.rod); P.rect(4, 0, 10, 1, G[1]); lada(P, 3, 9, 12, 4, F.rod); P.rect(2, 7, 2, 6, G[1]); P.rect(14, 7, 2, 6, G[2]); P.rect(3, 13, 2, 3, T[2]); P.rect(13, 13, 2, 3, T[3]); P.px(9, 4, G[1]); },
  t_palm(P){ for(let i = 0; i < 9; i++) P.rect(8 + (i > 4 ? 0 : 1), 7 + i, 2, 1, i % 2 ? T[1] : T[2]); for(const [dx, dy] of [[-6, 2], [-5, -2], [6, 2], [5, -2], [-1, -4]]) blad(P, 9, 6, dx, dy); P.px(8, 7, T[3]); P.px(11, 7, T[3]); },
  t_ananas(P){ P.ellips(9, 10, 4, 5, G[1]); for(let y = 6; y < 15; y += 2) for(let x = 6; x < 13; x += 2) P.px(x + (y & 2 ? 1 : 0), y, G[2]); blad(P, 9, 5, -3, -3); blad(P, 9, 5, 3, -3); P.rect(9, 1, 1, 4, F.gras[1]); },
  t_papegoja(P){ P.ellips(9, 7, 3, 4, F.rod[1]); P.rect(8, 10, 3, 5, F.bla[1]); P.rect(10, 6, 2, 5, G[1]); P.rect(5, 5, 2, 2, G[2]); P.px(8, 5, V[0]); P.px(8, 4, F.kontur); P.rect(4, 13, 11, 1, T[1]); },
  t_fackla(P){ P.rect(8, 8, 2, 8, T[1]); P.rect(6, 7, 6, 2, T[3]); P.ellips(9, 4, 2, 3, F.gul[2]); P.rect(8, 3, 2, 3, F.gul[0]); P.px(9, 0, F.rod[1]); },
  t_mask(P){ P.ellips(9, 9, 5, 7, T[1]); P.rect(5, 5, 9, 1, F.rod[1]); P.rect(6, 7, 2, 2, F.kontur); P.rect(10, 7, 2, 2, F.kontur); P.rect(6, 12, 6, 2, V[0]); P.rect(8, 9, 2, 2, T[3]); P.px(8, 3, G[1]); },
  t_kokos(P){ boll(P, 6, 12, 3, 3, F.jord.slice(2)); boll(P, 12, 12, 3, 3, F.jord.slice(2)); boll(P, 9, 8, 3, 3, F.jord.slice(1)); P.px(8, 7, F.jord[4]); P.px(10, 7, F.jord[4]); },
  t_surf(P){ P.ellips(9, 9, 3, 7, H.hav[1]); P.rect(9, 2, 1, 14, V[0]); P.rect(6, 7, 7, 2, F.rod[1]); },
  t_hibiskus(P){ for(const [x, y] of [[9, 4], [5, 7], [13, 7], [6, 12], [12, 12]]) P.ellips(x, y, 2, 2, F.rod[1]); for(const [x, y] of [[8, 3], [4, 6], [12, 6]]) P.px(x, y, F.rod[0]); P.ellips(9, 9, 2, 2, F.rod[2]); P.rect(9, 8, 1, 4, F.gul[1]); },
  t_trumma(P){ lada(P, 4, 5, 10, 10, F.tak); P.ellips(9, 5, 5, 2, V[1]); for(let i = 0; i < 5; i++) P.linje(4 + i * 2, 8, 5 + i * 2, 13, G[1]); P.rect(4, 14, 10, 1, F.tak[3]); },
  t_flamingo(P){ P.ellips(9, 9, 4, 2, H.rosa[1]); P.rect(5, 4, 1, 5, H.rosa[1]); P.rect(5, 3, 3, 2, H.rosa[1]); P.px(8, 4, F.kontur); P.rect(9, 11, 1, 5, H.rosa[2]); P.rect(11, 11, 1, 3, H.rosa[2]); P.rect(9, 13, 3, 1, H.rosa[2]); P.rect(7, 8, 3, 1, H.rosa[0]); },
  t_snacka(P){ P.ellips(9, 8, 6, 5, H.rosa[1]); for(let i = -2; i < 3; i++) P.linje(9, 14, 9 + i * 2.5, 4, i % 2 ? H.rosa[2] : H.rosa[0]); P.rect(7, 13, 4, 2, H.rosa[2]); },
  t_hangmatta(P){ P.rect(2, 3, 2, 13, T[2]); P.rect(14, 3, 2, 13, T[2]); for(let i = 0; i < 11; i++){ const y = 7 + Math.round(4 * Math.sin(Math.PI * i / 10)); P.rect(4 + i * .95, y, 1, 3, i % 3 ? F.rod[1] : G[1]); } },
  m1(P){ boll(P, 9, 12, 4, 3, V); boll(P, 9, 6, 3, 3, V); P.rect(6, 1, 6, 3, H.natt[1]); P.px(8, 6, F.kontur); P.px(10, 6, F.kontur); P.px(9, 7, F.gul[2]); P.rect(6, 9, 7, 1, F.rod[1]); },
  m2(P){ hjarta(P, 4, 4, F.rod); P.rect(8, 12, 1, 4, V[1]); },
  m3(P){ for(let i = 0; i < 6; i++){ P.rect(9 - i, 1 + i, 1 + i * 2, 1, i < 3 ? F.rod[0] : F.rod[1]); if(i) P.rect(9 - 6 + i, 6 + i, 13 - i * 2, 1, G[1]); } P.linje(9, 12, 6, 16, T[1]); P.rect(9, 2, 1, 10, V[0]); },
  m4(P){ P.ellips(9, 9, 4, 6, H.hav[1]); P.rect(5, 7, 9, 1, G[1]); P.rect(5, 10, 9, 1, F.rod[1]); P.px(7, 5, V[0]); for(let x = 6; x < 13; x += 2) P.px(x, 8, V[0]); },
  m5(P){ [[5, F.rod], [9, G], [13, H.rosa]].forEach(([x, r], i) => { P.rect(x, 8, 1, 7, F.gras[2]); P.rect(x - 1, 4 + (i & 1), 3, 4, r[1]); P.px(x - 1, 4 + (i & 1), r[0]); }); blad(P, 9, 14, -5, -3); blad(P, 9, 14, 5, -3); },
  m6(P){ boll(P, 9, 9, 6, 6, V); P.rect(8, 3, 3, 13, F.rod[1]); P.rect(3, 8, 4, 3, H.hav[1]); P.rect(12, 8, 4, 3, G[1]); },
  m7(P){ for(let i = 0; i < 6; i++) P.rect(9 - i - 1, 2 + i, 3 + i * 2, 1, i % 2 ? V[0] : F.rod[1]); P.rect(2, 7, 15, 1, F.rod[2]); P.rect(9, 8, 1, 8, T[1]); },
  m8(P){ for(let i = 0; i < 7; i++) P.rect(2 + i, 6 + i, 14 - i * 2, 1, F.rod[1]); P.rect(2, 5, 14, 1, F.rod[0]); P.linje(1, 6, 8, 13, F.gras[2]); P.linje(16, 6, 9, 13, F.gras[2]); P.px(6, 7, F.kontur); P.px(10, 7, F.kontur); P.px(8, 9, F.kontur); },
  m9(P){ lada(P, 3, 10, 12, 5, T); boll(P, 6, 8, 2, 2, F.rod); boll(P, 12, 8, 2, 2, F.rod); boll(P, 9, 7, 2, 2, F.gras); P.rect(3, 12, 12, 1, T[3]); },
  m10(P){ P.ellips(9, 10, 7, 5, 0xd87a30); P.ellips(9, 10, 3, 5, 0xf09a48); P.rect(8, 3, 2, 3, F.gras[3]); P.rect(5, 8, 2, 2, F.gul[0]); P.rect(11, 8, 2, 2, F.gul[0]); P.rect(6, 12, 6, 1, F.gul[0]); },
  m11(P){ P.ellips(9, 9, 5, 5, F.rod[1]); P.rect(6, 3, 6, 1, G[1]); P.rect(6, 14, 6, 1, G[1]); P.rect(8, 4, 2, 10, F.gul[1]); P.rect(9, 1, 1, 2, T[2]); P.rect(9, 15, 1, 2, G[2]); },
  m12(P){ for(let i = 0; i < 3; i++) for(let j = 0; j < 4; j++) P.rect(9 - j - i, 2 + i * 4 + j, 1 + (j + i) * 2, 1, j ? F.gras[2] : F.gras[1]); P.rect(8, 14, 3, 2, T[2]); P.px(9, 1, G[0]); P.px(7, 8, F.rod[1]); P.px(11, 11, G[1]); P.px(6, 12, F.bla[1]); },
};
R.akvarieikon = R.akvariet;
export const ikon = (n) => { const k = n === 'klocka' ? 'klocka' : n; return bild('i:' + k, 18, 18, R[k] || R.stjarna); };
export const dekorIkon = (d) => bild('d:' + d, 18, 18, d === 'klocka' ? R.klocka2 : R[d] || R.vaxt);
export const DEKORLISTA = ['vaxt', 'lampa', 'tavla', 'matta', 'vimpel', 'blommor', 'klocka', 'ankare', 'akvariet', 'jukebox', 'globen', 'tronstol'];
export const VAGG = new Set(['tavla', 'vimpel', 't_mask', 'm2', 'm3', 'm11']);
export const alla = () => Object.keys(R);

// ---------- hamnarnas landmärken: samma lilla bild på vykort, i snöglob, på mugg och som miniatyr ----------
export const MARKE = {
  masvik(P, x, y){ P.ellips(x + 4, y + 5, 3, 2, F.vitt[0]); P.rect(x + 6, y + 2, 2, 3, F.vitt[0]); P.px(x + 8, y + 3, F.gul[2]); P.px(x + 7, y + 3, F.kontur); P.rect(x + 1, y + 4, 4, 1, F.sten[2]); P.px(x + 4, y + 8, F.gul[2]); },
  fyrholmen(P, x, y){ P.rect(x + 3, y + 3, 3, 6, F.vitt[0]); P.rect(x + 3, y + 5, 3, 1, F.rod[1]); P.rect(x + 3, y + 7, 3, 1, F.rod[1]); P.rect(x + 3, y + 1, 3, 2, F.gul[1]); P.rect(x + 2, y, 5, 1, F.rod[2]); },
  korallvik(P, x, y){ P.rect(x + 4, y + 3, 2, 6, F.rod[1]); P.linje(x + 1, y + 1, x + 4, y + 5, F.rod[1]); P.linje(x + 8, y, x + 5, y + 4, F.rod[0]); P.px(x + 4, y + 1, F.rod[1]); P.px(x + 4, y + 2, F.rod[1]); },
  citronstad(P, x, y){ P.ellips(x + 4, y + 5, 4, 3, F.gul[1]); P.rect(x + 2, y + 3, 3, 1, F.gul[0]); P.rect(x + 5, y, 3, 2, F.gras[2]); },
  dimmo(P, x, y){ P.rect(x + 2, y + 1, 2, 8, F.sten[2]); P.rect(x + 6, y + 3, 2, 6, F.sten[2]); P.rect(x + 1, y + 1, 6, 1, F.sten[1]); P.rect(x, y + 6, 9, 1, F.vitt[1]); },
  norrskar(P, x, y){ for(let i = 0; i < 5; i++) P.rect(x + 4 - i, y + 4 + i, 1 + i * 2, 1, F.skiffer[2]); P.rect(x, y + 1, 9, 1, F.gras[0]); P.rect(x + 1, y + 2, 7, 1, H.hav[0]); P.px(x + 4, y + 4, F.vitt[0]); },
  palmsund(P, x, y){ P.rect(x + 4, y + 3, 1, 6, F.tra[1]); P.rect(x + 1, y + 2, 7, 1, F.gras[1]); P.rect(x + 3, y + 1, 3, 1, F.gras[0]); P.px(x, y + 3, F.gras[2]); P.px(x + 8, y + 3, F.gras[2]); P.rect(x + 2, y + 9, 6, 1, F.sand[1]); },
  kryddhamn(P, x, y){ for(let i = 0; i < 4; i++){ P.rect(x + 1 + (i % 2) * 4, y + 6 - i * .1, 3, 3, [F.rod, F.gul, F.tak, F.gras][i][1]); } P.rect(x, y + 3, 9, 1, F.tak[1]); P.rect(x + 1, y + 1, 7, 2, F.lila[1]); P.rect(x, y + 4, 1, 5, F.tra[2]); P.rect(x + 8, y + 4, 1, 5, F.tra[2]); },
  isfjorden(P, x, y){ for(let i = 0; i < 7; i++) P.rect(x + 3 - i * .5, y + 1 + i, 2 + i, 1, i < 2 ? F.vitt[0] : F.vatten[0]); P.linje(x + 5, y + 3, x + 6, y + 7, F.vatten[1]); P.rect(x, y + 8, 9, 1, F.vatten[2]); },
  lyktstad(P, x, y){ P.ellips(x + 4, y + 5, 3, 3, F.rod[1]); P.rect(x + 3, y + 3, 2, 5, F.gul[1]); P.rect(x + 2, y + 1, 5, 1, F.gul[2]); P.rect(x + 4, y, 1, 1, F.tra[2]); },
  parlatollen(P, x, y){ P.ellips(x + 4, y + 6, 4, 2, H.rosa[1]); P.ellips(x + 4, y + 2, 4, 1, H.rosa[1]); P.ellips(x + 4, y + 4, 1, 1, 0xffffff); P.px(x + 5, y + 5, 0xd8c0d0); },
  varldskaj(P, x, y){ P.rect(x + 3, y + 2, 3, 7, F.gul[1]); P.rect(x + 1, y + 5, 7, 4, F.gul[2]); P.px(x + 4, y, F.gul[0]); P.rect(x + 4, y + 1, 1, 1, F.gul[0]); P.rect(x + 4, y + 6, 1, 3, F.tra[4]); P.px(x + 2, y + 6, F.vitt[0]); P.px(x + 6, y + 6, F.vitt[0]); },
};
const HIMMEL = { masvik: H.hav[0], fyrholmen: F.vatten[0], korallvik: 0xffdcb0, citronstad: 0xffe8b8, dimmo: F.sten[0], norrskar: H.natt[1], palmsund: 0xffd0a0, kryddhamn: 0xf6c890, isfjorden: 0xd8ecf0, lyktstad: 0x5a4a80, parlatollen: 0xb0e8e0, varldskaj: 0x6a5490 };
export const souvenir = (hamn, i, har = true) => bild(`s:${hamn}:${i}:${har}`, 18, 18, (P) => {
  const h = HIMMEL[hamn], m = MARKE[hamn];
  if(i === 0){ P.rect(2, 3, 14, 12, F.vitt[0]); P.rect(3, 4, 12, 10, h); P.rect(3, 12, 12, 2, H.hav[2]); m(P, 5, 4); P.rect(15, 4, 1, 11, F.vitt[2]); }
  else if(i === 1){ P.ellips(9, 7, 6, 6, 0xe8f6f8); P.ellips(9, 7, 5, 5, h); m(P, 5, 2); P.px(6, 4, 0xffffff); P.px(11, 3, 0xffffff); P.px(12, 7, 0xffffff); lada(P, 4, 13, 11, 3, F.tra); }
  else if(i === 2){ lada(P, 3, 3, 11, 13, F.vitt); P.rect(4, 5, 9, 9, h); m(P, 4, 5); P.rect(14, 6, 2, 1, F.vitt[1]); P.rect(15, 7, 1, 4, F.vitt[2]); P.rect(14, 11, 2, 1, F.vitt[2]); }
  else { P.rect(3, 14, 12, 2, F.tra[2]); P.rect(3, 14, 12, 1, F.tra[0]); P.rect(5, 12, 8, 2, H.massing[1]); m(P, 5, 3); }
  if(!har) for(let k = 0; k < P.d.length; k++) if(P.d[k] >= 0) P.d[k] = mix(0xb89a72, 0xa4845c, (P.d[k] & 255) / 255);
});
// ---------- rummens små ikoner: i önskebubblan och i bygglistan ----------
const RI = {
  hytt(P){ P.rect(2, 5, 2, 10, T[2]); P.rect(14, 9, 2, 6, T[2]); P.rect(4, 11, 10, 3, V[1]); P.rect(4, 8, 4, 3, V[0]); P.rect(8, 9, 6, 4, F.rod[1]); P.rect(8, 9, 6, 1, F.rod[0]); },
  kaffe(P){ lada(P, 4, 8, 9, 7, V); P.rect(13, 9, 2, 1, V[1]); P.rect(14, 10, 1, 3, V[2]); P.rect(5, 8, 7, 2, F.jord[3]); P.px(6, 5, V[1]); P.px(7, 4, V[1]); P.px(6, 3, V[1]); P.px(10, 6, V[1]); P.px(11, 5, V[1]); P.px(10, 4, V[1]); },
  pool(P){ P.ellips(9, 8, 6, 5, F.rod[1]); P.ellips(9, 8, 2, 2, H.hav[0]); for(const [x, y] of [[8, 3], [8, 11], [3, 7], [13, 7]]) P.rect(x, y, 3, 2, V[0]); P.rect(2, 13, 14, 2, H.hav[1]); P.rect(4, 13, 3, 1, H.hav[0]); },
  matsal(P){ P.ellips(9, 11, 7, 3, V[0]); P.ellips(9, 10, 6, 4, F.sten[0]); P.rect(3, 10, 12, 1, F.sten[1]); P.rect(8, 5, 3, 2, G[1]); P.rect(5, 8, 3, 1, 0xffffff); P.rect(2, 13, 14, 1, V[2]); },
  solstolar(P){ boll(P, 9, 9, 4, 4, F.gul); for(const [x, y] of [[8, 2], [8, 15], [2, 8], [15, 8], [4, 4], [13, 4], [4, 13], [13, 13]]) P.rect(x, y, 2, 1, G[1]); },
  lekrum(P){ boll(P, 7, 8, 4, 4, F.bla); P.rect(4, 7, 7, 2, G[1]); lada(P, 9, 10, 6, 6, F.rod); P.px(11, 12, V[0]); P.px(12, 13, V[0]); },
  butik(P){ R.gava(P); },
  fruktbar(P){ P.rect(5, 6, 7, 9, 0xf0a040); P.rect(5, 6, 2, 9, 0xffd090); P.rect(6, 15, 5, 1, V[1]); P.rect(5, 5, 7, 1, V[0]); P.linje(10, 5, 13, 1, F.rod[1]); P.ellips(5, 5, 2, 2, F.gras[1]); },
  bibliotek(P){ R.bok(P); },
  bio(P){ lada(P, 2, 7, 13, 8, H.natt); for(let i = 0; i < 4; i++) P.rect(3 + i * 3, 4, 2, 2, i % 2 ? V[0] : H.natt[2]); P.rect(2, 3, 13, 1, H.natt[2]); P.rect(7, 9, 1, 4, G[1]); P.rect(8, 10, 2, 2, G[1]); },
  gym(P){ P.rect(5, 8, 8, 2, F.sten[1]); P.rect(3, 5, 3, 8, H.natt[1]); P.rect(12, 5, 3, 8, H.natt[1]); P.rect(3, 5, 1, 8, H.natt[0]); P.rect(1, 7, 2, 4, H.natt[2]); P.rect(15, 7, 2, 4, H.natt[2]); },
  spa(P){ lada(P, 2, 9, 14, 6, T); P.rect(3, 7, 12, 2, H.hav[0]); P.rect(2, 11, 14, 1, G[2]); for(const x of [5, 9, 12]){ P.px(x, 5, V[0]); P.px(x + 1, 4, V[0]); P.px(x, 3, V[0]); } },
  minigolf(P){ P.rect(7, 2, 1, 13, V[0]); P.rect(8, 2, 6, 4, F.rod[1]); P.rect(8, 2, 6, 1, F.rod[0]); P.ellips(8, 15, 6, 1, F.gras[1]); boll(P, 13, 13, 1, 1, V); },
  teater(P){ P.ellips(9, 8, 6, 6, G[1]); P.rect(3, 3, 12, 4, G[1]); P.rect(5, 6, 3, 2, F.kontur); P.rect(10, 6, 3, 2, F.kontur); P.rect(6, 10, 6, 2, F.rod[2]); P.rect(4, 4, 4, 1, G[0]); },
  glassbar(P){ for(let i = 0; i < 7; i++) P.rect(5 + i * .6, 9 + i, 8 - i * 1.2, 1, i % 2 ? T[0] : T[1]); boll(P, 7, 6, 3, 2, H.rosa); boll(P, 11, 6, 2, 2, V); boll(P, 9, 3, 2, 2, H.hav); },
  akvarium(P){ P.ellips(8, 9, 5, 4, 0xf09040); P.rect(12, 6, 3, 7, 0xd87028); P.rect(7, 5, 2, 8, V[0]); P.px(5, 8, F.kontur); P.rect(5, 6, 3, 1, 0xffc080); },
  rutschkana(P){ P.rect(3, 3, 2, 13, F.sten[1]); P.linje(5, 3, 14, 13, F.bla[1]); P.linje(5, 4, 14, 14, F.bla[2]); P.linje(6, 3, 15, 13, F.bla[0]); P.rect(9, 14, 8, 2, H.hav[1]); },
  galleri(P){ R.tavla(P); },
  observatorium(P){ P.linje(3, 9, 13, 3, G[1]); P.linje(3, 10, 13, 4, G[1]); P.linje(3, 11, 13, 5, G[2]); P.rect(13, 2, 2, 5, G[2]); P.linje(8, 9, 5, 16, T[1]); P.linje(8, 9, 11, 16, T[1]); },
  balsal(P){ P.rect(8, 2, 1, 3, G[1]); boll(P, 9, 9, 5, 5, [0xffffff, 0xd8d0f0, 0xa890d0]); for(let i = 6; i < 14; i += 2) for(let j = 6; j < 14; j += 2) if((i + j) % 4) P.px(i, j, H.rosa[1]); },
};
export const rumIkon = (t) => bild('ri:' + t, 18, 18, RI[t]);
