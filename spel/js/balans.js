// ALLA balanssiffror i spelet. Ändra bara här, mät med C:/GamesProjects/balansagenten (node agent.mjs cruisetycoon).
// Tid i sekunder, inkomst i mynt per minut, stjärnor är framsteget som låser upp rum, hamnar, personal och klasser.

export const START = { mynt: 75, parlor: 10, incheck: 12 };

// ---------- rummen: ink = mynt/min på nivå 1, pris = att bygga. Ordningen är upplåsningsordningen. ----------
const RUMORD = ['hytt', 'kaffe', 'pool', 'matsal', 'solstolar', 'lekrum', 'butik', 'fruktbar', 'bibliotek', 'bio', 'gym', 'spa', 'minigolf', 'teater', 'glassbar', 'akvarium', 'rutschkana', 'galleri', 'observatorium', 'balsal'];
export const RUMSINK = { bas: 20, vaxt: 1.235 };
export const RUMSPRIS = { minuter: 3.4, vaxt: 1.4 };          // priset = inkomsten × minuter × vaxt^plats i ordningen
export const RUM = Object.fromEntries(RUMORD.map((id, i) => [id, {
  ink: Math.round(RUMSINK.bas * RUMSINK.vaxt ** Math.max(0, i - 1)),
  pris: Math.round(RUMSINK.bas * RUMSINK.vaxt ** Math.max(0, i - 1) * RUMSPRIS.minuter * RUMSPRIS.vaxt ** i),
}]));
export const NIVA = { max: 20, ink: 0.12, pris: 0.75, vaxt: 1.5 };   // +12 % av grundinkomsten per nivå; priset växer 50 % per nivå
export const MILSTOLPE = { 5: 1.15, 10: 1.15, 15: 1.15, 20: 1.15 };   // var femte nivå gör om rummet och ger ×1,15
export const HYTTER = [2, 2, 2, 3, 3, 4, 4, 4, 4, 4];           // så många hytter får plats per klass
export const HYTTPRIS = 3.1;                                    // varje ny hytt kostar så här många gånger mer

// ---------- fartygsklasserna: däck × 3 platser (sista däcket kan ha färre) ----------
export const KLASS = [
  { platser: 3,  pris: 0 },
  { platser: 5,  pris: 700 },
  { platser: 6,  pris: 3200 },
  { platser: 8,  pris: 9000 },
  { platser: 10, pris: 21000 },
  { platser: 12, pris: 46000 },
  { platser: 14, pris: 90000 },
  { platser: 17, pris: 165000 },
  { platser: 20, pris: 290000 },
  { platser: 23, pris: 480000 },
];
export const KLASSINK = 0.12;                                   // +12 % på allt per klass

// ---------- hamnarna: restiden är väntan i spelet ----------
export const HAMN = {
  masvik:     { tid: 60,    stj: 1 },
  fyrholmen:  { tid: 180,   stj: 2 },
  korallvik:  { tid: 600,   stj: 5 },
  citronstad: { tid: 1200,  stj: 7 },
  dimmo:      { tid: 2700,  stj: 11 },
  norrskar:   { tid: 7200,  stj: 17 },
  palmsund:   { tid: 300,   stj: 3 },
  kryddhamn:  { tid: 3600,  stj: 13 },
  isfjorden:  { tid: 21600, stj: 26 },
  lyktstad:   { tid: 10800, stj: 20 },
  parlatollen:{ tid: 14400, stj: 23 },
  varldskaj:  { tid: 28800, stj: 30 },
};
// biljettintäkten vid framkomst, i minuter av fartygets inkomst
export const biljettMin = (tid) => 1.0 * (tid / 60) ** 0.52;
export const KAJFART = 0.5;                                     // vid kaj tjänar rummen hälften, så att resan lönar sig
export const BETYG = { femBonus: 0.25, dubblettMin: 1 };           // fem i betyg = +25 % stjärnor; en souvenir man redan har byts mot en minuts inkomst

// ---------- stjärnorna som krävs (hela framstegsbanan) ----------
export const LASUPP = [
  ['rum', 'pool', 0], ['hamn', 'masvik', 0],
  ['hamn', 'fyrholmen', 3], ['klass', 2, 6], ['rum', 'matsal', 10], ['personal', 'steward', 17], ['hamn', 'korallvik', 23],
  ['rum', 'solstolar', 33], ['klass', 3, 50], ['hamn', 'citronstad', 72], ['personal', 'kock', 96], ['rum', 'lekrum', 125],
  ['hamn', 'dimmo', 160], ['klass', 4, 200], ['rum', 'butik', 240], ['hamn', 'norrskar', 285], ['rum', 'fruktbar', 335],
  ['personal', 'badvakt', 385], ['klass', 5, 430], ['rum', 'bibliotek', 480], ['hamn', 'palmsund', 530], ['rum', 'bio', 580],
  ['klass', 6, 625], ['rum', 'gym', 670], ['personal', 'musiker', 735], ['hamn', 'kryddhamn', 780], ['rum', 'spa', 820],
  ['klass', 7, 870], ['hamn', 'isfjorden', 915], ['rum', 'minigolf', 965], ['personal', 'vardinna', 1015], ['rum', 'teater', 1065],
  ['klass', 8, 1115], ['hamn', 'lyktstad', 1245], ['rum', 'glassbar', 1375], ['rum', 'akvarium', 1505], ['personal', 'maskinist', 1640],
  ['klass', 9, 1765], ['rum', 'rutschkana', 1895], ['hamn', 'parlatollen', 2030], ['rum', 'galleri', 2155], ['klass', 10, 2290],
  ['rum', 'observatorium', 2420], ['hamn', 'varldskaj', 2555], ['rum', 'balsal', 2685],
];
export const NYTT_RUM_STJ = 2;                                  // stjärnor första gången ett rum byggs

// ---------- personalen: +10 % per nivå på sin sorts rum (maskinisten: på biljetterna) ----------
export const PERSONAL = { max: 10, ink: 0.10 };
export const PERSONALPRIS = { steward: 260, kock: 900, badvakt: 3200, musiker: 9000, vardinna: 24000, maskinist: 60000 };
export const PERSONALVAXT = 2.2;

// ---------- under resan ----------
export const KASSA_TAK = 180;                                   // ett rum samlar högst 3 min mynt innan det måste tömmas
export const ONSKAN = { var: 22, tid: 40, dricksMin: 0.35, max: 3 };   // en önskan var 22:e sekund, dricks = 0,35 min inkomst
export const HANDELSE = { var: 38, tid: 14, mynt: 0.6 };        // delfiner, kistor, solnedgång: 0,6 min inkomst
export const BORTA = { andel: 0.05, tak: 4 * 3600, takBerit: 10 * 3600 };

// ---------- pärlor (köpvalutan). Fyra användningar: full fart, inredning, skrovfärger, bärgad skattkista (mynt) ----------
export const hoppPris = (sek) => sek <= 90 ? 1 : Math.max(1, Math.round(6 * (sek / 600) ** 0.652));   // 10 min 6 · 45 min 16 · 2 h 30 · 6 h 62
export const BARGNING = { parlor: 20, min: 8, perDag: 3 };      // 20 pärlor = 8 min inkomst, högst 3 om dagen
export const GAVA = [{ p: 5 }, { min: 5 }, { p: 6 }, { min: 6 }, { p: 10 }, { min: 8 }, { p: 20, min: 10 }];
export const HEDERSGAST = { p: 4, stj: 3 };
export const FLASKPOST = { p: 2, min: 2 };
export const SOUVRAD = { p: 8, stj: 5, ink: 0.02 };             // fyra souvenirer från samma hamn
export const KLASSPARLOR = 8;
export const TEMARESA = { resor: 12 };                          // resor i samma månad för månadens dekoration
export const FARGPRIS = 60;

// ---------- köpen i App Store (id i shop.js) ----------
export const KOP = {
  startkista: { p: 100, folke: true, klocka: true },
  parlpase: { p: 170 },
  parlskatt: { p: 1300 },
  berit: { berit: true },
  tropik: { tropik: true },
  alltombord: { berit: true, tropik: true, farger: true, p: 300 },
  polar: { polar: true },
};
export const FOLKE = { var: 60 };                               // pursern Folke uppfyller en önskan i minuten
export const ERBJ = { startFranPass: 3, alltFranPass: 5, startTimmar: 72, perPass: 1 };

// ---------- inredningen: en sak per rum ger +5 %, vilken det än är. m = mynt, p = pärlor ----------
export const DEKOR_INK = 0.05;
export const DEKOR = { vaxt: { m: 150 }, lampa: { m: 900 }, tavla: { m: 3500 }, matta: { m: 9000 }, vimpel: { m: 20000 }, blommor: { m: 42000 }, klocka: { m: 80000 },
  ankare: { p: 20 }, akvariet: { p: 30 }, jukebox: { p: 40 }, globen: { p: 40 }, tronstol: { p: 60 } };

// ---------- det som finns att göra mellan och under resorna ----------
export const UTFLYKT = { perDag: 3, min: 1.2, extra: 1.5 };     // i land: 1,2 min inkomst. När hamnens egen gäst eller sak är funnen ger den vägen 1,5 min
export const SJALV = { fonster: 12, bra: 0.1, perfekt: 0.2 };   // lägg till själv de sista 12 s: +10 eller +20 % av biljetten
export const KRYSS = { p: 2, stj: 4 };                          // veckans kryssning: tre hamnar i ordning
export const STAM = { del: 0.35, kapitel: [3, 7, 12], p: [1, 1, 1], resor: [1, 3, 6, 10, 15, 21] };   // stamgästerna: önskningar till varje kapitel
export const FLOTTA = { ink: 0.25, max: 3 };                    // varje fartyg som seglar vidare ger +25 % på det nya
export const PRESENT = { min: 2, perDag: 5 };                   // en väns present: 2 min inkomst
