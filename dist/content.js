"use strict";
const modules = [
  {
    title: "Stilstand is nog geen veiligheid",
    short: "De basis van LOTOTO",
    icon: "shield",
    time: 6,
    goal: "Je herkent wanneer veiligstellen nodig is en wat LOTOTO betekent.",
    intro:
      "Een pomp staat stil. De motor maakt geen geluid. Toch kan de pomp onverwacht starten, of kan er nog druk en heet product in het pomphuis zitten. Veiligstellen voorkomt dat gevaarlijke energie je tijdens het werk kan bereiken.",
    blocks: [
      [
        "Waarom LOTOTO?",
        "Bij onderhoud, schoonmaken, ontstoppen en storingen oplossen kun je in een gevarenzone komen. Dan moet ongewenst starten of vrijkomen van energie worden voorkomen. Ook een korte ingreep kan gevaarlijk zijn. Bepaal de maatregelen vooraf met de taakrisicoanalyse en de installatiegebonden procedure.",
      ],
      [
        "Drie woorden, één beschermingsprincipe",
        "<b>Lock Out:</b> energiebronnen fysiek scheiden en de scheiding vergrendelen. <b>Tag Out:</b> duidelijk markeren wie de beveiliging heeft aangebracht en waarom. <b>Try Out:</b> controleren of de scheiding werkt en de gevaarlijke energie weg is of veilig is beheerst. Een tag alleen blokkeert niets.",
      ],
      [
        "Een stopcommando is geen scheiding",
        "Een stopknop, noodstop of “uit” op het bedieningsscherm onderbreekt doorgaans een besturingssignaal. De energievoorziening kan nog aanwezig zijn. De installatie kan bijvoorbeeld via de centrale bediening opnieuw starten. Gebruik de aangewezen fysieke scheidingspunten.",
      ],
      [
        "Ken je bevoegdheid",
        "Deze leeromgeving leert je gevaren herkennen en keuzes maken. Ze maakt je niet bevoegd om installaties veilig te stellen. Daarvoor zijn de opleiding, aanwijzing en procedures van je werkgever nodig. Bij twijfel: stop en vraag de verantwoordelijke.",
      ],
    ],
    take: "Stilstaan is een toestand. Veiliggesteld zijn is een gecontroleerde en geborgde toestand.",
    q: {
      text: "Een transportband is met de noodstop gestopt. Je wilt een blokkade met je hand verwijderen. Wat doe je?",
      options: [
        "De band lokaal laten bedienen en de sleutel van de keuzeschakelaar bij me houden.",
        "De paneeloperator de start laten blokkeren en een collega bij de noodstop zetten.",
        "Eerst volgens de procedure alle relevante energie laten scheiden, borgen en controleren.",
        "De storingsdienst de stilstand laten bevestigen en het resetten van de noodstop uitstellen.",
      ],
      correct: 2,
      why: "Een noodstop en een waarschuwing vervangen de fysieke energiescheiding niet. Ook spanning in de band of zwaartekracht kan nog beweging veroorzaken.",
    },
  },
  {
    title: "Vind álle energiebronnen",
    short: "Energie herkennen",
    icon: "bolt",
    time: 8,
    goal: "Je herkent toevoerenergie, opgeslagen energie en mogelijke terugvoeding.",
    intro:
      "Volg niet alleen de elektriciteitskabel. In de procesindustrie zijn ook product, perslucht, stoom, hydrauliek en bewegende delen belangrijke bronnen van gevaar.",
    blocks: [
      [
        "Kijk van bron tot werkplek",
        "Vergelijk het juiste equipmentnummer op de installatie met de werkopdracht en de tekeningen. Loop de grenzen van het werk na. Zoek toevoeren, retouren, bypasses, gekoppelde installaties en automatische starts. Een oude tekening is geen bewijs van de werkelijke situatie.",
      ],
      [
        "Energie blijft soms achter",
        "Een frequentieomvormer kan elektrische lading vasthouden. Een accumulator houdt hydraulische druk vast. Een veer blijft gespannen en een opgeheven onderdeel kan vallen. Een gesloten leiding kan nog heet, onder druk of gevuld met gevaarlijk product zijn.",
      ],
      [
        "Terugvoeding en heropbouw",
        "Denk aan een tweede elektrische voeding, een noodvoeding, een doorlatende afsluiter en druk die door opwarming terugkomt. Controleer tijdens het werk opnieuw als gevaarlijke energie zich kan opbouwen. De procedure bepaalt hoe dit wordt bewaakt.",
      ],
      [
        "Maak de grens compleet",
        "Breng alle bronnen in kaart vóór je gaat scheiden. Een ontbrekend leidinglabel of een onduidelijke bypass is reden om te stoppen en het isolatieplan te laten controleren. Raad niet welk onderdeel de juiste afsluiter is.",
      ],
    ],
    take: "Wat kan bewegen, stromen, vrijkomen, vallen of heet blijven?",
    q: {
      text: "De elektromotor van een pomp is veilig elektrisch gescheiden. Is de pomp nu klaar om te openen?",
      options: [
        "Nee, ik wil ook de trend van de persdruk en het laatste stopbericht op het paneel zien.",
        "Nee, ook druk, product, hitte en andere energie moeten veilig zijn beheerst.",
        "Ja, mits de persdruk op het scherm nul is en de operator de pomp lokaal heeft afgemeld.",
        "Ja, als de veldoperator beide afsluiters dicht ziet staan en de pomp is afgekoeld.",
      ],
      correct: 1,
      why: "Elektrisch scheiden beheerst alleen het elektrische deel. Product, temperatuur en druk kunnen nog letsel veroorzaken.",
    },
  },
  {
    title: "Bereid het werk samen voor",
    short: "Werkvoorbereiding",
    icon: "clipboard",
    time: 6,
    goal: "Je koppelt de taak aan de juiste installatie, het isolatieplan en de betrokken mensen.",
    intro:
      "Veiligstellen begint vóór iemand een slot pakt. De operator en de technische dienst moeten hetzelfde beeld hebben van het werk en van de grenzen van de veiligstelling.",
    blocks: [
      [
        "Taak en installatie controleren",
        "Wat wordt geopend, aangeraakt of verwijderd? Welke installatie en welk onderdeel horen daarbij? Controleer de opdracht en het equipmentnummer ter plaatse. Stel vast of het werk effect heeft op aangrenzende installaties of andere ploegen.",
      ],
      [
        "Werkvergunning, risicoanalyse en isolatieplan",
        "De taakrisicoanalyse (TRA) benoemt per werkstap wat er mis kan gaan en hoe je dat voorkomt. Het isolatieplan beschrijft de bronnen, scheidingspunten en controles. De werkvergunning regelt wie welk werk onder welke voorwaarden mag doen. Controleer vlak voor de start op de werkplek of dat nog klopt (LMRA). Verandert de taak? Pauzeer en laat de risico’s, het plan en de toestemming opnieuw beoordelen.",
      ],
      [
        "Afstemmen en normaal stoppen",
        "Informeer de betrokkenen, waaronder de controlekamer en andere gebruikers. Stop de installatie gecontroleerd volgens de bedieningsprocedure. Voorkom dat het stoppen zelf een procesgevaar veroorzaakt, zoals drukopbouw of het wegvallen van noodzakelijke koeling.",
      ],
      [
        "Jouw rol in de samenwerking",
        "De werkvoorbereider beschrijft de klus met de uitvoerders. De veldoperator controleert de installatie ter plaatse. De paneeloperator kent de schakelingen vanuit de controlekamer. De monteur wijst aan wat er open moet. De vergunningverlener beoordeelt ook het effect op ander werk. Spreek af wie mag stoppen, controleren en vrijgeven. De lokale bevoegdheden zijn bepalend.",
      ],
    ],
    take: "Een werkvergunning is toestemming onder voorwaarden, geen bewijs dat alle energie weg is.",
    q: {
      text: "Het pompnummer op de werkvergunning wijkt af van het label op de pomp. Wat doe je?",
      options: [
        "De pomp aanhouden die in de werkorder staat vermeld.",
        "Afgaan op het nummer dat de veldoperator doorgeeft.",
        "Stoppen en de afwijking laten oplossen vóór het werk.",
        "De locatie op de ondertekende tekening laten beslissen.",
      ],
      correct: 2,
      why: "De identiteit en de werkgrens moeten kloppen. Een verkeerde installatie veiligstellen kan de werkelijke werkplek volledig onbeschermd laten.",
    },
  },
  {
    title: "Scheiden, vergrendelen, markeren",
    short: "Lock Out & Tag Out",
    icon: "lock",
    time: 8,
    goal: "Je begrijpt het verschil tussen bedienen, scheiden, vergrendelen en markeren.",
    intro:
      "Een vergrendeling houdt de energie-isolatie in de veilige stand. Het label maakt zichtbaar wie de beveiliging heeft aangebracht en waarom.",
    blocks: [
      [
        "Scheid op de aangewezen punten",
        "Gebruik de scheiders en andere maatregelen uit het goedgekeurde plan. Bij procesleidingen kan een zwaardere scheiding nodig zijn dan één gesloten afsluiter, bijvoorbeeld een blindflens of fysieke onderbreking. De risicoanalyse en bedrijfsprocedure bepalen de methode.",
      ],
      [
        "Borg tegen opnieuw inschakelen",
        "Gebruik het voorgeschreven slot en de passende vergrendelvoorziening. Controleer of de scheider of afsluiter echt niet meer kan worden bediend. Breng geen slot aan op een willekeurig onderdeel omdat dat gemakkelijk is.",
      ],
      [
        "Persoonlijk slot en sleutel",
        "Bij een systeem met persoonlijke veiligheidssloten beheert de medewerker de eigen sleutel. Deel die niet om iemand anders alvast te laten starten. Een afdelingsslot alleen vervangt de persoonlijke bescherming niet. De groepsprocedure bepaalt de opbouw van het systeem.",
      ],
      [
        "Maak het label bruikbaar",
        "Vermeld de informatie die jouw locatie voorschrijft, zoals naam, contact, datum, installatie en reden. Het label waarschuwt. Het houdt energie niet fysiek tegen. Verwijder nooit op eigen initiatief het slot of label van een collega.",
      ],
    ],
    take: "Het slot borgt. Het label informeert. Beide moeten bij het juiste scheidingspunt horen.",
    q: {
      text: "Volgens het plan moet een afsluiter op slot. Er hangt een label “niet bedienen”, maar er zit geen slot op. Wat betekent dit?",
      options: [
        "Het label meldt een tijdelijke blokkade. Laat de wachtchef de stand elk uur controleren.",
        "Het label geldt als borging als de sleutel van de bedienkast bij de vergunningverlener ligt.",
        "Het label volstaat als twee veldoperators de gesloten stand op het isolatieformulier bevestigen.",
        "Het label alleen voorkomt bediening niet. Laat de voorgeschreven beveiliging aanbrengen.",
      ],
      correct: 3,
      why: "Een waarschuwing is geen fysieke vergrendeling. Volg het vastgestelde isolatieplan. Improviseer geen vervanging.",
    },
  },
  {
    title: "Beheers wat achterblijft",
    short: "Restenergie",
    icon: "gauge",
    time: 7,
    goal: "Je herkent restenergie en weet waarom veilig afvoeren of blokkeren nodig is.",
    intro:
      "Na het scheiden kan gevaarlijke energie nog opgesloten zitten. Restenergie maak je volgens de procedure onschadelijk of je borgt haar zodat ze de werkplek niet kan bereiken.",
    blocks: [
      [
        "Druk en product",
        "Laat druk en vloeistof via de aangewezen voorzieningen gecontroleerd afvoeren naar een veilige opvang. Ontluchten naar de omgeving is niet vanzelf veilig: het product kan giftig, brandbaar, heet of zuurstofverdringend zijn. Een flens losdraaien om “even te voelen” is geen drukcontrole.",
      ],
      [
        "Beweging en zwaartekracht",
        "Wacht op volledige stilstand en beheers gespannen veren, draaiende massa’s en hangende of geheven delen. Gebruik voorgeschreven mechanische ondersteuning of blokkering. Vertrouw niet op alleen hydraulische druk om een last op hoogte te houden.",
      ],
      [
        "Warmte en elektrische lading",
        "Laat onderdelen volgens de procedure afkoelen en controleer de veilige toestand. Ook na uitschakelen kunnen condensatoren spanning vasthouden. Elektrische handelingen en metingen laat je uitvoeren door iemand met de juiste bevoegdheid, middelen en werkwijze.",
      ],
      [
        "Blijf kijken naar heropbouw",
        "Een dalende manometer is nog geen eindcontrole. Bepaal of het meetpunt representatief en betrouwbaar is. Bij kans op drukopbouw of terugvoeding is bewaking nodig zolang het gevaar bestaat. Stop als de toestand verandert.",
      ],
    ],
    take: "Gescheiden van de bron betekent niet automatisch vrij van opgeslagen energie.",
    q: {
      text: "Een hydraulische cilinder houdt een zwaar onderdeel omhoog. De pomp staat uit. Wat is nog nodig?",
      options: [
        "De terugslagklep op lekkage laten controleren en de druk tijdens de klus laten bewaken.",
        "De last volgens plan veilig ondersteunen of blokkeren en de restenergie beheersen.",
        "De hydrauliekmotor laten vergrendelen en de actuele cilinderstand op de zuigerstang markeren.",
        "De last op de houdklep laten rusten en een tweede monteur de hoogte laten controleren.",
      ],
      correct: 1,
      why: "Een lek of drukverlies kan de last laten zakken. Een geschikte mechanische borging voorkomt gevaarlijke beweging.",
    },
  },
  {
    title: "Controleer vóór je begint",
    short: "Try Out & verificatie",
    icon: "check",
    time: 8,
    goal: "Je begrijpt welke bewijzen nodig zijn om de veilige toestand vast te stellen.",
    intro:
      "Try Out betekent: aantonen dat de maatregelen werken. De controle past bij iedere energiebron. Alleen op een startknop drukken bewijst bijvoorbeeld niet dat een installatie elektrisch spanningsloos is.",
    blocks: [
      [
        "Controleer veilig",
        "Maak de gevarenzone vrij voordat een functionele startpoging wordt uitgevoerd. Volg de afgesproken methode voor lokale en externe bediening. Zet de bediening daarna terug in de uit- of neutraalstand. Een onverwachte reactie betekent: stop en onderzoek de oorzaak.",
      ],
      [
        "Kies de passende controle",
        "Controleer per bron of het gewenste resultaat is bereikt: geen gevaarlijke druk, veilige temperatuur, geborgde delen en de vereiste elektrische verificatie. Meten aan elektrische installaties is een taak voor bevoegd personeel, volgens de toepasselijke elektrische veiligheidsprocedure.",
      ],
      [
        "Verifieer de volledige grens",
        "Een startpoging zegt niets over een restproduct of een veer. Combineer de controles die het isolatieplan voorschrijft. Gebruik het aangewezen meetpunt en de geschikte, gecontroleerde meetmiddelen. Neem geen genoegen met alleen “de lamp is uit”.",
      ],
      [
        "Vrijgave en laatste controle",
        "Begin pas als de veiligstelling is geverifieerd, de persoonlijke bescherming is geborgd en de taak is vrijgegeven volgens de bedrijfsprocedure. Doe daarna de LMRA op de werkplek: klopt de situatie nog met het plan? Bij afwijkingen stop je en stem je opnieuw af.",
      ],
    ],
    take: "Geen reactie bij een startpoging is één controle, geen bewijs voor álle energiebronnen.",
    q: {
      text: "Bij de startproef draait de pomp niet. Mag de bevoegde monteur nu uitgaan van spanningsloze aansluitingen?",
      options: [
        "Nee, eerst moet de paneeloperator een start vanuit de controlekamer proberen.",
        "Ja, als de hoofdschakelaar op uit staat en de motor lokaal ook niet reageert.",
        "Nee, daarvoor is de voorgeschreven elektrische verificatie door bevoegd personeel nodig.",
        "Ja, als de storingsdienst bevestigt dat de aandrijving geen stroom meer trekt.",
      ],
      correct: 2,
      why: "Een defecte bediening kan een start verhinderen terwijl spanning aanwezig blijft. Een startpoging vervangt geen elektrische spanningsloosheidscontrole.",
    },
  },
  {
    title: "Veilig met meerdere mensen",
    short: "Groepswerk & overdracht",
    icon: "users",
    time: 7,
    goal: "Je bewaakt persoonlijke bescherming bij groepswerk, contractors en ploegwissels.",
    intro:
      "Bij een grote onderhoudsklus kunnen meerdere vakgroepen tegelijk werken. De bescherming moet voor iedere medewerker blijven bestaan, ook als de samenstelling van het team verandert. Een contractor is een medewerker van een ingehuurd bedrijf. Bespreek vooraf met elkaar welke regels gelden en hoe de beveiligingen op elkaar aansluiten.",
    blocks: [
      [
        "Werken met een groepsslotkast",
        "In een gangbaar groepssysteem worden de sleutels van de aangebrachte isolatiesloten opgesloten in een slotkast. Elke deelnemer borgt zijn of haar bescherming volgens de groepsprocedure, bijvoorbeeld met een eigen persoonlijk slot op die kast. Controleer de koppeling met de juiste werkgrens en verificatie.",
      ],
      [
        "Geen bescherming zonder aansluiting",
        "Een naam op een werkvergunning is geen vervanging voor het aansluiten op het persoonlijke beveiligingssysteem. Een nieuwe medewerker begint pas na instructie, controle en borging volgens de procedure. De verantwoordelijke houdt overzicht over de betrokken ploegen en werkzaamheden.",
      ],
      [
        "Ploegwissel zonder onderbreking",
        "Draag status, werkgrens, restgevaren en controles over. Organiseer de overgang zo dat niemand onbeschermd is. De exacte volgorde volgt uit de bedrijfsprocedure. Een mondeling “het is nog veilig” is onvoldoende. Stem ook af met contractors.",
      ],
      [
        "Een collega is weg, zijn slot hangt er nog",
        "Verwijder het slot niet zelf. Meld dit aan de aangewezen verantwoordelijke. Alleen de formele uitzonderingsprocedure kan verwijdering door een ander toestaan, met vastgelegde controles, bevoegdheid en contact/informeren van de medewerker vóór terugkeer naar het werk. Tijdsdruk verandert dat niet.",
      ],
    ],
    take: "Iedereen beschermd, de hele klus lang — ook tijdens een wisseling van de wacht.",
    q: {
      text: "Je collega is naar huis. Zijn persoonlijke slot blokkeert het opstarten. Wat doe je?",
      options: [
        "Laat de wachtchef na telefonisch akkoord van je collega de verwijdering voor jullie registreren.",
        "Schakel de aangewezen persoon in. Alleen de formele procedure kan verwijdering door een ander toestaan.",
        "Laat de ploegleider de werkplek controleren en na bevestiging van de portier het slot verwijderen.",
        "Vraag de vergunninghouder het persoonlijke slot na de eindronde door een afdelingsslot te laten vervangen.",
      ],
      correct: 1,
      why: "Het slot beschermt een persoon. Verwijdering door een ander vereist de formele procedure en bevoegde besluitvorming, niet alleen een telefoontje.",
    },
  },
  {
    title: "Gecontroleerd terug in bedrijf",
    short: "Afronden & herstart",
    icon: "refresh",
    time: 6,
    goal: "Je herkent de voorwaarden voor veilige overdracht en herinschakeling.",
    intro:
      "De laatste bout zit vast. Toch is de installatie nog niet klaar voor gebruik. Terug in bedrijf nemen is een aparte, afgestemde stap.",
    blocks: [
      [
        "Controleer het werk en de omgeving",
        "Controleer of het werk gereed is, gereedschap en losse materialen zijn verwijderd en onderdelen en afschermingen zijn hersteld. Zorg dat iedereen veilig staat en dat andere werkzaamheden geen belemmering vormen.",
      ],
      [
        "Draag de installatie over",
        "Meld de status en eventuele beperkingen aan de aangewezen verantwoordelijke. Rond vergunningen en registraties af volgens de procedure. Beoordeel welke beveiligingen vrijgegeven mogen worden. Niet ieder werkpakket is tegelijk gereed.",
      ],
      [
        "Verwijder beveiligingen gecontroleerd",
        "Persoonlijke sloten worden in beginsel door de eigenaar verwijderd als die klaar en veilig weg is. De overige isolaties worden door bevoegd personeel in de vastgestelde volgorde opgeheven. Informeer betrokkenen vóór de installatie weer kan starten.",
      ],
      [
        "Herstart en proefbedrijf",
        "De operator of andere aangewezen persoon start volgens de bedrijfsprocedure en bewaakt de reactie van de installatie. Tijdelijk inschakelen voor testen is geen sluiproute: volg de aparte testprocedure. Als het werk doorgaat, moet de veiligstelling opnieuw worden opgebouwd en geverifieerd.",
      ],
    ],
    take: "Werk gereed betekent niet automatisch: vrij om te starten.",
    q: {
      text: "De reparatie is klaar, maar een beschermkap ligt nog naast de pomp. Wat is de juiste keuze?",
      options: [
        "De afzetting laten staan en de ontbrekende kap bij de oplevering als restpunt melden.",
        "De pomp aan productie overdragen met de afspraak de kap na de proefloop te monteren.",
        "De kap laten plaatsen en de afmelding van de monteur als startvrijgave gebruiken.",
        "De kap herstellen en met productie alle stappen voor de vrijgave van de pomp doorlopen.",
      ],
      correct: 3,
      why: "De installatie moet veilig en compleet zijn voordat zij wordt vrijgegeven. Een ontbrekende afscherming kan direct een nieuw gevaar veroorzaken.",
    },
  },
];
const energies = [
  {
    id: "electric",
    name: "Elektrisch",
    icon: "bolt",
    color: "#e7bd42",
    example: "Motor, omvormer, noodvoeding",
    risk: "Schok, vlamboog of onverwacht starten.",
    control:
      "Alle voedingen identificeren en op de aangewezen punten scheiden en vergrendelen. Denk ook aan terugvoeding en opgeslagen lading.",
    verify:
      "Laat de vereiste elektrische verificatie uitvoeren door bevoegd personeel. Een uitgeschakelde lamp of mislukte start is geen bewijs van spanningsloosheid.",
  },
  {
    id: "pressure",
    name: "Druk & product",
    icon: "gauge",
    color: "#7dbdf7",
    example: "Pomp, leiding, vat, perslucht",
    risk: "Een straal, losschietende delen of blootstelling aan product.",
    control:
      "Processtromen scheiden volgens het plan. Druk en product gecontroleerd afvoeren naar een aangewezen veilige opvang. Pas zo nodig een zwaardere fysieke scheiding toe.",
    verify:
      "Controleer de veilige toestand via de voorgeschreven controlepunten. Houd rekening met opgesloten volumes en een afsluiter die doorlaat.",
  },
  {
    id: "mechanic",
    name: "Mechanisch",
    icon: "settings",
    color: "#beadf5",
    example: "As, vliegwiel, transportband, veer",
    risk: "Beknelling door draaien, nalopen of veerwerking.",
    control:
      "Beweging laten stoppen. Opgeslagen veerkracht en bewegingsenergie veilig afbouwen of met geschikte voorzieningen blokkeren.",
    verify:
      "Controleer stilstand én de betrouwbare borging. Ook een stilstaande machine kan nog gespannen delen bevatten.",
  },
  {
    id: "thermal",
    name: "Thermisch",
    icon: "thermometer",
    color: "#f69870",
    example: "Stoomleiding, tracing, hete vloeistof",
    risk: "Brandwonden en drukopbouw door warmte.",
    control:
      "Warmtebronnen en tracing meenemen. Volgens de procedure afkoelen en restproduct beheersen.",
    verify:
      "Controleer op de juiste plaats de veilige temperatuur. Aanraken met de hand is geen geschikte meetmethode.",
  },
  {
    id: "gravity",
    name: "Zwaartekracht",
    icon: "arrowDown",
    color: "#9bd2a5",
    example: "Geheven last, klep, verticale schuif",
    risk: "Delen die zakken of vallen bij drukverlies.",
    control:
      "Laat het deel veilig zakken of plaats de voorgeschreven mechanische ondersteuning.",
    verify:
      "Controleer of de blokkering geschikt en correct geplaatst is. Vertrouw niet alleen op hydrauliek of een rem.",
  },
  {
    id: "hydraulic",
    name: "Hydraulisch",
    icon: "drop",
    color: "#65cbd0",
    example: "Cilinder, accumulator, olie onder druk",
    risk: "Onverwachte beweging of vloeistofinjectie.",
    control:
      "Voeding scheiden, accumulator en opgesloten druk volgens de procedure beheersen. Lasten eerst veilig ondersteunen waar nodig.",
    verify:
      "Verifieer de veilige druktoestand en mechanische borging. Zoek een lek nooit met de hand.",
  },
];
const steps = [
  [
    "Voorbereiden",
    "Taak, installatie, bronnen, plan en betrokkenen controleren.",
  ],
  [
    "Gecontroleerd stoppen",
    "Betrokkenen informeren en de installatie volgens procedure stoppen.",
  ],
  [
    "Energie scheiden",
    "Alle aangewezen scheidingspunten in veilige stand brengen.",
  ],
  ["Vergrendelen & markeren", "Voorgeschreven sloten en labels aanbrengen."],
  [
    "Restenergie beheersen",
    "Afvoeren, afkoelen, ontladen of veilig blokkeren.",
  ],
  ["Verifiëren · Try Out", "Per bron aantonen dat de maatregelen werken."],
  [
    "Vrijgeven & werken",
    "Persoonlijke borging, werkvrijgave en laatste controle op de werkplek (LMRA). Blijf de toestand bewaken.",
  ],
  [
    "Veilig terug in bedrijf",
    "Werk afronden, overdragen, beveiligingen gecontroleerd opheffen en herstarten.",
  ],
];
const cases = [
  {
    title: "Pomp P-204 openen",
    sub: "Productpomp · leidingwerk · restdruk",
    icon: "gauge",
    role: "operator",
    intro:
      "Een monteur moet de afdichting van productpomp P-204 vervangen. De pomp staat tussen een opslagtank en een persleiding. In deze oefening beoordeel je beslissingen. Je voert geen echte schakelingen uit.",
    questions: [
      {
        q: "Op het scherm staat “P-204 gestopt”. De monteur wil de eerste bout losmaken. Jouw besluit?",
        a: [
          "Openen na de bevestiging dat de lokale start is geblokkeerd.",
          "Wachten op de volledige veiligstelling volgens het isolatieplan.",
          "Openen zodra de paneeloperator de druktrend op nul ziet staan.",
        ],
        c: 1,
        why: "Een gestopte motor zegt niets over fysieke scheiding, druk of product in de pomp.",
      },
      {
        q: "Het plan noemt de zuig- en perszijde. Je ziet ook een ongemarkeerde omloopleiding (bypass). Wat doe je?",
        a: [
          "Stoppen en de bypass laten opnemen in de beoordeling van de werkgrens.",
          "De leiding als spoelleiding laten markeren en het bestaande plan volgen.",
          "De stand van de kleine afsluiter laten vastleggen als extra controle.",
        ],
        c: 0,
        why: "Ook via een bypass kan product of druk de werkplek bereiken. De onduidelijkheid moet vóór uitvoering worden opgelost.",
      },
      {
        q: "De voorgeschreven scheidingen en sloten zijn aangebracht. De manometer staat op 0. Wat is het juiste vervolg?",
        a: [
          "De nulstand laten vergelijken met de trend op het paneel en daarna de pomp vrijgeven.",
          "Na een tweede nulmeting door de volgende ploeg de verificatie als afgerond laten aftekenen.",
          "Ook nagaan of er product achterblijft en of de drukmeting klopt. Rond de verificatie af.",
        ],
        c: 2,
        why: "Een nulstand is niet op zichzelf voldoende. Een meetpunt kan bijvoorbeeld afgesloten of verstopt zijn. Opgesloten product blijft een risico.",
      },
      {
        q: "Tijdens het werk stijgt de gemeten druk onverwacht. Wat doe je?",
        a: [
          "Stoppen, veilig afstand nemen en de afwijking melden. De veiligstelling opnieuw laten beoordelen.",
          "De monteur bij de pomp laten wachten terwijl de paneeloperator nagaat of de druk blijft stijgen.",
          "Het werk onderbreken en hervatten zodra de druk vanzelf terug is op de oorspronkelijke beginwaarde.",
        ],
        c: 0,
        why: "Heropbouw van energie betekent dat de veilige toestand niet meer vaststaat. Improviseer geen afvoer en hervat pas na herstel en verificatie.",
      },
    ],
    code: "P-204",
    discussion:
      "Wie toont de monteur aan dat de meter en het meetpunt betrouwbaar zijn? Wat als het paneel een andere waarde laat zien?",
  },
  {
    title: "Een vastgelopen transporteur",
    sub: "Transportband · zwaartekracht · mechanica",
    icon: "settings",
    role: "monteur",
    intro:
      "Een transportband voert korrels naar een storttrechter (hopper). Materiaal blokkeert de aandrijving. De band staat onder spanning en de schuif erboven kan nog product doorlaten.",
    questions: [
      {
        q: "Een collega staat bij de stopknop en zegt: “Ik zorg dat hij niet start.” Is dat genoeg?",
        a: [
          "Ja, mits de paneeloperator de start op afstand ook blokkeert.",
          "Nee, laat ook de lokale keuzeschakelaar in de handstand vergrendelen.",
          "Nee, gebruik de voorgeschreven fysieke scheiding en vergrendeling.",
        ],
        c: 2,
        why: "Menselijke bewaking van een bedieningsknop voorkomt niet betrouwbaar alle vormen van energietoevoer.",
      },
      {
        q: "Waardoor kan de band na een goede elektrische scheiding van de motor toch bewegen?",
        a: [
          "Een startcommando via de lokale elektrische bedieningskast.",
          "Bandspanning, vallend product en de bovenliggende schuif.",
          "Een automatische motorstart na reset van de motorbeveiliging.",
        ],
        c: 1,
        why: "Mechanische spanning en zwaartekracht kunnen ook na elektrische scheiding beweging veroorzaken.",
      },
      {
        q: "Je wilt een gespannen onderdeel losnemen. Welke keuze is juist?",
        a: [
          "Eerst de bandstand markeren en een collega op verschuiven laten letten.",
          "Eerst de motorrem laten controleren op de maximale trekkracht.",
          "Eerst de opgeslagen energie volgens de procedure veilig beheersen.",
        ],
        c: 2,
        why: "PBM of handkracht beheersen de vrij te komen mechanische energie niet. De procedure bepaalt de veilige borging of ontlasting.",
      },
      {
        q: "De blokkade is weg. Een collega werkt nog bij de hopper. Mag de band starten?",
        a: [
          "Ja, zodra de collega bij de hopper de start via de portofoon bevestigt.",
          "Nee, ga na wie er nog werkt en of aan alle eisen voor vrijgave is voldaan.",
          "Ja, als de werkvergunning voor de transportband is afgemeld bij de controlekamer.",
        ],
        c: 1,
        why: "Een gezamenlijke installatie mag niet worden gestart zolang andere medewerkers nog door die start gevaar lopen.",
      },
    ],
    code: "CV-102",
    discussion:
      "De band is vrij, maar de hopperploeg heeft een eigen vergunning. Wie heeft zicht op beide ploegen en wie geeft de start vrij?",
  },
  {
    title: "Klep met perslucht en veer",
    sub: "Pneumatiek · veerkracht · procesdruk",
    icon: "arrowDown",
    role: "monteur",
    intro:
      "Een procesklep wordt met perslucht bediend. De aandrijving (actuator) bevat een retourveer. De klep staat halverwege haar slag. Jij bespreekt de demontage met de monteur.",
    questions: [
      {
        q: "De luchttoevoer wordt gesloten. Wat kan er direct gebeuren?",
        a: [
          "De veer kan de klep laten bewegen.",
          "De klep blijft in haar laatste stand.",
          "De klep volgt het paneelsignaal.",
        ],
        c: 0,
        why: "De veer heeft opgeslagen energie. Het wegvallen van lucht kan juist beweging veroorzaken.",
      },
      {
        q: "Welk plan is nodig voordat de actuator wordt losgenomen?",
        a: [
          "Een werkplan voor drukloos maken van de persluchtleiding en blokkeren van de klepbesturing.",
          "Een isolatieplan voor de procesleiding met een onafhankelijke controle van de klepstand.",
          "Een goedgekeurd plan om lucht, veer en proces te beheersen en de aandrijving veilig los te nemen.",
        ],
        c: 2,
        why: "De verschillende energiebronnen en de specifieke actuatorconstructie vragen een passende, vastgestelde werkwijze.",
      },
      {
        q: "De lucht is volgens de procedure afgevoerd. Mag de veerbehuizing zomaar open?",
        a: [
          "Ja, als de klep in ruststand staat en de standmelder dat op het paneel bevestigt.",
          "Nee, de veer kan nog gespannen zijn. Volg de specifieke procedure met bevoegd personeel.",
          "Nee, eerst moet ook de proceszijde drukloos zijn volgens de lokale drukmeter.",
        ],
        c: 1,
        why: "Een drukmeter zegt niets over de spanning in de veer. Het openen kan opgeslagen energie vrijmaken.",
      },
      {
        q: "De beschikbare procedure hoort bij een ander type actuator. Wat doe je?",
        a: [
          "Stoppen en de juiste documentatie en bevoegde ondersteuning regelen.",
          "De procedure volgen na vergelijking van slaglengte, veertype en werkdruk.",
          "De verschillen met de vorige klus in de laatste werkplekcontrole opnemen.",
        ],
        c: 0,
        why: "Verschillende actuatoren hebben verschillende gevaren en veilige demontagemethoden. Een vergelijkbaar uiterlijk is onvoldoende.",
      },
    ],
    code: "XV-310",
    discussion:
      "Hoe herken je het juiste type aandrijving buiten? Wat doe je als het typeplaatje onleesbaar is en de leverancier pas morgen reageert?",
  },
  {
    title: "Ploegwissel bij onderhoud",
    sub: "Groepsslotkast · contractors · herstart",
    icon: "users",
    role: "operator",
    intro:
      "Twee ploegen werken aan dezelfde installatie. Een ingehuurde monteur (contractor) sluit aan. Hier moet elke uitvoerder een eigen slot plaatsen op de groepsslotkast. Productie wil vóór de ploegwissel weten wanneer de lijn weer kan draaien.",
    questions: [
      {
        q: "De contractor staat op de vergunning. Mag hij direct starten?",
        a: [
          "Nee, eerst krijgt hij uitleg, controleert hij de veiligstelling en plaatst hij zijn slot op de juiste kast.",
          "Ja, nadat zijn voorman de risico’s heeft doorgenomen en hem heeft bijgeschreven op de presentielijst.",
          "Nee, eerst controleert hij samen met de veldoperator alle isolatiesloten en tekent hij de controlelijst.",
        ],
        c: 0,
        why: "Administratieve registratie alleen beschermt niet tegen energietoevoer. De nieuwe deelnemer moet onder het beveiligingssysteem vallen.",
      },
      {
        q: "De aflosser staat nog bij de poort. Een collega werkt door aan de pomp. Hoe organiseer je de ploegwissel?",
        a: [
          "Vervang de persoonlijke sloten bij de wissel door één ploegleidersslot.",
          "Wissel de sloten per ploeg zodra de voormannen de overdracht tekenen.",
          "Volg de vaste overdracht en houd iedereen zonder onderbreking beschermd.",
        ],
        c: 2,
        why: "Een handtekening of een slot van de voorman neemt hier de persoonlijke bescherming niet over. Controleer wie nog werkt, welke kast bij de klus hoort en hoe de aflosser veilig aansluit. Volg bij vertraging de lokale overdrachtsregeling.",
      },
      {
        q: "Een vertrokken collega heeft een slot laten hangen. Productie vraagt het door te knippen. Wat doe je?",
        a: [
          "Vraag de wachtchef het slot te verwijderen als de collega per telefoon zegt dat hij klaar is.",
          "Weiger het slot zelf te verwijderen en schakel de bevoegde persoon in voor de formele procedure.",
          "Laat de vergunninghouder tekenen voor verwijdering na controle van de werkplek en de poortregistratie.",
        ],
        c: 1,
        why: "Een telefoontje of een uitklokregistratie is onvoldoende. Alleen de aangewezen persoon kan na de verplichte controles besluiten over verwijdering door een ander. Zorg dat de collega vóór terugkeer op het werk weet wat er is gebeurd.",
      },
      {
        q: "Iedereen is klaar en de installatie is compleet. Wat hoort nog vóór de herstart?",
        a: [
          "De eindronde door de technische dienst laten aftekenen en de paneeloperator de herstart laten uitvoeren.",
          "De betrokkenen waarschuwen en de afmelding van de laatste monteur als startvrijgave gebruiken.",
          "Overdracht en vrijgave afronden, beveiligingen volgens procedure opheffen en betrokkenen informeren.",
        ],
        c: 2,
        why: "Veilige herinschakeling vereist een gecontroleerde overdracht, vrijgave en communicatie.",
      },
    ],
    code: "WK-04",
    discussion:
      "De bus van de vroege ploeg vertrekt over vijf minuten. Hoe voorkom je een gat in de bescherming en wie regelt de vertraging?",
  },
  {
    code: "F-112",
    title: "“Zo doen we het al twintig jaar”",
    sub: "Filterwissel · tijdsdruk · vaste gewoontes",
    role: "monteur",
    icon: "settings",
    intro:
      "Nog 35 minuten tot een schip moet laden. Een filter zit dicht. Het isolatieplan eist een fysieke onderbreking in de leiding. De ervaren monteur werkt al twintig jaar met twee dichte afsluiters en een open afvoer. “Nooit iets gebeurd. De chef is al naar huis.”",
    discussion:
      "Speel het gesprek met de oudste monteur. Hoe gebruik je zijn ervaring zonder de afwijking stilzwijgend te accepteren? Welke tijdwinst kun je vóór de volgende scheepslading organiseren?",
    questions: [
      {
        q: "Je bent de tweede monteur. Welke afspraak maak je vóór het openen?",
        a: [
          "Ik vraag een tweede operator de afsluiters te controleren en de afvoer te blijven bewaken.",
          "Ik houd het filter dicht en vraag de wachtchef de geplande scheiding te laten regelen.",
          "Ik laat de voorman de alternatieve methode bij de laatste werkplekcontrole vastleggen.",
        ],
        c: 1,
        why: "Twee controles maken van afsluiters nog geen fysieke onderbreking. Een LMRA geeft geen toestemming om de eis te veranderen. Benoem wat ontbreekt en laat de installatie volgens het geldige plan veiligstellen.",
      },
      {
        q: "De juiste blindflens is pas over een uur beschikbaar. Wat kan de planning nu wél doen?",
        a: [
          "Dezelfde werkvergunning gebruiken om alvast aan het parallelle reservefilter te beginnen.",
          "Het losnemen als voorbereiding boeken en het openen uitstellen tot de flens er is.",
          "Materiaal laten halen en apart laten beoordelen welk ander werk veilig door kan gaan.",
        ],
        c: 2,
        why: "De grens wordt bepaald door wat je fysiek doet. Ook losnemen kan de afdichting verstoren. Een reservefilter heeft eigen bronnen en werkgrenzen. Tijd winnen kan met logistiek en onafhankelijk beoordeeld werk.",
      },
      {
        q: "De wachtchef vindt een goedgekeurd alternatief voor het identieke filter op lijn 2. Wat is doorslaggevend?",
        a: [
          "Of de bevoegde beoordelaar het voor deze lijn en taak heeft getoetst en goedgekeurd.",
          "Of de typenummers, druk en het leidingwerk van beide filters met elkaar overeenkomen.",
          "Of beide ploegen de werkwijze kennen en de vergunninghouder de wijziging op de werkbon parafeert.",
        ],
        c: 0,
        why: "Zelfde filter, andere aansluitingen of ander product. Alleen de lokale wijzigingsprocedure kan een alternatief voor déze taak toestaan. Tot die tijd blijft het geldige plan van kracht.",
      },
      {
        q: "Na de klus blijkt dat de hele ploeg vaak afwijkt. Wat bespreek je in het werkoverleg?",
        a: [
          "Laat alle monteurs de instructie opnieuw tekenen en sluit de melding na het werkoverleg.",
          "Meld de afwijking en zoek met de ploeg uit waarom het juiste materiaal zo vaak ontbreekt.",
          "Neem de gebruikelijke aanpak als tijdelijke werkinstructie op tot de eerstvolgende stop.",
        ],
        c: 1,
        why: "Melden maakt het patroon zichtbaar. Onderzoek ook voorraad, bereikbaarheid en de druk van het vaarschema. Laat verbeteringen formeel beoordelen en controleer bij de volgende klus of ze werken.",
      },
    ],
    advanced: true,
  },
  {
    code: "P-305",
    title: "Productie wil de reservepomp starten",
    sub: "Gedeelde persleiding · panel en veld · twee vergunningen",
    role: "operator",
    icon: "gauge",
    intro:
      "Pomp A ligt open. Pomp B voedt dezelfde persleiding. De tank loopt vol en over 18 minuten moet de aanvoer omlaag. De technische dienst rekent op een drukloze leiding. De paneeloperator ziet op het scherm een gesloten klep tussen A en B.",
    discussion:
      "Verdeel de rollen tussen paneel, veld en technische dienst. Wie bewaakt intussen het tankniveau? Wat meld je aan de verlader als het bewijs voor een veilige start te laat komt?",
    questions: [
      {
        q: "Je bent paneeloperator. Welk bericht geef je aan de wachtchef?",
        a: [
          "Ik houd B uit, laat de isolatiegrens toetsen en bewaak het niveau volgens de bedrijfsinstructie.",
          "Ik vraag een veldcontrole van de klepstand en start B op laag debiet zodra de veldoperator de stand bevestigt.",
          "Ik vraag de monteur afstand te nemen en gebruik de eerste drukopbouw als controle op lekkage langs de afsluiter.",
        ],
        c: 0,
        why: "Een dichtmelding toont de stand, niet de dichtheid. Een open pomp gebruiken als lektest kan mensen blootstellen. Laat tegelijk de aanvoer en het niveau beheersen volgens de lokale instructie.",
      },
      {
        q: "De lijst van A noemt een blindflens. Buiten zit die één aftakking verder. Welke informatie heb je nu nodig?",
        a: [
          "Het certificaat van de blindflens en de laatste inspectiedatum van de terugslagklep.",
          "De werkelijke route van B naar A, inclusief die aftakking en de positie van elke scheiding.",
          "De gemeten druk bij A en de registratie van de laatste geslaagde start van reservepomp B.",
        ],
        c: 1,
        why: "Een geschikte blindflens op de verkeerde plaats kan een route openlaten. Houd de betrokken werkzaamheden stil en laat veld en controlekamer de afwijking oplossen en de scheidingen verifiëren.",
      },
      {
        q: "De grens van A is hersteld en geverifieerd. Een andere vergunning betreft een drukmeter op de gezamenlijke leiding. Wie betrek je vóór een startbesluit?",
        a: [
          "Laat de houder van de pompvergunning bevestigen dat de meter buiten zijn eigen werkgebied valt.",
          "Laat de paneeloperator de instrumentploeg informeren zodra de leiding weer op bedrijfsdruk komt.",
          "Laat de bevoegde coördinator beide vergunningen met de betrokken ploegen toetsen op de drukwijziging.",
        ],
        c: 2,
        why: "Een veilige grens voor A zegt niets over de aansluiting van de meter. De drukwijziging kan de tweede ploeg raken. Stem beide werkplekken af vóór vrijgave.",
      },
      {
        q: "Er is nog geen akkoord voor B. De grens voor ingrijpen bij hoog niveau nadert. Welke afspraak helpt beide teams?",
        a: [
          "Vraag de verlader het debiet gelijk te houden tot de instrumentploeg de vergunning inlevert.",
          "Laat de pompploeg alvast akkoord geven voor starten zodra het hoogalarm binnenkomt.",
          "Laat de wachtchef de aanvoer volgens plan beperken en geef een nieuw beslismoment door.",
        ],
        c: 2,
        why: "Ook overvullen is gevaarlijk. Gebruik tijdig de voorgeschreven procesmaatregelen en escalatie. Een alarm of planningsafspraak is geen toestemming om een onbeoordeelde pomp te starten.",
      },
    ],
    advanced: true,
  },
  {
    code: "V-401",
    title: "Een kijkklus wordt sleutelwerk",
    sub: "Vat · wijziging van de taak · TRA en werkvergunning",
    role: "voorbereider",
    icon: "clipboard",
    intro:
      "De vergunning geldt voor uitwendige inspectie van een vat. Een monteur ziet lekkage bij een flens en wil de pakking meteen vervangen. De steiger gaat vanmiddag weg. Er loopt ook een spoelopdracht van een andere ploeg.",
    discussion:
      "Je mag de steiger één uur langer houden. Welke feiten vraag je in dat uur op, wie moet er buiten bij zijn en wanneer besluit je dat de reparatie niet meer past?",
    questions: [
      {
        q: "De lekkage is gemeld en iedereen staat veilig. Wat leg je als werkvoorbereider als eerste voor?",
        a: [
          "De taak aanpassen, risico’s en isolatie opnieuw laten beoordelen en toestemming regelen.",
          "Een extra werkregel op de inspectiebon met een verwijzing naar de LMRA van de monteur.",
          "Een verlenging van de inspectievergunning met extra toezicht door de leidinggevende operator.",
        ],
        c: 0,
        why: "De inspectie bracht niemand in contact met de inhoud. Bij het verbreken van de flens kan product vrijkomen. Laat de lekkage volgens de lokale regels beheersen. Een langere looptijd dekt de reparatie niet.",
      },
      {
        q: "In de taakrisicoanalyse (TRA) staat “vat leeg”. Wat wil je als beoordelaar vóór goedkeuring zien?",
        a: [
          "Een recente uitdraai van de niveautrend met het tijdstip waarop de operator het vat leeg heeft gemeld.",
          "Per aansluiting het risico, de maatregel, wie die uitvoert en hoe de werking wordt aangetoond.",
          "Een ondertekende spoelbon met het totale waterverbruik en de eindtijd van de vorige spoeling.",
        ],
        c: 1,
        why: "Een leegmelding of spoelbon is nuttige informatie. Resten in lage delen, damp en nieuwe toevoer via spoelleidingen vragen elk een aantoonbare maatregel.",
      },
      {
        q: "De spoelploeg gebruikt een gedeelde retour. Hun vergunning staat op pauze. Wat ontbreekt nog?",
        a: [
          "Een bevestiging van de spoelploeg dat zij de pomp pas na jouw afmelding weer bedienen.",
          "Afstemming van beide plannen en een geborgde scheiding tegen terugstroming via de retour.",
          "Een aangepast tijdschema voor de spoelopdracht zodat beide klussen na elkaar zijn ingepland.",
        ],
        c: 1,
        why: "Een planningspauze sluit geen leiding af. Ook zonder draaiende pomp kan vloeistof terugstromen. Laat de werkgrenzen en voorwaarden voor hervatting in beide vergunningen verwerken.",
      },
      {
        q: "De nieuwe vergunning is klaar. Bij de LMRA blijkt de vluchtroute versperd door steigerbouwers. Wat doe je?",
        a: [
          "Houd de start tegen en laat de veilige toegang en vluchtroute herstellen en controleren.",
          "Vraag de steigerploeg te stoppen met hijsen en laat een collega de versperde doorgang bewaken.",
          "Spreek af dat de steigerploeg de doorgang bij een ontruimingsalarm onmiddellijk zal vrijmaken.",
        ],
        c: 0,
        why: "Een vluchtweg moet direct bruikbaar zijn. Stem het gelijktijdige werk opnieuw af en controleer ter plaatse of de voorwaarden van de vergunning nog kloppen.",
      },
    ],
    advanced: true,
  },
  {
    code: "XV-512",
    title: "Nog één slag voor de proef",
    sub: "Regelklep · test onder energie · overdracht",
    role: "leiding",
    icon: "users",
    intro:
      "Een regelklep is gereviseerd. De instrumenttechnicus wil de slag testen met perslucht. De procesleiding blijft geïsoleerd. De technische dienst werkt nog aan de koppeling. Productie wil de installatie voor de nachtdienst terug.",
    discussion:
      "Waar eindigt de test en waar begint onderhoud opnieuw? Laat de testleider en vergunninghouder ieder in eigen woorden de toestand van de klep en de werkvergunning beschrijven.",
    questions: [
      {
        q: "De technicus vraagt om één korte slag. Wat stel je als ploegleider voor?",
        a: [
          "Laat de paneeloperator de klep lokaal vrijgeven zodra de monteur zijn gereedschap heeft opgeruimd.",
          "Laat de technicus de slag beperken en de monteur via de portofoon toestemming geven.",
          "Laat de bevoegde testleider de gevarenzone vrijmaken en de grenzen van de test vastleggen.",
        ],
        c: 2,
        why: "Ook een korte slag kan iemand beknellen. Onderbreek het betrokken werk. Laat mensen en materiaal uit de gevarenzone halen, stem vergunningen af en volg de aparte testprocedure met bevoegde vrijgave.",
      },
      {
        q: "Twee ploegen delen de slotkast. Alleen de lucht is nodig. Wat moet vóór het wijzigen van de borging vaststaan?",
        a: [
          "Welke isolaties blijven, wie er risico loopt en hoe je samen veilig overgaat naar de testfase.",
          "Welke ploeg als laatste een slot plaatste en welke voorman de sleutel van de persluchtkast beheert.",
          "Welke instrumenttechnicus de test uitvoert en op welk tijdstip de perslucht weer wordt afgesloten.",
        ],
        c: 0,
        why: "Een slotkast kan meer werk beschermen dan je ziet. Controleer alle gekoppelde taken en personen. Laat de bevoegden uitsluitend de bedoelde energie volgens de testprocedure vrijgeven.",
      },
      {
        q: "Tijdens de proef klemt de koppeling. De monteur wil bijstellen. Wanneer kan dat?",
        a: [
          "Na het vasthouden van de klepstand op het paneel en toestemming van de testleider.",
          "Als de proef is gestopt en de klep opnieuw is geborgd, gecontroleerd en vrijgegeven.",
          "Na het afmelden van de test en een nulmelding van de plaatselijke luchtdrukmeter.",
        ],
        c: 1,
        why: "De testfase dekt geen onderhoud. Ook bij nul luchtdruk kan een veer bewegen. Herstel de persoonlijke borging en controleer alle energiebronnen voordat het werk hervat.",
      },
      {
        q: "De herhaalde proef slaagt. De nachtdienst neemt over terwijl de procesisolatie nog aanwezig is. Wat draag je over?",
        a: [
          "Meld de klep bedrijfsklaar en voeg het ondertekende proefrapport toe aan het ploegboek.",
          "Geef het testverslag aan de nachtdienst en laat de dagploeg de onderhoudsbon afsluiten.",
          "Leg vast wat is getest, welke isolaties blijven en wie nog moet vrijgeven. Check dit samen.",
        ],
        c: 2,
        why: "Een geslaagde slagtest bewijst alleen de geteste functie. Benoem wie nog aan het werk is en welke scheidingen blijven staan. Herstart vereist eigen controles en vrijgave.",
      },
    ],
    advanced: true,
  },
];
const exam = [
  {
    text: "Een menger staat stil. De paneeloperator heeft het programma gepauzeerd. Een reiniger moet binnen het bereik van de bladen komen. Wat is de volgende stap?",
    options: [
      "Laat de reiniger de bedieningssleutel meenemen en de deurbeveiliging testen.",
      "Laat de operator de automatische cyclus blokkeren en de stopstand op het paneel bevestigen.",
      "Laat vóór toegang de relevante energiebronnen scheiden, borgen en controleren.",
      "Laat een tweede operator de programmastand bewaken tot de reiniger zich afmeldt.",
    ],
    correct: 2,
    why: "Een pauze of vergrendelde besturing kan nog energie toelaten. Ook nalopen en opgeslagen energie tellen mee. Controleer daarnaast alle toegangsvoorwaarden voor de reiniging.",
    module: 0,
    critical: true,
  },
  {
    text: "Een stilstaande schroef onder een volle silo moet open. Wat kan na elektrische scheiding nog beweging veroorzaken?",
    options: [
      "Product dat door zijn eigen gewicht vanuit de silo op de schroef drukt.",
      "Een nieuw startcommando dat de paneeloperator naar de gescheiden motor stuurt.",
      "De timer die na afloop van het programma de aandrijving opnieuw aanstuurt.",
      "Een automatische reset van de motorstoring in de centrale besturing.",
    ],
    correct: 0,
    why: "Een gescheiden voeding stopt de elektrische aandrijving. Zwaartekracht en verschuivend materiaal kunnen de schroef nog belasten.",
    module: 1,
    critical: false,
  },
  {
    text: "De vergunning geldt voor het kalibreren van een drukmeter op zijn plaats. De aansluiting blijkt verstopt en moet los. Wat doe je?",
    options: [
      "Laat de monteur het losnemen als extra stap op de oorspronkelijke werkbon zetten.",
      "Vraag de wachtchef de bestaande kalibratievergunning een uur te verlengen.",
      "Neem de extra blootstelling op in de LMRA en laat beide uitvoerders tekenen.",
      "Leg het werk stil en laat taak, risico’s en toestemming opnieuw beoordelen.",
    ],
    correct: 3,
    why: "Losnemen kan de procesgrens openen. Dat vraagt om beoordeling van de gewijzigde taak en isolatie, ook als het instrument hetzelfde blijft.",
    module: 2,
    critical: false,
  },
  {
    text: "Je ziet twee gelijke scheiders naast elkaar. Op het slotlabel staat het juiste pompnummer. Wat bewijst dat label?",
    options: [
      "Het bevestigt dat de juiste motorvoeding is onderbroken.",
      "Het geeft aan voor welke pomp de vergrendeling is bedoeld.",
      "Het toont dat de monteur de spanning heeft gemeten.",
      "Het bevestigt dat de werkvergunning nog geldig is.",
    ],
    correct: 1,
    why: "Een label geeft informatie. De koppeling met de juiste installatie en de werking van de scheiding moeten apart zijn gecontroleerd.",
    module: 3,
    critical: false,
  },
  {
    text: "Een hefplatform moet omhoog blijven voor inspectie eronder. De hydrauliek is uitgeschakeld. Welke maatregel beheerst het valgevaar?",
    options: [
      "De druk laten bewaken met een tweede meetinstrument bij de cilinder.",
      "De last met de voorgeschreven mechanische voorziening laten borgen.",
      "De bedieningskast vergrendelen met het hefplatform in de hoogste stand.",
      "De hydraulische houdklep vooraf door een specialist laten controleren.",
    ],
    correct: 1,
    why: "Een controle of meting draagt het platform niet. Bij drukverlies moet een geschikte borging de last veilig kunnen houden. Beheers ook de overige restenergie.",
    module: 4,
    critical: false,
  },
  {
    text: "Een ventilator start niet bij de proef. Er stond al een storing in het startcircuit. Welke conclusie trek je?",
    options: [
      "De proef is geldig zodra ook de tweede bedienpost geen beweging geeft.",
      "De scheiding is bewezen als de stroomtrend tijdens de proef nul blijft.",
      "De storing kan de proef vertekenen. Laat de scheiding per bron aantonen.",
      "De storingsmelding telt als extra bevestiging dat de voeding weg is.",
    ],
    correct: 2,
    why: "Een defect kan een start verhinderen terwijl er spanning aanwezig is. Laat een bevoegde medewerker de vereiste verificatie uitvoeren.",
    module: 5,
    critical: true,
  },
  {
    text: "Een ingehuurde lasser komt na de overdracht. Hier plaatst iedere uitvoerder een eigen slot op de groepsslotkast. Wanneer mag hij aansluiten bij het werk?",
    options: [
      "Na instructie, controle van de werkgrens, eigen borging en werkvrijgave.",
      "Na de instructie en controle van de sloten die zijn ploeg al heeft geplaatst.",
      "Na bijschrijving op de vergunning en bevestiging door de vertrekkende voorman.",
      "Na de overdracht van het persoonlijke slot van de lasser die hij vervangt.",
    ],
    correct: 0,
    why: "De lasser moet zelf beschermd zijn binnen de geldende groepsprocedure. Een naam op een lijst of het slot van een ander vervangt zijn eigen borging niet.",
    module: 6,
    critical: true,
  },
  {
    text: "De laatste monteur is klaar. Een steiger raakt nog de draaicirkel van een ventilator. Wat spreek je af?",
    options: [
      "Laat de ventilator eerst op laag toerental proefdraaien met een wacht.",
      "Laat de steiger afkeuren voor gebruik en meld de ventilator bedrijfsklaar.",
      "Laat de steigerploeg afmelden en draag de installatie over aan productie.",
      "Houd de herstart tegen tot de zone vrij is en de vrijgave is afgerond.",
    ],
    correct: 3,
    why: "Ook achtergebleven materiaal kan bij herstart gevaar veroorzaken. Controleer de vrije ruimte fysiek en stem af met alle betrokkenen.",
    module: 7,
    critical: false,
  },
  {
    text: "Een stilgezette roerketel heeft ook stoomverwarming. Welke energie neem je mee?",
    options: [
      "Elektriciteit, beweging, stoomdruk, warmte, product en overige gekoppelde bronnen volgens het plan.",
      "Motorvoeding, roerwerk en product. De stoommantel valt onder de vergunning van de ketelploeg.",
      "Motor en stoomtoevoer. Het vat is afgemeld en de productpomp staat in de lokale stopstand.",
      "Stoomdruk, temperatuur en product. Het stilstaande roerwerk is al op het paneel afgemeld.",
    ],
    correct: 0,
    why: "De werkgrens bepaalt alle relevante energiebronnen. Alleen de meest zichtbare bron controleren is onvoldoende.",
    module: 1,
  },
  {
    text: "Wat doe je na een veilige functionele startpoging bij Try Out?",
    options: [
      "De lokale keuzeschakelaar in de stand voor de startproef laten staan.",
      "Het startverzoek laten staan voor controle bij de herstart.",
      "De bediening terugzetten naar uit of neutraal volgens procedure.",
      "De bediening teruggeven aan het automatische startprogramma.",
    ],
    correct: 2,
    why: "Terugzetten voorkomt een onbedoeld startcommando bij later herstellen van de energie.",
    module: 5,
  },
  {
    text: "Tijdens onderhoud komt er opnieuw druk in een eerder drukloos gemaakt deel. Wat doe je?",
    options: [
      "De klus pauzeren en na een stabiele nulmeting weer verdergaan.",
      "Stoppen, veilig afstand nemen en de veiligstelling laten herbeoordelen.",
      "De actuele trend en de veldmeter vergelijken voordat je de klus stillegt.",
      "De monteur bij het meetpunt laten wachten op de instrumentdienst.",
    ],
    correct: 1,
    why: "Neem veilig afstand, waarschuw de betrokkenen en meld de afwijking. De oorzaak moet beheerst zijn en de veilige toestand opnieuw geverifieerd voordat het werk verder kan.",
    module: 4,
    critical: true,
  },
  {
    text: "Wat is de functie van een persoonlijke vergrendeling op een groepsslotkast?",
    options: [
      "De geldigheid van de vergunning voor de ploeg bevestigen.",
      "De uitgevoerde isolatiecontrole namens de hele ploeg aftekenen.",
      "De sleuteloverdracht tussen twee opeenvolgende ploegen regelen.",
      "Zorgen dat je zelf beschermd blijft binnen de groepsprocedure.",
    ],
    correct: 3,
    why: "Het groepssysteem moet iedere deelnemer beschermen tegen het opheffen van de isolatie terwijl die nog werkt.",
    module: 6,
  },
  {
    text: "Er moet tijdelijk spanning op de installatie voor een functietest. Wat is juist?",
    options: [
      "De test opnemen in de lopende onderhoudsbon en na afloop verder werken zodra het paneel weer op uit staat.",
      "De tester de bediening laten overnemen en de oorspronkelijke vrijgave na zijn afmelding hervatten.",
      "De aparte testprocedure volgen. Vóór voortzetting van onderhoud opnieuw veiligstellen en verifiëren.",
      "De ploeg afstand laten nemen en na de test de oude verificatie gebruiken voor het resterende werk.",
    ],
    correct: 2,
    why: "Testen met energie vraagt een gecontroleerde overgang. Voor verder onderhoud moet de bescherming opnieuw volledig aanwezig zijn.",
    module: 7,
  },
  {
    text: "Wat bepaalt of één gesloten afsluiter voor deze klus voldoende procesisolatie is?",
    options: [
      "De lekdichtheidsklasse van de afsluiter en het meest recente inspectierapport.",
      "De geregistreerde drukval over de afsluiter tijdens de laatste onderhoudsstop.",
      "De standmelding op het scherm en de bevestiging door twee veldoperators.",
      "De goedgekeurde risicoanalyse, taak en installatiegebonden isolatieprocedure.",
    ],
    correct: 3,
    why: "Bij bepaalde gevaren is bijvoorbeeld positieve fysieke scheiding vereist. Kies de methode niet op gemak.",
    module: 3,
  },
  {
    text: "Je ziet een onbekende leiding binnen de werkgrens. Wat is de juiste reactie?",
    options: [
      "De leiding als reserve opnemen op basis van de vorige werkbon.",
      "Stoppen en de functie en mogelijke energietoevoer laten vaststellen.",
      "De stand laten bewaken tot de tekenkamer de functie bevestigt.",
      "De actuele druktrend als bewijs voor een ongebruikte leiding nemen.",
    ],
    correct: 1,
    why: "Een onbekende verbinding kan de isolatiegrens doorbreken. Eerst duidelijkheid, dan pas verder.",
    module: 2,
  },
  {
    text: "Een collega vraagt jouw persoonlijke sleutel om alvast op te starten. Wat doe je?",
    options: [
      "Niet delen. Je eigen bescherming en de formele vrijgaveprocedure volgen.",
      "De sleutel via de voorman overdragen met een ondertekende afmelding.",
      "De sleutel in de wachtkamer achterlaten voor de laatste monteur van de ploeg.",
      "De sleutel aan de vergunninghouder geven na de gezamenlijke eindronde.",
    ],
    correct: 0,
    why: "De sleutel van een persoonlijk veiligheidsslot blijft onder eigen beheer. Opstarten volgt de afgesproken vrijgave.",
    module: 3,
  },
];
