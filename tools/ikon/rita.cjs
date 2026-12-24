// node tools/ikon/rita.cjs → spel/assets/ui/appicon.png (1024) och splash.png (2732), RGB utan alfa
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), U = path.join(__dirname, '../../spel/assets/ui');
require('../prov/pw.cjs').kor(async (p, b) => { await p.goto(b + '/ikon/ikon.html'); await p.waitForFunction(() => document.title === 'klar', null, { timeout: 9000 }).catch(() => {});
  for (const [id, f] of [['i', 'appicon'], ['s', 'splash']]) { const d = await p.evaluate((i) => document.getElementById(i).toDataURL('image/png'), id); fs.writeFileSync(path.join(U, f + '.png'), Buffer.from(d.split(',')[1], 'base64')); }
  execFileSync('python', ['-c', "import sys;from PIL import Image\nfor f in sys.argv[1:]: i=Image.open(f).convert('RGB'); i=i.crop((2,2,2734,2734)) if i.size[0]==2736 else i; i.save(f,optimize=True); print(f[-12:],i.size,i.mode)", path.join(U, 'appicon.png'), path.join(U, 'splash.png')], { stdio: 'inherit' });
}).catch((e) => console.log(e.message));
