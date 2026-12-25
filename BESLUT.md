# Beslut – Boat Games: Cruise Tycoon

Rekommenderade val som togs utan att fråga. Nyast överst.

## 2026-12-24 – kontrollen före inskick

**Balansen** (balansagenten, `--fron 3`, `node krav.mjs cruisetycoon`):
`I BALANS: Boat Games: Cruise Tycoon – 19 av 19 mål klaras (mätt 2026-12-24 01:06 UTC)`

**Provköp** (`tools/prov/kop.cjs`): alla sex köpen från butiken, erbjudandet, Majvors ruta och rutan när pärlorna inte räcker. Varje köp låste upp rätt
sak, tacktexten visar bara det som låstes upp och `kopStart`, `kop`, `kopAvbrutet` och `kopFel` skickades med rätt plats.
**Likhetskollen** (`likhetskoll.py`) mot tolv av de egna spelen: 0–8 % (gränsen är 30 %).
**Språken:** 15 språk, 352 texter, 0 fel. `tools/prov/kapad.cjs` går igenom alla hamnar, rum, flikar och erbjudanden på den smalaste telefonen: inget avhugget.
**Bildtakt:** 60 bilder i sekunden genom hela guiden (p95 16,8 ms).

| Regel | Hur den är uppfylld |
|---|---|
| K1 Tryckytor | `rutor.cjs` mäter varje knapp på 390×844: inget under 44 punkter utom den rad som rullat halvvägs ut ur en lista |
| K2 Säker yta | HUD och flikar ligger innanför notch (59) och hemlinje (34), provat på 375, 390, 402 och 430 punkters bredd |
| K3 Ikoner har text | Alla flikar och sidoknappar har ord under ikonen |
| K4 Texten får plats | `kapad.cjs` på 15 språk: 0 avhuggna |
| K5 Inget skymmer | Sidoknapparna ligger i en rad under HUD och kameran har extra rullning så att översta däcket syns |
| K6 Långa listor | Tona ut + «▼ n till» i rum, inredning, hylla, butik och Fler spel |
| K7 Stäng | ✕ på 44 punkter uppe till höger i varje ruta, «Hoppa över» i guiden |
| K8 Paus | Fortsätt, musik, ljud, guide, språk, inställningar, startmeny |
| K9 En kö | Alla rutor går genom `koa`, högst en öppnas av sig själv per start |
| K10 Nästa mål | Raden under mynten: «Nästa: Isfjorden 910/915» med stapel |
| K11 Låst säger varför | Lås visar stjärnor och hur mycket som fattas, gråa knappar öppnar rutan «Mynten räcker inte» med en knapp dit de finns |
| K12 Nytt går att använda | Rutan «Något nytt!» har en knapp rakt till hamnen, rummet eller personen |
| K13 Första passet | Första belöningen efter 8 s i mätningen, inget erbjudande i första passet |
| K14, K15 Guiden | 13 steg på riktiga knappar: hämta, uppgradera, segla, full fart, bygga och önskan. Fel tryck skakar. Bara sista steget har en egen knapp |
| K16 Inga hårda klipp | Rutor 0,2 s, guidens nedtoning ligger kvar mellan stegen (rättat efter filmen) |
| K17, K18 Belöningar | Mynt, stjärnor och pärlor flyger till räknaren, konfetti vid nytt fartyg, full rad och sista guidesteget |
| K19 Figurer | Gästerna går längs kajen, uppför landgången och in i rummen |
| K20 Återkoppling | Ljud, tryckt läge och vibration på varje knapp |
| K21 Mätningen | stats8 med guide_steg_N, intro_klar, forsta_vinst, köp, erbjudanden, pengar_racker_inte, notiser och betyg |
| K22–K24 Köpen | Pärlpåsen i bristrutan, Berit när fartyget är fullt, färgerna i varvet. Ordning: startkista, för alltid, pärlor. Återställ köp finns i butiken och i inställningarna |
| K25 Röda prickar | Bara när något går att göra nu |
| K26 Frågorna | Notiser efter första egna resan, betyg efter fem stjärnor, full rad eller nytt fartyg |
| K27 Bilderna | Fem bilder ur det riktiga spelet med rubrik på 15 språk |
| Apples lista | A: `inskickskoll.py` i bygget. B: inga prisord, 4+, inget konto, köpen i samma inskick, namnet på telefonen «Cruise Tycoon». D: se provköpen. E: bildernas läge läses efter uppladdning |

**Rekommenderade val i dag**
- Märket «Bäst värde» blev «Flest pärlor», eftersom startkistan ger fler pärlor per krona.
- Startkistan ligger i butiken från början, så att Apples granskare hittar den. Rutan med erbjudandet visas först i tredje passet.
- Musik och effekter görs i kod. AI-ljud väntar på ett godkännande.
- Cloudflares gemensamma dygnskvot (5 miljoner lästa rader) tog slut 23 december för alla spelens servrar. Spelet fungerar utan servern: vännerna
  visas från senaste hämtningen och resultatet skickas senare.

## 2026-12-24
- **Balansen före grafiken:** 19 av 19 mål klaras i balansagenten (allt upplåst dag 28, 14 av 14 dagar med något nytt).
- **Köpen ändrade mot konceptet:** fasta mynt (5 000 och 15 000) tappar värdet när ekonomin växer. Köpen ger därför pärlor, som används till
  full fart, inredning, skrovfärger och bärgade skattkistor (mynt i minuter av spelarens egen inkomst). Myntsäcken blev Pärlpåsen, samma pris.
- **Pärlskatt $19.99 tillagd** (grundregel G3: ett köp på minst $19.99). Startkistan är köpet på högst $0.99.
- **Resorna är spelets väntan:** 1 min till 8 h. Full fart finns redan i guiden och första gången är gratis.
- **Tikibar och palmpool är nya bilder** på fruktbaren och poolen, så att den som betalar inte tjänar mer.
- **Koden är egen, inte en kopia av Pixel Pizza eller Hotel Tycoon.** Apple har avslagit ett spel som var för likt ett annat av spelen (4.3).
  Bara byggkedjan, servern, köp, notiser och statistik är delade.
- **AI-ljudet:** andra spel har fått AI-ljud avstängt tills Carl har lyssnat. 1.0 har därför musik och effekter som görs i kod.
- **Namnet «Boat Games: Cruise Tycoon» var ledigt:** Apple ID 6851410035, bundle io.eightbitcat.boatgamescruisetycoon.

## 24 dec 2026 – TestFlight och inskick
- Version 1.0 bygge 1: VALID, inskickskoll 0 fel, `IN_BETA_TESTING`. Carls testarläge är INVITED, inbjudan skickad igen.
- Inskickad till App Review 24 dec kl. 02:38, inskick `2342e2c4-0e71-4d28-918c-c192b6e8da37`, med alla sex köpen. Går ut direkt efter godkännande (AFTER_APPROVAL).
- Inskickskollens enda varning: namnet på telefonen kunde inte jämföras med App Store. Kollat för hand: det är samma namn.
- Apprapporten beställs när testarläget är ACCEPTED eller INSTALLED (regeln kräver båda TestFlight-raderna). Inskicket väntar inte på den.
- Ändringar medan versionen granskas byggs som 1.0 bygge 2, bara till TestFlight.

## 24 dec 2026 – omritningen (OMRITNING.md)
- All grafik är omritad i kod av Opus 5.6: 20 rum i fem utseenden, gäster, besättning, Tross, fartyget, tolv hamnar, havet, ikoner, souvenirer, menyer, appikon, startbild och butiksbilder på 15 språk.
- **En pixelstorlek överallt.** De dubbelt och tredubbelt förstorade bilderna i rutorna är borta. I stället finns scener, en solkrans bakom det man får, och rummets ruta visar utseendet nu bredvid nästa.
- 1.0 bygge 1 väntade på granskning, därför gick omritningen till TestFlight som 1.0 bygge 2. Inskicket och dess butiksbilder är orörda.
- «Vattenrutschkana» heter nu «Rutschkana» på svenska, eftersom det gamla namnet kortades av.
- Kontroller: rutor i tre mått, guiden, avklippta texter på 15 språk, provköp, 60 bilder per sekund, balans 19 av 19, likhetskoll högst 5 %.
- Före och efter: https://kingensdator.taildec823.ts.net/rapport/boat-games-cruise-tycoon-omritning/
- Bygge 2 är VALID och `IN_BETA_TESTING` 24 dec kl. 04:37. Inskickskollen: 0 fel. Carls testarläge är INVITED, inbjudan skickad igen.

## 25 dec 2026 – 1.0 ute, 1.0.1 inskickad
- 1.0 godkändes och är ute. 1.0.1 bygge 5 skickades in kl. 19:03, inskick `3e85c546-196d-49d4-bcdd-55a65ab32b03`, AFTER_APPROVAL.
- Den nya appikonen kräver ett nytt bygge, därför en ny version och inte en självuppdatering.
- Namnet är oförändrat, eftersom spelet inte står i NAMNVAL.md. Priserna är oförändrade.
- Provköpet hittade först inte Pärlskatten. Den ligger sist i butikens rullista, så provet rullar nu ner.

## 25 dec 2026 – apprapporten
- Första rapporten med alla sex flikar och 35 förslag: https://kingensdator.taildec823.ts.net/rapport/boat-games-cruise-tycoon/ . Ingen kod i spelet är ändrad. Balansen: 19 av 19.

## 25 dec 2026 – alla 35 förslag ur apprapporten («bygg ALLA», «allt ska göras»)
- Ligger i TestFlight som 1.0.1 bygge 6. Går till spelarna som självuppdatering 1.0.2 när 1.0.1 är godkänd. Inskicket av 1.0.1 är orört.
- **Balans:** första mätningen gav 18 av 19 mål. Gratisspelaren tjänade in 67 % av pärlorna, gränsen är 35–65 %. Efter förslag från «balans fixaren» ger veckans kryssning 2 pärlor i stället för 5, och varje kapitel hos en stamgäst 1 pärla. Svaret från `krav.mjs`: «I BALANS: Boat Games: Cruise Tycoon – 19 av 19 mål klaras (mätt 2026-12-25 21:02 UTC)».
- **Priset på Polarpaketet** är $6.99, samma som Tropikpaketet. Inget pris på ett köp som är ute är ändrat.
- **Prov:** provköp av alla sju varor (`kop.cjs`), köpkollen 6 av 6, guiden (`guide.cjs`, `guidestor.cjs` i två mått), rutor, 15 språk utan avhuggna texter (`kapad.cjs`) och servertestet.

| Del | Vad | Läge |
|---|---|---|
| u1 | «Hämta och segla igen» i framme-rutan | Byggt, i bygge 6 |
| u2 | Visa vad som ger fem stjärnor | Byggt, i bygge 6 |
| u3 | Sjökortet med namn, tid och nästa hamn | Byggt, i bygge 6 |
| u4 | Biljettdisken bleknar när fartyget rullas | Byggt, i bygge 6 |
| u5 | Guidens ruta flyttas från det den visar | Byggt, i bygge 6 |
| u6 | Flytta rum: markera platserna och visa Avbryt | Byggt, i bygge 6 |
| u7 | Målraden säger till när fartyget kan byggas ut | Byggt, i bygge 6 |
| u8 | Fliken «Resan» blir «Månaden» | Byggt, i bygge 6 |
| m1 | Hedersgästen får ett namn på knappen | Byggt, i bygge 6 |
| m2 | Första egna resan får ett råd | Byggt, i bygge 6 |
| a1 | Notisfrågan väntar tills avgången är klar | Byggt, i bygge 6 |
| a2 | Badgästerna ska ha huvudet över vattnet | Byggt, i bygge 6 |
| a3 | Omdömena ska inte bytas när man trycker Hämta | Byggt, i bygge 6 |
| a4 | Gästerna använder rummen | Byggt, i bygge 6 |
| a5 | Full fart ska synas | Byggt, i bygge 6 |
| a6 | «Tryck där rummet ska stå» försvinner efter flytten | Byggt, i bygge 6 |
| a7 | Gästerna går framför biljettdisken | Byggt, i bygge 6 |
| a8 | Riktig solnedgång | Byggt, i bygge 6 |
| a9 | Gåvan öppnas direkt | Byggt, i bygge 6 |
| a10 | Gäster går i land när fartyget är framme | Byggt, i bygge 6 |
| a11 | Personalen arbetar | Byggt, i bygge 6 |
| s1 | Göra i land: två utflykter per hamn | Byggt, i bygge 6 |
| s2 | Sjösätt ett nytt fartyg efter dag 28 | Byggt, i bygge 6 |
| s3 | Kompisens fartyg vid kajen | Byggt, i bygge 6 |
| s4 | Stamgäster med egna berättelser | Byggt, i bygge 6 |
| s5 | Veckans kryssning | Byggt, i bygge 6 |
| s6 | Lägg till själv | Byggt, i bygge 6 |
| p1 | Tydligare butik | Byggt, i bygge 6 |
| p2 | Mät resorna, inte bara butiken | Byggt, i bygge 6 |
| p3 | Prov av bilderna i App Store | Förberett: `asc/asc-ppo.mjs` (avgången och sjökortet mot dagens första bild). **Väntar på 1.0.1**, eftersom de omritade bilderna följer med den. |
| p4 | Växla erbjudandet efter bortavaron | Byggt, i bygge 6 |
| p5 | Visa Tropikpaketet i ditt eget rum | Byggt, i bygge 6 |
| p6 | Korta filmer av fartyget som växer | Tre filmer i `app/store/klipp/` (växer, avgången, poolen), gjorda med `node tools/klipp.cjs`. Bildtexterna ligger bredvid. De publiceras först efter mitt ja per inlägg. |
| p7 | Månadens resa som händelse i App Store | Händelsen «Snöresan» är skapad på 15 språk och inskickad i ett eget inskick `f4f4676e-60f3-4a38-a3b0-ad6964b80b92`. Syns från 28 dec, pågår 1–31 januari. Länken `cruisetycoon://resan` öppnar appen, och från 1.0.2 månadens resa. |
| p8 | Polarpaketet | Byggt. Köpet `polar` finns i App Store Connect ($6.99, 15 språk, 174 länder, granskningsbild). **Skickas in med nästa appversion.** Butiken döljer det tills App Store svarar med ett pris. |
