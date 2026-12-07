/* =========================================================
   DATA – slovíčka, hovorové fráze, gramatika, výslovnost
   Formát slovíčka: [norsky (bokmål), česky, výslovnost, hovorově, poznámka]
   Výslovnost je přibližná, psaná českými písmeny.
   ========================================================= */

const TOPICS = [
  {
    id: "hilsen", icon: "👋", name: "Pozdravy a základy", no: "Hilsener",
    words: [
      ["hei", "ahoj", "hej", "hallais / halla", "„Halla!“ je typický pozdrav mladých v Oslu."],
      ["hallo", "haló, ahoj", "haló"],
      ["god morgen", "dobré ráno", "gú mórn", "morn!", "„Morn!“ se používá i jako obecné ‚ahoj‘ – kdykoli během dne."],
      ["god dag", "dobrý den", "gú dág", "", "Spíš formální, běžně stačí „hei“."],
      ["god kveld", "dobrý večer", "gú kvel"],
      ["god natt", "dobrou noc", "gú nat", "natta!", "„Natta!“ je mazlivé ‚dobrou‘."],
      ["ha det bra", "na shledanou, měj se", "ha de brá", "ha'e! / snakkes!", "„Snakkes“ = ‚uslyšíme se‘."],
      ["vi ses", "uvidíme se", "ví sés", "ses!"],
      ["takk", "děkuji", "tak", "takker!"],
      ["tusen takk", "moc děkuji", "túsen tak", "", "Doslova ‚tisíc díků‘."],
      ["vær så god", "prosím (tady máš), posluž si", "vešogú", "værsågo", "Říká se, když něco podáváš nebo zveš ke stolu."],
      ["unnskyld", "promiňte", "ünšyl"],
      ["beklager", "omlouvám se, je mi líto", "beklágr"],
      ["ja", "ano", "já", "jepp / ja da", "Norové často říkají „ja“ s nádechem – vtáhnou vzduch dovnitř!"],
      ["nei", "ne", "nej", "næh"],
      ["jo", "ale ano (na zápornou otázku)", "jú", "", "Např. „Kommer du ikke?“ (Nepřijdeš?) – „Jo!“ (Ale jo!)"],
      ["kanskje", "možná", "kanše"],
      ["greit", "dobře, ok", "grejt", "okei / fint"],
      ["velkommen", "vítejte", "velkomen"],
      ["hyggelig å treffe deg", "těší mě", "hygeli o trefe daj", "hyggelig!", "Stačí říct jen „Hyggelig!“"],
      ["Hva heter du?", "Jak se jmenuješ?", "va héter dú"],
      ["Jeg heter …", "Jmenuji se …", "jaj héter", "jæ heter … / æ hete …"],
      ["Hvordan har du det?", "Jak se máš?", "vurdan hár dú dé", "åssen går'e?"],
      ["Bra, takk!", "Dobře, díky!", "brá tak", "bare bra!"],
      ["Hva skjer?", "Co je nového? Jak to jde?", "va šér", "skjer'a?"],
      ["Snakker du engelsk?", "Mluvíš anglicky?", "snakr dú éngelsk"],
      ["Jeg forstår ikke", "Nerozumím", "jaj fošór ike", "skjønner'kke", "„Skjønne“ = chápat, v řeči je častější."]
    ]
  },
  {
    id: "tall", icon: "🔢", name: "Čísla", no: "Tall",
    words: [
      ["null", "nula", "nul"],
      ["en", "jedna", "én"],
      ["to", "dva", "tú"],
      ["tre", "tři", "tré"],
      ["fire", "čtyři", "fíre"],
      ["fem", "pět", "fem"],
      ["seks", "šest", "seks"],
      ["sju", "sedm", "šú", "syv", "Obě formy jsou správně, „syv“ je starší a pořád běžná."],
      ["åtte", "osm", "ote"],
      ["ni", "devět", "ní"],
      ["ti", "deset", "tí"],
      ["elleve", "jedenáct", "elve"],
      ["tolv", "dvanáct", "tol"],
      ["tretten", "třináct", "treten"],
      ["femten", "patnáct", "femten"],
      ["tjue", "dvacet", "šúe", "tyve", "„Tyve“ je starší forma, slyšíš ji hlavně u starších lidí."],
      ["tjueen", "dvacet jedna", "šúe-én", "enogtyve", "Moderně se říkají desítky první (tjueen), postaru naopak – jako v češtině ‚jedenadvacet‘."],
      ["tretti", "třicet", "treti"],
      ["førti", "čtyřicet", "förti"],
      ["femti", "padesát", "femti"],
      ["hundre", "sto", "hundre"],
      ["tusen", "tisíc", "túsen"],
      ["første", "první", "föšte"],
      ["andre", "druhý", "andre"]
    ]
  },
  {
    id: "familie", icon: "👨‍👩‍👧", name: "Rodina a lidé", no: "Familie",
    words: [
      ["en familie", "rodina", "familje"],
      ["en mor", "matka", "múr", "mamma"],
      ["en far", "otec", "fár", "pappa"],
      ["foreldre", "rodiče", "forel-dre"],
      ["en bror", "bratr", "brúr"],
      ["ei søster", "sestra", "söster"],
      ["søsken", "sourozenci", "sösken"],
      ["en sønn", "syn", "sön"],
      ["ei datter", "dcera", "datr"],
      ["et barn", "dítě", "bárn", "unge", "„Unge“ je hovorové ‚děcko‘."],
      ["ei bestemor", "babička", "bestemúr", "mormor / farmor", "Mormor = máma mámy, farmor = máma táty. Chytré, ne?"],
      ["en bestefar", "dědeček", "bestefár", "morfar / farfar"],
      ["en onkel", "strýc", "onkel"],
      ["ei tante", "teta", "tante"],
      ["en mann", "muž, manžel", "man"],
      ["ei kone", "manželka", "kúne"],
      ["en kjæreste", "přítel / přítelkyně (partner)", "šæreste"],
      ["en venn", "kamarád", "ven", "kompis"],
      ["ei venninne", "kamarádka", "veninne"],
      ["ei jente", "holka, dívka", "jente"],
      ["en gutt", "kluk, chlapec", "gut"]
    ]
  },
  {
    id: "mat", icon: "🍽️", name: "Jídlo a pití", no: "Mat og drikke",
    words: [
      ["mat", "jídlo", "mát"],
      ["vann", "voda", "van"],
      ["kaffe", "káva", "kafe"],
      ["te", "čaj", "té"],
      ["melk", "mléko", "melk"],
      ["et brød", "chléb", "brö"],
      ["ost", "sýr", "ust"],
      ["brunost", "hnědý sýr", "brúnust", "", "Sladký karamelový sýr – norský národní poklad!"],
      ["smør", "máslo", "smör"],
      ["et egg", "vejce", "eg"],
      ["fisk", "ryba", "fisk"],
      ["laks", "losos", "laks"],
      ["kjøtt", "maso", "šöt"],
      ["kylling", "kuře", "šyling"],
      ["et eple", "jablko", "eple"],
      ["ei potet", "brambora", "putét"],
      ["grønnsaker", "zelenina", "grönsákr"],
      ["frukt", "ovoce", "frukt"],
      ["øl", "pivo", "öl", "pils", "„Pils“ = ležák, běžně prostě ‚pivo‘."],
      ["vin", "víno", "vín"],
      ["frokost", "snídaně", "frúkost"],
      ["lunsj", "oběd (lehký)", "lunš"],
      ["middag", "hlavní teplé jídlo dne", "midag", "", "Norové jedí middag už kolem 16–17 hodin!"],
      ["is", "zmrzlina; led", "ís"],
      ["sjokolade", "čokoláda", "šokoláde"],
      ["en vaffel", "vafle", "vafel"],
      ["pålegg", "cokoliv na chleba", "pólég", "", "Šunka, sýr, paštika, džem… prostě všechno ‚na chleba‘."],
      ["ei matpakke", "svačina s sebou", "mátpake", "", "Krabička s chlebíčky, kterou si nosí do práce i do školy."],
      ["sukker", "cukr", "sukr"],
      ["salt", "sůl", "salt"],
      ["Takk for maten!", "Děkuji za jídlo!", "tak for máten", "", "Říká se vždy po jídle – i doma mamince."]
    ]
  },
  {
    id: "hjem", icon: "🏠", name: "Doma", no: "Hjemme",
    words: [
      ["et hus", "dům", "hús"],
      ["en leilighet", "byt", "lejlihét"],
      ["et rom", "pokoj", "rum"],
      ["et kjøkken", "kuchyně", "šöken"],
      ["et bad", "koupelna", "bád"],
      ["et soverom", "ložnice", "sóverum"],
      ["ei stue", "obývák", "stúe"],
      ["ei dør", "dveře", "dör"],
      ["et vindu", "okno", "vindu"],
      ["et bord", "stůl", "búr"],
      ["en stol", "židle", "stúl"],
      ["ei seng", "postel", "seng"],
      ["en sofa", "pohovka", "sófa"],
      ["et toalett", "záchod", "tualet", "do", "„Do“ (čti dú) je běžné slovo pro záchod."],
      ["en nøkkel", "klíč", "nökel"],
      ["et kjøleskap", "lednice", "šöleskáp"],
      ["ei hytte", "chata", "hyte", "", "Skoro každá norská rodina má hytte – na horách nebo u moře."],
      ["en hage", "zahrada", "háge"],
      ["ei trapp", "schody", "trap"],
      ["en lampe", "lampa", "lampe"]
    ]
  },
  {
    id: "farger", icon: "🎨", name: "Barvy", no: "Farger",
    words: [
      ["rød", "červená", "rö"],
      ["blå", "modrá", "bló"],
      ["grønn", "zelená", "grön"],
      ["gul", "žlutá", "gúl"],
      ["hvit", "bílá", "vít"],
      ["svart", "černá", "svart"],
      ["grå", "šedá", "gró"],
      ["brun", "hnědá", "brún"],
      ["rosa", "růžová", "rósa"],
      ["oransje", "oranžová", "oranše"],
      ["lilla", "fialová", "lila"],
      ["en farge", "barva", "farge"]
    ]
  },
  {
    id: "tid", icon: "📅", name: "Čas a dny", no: "Tid",
    words: [
      ["mandag", "pondělí", "mandág"],
      ["tirsdag", "úterý", "tišdág"],
      ["onsdag", "středa", "unsdág"],
      ["torsdag", "čtvrtek", "tóšdág", "", "Den boha Tóra (Thor)!"],
      ["fredag", "pátek", "frédág"],
      ["lørdag", "sobota", "lördág"],
      ["søndag", "neděle", "söndág"],
      ["i dag", "dnes", "i dág"],
      ["i morgen", "zítra", "i mórn", "i mårra"],
      ["i går", "včera", "i gór"],
      ["nå", "teď", "nó"],
      ["senere", "později", "sénere"],
      ["en dag", "den", "dág"],
      ["ei uke", "týden", "úke"],
      ["en måned", "měsíc", "móned"],
      ["et år", "rok", "ór"],
      ["en time", "hodina", "tíme", "", "Pozor, falešný přítel! ‚Time‘ = hodina (60 minut)."],
      ["et minutt", "minuta", "minut"],
      ["klokka", "hodiny, čas", "kloka", "", "„Hva er klokka?“ = Kolik je hodin?"],
      ["alltid", "vždy", "altid"],
      ["aldri", "nikdy", "aldri"],
      ["ofte", "často", "ofte"],
      ["ei helg", "víkend", "helg"],
      ["ferie", "dovolená, prázdniny", "férie"]
    ]
  },
  {
    id: "natur", icon: "🏔️", name: "Příroda a počasí", no: "Natur og vær",
    words: [
      ["vær", "počasí", "vér"],
      ["sol", "slunce", "súl"],
      ["regn", "déšť", "rejn"],
      ["snø", "sníh", "snö"],
      ["vind", "vítr", "vin"],
      ["kaldt", "zima (je zima)", "kalt"],
      ["varmt", "teplo", "varmt"],
      ["et fjell", "hora", "fjel"],
      ["en fjord", "fjord", "fjúr"],
      ["en innsjø", "jezero", "insö", "vann", "V řeči se jezeru často říká prostě „vann“ (voda)."],
      ["en skog", "les", "skúg"],
      ["havet", "moře", "hávet"],
      ["ei øy", "ostrov", "öj"],
      ["ei elv", "řeka", "elv"],
      ["et tre", "strom", "tré", "", "Pozor, „tre“ je zároveň číslo tři."],
      ["nordlys", "polární záře", "núrlýs"],
      ["midnattssol", "půlnoční slunce", "midnatsúl"],
      ["en isbre", "ledovec", "ísbré"],
      ["en foss", "vodopád", "fos"],
      ["Det regner", "Prší", "de rejner"],
      ["Det snør", "Sněží", "de snör"]
    ]
  },
  {
    id: "dyr", icon: "🫎", name: "Zvířata", no: "Dyr",
    words: [
      ["en hund", "pes", "hun", "bikkje", "„Bikkje“ je hovorové ‚pes, čokl‘."],
      ["en katt", "kočka", "kat", "pus", "„Pus“ = kočička."],
      ["en hest", "kůň", "hest"],
      ["ei ku", "kráva", "kú"],
      ["en sau", "ovce", "sau"],
      ["en gris", "prase", "grís"],
      ["en fugl", "pták", "fúl"],
      ["en elg", "los", "elg", "", "Král norských lesů."],
      ["en rein", "sob", "rejn"],
      ["en bjørn", "medvěd", "björn"],
      ["en ulv", "vlk", "ulv"],
      ["en rev", "liška", "rév"],
      ["ei mus", "myš", "mús"],
      ["en hval", "velryba", "vál"],
      ["ei måke", "racek", "móke", "", "Racek ti v Bergenu klidně ukradne zmrzlinu."],
      ["et troll", "troll", "trol", "", "Pozor na ně v lese! Prý praskají na slunci."]
    ]
  },
  {
    id: "kropp", icon: "🫀", name: "Tělo", no: "Kroppen",
    words: [
      ["et hode", "hlava", "húde"],
      ["et øye", "oko", "öje"],
      ["et øre", "ucho", "öre"],
      ["ei nese", "nos", "nése"],
      ["en munn", "ústa", "mun"],
      ["ei tann", "zub", "tan"],
      ["hår", "vlasy", "hór"],
      ["ei hånd", "ruka (dlaň)", "hon"],
      ["en arm", "paže", "arm"],
      ["en fot", "chodidlo", "fút"],
      ["et bein", "noha; kost", "bejn"],
      ["en mage", "břicho", "máge"],
      ["en rygg", "záda", "ryg"],
      ["et hjerte", "srdce", "jerte"],
      ["en finger", "prst", "finger"]
    ]
  },
  {
    id: "verb", icon: "⚡", name: "Slovesa", no: "Verb",
    words: [
      ["å være", "být", "o vére", "", "Přítomný čas: jeg er, du er, vi er… vždy jen „er“ (čti ér, hovorově jen „e“)."],
      ["å ha", "mít", "o há", "", "jeg har, du har…"],
      ["å gå", "jít", "o gó"],
      ["å komme", "přijít", "o kome"],
      ["å spise", "jíst", "o spíse"],
      ["å drikke", "pít", "o drike"],
      ["å sove", "spát", "o sóve"],
      ["å snakke", "mluvit", "o snake", "å prate", "„Å prate“ = povídat si, kecat."],
      ["å forstå", "rozumět", "o foštó", "å skjønne"],
      ["å like", "mít rád", "o líke"],
      ["å elske", "milovat", "o elske"],
      ["å se", "vidět, dívat se", "o sé"],
      ["å høre", "slyšet", "o höre"],
      ["å lese", "číst", "o lése"],
      ["å skrive", "psát", "o skríve"],
      ["å jobbe", "pracovat", "o jobe"],
      ["å bo", "bydlet", "o bú"],
      ["å kjøpe", "koupit", "o šöpe"],
      ["å vite", "vědět", "o víte", "veit", "Nepravidelné: jeg vet (hovorově „veit“)."],
      ["å kunne", "umět, moct", "o kune", "", "jeg kan"],
      ["å ville", "chtít", "o vile", "", "jeg vil"],
      ["å måtte", "muset", "o mote", "", "jeg må"],
      ["å lage", "dělat, vařit, vyrábět", "o láge", "", "„Lage mat“ = vařit."],
      ["å reise", "cestovat", "o rejse"],
      ["å hete", "jmenovat se", "o héte"],
      ["å leke", "hrát si", "o léke"],
      ["å hjelpe", "pomoct", "o jelpe"],
      ["å bli", "stát se; zůstat", "o blí"]
    ]
  },
  {
    id: "adj", icon: "✨", name: "Přídavná jména", no: "Adjektiv",
    words: [
      ["stor", "velký", "stúr"],
      ["liten", "malý", "líten"],
      ["god", "dobrý", "gú"],
      ["dårlig", "špatný", "dóli"],
      ["fin", "pěkný, fajn", "fín"],
      ["pen", "hezký", "pén"],
      ["vakker", "krásný", "vakr"],
      ["ny", "nový", "ný"],
      ["gammel", "starý", "gamel"],
      ["ung", "mladý", "ung"],
      ["glad", "šťastný, veselý", "glá"],
      ["lei seg", "smutný", "lej saj"],
      ["sliten", "unavený", "slíten", "trøtt"],
      ["sulten", "hladový", "sulten"],
      ["tørst", "žíznivý", "töšt"],
      ["lett", "snadný; lehký", "let"],
      ["vanskelig", "těžký, obtížný", "vanskeli"],
      ["billig", "levný", "bili"],
      ["dyr", "drahý", "dýr", "", "Pozor: „dyr“ znamená i ‚zvířata‘."],
      ["koselig", "útulný, příjemný", "kúseli", "", "Nejnorštější slovo vůbec – něco jako dánské hygge."],
      ["morsom", "vtipný, zábavný", "mušom", "gøy", "„Så gøy!“ = To je zábava!"],
      ["kjedelig", "nudný", "šédeli"],
      ["rask", "rychlý", "rask", "kjapp"],
      ["varm", "teplý", "varm"],
      ["kald", "studený", "kal"]
    ]
  },
  {
    id: "pronomen", icon: "🙋", name: "Zájmena", no: "Pronomen",
    words: [
      ["jeg", "já", "jaj", "jæ / æ / eg", "Oslo: „jæ“, Trondheim a sever: „æ“, západ (Bergen): „eg“."],
      ["du", "ty", "dú"],
      ["han", "on", "han"],
      ["hun", "ona", "hun", "hu"],
      ["den / det", "ten, to", "den / dé"],
      ["vi", "my", "ví", "me (západ)"],
      ["dere", "vy", "dére"],
      ["de", "oni", "dí", "dem / dæm", "V Oslu se běžně říká „dem“ i tam, kde spisovně patří „de“."],
      ["meg", "mě, mi", "maj", "mæ"],
      ["deg", "tě, ti", "daj", "dæ"],
      ["min", "můj", "mín"],
      ["din", "tvůj", "dín"],
      ["vår", "náš", "vór"]
    ]
  },
  {
    id: "sporsmal", icon: "❓", name: "Otázky", no: "Spørsmål",
    words: [
      ["hva", "co", "vá", "ka / hæ", "„Hæ?“ = Cože? (úplně normální, ne neslušné)"],
      ["hvem", "kdo", "vem", "kem"],
      ["hvor", "kde", "vúr", "kor"],
      ["når", "kdy", "nór"],
      ["hvorfor", "proč", "vurfor", "åffer / korfor"],
      ["hvordan", "jak", "vurdan", "åssen / korleis"],
      ["hvor mye", "kolik", "vúr mýe", "kor mye"],
      ["hvilken", "který", "vilken"],
      ["Hva koster det?", "Kolik to stojí?", "va koster dé"],
      ["Hvor er …?", "Kde je …?", "vúr ér"],
      ["Hva er klokka?", "Kolik je hodin?", "va ér kloka", "ka e klokka?"],
      ["Hvor kommer du fra?", "Odkud jsi?", "vúr komer dú frá"]
    ]
  },
  {
    id: "reise", icon: "🚆", name: "Město a cestování", no: "By og reise",
    words: [
      ["en by", "město", "bý"],
      ["ei gate", "ulice", "gáte"],
      ["en butikk", "obchod", "butik"],
      ["en restaurant", "restaurace", "restauraŋ"],
      ["et tog", "vlak", "tóg"],
      ["en buss", "autobus", "bus"],
      ["en bil", "auto", "bíl"],
      ["et fly", "letadlo", "flý"],
      ["ei ferje", "trajekt", "ferje"],
      ["en båt", "loď", "bót"],
      ["en stasjon", "nádraží, stanice", "stašún"],
      ["en flyplass", "letiště", "flýplas"],
      ["et hotell", "hotel", "hutel"],
      ["en billett", "jízdenka, lístek", "bilet"],
      ["et kart", "mapa", "kart"],
      ["et sykehus", "nemocnice", "sýkehús"],
      ["til venstre", "doleva", "til venstre"],
      ["til høyre", "doprava", "til höjre"],
      ["rett fram", "rovně", "ret fram"],
      ["Tsjekkia", "Česko", "čekia"],
      ["Norge", "Norsko", "norge"],
      ["norsk", "norština, norský", "nošk"]
    ]
  },
  {
    id: "jobb", icon: "💼", name: "Práce a škola", no: "Jobb og skole",
    words: [
      ["en jobb", "práce", "job"],
      ["en skole", "škola", "skúle"],
      ["en lærer", "učitel", "lérer"],
      ["en elev", "žák", "elév"],
      ["en student", "student", "student"],
      ["en lege", "lékař", "lége"],
      ["en mobil", "mobil", "mubíl"],
      ["en datamaskin", "počítač", "dátamašín", "PC / maskin"],
      ["penger", "peníze", "penger", "spenn", "„Spenn“ jsou hovorově ‚prachy‘."],
      ["ei bok", "kniha", "búk"],
      ["en penn", "pero", "pen"],
      ["et møte", "schůzka, porada", "möte"],
      ["fri", "volno, volný", "frí"],
      ["en sjef", "šéf", "šéf"],
      ["lekser", "domácí úkoly", "lekser"]
    ]
  },
  {
    id: "maned", icon: "🍂", name: "Měsíce a roční období", no: "Måneder og årstider",
    words: [
      ["januar", "leden", "január"],
      ["februar", "únor", "február"],
      ["mars", "březen", "maš"],
      ["april", "duben", "apríl"],
      ["mai", "květen", "maj"],
      ["juni", "červen", "júni"],
      ["juli", "červenec", "júli"],
      ["august", "srpen", "august"],
      ["september", "září", "september"],
      ["oktober", "říjen", "október"],
      ["november", "listopad", "november"],
      ["desember", "prosinec", "desember"],
      ["vår", "jaro", "vór"],
      ["sommer", "léto", "somer"],
      ["høst", "podzim", "höst"],
      ["vinter", "zima", "vinter"],
      ["Hvilken dato er det i dag?", "Kolikátého je dnes?", "vilken dáto ér de i dág"],
      ["om sommeren", "v létě", "om someren", "", "„om“ + určitý tvar = pravidelně v daném období."]
    ]
  },
  {
    id: "klaer", icon: "🧥", name: "Oblečení", no: "Klær",
    words: [
      ["klær", "oblečení", "klér"],
      ["ei jakke", "bunda", "jake"],
      ["en genser", "svetr", "genser", "", "Norský svetr s vzorem = „lusekofte“."],
      ["ei bukse", "kalhoty", "bukse"],
      ["et skjørt", "sukně", "šöt"],
      ["en kjole", "šaty", "šúle"],
      ["ei skjorte", "košile", "šúrte"],
      ["en T-skjorte", "tričko", "té-šúrte"],
      ["sko", "boty", "skú"],
      ["støvler", "holínky, kozačky", "stövler"],
      ["ei lue", "čepice", "lúe"],
      ["et skjerf", "šála", "šerf"],
      ["votter", "palčáky", "voter"],
      ["sokker", "ponožky", "soker"],
      ["regntøy", "nepromokavé oblečení", "rejntöj", "", "Bez něj v Bergenu nevycházej!"],
      ["ull", "vlna", "ul", "", "„Ull er gull“ – vlna je zlato. Norové na vlnu nedají dopustit."]
    ]
  },
  {
    id: "fest", icon: "🎄", name: "Svátky a přání", no: "Høytider og hilsener",
    words: [
      ["God jul!", "Veselé Vánoce!", "gú júl"],
      ["Godt nyttår!", "Šťastný nový rok!", "got nytór"],
      ["God påske!", "Veselé Velikonoce!", "gú póske", "", "O Velikonocích Norové jezdí na hory a čtou detektivky („påskekrim“)."],
      ["Gratulerer med dagen!", "Všechno nejlepší!", "gratulérer me dágen", "", "Univerzální přání k narozeninám i 17. květnu."],
      ["Lykke til!", "Hodně štěstí!", "lyke til"],
      ["God bedring!", "Brzy se uzdrav!", "gú bedring"],
      ["God tur!", "Šťastnou cestu! Hezký výlet!", "gú túr"],
      ["Kos deg!", "Užij si to!", "kús daj"],
      ["Velkommen hjem!", "Vítej doma!", "velkomen jem"],
      ["Skål!", "Na zdraví!", "skól"],
      ["en bursdag", "narozeniny", "búšdág"],
      ["et bryllup", "svatba", "brylup"],
      ["en gave", "dárek", "gáve"]
    ]
  },
  {
    id: "mening", icon: "💭", name: "Názory a pocity", no: "Meninger og følelser",
    words: [
      ["Jeg synes at …", "Myslím si, že …", "jaj sýnes at"],
      ["Jeg er enig.", "Souhlasím.", "jaj ér éni"],
      ["Jeg er uenig.", "Nesouhlasím.", "jaj ér úéni"],
      ["Det tror jeg.", "Myslím, že ano.", "de trúr jaj"],
      ["Det tror jeg ikke.", "Myslím, že ne.", "de trúr jaj ike", "tror'kke det"],
      ["Kanskje det.", "Možná.", "kanše dé"],
      ["Det er lurt.", "To je chytré.", "de ér lúrt"],
      ["Så leit!", "To je škoda!", "só lejt", "", "Taky soucitné ‚to mě mrzí‘."],
      ["Det gjør ingenting.", "To nevadí.", "de jör iŋenting", "går fint!"],
      ["Jeg er glad.", "Mám radost.", "jaj ér glá"],
      ["Jeg er redd.", "Bojím se.", "jaj ér red"],
      ["Jeg er sint.", "Zlobím se.", "jaj ér sint"],
      ["Jeg savner deg.", "Stýská se mi po tobě.", "jaj savner daj"],
      ["Jeg gleder meg!", "Těším se!", "jaj gléder maj", "", "„Jeg gleder meg til …“ = těším se na …"]
    ]
  },
  {
    id: "kafe", icon: "☕", name: "Fráze: kavárna a restaurace", no: "På kafé", phrases: true,
    words: [
      ["Et bord til to, takk.", "Stůl pro dva, prosím.", "et búr til tú, tak"],
      ["Kan jeg få menyen?", "Můžu dostat jídelní lístek?", "kan jaj fó menýen"],
      ["Jeg vil gjerne ha en kaffe.", "Dala bych si kávu.", "jaj vil jerne há en kafe", "Jeg tar en kaffe.", "„Jeg tar…“ (Dám si…) je v řeči nejběžnější."],
      ["Hva anbefaler du?", "Co doporučuješ?", "va anbefáler dú"],
      ["Jeg er vegetarianer.", "Jsem vegetariánka.", "jaj ér vegetariáner"],
      ["Det var veldig godt!", "Bylo to moc dobré!", "de vár veldi got", "Det var kjempegodt!"],
      ["Kan jeg få regningen?", "Můžu dostat účet?", "kan jaj fó rejningen"],
      ["Kan jeg betale med kort?", "Můžu platit kartou?", "kan jaj betále me kort", "", "V Norsku se skoro všude platí kartou nebo mobilem (Vipps)."],
      ["Skål!", "Na zdraví!", "skól"],
      ["Vær så god, maten er klar.", "Prosím, jídlo je hotové.", "vešogú, máten ér klár"]
    ]
  },
  {
    id: "butikk", icon: "🛒", name: "Fráze: nakupování", no: "I butikken",
    words: [
      ["Hva koster denne?", "Kolik stojí tohle?", "va koster dene"],
      ["Det er for dyrt.", "To je moc drahé.", "de ér for dýrt"],
      ["Jeg bare ser.", "Jen se dívám.", "jaj báre sér"],
      ["Har dere denne i en annen størrelse?", "Máte to v jiné velikosti?", "hár dére dene i en ánen störelse"],
      ["Jeg tar den.", "Vezmu si to.", "jaj tár den"],
      ["Trenger du pose?", "Potřebuješ tašku?", "trenger dú púse", "", "Igelitka se v Norsku platí."],
      ["Hvor finner jeg melk?", "Kde najdu mléko?", "vúr finer jaj melk"],
      ["Når stenger butikken?", "Kdy zavírá obchod?", "nór stenger butiken", "", "V neděli má většina obchodů zavřeno!"]
    ]
  },
  {
    id: "vei", icon: "🧭", name: "Fráze: na cestě", no: "På reise",
    words: [
      ["Unnskyld, hvor er stasjonen?", "Promiňte, kde je nádraží?", "ünšyl, vúr ér stašúnen"],
      ["Er det langt herfra?", "Je to odsud daleko?", "ér de lant hérfra"],
      ["Gå rett fram og så til venstre.", "Jděte rovně a pak doleva.", "gó ret fram o só til venstre"],
      ["En billett til Bergen, takk.", "Jednu jízdenku do Bergenu, prosím.", "en bilet til bergen, tak"],
      ["Når går neste tog?", "Kdy jede další vlak?", "nór gór neste tóg"],
      ["Jeg har gått meg vill.", "Ztratila jsem se.", "jaj hár got maj vil"],
      ["Jeg har bestilt et rom.", "Mám zarezervovaný pokoj.", "jaj hár bestilt et rum"],
      ["Er frokost inkludert?", "Je v ceně snídaně?", "ér frúkost inkludért"],
      ["Kan du ta et bilde av oss?", "Můžeš nás vyfotit?", "kan dú tá et bilde áv os"]
    ]
  },
  {
    id: "prat", icon: "🗨️", name: "Fráze: povídání", no: "Småprat",
    words: [
      ["Hvor kommer du fra?", "Odkud jsi?", "vúr komer dú frá"],
      ["Jeg kommer fra Tsjekkia.", "Jsem z Česka.", "jaj komer frá čekia"],
      ["Jeg lærer norsk.", "Učím se norsky.", "jaj lérer nošk"],
      ["Jeg snakker bare litt norsk.", "Mluvím jen trochu norsky.", "jaj snakr báre lit nošk"],
      ["Kan du si det en gang til?", "Můžeš to zopakovat?", "kan dú sí de én gaŋ til"],
      ["Hva betyr det?", "Co to znamená?", "va betýr dé"],
      ["Hva heter det på norsk?", "Jak se to řekne norsky?", "va héter de pó nošk"],
      ["Hva jobber du med?", "Co děláš (za práci)?", "va jober dú me"],
      ["Hva liker du å gjøre?", "Co ráda děláš?", "va líker dú o jöre"],
      ["Så fint vær i dag!", "Dnes je tak krásně!", "só fínt vér i dág", "", "O počasí se dá s Norem mluvit vždycky."],
      ["Takk for sist!", "Díky za minule!", "tak for sist"],
      ["God helg!", "Hezký víkend!", "gú helg"]
    ]
  },
  {
    id: "lege", icon: "🩺", name: "Fráze: u doktora", no: "Hos legen",
    words: [
      ["Jeg er syk.", "Jsem nemocná.", "jaj ér sýk"],
      ["Jeg har vondt i hodet.", "Bolí mě hlava.", "jaj hár vont i hóde", "", "„Ha vondt i…“ = bolí mě…"],
      ["Jeg har feber.", "Mám horečku.", "jaj hár féber"],
      ["Jeg trenger en lege.", "Potřebuji lékaře.", "jaj trenger en lége"],
      ["Hvor er apoteket?", "Kde je lékárna?", "vúr ér aputéket"],
      ["Ring 113!", "Volejte 113!", "ring én-én-tré", "", "113 je v Norsku záchranka."],
      ["Jeg er allergisk mot nøtter.", "Jsem alergická na ořechy.", "jaj ér alergisk mút nöter"]
    ]
  }
];

/* Doporučené zdroje (jen odkazy) */
const RESOURCES = [
  ["50LANGUAGES – norština pro Čechy", "https://www.50languages.com/cs/learn/phrasebook/no", "Konverzační příručka se 100 lekcemi a nahrávkami."],
  ["Ordbøkene.no", "https://ordbokene.no", "Oficiální výkladový slovník bokmål a nynorsk."],
  ["NRK TV", "https://tv.nrk.no", "Norská televize – seriály s norskými titulky (zkus SKAM!)."],
  ["Klar Tale", "https://www.klartale.no", "Zprávy v jednoduché norštině pro začátečníky."]
];

/* Hovorová norština: [spisovně, hovorově, česky, poznámka] */
const SLANG = [
  ["Jeg vet ikke.", "Veit ikke. / Vettke'.", "Nevím.", "Zájmeno se v řeči klidně vynechá."],
  ["Hvordan går det?", "Åssen går'e?", "Jak to jde?", "„'e“ je zkrácené „det“ a lepí se ke slovesu."],
  ["Hva skjer?", "Skjer'a?", "Co se děje? / Čau!", "Mladí to říkají místo pozdravu."],
  ["Hei!", "Halla! / Hallais!", "Čau!", "Typické pro Oslo."],
  ["God morgen!", "Morn! / Morna!", "Ahoj! (kdykoli během dne)", ""],
  ["Ha det bra!", "Ha'e! / Snakkes!", "Čau, měj se!", ""],
  ["Det er bra.", "De' e' bra.", "To je dobré.", "„er“ se vyslovuje jen jako „e“."],
  ["Hva er det?", "Hva e'e?", "Co to je?", ""],
  ["Takk skal du ha.", "Takker!", "Díky!", ""],
  ["Ikke noe problem.", "Null stress!", "V pohodě, žádný problém.", ""],
  ["Det er veldig bra.", "Det er sykt bra!", "Je to hrozně dobrý!", "„Sykt“ (doslova ‚nemocně‘) = strašně, šíleně."],
  ["Det er kult.", "Det er fett!", "To je super!", "„Fett“ (doslova ‚tlusté‘) = super, cool."],
  ["Det smaker godt.", "Så digg!", "To je dobrý! Mňam!", "„Digg“ = super, ale hlavně ‚mňam‘."],
  ["Vi snakkes senere.", "Snakkes!", "Uslyšíme se!", ""],
  ["Ja, selvfølgelig.", "Ja da! / Joda!", "Jasně, no jasně.", ""],
  ["Er det sant?", "Seriøst?", "Fakt? Vážně?", ""],
  ["Det spiller ingen rolle.", "Same det.", "To je jedno.", "Z angličtiny „same“."],
  ["Jeg er veldig sliten.", "Jeg er helt ferdig.", "Jsem úplně hotová.", ""],
  ["Hun er hjemme.", "Hu e' hjemme.", "Ona je doma.", "hun → hu"],
  ["De kommer i morgen.", "Dem kommer i mårra.", "Přijdou zítra.", "de → dem, i morgen → i mårra (Oslo)."],
  ["Jeg har ikke tid.", "Har'kke tid.", "Nemám čas.", "„ikke“ se lepí na sloveso: har'kke, e'kke, vil'kke."],
  ["Hva sier du?", "Hæ?", "Cože?", "Úplně normální, ne neslušné!"],
  ["Det er sant.", "Ikke sant!", "Přesně tak!", "Doslova ‚ne pravda‘, ale znamená ‚že jo, přesně!‘"],
  ["Jeg er veldig sulten.", "Jeg er skrubbsulten.", "Mám hlad jako vlk.", "„Skrubb“ = starý výraz pro vlka."]
];

/* Citoslovce a výplňová slova: [slovo, česky, příklad] */
const INTERJ = [
  ["Uff!", "Ach jo! Fuj!", "Uff, det regner igjen."],
  ["Uff da!", "Ajajaj!", "Uff da, jeg glemte nøkkelen."],
  ["Æsj!", "Fuj!", "Æsj, kald kaffe!"],
  ["Oi!", "Jejda! Ó!", "Oi, unnskyld!"],
  ["Jøss!", "Páni!", "Jøss, så stort!"],
  ["Herregud!", "Proboha!", "Herregud, så kaldt!"],
  ["ass", "no teda (výplň)", "Det var kaldt, ass!"],
  ["liksom", "jakoby", "Han er liksom sjefen."],
  ["altså", "teda, tedy", "Det er fint, altså."],
  ["Nam!", "Mňam!", "Nam, vafler!"],
  ["Huff!", "Ach jo…", "Huff, mandag igjen."],
  ["Hurra!", "Hurá!", "Hurra for 17. mai!"]
];

/* Nářečí – zjednodušeně */
const DIALECTS = {
  head: ["Bokmål (spisovně)", "Oslo", "Bergen", "Trondheim", "Sever"],
  rows: [
    ["jeg (já)", "jæ", "eg", "æ", "æ"],
    ["meg (mě)", "mæ", "meg", "mæ", "mæ"],
    ["hva (co)", "hva / hæ", "ka", "ka", "ka"],
    ["hvor (kde)", "hvor", "kor", "kor", "kor"],
    ["ikke (ne)", "ikke", "ikkje", "itj", "ikkje"],
    ["hvordan (jak)", "åssen", "koss", "kordan", "koss"],
    ["hun (ona)", "hu", "hun", "ho", "ho"]
  ]
};

/* Věty ke skládání: [norsky, česky, [alternativy]] */
const SENTENCES = [
  ["Jeg heter Anna.", "Jmenuji se Anna."],
  ["Jeg snakker ikke norsk.", "Nemluvím norsky."],
  ["Snakker du engelsk?", "Mluvíš anglicky?"],
  ["Jeg kommer fra Tsjekkia.", "Jsem z Česka."],
  ["Jeg bor i Oslo.", "Bydlím v Oslu."],
  ["Hvor er toalettet?", "Kde je toaleta?"],
  ["Jeg vil gjerne ha en kaffe.", "Dala bych si kávu."],
  ["Kan jeg få regningen?", "Můžu dostat účet?"],
  ["Hva koster det?", "Kolik to stojí?"],
  ["I dag er det kaldt.", "Dnes je zima.", ["Det er kaldt i dag."]],
  ["Jeg forstår ikke.", "Nerozumím."],
  ["Kan du snakke saktere?", "Můžeš mluvit pomaleji?"],
  ["Jeg elsker deg.", "Miluju tě."],
  ["Vi skal på hytta.", "Jedeme na chatu."],
  ["Det er veldig koselig her.", "Je tu moc útulno.", ["Her er det veldig koselig."]],
  ["Jeg er sulten.", "Mám hlad."],
  ["Hun har en hund.", "Ona má psa."],
  ["I morgen skal jeg jobbe.", "Zítra budu pracovat.", ["Jeg skal jobbe i morgen."]],
  ["Han drikker ikke kaffe.", "On nepije kávu."],
  ["Jeg liker å gå på tur.", "Ráda chodím na výlety."],
  ["Takk for maten!", "Děkuji za jídlo!"],
  ["Hvor gammel er du?", "Kolik ti je let?"],
  ["Jeg er tjue år gammel.", "Je mi dvacet let."],
  ["Hva er klokka?", "Kolik je hodin?"],
  ["Barna leker ute.", "Děti si hrají venku."],
  ["Hvor kommer du fra?", "Odkud jsi?"],
  ["Jeg har to katter.", "Mám dvě kočky."],
  ["Det snør i fjellet.", "Na horách sněží.", ["I fjellet snør det."]],
  ["Vi spiser middag klokka fem.", "Večeříme v pět.", ["Klokka fem spiser vi middag."]],
  ["Elgen står i skogen.", "Los stojí v lese.", ["I skogen står elgen."]]
];

/* Gramatika */
const GRAMMAR = [
  {
    title: "1. Rody a členy (en, ei, et)",
    html: `<p>Norština má tři rody, ale je to jednodušší, než se zdá. Rod poznáš podle <b>neurčitého členu</b> před slovem:</p>
    <table><tr><th>Rod</th><th>Neurčitý</th><th>Určitý (ten …)</th></tr>
    <tr><td>mužský</td><td><span class="say">en bil</span> (auto)</td><td><span class="say">bilen</span> (to auto)</td></tr>
    <tr><td>ženský</td><td><span class="say">ei bok</span> (kniha)</td><td><span class="say">boka</span> (ta kniha)</td></tr>
    <tr><td>střední</td><td><span class="say">et hus</span> (dům)</td><td><span class="say">huset</span> (ten dům)</td></tr></table>
    <p>💡 <b>Určitý člen se lepí na konec slova!</b> „Bil“ = auto, „bilen“ = to auto.</p>
    <p>💬 Ženský rod je ve spisovné bokmål volitelný – můžeš psát i <i>en bok → boken</i>. V běžné řeči ale většina Norů říká <i>boka</i>, <i>jenta</i>, <i>hytta</i>.</p>`
  },
  {
    title: "2. Množné číslo",
    html: `<p>Většinou přidáš <b>-er</b>, určitý tvar má <b>-ene</b>:</p>
    <table><tr><th>Jednotné</th><th>Množné</th><th>Určité množné</th></tr>
    <tr><td><span class="say">en bil</span></td><td><span class="say">biler</span></td><td><span class="say">bilene</span></td></tr>
    <tr><td><span class="say">ei jente</span></td><td><span class="say">jenter</span></td><td><span class="say">jentene</span></td></tr>
    <tr><td><span class="say">et hus</span></td><td><span class="say">hus</span></td><td><span class="say">husene</span></td></tr></table>
    <p>💡 Jednoslabičná slova středního rodu v množném čísle nic nepřidávají: <i>et hus – to hus</i>.</p>
    <p>⚠️ Pár nepravidelných: <span class="say">et barn – barn – barna</span>, <span class="say">en mann – menn</span>.</p>`
  },
  {
    title: "3. Slovesa – nejlepší zpráva dne 🎉",
    html: `<p>V přítomném čase přidáš k infinitivu <b>-r</b> a tvar je <b>stejný pro všechny osoby</b>!</p>
    <table><tr><th></th><th>å snakke (mluvit)</th></tr>
    <tr><td>jeg / du / han / hun</td><td><span class="say">snakker</span></td></tr>
    <tr><td>vi / dere / de</td><td><span class="say">snakker</span></td></tr></table>
    <p>Žádné časování podle osob. Fakt. 😍</p>
    <p>Výjimky, které se vyplatí umět: <span class="say">er</span> (je, jsem), <span class="say">har</span> (má), <span class="say">vet</span> (ví), <span class="say">kan</span> (může), <span class="say">vil</span> (chce), <span class="say">må</span> (musí), <span class="say">skal</span> (bude/má v plánu).</p>`
  },
  {
    title: "4. Slovosled V2 – sloveso na 2. místě",
    html: `<p>V oznamovací větě stojí sloveso <b>vždy na druhém místě</b>. Když větu začneš něčím jiným než podmětem, podmět jde až za sloveso:</p>
    <ul><li><span class="say">Jeg spiser fisk i dag.</span> – Jím dnes rybu.</li>
    <li><span class="say">I dag spiser jeg fisk.</span> – Dnes jím rybu.</li>
    <li><span class="say">Nå skal vi på hytta.</span> – Teď jedeme na chatu.</li></ul>`
  },
  {
    title: "5. Zápor a otázka",
    html: `<p><b>Zápor:</b> „ikke“ dáš hned za sloveso.</p>
    <ul><li><span class="say">Jeg snakker ikke norsk.</span> – Nemluvím norsky.</li>
    <li><span class="say">Hun er ikke hjemme.</span> – Není doma.</li></ul>
    <p><b>Otázka:</b> sloveso dáš na začátek.</p>
    <ul><li><span class="say">Snakker du norsk?</span> – Mluvíš norsky?</li>
    <li><span class="say">Har du en hund?</span> – Máš psa?</li></ul>
    <p>S tázacím slovem: <span class="say">Hvor bor du?</span> – Kde bydlíš?</p>`
  },
  {
    title: "6. Minulý čas",
    html: `<p>Pravidelná slovesa mají několik skupin koncovek:</p>
    <table><tr><th>Infinitiv</th><th>Minulý čas</th></tr>
    <tr><td><span class="say">å snakke</span></td><td><span class="say">snakket</span> / snakka</td></tr>
    <tr><td><span class="say">å spise</span></td><td><span class="say">spiste</span></td></tr>
    <tr><td><span class="say">å leve</span></td><td><span class="say">levde</span></td></tr>
    <tr><td><span class="say">å bo</span></td><td><span class="say">bodde</span></td></tr></table>
    <p>💬 Tvary na <b>-a</b> (snakka, kasta, jobba) jsou v bokmål povolené a v řeči velmi časté.</p>
    <p>Nepravidelné: <span class="say">var</span> (byl), <span class="say">hadde</span> (měl), <span class="say">gikk</span> (šel), <span class="say">kom</span> (přišel), <span class="say">så</span> (viděl).</p>`
  },
  {
    title: "7. Přídavná jména",
    html: `<p>Přídavné jméno se mění podle rodu a čísla:</p>
    <table><tr><td><span class="say">en stor bil</span></td><td>velké auto (m.)</td></tr>
    <tr><td><span class="say">et stort hus</span></td><td>velký dům (stř. → +t)</td></tr>
    <tr><td><span class="say">store biler</span></td><td>velká auta (mn. → +e)</td></tr>
    <tr><td><span class="say">den store bilen</span></td><td>to velké auto (určité → den/det + e + koncovka)</td></tr></table>
    <p>💡 Norština má u určitého tvaru „dvojitý člen“: <i>den</i> před + <i>-en</i> na konci.</p>`
  },
  {
    title: "8. Bokmål, nynorsk a nářečí",
    html: `<p>Norština má <b>dvě spisovné podoby</b>:</p>
    <ul><li><b>Bokmål</b> („knižní jazyk“) – píše ho asi 85–90 % Norů. Tahle aplikace učí bokmål.</li>
    <li><b>Nynorsk</b> („nová norština“) – vychází z venkovských nářečí, používá se hlavně na západě. Např. <i>eg</i> místo <i>jeg</i>, <i>ikkje</i> místo <i>ikke</i>.</li></ul>
    <p>A pak je tu <b>mluvená norština</b> – Norové mluví nářečím a jsou na to hrdí. Neexistuje jedna „správná“ výslovnost. Nejčastěji uslyšíš <b>východonorštinu</b> (kolem Osla), proto hovorové tvary v aplikaci vycházejí hlavně z ní.</p>`
  }
];

/* Výslovnost: [písmeno, jak, [[příklad, význam]]] */
const PRON = [
  ["å", "jako dlouhé české „ó“", [["på", "na"], ["år", "rok"], ["gå", "jít"]]],
  ["ø", "jako německé ö – rty jako na „o“, ale říkej „e“", [["øl", "pivo"], ["snø", "sníh"], ["søster", "sestra"]]],
  ["æ", "otevřené „e“, skoro „a“", [["være", "být"], ["lære", "učit se"], ["bær", "bobule"]]],
  ["y", "jako německé ü – rty jako na „u“, ale říkej „i“", [["ny", "nový"], ["by", "město"], ["fly", "letadlo"]]],
  ["u", "mezi „ú“ a „ü“, rty hodně sešpulené", [["du", "ty"], ["hus", "dům"], ["mus", "myš"]]],
  ["o", "často se čte jako „ú“!", [["bord", "stůl"], ["sol", "slunce"], ["mor", "matka"]]],
  ["kj / tj", "měkké „ch“ jako v němčině „ich“ – klidně říkej „š“", [["kjøtt", "maso"], ["kjære", "milý"], ["tjue", "dvacet"]]],
  ["sj / skj / sk+i,y", "jako české „š“", [["sju", "sedm"], ["skjer", "děje se"], ["ski", "lyže"]]],
  ["hv / hj", "„h“ se nevyslovuje", [["hva", "co"], ["hvor", "kde"], ["hjem", "domov"]]],
  ["g + i / y / ei", "čte se jako „j“", [["gi", "dát"], ["gift", "ženatý"], ["geit", "koza"]]],
  ["rs", "v Oslu jako „š“", [["norsk", "norsky"], ["torsdag", "čtvrtek"], ["forstå", "rozumět"]]],
  ["d na konci", "často se nevyslovuje", [["god", "dobrý"], ["glad", "veselý"], ["rød", "červený"]]],
  ["ei / øy / au", "dvojhlásky: „ej“, „öj“, „æu“", [["hei", "ahoj"], ["øy", "ostrov"], ["sau", "ovce"]]],
  ["dvojitá souhláska", "samohláska před ní je krátká", [["takk", "díky (krátké a)"], ["tak", "střecha (dlouhé á)"], ["hatt", "klobouk"]]],
  ["melodie (tóny)", "norština „zpívá“ – dvě slova se mohou lišit jen melodií", [["bønder", "sedláci"], ["bønner", "fazole"], ["været", "počasí"]]]
];

/* Kultura */
const CULTURE = [
  { icon: "🕯️", no: "Kos / koselig", title: "Útulnost jako životní styl", text: "Svíčky, deka, kakao a dobrá společnost. „Så koselig!“ uslyšíš v Norsku každý den. „Kose seg“ = užívat si pohodu." },
  { icon: "🥾", no: "Friluftsliv", title: "Život venku", text: "Norové chodí ven za každého počasí. „Ut på tur, aldri sur“ – kdo jde na výlet, nikdy není nevrlý." },
  { icon: "🧥", no: "Det finnes ikke dårlig vær, bare dårlige klær", title: "Neexistuje špatné počasí…", text: "…jen špatné oblečení. Nejslavnější norské rčení. Prostě si vezmi bundu." },
  { icon: "🏡", no: "Hytte", title: "Chata", text: "Víkend na chatě bez elektřiny a vody je pro mnoho Norů vrchol luxusu. „Hyttetur“ = výlet na chatu." },
  { icon: "🥪", no: "Matpakke", title: "Krabička s chlebíčky", text: "Žádný teplý oběd – Norové si nosí chleba s „pålegg“ zabalený v papíru. Na teplé jídlo je middag doma." },
  { icon: "🤝", no: "Dugnad", title: "Společná brigáda", text: "Sousedé se sejdou a společně uklidí, natřou plot nebo opraví hřiště. Pak je káva a vafle." },
  { icon: "🍺", no: "Utepils", title: "První pivo venku", text: "První pivo na slunci po dlouhé zimě je skoro svátek. „Årets første utepils!“" },
  { icon: "🇳🇴", no: "17. mai", title: "Den ústavy", text: "Největší svátek: průvody dětí, kroje („bunad“), vlajky, zmrzlina a párky. „Hurra for 17. mai!“" },
  { icon: "🎓", no: "Russ", title: "Maturitní oslavy", text: "Maturanti týdny slaví v červených nebo modrých kombinézách a jezdí v pomalovaných autobusech." },
  { icon: "⚖️", no: "Janteloven", title: "Jantelov – nevyčnívej", text: "Nepsané pravidlo: nemysli si, že jsi lepší než ostatní. Proto Norové málokdy chválí sami sebe." },
  { icon: "🌮", no: "Fredagstaco", title: "Páteční tacos", text: "Ano, opravdu. Tacos v pátek večer je v Norsku národní tradice." },
  { icon: "🌲", no: "Allemannsretten", title: "Právo každého", text: "Můžeš volně chodit přírodou, stanovat a sbírat borůvky i na cizím pozemku – s ohledem a slušně." },
  { icon: "👋", no: "Takk for sist", title: "Díky za minule", text: "Když potkáš někoho, s kým jsi se naposledy viděla, poděkuješ za minulé setkání. Zdvořilost na norský způsob." },
  { icon: "😮‍💨", no: "Det innpustede ja", title: "„Ja“ s nádechem", text: "Norové často souhlasí krátkým „ja“ vysloveným při nádechu. Zní to jako lapání po dechu – ale je to jen souhlas!" }
];
