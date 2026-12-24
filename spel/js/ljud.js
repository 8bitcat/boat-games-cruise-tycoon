// Allt ljud görs här i kod med WebAudio: lugn bossanova på marimba och bas, vågor, måsar, visselpipa och mynt. Inga ljudfiler.
import { NYCKEL } from './config.js';
const LK = NYCKEL + '.ljud';
export const L = (() => { const d = { musik: true, ljud: true, skaka: true }; try { Object.assign(d, JSON.parse(localStorage.getItem(LK) || '{}')); } catch { /* inget */ } return d; })();
export const sparaLjud = () => { try { localStorage.setItem(LK, JSON.stringify(L)); } catch { /* inget */ } if(ut) { ut.m.gain.value = L.musik ? .34 : 0; ut.e.gain.value = L.ljud ? .7 : 0; ut.v.gain.value = L.ljud ? .05 : 0; } };
let ac = null, ut = null, brus = null;
export function vack(){
  if(ac){ if(ac.state !== 'running') ac.resume?.().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return; try { ac = new AC(); } catch { return; }
  const n = () => { const g = ac.createGain(); g.connect(ac.destination); return g; }; ut = { m: n(), e: n(), v: n() };
  brus = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = brus.getChannelData(0); let b = 0; for(let i = 0; i < d.length; i++){ b = b * .97 + (Math.random() * 2 - 1) * .1; d[i] = b * 3; }
  const s = ac.createBufferSource(); s.buffer = brus; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; const lg = ac.createGain(); lg.gain.value = .6; const o = ac.createOscillator(), og = ac.createGain(); o.frequency.value = .13; og.gain.value = .4; o.connect(og).connect(lg.gain); o.start(); s.connect(f).connect(lg).connect(ut.v); s.start();
  sparaLjud(); nasta = ac.currentTime + .1; setInterval(spela, 120); ac.resume?.().catch(() => {});
}
addEventListener('visibilitychange', () => { if(!ac) return; if(document.hidden) ac.suspend?.().catch(() => {}); else { ac.resume?.().catch(() => {}); nasta = Math.max(nasta, ac.currentTime + .1); } });
function ton(f, t, l, v, o = {}){ const s = ac.createOscillator(), g = ac.createGain(); s.type = o.typ || 'sine'; s.frequency.setValueAtTime(f, t); if(o.till) s.frequency.exponentialRampToValueAtTime(o.till, t + l); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.in || .004)); g.gain.exponentialRampToValueAtTime(.0001, t + l); s.connect(g).connect(o.ut || ut.e); s.start(t); s.stop(t + l + .02); }
function sus(t, l, v, f, o = {}){ const s = ac.createBufferSource(); s.buffer = brus; s.loop = true; const q = ac.createBiquadFilter(); q.type = o.typ || 'bandpass'; q.frequency.setValueAtTime(f, t); if(o.till) q.frequency.exponentialRampToValueAtTime(o.till, t + l); const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.in || .01)); g.gain.exponentialRampToValueAtTime(.0001, t + l); s.connect(q).connect(g).connect(o.ut || ut.e); s.start(t, Math.random()); s.stop(t + l); }
const N = (n) => 440 * 2 ** ((n - 69) / 12);
const E = {
  mynt(t){ const p = [83, 85, 88][Math.floor(Math.random() * 3)]; ton(N(p), t, .12, .16, { typ: 'triangle' }); ton(N(p + 5), t + .05, .22, .14, { typ: 'triangle' }); },
  tryck(t){ ton(520, t, .06, .12, { typ: 'triangle', till: 380 }); }, nej(t){ ton(190, t, .1, .16, { typ: 'triangle' }); ton(160, t + .09, .14, .16, { typ: 'triangle' }); },
  panel(t){ sus(t, .16, .16, 900, { till: 1800 }); }, bygg(t){ for(const d of [0, .14, .28]){ sus(t + d, .06, .5, 1300); ton(210, t + d, .07, .2, { typ: 'square', till: 120 }); } ton(N(79), t + .46, .3, .16, { typ: 'triangle' }); ton(N(84), t + .54, .4, .16, { typ: 'triangle' }); },
  upp(t){ [72, 76, 79].forEach((n, i) => ton(N(n), t + i * .06, .22, .15, { typ: 'triangle' })); }, stort(t){ [67, 72, 76, 79, 84].forEach((n, i) => ton(N(n), t + i * .09, .5, .16, { typ: 'triangle' })); [72, 76, 79].forEach((n) => ton(N(n), t + .5, .9, .09, { typ: 'triangle' })); },
  vissla(t){ for(const d of [0, .32]) for(const f of [392, 494]){ ton(f * .5, t + d, d ? .9 : .24, .14, { typ: 'sawtooth', in: .05 }); ton(f, t + d, d ? .9 : .24, .08, { typ: 'triangle', in: .05 }); } sus(t, 1.2, .16, 700, { in: .1 }); },
  klocka(t){ for(const d of [0, .42]) for(const [f, v] of [[1180, .16], [2350, .07], [3110, .04]]) ton(f, t + d, 1.2, v); }, plask(t){ sus(t, .35, .5, 1500, { till: 400 }); ton(500, t, .12, .1, { till: 180 }); },
  mas(t){ for(const d of [0, .22, .4]) ton(1250, t + d, .18, .035, { typ: 'sawtooth', till: 820, in: .03 }); }, stjarna(t){ [84, 88, 91].forEach((n, i) => ton(N(n), t + i * .07, .3, .1)); }, onskan(t){ ton(N(76), t, .12, .12, { typ: 'triangle' }); ton(N(83), t + .08, .25, .13, { typ: 'triangle' }); },
  parla(t){ ton(N(91), t, .4, .1); ton(N(96), t + .07, .5, .08); }, jama(t){ ton(560, t, .32, .07, { typ: 'sawtooth', till: 430, in: .08 }); },
};
export function sfx(n){ if(!ac || !L.ljud || ac.state !== 'running') return; try { E[n]?.(ac.currentTime + .005); } catch { /* inget */ } }
export function skaka(k = 'LIGHT'){ if(!L.skaka) return; try { const h = window.Capacitor?.Plugins?.Haptics; if(h) h.impact({ style: k })?.catch?.(() => {}); } catch { /* inget */ } }
// ---------- musiken: 16 takter bossa som byter tonart med hamnen ----------
const ACK = [[0, 4, 7, 11], [9, 12, 16, 19], [2, 5, 9, 12], [7, 11, 14, 17], [4, 7, 11, 14], [9, 13, 16, 19], [2, 5, 9, 12], [7, 11, 14, 17]];
const MEL = [[4, 0, -1, 7, -1, 9, -1, 7], [4, -1, 2, 4, -1, -1, 0, -1], [5, -1, 9, -1, 12, -1, 9, 5], [2, -1, -1, 5, -1, 4, 2, -1], [7, -1, 11, -1, 7, 4, -1, 2], [1, -1, 4, -1, 9, -1, 7, -1], [5, 7, 9, -1, 5, -1, 2, -1], [-1, 2, -1, 5, 2, -1, -1, -1]];
let nasta = 0, slag = 0; export const M = { grund: 60 };
export const TONART = { kust: 60, sol: 62, tropik: 65, dimma: 57, norr: 55, is: 58, kvall: 63 };
function spela(){
  if(!ac || ac.state !== 'running') return; if(!L.musik){ nasta = ac.currentTime + .1; return; } const st = .215;
  if(nasta < ac.currentTime - .5) nasta = ac.currentTime + .05;
  while(nasta < ac.currentTime + .35){
    const takt = Math.floor(slag / 8) % 16, s = slag % 8, a = ACK[takt % 8], g = M.grund, t = nasta + (s % 2 ? .018 : 0), u = { ut: ut.m };
    if([0, 3, 4, 7].includes(s)) ton(N(g - 24 + (s === 3 || s === 4 ? a[2] % 12 : a[0] % 12)), t, .42, .32, { ...u, typ: 'triangle' });
    if([1, 3, 6].includes(s)) for(const n of a.slice(1)) ton(N(g + (n % 12)), t, .2, .06, { ...u, typ: 'triangle' });
    const m = MEL[takt % 8][s]; if(m >= 0 && !(takt >= 12 && s % 2)){ const f = N(g + 12 + m + (takt >= 8 && takt < 12 ? 12 : 0)); ton(f, t, .5, .19, u); ton(f * 4, t, .09, .05, u); }
    if(s % 2 === 0) sus(t, .04, .05, 6500, { ...u, typ: 'highpass' }); if(s === 3 || s === 6) sus(t, .05, .09, 2300, u); slag++; nasta += st;
  }
  if(L.ljud && Math.random() < .004) E.mas(ac.currentTime);
}
