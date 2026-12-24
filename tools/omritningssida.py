"""Tornsidan med före och efter: python tools/omritningssida.py <ut-mapp> <temp-mapp>
Läser tools/out/omritning/<namn>-fore.png och provens bilder i temp-mappen."""
import sys, os, shutil
from PIL import Image, ImageChops
UT, T = sys.argv[1], sys.argv[2]; O = 'tools/out/omritning'; os.makedirs(UT + '/b', exist_ok=True)
S = [('Spelet', [('spel', 'Fartyget i hamn'), ('segla', 'Till sjöss'), ('cg-00', 'Startskärmen')]),
 ('Rummen', [('cruise-rum', 'Alla 20 rum, nivå 1 och 20'), ('cruise-rum2', 'Fem utseenden per rum, del 1'), ('cruise-rum2_i_8', 'Fem utseenden per rum, del 2'), ('cruise-rum2_i_16', 'Fem utseenden per rum, del 3')]),
 ('Figurer och ikoner', [('cruise-fig', 'Gäster, besättning och Tross'), ('cruise-ikon', 'Ikoner, dekorationer och souvenirer')]),
 ('Ikon och App Store', [('appicon', 'Appikonen'), ('butik1', 'App Store-bild 1'), ('butik3', 'App Store-bild 3')]),
 ('Bygga och resa', [('rum', 'Rummets ruta: nu och nästa utseende'), ('varv', 'Varvet'), ('farg', 'Skrovfärger'), ('karta', 'Sjökortet'), ('kartalast', 'Låst hamn'), ('bygg', 'Bygg'), ('inred', 'Inred'), ('personal', 'Besättningen'), ('framme', 'Framme i hamnen')]),
 ('Kajutan', [('hylla', 'Hyllan'), ('gast', 'Hedersgästen'), ('tema', 'Månadens resa'), ('van', 'Vänner')]),
 ('Belöningar och butik', [('upplast', 'Något nytt'), ('klass', 'Större fartyg'), ('rad', 'Full souvenirrad'), ('tema2', 'Månadens dekoration'), ('gava', 'Dagens gåva'), ('borta', 'Välkommen tillbaka'), ('butik', 'Butiken'), ('erbj1', 'Startkistan'), ('erbj2', 'Tropikpaketet'), ('tack', 'Tack'), ('brist', 'Mynt fattas')]),
 ('Guiden', [('cg-01', 'Steg 1'), ('cg-02', 'Steg 2'), ('cg-04', 'Steg 4'), ('cg-07', 'Steg 7'), ('cg-08', 'Steg 8'), ('cg-10', 'Steg 10'), ('cg-12', 'Steg 12')]),
 ('Menyer', [('mal', 'Vägen framåt'), ('paus', 'Paus'), ('inst', 'Inställningar'), ('notis', 'Påminnelsen'), ('sprak', 'Språk'), ('fler', 'Fler spel')])]
NYA = [('cruise-hamn', 'Hamnarna 1–4'), ('cruise-hamn_i_4', 'Hamnarna 5–8'), ('cruise-hamn_i_8', 'Hamnarna 9–12'), ('cruise-skepp', 'Fartygets delar')]

def kalla(n):
    if n == 'appicon': return 'spel/assets/ui/appicon.png'
    if n in ('butik1', 'butik3'): return f'app/store/skarmbilder/sv/iphone69-{n[-1]}.png'
    return f'{T}/{n}.png' if n[:3] in ('cg-', 'cru') else f'{T}/cr-sv-{n}.png'

def jpg(p, ut):
    i = Image.open(p).convert('RGB')
    if ut.startswith('cruise-'):   # klipp bort den tomma ytan i gallerierna
        b = ImageChops.difference(i, Image.new('RGB', i.size, i.getpixel((i.width - 1, i.height - 1)))).getbbox()
        i = i.crop((0, 0, i.width, min(i.height, b[3] + 8)))
    if i.height > 2000: i.thumbnail((1000, 1700), Image.LANCZOS)
    i.save(f'{UT}/b/{ut}.jpg', quality=88)

par, nav, n = [], [], 0
for t, l in S:
    i = 's%d' % len(nav); nav.append(f'<a href="#{i}">{t}</a>'); par.append(f'<section id="{i}"><h2>{t}</h2><div class="lista">')
    for k, txt in l:
        f, e = f'{O}/{k}-fore.png', kalla(k)
        if not (os.path.exists(f) and os.path.exists(e)): print('saknas', k); continue
        shutil.copy(e, f'{O}/{k}-efter.png'); jpg(f, k + '-fore'); jpg(e, k + '-efter'); n += 1
        bred = ' bred' if k.startswith('cruise') else ''
        par.append(f'<div class="par{bred}"><h3>{txt}</h3><figure><img loading="lazy" src="b/{k}-fore.jpg" alt="Före: {txt}"><figcaption>Före</figcaption></figure>'
                   f'<figure><img loading="lazy" src="b/{k}-efter.jpg" alt="Efter: {txt}"><figcaption class="e">Efter</figcaption></figure></div>')
    par.append('</div></section>')
nav.append('<a href="#nya">Hamnarna</a>'); par.append('<section id="nya"><h2>Hamnarna och fartygets delar <span>bara efter</span></h2><div class="lista">')
for k, txt in NYA:
    jpg(f'{T}/{k}.png', k); par.append(f'<div class="par bred en"><h3>{txt}</h3><figure><img loading="lazy" src="b/{k}.jpg" alt="{txt}"></figure></div>')
par.append('</div></section>'); STATUS = open('tools/out/status.txt', encoding='utf-8').read().strip()
CSS = '''*{box-sizing:border-box}body{margin:0;background:#fbeed2;color:#3c2418;font:16px/1.5 system-ui,sans-serif}
header{background:#8c5832;color:#fff8ec;padding:20px 16px;border-bottom:4px solid #f0b541}h1{margin:0 0 6px;font-size:24px;line-height:1.2}header p{margin:0;max-width:70ch}
nav{position:sticky;top:0;background:#fff6e0;padding:4px 10px;overflow-x:auto;white-space:nowrap;z-index:2;border-bottom:2px solid #dcc090}
nav a{display:inline-block;color:#8c3024;text-decoration:none;padding:9px 8px;font-size:15px;font-weight:600}
main{max-width:1500px;margin:0 auto;padding:12px}section{scroll-margin-top:54px;margin:0 0 30px}h2{font-size:21px;margin:14px 0 10px}h2 span{font-size:14px;color:#7a5a44;font-weight:400}h3{grid-column:1/-1;margin:0;font-size:16px}
.lista{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr));gap:14px}
.par{display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#fff6e0;border:2px solid #dcc090;border-radius:10px;padding:10px;align-content:start}.bred{grid-column:1/-1}.en{grid-template-columns:1fr}
figure{margin:0;min-width:0}img{width:100%;height:auto;display:block;border-radius:6px}figcaption{font-size:14px;color:#7a5a44;margin-top:4px}.e{color:#386c2e;font-weight:700}
@media(max-width:700px){.bred{grid-template-columns:1fr}}'''
open(UT + '/index.html', 'w', encoding='utf-8', newline='\n').write('<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    f'<title>Cruise Tycoon – omritningen, före och efter</title><style>{CSS}</style></head><body><header><h1>Boat Games: Cruise Tycoon – omritningen</h1><p>{STATUS}</p></header>'
    f'<nav>{" ".join(nav)}</nav><main>{"".join(par)}</main></body></html>')
print(n, 'par')
