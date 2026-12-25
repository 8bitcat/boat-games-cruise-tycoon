# Överlämning – Boat Games: Cruise Tycoon

## Läget nu (25 dec 2026 kl. 19:05, läst hos Apple)
- **App Store:** 1.0 (bygge 1) är ute, med alla sex köpen godkända.
- **1.0.1 (bygge 5) är `WAITING_FOR_REVIEW`**, inskick `3e85c546-196d-49d4-bcdd-55a65ab32b03`, skickat 25 dec kl. 19:03. Går ut av sig själv (AFTER_APPROVAL).
- **TestFlight:** 1.0.1 bygge 5 är `IN_BETA_TESTING`. Carl står som `INSTALLED`.
- **Butiksbilderna byttes 25 dec** i 1.0.1: 75 bilder på 15 språk, alla COMPLETE med rätt kontrollsumma.
- **Apprapporten är beställd i tornet** 25 dec kl. 18:45.

**Nytt i 1.0.1:** omritad grafik, ny appikon, köpskyddet, guiden kan visas igen på höga fartyg och från startmenyn, flytta rum störs inte av önskningar.

## Nästa steg
1. **Godkänns 1.0.1:** inget måste göras. Nya ändringar går ut som självuppdatering, `node tools/slapp.mjs 1.0.2 "Vad som är nytt"`, om inget i `app/` har ändrats.
2. **Får 1.0.1 avslag:** läs Apples skäl och `D:\GamesProjects\APPLE-FEL.md`, rätta och skicka in igen.
3. **När apprapporten är klar:** bygg det Carl kryssar i.
4. **Medan 1.0.1 granskas:** ändringar byggs som 1.0.1 med nästa byggnummer, bara till TestFlight. Rör inte inskicket.

## Öppna frågor
- AI-ljud kräver Carls skriftliga ja (`AI_LJUD=false`).
- Riktiga köp är inte bekräftade, bara provköp i webbversionen. Kolla köpfelen i `stats.8bitcat.io/r` dagen efter släppet (26 dec).

## Bevis
- Bygglogg: `tools/out/bygge-1.0.1.log` (inskickskoll: 0 fel, 0 varningar). Apples läge: `node asc/asc-app.mjs koll` och `inskick`.
- Provköp 25 dec: alla sex varor och alla ställen de säljs på (`tools/prov/kop.cjs`). Guiden: `guide.cjs` och `guidestor.cjs` utan fel.
- Balans: 19 av 19 mål (`krav.mjs cruisetycoon`, mätt 24 dec). Sedan dess är bara versionsnumret ändrat.
- Proven kan ge falska fel när datorn är hårt belastad. Kör dem ett i taget.

## Appen
- **App:** `io.eightbitcat.boatgamescruisetycoon`, Apple-ID 6851410035, version 1.0.1. Session: «Boat Games: Cruise Tycoon».
- **Kod:** `spel/` (canvas, inget byggsteg). `app/` är Capacitor-skalet, `app/www/` skapas av bygget. `server/` är spelservern (cruise.8bitcat.io), som ligger på egna servern (`C:/GamesProjects/spelservrar`) och driftsätts med `bash tools/server-deploy.sh`.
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
| Servertest | `QM_SERVER=https://cruise.8bitcat.io node server/test.mjs` |
| Balans | kopiera `spel/js` till `C:\GamesProjects\balansagenten\kopior\cruisetycoon\js`, sedan `node agent.mjs cruisetycoon --fron 3 --samtidigt 2` och `node krav.mjs cruisetycoon` |
| Bygge (i kön, BYGGKO.md) | `MSYS_NO_PATHCONV=1 node D:/GamesProjects/kontrolltorn/app/jobb/jobb.mjs kor bygg:<rad> -- wsl.exe -d Ubuntu -- bash /mnt/d/GamesProjects/boat-games-cruise-tycoon/ios-linux/bygg.sh cruise <version>` |

## Bra att veta
- Utan `MSYS_NO_PATHCONV=1` skriver Git Bash om `/mnt/d/…` och bygget faller med exit 127.
- Ändras `spel/js` efter balansmätningen måste den göras om före bygget.
- Spelet fungerar även när servern inte svarar. Cloudflares dagsgräns (fel 1101) gäller inte längre sedan servern flyttades.
- `AI_LJUD=false`: AI-gjort ljud kräver Carls skriftliga ja.

Efter-bilder och före-bilder från omritningen: `tools/out/omritning/` (inte i git). Tornsidan byggs om med `python tools/omritningssida.py <ut-mapp> <temp-mapp>`.
