# App Store-texterna på ditt språk
Källa: `app/appstore-en.md` (engelska) och `app/appstore.md` (svenska, visar tonen). Köpen: `tools/butik/iap-en.json`.

Skriv per språk `app/appstore-<loc>.md` med samma format (fetstilt rubrik, kodblock) och dessa delar: **Name**, **Subtitle**, **Promotional Text**,
**Description**, **Keywords**. Hoppa över Support URL, Marketing URL, Copyright och Notes. Skriv också `app/iap-<loc>.json` med samma nycklar som källan.
- Name är alltid `Boat Games: Cruise Tycoon`.
- Subtitle högst 30 tecken, med ord som folk söker på (båtspel, bygga skepp). Promotional Text högst 170. Keywords högst 100 tecken inklusive
  kommatecken, inga mellanslag efter komma, inga ord som redan står i Name eller Subtitle, egna sökord för språket (översätt inte ord för ord).
- Köpens namn högst 30 tecken och beskrivning högst 45. Namnen på köp, rum, hamnar och figurer är exakt desamma som i `tools/sprak/<kod>.txt`.
- Inga prisord (gratis, free, kostenlos …), inga emojis, inga andra varumärken. Tilltala läsaren som i spelet. Naturligt och varmt språk.
Kontroll: `node tools/iap-koll.mjs` (dina språk ska inte ge fel). Ändra bara dina egna filer och committa inte.
