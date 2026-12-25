# Överlämning – Boat Games: Cruise Tycoon

## Läget nu (25 dec 2026 kl. 11:25, läst hos Apple)
- **App Store:** 1.0 med bygge 1 är `WAITING_FOR_REVIEW`, inskick `2342e2c4-0e71-4d28-918c-c192b6e8da37` (24 dec kl. 02:38), med de sex köpen. Går ut av sig själv efter godkännande (AFTER_APPROVAL). Rör inte inskicket.
- **TestFlight:** 1.0 bygge 4 är VALID och `IN_BETA_TESTING`. Carl står som `INSTALLED`.
- **Inget arbete pågår.** Inga egna vakter, inget i byggkön eller grafikkortets kö från den här sessionen.

**Klart sedan bygge 1** (byggnumren är kopplade till ändringarna via tiderna, det finns ingen egen logg för bygge 3 och 4):
- Bygge 2: all grafik omritad (`1fe3fc4`, `31f40f0`).
- Bygge 3: köpskyddet, sena köp går inte förlorade (`990884a`).
- Bygge 4: «Visa guiden igen» syns på höga fartyg och från startmenyn, flytta rum störs inte av önskningar (`dee979a`).
- Spelservern ligger på egna servern, inte hos Cloudflare (`851955b`).

## Nästa steg
1. **Beställ apprapporten.** Villkoret är uppfyllt (Carl `INSTALLED`) och ingen rapport finns. Den beställdes inte 25 dec, eftersom uppdraget då var att inte starta något nytt:
   `curl -s -X POST http://127.0.0.1:7377/api/rapport -H "x-tornet: 1" -H "Content-Type: application/json" -d '{"app":"Boat Games: Cruise Tycoon","extra":"Första rapporten efter 1.0 i TestFlight"}'`
   Ta sedan bort minnesnoten `apprapport-vantar-pa-testflight`.
2. **När 1.0 är godkänd:** gör 1.0.1 enligt avsnittet «Att göra när 1.0 är godkänd» längst ner.
3. **Om 1.0 får avslag:** läs Apples skäl och `D:\GamesProjects\APPLE-FEL.md`, rätta och skicka in igen med det senaste bygget och de nya butiksbilderna.
4. **Pusha.** Commitarna från 24 dec (`990884a`, `dee979a`, `851955b`) och den här överlämningen finns bara lokalt: `bash tools/push.sh origin master`.

## Öppna frågor
- AI-ljud kräver Carls skriftliga ja (`AI_LJUD=false`).
- Riktiga köp i TestFlight är inte bekräftade, bara provköp i webbversionen.

## Bevis
- Apples läge: `node asc/asc-app.mjs koll`. TestFlight: `node asc/asc-testflight.mjs` (skickar inbjudan igen om Carl inte har tackat ja).
- Köpskydd och mätning: `kolla-kop.mjs` svarade KÖPSKYDDET ÄR MED, MÄTNINGEN ÄR MED 25 dec.
- Balans: 19 av 19 mål enligt BESLUT.md 24 dec. Balansagentens kodkopia är identisk med `spel/js` 25 dec, men mätningen kördes inte om då.
- Bygglogg: `tools/out/bygge2.log`. Före och efter omritningen: https://kingensdator.taildec823.ts.net/rapport/boat-games-cruise-tycoon-omritning/
- Checklistan K1–K27 och alla val: `BESLUT.md`.

## Appen
- **App:** `io.eightbitcat.boatgamescruisetycoon`, Apple-ID 6851410035, version 1.0. Session: «Boat Games: Cruise Tycoon».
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

## Att göra när 1.0 är godkänd (omritningen, 24 dec 2026)
App Store visar den gamla ikonen och de gamla bilderna för 1.0. Så fort ingen version ligger i granskning:
1. Kolla läget: `node asc/asc-app.mjs koll`.
2. Skapa 1.0.1 med ett nytt bygge (den nya appikonen kräver det) och ladda upp de nya bilderna: `node asc/asc-app.mjs bilder --om`. De ligger klara i `app/store/skarmbilder/`, och köpens granskningsbild i `app/store/iap/granskning.jpg`.
3. Skicka in direkt med AFTER_APPROVAL och skriv här vilket datum bilderna byttes.

Efter-bilder och före-bilder: `tools/out/omritning/` (inte i git). Tornsidan byggs om med `python tools/omritningssida.py <ut-mapp> <temp-mapp>`.
