// filmar guiden och första resan i verklig tid → %TEMP%/film/*.webm, och mäter bildtakten
const T = require('os').tmpdir().replace(/\\/g, '/') + '/film';
require('./pw.cjs').kor(async (_, b, __, bl) => {
  const c = await bl.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, recordVideo: { dir: T, size: { width: 390, height: 844 } } }), p = await c.newPage(); p.on('pageerror', (e) => console.log('SIDFEL', e.message));
  await p.goto(b + '/index.html?lang=sv&notch=59,34&testkop=1'); await p.waitForFunction(() => window.__spel); await p.waitForTimeout(900);
  await p.evaluate(() => { let f = performance.now(); window.__ms = []; (function r(t) { __ms.push(t - f); f = t; requestAnimationFrame(r); })(f); });
  const tryck = async (id) => { const r = await p.evaluate((i) => { const q = __spel.R.HIT.filter((h) => h.id === i).at(-1); return q && { x: (q.x + q.w / 2) * __spel.R.U, y: (q.y + q.h / 2) * __spel.R.U }; }, id); if (r) await p.mouse.click(r.x, r.y); };
  await tryck('spela'); const t0 = Date.now();
  while (Date.now() - t0 < 30000) { await p.waitForTimeout(900); const g = await p.evaluate(() => { const g = __spel.GU(), h = __spel.R.HIT.find((q) => q.guide) || __spel.R.HIT.find((q) => q.id === 'guideslut'); return g ? { m: h?.id } : { klar: 1 }; }); if (g.klar) break; if (g.m) { console.log(((Date.now() - t0) / 1000).toFixed(1), g.m); await tryck(g.m); } }
  await p.waitForTimeout(2500); console.log(await p.evaluate(() => { const m = __ms.slice(5).sort((a, b) => a - b); return `bilder ${m.length}, median ${m[m.length >> 1].toFixed(1)} ms, p95 ${m[Math.floor(m.length * .95)].toFixed(1)} ms`; }));
  const v = p.video(); await c.close(); console.log(await v.path());
}).catch((e) => console.log(e.message));
