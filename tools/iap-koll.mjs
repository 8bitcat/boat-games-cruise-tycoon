// kontrollerar butikstexternas och köpens längder på alla språk: node tools/iap-koll.mjs
import fs from 'fs';
const G = { Name: 30, Subtitle: 30, 'Promotional Text': 170, Description: 4000, Keywords: 100 }, K = ['startkista', 'alltombord', 'berit', 'tropik', 'parlpase', 'parlskatt']; let fel = 0;
const F = (t) => { fel++; console.log('FEL', t); };
for (const loc of ['en', '', 'de-DE', 'fr-FR', 'es-ES', 'it', 'pt-BR', 'nl-NL', 'da', 'no', 'fi', 'pl', 'tr', 'id', 'ms']) {
  const f = `app/appstore${loc ? '-' + loc : ''}.md`; if (!fs.existsSync(f)) { F('saknas ' + f); continue; } const s = fs.readFileSync(f, 'utf8').replace(/\r/g, '');
  for (const [k, m] of Object.entries(G)) { const b = s.match(new RegExp(`\\*\\*${k}\\*\\*\\n\`\`\`\\n([\\s\\S]*?)\\n\`\`\``))?.[1]; if (!b) F(`${f} ${k} saknas`); else { if (b.length > m) F(`${f} ${k} ${b.length}/${m}`); if (/\p{Extended_Pictographic}/u.test(b)) F(`${f} ${k} emoji`); if (/\b(free|gratis|gratuit|gratuito|kostenlos|ilmai\w*|darmow\w*|ücretsiz|percuma)\b/i.test(b)) F(`${f} ${k} prisord`); if (k === 'Keywords' && /, |,,/.test(b)) F(`${f} ${k} mellanslag`); } }
  if (loc === 'en' || loc === '') continue; const i = `app/iap-${loc}.json`; if (!fs.existsSync(i)) { F('saknas ' + i); continue; } const J = JSON.parse(fs.readFileSync(i, 'utf8'));
  for (const k of K) { const [n, d] = J[k] || []; if (!n || !d) F(`${i} ${k} saknas`); else if (n.length > 30 || d.length > 45) F(`${i} ${k} ${n.length}/30 ${d.length}/45`); }
}
console.log(fel ? fel + ' fel' : 'alla texter ok');
