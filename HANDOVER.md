# Överlämning – Boat Games: Cruise Tycoon

## Läget nu (25 dec 2026 kl. 22:15, läst hos Apple)
- **App Store:** 1.0 (bygge 1) är ute, med sex godkända köp.
- **1.0.1 (bygge 5) är `WAITING_FOR_REVIEW`**, inskick `3e85c546-196d-49d4-bcdd-55a65ab32b03`. Går ut av sig själv.
- **TestFlight:** 1.0.1 bygge 6 är `IN_BETA_TESTING`, Carl står som `INSTALLED`. Där ligger alla delar ur apprapporten.
- **Händelsen «Snöresan»** är `WAITING_FOR_REVIEW`, inskick `f4f4676e-60f3-4a38-a3b0-ad6964b80b92` (syns från 28 dec, 1–31 januari).
- **Köpet Polarpaketet** (`polar`, $6.99) finns i App Store Connect men är inte inskickat.

## Nästa steg
1. **Godkänns 1.0.1:** släpp rapportens delar som självuppdatering: `node tools/slapp.mjs 1.0.2 "Trips ashore, regulars, weekly cruises and a new shop"`.
2. **Samma dag:** `node asc/asc-ppo.mjs skapa` och `skicka` (p3). Kör `starta` när Apple har godkänt provet.
3. **Bygg 1.0.3** och skicka in den tillsammans med köpet `polar` (p8), i samma inskick. Lägg till butiksbilder på det nya om det hinns med.
4. Bocka av p3 och p8 med `framsteg.mjs --rapport boat-games-cruise-tycoon --klar p3,p8`.
5. **Får 1.0.1 avslag:** läs Apples skäl och `D:\GamesProjects\APPLE-FEL.md`, rätta och skicka in igen.
6. **Filmerna** i `app/store/klipp/` publiceras först efter Carls ja per inlägg.

## Öppna frågor
- AI-ljud kräver Carls skriftliga ja (`AI_LJUD=false`).
- Riktiga köp är inte bekräftade, bara provköp i webbversionen. Kolla köpfelen i `stats.8bitcat.io/r` dagen efter släppet (26 dec).

## Bevis
- Bygglogg: `tools/out/bygge-1.0.1.log` (inskickskoll: 0 fel, 0 varningar). Apples läge: `node asc/asc-app.mjs koll` och `inskick`.
- Provköp 25 dec: alla sju varor och alla ställen de säljs på (`tools/prov/kop.cjs`). Guiden: `guide.cjs` och `guidestor.cjs` utan fel.
- Balans: 19 av 19 mål (`krav.mjs cruisetycoon`, mätt 25 dec 21:02 UTC på koden i bygge 6).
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
