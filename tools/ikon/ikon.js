// Appikonen och startbilden: Tross i kaptensmössa framför Saltbullen. Ritas i samma ritverktyg som spelet.
import { F, H, bild, boll, lada, mix, mul } from '/js/pix.js';
import { moln } from '/js/hav.js';
const V = F.vit || [0xffffff, 0xf0e8dc, 0xd0c4b8, 0xa89c94], K = H.kram, G = H.massing, R = H.skorst, N = H.natt;
// mjuk ellips utan ensamma pixlar i ytterkanterna
const el = (P, cx, cy, rx, ry, c) => { for(let y = -ry; y <= ry; y++) for(let x = -rx; x <= rx; x++) if((x * x) / (rx * rx + rx * .8) + (y * y) / (ry * ry + ry * .8) <= 1 && !(Math.abs(x) === rx && y === 0 && rx > 4) && !(Math.abs(y) === ry && Math.abs(x) < 1 && ry > 4)) P.px(cx + x, cy + y, c); };
const PALS = { f: [0xc9b8a6, 0xa89484, 0x85705f], m: 0x5c4a44 };
const slump = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); };
// himmel, sol och hav bakom allt (w×h med mitten i cx, horisonten i hy)
export function fond(g, w, h, cx, hy, s){
  const band = [[0, 0x6cc6c4], [.3, 0x9fe0d8], [.55, 0xd8ecc8], [.75, 0xfbe6b0], [.9, 0xfbcf8c]];
  const r = (x, y, bw, bh, c) => { g.fillStyle = '#' + c.toString(16).padStart(6, '0'); g.fillRect(x * s, y * s, bw * s, bh * s); };
  for(const [t, c] of band) r(0, Math.round(hy * t), w, h, c);
  for(let y = -30; y <= 30; y++){ const b = Math.floor(Math.sqrt(900 - y * y)); if(hy - 26 + y < hy) r(cx - b, hy - 26 + y, b * 2, 1, 0xfff0a0); }
  for(let y = hy; y < h; y++){ const t = (y - hy) / 48; r(0, y, w, 1, t < .1 ? 0xbdeadd : t < .35 ? 0x6cc6c4 : t < .8 ? 0x3f9fa8 : 0x2f8290); }
  for(let i = 0; i < w * (h - hy) / 210; i++){ const y = hy + 4 + Math.floor(slump(i) * (h - hy - 5)), x = Math.floor(slump(i + 500) * w), l = 5 + i % 6; r(x, y, l, 1, y - hy < 17 ? 0xe4f8f0 : 0x6cc6c4); }
}
export const skepp = () => bild('ik:skepp', 128, 112, (P) => {
  // skorstenen
  for(let y = 4; y < 28; y++){ const c = y < 9 ? N : y >= 14 && y < 20 ? [0xffffff, 0xfff8ec, 0xe0c494] : R; P.rect(50, y, 28, 1, c[1]); P.rect(50, y, 6, 1, c[0]); P.rect(71, y, 7, 1, c[2]); }
  el(P, 64, 4, 13, 2, N[2]); el(P, 64, 17, 2, 2, H.hav[2]);
  P.rect(38, 12, 2, 16, 0x9a8c80); boll(P, 39, 10, 3, 3, G); P.rect(35, 18, 8, 1, 0xd8c8b4); P.rect(36, 21, 6, 1, 0xd8c8b4); P.rect(88, 8, 2, 20, 0x9a8c80); P.rect(90, 9, 11, 7, R[1]); P.rect(90, 9, 11, 2, R[0]);
  // däcken uppifrån och ner
  for(const [x, y, w, h] of [[34, 27, 60, 16], [22, 42, 84, 16]]){ P.rect(x, y, w, h, 0xfff8ec); P.rect(x, y, w, 2, 0xffffff); P.rect(x + w - 6, y, 6, h, K[2]); P.rect(x, y, 3, h, 0xffffff); P.rect(x - 2, y, w + 4, 3, R[1]); P.rect(x - 2, y, w + 4, 1, R[0]); }
  for(let i = 0; i < 5; i++){ P.rect(39 + i * 10, 32, 8, 7, F.vatten[1]); P.rect(39 + i * 10, 32, 8, 2, F.vatten[0]); P.rect(39 + i * 10, 38, 8, 1, F.vatten[2]); }
  for(let i = 0; i < 6; i++){ const x = 31 + i * 13; el(P, x, 51, 4, 4, G[2]); el(P, x, 51, 3, 3, 0xffe48c); P.rect(x - 2, 49, 2, 1, 0xffffff); }
  // skrovet: bred för som smalnar av nedåt
  for(let y = 57; y < 106; y++){ const t = (y - 57) / 49, b = Math.round(54 - 22 * t * t - (y > 98 ? (y - 98) : 0)), c = y < 61 ? K : y < 64 ? [0xffffff, 0xfff8ec, K[2]] : y > 94 ? [0xffffff, 0xfff8ec, K[2]] : R;
    P.rect(64 - b, y, b * 2, 1, c[1]); P.rect(64 - b, y, 5, 1, c[0]); P.rect(64 + Math.round(b * .45), y, b - Math.round(b * .45), 1, mix(c[1], c[2], .55)); P.rect(64 + b - 6, y, 6, 1, c[2]); }
  P.rect(10, 57, 108, 1, 0xffffff);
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
  // ränder
  for(const [x, y, w] of [[14, 40, 8], [13, 46, 9], [15, 52, 7], [71, 40, 8], [71, 46, 9], [71, 52, 7]]) P.rect(x, y, w, 2, m);
  // nos och kinder
  el(P, cx - 7, 56, 10, 7, 0xfff8ec); el(P, cx + 7, 56, 10, 7, 0xf6e3bd); el(P, cx, 60, 10, 5, 0xfff8ec);
  el(P, cx - 23, 54, 4, 3, 0xf0b0a0); el(P, cx + 23, 54, 4, 3, 0xe09a8c);
  P.rect(cx - 3, 50, 7, 3, R[1]); P.rect(cx - 3, 50, 4, 1, 0xffc0b0); P.rect(cx - 1, 53, 3, 1, R[2]); P.rect(cx, 54, 1, 3, 0x4a3428);
  for(const d of [-1, 1]) for(const [a, b] of [[1, 57], [2, 58], [3, 59], [4, 59], [5, 59], [6, 58], [7, 57], [7, 56]]) P.px(cx + d * a, b, 0x4a3428);
  P.rect(cx - 1, 58, 3, 3, R[1]); P.rect(cx - 1, 60, 3, 1, 0xf6b0a8);
  // ögonen
  for(const x of [cx - 15, cx + 15]){ el(P, x, 44, 6, 7, 0x2a1c1e); el(P, x, 46, 4, 4, 0x5c3a24); P.rect(x - 4, 39, 4, 4, 0xffffff); P.rect(x + 2, 47, 2, 2, 0xfff0a0); }
  // mössan: vit kulle, marinblått band, guldankare och skärm
  el(P, cx, 13, 25, 11, K[2]); el(P, cx - 1, 12, 24, 10, 0xfff8ec); el(P, cx - 9, 8, 14, 5, 0xffffff);
  P.rect(cx - 21, 19, 43, 8, N[2]); P.rect(cx - 21, 19, 43, 2, N[1]); P.rect(cx - 21, 25, 43, 1, G[1]);
  el(P, cx, 29, 22, 5, N[3]); el(P, cx - 4, 28, 15, 3, N[1]);
  el(P, cx, 16, 7, 7, G[2]); el(P, cx, 16, 6, 6, G[1]); P.rect(cx, 12, 1, 9, 0x8c5a20); P.rect(cx - 2, 14, 5, 1, 0x8c5a20); P.rect(cx - 3, 18, 1, 1, 0x8c5a20); P.rect(cx + 3, 18, 1, 1, 0x8c5a20); P.rect(cx - 2, 19, 5, 1, 0x8c5a20); P.rect(cx - 4, 12, 2, 2, 0xfffce0);
  // halsduk och klocka
  P.rect(cx - 25, 66, 51, 6, R[1]); P.rect(cx - 25, 66, 51, 2, R[0]); P.rect(cx - 25, 71, 51, 1, R[2]); boll(P, cx, 73, 5, 4, G); P.rect(cx - 1, 74, 3, 1, 0x8c5a20);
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
