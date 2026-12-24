// Duken: allt mäts i bildpunkter (en bildpunkt = U skärmpunkter, alltid ett heltal). Text, paneler, knappar och tryckytor.
import { F, H, css, mix } from './pix.js';
export let g = null, W = 195, HJ = 422, U = 2, TOPP = 0, BOTTEN = 0, DPR = 2;
let duk = null;
const Q = new URLSearchParams(location.search);
export function start(c){ duk = c; g = c.getContext('2d', { alpha: false }); mat(); addEventListener('resize', mat); setTimeout(mat, 400); }
export function mat(){
  const w = innerWidth, h = innerHeight; DPR = Math.min(4, Math.max(1, Math.round(devicePixelRatio || 1)));
  U = Math.max(1, Math.min(Math.round(w / 195), Math.floor(h / 330))) || 2; if(w < 360) U = Math.max(1, Math.floor(w / 160));
  W = Math.floor(w / U); HJ = Math.floor(h / U); duk.width = Math.round(w * DPR); duk.height = Math.round(h * DPR); duk.style.width = w + 'px'; duk.style.height = h + 'px';
  const s = getComputedStyle(document.documentElement), n = Q.get('notch')?.split(',').map(Number) || [parseFloat(s.getPropertyValue('--st')) || 0, parseFloat(s.getPropertyValue('--sb')) || 0];
  TOPP = Math.ceil(n[0] / U); BOTTEN = Math.ceil(n[1] / U);
}
export function ram(){ g.setTransform(U * DPR, 0, 0, U * DPR, 0, 0); g.imageSmoothingEnabled = false; g.globalAlpha = 1; }
export const rect = (x, y, w, h, c) => { g.fillStyle = typeof c === 'number' ? css(c) : c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export const spr = (c, x, y, s = 1) => { if(c) g.drawImage(c, Math.round(x), Math.round(y), c.width * s, c.height * s); };
export const alfa = (a, f) => { const f0 = g.globalAlpha; g.globalAlpha = f0 * a; f(); g.globalAlpha = f0; };
// ---------- text ----------
export const BRUN = 0x4a2c20, LJUS = 0xfff8ec;
const font = (s, b) => `${b ? 700 : 400} ${s}px Pix`;
export function bredd(t, s = 6, b = 0){ g.font = font(s, b); return g.measureText(t).width; }
// o: s storlek, c färg, a 'v'|'m'|'h', b fet, max största bredd (texten krymps och kortas sist), k kontur
export function txt(t, x, y, o = {}){
  t = String(t); let s = o.s || 6; const b = o.b ?? 1; g.font = font(s, b); let w = g.measureText(t).width;
  if(o.max && w > o.max){ s = Math.max(Math.min(5.5, s), s * o.max / w); g.font = font(s, b); w = g.measureText(t).width; if(w > o.max + .5){ let u = t; while(u.length > 2 && g.measureText(u + '…').width > o.max) u = u.slice(0, -1); t = u.trimEnd() + '…'; w = g.measureText(t).width; trunk.add(String(arguments[0])); } }
  const vx = o.a === 'm' ? x - w / 2 : o.a === 'h' ? x - w : x; g.textBaseline = 'alphabetic';
  if(o.k != null){ g.lineJoin = 'round'; g.lineWidth = o.kb || 2; g.strokeStyle = css(o.k); g.strokeText(t, vx, y); }
  g.fillStyle = css(o.c ?? BRUN); g.fillText(t, vx, y); return w;
}
export const trunk = new Set();                              // kortade texter: proven kollar att den är tom på alla språk
export function rader(t, w, s = 6, b = 0){
  g.font = font(s, b); const ut = []; let r = '';
  for(const o of String(t).split(' ')){ const n = r ? r + ' ' + o : o; if(g.measureText(n).width > w && r){ ut.push(r); r = o; } else r = n; }
  if(r) ut.push(r); return ut;
}
export function stycke(t, x, y, w, o = {}){ const s = o.s || 6, lh = o.lh || Math.round(s * 1.3), l = rader(t, w, s, o.b ?? 0); l.forEach((r, i) => txt(r, o.a === 'm' ? x + w / 2 : x, y + i * lh, { b: 0, ...o, s })); return l.length * lh; }
// ---------- tryckytor ----------
export let HIT = []; let ytor = [], klipp = null;
export const nyBild = () => { ytor = []; };
export const slutBild = () => { HIT = ytor; };
// minst 22 bildpunkter (44 punkter) åt varje håll
export function hit(id, x, y, w, h, fn, o = {}){
  if(!o.exakt){ if(w < 22){ x -= (22 - w) / 2; w = 22; } if(h < 22){ y -= (22 - h) / 2; h = 22; } }
  if(klipp){ const y2 = Math.min(y + h, klipp.y + klipp.h); y = Math.max(y, klipp.y); h = y2 - y; if(h < 5) return; }
  ytor.push({ id, x, y, w, h, fn, ...o });
}
export const rensaHit = () => { ytor = []; };
export function klippa(x, y, w, h, f){ g.save(); g.beginPath(); g.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); g.clip(); const k = klipp; klipp = { y, h }; f(); klipp = k; g.restore(); }
export const nere = { id: null, t: 0 };
// ---------- plattor ----------
export function platta(x, y, w, h, r, o = {}){       // r = [ljus, bas, skugga, kant]
  x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); const k = o.kant ?? r[3] ?? F.kontur;
  if(w > 12 && h > 10){   // rundade hörn: två steg i kanten och en ljus prick där ljuset träffar
    rect(x + 2, y, w - 4, h, k); rect(x, y + 2, w, h - 4, k); rect(x + 1, y + 1, w - 2, h - 2, k); rect(x + 2, y + 1, w - 4, h - 2, r[1]); rect(x + 1, y + 2, w - 2, h - 4, r[1]); rect(x + 2, y + 1, w - 4, 1, r[0]); rect(x + 1, y + 2, 1, h - 5, r[0]); rect(x + 2, y + h - 2, w - 4, 1, r[2]); rect(x + w - 2, y + 3, 1, h - 5, r[2]); rect(x + 2, y + 2, 1, 1, r[0]); rect(x + w - 3, y + h - 3, 1, 1, r[2]); return;
  }
  rect(x + 1, y, w - 2, h, k); rect(x, y + 1, w, h - 2, k); rect(x + 1, y + 1, w - 2, h - 2, r[1]); rect(x + 1, y + 1, w - 2, 1, r[0]); rect(x + 1, y + 1, 1, h - 2, r[0]); rect(x + 1, y + h - 2, w - 2, 1, r[2]); rect(x + w - 2, y + 2, 1, h - 3, r[2]);
}
export const FARG = {
  gron: [0xb8e070, 0x86c04a, 0x4c8a36, 0x2c4a28], gul: [0xfff0a0, 0xf0b541, 0xb87a28, 0x5c3a1c], lila: [0xe0b8f0, 0xa874d0, 0x6a3e98, 0x3a2250], rod: [0xff9a84, 0xd9573f, 0x98302e, 0x4c1c20],
  tra: [0xf0c890, 0xd09a5c, 0x94602e, 0x4c2c1c], gra: [0xdcd4c4, 0xb8ae9e, 0x867c70, 0x504840], hav: [0xa8e8e0, 0x4fb0b4, 0x2c7884, 0x1a4450], papper: [0xfffaf0, 0xfff0d0, 0xdcc090, 0x7a5236], natt: [0x6e84a0, 0x3c5068, 0x222e40, 0x141c28],
};
export const papper = (x, y, w, h) => platta(x, y, w, h, FARG.papper);
const TC = { gron: 0x20381c, gul: 0x4c2c10, lila: 0xffffff, rod: 0xffffff, tra: 0x3c2014, gra: 0x4c443c, hav: 0x123840, papper: BRUN, natt: LJUS };
// knapp med läpp: o = { t text, i ikon, f färg, av (grå men svarar), s textstorlek, under liten rad }
export function knapp(id, x, y, w, h, o, fn){
  const n = nere.id === id, f = o.av ? 'gra' : o.f || 'gron', r = FARG[f], dy = n ? 1 : 0; x = Math.round(x); y = Math.round(y);
  if(o.puls && !n && Math.floor(performance.now() / 400) % 2) { rect(x - 1, y + 2, w + 2, h - 3, 0xfff0a0); rect(x + 1, y - 1, w - 2, h + 2, 0xfff0a0); }
  rect(x + 2, y + 2, w - 4, h - 1, r[3]); rect(x, y + 3, w, h - 4, r[3]); rect(x + 1, y + 3, w - 2, h - 3, r[3]); platta(x, y + dy, w, h - 1 - dy, [r[0], r[1], r[1], r[3]]);
  if(!n){ rect(x + 2, y + h - 3, w - 4, 1, r[2]); rect(x + 1, y + h - 5, w - 2, 2, r[2]); } const gl = mix(r[0], 0xffffff, .55); rect(x + 4, y + 2 + dy, Math.min(12, w * .22), 1, gl); rect(x + 6 + Math.min(12, w * .22), y + 2 + dy, 2, 1, gl);
  const c = TC[f], iw = o.i ? (o.t && w < 60 ? 18 : 20) : 0, s = o.s || 7, tw = o.t ? Math.min(bredd(o.t, s, 1), w - iw - 6) : 0; let vx = x + (w - tw - (o.i ? iw + (o.t ? 0 : 0) : 0)) / 2; const my = y + dy + (h - 2) / 2;
  if(o.i){ spr(o.i, o.t ? vx - 1 : x + (w - 18) / 2, my - 9); vx += iw; }
  if(o.t) txt(o.t, vx, my + s * .35, { s, c, max: w - iw - 6 });
  hit(id, x, y, w, h, fn, { knapp: 1 });
}
export function stapel(x, y, w, h, d, r = FARG.gron, bak = 0xc8a878){ rect(x + 1, y, w - 2, h, 0x5c3a28); rect(x, y + 1, w, h - 2, 0x5c3a28); rect(x + 1, y + 1, w - 2, h - 2, bak); rect(x + 1, y + 1, w - 2, 1, mix(bak, 0x5c3a28, .35)); const b = Math.round((w - 2) * Math.max(0, Math.min(1, d))); if(b > 0){ rect(x + 1, y + 1, b, h - 2, r[1]); rect(x + 1, y + 1, b, 1, r[0]); if(h > 4) rect(x + 1, y + h - 2, b, 1, r[2]); if(b > 3 && b < w - 3) rect(x + b, y + 1, 1, h - 2, r[0]); } }
// ---------- tal ----------
export function fmt(n){
  n = Math.floor(n); if(n < 10000) return n.toLocaleString('sv-SE').replace(/\s/g, '\u00a0');
  for(const [m, t] of [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']]) if(n >= m){ const x = n / m; return (x >= 100 ? Math.floor(x) : (Math.floor(x * 10) / 10)) + t; } return String(n);
}
export const tid = (s) => { s = Math.ceil(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${m}:${String(s % 60).padStart(2, '0')}`; };
export const tidKort = (s) => { const h = Math.floor(s / 3600), m = Math.round(s / 60) % 60; if(h > 9) return Math.round(s / 3600) + ' h'; return s < 60 ? Math.ceil(s) + ' s' : h ? h + ' h' + (m ? ' ' + m + ' min' : '') : m + ' min'; };
