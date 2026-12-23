// Namn och beskrivningar: paren är ['English', 'Svenska'] och översätts med T(). Siffrorna ligger i balans.js.
// sort: vilken personal som gör rummet bättre. onskan: det gästen ber om i pratbubblan.
export const RUMNAMN = {
  hytt:          { sort: 'hytt', namn: ['Cabin', 'Hytt'],            onskan: ['a nap', 'en tupplur'] },
  kaffe:         { sort: 'mat',  namn: ['Coffee corner', 'Kaffehörna'], onskan: ['coffee', 'kaffe'] },
  pool:          { sort: 'sol',  namn: ['Pool', 'Pool'],             onskan: ['a swim', 'ett bad'] },
  matsal:        { sort: 'mat',  namn: ['Dining room', 'Matsal'],    onskan: ['dinner', 'middag'] },
  solstolar:     { sort: 'sol',  namn: ['Sun deck', 'Soldäck'],      onskan: ['some sun', 'lite sol'] },
  lekrum:        { sort: 'noje', namn: ['Playroom', 'Lekrum'],       onskan: ['to play', 'att leka'] },
  butik:         { sort: 'lugn', namn: ['Gift shop', 'Presentbutik'], onskan: ['a present', 'en present'] },
  fruktbar:      { sort: 'mat',  namn: ['Fruit bar', 'Fruktbar'],    onskan: ['a smoothie', 'en smoothie'] },
  bibliotek:     { sort: 'lugn', namn: ['Library', 'Bibliotek'],     onskan: ['a good book', 'en bra bok'] },
  bio:           { sort: 'noje', namn: ['Cinema', 'Bio'],            onskan: ['a film', 'en film'] },
  gym:           { sort: 'lugn', namn: ['Gym', 'Gym'],               onskan: ['a workout', 'ett träningspass'] },
  spa:           { sort: 'lugn', namn: ['Spa', 'Spa'],               onskan: ['a warm bath', 'ett varmt bad'] },
  minigolf:      { sort: 'sol',  namn: ['Mini golf', 'Minigolf'],    onskan: ['mini golf', 'minigolf'] },
  teater:        { sort: 'noje', namn: ['Theatre', 'Teater'],        onskan: ['a show', 'en föreställning'] },
  glassbar:      { sort: 'mat',  namn: ['Ice cream bar', 'Glassbar'], onskan: ['ice cream', 'glass'] },
  akvarium:      { sort: 'noje', namn: ['Aquarium', 'Akvarium'],     onskan: ['to see fish', 'att se fiskar'] },
  rutschkana:    { sort: 'sol',  namn: ['Water slide', 'Vattenrutschkana'], onskan: ['a water slide', 'en vattenrutschkana'] },
  galleri:       { sort: 'lugn', namn: ['Art gallery', 'Konstgalleri'], onskan: ['some art', 'lite konst'] },
  observatorium: { sort: 'noje', namn: ['Observatory', 'Observatorium'], onskan: ['the stars', 'stjärnorna'] },
  balsal:        { sort: 'noje', namn: ['Ballroom', 'Balsal'],       onskan: ['a dance', 'en dans'] },
};
export const KLASSNAMN = [
  ['Little ferry', 'Liten färja'], ['Island ferry', 'Öfärja'], ['Coastal steamer', 'Kustångare'], ['Sun ship', 'Solbåt'], ['Archipelago cruiser', 'Skärgårdskryssare'],
  ['Pleasure ship', 'Nöjesfartyg'], ['Grand cruiser', 'Storkryssare'], ['Ocean cruiser', 'Havskryssare'], ['Royal cruiser', 'Kunglig kryssare'], ['Ocean liner', 'Oceanfartyg'],
];
// x, y på sjökortet (0–100). ton styr vatten och himmel i hamnen, tropisk visar Tropikpaketet
export const HAMNNAMN = {
  masvik:      { namn: ['Gull Bay', 'Måsvik'], x: 22, y: 88, ton: 'kust' },
  fyrholmen:   { namn: ['Beacon Isle', 'Fyrholmen'], x: 62, y: 84, ton: 'kust' },
  korallvik:   { namn: ['Coral Cove', 'Korallvik'], x: 82, y: 72, ton: 'tropik', tropisk: true },
  citronstad:  { namn: ['Lemon Harbour', 'Citronstad'], x: 42, y: 70, ton: 'sol' },
  dimmo:       { namn: ['Misty Isle', 'Dimmö'], x: 14, y: 62, ton: 'dimma' },
  norrskar:    { namn: ['North Skerry', 'Norrskär'], x: 32, y: 48, ton: 'norr' },
  palmsund:    { namn: ['Palm Sound', 'Palmsund'], x: 74, y: 54, ton: 'tropik', tropisk: true },
  kryddhamn:   { namn: ['Spice Port', 'Kryddhamn'], x: 56, y: 40, ton: 'sol' },
  isfjorden:   { namn: ['Ice Fjord', 'Isfjorden'], x: 16, y: 28, ton: 'is' },
  lyktstad:    { namn: ['Lantern City', 'Lyktstad'], x: 80, y: 32, ton: 'kvall' },
  parlatollen: { namn: ['Pearl Atoll', 'Pärlatollen'], x: 46, y: 20, ton: 'tropik', tropisk: true },
  varldskaj:   { namn: ["World's End Quay", 'Världens kaj'], x: 72, y: 10, ton: 'kvall' },
};
export const SOUVENIR = [['Postcard', 'Vykort'], ['Snow globe', 'Snöglob'], ['Mug', 'Mugg'], ['Tiny model', 'Miniatyr']];
export const PERSONALNAMN = {
  steward:   { sort: 'hytt', namn: ['Steward', 'Steward'], text: ['Cabins earn more.', 'Hytterna tjänar mer.'] },
  kock:      { sort: 'mat',  namn: ['Chef', 'Kock'], text: ['Food rooms earn more.', 'Matrummen tjänar mer.'] },
  badvakt:   { sort: 'sol',  namn: ['Lifeguard', 'Badvakt'], text: ['Sun and pool rooms earn more.', 'Sol- och badrummen tjänar mer.'] },
  musiker:   { sort: 'noje', namn: ['Musician', 'Musiker'], text: ['Entertainment earns more.', 'Nöjesrummen tjänar mer.'] },
  vardinna:  { sort: 'lugn', namn: ['Host', 'Värd'], text: ['Calm rooms and the shop earn more.', 'Lugna rum och butiken tjänar mer.'] },
  maskinist: { sort: 'resa', namn: ['Engineer', 'Maskinist'], text: ['Tickets pay more on arrival.', 'Biljetterna ger mer vid framkomst.'] },
};
export const DEKORNAMN = {
  vaxt: ['Potted plant', 'Krukväxt'], lampa: ['Brass lamp', 'Mässingslampa'], tavla: ['Sea painting', 'Havstavla'], matta: ['Striped rug', 'Randig matta'], vimpel: ['Bunting', 'Vimplar'],
  blommor: ['Flower box', 'Blomlåda'], klocka: ['Grandfather clock', 'Golvur'], ankare: ['Golden anchor', 'Guldankare'], akvariet: ['Fish bowl', 'Fiskskål'], jukebox: ['Jukebox', 'Jukebox'],
  globen: ['Old globe', 'Gammal jordglob'], tronstol: ["Captain's chair", 'Kaptensstol'],
};
// Tropikpaketets tolv saker: samma +5 % som de andra
export const TROPIK = {
  t_palm: ['Little palm', 'Liten palm'], t_ananas: ['Pineapple', 'Ananas'], t_papegoja: ['Parrot', 'Papegoja'], t_fackla: ['Torch', 'Fackla'], t_mask: ['Wooden mask', 'Trämask'], t_kokos: ['Coconuts', 'Kokosnötter'],
  t_surf: ['Surfboard', 'Surfbräda'], t_hibiskus: ['Hibiscus', 'Hibiskus'], t_trumma: ['Drum', 'Trumma'], t_flamingo: ['Flamingo', 'Flamingo'], t_snacka: ['Giant shell', 'Jättesnäcka'], t_hangmatta: ['Hammock', 'Hängmatta'],
};
// månadens dekoration, januari först
export const TEMA = [
  ['m1', 'Snowman', 'Snögubbe'], ['m2', 'Paper heart', 'Pappershjärta'], ['m3', 'Kite', 'Drake'], ['m4', 'Painted egg', 'Målat ägg'], ['m5', 'Tulips', 'Tulpaner'], ['m6', 'Beach ball', 'Badboll'],
  ['m7', 'Parasol', 'Parasoll'], ['m8', 'Watermelon', 'Vattenmelon'], ['m9', 'Apple basket', 'Äppelkorg'], ['m10', 'Pumpkin', 'Pumpa'], ['m11', 'Paper lantern', 'Papperslykta'], ['m12', 'Little spruce', 'Liten gran'],
].map(([id, en, sv]) => ({ id, namn: [en, sv] }));
export const TEMATEXT = [
  ['Snow Voyage', 'Snöresan'], ['Heart Voyage', 'Hjärteresan'], ['Kite Voyage', 'Drakresan'], ['Spring Voyage', 'Vårresan'], ['Tulip Voyage', 'Tulpanresan'], ['Beach Voyage', 'Strandresan'],
  ['Sun Voyage', 'Solresan'], ['Melon Voyage', 'Melonresan'], ['Harvest Voyage', 'Skörderesan'], ['Pumpkin Voyage', 'Pumparesan'], ['Lantern Voyage', 'Lyktresan'], ['Spruce Voyage', 'Granresan'],
];
export const FARGER = {
  rod:    { namn: ['Funnel red', 'Skorstensröd'] },
  bla:    { namn: ['Harbour blue', 'Hamnblå'], p: true },
  gron:   { namn: ['Sea green', 'Sjögrön'], p: true },
  gul:    { namn: ['Sunny yellow', 'Solgul'], p: true },
  lila:   { namn: ['Dusk violet', 'Skymningslila'], kop: true },
  korall: { namn: ['Coral pink', 'Korallrosa'], kop: true },
  natt:   { namn: ['Night navy', 'Nattblå'], kop: true },
};
export const GASTUPPDRAG = {
  onsk:  { n: 5, text: ['Grant {0} wishes', 'Uppfyll {0} önskningar'] },
  resa:  { n: 2, text: ['Finish {0} voyages', 'Gör klart {0} resor'] },
  samla: { n: 25, text: ['Collect coins from rooms {0} times', 'Hämta mynt i rummen {0} gånger'] },
  bygg:  { n: 2, text: ['Build or upgrade {0} times', 'Bygg eller uppgradera {0} gånger'] },
};
export const GASTNAMN_PAR = [
  ['Baroness Plum', 'Baronessan Plommon'], ['Captain Moss', 'Kapten Mossa'], ['Professor Kelp', 'Professor Tång'], ['Granny Olga', 'Mormor Olga'], ['Little Vera', 'Lilla Vera'], ['Mr Teacup', 'Herr Tekopp'], ['Miss Marigold', 'Fröken Ringblom'],
];
