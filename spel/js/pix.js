// Ritbasen: allt i spelet ritas i kod i bildpunkter (Drömgården-stilen) och cachas som små bilder.
// En bildpunkt är två skärmpunkter överallt. Ljuset kommer uppifrån vänster, konturen är en mörkare ton av grannen.
const A = window.ARK;
export const F = A.PAL;
export const { mul, mix, css, hash } = A;
export const H = Object.assign({}, F, {
  hav:   [0x9fe0d8, 0x6cc6c4, 0x3f9fa8, 0x2f8290, 0x256676],          // turkosen i konceptpaletten
  kram:  [0xfff8ec, 0xf6e3bd, 0xe0c494, 0xb8946a],
  skorst:[0xf08a70, 0xd9573f, 0xb03c34, 0x7c2a2e],
  natt:  [0x5a6e88, 0x3c5068, 0x2a3a4e, 0x1e2a3a],
  massing:[0xfff0a0, 0xf0b541, 0xc8862c, 0x8c5a20],
  mint:  [0xd4f0d0, 0xa8dcb0, 0x78b88c, 0x4e8c6a],
  rosa:  [0xffdcd8, 0xf6b0a8, 0xdc8484, 0xa85a64],
  hud0:  [0xf8dcae, 0xe8b88a, 0xc89066],
});
const MINNE = new Map();
// en bild som ritas en gång: bild('namn', bredd, höjd, (P) => …)
export function bild(namn, w, h, rita, kontur = true){
  let c = MINNE.get(namn); if(c) return c;
  const P = A.Pix(w, h); rita(P); if(kontur) P.kontur(); c = P.canvas(); MINNE.set(namn, c); return c;
}
export const nyPix = (w, h) => A.Pix(w, h);
// lägg en färdigritad pixelbuffert ovanpå en annan
export function pa(P, Q, dx = 0, dy = 0){ for(let y = 0; y < Q.h; y++) for(let x = 0; x < Q.w; x++){ const v = Q.d[y * Q.w + x]; if(v >= 0) P.px(x + dx, y + dy, v); } }
// ---- skuggade grundformer ----
export function boll(P, cx, cy, rx, ry, r){ P.ellips(cx, cy, rx, ry, r[2]); P.ellips(cx - (rx > 2 ? 1 : 0), cy - (ry > 2 ? 1 : 0), Math.max(1, rx - 1), Math.max(1, ry - 1), r[1]); if(rx > 1) P.ellips(cx - Math.ceil(rx / 3), cy - Math.ceil(ry / 3), Math.floor(rx / 3), Math.floor(ry / 3), r[0]); }
export function lada(P, x, y, w, h, r){ P.rect(x, y, w, h, r[1]); P.rect(x, y, w, 1, r[0]); P.rect(x, y, 1, h, r[0]); P.rect(x, y + h - 1, w, 1, r[2]); P.rect(x + w - 1, y, 1, h, r[2]); }
export function skiva(P, x, y, w, r){ P.rect(x, y, w, 1, r[0]); P.rect(x, y + 1, w, 1, r[1]); P.rect(x, y + 2, w, 1, r[2]); }
export function blad(P, x, y, dx, dy, r = F.gras){ P.linje(x, y, x + dx, y + dy, r[2]); P.linje(x, y - 1, x + dx, y + dy - 1, r[0]); P.px(x + dx, y + dy, r[3]); }
// låda med rundade hörn
export function rund(P, x, y, w, h, r){ P.rect(x + 1, y, w - 2, h, r[1]); P.rect(x, y + 1, w, h - 2, r[1]); P.rect(x + 1, y, w - 2, 1, r[0]); P.rect(x, y + 1, 1, h - 2, r[0]); P.rect(x + 1, y + h - 1, w - 2, 1, r[2]); P.rect(x + w - 1, y + 1, 1, h - 2, r[2]); }
// stående cylinder: ljus till vänster, skugga till höger
export function cyl(P, x, y, w, h, r){ P.rect(x, y, w, h, r[1]); P.rect(x + (w > 4 ? 1 : 0), y, Math.max(1, Math.floor(w / 5)), h, r[0]); const s = Math.max(1, Math.round(w * .3)); P.rect(x + w - s, y, s, h, r[2]); }
// liggande bräda med ådring
export function brada(P, x, y, w, h, r, s = 0){ P.rect(x, y, w, h, r[1]); P.rect(x, y, w, 1, r[0]); P.rect(x, y + h - 1, w, 1, r[2]); if(h > 3) for(let i = 0; i < w - 6; i += 13){ const a = Math.floor(hash(i, y, s) * 8), b = Math.min(5, w - i - a - 1); if(b > 1) P.rect(x + i + a, y + 1 + Math.floor(hash(i, y, s + 1) * (h - 2)), b, 1, mix(r[1], r[2], .45)); } }
