/* =========================================================
   DATA 4 – dialogy a nepravidelné množné číslo
   ========================================================= */

/* Dialog: řádky [mluvčí, norsky, česky], otázky [otázka, správně, špatně, špatně, špatně] */
const DIALOGS = [
  {
    id: "hilsen", icon: "👋", week: 1, title: "Těší mě!", no: "Hyggelig å treffe deg",
    setting: "Anna se na večírku seznamuje s Larsem.",
    lines: [
      ["Lars", "Hei! Jeg heter Lars. Hva heter du?", "Ahoj! Jmenuju se Lars. Jak se jmenuješ ty?"],
      ["Anna", "Hei, Lars! Jeg heter Anna.", "Ahoj, Larsi! Jmenuju se Anna."],
      ["Lars", "Hyggelig! Hvor kommer du fra?", "Těší mě! Odkud jsi?"],
      ["Anna", "Jeg kommer fra Tsjekkia, fra Brno.", "Jsem z Česka, z Brna."],
      ["Lars", "Så spennende! Hvor lenge har du bodd i Norge?", "To je zajímavé! Jak dlouho bydlíš v Norsku?"],
      ["Anna", "Bare i tre måneder. Jeg lærer norsk.", "Jen tři měsíce. Učím se norsky."],
      ["Lars", "Du snakker veldig bra!", "Mluvíš moc dobře!"],
      ["Anna", "Takk, men jeg snakker bare litt.", "Díky, ale mluvím jen trochu."],
      ["Lars", "Hva jobber du med?", "Co děláš za práci?"],
      ["Anna", "Jeg er sykepleier. Og du?", "Jsem zdravotní sestra. A ty?"],
      ["Lars", "Jeg er lærer. Velkommen til Norge!", "Jsem učitel. Vítej v Norsku!"]
    ],
    questions: [
      ["Odkud je Anna?", "z Brna", "z Prahy", "z Osla", "ze Slovenska"],
      ["Jak dlouho bydlí v Norsku?", "tři měsíce", "tři roky", "tři týdny", "rok"],
      ["Co dělá Lars?", "je učitel", "je zdravotník", "je kuchař", "je řidič"]
    ]
  },
  {
    id: "kafe", icon: "☕", week: 3, title: "V kavárně", no: "På kafé",
    setting: "Anna si objednává v kavárně v Oslu.",
    lines: [
      ["Servitør", "Hei! Hva skal det være?", "Dobrý den! Co to bude?"],
      ["Anna", "Hei! Jeg tar en kaffe og en kanelbolle, takk.", "Dobrý den! Dám si kávu a skořicového šneka, díky."],
      ["Servitør", "Vil du ha melk i kaffen?", "Chcete do kávy mléko?"],
      ["Anna", "Nei takk, svart.", "Ne, díky, černou."],
      ["Servitør", "Skal du spise her eller ta med?", "Budete to jíst tady, nebo s sebou?"],
      ["Anna", "Her, takk. Hva blir det?", "Tady, díky. Kolik to bude?"],
      ["Servitør", "Det blir åtti kroner.", "Bude to osmdesát korun."],
      ["Anna", "Kan jeg betale med kort?", "Můžu platit kartou?"],
      ["Servitør", "Ja, selvfølgelig. Vær så god!", "Ano, samozřejmě. Prosím!"],
      ["Anna", "Tusen takk!", "Moc děkuju!"]
    ],
    questions: [
      ["Co si Anna objedná?", "kávu a skořicového šneka", "čaj a vafli", "kávu s mlékem a dort", "pivo"],
      ["Kolik zaplatí?", "80 korun", "18 korun", "800 korun", "100 korun"],
      ["Kde bude jíst?", "v kavárně", "doma", "v práci", "v autě"]
    ]
  },
  {
    id: "butikk", icon: "🛒", week: 3, title: "V obchodě", no: "I butikken",
    setting: "Anna nakupuje v supermarketu.",
    lines: [
      ["Anna", "Unnskyld, hvor finner jeg melk?", "Promiňte, kde najdu mléko?"],
      ["Ansatt", "Melka står der borte, ved siden av osten.", "Mléko je támhle, vedle sýra."],
      ["Anna", "Takk! Og har dere glutenfritt brød?", "Díky! A máte bezlepkový chleba?"],
      ["Ansatt", "Ja, i hylla ved kassa.", "Ano, v regálu u pokladny."],
      ["Kasserer", "Hei! Trenger du pose?", "Dobrý den! Potřebujete tašku?"],
      ["Anna", "Ja, takk.", "Ano, prosím."],
      ["Kasserer", "Det blir hundre og tjue kroner. Har du medlemskort?", "Bude to sto dvacet korun. Máte věrnostní kartu?"],
      ["Anna", "Nei, det har jeg ikke.", "Ne, nemám."],
      ["Kasserer", "Greit. Vil du ha kvitteringen?", "Dobře. Chcete účtenku?"],
      ["Anna", "Nei takk. Ha en fin dag!", "Ne, díky. Hezký den!"],
      ["Kasserer", "Takk, i like måte!", "Díky, nápodobně!"]
    ],
    questions: [
      ["Kde je mléko?", "vedle sýra", "u pokladny", "u chleba", "venku"],
      ["Kolik Anna zaplatí?", "120 korun", "112 korun", "200 korun", "20 korun"],
      ["Co znamená „i like måte“?", "nápodobně", "na shledanou", "bez účtenky", "platím kartou"]
    ]
  },
  {
    id: "leilighet", icon: "🏠", week: 4, title: "Nový byt", no: "Ny leilighet",
    setting: "Anna vypráví kamarádovi Olovi o svém novém bytě.",
    lines: [
      ["Ola", "Gratulerer med ny leilighet! Hvordan er den?", "Gratuluju k novému bytu! Jaký je?"],
      ["Anna", "Takk! Den er ikke så stor, men veldig koselig.", "Díky! Není moc velký, ale je moc útulný."],
      ["Ola", "Hvor mange rom har den?", "Kolik má pokojů?"],
      ["Anna", "Den har ett soverom, ei stue og et lite kjøkken.", "Má jednu ložnici, obývák a malou kuchyň."],
      ["Ola", "Har du balkong?", "Máš balkon?"],
      ["Anna", "Ja, og jeg kan se fjorden derfra!", "Ano, a vidím z něj na fjord!"],
      ["Ola", "Så heldig du er! Er husleia høy?", "Ty máš ale štěstí! Je nájem vysoký?"],
      ["Anna", "Ja, den er ganske dyr. Men naboene er hyggelige.", "Ano, je dost drahý. Ale sousedi jsou milí."],
      ["Ola", "Når skal du ha innflyttingsfest?", "Kdy budeš mít kolaudačku?"],
      ["Anna", "Neste lørdag. Du er hjertelig velkommen!", "Příští sobotu. Jsi srdečně zván!"]
    ],
    questions: [
      ["Jaký je Annin byt?", "malý, ale útulný", "velký a moderní", "tmavý a studený", "starý a levný"],
      ["Co Anna vidí z balkonu?", "fjord", "hory", "park", "nádraží"],
      ["Kdy bude kolaudačka?", "příští sobotu", "dnes večer", "v neděli", "za měsíc"]
    ]
  },
  {
    id: "helg", icon: "🎿", week: 6, title: "Plány na víkend", no: "Helgeplaner",
    setting: "Ola zve Annu na chatu.",
    lines: [
      ["Ola", "Hei, Anna! Har du planer for helga?", "Ahoj, Anno! Máš plány na víkend?"],
      ["Anna", "Nei, ikke egentlig. Hvorfor det?", "Ne, vlastně ne. Proč?"],
      ["Ola", "Vi skal på hytta på lørdag. Vil du bli med?", "V sobotu jedeme na chatu. Chceš jet s námi?"],
      ["Anna", "Ja, gjerne! Hvor ligger hytta?", "Jo, ráda! Kde je ta chata?"],
      ["Ola", "På fjellet, to timer fra Oslo. Vi kan gå på ski.", "Na horách, dvě hodiny od Osla. Můžeme jít lyžovat."],
      ["Anna", "Jeg har aldri gått på langrenn!", "Nikdy jsem nejela na běžkách!"],
      ["Ola", "Det går fint, jeg skal lære deg. Det er lett.", "To nevadí, naučím tě to. Je to snadné."],
      ["Anna", "Hva må jeg ta med?", "Co si musím vzít?"],
      ["Ola", "Varme klær, lue og votter. Og godt humør!", "Teplé oblečení, čepici a palčáky. A dobrou náladu!"],
      ["Anna", "Jeg gleder meg!", "Těším se!"]
    ],
    questions: [
      ["Kam pojedou?", "na chatu na horách", "k moři", "do Bergenu", "do kina"],
      ["Kdy?", "v sobotu", "v pátek", "v neděli", "zítra"],
      ["Co si má Anna vzít?", "teplé oblečení, čepici a palčáky", "plavky", "jídlo na celý týden", "nic"]
    ]
  },
  {
    id: "tog", icon: "🚆", week: 8, title: "Na nádraží", no: "På togstasjonen",
    setting: "Anna kupuje jízdenku z Osla do Bergenu.",
    lines: [
      ["Anna", "Hei! En billett til Bergen, takk.", "Dobrý den! Jednu jízdenku do Bergenu, prosím."],
      ["Billettselger", "Én vei eller tur-retur?", "Jedním směrem, nebo zpáteční?"],
      ["Anna", "Tur-retur, takk.", "Zpáteční, prosím."],
      ["Billettselger", "Når vil du reise?", "Kdy chcete jet?"],
      ["Anna", "I morgen tidlig. Når går toget?", "Zítra brzy ráno. Kdy jede vlak?"],
      ["Billettselger", "Det går klokka åtte, og du er i Bergen klokka tre.", "Jede v osm a v Bergenu jste ve tři."],
      ["Anna", "Sju timer! Det er en lang tur.", "Sedm hodin! To je dlouhá cesta."],
      ["Billettselger", "Ja, men det er den vakreste togturen i Norge.", "Ano, ale je to nejkrásnější cesta vlakem v Norsku."],
      ["Anna", "Så fint! Hvor mye koster det?", "Paráda! Kolik to stojí?"],
      ["Billettselger", "Åtte hundre kroner.", "Osm set korun."],
      ["Anna", "Her er kortet mitt.", "Tady je moje karta."]
    ],
    questions: [
      ["Kam Anna jede?", "do Bergenu", "do Osla", "do Trondheimu", "do Tromsø"],
      ["V kolik jede vlak?", "v osm", "ve tři", "v deset", "v sedm"],
      ["Jakou jízdenku kupuje?", "zpáteční", "jednosměrnou", "měsíční", "studentskou"]
    ]
  },
  {
    id: "hotell", icon: "🏨", week: 8, title: "V hotelu", no: "I resepsjonen",
    setting: "Anna přijíždí do hotelu v Bergenu.",
    lines: [
      ["Anna", "God kveld! Jeg har bestilt et rom. Navnet er Anna Nováková.", "Dobrý večer! Mám rezervovaný pokoj. Jmenuji se Anna Nováková."],
      ["Resepsjonist", "Velkommen! Et øyeblikk … Ja, et enkeltrom for to netter.", "Vítejte! Moment… Ano, jednolůžkový pokoj na dvě noci."],
      ["Anna", "Det stemmer. Er frokost inkludert?", "Přesně tak. Je v ceně snídaně?"],
      ["Resepsjonist", "Ja, frokosten serveres fra sju til ti i første etasje.", "Ano, snídaně se podává od sedmi do deseti v přízemí."],
      ["Anna", "Fint. Har dere wifi?", "Fajn. Máte wifi?"],
      ["Resepsjonist", "Ja, passordet står på kortet. Rommet ligger i tredje etasje.", "Ano, heslo je na kartě. Pokoj je ve druhém patře."],
      ["Anna", "Takk! Hvor er heisen?", "Díky! Kde je výtah?"],
      ["Resepsjonist", "Rett fram og til venstre. God natt!", "Rovně a doleva. Dobrou noc!"]
    ],
    questions: [
      ["Na kolik nocí je pokoj?", "na dvě", "na jednu", "na tři", "na týden"],
      ["Kdy je snídaně?", "od 7 do 10", "od 6 do 9", "od 8 do 11", "není v ceně"],
      ["Kde je výtah?", "rovně a doleva", "rovně a doprava", "v přízemí vzadu", "hotel nemá výtah"]
    ],
    note: "Pozor: norská „første etasje“ je české přízemí, „tredje etasje“ je naše 2. patro."
  },
  {
    id: "vaer", icon: "🌧️", week: 9, title: "Počasí", no: "Været",
    setting: "Anna mluví s kolegou v práci v Bergenu.",
    lines: [
      ["Anna", "For et vær! Det har regnet hele uka.", "To je počasí! Prší celý týden."],
      ["Kollega", "Ja, sånn er det i Bergen. Men i morgen skal det bli sol.", "Jo, tak to v Bergenu chodí. Ale zítra má být slunce."],
      ["Anna", "Virkelig? Hva sier værmeldingen?", "Vážně? Co říká předpověď?"],
      ["Kollega", "Yr sier tolv grader og sol hele dagen.", "Yr hlásí dvanáct stupňů a slunce celý den."],
      ["Anna", "Herlig! Da kan vi spise lunsj ute.", "Paráda! Tak můžeme obědvat venku."],
      ["Kollega", "God idé. Men ta med jakke, det kan bli kaldt.", "Dobrý nápad. Ale vezmi si bundu, může být zima."],
      ["Anna", "Jeg har lært det nå: Det finnes ikke dårlig vær …", "Už jsem to pochopila: neexistuje špatné počasí…"],
      ["Kollega", "… bare dårlige klær!", "…jen špatné oblečení!"]
    ],
    questions: [
      ["Jaké bylo počasí celý týden?", "pršelo", "sněžilo", "bylo slunečno", "byla mlha"],
      ["Kolik stupňů má být zítra?", "12", "2", "20", "−12"],
      ["Co chtějí zítra dělat?", "obědvat venku", "jít lyžovat", "zůstat doma", "jet do Osla"]
    ]
  },
  {
    id: "helga", icon: "🖼️", week: 10, title: "Co jsi dělala o víkendu?", no: "Hva gjorde du i helga?",
    setting: "Pondělní ráno v práci. Procvičuješ minulý čas.",
    lines: [
      ["Kollega", "God morgen! Hva gjorde du i helga?", "Dobré ráno! Co jsi dělala o víkendu?"],
      ["Anna", "Jeg var i Oslo og besøkte ei venninne.", "Byla jsem v Oslu a navštívila jsem kamarádku."],
      ["Kollega", "Så hyggelig! Hva gjorde dere?", "To je milé! Co jste dělaly?"],
      ["Anna", "Vi gikk på museum og spiste middag på en restaurant ved sjøen.", "Šly jsme do muzea a večeřely v restauraci u moře."],
      ["Kollega", "Hvilket museum?", "Do kterého muzea?"],
      ["Anna", "Munchmuseet. Jeg så «Skrik»!", "Do Munchova muzea. Viděla jsem Výkřik!"],
      ["Kollega", "Flott! Jeg har aldri vært der.", "Super! Já tam nikdy nebyl."],
      ["Anna", "Du må dra dit! Og du, hva gjorde du?", "Musíš tam zajít! A ty, co jsi dělal?"],
      ["Kollega", "Ikke så mye. Jeg slappet av og så på TV.", "Nic moc. Odpočíval jsem a koukal na televizi."]
    ],
    questions: [
      ["Koho Anna navštívila?", "kamarádku", "sestru", "mámu", "kolegu"],
      ["Jaký slavný obraz viděla?", "Výkřik", "Monu Lisu", "Slunečnice", "Hvězdnou noc"],
      ["Co dělal kolega?", "odpočíval a koukal na televizi", "byl v Oslu", "pracoval", "lyžoval"]
    ]
  },
  {
    id: "lege", icon: "🩺", week: 11, title: "U lékaře", no: "Hos legen",
    setting: "Anna je nachlazená a jde k doktorovi.",
    lines: [
      ["Lege", "Hei, Anna. Hva kan jeg hjelpe deg med?", "Dobrý den, Anno. S čím vám můžu pomoct?"],
      ["Anna", "Jeg har vondt i halsen og hodet.", "Bolí mě v krku a hlava."],
      ["Lege", "Hvor lenge har du hatt det sånn?", "Jak dlouho to tak máte?"],
      ["Anna", "I tre dager. Og i går hadde jeg feber.", "Tři dny. A včera jsem měla horečku."],
      ["Lege", "Har du hoste?", "Máte kašel?"],
      ["Anna", "Ja, litt.", "Ano, trochu."],
      ["Lege", "Du er nok forkjølet. Drikk mye vann og hvil deg.", "Jste asi nachlazená. Pijte hodně vody a odpočívejte."],
      ["Anna", "Trenger jeg medisin?", "Potřebuju nějaký lék?"],
      ["Lege", "Du kan kjøpe noe mot vondt i halsen på apoteket.", "V lékárně si můžete koupit něco na bolest v krku."],
      ["Anna", "Må jeg være hjemme fra jobben?", "Musím zůstat doma z práce?"],
      ["Lege", "Ja, bli hjemme et par dager. God bedring!", "Ano, zůstaňte pár dní doma. Brzy se uzdravte!"]
    ],
    questions: [
      ["Co Annu bolí?", "krk a hlava", "břicho", "záda", "zub"],
      ["Jak dlouho je nemocná?", "tři dny", "tři týdny", "jeden den", "týden"],
      ["Co jí lékař doporučí?", "hodně pít a odpočívat", "jít do práce", "sportovat", "nic nejíst"]
    ]
  },
  {
    id: "telefon", icon: "📞", week: 11, title: "Domluva po telefonu", no: "Skal vi gå på kino?",
    setting: "Anna volá kamarádce Kari.",
    lines: [
      ["Anna", "Hei, det er Anna. Snakker jeg med Kari?", "Ahoj, tady Anna. Mluvím s Kari?"],
      ["Kari", "Ja, hei Anna! Hvordan går det?", "Jo, ahoj Anno! Jak se máš?"],
      ["Anna", "Bare bra! Har du lyst til å gå på kino i kveld?", "Dobře! Nechceš jít dneska večer do kina?"],
      ["Kari", "I kveld kan jeg dessverre ikke. Jeg må jobbe sent.", "Dneska bohužel nemůžu. Musím pracovat dlouho."],
      ["Anna", "Så synd. Passer det i morgen?", "To je škoda. Hodí se ti zítra?"],
      ["Kari", "Ja, i morgen passer fint. Når begynner filmen?", "Jo, zítra se mi hodí. V kolik začíná film?"],
      ["Anna", "Klokka halv åtte.", "V půl osmé."],
      ["Kari", "Skal vi møtes utenfor kinoen klokka sju?", "Sejdeme se v sedm před kinem?"],
      ["Anna", "Perfekt! Vi snakkes!", "Perfektní! Uslyšíme se!"],
      ["Kari", "Ha det!", "Čau!"]
    ],
    questions: [
      ["Proč Kari dnes nemůže?", "musí dlouho pracovat", "je nemocná", "nemá peníze", "odjíždí"],
      ["V kolik začíná film?", "v 19:30", "v 8:30", "v 7:00", "v 18:30"],
      ["Kde se sejdou?", "před kinem", "u Anny doma", "v kavárně", "na nádraží"]
    ],
    note: "„halv åtte“ = půl osmé (7:30) – stejně jako v češtině!"
  },
  {
    id: "mai", icon: "🇳🇴", week: 12, title: "17. května", no: "Syttende mai",
    setting: "Ola vysvětluje Anně norský státní svátek.",
    lines: [
      ["Anna", "Hva skjer på syttende mai?", "Co se děje 17. května?"],
      ["Ola", "Det er nasjonaldagen vår! Barna går i tog med flagg.", "To je náš státní svátek! Děti chodí v průvodu s vlajkami."],
      ["Anna", "Går alle i bunad?", "Chodí všichni v kroji?"],
      ["Ola", "Mange gjør det. Bunad er norske festklær.", "Hodně lidí ano. Bunad je norský sváteční kroj."],
      ["Anna", "Hva spiser dere?", "Co jíte?"],
      ["Ola", "Pølser, is og kake – og masse is!", "Párky, zmrzlinu a dort – a spoustu zmrzliny!"],
      ["Anna", "Og hva roper alle?", "A co všichni volají?"],
      ["Ola", "«Hurra for syttende mai!»", "„Hurá pro 17. května!“"],
      ["Anna", "Hurra! Jeg gleder meg til å se det.", "Hurá! Těším se, až to uvidím."]
    ],
    questions: [
      ["Co je 17. květen?", "norský státní svátek", "Vánoce", "králove narozeniny", "první den léta"],
      ["Co je „bunad“?", "kroj", "vlajka", "jídlo", "písnička"],
      ["Co se ten den jí?", "párky, zmrzlina a dort", "ryby", "brunost", "nic, drží se půst"]
    ]
  }
];

/* Nepravidelné množné číslo: podstatné jméno → [neurčité mn. č., určité mn. č.] */
const PLURAL_IRR = {
  barn: ["barn", "barna"], mann: ["menn", "mennene"], nordmann: ["nordmenn", "nordmennene"],
  bror: ["brødre", "brødrene"], mor: ["mødre", "mødrene"], far: ["fedre", "fedrene"],
  bestemor: ["bestemødre", "bestemødrene"], bestefar: ["bestefedre", "bestefedrene"],
  datter: ["døtre", "døtrene"], søster: ["søstre", "søstrene"], finger: ["fingre", "fingrene"],
  bok: ["bøker", "bøkene"], ordbok: ["ordbøker", "ordbøkene"], hånd: ["hender", "hendene"],
  tann: ["tenner", "tennene"], fot: ["føtter", "føttene"], ku: ["kyr", "kyrne"], mus: ["mus", "musene"],
  bonde: ["bønder", "bøndene"], rein: ["rein", "reinene"], ting: ["ting", "tingene"], feil: ["feil", "feilene"],
  kjeks: ["kjeks", "kjeksene"], gulrot: ["gulrøtter", "gulrøttene"], strand: ["strender", "strendene"],
  sykdom: ["sykdommer", "sykdommene"], drøm: ["drømmer", "drømmene"], klem: ["klemmer", "klemmene"],
  isbre: ["isbreer", "isbreene"], skje: ["skjeer", "skjeene"], øye: ["øyne", "øynene"],
  tre: ["trær", "trærne"], rom: ["rom", "rommene"], soverom: ["soverom", "soverommene"],
  sted: ["steder", "stedene"], kilo: ["kilo", "kiloene"], museum: ["museer", "museene"],
  teater: ["teatre", "teatrene"], kjøpesenter: ["kjøpesentre", "kjøpesentrene"],
  treningssenter: ["treningssentre", "treningssentrene"], nummer: ["numre", "numrene"],
  personnummer: ["personnumre", "personnumrene"], værvarsel: ["værvarsler", "værvarslene"],
  fortau: ["fortau", "fortauene"], bryllup: ["bryllup", "bryllupene"], kjøkken: ["kjøkken", "kjøkkenene"],
  kjøleskap: ["kjøleskap", "kjøleskapene"], sykehus: ["sykehus", "sykehusene"], rådhus: ["rådhus", "rådhusene"],
  passord: ["passord", "passordene"], trafikklys: ["trafikklys", "trafikklysene"], førerkort: ["førerkort", "førerkortene"],
  spørsmål: ["spørsmål", "spørsmålene"], nøkkel: ["nøkler", "nøklene"], onkel: ["onkler", "onklene"],
  vaffel: ["vafler", "vaflene"], gaffel: ["gafler", "gaflene"], sykkel: ["sykler", "syklene"]
};
const PLURAL_SKIP = new Set(["halv", "sentrum", "slutt"]);
