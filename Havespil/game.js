const months = ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];

const plants = [
  {
    id: "tulipan",
    name: "Tulipan",
    type: "Blomst",
    bloom: [3, 4],
    height: "25-55 cm",
    light: "Sol",
    soil: "Veldrænet jord",
    note: "God til forårsbede og krukker. Løg plantes om efteråret.",
    trim: "Fjern visne blomsterhoveder, men lad bladene visne naturligt ned, så løget samler energi.",
    color: "#d94868",
    icon: "flower",
    points: 8
  },
  {
    id: "narcis",
    name: "Narcis",
    type: "Blomst",
    bloom: [3, 4],
    height: "25-45 cm",
    light: "Sol til halvskygge",
    soil: "Let fugtig, veldrænet jord",
    note: "Stabil forårsblomst, som ofte kommer igen år efter år.",
    trim: "Klip først løvet væk, når det er gult og slapt. Visne blomster kan nippes af.",
    color: "#f1cf38",
    icon: "trumpet",
    points: 9
  },
  {
    id: "krokus",
    name: "Krokus",
    type: "Blomst",
    bloom: [2, 3],
    height: "8-12 cm",
    light: "Sol",
    soil: "Veldrænet jord",
    note: "Tidlig lille farvebombe, god i plænekant og under løvfældende buske.",
    trim: "Lad bladene stå efter blomstring. De forsvinder selv, når løget er færdigt.",
    color: "#8f61cf",
    icon: "cup",
    points: 8
  },
  {
    id: "lavendel",
    name: "Lavendel",
    type: "Staude",
    bloom: [6, 7, 8],
    height: "35-70 cm",
    light: "Fuld sol",
    soil: "Tør, mager jord",
    note: "Dufter stærkt og tiltrækker bier. Klip let efter blomstring.",
    trim: "Klip let i april og igen efter blomstring. Undgå at klippe ned i gammelt, bart ved.",
    color: "#7a5aa6",
    icon: "spike",
    points: 12
  },
  {
    id: "solhat",
    name: "Purpursolhat",
    type: "Staude",
    bloom: [7, 8, 9],
    height: "70-110 cm",
    light: "Sol til halvskygge",
    soil: "Almindelig havejord",
    note: "Robust sensommerstaude med frøstande, som kan blive stående.",
    trim: "Klip visne stængler ned i marts. Frøstande kan stå vinteren over.",
    color: "#c64986",
    icon: "daisy",
    points: 11
  },
  {
    id: "storkenaeb",
    name: "Storkenæb",
    type: "Staude",
    bloom: [5, 6, 7],
    height: "25-60 cm",
    light: "Sol til halvskygge",
    soil: "Almindelig, ikke for tør jord",
    note: "Nem bunddækkende staude, som samler bedet og lukker jorden.",
    trim: "Klip planten tilbage efter første blomstring for frisk løv og ofte en ekstra blomstring.",
    color: "#7c70c8",
    icon: "cluster",
    points: 11
  },
  {
    id: "hosta",
    name: "Hosta",
    type: "Staude",
    bloom: [6, 7],
    height: "30-80 cm",
    light: "Halvskygge til skygge",
    soil: "Fugtig, humusrig jord",
    note: "Dyrkes især for smukke blade, men får også elegante blomsteraks.",
    trim: "Fjern visne blade i efteråret eller tidligt forår. Klip blomsterstængler af efter blomstring.",
    color: "#d9d7ef",
    icon: "leafy",
    points: 10
  },
  {
    id: "ridderspore",
    name: "Ridderspore",
    type: "Staude",
    bloom: [6, 7],
    height: "90-160 cm",
    light: "Sol",
    soil: "Næringsrig, let fugtig jord",
    note: "Høje blomsterspir, der giver drama og højde i staudebedet.",
    trim: "Klip ned efter første blomstring for chance for ny blomstring. Bind høje stængler op.",
    color: "#3f65c7",
    icon: "spike",
    points: 12
  },
  {
    id: "paeon",
    name: "Pæon",
    type: "Staude",
    bloom: [5, 6],
    height: "60-100 cm",
    light: "Sol",
    soil: "Næringsrig, veldrænet jord",
    note: "Store duftende blomster og klassisk romantisk havefølelse.",
    trim: "Fjern visne blomster. Klip løvet ned om efteråret, når det er visnet.",
    color: "#ef8aaa",
    icon: "rose",
    points: 13
  },
  {
    id: "hortensia",
    name: "Hortensia",
    type: "Busk",
    bloom: [7, 8, 9],
    height: "90-180 cm",
    light: "Halvskygge",
    soil: "Fugtig, næringsrig jord",
    note: "Store blomsterhoveder. Vand i tørre perioder.",
    trim: "Fjern døde grene om foråret. Mange typer blomstrer på gammelt ved, så beskær forsigtigt.",
    color: "#6997c8",
    icon: "bush",
    points: 13
  },
  {
    id: "rhododendron",
    name: "Rhododendron",
    type: "Busk",
    bloom: [5, 6],
    height: "80-250 cm",
    light: "Halvskygge",
    soil: "Surbundsjord",
    note: "Trives i læ og sur jord. Flot sammen med bregner og skovbund.",
    trim: "Kræver sjældent beskæring. Fjern kun dødt træ og knæk visne blomsterstande af.",
    color: "#b84b9a",
    icon: "bush",
    points: 12
  },
  {
    id: "syren",
    name: "Syren",
    type: "Busk",
    bloom: [5, 6],
    height: "2-5 m",
    light: "Sol",
    soil: "Almindelig, kalkholdig jord",
    note: "Duftende forsommerklassiker med kraftig vækst og fine buketblomster.",
    trim: "Beskær lige efter blomstring. Fjern gamle grene ved basis for at forynge busken.",
    color: "#b58ad9",
    icon: "cluster",
    points: 14
  },
  {
    id: "forsythia",
    name: "Forsythia",
    type: "Busk",
    bloom: [3, 4],
    height: "1.5-3 m",
    light: "Sol til halvskygge",
    soil: "Almindelig havejord",
    note: "Lyser haven op med gule grene før bladene springer ud.",
    trim: "Beskær efter blomstring. Klip nogle af de ældste grene helt ned hvert par år.",
    color: "#f2c335",
    icon: "branch",
    points: 12
  },
  {
    id: "aebletrae",
    name: "Æbletræ",
    type: "Træ",
    bloom: [5],
    height: "2-5 m",
    light: "Sol",
    soil: "Næringsrig, veldrænet jord",
    note: "Forårsblomster og frugt senere på sæsonen. Giver struktur i haven.",
    trim: "Beskær i sensommeren eller vinteren. Fjern krydsende grene og åbn kronen for lys.",
    color: "#f2c2d4",
    icon: "tree",
    points: 16
  },
  {
    id: "kirsebaer",
    name: "Kirsebærtræ",
    type: "Træ",
    bloom: [4, 5],
    height: "3-8 m",
    light: "Sol",
    soil: "Dyb, veldrænet jord",
    note: "Tidlig blomstring og et tydeligt blikfang i forårshaven.",
    trim: "Beskær helst efter høst eller i sensommeren. Undgå hård vinterbeskæring.",
    color: "#f2b9c7",
    icon: "tree",
    points: 15
  },
  {
    id: "japansk-ahorn",
    name: "Japansk ahorn",
    type: "Træ",
    bloom: [5],
    height: "1.5-5 m",
    light: "Halvskygge",
    soil: "Let fugtig, veldrænet jord",
    note: "Elegant lille træ med flotte blade og stærke efterårsfarver.",
    trim: "Beskær minimalt. Fjern døde eller fejlplacerede grene i sensommeren.",
    color: "#b9423c",
    icon: "maple",
    points: 15
  },
  {
    id: "magnolia",
    name: "Magnolia",
    type: "Træ",
    bloom: [4, 5],
    height: "2-6 m",
    light: "Sol til halvskygge",
    soil: "Muldjord, let sur til neutral",
    note: "Store skulpturelle blomster tidligt på året, før haven er helt vågen.",
    trim: "Beskær så lidt som muligt. Fjern døde grene efter blomstring.",
    color: "#f1b4d0",
    icon: "tree",
    points: 16
  },
  {
    id: "asters",
    name: "Høstasters",
    type: "Staude",
    bloom: [9, 10],
    height: "35-100 cm",
    light: "Sol",
    soil: "Almindelig havejord",
    note: "Forlænger blomstringen langt ind i efteråret.",
    trim: "Klip ned i foråret. Topskud kan knibes i juni for tættere planter.",
    color: "#6d63b5",
    icon: "daisy",
    points: 10
  },
  {
    id: "vintergaek",
    name: "Vintergæk",
    type: "Blomst",
    bloom: [2, 3],
    height: "10-18 cm",
    light: "Sol til halvskygge",
    soil: "Let fugtig jord",
    note: "En af årets første blomster. God under buske og træer.",
    trim: "Lad bladene visne ned af sig selv. Del tætte tuer efter blomstring, hvis de breder sig.",
    color: "#ffffff",
    icon: "bell",
    points: 9
  },
  {
    id: "sommerfuglebusk",
    name: "Sommerfuglebusk",
    type: "Busk",
    bloom: [7, 8, 9],
    height: "150-300 cm",
    light: "Fuld sol",
    soil: "Veldrænet jord",
    note: "Nektarrig busk, som især er populær hos sommerfugle.",
    trim: "Skær kraftigt tilbage i april, når frosten er ovre. Den blomstrer på nye skud.",
    color: "#7856a8",
    icon: "spike",
    points: 14
  },
  {
    id: "rose",
    name: "Buskrose",
    type: "Busk",
    bloom: [6, 7, 8, 9],
    height: "60-150 cm",
    light: "Sol",
    soil: "Næringsrig, veldrænet jord",
    note: "Lang blomstring og masser af farve, især hvis visne blomster fjernes.",
    trim: "Beskær i foråret, når knopperne svulmer. Fjern dødt træ og klip over udadvendt knop.",
    color: "#d33852",
    icon: "rose",
    points: 15
  },
  {
    id: "snebær",
    name: "Snebær",
    type: "Busk",
    bloom: [6, 7],
    height: "80-180 cm",
    light: "Sol til skygge",
    soil: "Nøjsom i de fleste jorde",
    note: "Tåler meget og får dekorative hvide bær senere på året.",
    trim: "Tynd ud i gamle grene om vinteren eller tidligt forår. Kan skæres hårdt tilbage.",
    color: "#f4f1e8",
    icon: "bush",
    points: 10
  },
  {
    id: "lind",
    name: "Lille lind",
    type: "Træ",
    bloom: [6, 7],
    height: "6-15 m",
    light: "Sol til halvskygge",
    soil: "Dyb, næringsrig jord",
    note: "Dufter i blomstring og er værdifuld for bestøvere i en større have.",
    trim: "Formbeskær i sensommeren. Fjern vandskud og døde grene efter behov.",
    color: "#e7d47c",
    icon: "tree",
    points: 18
  },
  {
    id: "prydgraes",
    name: "Prydgræs",
    type: "Staude",
    bloom: [8, 9, 10],
    height: "50-140 cm",
    light: "Sol",
    soil: "Veldrænet jord",
    note: "Giver bevægelse, vinterstruktur og et roligt modspil til blomster.",
    trim: "Lad stå vinteren over. Klip helt ned i marts før de nye skud kommer.",
    color: "#caa45a",
    icon: "grass",
    points: 11
  }
];

const garden = document.querySelector("#garden");
const plantList = document.querySelector("#plantList");
const plantInfo = document.querySelector("#plantInfo");
const seasonStrip = document.querySelector("#seasonStrip");
const typeFilter = document.querySelector("#typeFilter");
const scoreEl = document.querySelector("#score");
const coverageEl = document.querySelector("#coverage");
const balanceEl = document.querySelector("#balance");
const goalsEl = document.querySelector("#goals");
const leaderboardEl = document.querySelector("#leaderboard");
const profileForm = document.querySelector("#profileForm");
const profileNameInput = document.querySelector("#profileName");
const activeProfileEl = document.querySelector("#activeProfile");
const plantModeBtn = document.querySelector("#plantMode");
const eraseModeBtn = document.querySelector("#eraseMode");
const clearBtn = document.querySelector("#clearGarden");

let selectedPlant = plants[0];
let mode = "plant";
let profiles = loadProfiles();
let activeProfile = localStorage.getItem("havespillet-active-profile") || "Gæst";
ensureProfile(activeProfile);
let cells = loadCells(activeProfile);

function svg(kind, color) {
  const fill = encodeURIComponent(color);
  const leaf = "%233f7f4a";
  const leaf2 = "%235e9f5f";
  const stem = "%23245735";
  const bark = "%23805a35";
  const soil = "%237b4c2f";
  const whiteStroke = "%23f7f2e9";
  const shine = "%23ffffff";
  const shapes = {
    flower: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cfilter id='s'%3E%3CfeDropShadow dx='0' dy='2' stdDeviation='1.5' flood-opacity='.3'/%3E%3C/filter%3E%3C/defs%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3Cpath d='M32 30v27' stroke='${stem}' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M30 45c-10-2-14-9-14-9 9-3 15 1 17 7M34 42c3-8 10-11 18-9 0 0-3 9-17 12' fill='${leaf}'/%3E%3Cg filter='url(%23s)' fill='${fill}' stroke='${whiteStroke}' stroke-width='2'%3E%3Ccircle cx='32' cy='22' r='8'/%3E%3Ccircle cx='22' cy='25' r='8'/%3E%3Ccircle cx='42' cy='25' r='8'/%3E%3Ccircle cx='27' cy='14' r='8'/%3E%3Ccircle cx='37' cy='14' r='8'/%3E%3C/g%3E%3Ccircle cx='32' cy='22' r='5' fill='%23d79a2b'/%3E%3Ccircle cx='29' cy='19' r='2' fill='${shine}' fill-opacity='.55'/%3E%3C/svg%3E`,
    daisy: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M32 29v28' stroke='${stem}' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M29 45c-7-7-14-6-19-5 5 8 12 11 21 9M35 43c8-6 15-5 20-2-6 8-13 10-21 6' fill='${leaf}'/%3E%3Cg fill='${fill}'%3E%3Cellipse cx='32' cy='13' rx='6' ry='12'/%3E%3Cellipse cx='32' cy='35' rx='6' ry='12'/%3E%3Cellipse cx='21' cy='24' rx='12' ry='6'/%3E%3Cellipse cx='43' cy='24' rx='12' ry='6'/%3E%3Cellipse cx='24' cy='16' rx='6' ry='11' transform='rotate(-45 24 16)'/%3E%3Cellipse cx='40' cy='16' rx='6' ry='11' transform='rotate(45 40 16)'/%3E%3Cellipse cx='24' cy='32' rx='6' ry='11' transform='rotate(45 24 32)'/%3E%3Cellipse cx='40' cy='32' rx='6' ry='11' transform='rotate(-45 40 32)'/%3E%3C/g%3E%3Ccircle cx='32' cy='24' r='8' fill='%23d79a2b'/%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3C/svg%3E`,
    spike: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M33 12v45' stroke='${stem}' stroke-width='5' stroke-linecap='round'/%3E%3Cg fill='${fill}'%3E%3Cellipse cx='28' cy='16' rx='7' ry='5' transform='rotate(-25 28 16)'/%3E%3Cellipse cx='38' cy='22' rx='7' ry='5' transform='rotate(25 38 22)'/%3E%3Cellipse cx='27' cy='28' rx='8' ry='5' transform='rotate(-25 27 28)'/%3E%3Cellipse cx='39' cy='34' rx='8' ry='5' transform='rotate(25 39 34)'/%3E%3Cellipse cx='28' cy='40' rx='7' ry='5' transform='rotate(-25 28 40)'/%3E%3C/g%3E%3Cpath d='M28 49c-7-4-12-3-17 0 5 5 11 7 19 5M38 47c6-5 11-6 17-4-4 7-10 10-18 9' fill='${leaf}'/%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3C/svg%3E`,
    bush: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='58' rx='23' ry='5' fill='${soil}'/%3E%3Cg fill='${leaf}'%3E%3Ccircle cx='20' cy='35' r='14'/%3E%3Ccircle cx='33' cy='25' r='17'/%3E%3Ccircle cx='46' cy='36' r='14'/%3E%3Ccircle cx='32' cy='42' r='17'/%3E%3C/g%3E%3Cg fill='${fill}'%3E%3Ccircle cx='21' cy='31' r='4'/%3E%3Ccircle cx='36' cy='20' r='4'/%3E%3Ccircle cx='45' cy='37' r='4'/%3E%3Ccircle cx='30' cy='43' r='4'/%3E%3C/g%3E%3C/svg%3E`,
    tree: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cfilter id='s'%3E%3CfeDropShadow dx='0' dy='2' stdDeviation='1.6' flood-opacity='.28'/%3E%3C/filter%3E%3C/defs%3E%3Cellipse cx='32' cy='59' rx='22' ry='4' fill='${soil}'/%3E%3Cpath d='M28 34h8v24h-8z' fill='${bark}'/%3E%3Cpath d='M32 37c-5-4-8-8-10-14M34 38c5-5 9-10 12-18' stroke='%23684429' stroke-width='3' stroke-linecap='round'/%3E%3Cg filter='url(%23s)'%3E%3Ccircle cx='24' cy='26' r='14' fill='${leaf}'/%3E%3Ccircle cx='36' cy='19' r='16' fill='${leaf2}'/%3E%3Ccircle cx='45' cy='30' r='13' fill='${leaf}'/%3E%3Ccircle cx='33' cy='34' r='16' fill='${leaf2}'/%3E%3C/g%3E%3Cg fill='${fill}'%3E%3Ccircle cx='25' cy='22' r='4'/%3E%3Ccircle cx='39' cy='18' r='4'/%3E%3Ccircle cx='45' cy='32' r='4'/%3E%3C/g%3E%3C/svg%3E`,
    bell: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M32 13c-1 19 2 28 9 44' stroke='${stem}' stroke-width='5' stroke-linecap='round' fill='none'/%3E%3Cpath d='M30 43c-8-6-14-6-20-4 5 8 12 10 21 8' fill='${leaf}'/%3E%3Cg fill='${fill}' stroke='%23d8d8d8' stroke-width='2'%3E%3Cpath d='M24 19c10 1 16 7 18 18-10-1-17-7-18-18z'/%3E%3Cpath d='M34 20c7 5 9 12 5 21-8-5-10-12-5-21z'/%3E%3C/g%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3C/svg%3E`,
    trumpet: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3Cpath d='M32 31v26' stroke='${stem}' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M27 45c-8-3-13-8-15-14 10 1 17 5 20 13M36 45c7-8 13-10 18-8-3 8-9 12-18 12' fill='${leaf}'/%3E%3Cg fill='${fill}' stroke='${whiteStroke}' stroke-width='2'%3E%3Cpath d='M22 18c7-8 21-8 28 0-4 9-9 14-14 15-6-1-11-6-14-15z'/%3E%3Ccircle cx='36' cy='22' r='10' fill='%23f7b928'/%3E%3C/g%3E%3Ccircle cx='36' cy='22' r='5' fill='%23de8f21'/%3E%3C/svg%3E`,
    cup: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3Cpath d='M32 35v22' stroke='${stem}' stroke-width='4' stroke-linecap='round'/%3E%3Cpath d='M22 22c5-5 15-6 21-1 0 10-5 17-12 18-6-2-9-8-9-17z' fill='${fill}' stroke='${whiteStroke}' stroke-width='2'/%3E%3Cpath d='M36 20c6 1 9 6 9 14-4 1-8 0-11-3' fill='${fill}' opacity='.78'/%3E%3Cpath d='M28 48c-8-3-12-7-14-13 7 0 13 3 17 9' fill='${leaf}'/%3E%3C/svg%3E`,
    cluster: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='21' ry='4' fill='${soil}'/%3E%3Cpath d='M32 20v37' stroke='${stem}' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M28 47c-8-6-14-6-19-3 5 7 12 9 21 7M37 43c6-7 12-9 18-7-4 8-10 12-19 11' fill='${leaf}'/%3E%3Cg fill='${fill}' stroke='${whiteStroke}' stroke-width='1.5'%3E%3Ccircle cx='27' cy='18' r='6'/%3E%3Ccircle cx='37' cy='18' r='6'/%3E%3Ccircle cx='22' cy='27' r='6'/%3E%3Ccircle cx='32' cy='29' r='7'/%3E%3Ccircle cx='43' cy='28' r='6'/%3E%3Ccircle cx='32' cy='10' r='5'/%3E%3C/g%3E%3C/svg%3E`,
    leafy: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='22' ry='4' fill='${soil}'/%3E%3Cg fill='${leaf}' stroke='${stem}' stroke-width='1.5'%3E%3Cellipse cx='21' cy='39' rx='10' ry='23' transform='rotate(-28 21 39)'/%3E%3Cellipse cx='34' cy='34' rx='11' ry='25'/%3E%3Cellipse cx='47' cy='40' rx='10' ry='22' transform='rotate(27 47 40)'/%3E%3C/g%3E%3Cpath d='M33 16c4-2 8 0 12 6' stroke='${stem}' stroke-width='3' fill='none'/%3E%3Ccircle cx='47' cy='24' r='5' fill='${fill}'/%3E%3C/svg%3E`,
    rose: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='20' ry='4' fill='${soil}'/%3E%3Cpath d='M32 30v27' stroke='${stem}' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M29 45c-7-6-13-6-18-3 4 7 11 9 19 7M35 43c7-7 13-8 18-5-4 7-10 10-18 9' fill='${leaf}'/%3E%3Cg fill='${fill}' stroke='${whiteStroke}' stroke-width='1.5'%3E%3Cpath d='M32 11c10 1 15 8 14 17-4 9-22 9-27 0-1-9 4-16 13-17z'/%3E%3Cpath d='M24 24c4-8 12-9 17-2-5 0-9 2-12 7' fill-opacity='.72'/%3E%3Cpath d='M39 18c-1 7-5 11-13 12 2-8 6-12 13-12z' fill-opacity='.8'/%3E%3C/g%3E%3C/svg%3E`,
    branch: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='21' ry='4' fill='${soil}'/%3E%3Cpath d='M18 55c12-17 22-31 32-45M29 38c-6-7-9-12-10-18M36 31c9-4 14-8 18-14' stroke='${bark}' stroke-width='5' stroke-linecap='round' fill='none'/%3E%3Cg fill='${fill}'%3E%3Ccircle cx='20' cy='20' r='5'/%3E%3Ccircle cx='26' cy='30' r='5'/%3E%3Ccircle cx='39' cy='23' r='5'/%3E%3Ccircle cx='50' cy='15' r='5'/%3E%3Ccircle cx='45' cy='31' r='4'/%3E%3C/g%3E%3C/svg%3E`,
    maple: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='22' ry='4' fill='${soil}'/%3E%3Cpath d='M29 36h7v22h-7z' fill='${bark}'/%3E%3Cpath d='M32 6l6 13 12-7-4 14 13 3-13 5 5 14-13-7-6 13-5-13-14 7 5-14-13-5 13-3-4-14 12 7z' fill='${fill}' stroke='${whiteStroke}' stroke-width='2'/%3E%3C/svg%3E`,
    grass: `%3Csvg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='32' cy='59' rx='23' ry='4' fill='${soil}'/%3E%3Cg stroke='${fill}' stroke-width='4' stroke-linecap='round' fill='none'%3E%3Cpath d='M17 56c3-18 8-31 16-45M25 57c1-20 3-34 8-48M33 57c2-17 8-29 18-39M42 57c-2-16-1-29 5-42M51 57c-5-13-7-24-5-34'/%3E%3C/g%3E%3Cg stroke='${leaf}' stroke-width='3' stroke-linecap='round'%3E%3Cpath d='M12 57c4-13 10-22 18-28M20 57c-3-14-3-24 1-31M38 57c5-13 11-21 18-24'/%3E%3C/g%3E%3C/svg%3E`
  };
  return `url(data:image/svg+xml,${shapes[kind]})`;
}

function save() {
  localStorage.setItem(profileGardenKey(activeProfile), JSON.stringify(cells));
}

function renderCatalog() {
  const filter = typeFilter.value;
  plantList.innerHTML = "";
  plants
    .filter((plant) => filter === "alle" || plant.type === filter)
    .forEach((plant) => {
      const button = document.querySelector("#plantCardTemplate").content.firstElementChild.cloneNode(true);
      button.classList.toggle("active", selectedPlant.id === plant.id);
      button.style.setProperty("--accent", plant.color);
      button.title = `${plant.name}: ${plant.type}, blomstrer ${bloomLabel(plant.bloom)}`;
      button.querySelector(".plant-icon").style.backgroundImage = svg(plant.icon, plant.color);
      button.querySelector("strong").textContent = plant.name;
      button.querySelector("small").textContent = `${plant.type} · ${bloomLabel(plant.bloom)}`;
      button.addEventListener("click", () => {
        selectedPlant = plant;
        mode = "plant";
        updateToolButtons();
        renderCatalog();
        renderInfo();
      });
      plantList.append(button);
    });
}

function renderGarden() {
  garden.innerHTML = "";
  cells.forEach((plantId, index) => {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.type = "button";
    cell.setAttribute("aria-label", plantId ? plants.find((plant) => plant.id === plantId).name : "Tomt bed");
    if (plantId) {
      const plant = plants.find((item) => item.id === plantId);
      cell.classList.add("planted");
      cell.dataset.label = plant.name;
      const icon = document.createElement("span");
      icon.className = `cell-plant ${typeClass(plant.type)}`;
      icon.style.backgroundImage = svg(plant.icon, plant.color);
      cell.append(icon);
    }
    cell.addEventListener("click", () => {
      cells[index] = mode === "erase" ? null : selectedPlant.id;
      save();
      renderGarden();
      renderStats();
    });
    garden.append(cell);
  });
}

function renderInfo() {
  plantInfo.innerHTML = `
    <div class="plant-detail">
      <div class="detail-hero"><span class="plant-icon" style="background-image:${svg(selectedPlant.icon, selectedPlant.color)}"></span></div>
      <div>
        <p class="eyebrow">${selectedPlant.type}</p>
        <h2>${selectedPlant.name}</h2>
        <p>${selectedPlant.note}</p>
      </div>
      <div class="tag-row">
        <span class="tag">${selectedPlant.height}</span>
        <span class="tag">${selectedPlant.light}</span>
        <span class="tag">${selectedPlant.soil}</span>
      </div>
      <div>
        <p class="meta">Blomstringsperiode: ${bloomLabel(selectedPlant.bloom)}</p>
        <div class="calendar">${months.map((month, index) => `<span class="${selectedPlant.bloom.includes(index + 1) ? "on" : ""}">${month}</span>`).join("")}</div>
      </div>
      <div class="trim-box">
        <h2>Trimning</h2>
        <p>${selectedPlant.trim}</p>
      </div>
      <p class="hint">Vælg en plante og klik i bedet for at plante. Brug x-knappen for at fjerne planter.</p>
    </div>
  `;
}

function renderSeasonStrip(coveredMonths) {
  seasonStrip.innerHTML = months
    .map((month, index) => `<div class="month ${coveredMonths.has(index + 1) ? "blooming" : ""}">${month}</div>`)
    .join("");
}

function renderStats() {
  const planted = cells.filter(Boolean).map((id) => plants.find((plant) => plant.id === id));
  const uniqueTypes = new Set(planted.map((plant) => plant.type));
  const uniquePlants = new Set(planted.map((plant) => plant.id));
  const coveredMonths = new Set(planted.flatMap((plant) => plant.bloom));
  const baseScore = planted.reduce((sum, plant) => sum + plant.points, 0);
  const typeBonus = uniqueTypes.size * 12;
  const seasonBonus = coveredMonths.size * 5;
  const balance = Math.round((uniqueTypes.size / 4) * 100);

  scoreEl.textContent = baseScore + typeBonus + seasonBonus;
  coverageEl.textContent = `${coveredMonths.size}/12`;
  balanceEl.textContent = `${balance}%`;
  updateProfileScore(baseScore + typeBonus + seasonBonus);
  renderSeasonStrip(coveredMonths);
  renderGoals(planted, uniqueTypes, uniquePlants, coveredMonths);
  renderLeaderboard();
}

function renderGoals(planted, uniqueTypes, uniquePlants, coveredMonths) {
  const goals = [
    { done: planted.length >= 8, text: "Plant mindst 8 felter i haven" },
    { done: uniqueTypes.size === 4, text: "Brug blomster, stauder, buske og træer" },
    { done: coveredMonths.size >= 7, text: "Skab blomstring i mindst 7 måneder" },
    { done: uniquePlants.size >= 6, text: "Brug mindst 6 forskellige sorter" }
  ];
  goalsEl.innerHTML = goals
    .map((goal) => `<li class="${goal.done ? "done" : ""}"><span>${goal.done ? "✓" : ""}</span><span>${goal.text}</span></li>`)
    .join("");
}

function bloomLabel(bloom) {
  if (bloom.length === 1) return months[bloom[0] - 1];
  return `${months[bloom[0] - 1]}-${months[bloom[bloom.length - 1] - 1]}`;
}

function typeClass(type) {
  return {
    Blomst: "flower-size",
    Staude: "perennial-size",
    Busk: "shrub-size",
    Træ: "tree-size"
  }[type];
}

function updateToolButtons() {
  plantModeBtn.classList.toggle("active", mode === "plant");
  eraseModeBtn.classList.toggle("active", mode === "erase");
}

typeFilter.addEventListener("change", renderCatalog);
plantModeBtn.addEventListener("click", () => {
  mode = "plant";
  updateToolButtons();
});
eraseModeBtn.addEventListener("click", () => {
  mode = "erase";
  updateToolButtons();
});
clearBtn.addEventListener("click", () => {
  cells = Array.from({ length: 70 }, () => null);
  save();
  renderGarden();
  renderStats();
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = cleanProfileName(profileNameInput.value);
  if (!name) return;
  save();
  activeProfile = name;
  ensureProfile(activeProfile);
  localStorage.setItem("havespillet-active-profile", activeProfile);
  cells = loadCells(activeProfile);
  profileNameInput.value = "";
  renderProfile();
  renderGarden();
  renderStats();
});

function loadProfiles() {
  const saved = JSON.parse(localStorage.getItem("havespillet-profiles") || "[]");
  return Array.isArray(saved) ? saved : [];
}

function saveProfiles() {
  localStorage.setItem("havespillet-profiles", JSON.stringify(profiles));
}

function ensureProfile(name) {
  if (!profiles.some((profile) => profile.name.toLowerCase() === name.toLowerCase())) {
    profiles.push({ name, bestScore: 0, lastPlayed: Date.now() });
    saveProfiles();
  }
}

function cleanProfileName(name) {
  return name.trim().replace(/\s+/g, " ").slice(0, 18);
}

function profileGardenKey(name) {
  return `havespillet-cells-${name.toLowerCase().replace(/[^a-z0-9æøå-]/gi, "-")}`;
}

function loadCells(name) {
  const saved = JSON.parse(localStorage.getItem(profileGardenKey(name)) || "[]");
  if (Array.isArray(saved) && saved.length === 70) return saved;
  if (name === "Gæst") {
    const legacy = JSON.parse(localStorage.getItem("havespillet-cells") || "[]");
    if (Array.isArray(legacy) && legacy.length === 70) return legacy;
  }
  return Array.from({ length: 70 }, () => null);
}

function updateProfileScore(score) {
  const profile = profiles.find((item) => item.name.toLowerCase() === activeProfile.toLowerCase());
  if (!profile) return;
  profile.bestScore = Math.max(profile.bestScore || 0, score);
  profile.lastPlayed = Date.now();
  saveProfiles();
}

function renderProfile() {
  activeProfileEl.textContent = `Logget ind som ${activeProfile}`;
}

function renderLeaderboard() {
  const ranked = [...profiles]
    .sort((a, b) => (b.bestScore || 0) - (a.bestScore || 0) || (b.lastPlayed || 0) - (a.lastPlayed || 0))
    .slice(0, 6);
  leaderboardEl.innerHTML = ranked
    .map((profile) => `<li class="${profile.name === activeProfile ? "active" : ""}"><span>${profile.name}</span><strong>${profile.bestScore || 0}</strong></li>`)
    .join("");
}

renderProfile();
renderCatalog();
renderGarden();
renderInfo();
renderStats();
