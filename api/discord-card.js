import { writtenQuotes, writtenQuoteCategory, splitWrittenQuote } from '../lib/writtenDiscordQuotes.js';
import { quoteTrial } from '../lib/quoteTrial.js';
import { christmasIllustration } from '../lib/christmasIllustration.js';
import sharp from 'sharp';
import { christmasCard, CHRISTMAS_CREST, holidayScenery, winterArtwork } from '../lib/discordChristmas.js';
import { Resvg } from '@resvg/resvg-js';
const ASSETS={antharas:'/images/bosses/antharas.webp',baium:'/images/bosses/baium.webp',core:'/images/bosses/core.webp',frintezza:'/images/bosses/frintezza.webp',orfen:'/images/bosses/orfen.webp','queen-ant':'/images/bosses/queen-ant.webp',valakas:'/images/bosses/valakas.webp',zaken:'/images/bosses/zaken.webp',rb:'/images/eternal-hero-approved.webp',aden:'/images/castles/aden.jpg',dion:'/images/castles/dion.jpg',giran:'/images/castles/giran.jpg',gludio:'/images/castles/gludio.jpg',goddard:'/images/castles/goddard.jpg',innadril:'/images/castles/innadril.jpg',oren:'/images/castles/oren.jpg',rune:'/images/castles/rune.jpg',schuttgart:'/images/castles/schuttgart.jpg','fortress-of-resistance':'/images/fortress-of-resistance.jpg','devastated-castle':'/images/devastated-castle.jpg','bandit-stronghold':'/images/bandit-stronghold.jpg','rainbow-spring-chateau':'/images/Rainbow%20Springs%20Chateau.jpg','wild-beast-reserve':'/images/Wild%20Beast%20Reserve.jpg','fortress-of-the-dead':'/images/fortress-of-the-dead.jpg',pvp:'/images/events/clan-pvp.webp',colloseum:'/images/events/colloseum-training.webp',olympiad:'/images/events/olympiad.jpg',default:'/images/eternal-hero-approved.webp'};
const SCENE_EFFECTS = {
  "zaken": ["#ff240b","#ffad6e",0.65,"spark",38],
  "antharas": ["#637d4d","#cad297",0.38,"dust",25],
  "baium": ["#586fbd","#c6dcff",0.44,"ray",21],
  "core": ["#1b9aad","#98eaff",0.43,"ray",23],
  "frintezza": ["#79529c","#dec3ff",0.4,"mote",24],
  "orfen": ["#3a8655","#bce28f",0.37,"mote",25],
  "queen-ant": ["#a66a24","#f2ca80",0.38,"dust",32],
  "valakas": ["#ed4216","#ffd090",0.54,"spark",34],
  "aden": ["#957741","#efda9b",0.31,"dust",18],
  "dion": ["#87854e","#e4dfa1",0.29,"dust",18],
  "giran": ["#8e613b","#efc998",0.31,"dust",19],
  "gludio": ["#6f795f","#d3dbb6",0.28,"dust",18],
  "goddard": ["#617892","#c3d9ef",0.33,"ray",16],
  "innadril": ["#437e8b","#b1dfe4",0.32,"mote",18],
  "oren": ["#496d87","#a9cde6",0.31,"ray",16],
  "rune": ["#6c567c","#d6c0e4",0.34,"mote",18],
  "schuttgart": ["#688ca6","#edf8ff",0.31,"dust",26],
  "fortress-of-resistance": ["#795f40","#e3c49b",0.29,"dust",18],
  "devastated-castle": ["#6c6762","#d7cdba",0.34,"dust",25],
  "bandit-stronghold": ["#536d38","#d6dc9c",0.31,"mote",24],
  "rainbow-spring-chateau": ["#518c8e","#bbf0df",0.34,"mote",24],
  "wild-beast-reserve": ["#697b39","#dbe8a4",0.33,"mote",27],
  "fortress-of-the-dead": ["#53657c","#b7cde0",0.35,"mote",19],
  "pvp": ["#594c7d","#dbbdf4",0.33,"ray",21],
  "colloseum": ["#967b4f","#efcf91",0.3,"dust",22],
  "olympiad": ["#486ba0","#c7e2ff",0.36,"ray",20],
  "rb": ["#746454","#d6c3ab",0.25,"dust",17],
  "default": ["#797164","#d9d1c3",0.2,"dust",13],
};

function eventScene(name, kind) {
  const words = name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const has = phrase => (' ' + words + ' ').includes(' ' + phrase + ' ');
  const boss = ['frintezza', 'antharas', 'baium', 'valakas', 'zaken', 'core', 'orfen'].find(has);
  if (boss) return boss;
  if (has('queen ant') || has('qa')) return 'queen-ant';
  if (kind === 'siege') {
    return ['aden', 'dion', 'giran', 'gludio', 'goddard', 'innadril', 'oren', 'rune', 'schuttgart'].find(has) ?? 'aden';
  }
  if (kind === 'clan hall') {
    if (has('forest of the dead')) return 'fortress-of-the-dead';
    return ['fortress-of-resistance', 'devastated-castle', 'bandit-stronghold', 'rainbow-spring-chateau', 'wild-beast-reserve', 'fortress-of-the-dead']
      .find(hall => has(hall.replaceAll('-', ' '))) ?? 'default';
  }
  if (kind === 'olympiad' || has('olympiad') || has('olympiada')) return 'olympiad';
  if (has('colloseum') || has('colosseum') || has('koloseum')) return 'colloseum';
  if (has('pvp')) return 'pvp';
  return kind === 'rb' ? 'rb' : 'default';
}

async function sceneEffects(key, image) {
  const [glow, particle, intensity, shape, count] = SCENE_EFFECTS[key];
  if (key === 'zaken') return [glow, particle, intensity, shape, count];
  const sample = await sharp(image).resize(20, 14, { fit: 'fill' }).removeAlpha().raw().toBuffer();
  const sides = [[0, 0, 0, 0], [0, 0, 0, 0]];
  for (let y = 2; y < 10; y++) {
    for (let x = 0; x < 20; x++) {
      if (x >= 6 && x < 14) continue;
      const offset = (y * 20 + x) * 3;
      const rgb = sample.subarray(offset, offset + 3);
      const weight = .4 + (Math.max(...rgb) - Math.min(...rgb)) / 255;
      const side = sides[x < 6 ? 0 : 1];
      rgb.forEach((value, channel) => { side[channel] += value * weight; });
      side[3] += weight;
    }
  }
  const mix = side => '#' + side.slice(0, 3).map((value, channel) => {
    const tint = parseInt(glow.slice(1 + channel * 2, 3 + channel * 2), 16);
    return Math.round(tint * .68 + value / side[3] * .32).toString(16).padStart(2, '0');
  }).join('');
  return [mix(sides[0]), particle, intensity, shape, count, mix(sides[1])];
}

function dec(v=''){try{return new TextDecoder().decode(Uint8Array.from(atob(v.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(v.length/4)*4,'=')),c=>c.charCodeAt(0)))}catch{return ''}}
function esc(s=''){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const RALLY_OPENERS = [
  "Siła tkwi w każdym z nas.",
  "Wierzymy w siebie nawzajem.",
  "Mamy w sobie siłę, by wygrać.",
  "Stoimy za sobą murem.",
  "Razem jesteśmy silniejsi.",
  "Nasz klan ma serce do walki.",
  "Jeden herb. Jedna drużyna.",
  "Gdy trzymamy się razem, rośnie siła.",
  "Znamy swoją siłę.",
  "Na każdym z nas można polegać.",
  "Mamy odwagę sięgnąć po więcej.",
  "Razem potrafimy odwrócić losy walki.",
  "W każdym z nas płonie duch walki.",
  "To nasza chwila, Orły.",
  "Mamy w sobie ducha zwycięzców.",
  "Wiara w drużynę daje nam siłę.",
];

const RALLY_INVITES = [
  "Stańmy razem i wygrajmy!",
  "Ruszajmy śmiało po zwycięstwo!",
  "Pokażmy, na co stać Orła Białego!",
  "Wygrajmy ramię w ramię!",
  "Zawalczmy o chwilę, którą zapamiętamy!",
  "Dajmy z siebie wszystko do końca!",
  "Uwierzmy w wygraną i ruszajmy!",
  "Dołącz, razem sięgniemy po wygraną!",
  "Idziemy razem. Damy radę!",
  "Pod naszym herbem po wygraną!",
  "Pokażmy dziś naszą siłę w walce!",
  "Dziś mamy szansę na wielką wygraną!",
  "Walczmy z wiarą aż do końca!",
  "Ruszaj z nami. Warto zawalczyć!",
  "Zróbmy to dla całego klanu!",
  "Niech to będzie dzień Orła Białego!",
];

const RALLY_EVENT_OPENERS = {
  "clan hall": ["Zawalczmy o nasz wspólny dom.","Razem zdobędziemy siedzibę klanu.","Za tym herbem stoi cały klan.","Tu możemy wywalczyć swoje miejsce."],
  "siege": ["Pod bramą pokażemy naszą siłę.","Zgrany klan przełamie każdą obronę.","Razem możemy zdobyć ten zamek.","Pod tym herbem ruszamy na mury."],
  "olympiad": ["Nasi mają w sobie ducha zwycięzców.","Na arenie liczy się odwaga.","Cały klan trzyma kciuki za swoich.","Dziś nasi pokażą, na co ich stać."],
  "event": ["Każda wspólna walka nas wzmacnia.","W drużynie możemy sięgnąć po więcej.","Mamy ekipę, która potrafi zaskoczyć.","Razem potrafimy przechylić szalę."],
};

const SCHEDULED_QUOTES = [
  [
    "Na arenie każdy ruch ma znaczenie.",
    "Wpadnij. Dziś ćwiczymy pod wygraną."
  ],
  [
    "Rywal już dopisał sobie wygraną.",
    "Chodźmy mu, do cholery, poprawić statystyki."
  ],
  [
    "Pod jednym herbem możemy więcej.",
    "Trzymajmy szyk i zagrajmy do końca."
  ],
  [
    "Healer powiedział, że da radę.",
    "Uszanujmy to. Nie właźmy wszyscy w AoE."
  ],
  [
    "W tym składzie jest siła.",
    "Wbijaj, Orle. Zawalczmy o swoje!"
  ],
  [
    "Plan jest zajebiście prosty.",
    "Trzymamy asystę i wracamy z wygraną."
  ],
  [
    "Warto wbić choćby na jedną akcję.",
    "Tak właśnie buduje się zgrane party."
  ],
  [
    "Jak padniesz, wołaj po resa.",
    "Jak padnie healer, zaczyna się modlitwa."
  ],
  [
    "Dzisiaj gramy odważnie.",
    "Każdy z nas może przechylić szalę."
  ],
  [
    "Mamy plan. Nawet ktoś go przeczytał.",
    "Chodźcie, zobaczymy, co z tego wyjdzie."
  ],
  [
    "Ostatnio dostaliśmy w dupę.",
    "Dzisiaj wracamy po rewanż."
  ],
  [
    "Razem potrafimy odwrócić walkę.",
    "Wbijaj. Drużyna liczy na ciebie."
  ],
  [
    "Ktoś właśnie powiedział: znam skrót.",
    "Dajcie mu asystę. I, dla pewności, mapę."
  ],
  [
    "Dajmy im powód, żeby nas pamiętali.",
    "Pokażmy, na co stać Orła Białego!"
  ],
  [
    "Mamy skład, żeby zrobić rozpierdol.",
    "Tylko tym razem na właściwym celu."
  ],
  [
    "Jak wygramy, będzie co wspominać.",
    "Jak przegramy, będzie z czego zrobić mema."
  ],
  [
    "To starcie jest do wygrania.",
    "Zbierzmy się i zróbmy to razem."
  ],
  [
    "Wbijasz tylko na chwilę?",
    "Jasne. Za godzinę będziesz dowodzić obroną."
  ],
  [
    "Żaden plan nie przeżywa pierwszej szarży.",
    "Dlatego mamy zgrany skład i pełen plecak resów."
  ],
  [
    "Wygrana zaczyna się od zbiórki.",
    "Widzimy się w Hunter Village, Orły."
  ]
];

const ROTATING_LEADS = [
  "Dziś gramy o swoje.",
  "Drużyna zaczyna się na zbiórce.",
  "Mamy skład, który potrafi zaskoczyć.",
  "Na tej ekipie można polegać.",
  "Przed nami dobra okazja do rewanżu.",
  "Hej, Orły. Czas się zebrać.",
  "Wspólna walka ma swój ciężar.",
  "Spróbujmy dziś czegoś odważnego.",
  "Healer wciąż w nas wierzy.",
  "Wpadamy jak po swoje.",
  "Znamy już drogę do celu.",
  "Ktoś nawet przeczytał plan.",
  "Plecak pełny, bojowy duch też.",
  "Wreszcie mamy okazję się wykazać.",
  "Dziś każde miejsce w party ma sens.",
  "Zapowiada się niezła rozróba.",
  "Najlepsze akcje rodzą się na głosowym.",
  "Dziś może być głośno.",
  "Jeszcze będzie o czym opowiadać.",
  "Zgrany skład to nasza przewaga.",
  "Zaimponujmy dziś sami sobie.",
  "Ostatnio życie dało nam w dupę.",
  "Niech to będzie nasz wieczór.",
  "Dobrze znów grać w tym składzie.",
  "Damy radę nawet po trudnym starcie.",
  "Orły potrafią wracać do gry.",
  "Warto zawalczyć do ostatniej sekundy.",
  "Ktoś już odpalił buffy.",
  "To będzie próba dla całej ekipy.",
  "Liczy się każdy, kto dziś wpadnie.",
  "Czas pokazać charakter.",
  "Zbiórka to najlepszy moment na żarty.",
  "Mamy więcej serca niż rozsądku.",
  "Rozgrzewka poszła podejrzanie dobrze.",
  "Ktoś na głosowym obiecał spokój.",
  "Przewaga zaczyna się od zaufania.",
  "Mamy cholernie dobry skład.",
  "Gramy dla tych, co stoją obok.",
  "Dziś się okaże, kto trenował.",
  "Na tę akcję warto znaleźć czas.",
  "Ten klan umie się podnieść.",
  "Spokój, oddech i pełne skupienie.",
  "Dzisiaj każdy może błysnąć.",
  "Tym składem można sięgać wysoko.",
  "Znowu ktoś powiedział: znam skrót.",
  "Z takim party aż chce się grać.",
  "Do diabła, mamy w sobie ogień.",
  "Pora dokończyć, co zaczęliśmy."
];
const ROTATING_ENDINGS = [
  "Widzimy się w Hunter Village.",
  "Wbijaj. Razem damy radę!",
  "Zróbmy akcję, którą zapamiętamy.",
  "Trzymajmy asystę i jedziemy po swoje.",
  "Niech rywale poprawią sobie prognozy.",
  "Chodź, w party czeka miejsce.",
  "Pierwszy krok to pojawić się na zbiórce.",
  "Dajmy z siebie wszystko do końca.",
  "Kto ma resy, niech się nimi nie chwali.",
  "W razie wtopy powstanie przynajmniej mem.",
  "Tylko błagam, nie stójcie wszyscy w AoE.",
  "Healer już przeklina, czyli jest gotowy.",
  "Zagrajmy ramię w ramię, jak jeden klan.",
  "Zafundujmy rywalom niespodziankę.",
  "Wskakuj na głosowy i ruszamy.",
  "Ustalmy tylko, kto dziś czyta mapę.",
  "Pokażmy, jak gra Orzeł Biały.",
  "Zaufaj ekipie i graj swoją rolę.",
  "Wygraną świętujemy razem.",
  "Tym razem nie wpierdalajmy się pod AoE.",
  "Skupienie, asysta i robimy robotę.",
  "Czas wywalczyć powód do dumy.",
  "Wbijaj po dobrą grę i lepsze towarzystwo.",
  "Zabierz buffy i dobry humor.",
  "A jak padniemy, wracamy po rewanż.",
  "Dziś strach zostawiamy w mieście.",
  "Niech to będzie zajebiście dobra akcja.",
  "Do końca walczymy o każdy ruch.",
  "Rywale też mogą się dziś czegoś nauczyć.",
  "Nikt nie musi dźwigać tej walki sam.",
  "Zostawmy wymówki na wycieczkę do Giran.",
  "Gdy zrobi się gorąco, trzymaj się party.",
  "Plecak resów też jest formą optymizmu.",
  "Pokażmy, że warto było wbić.",
  "Dajmy healerowi choć jeden powód do dumy.",
  "Zagrajmy tak, żeby wracać z uśmiechem.",
  "Chodź, ogarniemy ten cholerny chaos.",
  "Po akcji dowiemy się, czyj to był pomysł.",
  "Trzymamy szyk, nawet jak plan się sypie.",
  "Zróbmy im niezłą zagwozdkę na starcie.",
  "Niech przeciwnicy się dziwią, nie healer.",
  "Zaczynamy od zbiórki, kończymy z historią.",
  "Dajmy wszystkim dobry powód do rewanżu.",
  "Wpadnij choć na jedną akcję.",
  "Miejmy odwagę pójść po więcej.",
  "Healer w razie czego zna drogę na cmentarz.",
  "Wbijaj, zanim ktoś zacznie śpiewać na DC.",
  "Jak trzymamy się razem, mamy szansę.",
  "Sprawdź buffy, nie cierpliwość healera.",
  "Zdobywamy przewagę ruchem całej drużyny.",
  "Czas przetestować plan na kimś innym.",
  "Niech zostanie po nas niezły rozpierdol.",
  "Dobre akcje zaczynają się od obecności.",
  "Wrzuć resy do plecaka. Tak na wszelki.",
  "Dzisiaj stawiamy na odwagę i asystę.",
  "Idziemy po wygraną z podniesioną głową.",
  "Wpadnij, przyda nam się twoja klasa.",
  "Niech rywal się zastanawia, co poszło źle.",
  "Jak będzie ciężko, tym bardziej warto.",
  "Tylko nie zapierdalaj przed tankiem.",
  "Daj sygnał na głosowym i ruszamy.",
  "Zróbmy coś, o czym jutro będzie głośno.",
  "Pamiętaj, zawsze masz obok kogoś z klanu.",
  "W najgorszym razie zrzucimy winę na lag."
];

function rotatingQuote(index) {
  const leadCount = ROTATING_LEADS.length;
  const slot = index % (leadCount * ROTATING_ENDINGS.length);
  const leadIndex = slot % leadCount;
  const endingIndex = (Math.floor(slot / leadCount) + leadIndex) % ROTATING_ENDINGS.length;
  return [ROTATING_LEADS[leadIndex], ROTATING_ENDINGS[endingIndex]];
}

function rallyLines(name, date, time, kind, quote) {
  if (/^[0-9]{1,15}$/.test(quote ?? '')) {
    const index = Number(quote);
    return index < SCHEDULED_QUOTES.length ? SCHEDULED_QUOTES[index] : rotatingQuote(index - SCHEDULED_QUOTES.length);
  }
  const openers = Object.hasOwn(RALLY_EVENT_OPENERS, kind) ? RALLY_EVENT_OPENERS[kind] : RALLY_OPENERS;
  const isoDate = date.replace(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/, (_, day, month, year) =>
    [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-'));
  const day = Math.floor(Date.parse(isoDate + 'T00:00:00Z') / 86400000) || 0;
  const [hour, minute] = time.split(':').map(Number);
  const eventOffset = Array.from(name.toLowerCase()).reduce((sum, letter) => sum * 31 + letter.charCodeAt(0) | 0, 0);
  const combinations = openers.length * RALLY_INVITES.length;
  // The event's details keep the choice stable when Discord fetches the card again.
  const slot = day * 17 + (hour || 0) * 7 + (minute || 0) + eventOffset;
  const index = ((slot % combinations) + combinations) % combinations;
  return [openers[index % openers.length], RALLY_INVITES[Math.floor(index / openers.length)]];
}

export default async function handler(req,res){
try{
const u=new URL(req.url,'https://'+(req.headers['x-forwarded-host']||req.headers.host||'orzelbialy.eu'));
const holiday=christmasCard(u.searchParams);
const name=(dec(u.searchParams.get('n'))||'Wydarzenie klanowe').slice(0,80),date=(dec(u.searchParams.get('d'))||'--.--.----').slice(0,20),time=(dec(u.searchParams.get('t'))||'--:--').slice(0,10),location=(dec(u.searchParams.get('l'))||'Lokalizacja do ustalenia').slice(0,80),type=(dec(u.searchParams.get('k'))||'EVENT').slice(0,30);
const gathering=(dec(u.searchParams.get('g'))||'').slice(0,120);const gatheringParts=gathering.split('|');const gatherLine1=gatheringParts[0]||'';const gatherLine2=gatheringParts[1]||'';const kind=type.toLowerCase().trim();
const key=eventScene(name, kind);
const imageHost='https://orzelbialy.eu';let original;
let sceneKey = key;
try{const response=await fetch(imageHost+ASSETS[key],{signal:AbortSignal.timeout(7000)});if(!response.ok)throw new Error('Image HTTP '+response.status);original=Buffer.from(await response.arrayBuffer());}catch(error){console.warn('Event background unavailable, using clan artwork',key,String(error));sceneKey = 'default';const fallback=await fetch(imageHost+ASSETS.default,{signal:AbortSignal.timeout(7000)});if(!fallback.ok)throw new Error('Fallback image HTTP '+fallback.status);original=Buffer.from(await fallback.arrayBuffer());}
// The finished poster artwork can be deployed at /images/discord/poster-template.png.
// Keep the event scene and all live text dynamic; missing artwork never breaks notifications.
let templateArtwork=null;
try{
 const templateResponse=await fetch(imageHost+'/images/discord/poster-template.svg',{signal:AbortSignal.timeout(3500)});
 if(templateResponse.ok&&/^(image\/|application\/svg\+xml)/.test(String(templateResponse.headers.get('content-type')||''))){
   const bytes=Buffer.from(await templateResponse.arrayBuffer());
   templateArtwork=await sharp(bytes).resize(1200,800,{fit:'fill'}).png().toBuffer();
 }
}catch(error){console.warn('Poster artwork not yet available',String(error));}
const sourceArtwork = sharp(original).resize(1200,800,{fit:'cover',position:'attention'})
  .modulate({brightness:1.22,saturation:1.16}).sharpen({sigma:0.7,m1:0.8,m2:1.2});
const holidayIllustration = holiday ? await christmasIllustration(imageHost, /potrzebne/i.test(name) && key === 'rb' ? 'raid-needed' : key).catch(error => {
  console.warn('Seasonal event illustration unavailable', key, String(error));
  return null;
}) : null;
const eventSceneImage = holidayIllustration ?? await (holiday ? winterArtwork(sourceArtwork, sceneKey) : sourceArtwork.png().toBuffer());
// Use the full boss scene as the poster background, then layer the transparent frame artwork over it.
const scene=templateArtwork
 ? await sharp(eventSceneImage).composite([{input:templateArtwork,left:0,top:0}]).png().toBuffer()
 : eventSceneImage;
const backdrop=Buffer.from('<svg width="1200" height="800" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="left" x1="0" x2="1"><stop stop-color="#03040a" stop-opacity=".92"/><stop offset=".34" stop-color="#040710" stop-opacity=".84"/><stop offset=".52" stop-color="#060914" stop-opacity=".60"/><stop offset=".67" stop-color="#070812" stop-opacity=".29"/><stop offset=".82" stop-color="#070812" stop-opacity=".08"/><stop offset="1" stop-color="#050510" stop-opacity=".04"/></linearGradient><linearGradient id="vignette" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#02030a" stop-opacity=".18"/><stop offset=".42" stop-color="#05030a" stop-opacity="0"/><stop offset="1" stop-color="#080207" stop-opacity=".52"/></linearGradient><linearGradient id="lower" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#03050b" stop-opacity="0"/><stop offset="1" stop-color="#03050b" stop-opacity=".56"/></linearGradient></defs><rect width="1200" height="800" fill="url(#left)"/><rect width="1200" height="800" fill="url(#vignette)"/><rect y="610" width="1200" height="190" fill="url(#lower)"/></svg>');
const background=await sharp(scene).composite([{input:backdrop}]).png().toBuffer();
const displayName=name.replace(/\s*(castle siege|— potrzebne rb)$/i,'').trim();
const titleSize=displayName.length>23?42:displayName.length>19?48:displayName.length>15?60:displayName.length>12?72:displayName.length>9?88:displayName.length>7?104:displayName.length>5?124:142;
const isEpicBoss=['antharas','baium','core','frintezza','orfen','queen-ant','valakas','zaken'].includes(key);
const eventSubtitle=kind==='siege'?'CASTLE SIEGE':kind==='clan hall'?'CLAN HALL':kind==='rb'?'RAID BOSS':kind==='olympiad'?'OLYMPIAD':(kind==='epic'||isEpicBoss)?'EPIC BOSS':'WYDARZENIE KLANOWE';
const subtitleHalfWidth=Math.min(220,Array.from(eventSubtitle).length*10);
const startClock = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
const startMinutes = startClock ? Number(startClock[1]) * 60 + Number(startClock[2]) : null;
const gatheringMinutes = startMinutes === null ? null : (startMinutes + 1410) % 1440;
const gatheringTime = gatheringMinutes === null ? '' :
  String(Math.floor(gatheringMinutes / 60)).padStart(2, '0') + ':' + String(gatheringMinutes % 60).padStart(2, '0');
const gatheringLabel = gatheringTime ? 'Zbiórka ' + gatheringTime + ' · Hunter Village' : 'Zbiórka w Hunter Village';
const quoteParam = u.searchParams.get('q');
const pool = writtenQuotes[writtenQuoteCategory(key, kind)];
const useWrittenQuote = u.searchParams.get('quotes') === 'written';
const quote = pool[Number(quoteParam) % pool.length] ?? pool[0];
const cardQuote = useWrittenQuote ? splitWrittenQuote(quote)
  : (u.searchParams.get('quotes') === 'trial' && /^\d{1,15}$/.test(quoteParam ?? '')
    ? quoteTrial(Number(quoteParam)) : rallyLines(name, date, time, kind, quoteParam));
const rallySvg = cardQuote.map((line, index) =>
  `<text x="600" y="${687 + index * 39}" text-anchor="middle" fill="${index === 0 ? 'url(#gold)' : '#f6f0e6'}" stroke="#100b08" stroke-width="3" paint-order="stroke" font-size="${index === 0 ? 35 : 26}" font-family="DejaVu Serif" font-weight="${index === 0 ? 700 : 400}" font-style="${index === 0 ? 'normal' : 'italic'}">${esc(line)}</text>`
).join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
<defs><linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".42" stop-color="#dce7f4"/><stop offset=".72" stop-color="#8296b0"/><stop offset="1" stop-color="#f4f5f7"/></linearGradient><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff1ad"/><stop offset=".52" stop-color="#ffd45c"/><stop offset="1" stop-color="#a87525"/></linearGradient><linearGradient id="panel"><stop stop-color="#02040a" stop-opacity="0"/><stop offset=".13" stop-color="#02040a" stop-opacity=".75"/><stop offset=".50" stop-color="#02040a" stop-opacity=".82"/><stop offset=".87" stop-color="#02040a" stop-opacity=".75"/><stop offset="1" stop-color="#02040a" stop-opacity="0"/></linearGradient><linearGradient id="blue" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#75d8ff"/><stop offset=".55" stop-color="#315e8e"/><stop offset="1" stop-color="#0b182b"/></linearGradient></defs>
<rect x="245" y="27" width="710" height="91" fill="url(#panel)"/>
<text x="600" y="87" text-anchor="middle" fill="url(#metal)" stroke="#070b13" stroke-width="2" paint-order="stroke" font-size="39" font-family="DejaVu Serif" font-weight="700" letter-spacing="2">ORZEŁ BIAŁY</text>
<path d="M430 108H770" stroke="#d9a64f" stroke-width="1.5" opacity=".75"/>
<g transform="translate(210 0)"><text x="390" y="271" text-anchor="middle" fill="#06142a" stroke="#02040a" stroke-width="9" paint-order="stroke" font-size="${titleSize}" font-family="DejaVu Serif" font-weight="700" letter-spacing="-2">${esc(displayName.toUpperCase())}</text><text x="390" y="267" text-anchor="middle" fill="url(#metal)" stroke="#263d5c" stroke-width="2" paint-order="stroke" font-size="${titleSize}" font-family="DejaVu Serif" font-weight="700" letter-spacing="-2">${esc(displayName.toUpperCase())}</text><path d="M125 291Q390 307 655 289" fill="none" stroke="url(#blue)" stroke-width="4" opacity=".95"/><path d="M52 310H${390-subtitleHalfWidth-20}M${390+subtitleHalfWidth+20} 310H735" stroke="#d4b574" stroke-width="2"/><text x="390" y="318" text-anchor="middle" fill="#f5f2ef" stroke="#11131a" stroke-width="2" paint-order="stroke" font-size="27" font-family="DejaVu Serif" font-weight="700" letter-spacing="3">${esc(eventSubtitle)}</text><path d="M52 337H735" stroke="#c6a775" stroke-width="2" opacity=".9"/></g>
<rect x="170" y="363" width="860" height="226" fill="url(#panel)"/>
<text x="600" y="443" text-anchor="middle" fill="url(#gold)" stroke="#100b08" stroke-width="3" paint-order="stroke" font-size="43" font-family="DejaVu Serif" font-weight="700">${esc(gatheringLabel)}</text>
<text x="600" y="548" text-anchor="middle" fill="#f6f0e6" font-size="31" font-family="DejaVu Serif" font-weight="700">Start ${esc(time)} · ${esc(date)}</text>
${gatheringTime ? `<g fill="none" stroke="#c6a775" stroke-width="2" opacity=".85"><path d="M359 482H489M711 482H841"/><circle cx="353" cy="482" r="5"/><circle cx="847" cy="482" r="5"/></g>
<text x="600" y="489" text-anchor="middle" fill="#ded2bb" font-size="19" font-family="DejaVu Sans">30 min do startu</text>` : ''}
${startMinutes !== null && startMinutes < 30 ? `<text x="600" y="580" text-anchor="middle" fill="#ded2bb" font-size="18" font-family="DejaVu Sans">Zbiórka poprzedniego dnia</text>` : ''}
<rect x="160" y="637" width="880" height="118" fill="url(#panel)"/><path d="M385 648H815" fill="none" stroke="#c6a775" stroke-width="2" opacity=".75"/>
${rallySvg}
</svg>`;
const fontDir=new URL('../node_modules/dejavu-fonts-ttf/ttf/',import.meta.url).pathname;
const fontFiles=['DejaVuSans.ttf','DejaVuSans-Bold.ttf','DejaVuSerif.ttf','DejaVuSerif-Bold.ttf','DejaVuSerif-Italic.ttf'].map(p=>fontDir+p);
const cinematic = u.searchParams.get('layout') !== 'classic';
const [headline, invitation] = cardQuote;
const [glow, particle, intensity, shape, count, rightGlow = glow] = await sceneEffects(sceneKey, eventSceneImage);
const cinematicSvg = cinematic ? `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
<defs>
<linearGradient id="night" x2="0" y2="1"><stop stop-color="#100608" stop-opacity=".65"/><stop offset=".26" stop-color="#100608" stop-opacity="0"/><stop offset=".48" stop-color="#100608" stop-opacity=".08"/><stop offset=".77" stop-color="#100608" stop-opacity=".92"/><stop offset="1" stop-color="#100608"/></linearGradient>
<radialGradient id="scene-glow"><stop stop-color="${glow}" stop-opacity="${intensity}"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
<radialGradient id="scene-glow-right"><stop stop-color="${rightGlow}" stop-opacity="${intensity}"/><stop offset="1" stop-color="${rightGlow}" stop-opacity="0"/></radialGradient>
<linearGradient id="steel" x2="0" y2="1"><stop stop-color="#fff8e7"/><stop offset=".46" stop-color="#ffe2ba"/><stop offset="1" stop-color="#f08c66"/></linearGradient>
</defs>
<ellipse cx="58" cy="370" rx="355" ry="292" fill="url(#scene-glow)"/><ellipse cx="1140" cy="325" rx="290" ry="315" fill="url(#scene-glow-right)"/>
<rect width="1200" height="800" fill="url(#night)"/>
<path d="M8 165V8H1162L1192 38V160M8 635V792H1010" fill="none" stroke="#ef7860" stroke-opacity=".66" stroke-width="2"/>
<g stroke="${particle}" stroke-linecap="round" opacity="${shape === 'spark' ? .72 : .55}">${Array.from({length:count}, (_, i) => {
  const side = i % 2;
  const x = side ? 910 + (i * 79) % 262 : 28 + (i * 79) % 262;
  const y = 144 + (i * 103) % 489;
  if (shape === 'dust' || shape === 'mote') {
    const radius = shape === 'dust' ? 1 + i % 3 * .5 : 1.5 + i % 4 * .65;
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${particle}" stroke="none" opacity="${.4 + i % 4 * .15}"/>`;
  }
  if (shape === 'ray') return `<path d="M${x} ${y}v-${5 + i % 13}" stroke-width="${1 + i % 2}"/>`;
  return `<path d="M${x} ${y}l${4+i%9} -${4+i%5}" stroke-width="${1+i%3}"/>`;
}).join('')}</g>
<text x="106" y="38" text-anchor="middle" fill="#f6dfcd" stroke="#16090b" stroke-width="2" paint-order="stroke" font-size="15" font-family="DejaVu Sans" font-weight="700" letter-spacing="1.7">ORZEŁ BIAŁY</text>
<text x="600" y="385" text-anchor="middle" fill="#ffd4a9" stroke="#280e0e" stroke-width="5" paint-order="stroke" font-size="22" font-family="DejaVu Sans" font-weight="700" letter-spacing="6">${esc(eventSubtitle)}</text>
<text x="600" y="492" text-anchor="middle" fill="url(#steel)" stroke="#2e0e13" stroke-width="9" paint-order="stroke" font-size="${Math.min(titleSize, 114, Math.floor(1040 / Math.max(1, displayName.length * 0.85)))}" font-family="DejaVu Serif" font-weight="700">${esc(displayName.toUpperCase())}</text>
<path d="M196 522H550L600 529L650 522H1004" fill="none" stroke="#ff9b70" stroke-width="2"/>
<g font-family="DejaVu Sans" text-anchor="middle">
<text x="362" y="565" fill="#ffc2a3" font-size="19" font-weight="700" letter-spacing="3">ZBIÓRKA</text>
<text x="362" y="622" fill="#fff5e7" font-size="53" font-weight="700">${esc(gatheringTime || '—')}</text>
<text x="362" y="651" fill="#f5d9c7" font-size="20">${startMinutes !== null && startMinutes < 30 ? 'Hunter Village · dzień wcześniej' : 'Hunter Village'}</text>
<path d="M600 554V649" stroke="#e27760" stroke-opacity=".75"/>
<text x="838" y="565" fill="#ffc2a3" font-size="19" font-weight="700" letter-spacing="3">START</text>
<text x="838" y="622" fill="#fff5e7" font-size="53" font-weight="700">${esc(time)}</text>
<text x="838" y="651" fill="#f5d9c7" font-size="20">${esc(date)}</text>
</g>
<path d="M68 689V761" stroke="#ed785a" stroke-width="4" stroke-linecap="round"/>
<text x="90" y="719" fill="#fff0d5" stroke="#190a0d" stroke-width="2" paint-order="stroke" font-size="${Math.min(31, Math.floor(1200 / (headline.length + 2)))}" font-family="DejaVu Serif" font-weight="700" letter-spacing=".35">„${esc(headline)}${useWrittenQuote && invitation ? '' : '”'}</text>
<text x="90" y="754" fill="#efb59a" font-size="22" font-family="DejaVu Sans">${esc(invitation)}${useWrittenQuote && invitation ? '”' : ''}</text>
</svg>` : svg;
const seasonalSvg = holiday && !holidayIllustration ? cinematicSvg.replace('</svg>', holidayScenery(1200, sceneKey, kind) + '</svg>') : cinematicSvg;
const overlay=new Resvg(seasonalSvg,{fitTo:{mode:'width',value:1200},font:{fontFiles,fontDirs:[fontDir],loadSystemFonts:true,defaultFontFamily:'DejaVu Sans'}}).render().asPng();
const overlayPixels=await sharp(overlay).raw().toBuffer({resolveWithObject:true});
let textPixels=0;
const textZones=[{x1:240,x2:970,y1:60,y2:170},{x1:120,x2:1080,y1:195,y2:340},{x1:280,x2:935,y1:360,y2:630},{x1:165,x2:1035,y1:650,y2:739}];
for(let y=0;y<overlayPixels.info.height;y++)for(let x=0;x<overlayPixels.info.width;x++){
  if(!textZones.some(z=>x>=z.x1&&x<=z.x2&&y>=z.y1&&y<=z.y2))continue;
  const i=(y*overlayPixels.info.width+x)*overlayPixels.info.channels;
  const r=overlayPixels.data[i],g=overlayPixels.data[i+1],b=overlayPixels.data[i+2],a=overlayPixels.data[i+3];
  if(a>180&&r>175&&g>125&&b>45)textPixels++;
}
// Compose decorative artwork BELOW the event text to keep every label readable.
let layers=[];
let flag=null;
try{
 const flagBytes=Buffer.from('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','base64');
 flag=await sharp(flagBytes).resize(cinematic ? 410 : 700, cinematic ? 137 : 233,{fit:'fill'}).png().toBuffer();
 if (!cinematic) layers.push({input:flag,left:500,top:567});
}catch(error){console.warn('Polish flag artwork could not be rendered',String(error));}
if (holiday && !holidayIllustration && cinematic && sceneKey === 'baium') {
  try {
    const response = await fetch(imageHost + '/images/holiday/baium-santa-hat.png', { signal: AbortSignal.timeout(4500) });
    if (!response.ok) throw new Error('Baium hat HTTP ' + response.status);
    const hat = await sharp(Buffer.from(await response.arrayBuffer()))
      .trim({ background: '#0000', threshold: 15 })
      .resize(115, 78, { fit: 'contain', background: '#0000' }).png().toBuffer();
    layers.push({ input: hat, left: 430, top: 2 });
    res.setHeader('X-Card-Boss-Holiday-Detail', 'santa-hat');
  } catch (error) {
    console.warn('Baium holiday artwork unavailable', String(error));
  }
}
layers.push({input:overlay});
if (cinematic && flag) layers.push({input:flag,left:790,top:663});
// Place the original Lineage II clan crest where the reference shows the eagle.
let crest=null;
try{
 const crestResponse=await fetch(imageHost+(holiday ? CHRISTMAS_CREST : '/images/discord/clan-crest.svg'),{signal:AbortSignal.timeout(4500)});
 if(!crestResponse.ok)throw new Error('Clan crest HTTP '+crestResponse.status);
 const crestBytes=Buffer.from(await crestResponse.arrayBuffer());
 if (cinematic && !holiday) {
   const { data, info } = await sharp(crestBytes, { density: 180 })
     .resize(146, 91).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
   for (let y = 0; y < info.height; y++) {
     for (let x = 0; x < info.width; x++) {
       const offset = (y * info.width + x) * 4;
       const edge = Math.min(x, y, info.width - 1 - x, info.height - 1 - y);
       const feather = Math.min(1, edge / 12);
       const brightness = Math.max(data[offset], data[offset + 1], data[offset + 2]);
       const darkBorderFade = edge < 16 ? Math.min(1, brightness / 65) : 1;
       data[offset + 1] *= 0.95;
       data[offset + 2] *= 0.88;
       data[offset + 3] *= feather * darkBorderFade;
     }
   }
   crest = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
   layers.push({ input: crest, left: 33, top: 43 });
 } else {
   crest = await sharp(crestBytes, { density: 180 }).resize(holiday && cinematic ? 146 : 180, holiday && cinematic ? 91 : 112, { fit: 'contain', background: '#0000' }).png().toBuffer();
   layers.push({ input: crest, left: holiday && cinematic ? 33 : 27, top: holiday && cinematic ? 43 : 29 });
 }
}catch(error){console.warn('Clan crest could not be rendered',String(error));}
const card = await sharp(cinematic ? eventSceneImage : background).composite(layers).png().toBuffer();
res.statusCode=200;res.setHeader('Content-Type','image/png');res.setHeader('Cache-Control','public, max-age=60, s-maxage=300');res.setHeader('X-Card-Image-Source',sceneKey);res.setHeader('X-Card-Scene-Effect',sceneKey);res.setHeader('X-Card-Season',holiday ? 'christmas' : 'standard');
if (holiday) res.setHeader('X-Card-Winter-Artwork', holidayIllustration ? 'christmas-illustration' : 'snow-v2');
res.setHeader('X-Card-Template',cinematic ? 'cinematic-embers' : templateArtwork ? 'core-style-crest-v6' : 'dynamic-event-v4');res.setHeader('X-Card-Size',String(card.length));res.setHeader('X-Card-Text-Pixels',String(textPixels));res.setHeader('X-Card-Text-Verified',textPixels>1500?'true':'false');res.end(card);
}catch(e){console.error('Discord card render failed',e);res.statusCode=500;res.setHeader('Content-Type','text/plain');res.end(String(e?.stack||e))}
}