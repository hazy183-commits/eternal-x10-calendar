import { allianceFarmAreas, allianceSpawns } from './allianceSpawns.js';
import { isTownMap } from './questTownMaps.js';

const INTERLUDE_WORLD_MAP = '/quest-maps/epic-world.jpg';
const worldPin = (x, y, label) => ({ x, y, label });
const worldPointsForMap = (mapLabel = '') => {
  const label = mapLabel.toLowerCase();
  if (label.includes('forest of mirrors') && label.includes('anghel waterfall')) {
    return [
      worldPin(80.4, 64.5, 'Forest of Mirrors'),
      worldPin(89.4, 67.9, 'Anghel Waterfall')
    ];
  }
  if (label.includes('imperial tomb') && label.includes('four sepulchers')) {
    return [
      worldPin(87.4, 35.5, 'Imperial Tomb'),
      worldPin(82.6, 34.3, 'Four Sepulchers')
    ];
  }
  if (label.includes('dragon valley')) return [worldPin(64.5, 72.5, 'Dragon Valley · polana przed wejściem do Lair of Antharas')];
  if (label.includes('antharas')) return [worldPin(76.5, 70.5, 'Lair of Antharas · Theodric')];
  if (label.includes('giant')) return [worldPin(88.2, 61.7, 'The Giant’s Cave')];
  if (label.includes('cemetery')) return [worldPin(83.8, 54.6, 'The Cemetery · Holy Ark')];
  if (label.includes('forsaken plains')) return [worldPin(85.5, 57.4, 'Forsaken Plains')];
  if (label.includes('giran')) return [worldPin(61.4, 77.6, 'Town of Giran')];
  if (label.includes('tanor canyon')) return [worldPin(51.1, 81.1, 'Tanor Canyon')];
  if (label.includes('dark elf village')) return [worldPin(38.6, 52.8, 'Dark Elf Village')];
  if (label.includes('undine waterfall')) return [worldPin(32.2, 57.2, 'Swampland · Undine Waterfall')];
  if (label.includes('blood queen')) return [worldPin(90.8, 54.8, 'The Forbidden Gateway · Seal of Shilen')];
  if (label.includes('seal of shilen')) return [worldPin(90.8, 54.8, 'The Forbidden Gateway · Seal of Shilen')];
  if (label.includes('hunter village')) return [worldPin(67.8, 63.9, 'Hunters Village')];
  if (label.includes('gludin')) return [worldPin(14.2, 78.6, 'Gludin Village')];
  if (label.includes('windy hill')) return [worldPin(12.8, 65.5, 'Windy Hill')];
  if (label.includes('oren')) return [worldPin(60.8, 59.1, 'Town of Oren')];
  if (label.includes('sea of spores')) return [worldPin(48.7, 54.6, 'Sea of Spores')];
  if (label.includes('hall of flames')) return [worldPin(88.2, 28.5, 'Hall of Flames')];
  if (label.includes('goddard')) return [worldPin(77.1, 38.9, 'Town of Goddard')];
  if (label.includes('garden of beasts')) return [worldPin(70.5, 38.9, 'Garden of Beasts')];
  if (label.includes('four sepulchers')) return [worldPin(82.6, 34.3, 'Four Sepulchers')];
  if (label.includes('rune township')) return [worldPin(45.7, 40.0, 'Rune Township')];
  if (label.includes('wall of argos')) return [worldPin(84.8, 40.7, 'Wall of Argos')];
  if (label.includes('aden')) return [worldPin(78.2, 54.6, 'Town of Aden')];
  return [worldPin(50, 55, 'Obszar questa · lokalizacja orientacyjna')];
};

const mapImage = (file, label, points = null) => ({
  src: `https://la2wiki.com/${file}`,
  label,
  aspectRatio: file.startsWith('town/') ? 1.14 : 1,
  points: (points?.length ? points : [{ x: 50, y: 50, label: 'Obszar wskazany w kroku' }]).map((point) => ({
    x: Math.max(3, Math.min(97, Number(point.x) || 50)),
    y: Math.max(3, Math.min(97, Number(point.y) || 50)),
    label: point.label || label
  })),
  worldSrc: INTERLUDE_WORLD_MAP,
  worldPoints: worldPointsForMap(label)
});
const mobImage = (slug, name, level) => ({
  src: `https://la2wiki.com/npc/${slug}.webp`,
  href: `https://la2wiki.com/interlude/npc/${slug}`,
  name,
  level
});

const guides = [
  {
    slug: 'baium',
    name: 'Baium',
    quest: 'An Arrogant Search',
    level: '60–75',
    mode: 'Powtarzalny · solo',
    item: 'Blooded Fabric',
    itemLabel: 'Tkanina splamiona krwią',
    itemUse: 'Każdy uczestnik potrzebuje własnej tkaniny. Jest zużywana przy wejściu do Baiuma.',
    image: '/images/bosses/baium.webp',
    summary: 'Zdobądź trzy relikwie, przygotuj białą tkaninę u Hanellin i splam ją krwią potworów z Tower of Insolence.',
    supplies: ['1 Healing Potion', '5 Antidote'],
    steps: [
      { area: 'Aden · Dark Elven Guild', npc: 'Magister Hanellin', text: 'Weź quest „An Arrogant Search”. Hanellin wyśle cię do Giant’s Cave po Titan’s Powerstone.', maps: [mapImage('town/c-aden.webp', 'Aden — położenie Magister Hanellin', [{ x: 31, y: 50, label: 'Dark Elf Guild · Magister Hanellin' }])] },
      { area: 'Giant’s Cave · dolne komnaty', npc: 'Lesser Giant Mage / Lesser Giant Elder', text: 'Poluj na oba typy olbrzymów, aż wypadnie Titan’s Powerstone. Następnie wróć do Hanellin w Aden.', maps: [mapImage('map/il/4-169.jpg', 'Giant’s Cave — dolne komnaty', [{ x: 22, y: 19, label: 'Kierunek Silent Valley · wejście do Giant’s Cave' }])], mobs: [mobImage('lesser-giant-mage', 'Lesser Giant Mage', '64'), mobImage('lesser-giant-elder', 'Lesser Giant Elder', '65')] },
      { area: 'Aden Castle → Cemetery', npc: 'Claudia Athebalt → Holy Ark of Secrecy 2', text: 'Claudia stoi przed zamkiem. Porozmawiaj z Arką na cmentarzu, zabij strażnika i oddaj klucz do skrzyni, aby dostać Book of Saint.', maps: [mapImage('town/c-aden.webp', 'Aden — Claudia Athebalt', [{ x: 84, y: 50, label: 'Brama do Aden Castle · Claudia Athebalt' }]), mapImage('map/il/4-139.jpg', 'Cemetery — miejsce Holy Ark', [{ x: 73, y: 30, label: 'Cemetery · Holy Ark of Secrecy 2' }])], mobs: [mobImage('ark-guardian-elberoth', 'Ark Guardian Elberoth', '60')] },
      { area: 'Giran → Tanor Canyon', npc: 'Martien → Holy Ark of Secrecy 3', text: 'Martien jest przy północnej bramie Giran. W Tanor Canyon wejdź na grzbiet i szukaj Arki na szczycie drugiej góry. Oddaj klucz, aby otrzymać Bough of Saint.', maps: [mapImage('town/c-giran.webp', 'Giran — Martien', [{ x: 84, y: 43, label: 'Północna brama · Martien' }]), mapImage('map/il/4-183.jpg', 'Tanor Canyon — położenie Arki', [{ x: 72, y: 78, label: 'Szczyt drugiej góry · Holy Ark of Secrecy 3' }])], mobs: [mobImage('ark-guardian-shadowfang', 'Ark Guardian Shadowfang', '60')] },
      { area: 'Dark Elf Village → Undine Waterfall', npc: 'Magister Harne → Ark Guardian’s Corpse', text: 'Po rozmowie z Harne idź do Undine Waterfall. Porozmawiaj ze zwłokami anioła, zabij Angel Killer i ponownie kliknij zwłoki, aby odebrać klucz. Wymień go na Blood of Saint.', maps: [mapImage('town/c-dark-elven.webp', 'Dark Elf Village — Magister Harne', [{ x: 58, y: 49, label: 'Świątynia · Magister Harne' }]), mapImage('map/il/4-154.jpg', 'Undine Waterfall — teren questa', [{ x: 28, y: 79, label: 'Podnóże góry · Ark Guardian’s Corpse' }])], mobs: [mobImage('angel-killer', 'Angel Killer', '60')] },
      { area: 'Aden → Tower of Insolence · piętro 7', npc: 'Magister Hanellin → Platinum Tribe Shaman / Overlord', text: 'Przynieś trzy relikwie Hanellin. Kup 1 Healing Potion i 5 Antidote. Wybierz gałąź „I want to make some money”, aby dostać białą tkaninę. Na 7. piętrze uderzaj wskazane moby bez broni, aż materiał stanie się Blooded Fabric.', maps: [mapImage('town/c-aden.webp', 'Aden — powrót do Hanellin', [{ x: 31, y: 50, label: 'Dark Elf Guild · Magister Hanellin' }])], mobs: [mobImage('platinum-tribe-overlord', 'Platinum Tribe Overlord', '71'), mobImage('platinum-tribe-shaman', 'Platinum Tribe Shaman', '70')] },
      { area: 'Tower of Insolence · piętro 14', npc: 'Angelic Vortex', text: 'Przejdź przez wir z Blooded Fabric w ekwipunku, aby dostać się do Baiuma.' }
    ],
    source: 'https://la2wiki.com/interlude/quest/an-arrogant-search'
  },
  {
    slug: 'antharas',
    name: 'Antharas',
    quest: 'Audience with the Land Dragon',
    level: '50–64',
    mode: 'Powtarzalny · solo',
    item: 'Portal Stone',
    itemLabel: 'Kamień portalu',
    itemUse: 'Każda postać wchodząca do Lair of Antharas musi mieć własny Portal Stone.',
    image: '/images/bosses/antharas.webp',
    summary: 'Zbierz potwierdzenia czterech strażników, zniszcz trzy Abyss Jewels i odbierz kamień od Theodrica.',
    supplies: ['Quest jest osobny dla każdej postaci', 'Zachowaj wszystkie fragmenty Abyss Jewel'],
    steps: [
      { area: 'Giran Castle Town · plac', npc: 'Seal Watchman Gabrielle', text: 'Rozpocznij „Audience with the Land Dragon”. Pierwsza część to trofea dla czterech strażników. W Interlude zadania można robić w dowolnej kolejności, ale wygodniej zebrać komplet przed rundą po NPC.', maps: [mapImage('town/c-giran.webp', 'Giran — Seal Watchman Gabrielle', [{ x: 51, y: 49, label: 'Centralny plac · Seal Watchman Gabrielle' }])] },
      { area: 'Forsaken Plains', npc: 'Marsh Stalker / Marsh Drake', text: 'Teleport z Aden. Zabijaj oba rodzaje mobów i zbierz Marsh Stalker Horn oraz Marsh Drake Talons.', maps: [mapImage('map/il/4-139.jpg', 'Forsaken Plains — obszar trofeów', [{ x: 48, y: 82, label: 'Forsaken Plains · Marsh Stalker i Marsh Drake' }])], mobs: [mobImage('marsh-stalker', 'Marsh Stalker', '54'), mobImage('marsh-drake', 'Marsh Drake', '55')] },
      { area: 'Giant’s Cave · wejście od Silent Valley', npc: 'Kranrot / Hamrut', text: 'Idź z Aden do Silent Valley i wejdź do Giant’s Cave. Zdobądź Kranrot Skin i Hamrut Leg.', maps: [mapImage('map/il/4-169.jpg', 'Giant’s Cave — obszar trofeów', [{ x: 22, y: 19, label: 'Kierunek Silent Valley · Kranrot i Hamrut' }])], mobs: [mobImage('kranrot', 'Kranrot', '59'), mobImage('hamrut', 'Hamrut', '58')] },
      { area: 'Forest of Mirrors → Anghel Waterfall', npc: 'Harit Lizardman Matriarch → Harit Lizardman Zealot', text: 'Zabijaj Matriarch, aż pojawią się questowe Zealoty. Zabijaj Zealoty, dopóki jeden nie upuści Totem of Land Dragon.', maps: [mapImage('map/il/4-154.jpg', 'Forest of Mirrors / Anghel Waterfall', [{ x: 70, y: 36, label: 'Las · Harit Lizardman Matriarch' }])], mobs: [mobImage('harit-lizardman-matriarch', 'Harit Lizardman Matriarch', '55'), mobImage('harit-lizardman-zealot', 'Harit Lizardman Zealot', '55')] },
      { area: 'Seal of Shilen / okolice Antharas’ Lair', npc: 'Blood Queen → Sacrifice of the Sacrificed', text: 'Zabij Blood Queen, aż pojawią się questowe moby Sacrifice of the Sacrificed. Zbierz Remains of Sacrified z jednego z nich.', maps: [mapImage('map/il/4-135.jpg', 'Teren Blood Queen i questowych mobów', [{ x: 43, y: 35, label: 'Okolice Seal of Shilen · Blood Queen' }])], mobs: [mobImage('blood-queen', 'Blood Queen', '60'), mobImage('sacrifice-of-the-sacrificed', 'Sacrifice of the Sacrificed', '20')] },
      { area: 'Ivory Tower · Hunter Village · Aden', npc: 'Magister Kaiena · Prefect Chakiris · Master Kendra · High Priest Orven', text: 'Oddaj Marsh Stalker Horn i Marsh Drake Talons Kaienie; Kranrot Skin i Hamrut Leg Chakirisowi; Totem Kendra; Remains of Sacrified Orvenowi. Zbierz cztery Mark of Watchman i wróć do Gabrielle.', maps: [mapImage('town/c-hunters.webp', 'Hunter Village — Prefect Chakiris', [{ x: 74, y: 44, label: 'Warrior Guild · Prefect Chakiris' }]), mapImage('town/c-aden.webp', 'Aden — Kendra i Orven', [{ x: 69, y: 55, label: 'Warrior Guild · Master Kendra' }, { x: 50, y: 31, label: 'Temple · High Priest Orven' }])] },
      { area: 'Gludin → Windy Hill', npc: 'Warehouse Chief Moke → Abyssal Jewel 1', text: 'Moke stoi w magazynie Gludin. Zabij Abyssal Jewel 1. Gdy przywoła Jewel Guardian Mara, zabij też strażników; zbierz fragment klejnotu i Mara Fang, po czym oddaj oba Moke’owi za Mark of Watchman.', maps: [mapImage('town/c-gludin.webp', 'Gludin — Warehouse Chief Moke', [{ x: 49, y: 61, label: 'Warehouse · Warehouse Chief Moke' }]), mapImage('map/il/4-147.jpg', 'Windy Hill — Abyssal Jewel 1', [{ x: 51, y: 52, label: 'Windy Hill · Abyssal Jewel 1' }])], mobs: [mobImage('abyssal-jewel-1', 'Abyssal Jewel 1', '60'), mobImage('jewel-guardian-mara', 'Jewel Guardian Mara', '')] },
      { area: 'Oren → Sea of Spores', npc: 'Blacksmith Helton → Abyssal Jewel 2', text: 'Helton jest w kuźni Oren. Zabij Abyssal Jewel 2 oraz przywołanych Jewel Guardian Musfel. Zbierz drugi fragment i Musfel Fang, wróć do Heltona po Mark of Watchman.', maps: [mapImage('town/c-oren.webp', 'Oren — Blacksmith Helton', [{ x: 66, y: 60, label: 'Blacksmith · Helton' }]), mapImage('map/il/4-135.jpg', 'Sea of Spores — Abyssal Jewel 2', [{ x: 73, y: 40, label: 'Sea of Spores · Abyssal Jewel 2' }])], mobs: [mobImage('abyssal-jewel-2', 'Abyssal Jewel 2', '60'), mobImage('jewel-guardian-musfel', 'Jewel Guardian Musfel', '')] },
      { area: 'Dragon Valley → polana przed Lair of Antharas', npc: 'Antharas Watchman Gilmore → Cave Keeper / Cave Maiden', text: 'Pokaż Gilmore’owi znaki. Na polanie przed wejściem do Lair of Antharas zabijaj Cave Keeper i Cave Maiden, aż pojawi się Abyssal Jewel 3. Zniszcz ją oraz trzech Jewel Guardian Pyton i zbierz fragment.', maps: [mapImage('map/il/4-169.jpg', 'Dragon Valley — polana przed wejściem do Antharas’ Lair', [{ x: 74, y: 61, label: 'Polana przed wejściem do Lair of Antharas' }])], mobs: [mobImage('cave-keeper', 'Cave Keeper', '58'), mobImage('cave-maiden', 'Cave Maiden', '59'), mobImage('abyssal-jewel-3', 'Abyssal Jewel 3', ''), mobImage('jewel-guardian-pyton', 'Jewel Guardian Pyton', '')] },
      { area: 'Antharas’ Lair · wejście', npc: 'Antharas Watchman Theodric', text: 'Oddaj fragment trzeciego Abyss Jewel Theodricowi. Odbierz Portal Stone i aktywuj nim Heart of Warding. Każda postać w rajdzie musi mieć własny kamień.', maps: [mapImage('map/il/4-169.jpg', 'Wejście do Antharas’ Lair — Theodric', [{ x: 74, y: 61, label: 'Theodric · wejście do Antharas’ Lair' }])] }
    ],
    source: 'https://la2wiki.com/interlude/quest/audience-with-the-land-dragon'
  },
  {
    slug: 'valakas',
    name: 'Valakas',
    quest: 'Into the Flame',
    level: '60–80',
    mode: 'Powtarzalny · party',
    item: 'Floating Stone',
    itemLabel: 'Pływający Kamień',
    itemUse: 'Kamień jest zużywany przy wejściu. Przed każdym rajdem powtórz końcową wymianę u Kleina.',
    image: '/images/bosses/valakas.webp',
    summary: 'Klein w Forge of the Gods wysyła po Vacualite do Hildy. Do jej wykonania potrzeba 50 Vacualite Ore.',
    supplies: ['50 Vacualite Ore na postać', 'Do Kleina prowadzi niebezpieczna droga przez Forge of the Gods'],
    steps: [
      { area: 'Forge of the Gods · Hall of Flames', npc: 'Watcher of Valakas Klein', text: 'Rozpocznij „Into the Flame”. Klein potrzebuje Vacualite, żeby przygotować Floating Stone. Do jego kuźni prowadzi długa, niebezpieczna trasa przez Forge of the Gods.', maps: [mapImage('map/il/4-58.jpg', 'Hall of Flames — Klein i wejście do komnaty Valakasa', [{ x: 48, y: 55, label: 'Hall of Flames · Watcher of Valakas Klein' }])] },
      { area: 'Goddard Castle Town · kuźnia', npc: 'Blacksmith Hilda', text: 'Hilda wyjaśni, że Vacualite powstaje z 50 Vacualite Ore. Po rozmowie idź na polowanie do Garden of Beasts.', maps: [mapImage('town/c-goddard.webp', 'Goddard — Blacksmith Hilda', [{ x: 37, y: 28, label: 'Blacksmith · Hilda' }])] },
      { area: 'Garden of Beasts', npc: 'Kookaburra · Bandersnatch · Grendel', text: 'Zabijaj te trzy rodzaje bestii, aż zbierzesz 50 Vacualite Ore. Następnie wróć do Hildy.', maps: [mapImage('map/il/4-89.jpg', 'Garden of Beasts — obszar polowania', [{ x: 71, y: 78, label: 'Garden of Beasts · bestie do polowania' }])], mobs: [mobImage('kookaburra', 'Kookaburra', '67'), mobImage('bandersnatch', 'Bandersnatch', '69'), mobImage('grendel', 'Grendel', '71')] },
      { area: 'Goddard Castle Town · kuźnia', npc: 'Blacksmith Hilda', text: 'Oddaj 50 rud Hildzie i odbierz Vacualite.', maps: [mapImage('town/c-goddard.webp', 'Goddard — Blacksmith Hilda', [{ x: 37, y: 28, label: 'Blacksmith · Hilda' }])] },
      { area: 'Forge of the Gods · Hall of Flames', npc: 'Watcher of Valakas Klein', text: 'Wymień Vacualite na Floating Stone. Przed kolejnym rajdem ponownie podejmij quest i odbierz nowy kamień.', maps: [mapImage('map/il/4-58.jpg', 'Hall of Flames — powrót do Kleina', [{ x: 48, y: 55, label: 'Hall of Flames · Watcher of Valakas Klein' }])] }
    ],
    source: 'https://la2wiki.com/interlude/quest/into-the-flame'
  },
  {
    slug: 'frintezza',
    name: 'Frintezza',
    quest: 'Four Goblets → Last Imperial Prince → Journey to a Settlement',
    level: '74–80',
    mode: 'Łańcuch questów · party',
    item: 'Removal Scroll',
    itemLabel: 'Frintezza’s Magic Force Field Removal Scroll',
    itemUse: 'Scrolla potrzebuje wyłącznie lider Command Channel. Jest zużywany przy wejściu na rajd.',
    image: '/images/bosses/frintezza.webp',
    summary: 'To łańcuch trzech zadań. Najdłuższe jest zdobycie czterech gobletów w Four Sepulchers.',
    supplies: ['Antique Brooch z questów Four Goblets', 'Entry Pass to the Sepulcher: 1 na osobę na każde wejście'],
    steps: [
      { area: 'Imperial Tomb → Four Sepulchers', npc: 'Ghost of Adventurer → Nameless Spirit', text: 'Weź „Relics of the Old Empire” u Ghost of Adventurer, aby zdobywać Entry Passes z mobów Imperial Tomb. Następnie zbierz party minimum 4 osoby. Każdy członek musi wziąć „Four Goblets” od Nameless Spirit i mieć własny pass na każde wejście.', maps: [mapImage('map/il/4-74.jpg', 'Imperial Tomb / Four Sepulchers — wejście i trasa', [{ x: 57, y: 55, label: 'Wejście do Four Sepulchers' }])] },
      { area: 'Four Sepulchers · 6 sal', npc: 'Sepulcher Manager → Shadow of Halisha', text: 'Lider wybiera jedną z czterech krypt. W salach 1–5 otwieraj Mysterious Box i szukaj klucza: w pierwszej zabij Halisha’s Officer, w trzeciej Executioner of Halisha, w czwartej Halisha’s Foreman, a w piątej Archon of Halisha. W sali 6 pokonaj Shadow of Halisha. Każdy z questem dostaje goblet; powtarzaj wejścia, aż uzbierasz cztery różne.', maps: [mapImage('map/il/4-74.jpg', 'Four Sepulchers — 6 sal i finałowy pokój', [{ x: 57, y: 55, label: 'Komnaty Four Sepulchers · sala 6' }])], mobs: [mobImage('halishas-officer', 'Halisha’s Officer', ''), mobImage('executioner-of-halisha', 'Executioner of Halisha', ''), mobImage('halishas-foreman', 'Halisha’s Foreman', ''), mobImage('archon-of-halisha', 'Archon of Halisha', ''), mobImage('shadow-of-halisha', 'Shadow of Halisha', '81')] },
      { area: 'Four Sepulchers · powrót do centrum', npc: 'Nameless Spirit', text: 'Oddaj cztery różne goblety Nameless Spiritowi i odbierz Antique Brooch.' , maps: [mapImage('map/il/4-74.jpg', 'Four Sepulchers — Nameless Spirit', [{ x: 57, y: 55, label: 'Centrum Four Sepulchers · Nameless Spirit' }])] },
      { area: 'Rune Township · Temple', npc: 'Nameless Spirit → Nurse Devorin → Nameless Spirit', text: 'Z Antique Brooch rozpocznij „Last Imperial Prince”. Porozmawiaj z Nurse Devorin w świątyni Rune i wróć do Nameless Spirit. Ten etap wykonuje się tylko raz.', maps: [mapImage('town/rune.webp', 'Rune Township — mapa NPC', [{ x: 35, y: 57, label: 'Temple · Nameless Spirit i Nurse Devorin' }])] },
      { area: 'Four Sepulchers → Wall of Argos', npc: 'Nameless Spirit → Canyon Antelope / Canyon Antelope Slave', text: 'Po ukończeniu poprzedniego questa rozpocznij „Journey to a Settlement”. Teleportuj się z Goddard do Wall of Argos i zabijaj Canyon Antelope lub Canyon Antelope Slave, aż wypadnie Antelope Skin.', maps: [mapImage('map/il/4-106.jpg', 'Wall of Argos — mapa obszaru questa', [{ x: 74, y: 86, label: 'Wall of Argos · polowanie na Canyon Antelope' }])], mobs: [mobImage('canyon-antelope', 'Canyon Antelope', '68'), mobImage('canyon-antelope-slave', 'Canyon Antelope Slave', '69')] },
      { area: 'Wall of Argos → Four Sepulchers', npc: 'Nameless Spirit', text: 'Oddaj Antelope Skin Spiritowi i odbierz scroll wejściowy. Przed kolejnym rajdem powtórz „Journey to a Settlement”. Scroll jest wymagany od lidera Command Channel; Entry Pass do sepulkry nadal musi mieć każdy uczestnik.' },
      { area: 'Imperial Tomb · wejście do Last Imperial Tomb', npc: 'Imperial Tomb Guide · lider Command Channel', text: 'Lider kanału dowodzenia ma mieć scroll przy sobie i porozmawiać z przewodnikiem. Pozostali gracze nie potrzebują tego scrolla.' }
    ],
    source: 'https://la2wiki.com/interlude/guide/frintezza'
  }
];

export const epicQuestEntries = guides.map(({ slug, name, quest, level, image }) => ({
  slug, name, title: quest, level, image, category: 'Wejścia na epiki',
}));

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function pinMarkup(point, index) {
  return `<span class="quest-map-pin" style="--pin-x:${point.x}%;--pin-y:${point.y}%" aria-hidden="true"><svg viewBox="0 0 24 34" focusable="false"><path d="M12 33S2 20.6 2 11a10 10 0 1 1 20 0c0 9.6-10 22-10 22Z" fill="#e32932" stroke="#fff" stroke-width="1.5"/><circle cx="12" cy="11" r="5" fill="#fff"/><text x="12" y="14" text-anchor="middle" fill="#b51c26" font-size="8" font-weight="800" font-family="Arial, sans-serif">${index + 1}</text></svg></span>`;
}

function mapMarkup(map) {
  const src = escapeHtml(map.src);
  const worldSrc = escapeHtml(map.worldSrc || INTERLUDE_WORLD_MAP);
  const label = escapeHtml(map.label);
  const points = map.points?.length ? map.points : [{ x: 50, y: 50, label: 'Obszar wskazany w kroku' }];
  const safePoints = points.map((point) => ({
    x: Math.max(3, Math.min(97, Number(point.x) || 50)),
    y: Math.max(3, Math.min(97, Number(point.y) || 50)),
    label: String(point.label || map.label)
  }));
  const worldPoints = map.worldPoints?.length ? map.worldPoints : worldPointsForMap(map.label);
  const pins = safePoints.map(pinMarkup).join('');
  const pointData = escapeHtml(JSON.stringify(safePoints));
  const worldPointData = escapeHtml(JSON.stringify(worldPoints));
  const mapRatio = map.aspectRatio || 1;
  return `<figure class="quest-map-card"><button type="button" class="quest-map-link" aria-label="${isTownMap(map.src) ? 'Otwórz mapę miasta z zaznaczonym celem' : 'Otwórz pełną mapę świata Interlude z zaznaczonym regionem'}: ${label}" data-quest-map data-map-src="${src}" data-map-world-src="${worldSrc}" data-map-label="${label}" data-map-ratio="${mapRatio}" data-map-points="${pointData}" data-map-world-points="${worldPointData}"><span class="quest-map-image-frame" style="--map-ratio:${mapRatio}"><img src="${src}" alt="Wycinek mapy Interlude: ${label}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.hidden=true;this.closest('.quest-map-link').classList.add('is-image-missing')" />${pins}</span><span class="quest-map-open" aria-hidden="true">⌕</span></button><figcaption><span>${label}</span><span class="quest-map-mark-count">${safePoints.length} ${safePoints.length === 1 ? 'CEL' : 'CELE'}</span></figcaption></figure>`;
}

function mobMarkup(mob) {
  const src = escapeHtml(mob.src);
  const href = escapeHtml(mob.href);
  const level = mob.level ? `<small>POZIOM ${escapeHtml(mob.level)}</small>` : '';
  return `<a class="quest-mob-card" href="${href}" target="_blank" rel="noopener noreferrer"><span class="quest-mob-portrait" aria-hidden="true"><img src="${src}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.hidden=true" /></span><span class="quest-mob-copy"><b>${escapeHtml(mob.name)}</b>${level}</span></a>`;
}

function stepMediaMarkup(step) {
  const maps = (step.maps || []).map(mapMarkup).join('');
  const mobs = (step.mobs || []).map(mobMarkup).join('');
  if (!maps && !mobs) return '';
  return `<div class="quest-route-media">${maps ? `<div class="quest-map-strip"><span class="quest-media-label">WYCINKI MAPY</span><div class="quest-map-grid">${maps}</div></div>` : ''}${mobs ? `<div class="quest-mob-group"><span class="quest-media-label">MOBY DO ZABICIA</span><div class="quest-mob-grid">${mobs}</div></div>` : ''}</div>`;
}

function stepMarkup(step, index) {
  return `<li class="quest-route-step"><span class="quest-route-marker" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div class="quest-route-copy"><span class="quest-route-area">${escapeHtml(step.area)}</span><h4>${escapeHtml(step.npc)}</h4><p>${escapeHtml(step.text)}</p>${stepMediaMarkup(step)}</div></li>`;
}

function guideMarkup(guide) {
  const supplies = guide.supplies.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const steps = guide.steps.map(stepMarkup).join('');
  return `<details class="quest-guide" id="quest-${guide.slug}" data-quest-guide="${guide.slug}">
    <summary class="quest-guide-summary">
      <div class="quest-guide-summary-copy">
        <span class="quest-guide-kicker">QUEST WEJŚCIOWY · INTERLUDE</span>
        <h3>${escapeHtml(guide.name)}</h3>
        <p class="quest-guide-quest-name">${escapeHtml(guide.quest)}</p>
        <div class="quest-guide-tags"><span>Poziom ${escapeHtml(guide.level)}</span><span>${escapeHtml(guide.mode)}</span><span>Przedmiot: ${escapeHtml(guide.item)}</span></div>
        <p class="quest-guide-teaser">${escapeHtml(guide.summary)}</p>
        <span class="quest-guide-open"><span class="quest-guide-open-icon" aria-hidden="true">＋</span><span class="quest-guide-open-label">Zobacz quest, mapy i moby</span></span>
      </div>
      <div class="quest-guide-art"><img src="${escapeHtml(guide.image)}" alt="" loading="lazy" /><span class="quest-guide-art-label">${escapeHtml(guide.name)}</span></div>
    </summary>
    <div class="quest-guide-body">
      <div class="quest-guide-route-column"><div class="quest-guide-route-title"><span class="quest-route-emblem" aria-hidden="true">⌖</span><div><span class="eyebrow">SCHEMAT TRASY</span><h4>Gdzie iść i z kim rozmawiać</h4></div></div><ol class="quest-route-steps">${steps}</ol></div>
      <aside class="quest-guide-aside">
        <section class="quest-guide-entry"><span class="eyebrow">WARUNEK WEJŚCIA</span><h4>${escapeHtml(guide.itemLabel)}</h4><p>${escapeHtml(guide.itemUse)}</p></section>
        <section class="quest-guide-prep"><span class="eyebrow">PRZYGOTUJ</span><ul>${supplies}</ul></section>
        <p class="quest-guide-server-note">To klasyczny przebieg Interlude. Nazwy lokacji i NPC pozostawiam w grze po angielsku, żeby łatwo znaleźć je na mapie. Mapy i podglądy mobów pochodzą z bazy Interlude La2Wiki.</p>
        <a class="quest-guide-source" href="${escapeHtml(guide.source)}" target="_blank" rel="noopener noreferrer">Źródło questowe · Interlude ↗</a>
      </aside>
    </div>
  </details>`;
}

// Calibration of the 2048 × 1968 map from the existing raid boss markers.
const mapScaleX = (1269 - 1245.3076923076924) / (115552 - 109216) / 2048 * 100;
const mapScaleY = (841.525998492841 - 830) / 3040 / 1968 * 100;
const mapPosition = (x, y) => ({
  x: 1269 / 2048 * 100 + (x - 115552) * mapScaleX,
  y: 830 / 1968 * 100 + (y + 39200) * mapScaleY
});

function ensureQuestMapModal() {
  let modal = document.getElementById('questMapLightbox');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'questMapLightbox';
  modal.className = 'quest-map-lightbox';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `<div class="quest-map-lightbox-backdrop" data-quest-map-close></div><section class="quest-map-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="questMapLightboxTitle" tabindex="-1"><header class="quest-map-lightbox-header"><div><span class="quest-map-lightbox-kicker">PEŁNA MAPA ŚWIATA · INTERLUDE</span><h3 class="quest-map-lightbox-title" id="questMapLightboxTitle"></h3></div><div class="quest-map-lightbox-actions"><div class="quest-map-lightbox-tools" aria-label="Powiększenie mapy"><button type="button" class="quest-map-lightbox-tool" data-map-zoom="out" aria-label="Pomniejsz mapę">−</button><button type="button" class="quest-map-lightbox-tool quest-map-lightbox-zoom-reset" data-map-zoom="reset" aria-label="Dopasuj mapę do ekranu">100%</button><button type="button" class="quest-map-lightbox-tool" data-map-zoom="in" aria-label="Powiększ mapę">+</button></div><button class="quest-map-lightbox-close" type="button" data-quest-map-close aria-label="Zamknij mapę">×</button></div></header><div class="quest-map-spawn-controls" hidden><label>Cel na mapie <select></select></label><small>Spawny z bazy aCis Interlude. Rozmieszczenie na Reborn Eternal niepotwierdzone.</small></div><div class="quest-map-lightbox-stage"><div class="quest-map-lightbox-image-wrap"></div></div><div class="quest-map-lightbox-legend"><span class="quest-map-lightbox-legend-dot" aria-hidden="true"></span><span class="quest-map-lightbox-legend-text"></span></div></section>`;
  document.body.appendChild(modal);
  const close = () => {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (modal._previousOverflow) document.body.style.overflow = modal._previousOverflow;
    else document.body.style.removeProperty('overflow');
    modal.querySelector('.quest-map-lightbox-image-wrap').replaceChildren();
    if (modal._mapResizeHandler) {
      window.removeEventListener('resize', modal._mapResizeHandler);
      modal._mapResizeHandler = null;
    }
    modal._mapSize = null;
    if (modal._returnFocus?.isConnected) modal._returnFocus.focus({ preventScroll: true });
  };
  modal._closeMap = close;
  modal.querySelectorAll('[data-quest-map-close]').forEach((control) => control.addEventListener('click', close));
  modal.querySelectorAll('[data-map-zoom]').forEach((control) => control.addEventListener('click', () => {
    if (!modal._mapSize) return;
    if (control.dataset.mapZoom === 'reset') modal._mapZoom = 1;
    else if (control.dataset.mapZoom === 'in') modal._mapZoom = Math.min(modal._maxMapZoom || 4, (modal._mapZoom || 1) * 1.35);
    else modal._mapZoom = Math.max(1, (modal._mapZoom || 1) / 1.35);
    modal._applyMapZoom?.();
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !modal.classList.contains('open')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    close();
  }, true);
  return modal;
}

export function openQuestMap(link) {
  const modal = ensureQuestMapModal();
  (link.closest('dialog') || document.body).append(modal);
  const label = link.dataset.mapLabel || 'Mapa questa';
  const town = link.dataset.mapView === 'town' || isTownMap(link.dataset.mapSrc || '');
  let points = [];
  try { points = JSON.parse(link.dataset.mapWorldPoints || '[]'); } catch { points = []; }
  if (town && link.dataset.mapPoints) {
    try { points = JSON.parse(link.dataset.mapPoints); } catch { points = []; }
  }
  modal.querySelector('.quest-map-lightbox-kicker').textContent = town ? 'MAPA MIASTA · CEL QUESTA' : 'PEŁNA MAPA ŚWIATA · INTERLUDE';
  const spawnControls = modal.querySelector('.quest-map-spawn-controls');
  const spawnSelect = spawnControls.querySelector('select');
  const mobs = allianceSpawns[link.dataset.allianceArea]?.filter(mob => mob.tier <= Number(link.dataset.allianceTier)) || [];
  if (!town && !points.length && !mobs.length) points = [{ x: 50, y: 55, label: 'Lokalizacja orientacyjna' }];
  const basePoints = points;
  const wrap = modal.querySelector('.quest-map-lightbox-image-wrap');
  const stage = modal.querySelector('.quest-map-lightbox-stage');
  const focused = link.dataset.mapFocus === 'true';
  let center = { x: .5, y: .5 };
  const reset = modal.querySelector('.quest-map-lightbox-zoom-reset');
  modal.classList.toggle('quest-map-focus', focused);
  wrap.replaceChildren();
  modal._maxMapZoom = mobs.length ? 10 : 4;
  modal._mapZoom = focused ? 3 : 1;
  modal._mapSize = null;
  modal._applyMapZoom = null;
  reset.textContent = focused ? 'Cały świat' : '100%';
  reset.setAttribute('aria-label', focused ? 'Pokaż całą mapę świata' : 'Dopasuj mapę do ekranu');
  const image = document.createElement('img');
  image.alt = `${town ? 'Mapa miasta' : 'Pełna mapa świata Interlude'} — ${label}`;
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  const fitImage = () => {
    if (!image.naturalWidth || !image.naturalHeight) return;
    const maxWidth = Math.min(window.innerWidth * .9, 1280);
    const maxHeight = Math.min(window.innerHeight * .76, 1000);
    const fit = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
    modal._mapSize = {
      width: Math.max(1, image.naturalWidth * fit),
      height: Math.max(1, image.naturalHeight * fit)
    };
    modal._applyMapZoom = () => {
      if (!modal._mapSize) return;
      const zoom = modal._mapZoom || 1;
      wrap.style.width = `${modal._mapSize.width * zoom}px`;
      wrap.style.height = `${modal._mapSize.height * zoom}px`;
      if (!focused) reset.textContent = `${Math.round(zoom * 100)}%`;
      const target = focused && zoom > 1 ? center : { x: .5, y: .5 };
      const imageBox = wrap.getBoundingClientRect();
      const stageBox = stage.getBoundingClientRect();
      stage.scrollTop += imageBox.top - stageBox.top + imageBox.height * target.y - stage.clientHeight / 2;
      stage.scrollLeft += imageBox.left - stageBox.left + imageBox.width * target.x - stage.clientWidth / 2;
    };
    modal._applyMapZoom();
  };
  image.addEventListener('load', fitImage, { once: true });
  image.addEventListener('error', () => {
    wrap.style.removeProperty('width');
    wrap.style.removeProperty('height');
    const message = document.createElement('p');
    message.textContent = 'Nie udało się wczytać mapy. Zamknij podgląd i spróbuj ponownie.';
    wrap.replaceChildren(message);
  }, { once: true });
  wrap.style.removeProperty('width');
  wrap.style.removeProperty('height');
  wrap.append(image);
  image.src = (town && link.dataset.mapSrc) || link.dataset.mapWorldSrc || INTERLUDE_WORLD_MAP;
  modal._mapResizeHandler = fitImage;
  window.addEventListener('resize', fitImage);
  const legend = modal.querySelector('.quest-map-lightbox-legend-text');
  const renderPoints = (mob, areas = []) => {
    wrap.querySelectorAll('.quest-map-pin, .quest-map-spawn, .quest-map-farm-circle').forEach(pin => pin.remove());
    points = areas.length ? areas.map(area => ({ ...area, ...mapPosition(area.x, area.y) })) : basePoints;
    if (mob) {
      points = mob.spawns.map(([x, y, z]) => ({
        ...mapPosition(x, y),
        coordinates: [x, y, z].join(', ')
      }));
    }
    center = points.length ? {
      x: (Math.min(...points.map(point => point.x)) + Math.max(...points.map(point => point.x))) / 200,
      y: (Math.min(...points.map(point => point.y)) + Math.max(...points.map(point => point.y))) / 200
    } : { x: .5, y: .5 };
    const description = mob ? `${mob.badge} · ${mob.name} · ${points.length} pkt. Wybierz punkt, aby zobaczyć współrzędne.` : '';
    const areaNames = [...new Set(areas.map(area => area.badge))];
    const colors = { Soldier: 'S · Soldier (zielony)', Captain: 'C · Captain (niebieski)', General: 'G · General (pomarańczowy)' };
    legend.textContent = areaNames.length ? areaNames.map(badge => colors[badge]).join('   /   ') : description || points.map((point, index) => `${index + 1}. ${point.label || label}`).join(' · ') || link.dataset.mapNote || '';
    points.forEach((point, index) => {
      if (areas.length) {
        const circle = document.createElement('span');
        circle.className = 'quest-map-farm-circle quest-map-spawn--' + point.badge.toLowerCase();
        circle.style.left = `${point.x}%`;
        circle.style.top = `${point.y}%`;
        circle.style.width = `${point.radius * 2 * mapScaleX}%`;
        circle.style.height = `${point.radius * 2 * mapScaleY}%`;
        circle.textContent = point.badge[0];
        circle.title = point.badge + ' · obszar farmy';
        circle.setAttribute('aria-hidden', 'true');
        wrap.append(circle);
        return;
      }
      if (mob) {
        const marker = document.createElement('button');
        marker.type = 'button';
        marker.className = 'quest-map-spawn quest-map-spawn--' + mob.badge.toLowerCase();
        marker.style.left = `${point.x}%`;
        marker.style.top = `${point.y}%`;
        marker.title = `${mob.name} · ${point.coordinates}`;
        marker.setAttribute('aria-label', marker.title);
        marker.addEventListener('click', () => {
          wrap.querySelector('.quest-map-spawn[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
          marker.setAttribute('aria-pressed', 'true');
          legend.textContent = `${mob.badge} · ${mob.name} · XYZ: ${point.coordinates}`;
        });
        marker.setAttribute('aria-pressed', 'false');
        wrap.append(marker);
        return;
      }
      const pin = document.createElement('span');
      pin.className = 'quest-map-pin';
      pin.style.setProperty('--pin-x', `${Math.max(3, Math.min(97, Number(point.x) || 50))}%`);
      pin.style.setProperty('--pin-y', `${Math.max(3, Math.min(97, Number(point.y) || 55))}%`);
      pin.setAttribute('aria-hidden', 'true');
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 34');
      svg.setAttribute('focusable', 'false');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M12 33S2 20.6 2 11a10 10 0 1 1 20 0c0 9.6-10 22-10 22Z');
      path.setAttribute('fill', '#e32932');
      path.setAttribute('stroke', '#fff');
      path.setAttribute('stroke-width', '1.5');
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '12');
      circle.setAttribute('cy', '11');
      circle.setAttribute('r', '5');
      circle.setAttribute('fill', '#fff');
      const number = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      number.setAttribute('x', '12');
      number.setAttribute('y', '14');
      number.setAttribute('text-anchor', 'middle');
      number.setAttribute('fill', '#b51c26');
      number.setAttribute('font-size', '8');
      number.setAttribute('font-weight', '800');
      number.setAttribute('font-family', 'Arial, sans-serif');
      number.textContent = String(index + 1);
      svg.append(path, circle, number);
      pin.append(svg);
      wrap.append(pin);
    });
    modal._applyMapZoom?.();
  };
  spawnControls.hidden = !mobs.length;
  spawnSelect.replaceChildren();
  spawnSelect.onchange = null;
  if (mobs.length) {
    if (basePoints.length) spawnSelect.add(new Option('Raid boss', 'boss'));
    const areas = allianceFarmAreas[link.dataset.allianceArea].filter(area => area.tier <= Number(link.dataset.allianceTier));
    spawnSelect.add(new Option('Obszary farmy · wszystkie odznaki', 'areas'));
    for (const badge of ['Soldier', 'Captain', 'General']) {
      const group = document.createElement('optgroup');
      group.label = badge;
      mobs.forEach((mob, index) => {
        if (mob.badge === badge) group.append(new Option(mob.name, String(index)));
      });
      if (group.children.length) {
        group.prepend(new Option('Obszary farmy · ' + badge, badge));
        spawnSelect.append(group);
      }
    }
    spawnSelect.onchange = () => {
      const mob = mobs[Number(spawnSelect.value)];
      const selection = spawnSelect.value;
      const selectedAreas = selection === 'areas' ? areas : areas.filter(area => area.badge === selection);
      modal._mapZoom = selectedAreas.length ? 5 : mob ? 8 : 3;
      renderPoints(mob, selectedAreas);
    };
    spawnSelect.onchange();
  } else {
    renderPoints();
  }
  modal.querySelector('.quest-map-lightbox-title').textContent = label;
  modal._previousOverflow = document.body.style.overflow;
  modal._returnFocus = link;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (image.complete && image.naturalWidth) fitImage();
  requestAnimationFrame(() => modal.querySelector('.quest-map-lightbox-close').focus({ preventScroll: true }));
}
function setGuideToggleLabel(guide, open) {
  const label = guide.querySelector('.quest-guide-open-label');
  if (label) label.textContent = open ? 'Ukryj poradnik' : 'Zobacz quest, mapy i moby';
}

function ensureQuestModal(list) {
  let modal = document.getElementById('epicQuestGuideModal');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'epicQuestGuideModal';
  modal.className = 'quest-guide-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `<div class="quest-guide-modal-backdrop" data-quest-guide-close></div><section class="quest-guide-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="questGuideModalTitle" tabindex="-1"><header class="quest-guide-modal-header"><span id="questGuideModalTitle">PORADNIK QUESTU WEJŚCIOWEGO</span><button class="quest-guide-modal-close" type="button" data-quest-guide-close aria-label="Zamknij poradnik">×</button></header><div class="quest-guide-modal-scroll"></div></section>`;
  document.body.appendChild(modal);
  const scroll = modal.querySelector('.quest-guide-modal-scroll');
  const close = () => {
    if (!modal.classList.contains('open')) return;
    const activeGuide = modal._activeGuide;
    if (activeGuide) {
      activeGuide.open = false;
      setGuideToggleLabel(activeGuide, false);
      list.append(activeGuide);
      modal._activeGuide = null;
    }
    scroll.replaceChildren();
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (modal._previousOverflow) document.body.style.overflow = modal._previousOverflow;
    else document.body.style.removeProperty('overflow');
    if (modal._returnFocus?.isConnected) modal._returnFocus.focus({ preventScroll: true });
  };
  modal._closeQuestGuide = close;
  modal.querySelectorAll('[data-quest-guide-close]').forEach((control) => control.addEventListener('click', close));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !modal.classList.contains('open') || document.getElementById('questMapLightbox')?.classList.contains('open')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    close();
  }, true);
  return modal;
}

function openQuestGuide(slug, trigger, list) {
  const guide = [...list.querySelectorAll('[data-quest-guide]')].find((card) => card.dataset.questGuide === slug);
  if (!guide) return;
  const modal = ensureQuestModal(list);
  if (modal._activeGuide === guide && modal.classList.contains('open')) return;
  if (modal.classList.contains('open')) modal._closeQuestGuide();
  (trigger?.closest('.third-class-catalogue') || document.body).append(modal);
  const scroll = modal.querySelector('.quest-guide-modal-scroll');
  modal._previousOverflow = document.body.style.overflow;
  modal._returnFocus = trigger || document.activeElement;
  guide.open = true;
  setGuideToggleLabel(guide, true);
  scroll.replaceChildren(guide);
  modal._activeGuide = guide;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    scroll.scrollTop = 0;
    modal.querySelector('.quest-guide-modal-close').focus({ preventScroll: true });
  });
}

function openGuideFromHash(list) {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const guide = [...list.querySelectorAll('[data-quest-guide]')].find((card) => card.id === id);
  if (guide) openQuestGuide(guide.dataset.questGuide, null, list);
}

export function renderEpicQuestGuides() {
  const list = document.querySelector('#epicQuestGuideList');
  if (!list) return;
  list.innerHTML = guides.map(guideMarkup).join('');
  list.querySelectorAll('.quest-map-image-frame img').forEach((image) => {
    const setMapRatio = () => {
      if (image.naturalWidth && image.naturalHeight) {
        image.parentElement.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
      }
    };
    if (image.complete) setMapRatio();
    else image.addEventListener('load', setMapRatio, { once: true });
  });
  list.querySelectorAll('.quest-guide').forEach((card) => {
    card.addEventListener('toggle', () => setGuideToggleLabel(card, card.open));
  });
  ensureQuestModal(list);
  ensureQuestMapModal();
  if (!document.documentElement.dataset.questMapClickHandler) {
    document.documentElement.dataset.questMapClickHandler = 'bound';
    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const mapButton = target?.closest('.quest-map-link[data-quest-map]');
      if (!mapButton) return;
      event.preventDefault();
      openQuestMap(mapButton);
    }, true);
  }
  window.addEventListener('orzel:open-epic-quest', (event) => openQuestGuide(event.detail?.slug, event.detail?.trigger, list));
  window.addEventListener('hashchange', () => openGuideFromHash(list));
  openGuideFromHash(list);
}
