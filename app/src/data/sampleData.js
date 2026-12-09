// Sample data for the prototype. Nothing here is stored for real.
// In the real build this comes from the database (people, posts, connections).
// Posts marked `real: true` are based on real initiatives, but the texts are
// drafts they have not approved yet.

// Fixed "today" so the prototype behaves the same for everyone.
export const TODAY = '2026-12-03';
// Events are hidden two weeks after they took place.
export const HIDE_DAYS = 14;

export const POST_TYPES = ['Organisation', 'Initiativ', 'Event'];
export const AUDIENCES = ['Unga', 'Personer med psykisk ohälsa', 'Boende i området', 'Alla'];
export const ORG_TYPES = [
  'Offentlig',
  'Samverkansinitiativ',
  'Idéburen sektor',
  'Forskning',
  'Enskilt initiativ',
  'Annat',
];
export const DISTRICTS = [
  'Hela Malmö',
  'Centrum',
  'Fosie',
  'Hyllie',
  'Kirseberg',
  'Lindängen',
  'Möllevången',
  'Rosengård',
  'Sofielund',
  'Västra Hamnen',
];

// The logged-in member in the prototype.
export const CURRENT_MEMBER = {
  name: 'Exempel Exempelsson',
  email: 'exempel@exempel.se',
  phone: '040-000 00 00',
  org: 'Föreningen Grannkraft',
};

export const EXAMPLE_CONTACT = {
  contact: 'Exempel Exempelsson',
  email: 'info@exempel.se',
  phone: '040-000 00 00',
  web: 'www.exempel.se',
};
export const REAL_CONTACT_PLACEHOLDER = {
  contact: '[KONTAKTPERSON]',
  email: '[E-POST]',
  phone: '',
  web: '[WEBBADRESS]',
};

// status: 'ok' (published) | 'pending' (waiting for admin) | 'returned' (sent back with a comment)
export const POSTS = [
  { id: 1, mine: true, type: 'Organisation', name: 'Föreningen Grannkraft', org: 'Föreningen Grannkraft', orgType: 'Idéburen sektor', audiences: ['Boende i området', 'Unga'], district: 'Rosengård', address: 'Exempelgatan 1', description: 'En förening som samlar grannar kring läxhjälp, matlagning och trygga mötesplatser i området.', status: 'ok' },
  { id: 2, mine: true, type: 'Initiativ', name: 'Läxhjälp på biblioteket', org: 'Föreningen Grannkraft', orgType: 'Idéburen sektor', audiences: ['Unga'], district: 'Rosengård', address: 'Biblioteket', description: 'Volontärer hjälper unga med läxorna två kvällar i veckan. Ingen anmälan behövs.', status: 'ok' },
  { id: 3, mine: true, type: 'Event', name: 'Grannfest på torget', org: 'Föreningen Grannkraft', orgType: 'Idéburen sektor', audiences: ['Alla', 'Boende i området'], district: 'Rosengård', address: 'Torget', date: '2026-12-12 14:00', end: '17:00', description: 'Musik, mat och lekar för hela familjen. Alla är välkomna.', status: 'pending' },
  { id: 4, type: 'Organisation', name: 'Samverkan Södra Innerstaden', org: 'Samverkan Södra Innerstaden', orgType: 'Samverkansinitiativ', audiences: ['Boende i området', 'Alla'], district: 'Möllevången', address: '', description: 'Ett samarbete mellan staden, föreningar och fastighetsägare för ett tryggare och mer levande närområde.', status: 'ok' },
  { id: 5, type: 'Initiativ', name: 'Samtalscafé om psykisk hälsa', org: 'Samverkan Södra Innerstaden', orgType: 'Samverkansinitiativ', audiences: ['Personer med psykisk ohälsa'], district: 'Möllevången', address: 'Exempelvägen 5', description: 'Ett lugnt rum att prata och lyssna, med samtalsledare på plats varje onsdag.', status: 'ok' },
  { id: 6, type: 'Organisation', name: 'Mötesplats Hyllie', org: 'Mötesplats Hyllie', orgType: 'Offentlig', audiences: ['Unga'], district: 'Hyllie', address: '', description: 'En kommunal mötesplats för unga 13–19 år med aktiviteter varje vardag.', status: 'ok' },
  { id: 7, type: 'Event', name: 'Prova-på-kväll för unga', org: 'Mötesplats Hyllie', orgType: 'Offentlig', audiences: ['Unga'], district: 'Hyllie', address: '', date: '2026-12-05 18:00', end: '21:00', description: 'Testa musik, dans och e-sport. Ta med en kompis.', status: 'ok' },
  { id: 8, type: 'Organisation', name: 'Nätverket Stad och hälsa', org: 'Nätverket Stad och hälsa', orgType: 'Forskning', audiences: ['Alla'], district: 'Hela Malmö', address: '', description: 'Forskare och praktiker som tillsammans studerar hur staden påverkar vår hälsa.', status: 'ok' },
  { id: 9, type: 'Event', name: 'Öppen föreläsning: ensamhet i staden', org: 'Nätverket Stad och hälsa', orgType: 'Forskning', audiences: ['Personer med psykisk ohälsa', 'Alla'], district: 'Centrum', address: '', date: '2027-01-20 17:30', end: '19:00', description: 'En föreläsning och samtal om ensamhet, med tid för frågor.', status: 'ok' },
  { id: 10, type: 'Organisation', name: 'Lindängens utvecklingsgrupp', org: 'Lindängens utvecklingsgrupp', orgType: 'Idéburen sektor', audiences: ['Boende i området'], district: 'Lindängen', address: '', description: 'Boende som driver idéer för att utveckla området, från grönytor till fritidsaktiviteter.', status: 'ok' },
  { id: 11, type: 'Initiativ', name: 'Odlingslotter för alla', org: 'Lindängens utvecklingsgrupp', orgType: 'Idéburen sektor', audiences: ['Boende i området', 'Alla'], district: 'Lindängen', address: '', description: 'Gemensamma odlingslotter där nybörjare får hjälp att komma igång.', status: 'ok' },
  { id: 12, type: 'Event', name: 'Höstmarknad i Lindängen', org: 'Lindängens utvecklingsgrupp', orgType: 'Idéburen sektor', audiences: ['Boende i området', 'Alla'], district: 'Lindängen', address: '', date: '2026-11-28 11:00', end: '15:00', description: 'Marknad med lokala odlare, föreningar och mat från området.', status: 'ok' },
  { id: 13, mine: true, type: 'Event', name: 'Städdag på gården', org: 'Föreningen Grannkraft', orgType: 'Idéburen sektor', audiences: ['Boende i området'], district: 'Rosengård', address: '', date: '2026-11-08 10:00', end: '13:00', description: 'Vi städar gården tillsammans och avslutar med fika.', status: 'ok' },
  { id: 14, real: true, web: 'repaircafe.nu', type: 'Organisation', name: 'Repair Café Malmö', org: 'Repair Café Malmö', orgType: 'Idéburen sektor', audiences: ['Alla'], district: 'Hela Malmö', address: 'Ofta på Stadsbiblioteket', description: 'En ideell förening som vill minska avfall och hjälpa människor att laga och ta hand om sina saker, gärna med en fika. Ordnar regelbundna träffar där man lär sig laga elektronik, textil och annat. Vill se en kommunal reparationsverkstad i Malmö.', status: 'ok' },
  { id: 15, real: true, type: 'Organisation', name: 'Backa Kåken', org: 'Backa Kåken', orgType: 'Idéburen sektor', audiences: ['Boende i området', 'Alla'], district: 'Kirseberg', address: 'F.d. Kirsebergsanstalten', description: 'Vill utveckla den före detta Kirsebergsanstalten till en plats för sociala och kreativa initiativ, med rum för kultur, kreativitet och entreprenörskap.', status: 'ok' },
  { id: 16, real: true, type: 'Initiativ', name: 'Lekande Kvarter', org: 'Lekfrämjandet IPA Sweden', orgType: 'Idéburen sektor', audiences: ['Unga', 'Boende i området'], district: 'Hela Malmö', address: '', description: 'Ett koncept för lek i kvarteren där de boende är med och formar det. Vill utveckla och sprida konceptet och bygga samarbeten med forskning.', status: 'ok' },
  { id: 17, real: true, web: 'odet.nu', type: 'Organisation', name: 'Ödet', org: 'Ödet', orgType: 'Idéburen sektor', audiences: ['Alla'], district: 'Sofielund', address: 'Idunsgatan 22', description: 'Ett hus i Sofielund där människor möts för att laga, dela, handla lokalt och utveckla gröna idéer. Drivs som en förening för gröna förändringsskapare och entreprenörer. Här finns Fixotek, en öppen verkstad för kläder, cyklar och elektronik, Farmers Market med lokal mat och demokrativerkstaden Ordkraft. Öppet de flesta vardagar kl. 9–15. Söker fler former för samskapande med organisationer och Malmöbor.', status: 'ok' },
  { id: 18, real: true, type: 'Initiativ', name: 'Fröhubb i Malmö', org: 'Malmö Food Council', orgType: 'Samverkansinitiativ', audiences: ['Alla'], district: 'Hela Malmö', address: '', description: 'En odlingsplats för praktiskt lärande och en mötesplats för teori. Drivs av Malmö Food Council, som lyfter Malmös matkultur och för ihop staden med landsbygden runt omkring.', status: 'ok' },
  { id: 19, real: true, type: 'Organisation', name: 'RSMH Mittpunkten Malmö', org: 'RSMH Mittpunkten Malmö', orgType: 'Idéburen sektor', audiences: ['Personer med psykisk ohälsa'], district: 'Hela Malmö', address: '', description: 'Vill koppla samman personer med psykisk ohälsa som behöver stöd att komma ut med personer som saknar meningsfull sysselsättning.', status: 'ok' },
  { id: 20, real: true, type: 'Initiativ', name: 'Omställning Värnhem', org: 'Omställning Värnhem', orgType: 'Enskilt initiativ', audiences: ['Boende i området'], district: 'Centrum', address: 'Värnhem', description: 'Ett nystartat initiativ för en stadsdel innanför planetens gränser. Söker partner och medskapare till projekt.', status: 'ok' },
  { id: 21, real: true, web: 'mau.confetti.events/samskapa-malmo', type: 'Event', name: 'Samskapa Malmö: samverkan mellan forskning och praktik', org: 'Samskapa Malmö', orgType: 'Samverkansinitiativ', audiences: ['Alla'], district: 'Västra Hamnen', address: 'STPLN', date: '2026-12-09 13:00', end: '16:00', description: 'Nätverksträff. Forskningsmiljöer vid Malmö universitet presenterar sig, vi samtalar och nätverkar och avslutar med en workshop där vi provar forskningsmetoder. Gratis. Anmälan senast 5 december.', status: 'ok' },
];

// Connections between posts (both parties have said yes). Pairs of post ids.
export const CONNECTIONS = [
  [1, 4], [1, 10], [1, 6], [4, 8], [4, 6], [8, 6], [10, 4], [2, 6], [5, 8], [11, 1],
];
export const MAX_CONNECTIONS_SHOWN = 8;

// Other members, only visible to logged-in members.
export const MEMBERS = [
  { id: 'a', name: 'Amira Exempel', org: 'Samverkan Södra Innerstaden', about: 'Vill samarbeta kring trygga mötesplatser.', email: 'amira@exempel.se' },
  { id: 'b', name: 'Jonas Exempel', org: 'Mötesplats Hyllie', about: 'Söker föreningar som vill göra aktiviteter för unga.', email: 'jonas@exempel.se' },
  { id: 'c', name: 'Sara Exempel', org: 'Nätverket Stad och hälsa', about: 'Forskar om ensamhet och vill möta praktiker.', email: 'sara@exempel.se' },
  { id: 'd', name: 'Musse Exempel', org: 'Lindängens utvecklingsgrupp', about: 'Driver odling och vill dela erfarenheter.', email: 'musse@exempel.se' },
  { id: 'e', name: 'Lena Exempel', org: 'Eget initiativ', about: 'Ny i nätverket. Nyfiken på samarbete kring återbruk.', email: 'lena@exempel.se' },
];

export const MEMBER_TERMS = [
  'Jag står bakom nätverkets syfte: att tillsammans bidra till ett mer rättvist, inkluderande och hållbart Malmö.',
  'Jag står för alla människors lika värde och rättigheter. Jag lägger inte upp något som är diskriminerande, hatiskt eller hotfullt.',
  'Det jag lägger upp är sant och aktuellt och gäller verksamhet i Malmö. Jag har rätt att lägga upp det för organisationens eller initiativets räkning.',
  'Jag är öppen för kontakt och samarbete med andra i nätverket.',
  'Jag använder andra medlemmars kontaktuppgifter bara för kontakt och samarbete i nätverkets anda. Jag använder dem inte för reklam eller massutskick och lämnar dem inte vidare.',
  'Jag använder inte nätverkskartan för ren reklam eller försäljning.',
  'Jag håller mina uppgifter aktuella och tar bort det som inte längre gäller.',
];
