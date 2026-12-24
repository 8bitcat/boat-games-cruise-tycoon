// Appikonen och startbilden: Tross i kaptensmössa framför Saltbullen. Ritas i samma ritverktyg som spelet.
import { F, H, bild, boll, lada, mix, mul } from '/js/pix.js';
import { moln } from '/js/hav.js';
const V = F.vit || [0xffffff, 0xf0e8dc, 0xd0c4b8, 0xa89c94], K = H.kram, G = H.massing, R = H.skorst, N = H.natt;
// mjuk ellips utan ensamma pixlar i ytterkanterna
const el = (P, cx, cy, rx, ry, c) => { for(let y = -ry; y <= ry; y++) for(let x = -rx; x <= rx; x++) if((x * x) / (rx * rx + rx * .8) + (y * y) / (ry * ry + ry * .8) <= 1 && !(Math.abs(x) === rx && y === 0 && rx > 4) && !(Math.abs(y) === ry && Math.abs(x) < 1 && ry > 4)) P.px(cx + x, cy + y, c); };
const PALS = { f: [0xd4c4b2, 0xb09c8a, 0x8a7565], m: 0x5c4a44 };
const slump = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); };
// himmel med solstrålar, öar vid horisonten och hav bakom allt (w×h med mitten i cx, horisonten i hy)
export function fond(g, w, h, cx, hy, s){
  const r = (x, y, bw, bh, c) => { g.fillStyle = '#' + c.toString(16).padStart(6, '0'); g.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(bw) * s, Math.round(bh) * s); };
  const band = [[0, 0x58bce4, 0x68c6e8], [.3, 0x7cd0ec, 0x8cd8ee], [.56, 0xa8e4ec, 0xb8eaec], [.78, 0xdcf2dc, 0xe8f4d8], [.92, 0xffecb8, 0xfff0c4]], sy = hy - 42;
  for(let y = 0; y < hy; y++){ const q = band.filter((e) => y >= Math.round(hy * e[0])).at(-1); r(0, y, w, 1, q[1]); let st = -1; for(let x = 0; x <= w; x++){ const v = Math.floor((Math.atan2(y - sy, x - cx) + Math.PI) / (Math.PI / 12)) % 2 && x < w; if(v && st < 0) st = x; if(!v && st >= 0){ r(st, y, x - st, 1, q[2]); st = -1; } } }
  for(const [R1, c] of [[46, 0xf4f2cc], [38, 0xfff0a0], [33, 0xffe070]]) for(let y = -R1; y <= R1; y++){ const b = Math.floor(Math.sqrt(R1 * R1 + R1 * .7 - y * y)); if(sy + y < hy && sy + y >= 0) r(cx - b, sy + y, b * 2 + 1, 1, c); }
  for(const [x0, bw, hh] of [[cx - 86, 52, 15], [cx + 40, 60, 19]]) for(let x = 0; x < bw; x++){ const y = Math.round(hh * Math.sin((x + 1) / (bw + 1) * Math.PI) * (.8 + .2 * Math.sin(x / 5))); r(x0 + x, hy - y, 1, y, x < bw * .55 ? 0x86c878 : 0x68b068); r(x0 + x, hy - y, 1, 2, 0xb4e08c); if(y > 9) r(x0 + x, hy - y + 8, 1, y - 8, 0x58a068); }
  for(let y = hy; y < h; y++){ const t = y - hy; r(0, y, w, 1, t < 1 ? 0xffffff : t < 8 ? 0x84dcd8 : t < 20 ? 0x4cb8c4 : t < 44 ? 0x3498b0 : 0x2c809c); }
  for(let i = 0; i < w * (h - hy) / 150; i++){ const y = hy + 3 + Math.floor(slump(i) * (h - hy - 5)), x = Math.floor(slump(i + 500) * w), l = 4 + i % 6, t = y - hy, c = t < 8 ? 0xd4f8f0 : t < 20 ? 0x94e0dc : t < 44 ? 0x58bcc8 : 0x44a0b8; r(x, y, l, 1, c); r(x + l, y + 1, 3, 1, c); }
}
export const skepp = () => bild('ik:skepp', 128, 112, (P) => {
  // skorstenen
  for(let y = 4; y < 28; y++){ const c = y < 9 ? N : y >= 14 && y < 20 ? [0xffffff, 0xfff8ec, 0xe0c494] : R; P.rect(50, y, 28, 1, c[1]); P.rect(50, y, 6, 1, c[0]); P.rect(71, y, 7, 1, c[2]); }
  el(P, 64, 4, 13, 2, N[2]); el(P, 64, 17, 2, 2, H.hav[2]);
  P.rect(38, 12, 2, 16, 0x9a8c80); boll(P, 39, 10, 3, 3, G); P.rect(35, 18, 8, 1, 0xd8c8b4); P.rect(36, 21, 6, 1, 0xd8c8b4); P.rect(88, 8, 2, 20, 0x9a8c80); P.rect(90, 9, 11, 7, R[1]); P.rect(90, 9, 11, 2, R[0]);
  // däcken uppifrån och ner
  for(const [x, y, w, h] of [[34, 27, 60, 16], [22, 42, 84, 16]]){ P.rect(x, y, w, h, 0xfff8ec); P.rect(x, y, w, 2, 0xffffff); P.rect(x + w - 6, y, 6, h, K[2]); P.rect(x, y, 3, h, 0xffffff); P.rect(x - 2, y, w + 4, 3, R[1]); P.rect(x - 2, y, w + 4, 1, R[0]); }
  for(let i = 0; i < 5; i++){ P.rect(39 + i * 10, 32, 8, 7, F.vatten[1]); P.rect(39 + i * 10, 32, 8, 2, F.vatten[0]); P.rect(39 + i * 10, 38, 8, 1, F.vatten[2]); }
  for(let i = 1; i < 5; i++){ const x = 31 + i * 13; el(P, x, 51, 4, 4, G[2]); el(P, x, 51, 3, 3, 0xffe48c); P.rect(x - 2, 49, 2, 1, 0xffffff); }
  // skrovet: bred för som smalnar av nedåt
  for(let y = 57; y < 106; y++){ const t = (y - 57) / 49, b = Math.round(54 - 22 * t * t - (y > 98 ? (y - 98) : 0)), c = y < 61 ? K : y < 64 ? [0xffffff, 0xfff8ec, K[2]] : y > 94 ? [0xffffff, 0xfff8ec, K[2]] : R;
    P.rect(64 - b, y, b * 2, 1, c[1]); P.rect(64 - b, y, 5, 1, c[0]); P.rect(64 + Math.round(b * .45), y, b - Math.round(b * .45), 1, mix(c[1], c[2], .55)); P.rect(64 + b - 6, y, 6, 1, c[2]); }
  P.rect(10, 57, 108, 1, 0xffffff);
  // guldlist, livbojar, reling och vimplar från masterna
  P.rect(12, 66, 104, 1, G[1]); P.rect(12, 66, 60, 1, G[0]); for(let x = 14; x < 114; x += 6) P.rect(x, 59, 3, 1, K[2]);
  for(const x of [27, 100]){ el(P, x, 51, 4, 4, 0xffffff); for(const [a, b] of [[-4, -1], [3, -1], [-1, -4], [-1, 3]]) P.rect(x + a, 51 + b, a === -1 ? 3 : 2, a === -1 ? 2 : 3, R[1]); el(P, x, 51, 1, 1, K[2]); }
  for(const [x0, x1, y0, y1] of [[39, 8, 9, 54], [89, 120, 9, 54]]) for(let i = x0 > 60 ? 3 : 2; i < 8; i++){ const t = i / 8, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t * t); P.rect(x - 1, y, 4, 1, 0x9a8c80); const c = [R, G, H.hav, F.gras, F.lila][i % 5]; P.rect(x - 1, y + 1, 4, 2, c[1]); P.rect(x, y + 3, 2, 1, c[1]); P.px(x - 1, y + 1, c[0]); P.px(x + 2, y + 2, c[2]); }
  for(const x of [18, 106]){ P.rect(x + 1, 70, 2, 10, G[1]); P.rect(x - 2, 72, 8, 1, G[0]); P.linje(x - 3, 77, x + 1, 81, G[2]); P.linje(x + 6, 77, x + 2, 81, G[2]); }
});
export const kapten = () => bild('ik:tross', 92, 76, (P) => {
  const { f, m } = PALS, cx = 46;
  // kroppen och halsduken
  boll(P, cx, 78, 32, 16, f); el(P, cx, 78, 14, 12, 0xfff8ec);
  // öronen
  for(let i = 0; i < 24; i++){ const b = 2 + Math.round(i * .8); P.rect(7 + Math.round(i * .1), 12 + i, b, 1, i % 24 < 2 ? f[0] : f[1]); P.rect(85 - Math.round(i * .1) - b, 12 + i, b, 1, f[2]); if(i > 5){ P.rect(10 + Math.round(i * .1), 12 + i, Math.max(1, b - 6), 1, 0xf6b0a8); P.rect(82 - Math.round(i * .1) - Math.max(1, b - 6), 12 + i, Math.max(1, b - 6), 1, 0xdc8484); } }
  // huvudet
  el(P, cx, 44, 34, 24, f[2]); el(P, cx - 1, 43, 33, 23, f[1]); el(P, cx - 10, 36, 20, 12, mix(f[1], f[0], .55));
  // pannans ränder och päls i ljuset
  for(const [x, h] of [[cx - 7, 5], [cx - 1, 7], [cx + 5, 5]]) P.rect(x, 33, 3, h, m);
  for(const [x, y] of [[24, 40], [22, 44], [27, 37], [66, 41], [68, 45], [30, 34]]) P.rect(x, y, 3, 1, f[0]);
  // ränder
  for(const [x, y, w] of [[14, 40, 8], [13, 46, 9], [15, 52, 7], [71, 40, 8], [71, 46, 9], [71, 52, 7]]) P.rect(x, y, w, 2, m);
  // nos och kinder
  el(P, cx - 7, 56, 10, 7, 0xfff8ec); el(P, cx + 7, 56, 10, 7, 0xf6e3bd); el(P, cx, 60, 10, 5, 0xfff8ec);
  el(P, cx - 23, 54, 4, 3, 0xf0b0a0); el(P, cx + 23, 54, 4, 3, 0xe09a8c);
  P.rect(cx - 3, 50, 7, 3, R[1]); P.rect(cx - 3, 50, 4, 1, 0xffc0b0); P.rect(cx - 1, 53, 3, 1, R[2]); P.rect(cx, 54, 1, 3, 0x4a3428);
  for(const d of [-1, 1]) for(const [a, b] of [[1, 57], [2, 58], [3, 59], [4, 59], [5, 59], [6, 58], [7, 57], [7, 56]]) P.px(cx + d * a, b, 0x4a3428);
  P.rect(cx - 1, 58, 3, 3, R[1]); P.rect(cx - 1, 60, 3, 1, 0xf6b0a8);
  // ögonen
  for(const x of [cx - 15, cx + 15]){ el(P, x, 44, 6, 7, 0x2a1c1e); el(P, x, 45, 5, 5, 0x3c8c50); el(P, x, 47, 4, 3, 0x84cc5c); el(P, x, 45, 3, 4, 0x2a1c1e); P.rect(x - 4, 39, 4, 4, 0xffffff); P.rect(x - 3, 43, 2, 1, 0xffffff); P.rect(x + 2, 48, 2, 2, 0xe8f8b0); }
  // morrhår
  for(const [y, q] of [[54, -1], [57, 0], [60, 1]]){ P.linje(cx - 19, y, cx - 31, y + q * 2, 0xfff8ec); P.linje(cx + 19, y, cx + 31, y + q * 2, 0xf6e3bd); }
  // mössan: vit kulle, marinblått band, guldankare och skärm
  el(P, cx, 13, 25, 11, K[2]); el(P, cx - 1, 12, 24, 10, 0xfff8ec); el(P, cx - 9, 8, 14, 5, 0xffffff);
  P.rect(cx - 21, 19, 43, 8, N[2]); P.rect(cx - 21, 19, 43, 2, N[1]); P.rect(cx - 21, 24, 43, 2, G[1]); P.rect(cx - 21, 24, 26, 1, G[0]); for(const x of [cx - 20, cx + 17]){ P.rect(x, 21, 4, 4, G[1]); P.rect(x, 21, 2, 2, G[0]); }
  el(P, cx, 29, 22, 5, N[3]); el(P, cx - 4, 28, 15, 3, N[1]);
  el(P, cx, 16, 7, 7, G[2]); el(P, cx, 16, 6, 6, G[1]); P.rect(cx, 12, 1, 9, 0x8c5a20); P.rect(cx - 2, 14, 5, 1, 0x8c5a20); P.rect(cx - 3, 18, 1, 1, 0x8c5a20); P.rect(cx + 3, 18, 1, 1, 0x8c5a20); P.rect(cx - 2, 19, 5, 1, 0x8c5a20); P.rect(cx - 4, 12, 2, 2, 0xfffce0);
  // halsduk och klocka
  P.rect(cx - 25, 66, 51, 6, R[1]); P.rect(cx - 25, 66, 51, 2, R[0]); P.rect(cx - 25, 71, 51, 1, R[2]); for(let x = cx - 22; x < cx + 24; x += 9) P.rect(x, 67, 4, 4, 0xfff8ec); boll(P, cx, 73, 5, 4, G); P.rect(cx - 1, 74, 3, 1, 0x8c5a20);
});
export function rita(c, w, h, cx, dy, s, katt = true){
  c.width = w * s; c.height = h * s; const g = c.getContext('2d', { alpha: false }); g.imageSmoothingEnabled = false;
  fond(g, w, h, cx, dy + 88, s);
  const lagg = (b, x, y, z = 1) => g.drawImage(b, x * s, y * s, b.width * s * z, b.height * s * z);
  lagg(moln(0), cx - 68, dy + 14); lagg(moln(2), cx + 24, dy + 34);
  lagg(skepp(), cx - 64, dy + 6);
  g.fillStyle = '#e4f8f0'; for(let i = 0; i < 9; i++) g.fillRect((cx - 46 + i * 10 + (i % 2)) * s, (dy + 110 + (i % 3)) * s, 9 * s, 2 * s);
  if(katt) lagg(kapten(), cx - 46, dy + 55);
}
