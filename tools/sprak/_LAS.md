# Översätta Boat Games: Cruise Tycoon
Mysigt tycoonspel: spelaren är kapten på kryssningsfartyget **Saltbullen** (byt aldrig namnet). Figurer: faster/aunt **Majvor**, lotsen
**Berit**, pursern **Folke**, skeppskatten **Tross**. Namnen är desamma på alla språk.

Källan: `tools/sprak/_ordning.txt` (engelska, radnumret är nyckeln). Svenskan i `tools/texter.json` visar tonen.

Skriv `tools/sprak/<kod>.txt` i UTF-8, en rad per text: `radnummer|översättning`. Alla rader ska med, i ordning.
- Naturligt, varmt och kort, som en infödd spelöversättare skriver. Tilltala spelaren informellt (du, tu, tú, jij, sen …). Inte ord för ord.
- Behåll {0} och {1} exakt. Behåll «+15%» enligt språkets skrivsätt.
- {0} är ofta ett namn eller ett tal: välj en formulering som är grammatiskt rätt för alla tal och namn (inga felaktiga kasus eller plural).
  «{0} to go» = så mycket som fattas. «{0} more» = fler rader längre ner.
- **Knappar och flikar måste vara korta** (högst ungefär 40 % längre än engelskan): rad 8, 11, 12, 15–20, 24–26, 28–37 ungefär, 201–210, och alla
  andra texter på ett eller två ord. Flikarna Build, Crew, Chart, Cabin, Shop, Menu, Gift, Bottle får vara högst 9 tecken.
- «Set sail» = kasta loss. «Cabin» på rad 208 = kaptenens kajuta (en flik). «Hire» = anställa. «Train» = utbilda personalen. «Place» = ställ in saken i rummet.
  «Paint» = måla skrovet. «Host» = värd. «Purser» = pursern. «Set off» = startknappen «ut på sjön». «Chart» = sjökort. «All Aboard» = «allt ombord» (paketet med allt).
- Hamnnamnen översätts till fina ortnamn. «Crew», «rooms» och «harbours» skrivs likadant överallt.
- Använd inte tankstreck (—), typografiska citattecken eller tecken som saknas i `tools/tecken.json`.

Kontroll: `node tools/spraken.mjs && node tools/i18n-koll.mjs <kod>` ska ge 0 fel. Rätta också de flesta «breda» knapparna.
Ändra inga andra filer än din egen språkfil, och committa inte.
