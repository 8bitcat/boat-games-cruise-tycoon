// Det gästerna och besättningen gör i rummen: sova, äta, läsa, träna, steka, vissla och spela. Ritar bara.
import * as R from './ritare.js';
import * as FI from './figurer.js';
import { F, H, bild, rund, boll } from './pix.js';
import { rumBild, utseende, RB, RH } from './rum.js';
const V = F.vitt, G = H.massing, T = F.tra, RO = F.rod, K = F.kontur;

// platserna i varje rum: [x från rummets kant, vad man gör, riktning]. En gäst per plats.
export const PLATSER = {
  hytt: [[1, 'sover', 1]], kaffe: [[33, 'dricker', 1]], matsal: [[-2, 'ater', 1], [15, 'ater', -1], [40, 'ater', -1]], solstolar: [[-1, 'solar', 1], [20, 'solar', 1]],
  lekrum: [[5, 'bollar', 1], [30, 'hoppar', 1]], fruktbar: [[36, 'dricker', -1]], glassbar: [[36, 'glass', -1]], bibliotek: [[33, 'laser', 1]], bio: [[1, 'tittar', 1], [17, 'tittar', 1]],
  gym: [[1, 'springer', 1], [26, 'lyfter', 1]], minigolf: [[1, 'golf', 1]], teater: [[2, 'jublar', 1], [32, 'jublar', -1]], akvarium: [[39, 'sitter', -1]], rutschkana: [[4, 'aker', 1]],
  galleri: [[1, 'sitter', 1], [32, 'star', -1]], observatorium: [[-3, 'kikar', 1], [35, 'star', -1]], balsal: [[13, 'dansar', 1], [25, 'dansar', -1]], pool: [[3, 'badar', 1], [18, 'badar', -1]], spa: [[5, 'badar', 1], [14, 'badar', -1]],
};
const TACKE = () => [F.rod, F.bla, H.hav, F.lila, H.massing];
const not = (c) => bild('not:' + c, 8, 10, (P) => { P.rect(4, 1, 1, 6, K); P.rect(5, 1, 2, 2, K); P.ellips(3, 7, 1, 1, c); });
const zet = () => bild('zet', 7, 7, (P) => { P.rect(1, 1, 5, 1, V[0]); P.px(4, 2, V[0]); P.px(3, 3, V[0]); P.px(2, 4, V[0]); P.rect(1, 5, 5, 1, V[0]); });
const bok = () => bild('laesbok', 11, 8, (P) => { P.rect(1, 2, 4, 5, V[0]); P.rect(6, 2, 4, 5, V[0]); P.rect(5, 3, 1, 5, V[2]); P.rect(1, 6, 9, 1, RO[1]); P.rect(2, 3, 2, 1, V[2]); P.rect(7, 3, 2, 1, V[2]); P.rect(2, 5, 2, 1, V[2]); });
const mugg = () => bild('mugg', 6, 6, (P) => { P.rect(1, 1, 3, 4, V[0]); P.rect(3, 1, 1, 4, V[2]); P.px(4, 2, V[1]); });
const glass = () => bild('strut', 6, 9, (P) => { boll(P, 3, 3, 1, 1, H.rosa); P.rect(2, 5, 2, 1, T[0]); P.px(2, 6, T[1]); P.px(2, 7, T[1]); });
const gaffel = () => bild('gaffel', 5, 7, (P) => { P.px(1, 1, V[0]); P.px(3, 1, V[0]); P.rect(1, 2, 3, 1, V[0]); P.rect(2, 3, 1, 3, V[1]); });
const klubba = (n) => bild('klubba' + n, 16, 18, (P) => { if(n) { P.linje(8, 8, 2, 2, V[1]); P.rect(1, 1, 3, 2, N0[1]); } else { P.linje(8, 6, 12, 14, V[1]); P.rect(11, 14, 4, 2, N0[1]); } });
const N0 = H.natt;
const panna = () => bild('stekpanna', 14, 6, (P) => { P.rect(1, 2, 8, 2, N0[1]); P.rect(1, 2, 8, 1, N0[0]); P.rect(2, 4, 6, 1, N0[2]); P.rect(9, 2, 4, 1, T[1]); });
const platt = (n) => bild('platt' + n, 8, 6, (P) => { if(n) { P.rect(3, 1, 2, 4, F.gul[1]); P.px(3, 1, F.gul[0]); } else { P.rect(1, 2, 6, 2, F.gul[1]); P.rect(1, 2, 6, 1, F.gul[0]); } });
const spel = (n) => bild('dragspel' + n, 16, 10, (P) => { const b = n ? 14 : 10; P.rect(1, 1, 3, 8, RO[1]); P.rect(1, 1, 1, 8, RO[0]); P.rect(b - 2, 1, 3, 8, RO[1]); P.rect(b, 1, 1, 8, RO[2]); for(let x = 4; x < b - 2; x++) P.rect(x, 2, 1, 6, (x + n) % 2 ? V[0] : V[2]); P.px(2, 3, G[0]); P.px(2, 5, G[0]); P.px(b - 1, 3, V[0]); P.px(b - 1, 5, V[0]); });
const vippa = () => bild('dammvippa', 9, 9, (P) => { P.linje(7, 7, 4, 4, T[1]); P.ellips(3, 3, 2, 2, H.rosa[1]); P.px(2, 2, H.rosa[0]); });
const paket = () => bild('litetpaket', 9, 9, (P) => { rund(P, 1, 2, 7, 6, H.hav); P.rect(4, 2, 1, 6, V[0]); P.rect(1, 4, 7, 1, V[0]); P.px(3, 1, RO[1]); P.px(5, 1, RO[1]); });
const nyckel = (n) => bild('skiftnyckel' + n, 10, 10, (P) => { if(n) { P.linje(2, 7, 6, 3, F.sten[1]); P.rect(6, 1, 2, 3, F.sten[0]); P.rect(5, 1, 1, 2, F.sten[0]); } else { P.linje(2, 4, 6, 6, F.sten[1]); P.rect(6, 5, 3, 3, F.sten[0]); P.px(8, 6, K); } });

// en liggande gäst: figuren vriden ett kvarts varv, ansiktet uppåt
const LIGG = new Map();
function liggande(n){ let c = LIGG.get(n); if(c) return c; const f = FI.gastBild(n, 7, 1, 2); c = document.createElement('canvas'); c.width = f.height; c.height = f.width; const g = c.getContext('2d'); g.translate(0, f.width); g.rotate(-Math.PI / 2); g.drawImage(f, 0, 0); LIGG.set(n, c); return c; }

// x, y är rummets övre vänstra hörn. q = gästen, s = platsen
export function ritaGast(q, s, x, y, t, r){
  const [dx, gor, dir] = s, gx = x + dx, F0 = (b, yy = 1, d = dir, u = 1) => R.spr(FI.gastBild(q.n, b, d, u), gx, y + yy), hand = (b, hx, hy) => R.spr(b, dir > 0 ? gx + hx : gx + 20 - hx - b.width, y + hy), l = Math.floor(t * 2 + q.n) % 4;
  if(gor === 'sover'){ const c = TACKE()[utseende(r?.n || 1)]; R.klippa(x + 4, y + 2, 14, 24, () => R.spr(liggande(q.n), x - 3, y + 8)); R.rect(x + 16, y + 19, 10, 1, c[0]); R.rect(x + 15, y + 20, 12, 2, c[1]); R.rect(x + 25, y + 21, 2, 1, c[2]); for(let i = 0; i < 2; i++){ const p = (t * .35 + i * .5) % 1; R.alfa(1 - p, () => R.spr(zet(), x + 18 + i * 3 + Math.round(Math.sin(p * 6)), y + 11 - p * 11)); } }
  else if(gor === 'dricker'){ F0(5, -1); hand(mugg(), l === 3 ? 13 : 14, l === 3 ? 13 : 18); }
  else if(gor === 'glass'){ F0(5, -1); hand(glass(), 14, l === 3 ? 10 : 14); }
  else if(gor === 'ater'){ F0(5, -1); hand(gaffel(), 14, l % 2 ? 12 : 17); }
  else if(gor === 'laser'){ F0(5, -1); hand(bok(), 11, 16 + (l === 3 ? 1 : 0)); }
  else if(gor === 'solar'){ F0(l === 3 ? 7 : 5, -2); }
  else if(gor === 'sitter') F0(5, -1);
  else if(gor === 'tittar') R.klippa(x, y, RB, 22, () => F0(4, 2 + (l === 3 ? -1 : 0)));
  else if(gor === 'bollar') R.klippa(x, y, RB, 23, () => F0(6, Math.round(Math.abs(Math.sin(t * 4 + q.n)) * -4) + 6));
  else if(gor === 'hoppar') F0(6, 1 - Math.round(Math.abs(Math.sin(t * 5 + q.n)) * 4));
  else if(gor === 'springer'){ F0(Math.floor(t * 9) % 4, -3); if(Math.floor(t * 3) % 2) hand(bild('svett', 3, 4, (P) => { P.rect(1, 1, 1, 2, F.vatten[0]); }, false), 1, 6); }
  else if(gor === 'lyfter') F0(l % 2 ? 6 : 4, l % 2 ? 0 : 2);
  else if(gor === 'golf'){ const n = l === 3 ? 1 : 0; F0(4, 1); hand(klubba(n), n ? 2 : 10, n ? 7 : 12); }
  else if(gor === 'jublar') F0(Math.floor(t * 3 + q.n) % 3 ? 4 : 6, 1);
  else if(gor === 'dansar'){ const v = Math.floor(t * 1.2) % 2 ? 1 : -1; R.spr(FI.gastBild(q.n, Math.floor(t * 4 + q.n) % 2 ? 6 : 4, dir * v, 1), gx + v * 2, y + 1); }
  else if(gor === 'kikar') F0(4, 1);
  else if(gor === 'aker'){ const p = (t * .45 + q.n * .37) % 1.35; if(p < 1){ const i = p * 30, hy = 5 + i * .52 + 2.4 * Math.sin(i / 3.6); R.klippa(x, y - 6, RB, RH + 2, () => R.spr(FI.gastBild(q.n, 5, 1, 1), x + 3 + i, y + hy - 25)); } else if(p < 1.2){ for(let i = 0; i < 5; i++) R.rect(x + 40 + i * 3, y + 23 - Math.abs(2 - i) - (p - 1) * 30, 2, 2, 0xffffff); } }
  else F0(4, 1);
}
// besättningen: plats, höjd och om de står bakom en disk
const DISK = { kaffe: [13, 19], fruktbar: [18, 19], glassbar: [18, 19], butik: [30, 19] };
const STALLE = { matsal: 26, bibliotek: 13, teater: 15, balsal: 34 };
export const personalX = (typ) => DISK[typ]?.[0] ?? STALLE[typ] ?? 36;
export function ritaPersonal(id, typ, x, y, t){
  const d = DISK[typ], px = x + personalX(typ), py = y + (d ? -3 : typ === 'teater' ? -5 : 1), l = Math.floor(t * 2) % 4;
  const fig = (b, dir = -1) => { if(d) R.klippa(px, y + 1, 20, 18, () => R.spr(FI.npc(id, b, dir), px, py)); else R.spr(FI.npc(id, b, dir), px, py); };
  if(id === 'kock'){ fig(4, 1); const hx = px + 14, hy = y + (d ? 14 : 17), p = (t * .8) % 1.6; R.spr(panna(), hx, hy); if(p < 1){ const h = Math.sin(p * Math.PI) * 11; R.spr(platt(p > .25 && p < .75 && Math.floor(p * 12) % 2 ? 1 : 0), hx + 1, hy - 2 - h); } else R.spr(platt(0), hx + 1, hy - 2); }
  else if(id === 'badvakt'){ const v = (t % 5) < 1.2; fig(v ? 6 : 4); R.rect(px + 2, py + 18, 3, 2, 0xf0b541); R.rect(px + 2, py + 18, 1, 1, 0xfff0a0); if(v && Math.floor(t * 8) % 2) for(const [a, b, w, h] of [[-6, 14, 4, 1], [-7, 18, 5, 1], [-6, 22, 4, 1]]) R.rect(px + a, py + b, w, h, 0xffffff); }
  else if(id === 'musiker'){ const n = Math.floor(t * 2.5) % 2; fig(4); R.spr(spel(n), px + (n ? 1 : 3), py + 18); for(let i = 0; i < 2; i++){ const p = (t * .5 + i * .5) % 1; R.alfa(1 - p, () => R.spr(not(i ? RO[1] : H.hav[2]), px - 6 + i * 4 + Math.sin(p * 7) * 2, py + 12 - p * 14)); } }
  else if(id === 'steward'){ fig(l === 3 ? 6 : 4); R.spr(vippa(), px - 4 + (Math.floor(t * 6) % 2 ? 2 : 0), py + 13); }
  else if(id === 'vardinna'){ fig(l === 3 ? 6 : 4); if(typ === 'bibliotek') R.spr(bok(), px - 1, py + 18); else R.spr(paket(), px - 3, d ? y + 11 : py + 17); }
  else if(id === 'maskinist'){ fig(4); R.spr(nyckel(Math.floor(t * 3) % 2), px - 4, py + 15); }
  else fig(l === 3 ? 6 : 4);
}
export { nyckel };
// dagens gåva: paketet och locket var för sig, så att locket kan flyga av
export const gavolada = () => bild('gavolada', 40, 28, (P) => { P.rect(3, 1, 34, 25, RO[1]); P.rect(3, 1, 3, 25, RO[0]); P.rect(32, 1, 5, 25, RO[2]); P.rect(3, 24, 34, 2, RO[2]); P.rect(17, 1, 6, 25, G[1]); P.rect(17, 1, 2, 25, G[0]); P.rect(22, 1, 1, 25, G[2]); });
export const gavolock = () => bild('gavolock', 46, 22, (P) => { rund(P, 2, 12, 42, 8, RO); P.rect(20, 12, 6, 8, G[1]); P.rect(20, 12, 2, 8, G[0]); for(const d of [-1, 1]){ P.ellips(23 + d * 6, 7, 5, 4, G[1]); P.ellips(23 + d * 6, 7, 2, 2, G[3]); P.px(23 + d * 8, 4, G[0]); P.rect(23 + d * 6 - 2, 4, 3, 1, G[0]); } rund(P, 21, 7, 5, 6, G); });
