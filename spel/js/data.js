// Namn och beskrivningar: paren (engelska, svenska) översätts med T(). Siffrorna ligger i balans.js.
// sort: vilken personal som gör rummet bättre.
export const RUMNAMN = {
  hytt:          { sort: 'hytt', namn: ['Cabin', 'Hytt'] },
  kaffe:         { sort: 'mat',  namn: ['Coffee corner', 'Kaffehörna'] },
  pool:          { sort: 'sol',  namn: ['Pool', 'Pool'] },
  matsal:        { sort: 'mat',  namn: ['Dining room', 'Matsal'] },
  solstolar:     { sort: 'sol',  namn: ['Sun deck', 'Soldäck'] },
  lekrum:        { sort: 'noje', namn: ['Playroom', 'Lekrum'] },
  butik:         { sort: 'lugn', namn: ['Gift shop', 'Presentbutik'] },
  fruktbar:      { sort: 'mat',  namn: ['Fruit bar', 'Fruktbar'] },
  bibliotek:     { sort: 'lugn', namn: ['Library', 'Bibliotek'] },
  bio:           { sort: 'noje', namn: ['Cinema', 'Bio'] },
  gym:           { sort: 'lugn', namn: ['Gym', 'Gym'] },
  spa:           { sort: 'lugn', namn: ['Spa', 'Spa'] },
  minigolf:      { sort: 'sol',  namn: ['Mini golf', 'Minigolf'] },
  teater:        { sort: 'noje', namn: ['Theatre', 'Teater'] },
  glassbar:      { sort: 'mat',  namn: ['Ice cream bar', 'Glassbar'] },
  akvarium:      { sort: 'noje', namn: ['Aquarium', 'Akvarium'] },
  rutschkana:    { sort: 'sol',  namn: ['Water slide', 'Rutschkana'] },
  galleri:       { sort: 'lugn', namn: ['Art gallery', 'Konstgalleri'] },
  observatorium: { sort: 'noje', namn: ['Observatory', 'Observatorium'] },
  balsal:        { sort: 'noje', namn: ['Ballroom', 'Balsal'] },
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
  citronstad:  { namn: ['Lemon Harbour', 'Citronstad'], x: 42, y: 71, ton: 'sol' },
  dimmo:       { namn: ['Misty Isle', 'Dimmö'], x: 14, y: 62, ton: 'dimma' },
  norrskar:    { namn: ['North Skerry', 'Norrskär'], x: 33, y: 44, ton: 'norr', polar: true },
  palmsund:    { namn: ['Palm Sound', 'Palmsund'], x: 74, y: 54, ton: 'tropik', tropisk: true },
  kryddhamn:   { namn: ['Spice Port', 'Kryddhamn'], x: 56, y: 40, ton: 'sol' },
  isfjorden:   { namn: ['Ice Fjord', 'Isfjorden'], x: 16, y: 28, ton: 'is', polar: true },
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
  kanel:  { namn: ['Cinnamon', 'Kanel'], flotta: true },
  gradde: { namn: ['Whipped cream', 'Vispgrädde'], flotta: true },
  saffran:{ namn: ['Saffron', 'Saffran'], flotta: true },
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
// Polarpaketets tolv saker: samma +5 % som de andra
export const POLAR = {
  p_pingvin: ['Penguin', 'Pingvin'], p_bjorn: ['Polar bear', 'Isbjörn'], p_iglo: ['Igloo', 'Iglo'], p_skidor: ['Skis', 'Skidor'], p_kalke: ['Sledge', 'Kälke'], p_lykta: ['Ice lantern', 'Islykta'],
  p_choklad: ['Hot chocolate', 'Varm choklad'], p_ren: ['Reindeer', 'Ren'], p_kristall: ['Ice crystal', 'Iskristall'], p_norrsken: ['Northern lights', 'Norrsken'], p_skridskor: ['Ice skates', 'Skridskor'], p_sal: ['Seal pup', 'Sälunge'],
};
// sakerna som bara finns i land, en i varje av sex hamnar
export const UTDEKOR = {
  u_fyr: ['Little lighthouse', 'Liten fyr'], u_citron: ['Lemon tree', 'Citronträd'], u_sten: ['Rune stone', 'Runsten'], u_krydda: ['Spice jars', 'Kryddburkar'], u_drake: ['Paper dragon', 'Pappersdrake'], u_mussla: ['Pearl clam', 'Pärlmussla'],
};
// utflykterna: första vägen ger mynt, den andra hamnens egen gäst (stamgästens nummer) eller sak
export const UTFLYKTER = {
  masvik:      { a: ['Sell buns on the beach', 'Sälj bullar på stranden'], b: ['Feed the gulls with Old Nils', 'Mata måsarna med gamle Nils'], gast: 6 },
  fyrholmen:   { a: ['Polish the lighthouse lamp', 'Putsa fyrens lampa'], b: ['Climb all 212 steps', 'Gå uppför alla 212 trappsteg'], dekor: 'u_fyr' },
  korallvik:   { a: ['Rent out diving masks', 'Hyr ut dykarmasker'], b: ['Snorkel with Carla', 'Snorkla med Carla'], gast: 7 },
  citronstad:  { a: ['Squeeze lemonade', 'Pressa lemonad'], b: ['Walk through the lemon grove', 'Gå genom citronlunden'], dekor: 'u_citron' },
  dimmo:       { a: ['Guide people through the mist', 'Visa vägen genom dimman'], b: ['Look for the old stones', 'Leta efter de gamla stenarna'], dekor: 'u_sten' },
  norrskar:    { a: ['Sell hot soup', 'Sälj varm soppa'], b: ['Go skiing with Aila', 'Åk skidor med Aila'], gast: 8 },
  palmsund:    { a: ['Open a coconut stand', 'Öppna ett kokosstånd'], b: ['Drum with Kiko', 'Trumma med Kiko'], gast: 9 },
  kryddhamn:   { a: ['Carry sacks at the market', 'Bär säckar på marknaden'], b: ['Smell a hundred spices', 'Lukta på hundra kryddor'], dekor: 'u_krydda' },
  isfjorden:   { a: ['Rent out warm mittens', 'Hyr ut varma vantar'], b: ['Visit Doctor Frost', 'Hälsa på doktor Frost'], gast: 10 },
  lyktstad:    { a: ['Fold paper lanterns', 'Vik papperslyktor'], b: ['Join the lantern parade', 'Följ med i lyktparaden'], dekor: 'u_drake' },
  parlatollen: { a: ['Rake the beach', 'Kratta stranden'], b: ['Dive for a pearl', 'Dyk efter en pärla'], dekor: 'u_mussla' },
  varldskaj:   { a: ['Sell tickets to the edge', 'Sälj biljetter till kanten'], b: ['Drink tea with Captain Zephyr', 'Drick te med kapten Zefyr'], gast: 11 },
};
// stamgästerna: de sex första kommer ombord av sig själva, de sex sista träffar man i land. rum = rummet de tycker bäst om
export const STAMGASTER = [
  { id: 'edvin', rum: 'kaffe', namn: ['Edvin the postman', 'Brevbäraren Edvin'], kap: [
    ['Edvin has carried letters for 40 years, but never been where they went.', 'Edvin har burit brev i 40 år men aldrig sett var de hamnade.'],
    ['In his bag is one letter he never posted. It is to Signe.', 'I väskan har han ett brev som han aldrig postade. Det är till Signe.'],
    ['He gave Signe the letter over coffee. She had known all along.', 'Han gav Signe brevet över en kopp kaffe. Hon hade vetat det hela tiden.']] },
  { id: 'signe', rum: 'hytt', namn: ['Signe the knitter', 'Stickerskan Signe'], kap: [
    ['Signe knits one stripe for every harbour. The scarf is four metres long.', 'Signe stickar en rand för varje hamn. Halsduken är fyra meter lång.'],
    ['Tross sleeps on the scarf. She knits around him.', 'Tross sover på halsduken. Hon stickar runt honom.'],
    ['The scarf is finished. It fits two people, if they sit close.', 'Halsduken är klar. Den räcker till två, om de sitter nära.']] },
  { id: 'boris', rum: 'matsal', namn: ['Boris the baker', 'Bagaren Boris'], kap: [
    ['Boris is on holiday, but sneaks into the galley every night.', 'Boris har semester men smyger in i köket varje natt.'],
    ['Aunt Majvor caught him. Now they bake together at four in the morning.', 'Faster Majvor kom på honom. Nu bakar de ihop klockan fyra på morgonen.'],
    ['Their bun won first prize. They named it after the ship.', 'Bullen de bakade vann första pris. De döpte den efter fartyget.']] },
  { id: 'lotta', rum: 'pool', namn: ['Lotta the swimmer', 'Simmaren Lotta'], kap: [
    ['Lotta wants to swim in every sea, but starts in the pool.', 'Lotta vill simma i alla hav men börjar i poolen.'],
    ['A dolphin raced her at Coral Cove. She lost by a nose.', 'En delfin tävlade mot henne i Korallvik. Hon förlorade med en nos.'],
    ['She swam from the ship to the quay before the gangway was out.', 'Hon simmade från fartyget till kajen innan landgången var ute.']] },
  { id: 'ahmed', rum: 'solstolar', namn: ['Ahmed the chess player', 'Schackspelaren Ahmed'], kap: [
    ['Ahmed plays chess against himself. He is always a bad loser.', 'Ahmed spelar schack mot sig själv. Han är alltid en dålig förlorare.'],
    ['Folke wanted to try. The game has lasted six voyages.', 'Folke ville prova. Partiet har hållit på i sex resor.'],
    ['It was a draw. Both say they let the other one off.', 'Det blev lika. Båda säger att de var snälla mot den andra.']] },
  { id: 'mira', rum: 'bio', namn: ['Mira the stargazer', 'Stjärnkikaren Mira'], kap: [
    ['Mira sleeps all day and counts stars all night.', 'Mira sover hela dagen och räknar stjärnor hela natten.'],
    ['She has found a star that is on no chart.', 'Hon har hittat en stjärna som inte finns på någon karta.'],
    ['The star has a name now: Captain. It is named after you.', 'Stjärnan har fått ett namn nu: Kaptenen. Den är uppkallad efter dig.']] },
  { id: 'nils', rum: 'solstolar', namn: ['Old Nils', 'Gamle Nils'], kap: [
    ['Old Nils knows every gull in Gull Bay by name.', 'Gamle Nils kan namnet på varenda mås i Måsvik.'],
    ['One gull follows the ship. Its name is Berta and it wants buns.', 'En av måsarna följer fartyget. Hon heter Berta och vill ha bullar.'],
    ['Berta laid an egg in the lifeboat. Nils is a very proud grandad.', 'Berta har lagt ett ägg i livbåten. Nils är en mycket stolt morfar.']] },
  { id: 'carla', rum: 'pool', namn: ['Carla the diver', 'Dykaren Carla'], kap: [
    ['Carla is looking for a bell that sank a hundred years ago.', 'Carla letar efter en klocka som sjönk för hundra år sedan.'],
    ['She heard it ring down there, but only when the sea was calm.', 'Hon har hört den ringa där nere, men bara när havet är lugnt.'],
    ['She found it and let it stay. Now she dives down to say hello.', 'Hon hittade den och lät den ligga. Nu dyker hon ner och hälsar på.']] },
  { id: 'aila', rum: 'spa', namn: ['Aila the skier', 'Skidåkaren Aila'], kap: [
    ['Aila has never been anywhere without snow. She packed three hats.', 'Aila har aldrig varit någonstans utan snö. Hon packade tre mössor.'],
    ['She skied across the sun deck. The guests clapped.', 'Hon åkte skidor över soldäcket. Gästerna applåderade.'],
    ['She sent sand home in a jar. Her family thinks it is warm snow.', 'Hon skickade hem sand i en burk. Familjen tror att det är varm snö.']] },
  { id: 'kiko', rum: 'fruktbar', namn: ['Kiko the drummer', 'Trummisen Kiko'], kap: [
    ['Kiko drums on everything: tables, barrels, the captain\'s hat.', 'Kiko trummar på allt: bord, tunnor och kaptenens mössa.'],
    ['The engine is out of tune, says Kiko, and drums along with it.', 'Maskinen är ostämd, säger Kiko, och trummar i takt med den.'],
    ['Now the whole ship sails in time. Even Tross taps his tail.', 'Nu går hela fartyget i takt. Till och med Tross slår med svansen.']] },
  { id: 'frost', rum: 'bibliotek', namn: ['Doctor Frost', 'Doktor Frost'], kap: [
    ['Doctor Frost studies ice, but is always cold.', 'Doktor Frost forskar om is men fryser alltid.'],
    ['Signe knitted him a hat. He wrote four pages about it.', 'Signe stickade en mössa till honom. Han skrev fyra sidor om den.'],
    ['His book is out. It is about friends, and one chapter is about ice.', 'Hans bok är här. Den handlar om vänner, och ett kapitel handlar om is.']] },
  { id: 'zefyr', rum: 'balsal', namn: ['Captain Zephyr', 'Kapten Zefyr'], kap: [
    ['Captain Zephyr has sailed around the world but never taken a holiday.', 'Kapten Zefyr har seglat jorden runt men aldrig haft semester.'],
    ['He keeps correcting the course. Nobody has told him it is a menu.', 'Han rättar kursen hela tiden. Ingen har sagt att det är en meny.'],
    ['He gave you his old compass. It always points towards home.', 'Du har fått hans gamla kompass. Den pekar alltid hemåt.']] },
];
// fartygen man kan sjösätta när det första är fullt utbyggt
export const FLOTTNAMN = [{ namn: 'Kanelbullen', farg: 'kanel' }, { namn: 'Semlan', farg: 'gradde' }, { namn: 'Lussekatten', farg: 'saffran' }];
