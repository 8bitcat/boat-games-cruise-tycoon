// Plockar ut alla texter i spelet (par ['English', 'Svenska'] i spel/js) till tools/texter.json: { "English": "Svenska" }.
// Översättningarna ligger i spel/js/i18n/<språk>.js med engelskan som nyckel. Kör: node tools/texter.mjs
import fs from 'fs';
const DIR = 'spel/js', FILER = ['skarm.js', 'data.js', 'shop.js', 'notify.js', 'rate.js', 'nytt.js'];
const RE = /\[\s*(?:'((?:[^'\\]|\\.)*)'|"([^"]*)")\s*,\s*'((?:[^'\\]|\\.)*)'\s*\]/g;
const ut = {};
for (const f of FILER) {
  const s = fs.readFileSync(`${DIR}/${f}`, 'utf8');
  for (const m of s.matchAll(RE)) {
    const en = (m[1] ?? m[2]).replace(/\\'/g, "'"), sv = m[3].replace(/\\'/g, "'");
    if (s.slice(m.index - 3, m.index) !== 'tr(' && /^[a-z0-9_]+$/.test(en) && /^[a-z0-9_]+$/.test(sv)) continue;   // id-par (ritordning m.m.), ingen text
    ut[en] = sv;
  }
}
const { TEMA } = await import('../spel/js/data.js'); for (const q of TEMA) ut[q.namn[0]] = q.namn[1];
delete ut.English;
fs.writeFileSync('tools/texter.json', JSON.stringify(ut, null, 1) + '\n');
console.log(`${Object.keys(ut).length} texter → tools/texter.json`);
