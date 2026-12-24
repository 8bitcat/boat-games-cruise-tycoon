# Överlämning – Boat Games: Cruise Tycoon

- **App:** `io.eightbitcat.boatgamescruisetycoon`, Apple-ID 6851410035, version 1.0. Session: «Boat Games: Cruise Tycoon».
- **Kod:** `spel/` (canvas, inget byggsteg). `app/` är Capacitor-skalet, `app/www/` skapas av bygget. `server/` är Cloudflare-workern (cruise.8bitcat.io).
- **Repo:** 8bitcat/boat-games-cruise-tycoon (öppet). Pusha med `bash tools/push.sh origin master`. GitHub Pages visar `spel/privacy.html` och `spel/support.html`, som App Store länkar till.
- **Beslut:** `BESLUT.md`. Konceptet och balansplanen: `KONCEPT.md`.

## Vanliga kommandon
| Vad | Kommando |
|---|---|
| Texter (15 språk) | ändra `tools/sprak/*.txt`, sedan `node tools/spraken.mjs` och `node tools/i18n-koll.mjs` |
| Avklippta texter | `node tools/prov/kapad.cjs <språk>` |
| Provköp | `node tools/prov/kop.cjs [avbrutet\|fel]` |
| Butiksbilder | `node tools/storebilder.cjs en,sv` och sedan `node asc/asc-app.mjs bilder --om` |
| Köpen i App Store | `node tools/iap-koll.mjs`, `node asc/asc-iap.mjs lista` |
| Servertest | `QM_SERVER=https://cruise.pixelcity-kbk-push.workers.dev node server/test.mjs` |
| Balans | kopiera `spel/js` till `C:\GamesProjects\balansagenten\kopior\cruisetycoon\js`, sedan `node agent.mjs cruisetycoon --fron 3 --samtidigt 2` och `node krav.mjs cruisetycoon` |
| Bygge (i kön, BYGGKO.md) | `MSYS_NO_PATHCONV=1 node D:/GamesProjects/kontrolltorn/app/jobb/jobb.mjs kor bygg:<rad> -- wsl.exe -d Ubuntu -- bash /mnt/d/GamesProjects/boat-games-cruise-tycoon/ios-linux/bygg.sh cruise <version>` |

## Bra att veta
- Utan `MSYS_NO_PATHCONV=1` skriver Git Bash om `/mnt/d/…` och bygget faller med exit 127.
- Ändras `spel/js` efter balansmätningen måste den göras om före bygget.
- Svarar servern 1101 är Cloudflare-kontots dagsgräns nådd (delas av alla spel). Spelet fungerar ändå, och gränsen nollställs vid midnatt UTC.
- `AI_LJUD=false`: AI-gjort ljud kräver Carls skriftliga ja.
