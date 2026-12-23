# Boat Games: Cruise Tycoon

*Tycoon (kryssningsfartyg)* · koncept k-202612221812-1 från Studions konceptfabrik, släppt i produktion av Carl 2026-12-24 00:22:36

**Carls kommentar vid släppet:** Opus 5.6 låt den rita allting i drömgården stilen

> Bygg om en rostig liten färja till världens mysigaste kryssningsfartyg, däck för däck, och segla gästerna från hamn till hamn.

Du ärver den lilla färjan Saltbullen av din faster Majvor, med tre hytter, en kaffekokare och en skeppskatt som heter Tross. Du ser fartyget i genomskärning och bygger hytter, matsal, pool, teater och utsiktsdäck medan gästerna går mellan rummen. Varje hamn har egna gäster, egna varor och en souvenir till kaptenens hylla.

## Namn och sökord
Undertitel: **Build a ship, idle boat games**. Hette tidigare Cruise Ship Tycoon: Idle Sea. «Boat Games: Cruise Tycoon» innehåller sökordet «boat games»: de tio första träffarna i App Store har 303 k betyg tillsammans, och 1 av dem har över 100 000. Det ger 53 poäng, mot 48 för «Ship Tycoon: Pixel Cruise».

Sökord: cruise ship, ship tycoon, cruise tycoon, boat games, ship games, idle tycoon, ocean, hotel tycoon

## Grafikstilen (jämförelse, 1–5)
- pixel: genre 5, målgrupp 4, sticker ut 5, bygga 5 = **19** – Ett fartyg i genomskärning med många små gäster och rum är en klassisk pixel-tycoon, kit.js gör den snabb att bygga och listans båtspel är nästan bara realistiska 3D-simulatorer.
- vektor/platt: genre 4, målgrupp 4, sticker ut 4, bygga 4 = **16** – Rent, tydligt och vanligt i mobila tycoonspel, men det ser lätt opersonligt ut och ger mindre av den mysiga, handgjorda känslan med Tross och hamnarna.
- low poly: genre 4, målgrupp 4, sticker ut 3, bygga 2 = **13** – Dockskåpskänslan passar ett fartyg i genomskärning, men varje rum, möbel och gäst kräver en egen modell och 3D-båtar liknar mer det som redan ligger i topplistan.

## Så spelas det
- Fartyget ligger vid kaj och gästerna går ombord över landgången med sina väskor.
- Du trycker på incheckningen och sedan på hytterna, och de första mynten flyger till räknaren.
- Du bygger ett nytt rum på en ledig plats på däcket och ställer ut solstolar, bord eller lampor.
- Gästerna visar önskningar i pratbubblor, till exempel bad, middag eller musik, och du anställer personal som sköter dem.
- Du väljer nästa hamn på sjökortet och trycker på visselpipan, och fartyget kastar loss.
- Under resan tjänar rummen pengar, och delfiner, drivande kistor och solnedgångar dyker upp att trycka på.
- I hamnen får du omdömen, en souvenir och stjärnor som för dig mot nästa fartygsklass.

## Kärnloop
- Ta ombord gäster vid kajen
- Bygg och inred rum på däcken
- Uppfyll gästernas önskningar och samla mynt
- Segla till nästa hamn
- Hämta souvenir och stjärnor och bygg ut fartyget

## Huvudskärmen (skiss)
```
+----------------------------+
| Mynt 4 250  Stjärnor 38/50 |
| Nästa: Pooldäck  [####--]  |
|      ~ moln ~      sol     |
|          _||_ skorsten     |
|   ______|____|_______      |
|  | Pool   | Solstolar|     |
|  | Matsal | Teater   |     |
|  | Hytt | Hytt | [+]  |    |
|  \_Kök__|_Maskin_____/     |
|~~~~~~~~~~~~~~~~~~~~~~~~~~~~|
| Hamn: Korallvik om 12 min  |
|[Bygg][Personal][Karta][But]|
+----------------------------+
```

## Progression
Tio fartygsklasser, från färja med ett däck till oceanfartyg med åtta däck, och varje klass låser upp nya rum och hamnar. Stjärnmätaren överst visar alltid nästa rum eller klass med siffror och stapel. På sjökortet syns nästa hamn i dis med det antal stjärnor som fattas, och varje klassbyte visas i varvet där skrovet förlängs.

## Skäl att komma tillbaka
- Fartyget seglar vidare medan du är borta, och en längre resa är framme i morgon med omdömen, mynt och en souvenir.
- Tolv hamnar med fyra souvenirer var fyller kaptenens hylla, och en full rad ger en ny dekoration till fartyget.
- Dagens hedersgäst har en särskild önskan, och en temaresa i månaden ger egna dekorationer. En missad dag nollställer inget.

## Notiser
- Lokal: «Land i sikte! Saltbullen lägger till i Korallvik och gästerna har lämnat omdömen.»
- Lokal: «Tross har hittat en flaskpost på däck. Den väntar på dig.»
- Server: «Din vän Elsa ligger i samma hamn. Hälsa på ombord och lämna en present.»

## Pengar och drivkrafter
**Kroken** (de första 30 sekunderna: vad får spelaren att börja och fastna): Inom tio sekunder går de första gästerna ombord, och ett tryck på incheckningen får mynten att flyga till räknaren. Efter en halv minut drar spelaren i visselpipan och hela fartyget lägger ut från kajen. Då syns en tom plats på däck med texten «Pool», som man direkt vill fylla.

**Loopen** (kärnloopen och varför man spelar en runda till): Varje resa betalar nästa rum, och nästa rum ger gladare gäster och fler stjärnor på nästa resa. Stapeln överst visar alltid hur nära nästa rum är, och ofta räcker en kort resa till. Eftersom nästa hamn syns i dis på kartan är det lätt att kasta loss en gång till.

**Återkomsten** (varför man kommer tillbaka i morgon): Spelaren väljer en lång resa innan hen lägger undan telefonen och vet att fartyget är framme i morgon. Dagens hedersgäst, flaskposten och souvenirhyllan ger små mål varje dag, och en temaresa i månaden ger något nytt. Notisen kommer när fartyget faktiskt lägger till.

**Så tjänar vi pengar** (köpen, priserna och modellen): Spelet är gratis och säljer Kaptenens startkista för 12 kr, Myntsäck för 29 kr, Lotsen Berit för 59 kr, Tropikpaketet för 79 kr och Allt ombord för 119 kr. Berit väntas bli det viktigaste köpet eftersom hon gör nytta varje dag. Det finns inga annonser och ingen spårning.

**Varför man köper** (vad som får spelaren att vilja köpa, och i vilket ögonblick köpet erbjuds): Det starkaste ögonblicket är välkommen tillbaka-rutan, där spelaren ser att lastrummet blev fullt efter fyra timmar och att Berit hade samlat i tio. Det andra är när ett rum syns som skugga på däcket och bara några hundra mynt fattas. Tropikpaketet visas när fartyget lägger till i Korallvik och gästerna ber om tiki-bar.

**Längre fram med köp** (hur köpen tar spelaren längre fram utan att det blir orättvist): Köpen ger snabbare utbyggnad, längre intjäning under frånvaro och fler sätt att inreda, men inga hamnar eller fartygsklasser ligger bakom betalning. Temarummen tjänar lika mycket som vanliga rum. Den som inte betalar når samma oceanfartyg med några fler resor.

## Så får vi folk att betala
Spelet är gratis att ladda ner och tjänar pengar på engångsköp som ger fler byggval, bekvämlighet och utseende. Spelaren vill betala för att fartyget är personligt och syns i sin helhet hela tiden, så varje köp märks direkt på däck.

- Kaptenens startkista (12 kr): 5 000 mynt, en guldig skeppsklocka och pursern Folke – erbjuds: En gång efter den första hamnen, tidigast i tredje passet, och gäller i 72 timmar
- Myntsäck (29 kr): 15 000 mynt, vilket räcker till ungefär två nya rum i mitten av spelet – erbjuds: Vid ett rum som är nästan betalt, bredvid gratisvägen
- Lotsen Berit (59 kr): Samlar in mynt automatiskt och höjer taket för intäkter under frånvaro från 4 till 10 timmar, för alltid – erbjuds: I välkommen tillbaka-rutan när taket har nåtts
- Tropikpaketet (79 kr): Tiki-bar, palmpool och tolv dekorationer, med samma intjäning som vanliga rum – erbjuds: När den första tropiska hamnen öppnas
- Allt ombord (119 kr): Berit, Tropikpaketet, tre skrovfärger och 40 000 mynt – erbjuds: I butiken som bästa köp, från femte passet

Första erbjudandet: Efter den första hamnen och tidigast i tredje passet, aldrig under guiden. Inga annonser, och alla hamnar, rum och fartygsklasser går att nå utan att betala.

## Balansplan
Skriven före grafiken och uppmätt med balansagenten (`cruisetycoon`). Alla siffror står i `spel/js/balans.js`.

| Mål | Plan | Uppmätt (vanlig spelare, 3 pass om dagen) |
|---|---|---|
| Första belöningen | incheckningen ger 12 mynt | 8 s |
| Första uppgraderingen | hytten nivå 2 i guiden | 59 s |
| Tid mellan köpen | priset växer 50 % per nivå, rummen 40 % per plats i ordningen | nio av tio inom 4,6 min |
| Något nytt | 45 upplåsningar på en stjärnbana | alla dagar 1–14 |
| Allt upplåst | 2 685 stjärnor och klass 10 | dag 28 |
| Bortavaro | 5 % av inkomsten i högst 4 h (Berit 10 h) | 1,1 gånger spelandet |
| Väntan = resorna | 1, 3, 5, 10, 20, 45 min, 1, 2, 3, 4, 6, 8 h | alla steg finns |
| Full fart (hoppa över) | 10 min 6 · 45 min 16 · 2 h 30 · 6 h 62 pärlor, första gratis | ja |
| Pärlorna | full fart, inredning, skrovfärger, bärgad skattkista | gratis tjänar in 58 % |
| Erbjudanden | ett per pass, alla sorter räknade | 1 |

### Köpplan
| Köp | Pris | Svarar på | Visas | Gratisvägen | Fart |
|---|---|---|---|---|---|
| Kaptenens startkista | $0.99 | en hjälp i början: 100 pärlor, Folke (en önskan i minuten) och guldklockan | en gång, från pass 3 efter en framkomst, 72 h | gåvor och hedersgäster | 1,0 |
| Pärlpåse | $2.99 | «fattas pärlor»: 170 pärlor | när pärlorna inte räcker, i butiken | gåva, flaskpost, hedersgäst, souvenirrad, ny klass | 1,1 |
| Lotsen Berit | $4.99 | mynten i rummen och taket på 4 h | i välkommen tillbaka-rutan när taket nåtts | svep över rummen | 1,0 |
| Tropikpaketet | $6.99 | gästernas önskan om tikibar | i en tropisk hamn | tolv andra saker att inreda med | bara utseende |
| Allt ombord | $9.99 | Berit, Tropik, tre skrovfärger, 300 pärlor | från pass 5 | – | 1,1 |
| Pärlskatt | $19.99 | den som vill bygga fort: 1 300 pärlor (bäst värde: 65 per dollar mot 57) | bara i butiken | samma som Pärlpåse | 1,5 |

### Funktionsplan dag 1–14
Dag 1 bygga, segla, önskningar, första souvenirraden, öfärjan, steward · 2 Korallvik, klass 3, soldäck, Citronstad, hedersgästen ·
3 kocken · 4 Dimmö (45 min) · 5 klass 4, lekrum · 6 Norrskär (resa över natten) · 7 badvakten · 8 klass 5, butik, fruktbar ·
9 Palmsund · 10 klass 6, bibliotek, bio · 11 musikern · 12 Kryddhamn · 13 klass 7, gym · 14 Isfjorden (6 h), värden.
Sorter: nya rum, hamnar, personal, klassbyten, souvenirrader, inredning, dagens hedersgäst, månadens temaresa.
Dag 21 och framåt: klass 9–10, Pärlatollen, Världens kaj, observatorium, balsal, de sista souvenirraderna, nivå 20 i alla rum,
en ny temadekoration varje månad och kompisarnas fartyg.

## Stil
Grafikstil: **pixel** – Pixel vann med 19 poäng mot 16 för vektor/platt och 13 för low poly, eftersom genomskärningen med många små gäster, rum och souvenirer passar stilen bäst och går snabbast att rita i kod med kit.js. Topplistan för «boat games» domineras av realistiska 3D-simulatorer och racingspel, så ett varmt gräddvitt pixelfartyg på turkost hav syns direkt och känns ändå rätt för en mysig tycoon. (pixelstilen: C:\Users\palss\.claude\rules\pixelstil.md)

Drömgården-stilen med 2×2-pixlar, varm palett, sel-out-kontur och ljus uppifrån vänster. Ett gräddvitt fartyg med röd skorsten visas i genomskärning med hytter, matsal, pool och maskinrum. Figurer är gäster med hattar och väskor, pursern Folke, lotsen Berit och den randiga skeppskatten Tross, mot ett turkost hav med små hamnar i bakgrunden.

Palett: #2a3a4e, #3f8f9b, #f6e3bd, #d9573f, #f0b541

## Ljud
Lugn bossanova med marimba och dragspel som byter färg i varje hamn. Vågor, måsar, skeppsklocka, plask från poolen, myntklirr och en djup visselpipa vid avgång.

## Motor
Tycoon-motorn från Pixel Pizza (pizzeria) med rums- och kölogik från Hotel Tycoon, plus nytt sjökort och ny reselogik

## Konkurrensen i App Store (App Store-data)
- My Cruise (EYEWIND LIMITED.): 23813 betyg, 4.8★, Free
- Cruise World! (Supercent Inc.): 17555 betyg, 4.7★, Free
- Port City: Ship Simulator (Pixel Federation Games): 13981 betyg, 4.7★, Free
- Sea Port: Cargo Ships Harbor (Pixel Federation Games): 10500 betyg, 4.4★, Free
- Cruise Ship Driver Simulator (Survival Games Production): 1046 betyg, 4.1★, Free

## Risker
- Spelet kan kännas för likt Hotel Tycoon om resan och hamnarna inte får en tydlig roll från första minuten.
- Åtta däck på en telefonskärm kräver bra rullning och tryckytor på minst 44 punkter.
- Längden på resorna måste balanseras så att aktiva spelare aldrig bara väntar.

## Varför
Det bygger på upplägget Carl har godkänt flest gånger, men avgången, hamnarna och souvenirerna ger ett naturligt skäl att komma tillbaka som våra andra tycoons saknar.

Konceptsidan med bilder: tornet → Studio → Öppna sidan
