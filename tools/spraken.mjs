// Översättningarna skrivs i tools/sprak/<kod>.txt, en rad per text: radnumret i tools/sprak/_ordning.txt, |, översättningen.
// node tools/spraken.mjs → spel/js/i18n/<kod>.js. Nya texter läggs sist i _ordning.txt och i varje språkfil.
import fs from 'fs';
const EN = JSON.parse(fs.readFileSync('tools/texter.json', 'utf8')), O = 'tools/sprak/_ordning.txt'; fs.mkdirSync('tools/sprak', { recursive: true }); fs.mkdirSync('spel/js/i18n', { recursive: true });
const ord = fs.existsSync(O) ? fs.readFileSync(O, 'utf8').trim().split('\n') : []; const nya = Object.keys(EN).filter((k) => !ord.includes(k)); if (nya.length) { fs.writeFileSync(O, [...ord, ...nya].join('\n') + '\n'); console.log('nya rader:', nya.length); nya.length < 40 && console.log(nya.join('\n')); }
const alla = [...ord, ...nya];
for (const f of fs.readdirSync('tools/sprak').filter((f) => /^[a-z]{2}\.txt$/.test(f))) { const r = fs.readFileSync('tools/sprak/' + f, 'utf8').replace(/\r/g, '').replace(/\n+$/, '').split('\n'); const ut = {}; for (const l of r) { const m = l.match(/^(\d+)\|(.*)$/); if (!m) { console.log(f, 'trasig rad:', l); continue; } const k = alla[m[1] - 1]; if (k in EN) ut[k] = m[2].trim(); } fs.writeFileSync('spel/js/i18n/' + f.slice(0, 2) + '.js', '// gjord av tools/spraken.mjs, ändra i tools/sprak\nexport default ' + JSON.stringify(ut, null, 1) + ';\n'); }
