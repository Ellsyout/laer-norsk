/* =========================================================
   DATA 8 – čtení a dialogy B1/B2, závěrečné testy A1–B2
   Všechny texty jsou napsané pro tuto aplikaci.
   ========================================================= */

/* ---------- Čtení B1 a B2 (kind: 'adv') ---------- */
TEXTS.push(
  {
    id: 'arbeidsdag', kind: 'adv', level: 'B1', icon: '🩺',
    title: 'První den v práci', no: 'Første dag på jobben',
    intro: 'Anna začíná pracovat v norském domově pro seniory. Co ji překvapí?',
    paras: [
      [['Mandag morgen gikk Anna til sin første arbeidsdag på sykehjemmet.', 'V pondělí ráno šla Anna na svůj první pracovní den v domově pro seniory.'], ['Hun var nervøs, men også spent.', 'Byla nervózní, ale taky natěšená.'], ['Lederen, Kari, tok imot henne i resepsjonen og viste henne rundt.', 'Vedoucí Kari ji přivítala na recepci a všechno jí ukázala.']],
      [['Først fikk Anna en nøkkel, et adgangskort og arbeidsklær.', 'Nejdřív dostala Anna klíč, přístupovou kartu a pracovní oblečení.'], ['Så hilste hun på kollegene sine på pauserommet.', 'Pak se pozdravila s kolegy v odpočívárně.'], ['Alle var hyggelige, og flere spurte hvor hun kom fra.', 'Všichni byli milí a několik z nich se ptalo, odkud je.']],
      [['Det som overrasket Anna mest, var hvor flat strukturen var.', 'Annu nejvíc překvapilo, jak plochá je hierarchie.'], ['Alle sa «du» til hverandre, også til sjefen.', 'Všichni si tykali, i se šéfem.'], ['Klokka elleve spiste de lunsj sammen, og mange hadde med matpakke.', 'V jedenáct obědvali společně a mnozí měli svačinu z domova.']],
      [['Etter vakten var Anna sliten, men fornøyd.', 'Po směně byla Anna unavená, ale spokojená.'], ['Hun skjønte ikke alt som ble sagt, særlig når kollegene snakket dialekt.', 'Nerozuměla všemu, co se říkalo, hlavně když kolegové mluvili nářečím.'], ['Likevel gledet hun seg til neste dag.', 'Přesto se těšila na další den.']]
    ],
    gloss: [['et sykehjem', 'domov pro seniory'], ['å ta imot', 'přivítat, přijmout'], ['et adgangskort', 'přístupová karta'], ['et pauserom', 'odpočívárna'], ['flat struktur', 'plochá hierarchie'], ['en matpakke', 'svačina z domova'], ['en vakt', 'směna'], ['likevel', 'přesto']],
    questions: [
      ['Kde Anna začala pracovat?', 'V domově pro seniory', 'Na pohotovosti', 'Ve škole', 'V hotelu'],
      ['Co Annu nejvíc překvapilo?', 'Že si všichni tykají, i se šéfem', 'Že oběd je až ve dvě', 'Že nikdo nemluví anglicky', 'Že dostala služební auto'],
      ['Čemu Anna nerozuměla?', 'Kolegům, když mluvili nářečím', 'Pracovní smlouvě', 'Jídelnímu lístku', 'Rozpisu směn']
    ],
    note: 'Matpakke, tedy chleba s něčím zabalený v papíru, je norská klasika. Polední pauza bývá krátká, kolem 30 minut, a začíná brzy.'
  },
  {
    id: 'hytta', kind: 'adv', level: 'B1', icon: '🏔️',
    title: 'Na chatě', no: 'Hyttelivet',
    intro: 'Proč Norové tolik milují své chaty a o čem se kvůli nim přou.',
    paras: [
      [['Mange nordmenn har tilgang til en hytte, enten sin egen eller familiens.', 'Mnoho Norů má přístup k chatě, buď vlastní, nebo rodinné.'], ['Det finnes flere hundre tusen hytter i Norge.', 'V Norsku jsou stovky tisíc chat.'], ['Noen ligger ved sjøen, andre høyt oppe på fjellet.', 'Některé stojí u moře, jiné vysoko v horách.']],
      [['Tradisjonelt var hytta enkel: uten strøm og innlagt vann, med utedo og vedovn.', 'Tradičně byla chata prostá: bez elektřiny a tekoucí vody, s kadibudkou a kamny na dřevo.'], ['I dag har mange hytter like høy standard som et vanlig hus.', 'Dnes má mnoho chat stejně vysoký standard jako běžný dům.'], ['Dette er et tema som nordmenn gjerne diskuterer: Skal hytta være enkel eller komfortabel?', 'O tom Norové rádi debatují: Má být chata prostá, nebo pohodlná?']],
      [['I påsken drar mange på fjellet for å gå på ski.', 'O Velikonocích jezdí mnozí do hor lyžovat.'], ['Da hører det med å spise appelsiner og sjokolade og å lese påskekrim.', 'K tomu patří jíst pomeranče a čokoládu a číst velikonoční detektivky.'], ['Om sommeren bader man, fisker og griller.', 'V létě se koupe, rybaří a griluje.']],
      [['For mange handler hyttelivet om å koble av fra hverdagen.', 'Pro mnohé je chata hlavně o tom vypnout od všedních dní.'], ['Man går tur, spiller kort og prater uten stress.', 'Chodí se na túry, hrají se karty a povídá se bez stresu.'], ['Mobilen får gjerne ligge i skuffen.', 'Mobil klidně zůstane v šuplíku.']]
    ],
    gloss: [['en hytte', 'chata'], ['innlagt vann', 'tekoucí voda'], ['en utedo', 'kadibudka'], ['en vedovn', 'kamna na dřevo'], ['påsken', 'Velikonoce'], ['en påskekrim', 'velikonoční detektivka'], ['å koble av', 'vypnout, odpočinout si'], ['en skuff', 'šuplík']],
    questions: [
      ['Jaká byla tradiční norská chata?', 'Bez elektřiny, s kadibudkou', 'S bazénem a saunou', 'Vždycky u moře', 'Uprostřed města'],
      ['Co dělá hodně Norů o Velikonocích?', 'Jezdí do hor lyžovat', 'Jezdí k moři plavat', 'Zůstávají ve městě', 'Jezdí do ciziny'],
      ['O čem Norové rádi debatují?', 'Jestli má být chata prostá, nebo pohodlná', 'Kolik stojí elektřina', 'Kdo bude uklízet', 'Kde je nejlepší pláž']
    ],
    note: 'Påskekrim: o Velikonocích vycházejí nové detektivky a krimi seriály, krátké příběhy bývaly i na krabicích od mléka.'
  },
  {
    id: 'klage', kind: 'adv', level: 'B1', icon: '📧',
    title: 'Reklamační e-mail', no: 'En klage på e-post',
    intro: 'Nová pračka teče. Takhle se píše věcná reklamace.',
    paras: [
      [['Hei!', 'Dobrý den,'], ['Jeg bestilte en vaskemaskin i nettbutikken deres 3. mars, ordrenummer 45821.', '3. března jsem si ve vašem e-shopu objednala pračku, číslo objednávky 45821.'], ['Maskinen ble levert 10. mars, men den virker ikke som den skal.', 'Pračka byla doručena 10. března, ale nefunguje, jak má.']],
      [['Den lekker vann under hver vask, og displayet viser en feilkode.', 'Při každém praní z ní teče voda a na displeji se ukazuje chybový kód.'], ['Jeg har fulgt bruksanvisningen nøye, så feilen skyldes ikke meg.', 'Postupovala jsem přesně podle návodu, takže chyba není na mé straně.']],
      [['Ifølge forbrukerkjøpsloven har jeg rett til reparasjon eller ny vare.', 'Podle zákona o spotřebitelských nákupech mám nárok na opravu nebo nové zboží.'], ['Jeg ønsker helst å få en ny maskin så snart som mulig.', 'Nejraději bych co nejdřív dostala novou pračku.'], ['Kan dere gi meg beskjed innen en uke om hvordan dere vil løse saken?', 'Můžete mi do týdne dát vědět, jak věc vyřešíte?']],
      [['Vedlagt finner dere kvitteringen og et bilde av feilkoden.', 'V příloze najdete účtenku a fotku chybového kódu.'], ['Med vennlig hilsen', 'S pozdravem'], ['Anna Nováková', 'Anna Nováková']]
    ],
    gloss: [['å bestille', 'objednat'], ['et ordrenummer', 'číslo objednávky'], ['å lekke', 'téct, prosakovat'], ['en feilkode', 'chybový kód'], ['en bruksanvisning', 'návod k použití'], ['å skyldes', 'být způsoben'], ['forbrukerkjøpsloven', 'zákon o spotřebitelských nákupech'], ['vedlagt', 'v příloze']],
    questions: [
      ['Co je s pračkou špatně?', 'Teče z ní voda a hlásí chybu', 'Nejde zapnout', 'Je moc hlučná', 'Má jinou barvu'],
      ['Co Anna chce?', 'Novou pračku', 'Peníze zpět', 'Slevu', 'Druhou pračku zdarma'],
      ['Co k e-mailu přikládá?', 'Účtenku a fotku chyby', 'Návod', 'Smlouvu', 'Nic']
    ],
    note: 'Formální e-mail: věcně, s čísly a daty, jasně řekni, co chceš, a dej termín. Na konci „Med vennlig hilsen“. Přesně tohle se hodí u písemné části B1.'
  },
  {
    id: 'jante', kind: 'adv', level: 'B2', icon: '🤫',
    title: 'Zákon Jante', no: 'Janteloven',
    intro: '„Nemysli si, že jsi něco.“ Nepsané pravidlo, o kterém Skandinávci debatují dodnes.',
    paras: [
      [['I 1933 ga den dansk-norske forfatteren Aksel Sandemose ut romanen «En flyktning krysser sitt spor».', 'V roce 1933 vydal dánsko-norský spisovatel Aksel Sandemose román „Uprchlík křižuje svou stopu“.'], ['Her beskriver han den lille, fiktive byen Jante, der et sett med uskrevne regler styrer folks liv.', 'Popisuje v něm malé smyšlené městečko Jante, kde životy lidí řídí soubor nepsaných pravidel.'], ['Den første regelen lyder: «Du skal ikke tro at du er noe.»', 'První pravidlo zní: „Nemysli si, že jsi něco.“']],
      [['Begrepet janteloven brukes i dag om en holdning der man ikke skal skille seg ut eller skryte av seg selv.', 'Pojem zákon Jante se dnes používá pro postoj, kdy člověk nemá vyčnívat ani se chlubit.'], ['Mange mener at den preger de skandinaviske landene, der beskjedenhet blir sett på som en dyd.', 'Mnozí soudí, že poznamenává skandinávské země, kde se skromnost považuje za ctnost.']],
      [['Kritikere hevder at janteloven hemmer kreativitet og gründerånd.', 'Kritici tvrdí, že zákon Jante brzdí kreativitu a podnikavost.'], ['Hvis det å lykkes blir sett på med mistenksomhet, tør færre å satse.', 'Když se na úspěch hledí s podezřením, odváží se riskovat méně lidí.'], ['Andre peker på at den samme holdningen har bidratt til et samfunn med små forskjeller og høy grad av tillit.', 'Jiní upozorňují, že tentýž postoj přispěl ke společnosti s malými rozdíly a vysokou mírou důvěry.']],
      [['Spørsmålet er om janteloven fortsatt står like sterkt.', 'Otázkou je, jestli je zákon Jante pořád stejně silný.'], ['Sosiale medier har gjort det mer akseptert å vise fram suksess, særlig blant unge.', 'Sociální sítě udělaly ukazování úspěchu přijatelnějším, hlavně mezi mladými.'], ['Likevel synes nok mange nordmenn fortsatt at det er flaut å skryte.', 'Přesto je asi mnoha Norům pořád trapné se chlubit.']]
    ],
    gloss: [['et begrep', 'pojem'], ['å skille seg ut', 'vyčnívat, odlišovat se'], ['å skryte', 'chlubit se'], ['beskjedenhet', 'skromnost'], ['en dyd', 'ctnost'], ['å hemme', 'brzdit'], ['gründerånd', 'podnikavost'], ['mistenksomhet', 'podezíravost'], ['å satse', 'vsadit na něco, riskovat']],
    questions: [
      ['Odkud pochází pojem janteloven?', 'Z románu Aksela Sandemoseho', 'Ze starého zákoníku', 'Z norské ústavy', 'Z lidové pohádky'],
      ['Co kritici zákonu Jante vyčítají?', 'Brzdí kreativitu a podnikavost', 'Zvyšuje nerovnost', 'Vede k chlubení', 'Ničí tradice'],
      ['Co podle textu změnily sociální sítě?', 'Ukazovat úspěch je přijatelnější', 'Lidé jsou skromnější', 'Zákon Jante zesílil', 'Mladí víc čtou']
    ],
    note: 'V debatě uslyšíš „Det er litt jantelov over det“, když někdo někoho shazuje za jeho úspěch.'
  },
  {
    id: 'oljefond', kind: 'adv', level: 'B2', icon: '🛢️',
    title: 'Debatní článek: ropný fond', no: 'Debattinnlegg: Hold fast ved handlingsregelen',
    intro: 'Čtenář novin argumentuje, proč by stát neměl utrácet víc z ropného fondu.',
    paras: [
      [['Statens pensjonsfond utland, bedre kjent som oljefondet, har blitt et av verdens største investeringsfond.', 'Státní penzijní fond Zahraničí, známější jako ropný fond, se stal jedním z největších investičních fondů na světě.'], ['Ifølge handlingsregelen skal staten over tid ikke bruke mer enn den forventede avkastningen, rundt tre prosent av fondet i året.', 'Podle fiskálního pravidla nemá stát dlouhodobě utrácet víc než očekávaný výnos, zhruba tři procenta fondu ročně.']],
      [['Jeg mener at vi bør holde fast ved denne regelen.', 'Myslím, že bychom se tohoto pravidla měli držet.'], ['For det første tilhører pengene også framtidige generasjoner.', 'Zaprvé, ty peníze patří i budoucím generacím.'], ['For det andre kan en kraftig økning i pengebruken føre til høyere priser og renter, noe som rammer vanlige folk.', 'Zadruhé, prudký nárůst utrácení může vést k vyšším cenám a úrokům, což dopadne na obyčejné lidi.']],
      [['Tilhengerne av mer pengebruk har et poeng: Behovene i helsevesenet og eldreomsorgen øker.', 'Zastánci většího utrácení mají v jednom pravdu: potřeby zdravotnictví a péče o seniory rostou.'], ['Likevel er løsningen ikke å tømme sparegrisen, men å prioritere tydeligere.', 'Řešením ale není vybrat prasátko, nýbrž jasněji stanovit priority.']],
      [['Oljen er en ikke-fornybar ressurs.', 'Ropa je neobnovitelný zdroj.'], ['Avslutningsvis vil jeg understreke at det å spare er et ansvar vi har overfor barna våre.', 'Na závěr chci zdůraznit, že spořit je odpovědnost, kterou máme vůči svým dětem.'], ['Kristian, 54 år, Stavanger', 'Kristian, 54 let, Stavanger']]
    ],
    gloss: [['handlingsregelen', 'fiskální pravidlo'], ['en avkastning', 'výnos'], ['å holde fast ved', 'držet se'], ['å ramme', 'postihnout, dopadnout na'], ['en tilhenger', 'zastánce'], ['eldreomsorg', 'péče o seniory'], ['å tømme', 'vyprázdnit'], ['en sparegris', 'prasátko'], ['overfor', 'vůči']],
    questions: [
      ['Jaký názor má autor?', 'Fiskální pravidlo se má zachovat', 'Z fondu by se mělo utrácet víc', 'Fond by se měl zrušit', 'Peníze by se měly rozdat lidem'],
      ['Čeho se autor obává při větším utrácení?', 'Vyšších cen a úroků', 'Nižších daní', 'Nezaměstnanosti', 'Odchodu firem'],
      ['V čem dává autor druhé straně za pravdu?', 'Potřeby zdravotnictví a péče o seniory rostou', 'Ropa je obnovitelná', 'Fond je malý', 'Děti nechtějí spořit']
    ],
    note: 'Debattinnlegg má jasnou stavbu: teze, argumenty (For det første… For det andre…), protiargument a závěr (Avslutningsvis…). Přesně tak se píše i u zkoušky B2.'
  },
  {
    id: 'hjemmekontor', kind: 'adv', level: 'B2', icon: '🏡',
    title: 'Komentář: home office', no: 'Kommentar: Hjemmekontorets tid er ikke forbi',
    intro: 'Novinářka zvažuje, jestli se máme vrátit do kanceláří.',
    paras: [
      [['Under pandemien ble hjemmekontor plutselig normalen for hundretusener av arbeidstakere.', 'Během pandemie se home office náhle stal normou pro statisíce zaměstnanců.'], ['Nå vil flere arbeidsgivere ha de ansatte tilbake på kontoret, i hvert fall noen dager i uka.', 'Teď chce víc zaměstnavatelů mít lidi zpátky v kanceláři, aspoň několik dní v týdnu.']],
      [['Argumentene er velkjente: Kreativitet oppstår i uformelle samtaler ved kaffemaskinen, og nyansatte lærer best ved å se hvordan erfarne kolleger jobber.', 'Argumenty jsou známé: kreativita vzniká při neformálních rozhovorech u kávovaru a nováčci se nejlíp učí, když vidí, jak pracují zkušení kolegové.'], ['Det er vanskelig å være uenig i dette.', 'S tím se těžko nesouhlasí.']],
      [['Samtidig viser undersøkelser at mange opplever at de får mer gjort hjemme, uten avbrytelser.', 'Zároveň průzkumy ukazují, že mnoho lidí má pocit, že doma udělají víc, bez vyrušování.'], ['For småbarnsforeldre kan spart reisetid utgjøre forskjellen mellom et stressende og et overkommelig liv.', 'Pro rodiče malých dětí může ušetřený čas na cestu znamenat rozdíl mezi stresujícím a zvládnutelným životem.']],
      [['Løsningen ligger trolig et sted i midten.', 'Řešení leží nejspíš někde uprostřed.'], ['Fleksibilitet bør ikke ses på som et frynsegode, men som et verktøy for å beholde dyktige folk.', 'Flexibilita by se neměla brát jako benefit, ale jako nástroj, jak si udržet schopné lidi.'], ['Bedrifter som nekter, risikerer å tape kampen om arbeidskraften.', 'Firmy, které ji odmítají, riskují, že prohrají boj o pracovní sílu.']]
    ],
    gloss: [['å oppstå', 'vzniknout'], ['uformell', 'neformální'], ['en nyansatt', 'nováček (v práci)'], ['en avbrytelse', 'vyrušení'], ['å utgjøre', 'představovat, tvořit'], ['overkommelig', 'zvládnutelný'], ['et frynsegode', 'benefit'], ['å beholde', 'udržet si'], ['arbeidskraft', 'pracovní síla']],
    questions: [
      ['Co dnes chce víc zaměstnavatelů?', 'Mít lidi zpátky v kanceláři', 'Zrušit kanceláře', 'Zkrátit pracovní dobu', 'Přijmout víc nováčků'],
      ['Který argument pro kancelář autorka uznává?', 'Kreativita vzniká při neformálních rozhovorech', 'Doma se nedá pracovat', 'Kancelář je levnější', 'Lidé rádi dojíždějí'],
      ['K jakému závěru autorka dochází?', 'Řešení je uprostřed, flexibilita pomáhá udržet lidi', 'Home office by se měl zakázat', 'Kanceláře jsou zbytečné', 'Na tom vůbec nezáleží']
    ],
    note: 'Kommentar je názorový článek novináře. Všimni si spojovacích výrazů: samtidig, trolig, i hvert fall, ikke … men …'
  }
);

/* ---------- Dialogy B1 a B2 ---------- */
DIALOGS.push(
  {
    id: 'intervju', icon: '💼', level: 'B1', week: 25, title: 'Pracovní pohovor', no: 'Jobbintervju',
    setting: 'Anna má pohovor na místo zdravotní sestry v Bergenu.',
    lines: [
      ['Morten', 'Velkommen, Anna. Fint at du kunne komme. Kan du fortelle litt om deg selv?', 'Vítej, Anno. Jsem rád, že jsi mohla přijít. Můžeš nám říct něco o sobě?'],
      ['Anna', 'Takk. Jeg er utdannet sykepleier fra Tsjekkia og har jobbet åtte år på et sykehus i Brno.', 'Děkuju. Jsem vystudovaná zdravotní sestra z Česka a osm let jsem pracovala v nemocnici v Brně.'],
      ['Morten', 'Og hvorfor søker du akkurat denne stillingen?', 'A proč se hlásíš právě na tohle místo?'],
      ['Anna', 'Jeg har lyst til å jobbe med eldre, og jeg har hørt mye bra om arbeidsmiljøet her.', 'Chci pracovat se seniory a slyšela jsem hodně dobrého o zdejším pracovním prostředí.'],
      ['Morten', 'Hva vil du si er dine sterke sider?', 'Co bys řekla, že jsou tvoje silné stránky?'],
      ['Anna', 'Jeg er tålmodig og pålitelig, og jeg holder hodet kaldt når noe uventet skjer.', 'Jsem trpělivá a spolehlivá a zachovám chladnou hlavu, když se stane něco nečekaného.'],
      ['Morten', 'Og svake sider?', 'A slabé stránky?'],
      ['Anna', 'Norsken min er ikke perfekt ennå, men jeg tar kurs to kvelder i uka.', 'Moje norština ještě není dokonalá, ale chodím na kurz dva večery v týdnu.'],
      ['Morten', 'Det høres bra ut. Stillingen er på åtti prosent, med turnus og hver tredje helg. Passer det?', 'To zní dobře. Je to úvazek na osmdesát procent, se směnami a každým třetím víkendem. Vyhovuje ti to?'],
      ['Anna', 'Ja, det passer fint. Når kan jeg forvente å høre fra dere?', 'Ano, to mi vyhovuje. Kdy se můžu těšit, že se ozvete?'],
      ['Morten', 'Vi gir beskjed innen fredag. Har du noen spørsmål til oss?', 'Dáme vědět do pátku. Máš na nás nějaké otázky?'],
      ['Anna', 'Ja, får nyansatte opplæring de første ukene?', 'Ano. Mají noví zaměstnanci v prvních týdnech zaškolení?'],
      ['Morten', 'Absolutt. Du går sammen med en erfaren kollega de tre første vaktene.', 'Určitě. První tři směny budeš chodit se zkušenou kolegyní.']
    ],
    questions: [
      ['Jak dlouho Anna pracovala v Brně?', 'osm let', 'tři roky', 'dva roky', 'deset let'],
      ['Jakou slabinu Anna přiznává?', 'norštinu', 'netrpělivost', 'nespolehlivost', 'chybějící praxi'],
      ['Kdy se Anna dozví výsledek?', 'do pátku', 'zítra', 'za měsíc', 'hned na místě']
    ],
    note: 'Norský pohovor bývá dost neformální: tyká se, o slabinách se mluví otevřeně a otázka „Har du noen spørsmål til oss?“ přijde vždycky. Měj nějakou připravenou.'
  },
  {
    id: 'visning', icon: '🔑', level: 'B1', week: 27, title: 'Prohlídka bytu', no: 'På visning',
    setting: 'Anna a Tomáš si v Trondheimu prohlížejí byt k pronájmu.',
    lines: [
      ['Ingrid', 'Hei, kom inn! Leiligheten er på seksti kvadratmeter, med to soverom.', 'Ahoj, pojďte dál! Byt má šedesát metrů čtverečních a dvě ložnice.'],
      ['Anna', 'Så lyst og fint! Hvor mye er husleia?', 'Je tu tolik světla! Kolik je nájem?'],
      ['Ingrid', 'Fjorten tusen i måneden. Strøm kommer i tillegg.', 'Čtrnáct tisíc měsíčně. Elektřina se platí zvlášť.'],
      ['Tomáš', 'Hva med internett og fellesutgifter?', 'A co internet a poplatky za společné prostory?'],
      ['Ingrid', 'Det er inkludert. Depositumet er tre måneders leie.', 'Ty jsou v ceně. Kauce je trojnásobek měsíčního nájmu.'],
      ['Anna', 'Er det lov å ha katt?', 'Smí se tu mít kočka?'],
      ['Ingrid', 'Det må jeg tenke på. Jeg er litt redd for at den ødelegger gulvet.', 'To si musím rozmyslet. Trochu se bojím, že by zničila podlahu.'],
      ['Tomáš', 'Hun er gammel og veldig rolig. Hun ligger på sofaen hele dagen.', 'Je stará a hrozně klidná. Celý den leží na gauči.'],
      ['Ingrid', 'Haha, greit. Det går sikkert fint.', 'Haha, dobře. To bude určitě v pohodě.'],
      ['Anna', 'Hvor lang er leiekontrakten?', 'Na jak dlouho je nájemní smlouva?'],
      ['Ingrid', 'Tre år, med tre måneders oppsigelsestid.', 'Na tři roky, s tříměsíční výpovědní lhůtou.'],
      ['Tomáš', 'Vi er veldig interessert. Hvordan går vi fram?', 'Máme velký zájem. Jak máme postupovat?'],
      ['Ingrid', 'Send meg en e-post med litt om dere og en referanse fra forrige utleier.', 'Pošlete mi e-mail s pár řádky o sobě a referencí od předchozího pronajímatele.']
    ],
    questions: [
      ['Kolik je nájem?', '14 000 korun měsíčně', '4 000 korun měsíčně', '40 000 korun měsíčně', '14 000 korun ročně'],
      ['Co není v ceně?', 'elektřina', 'internet', 'poplatky za společné prostory', 'nic, všechno je v ceně'],
      ['Co mají Anna a Tomáš poslat?', 'e-mail s referencí', 'kauci hned', 'kopii pasu', 'fotku kočky']
    ],
    note: 'Na prohlídku (visning) chodí v Norsku hodně lidí najednou, takže reference od předchozího pronajímatele hodně pomůže. Inzeráty se hledají hlavně na finn.no.'
  },
  {
    id: 'fastlegen', icon: '🩺', level: 'B1', week: 30, title: 'U praktické lékařky', no: 'Hos fastlegen',
    setting: 'Tomáš už pár týdnů špatně spí a jde ke své lékařce.',
    lines: [
      ['Legen', 'Hei, Tomáš. Hva kan jeg hjelpe deg med i dag?', 'Ahoj, Tomáši. S čím ti dnes můžu pomoct?'],
      ['Tomáš', 'Jeg har sovet dårlig i et par uker, og jeg er sliten hele tiden.', 'Už pár týdnů špatně spím a jsem pořád unavený.'],
      ['Legen', 'Har det skjedd noe spesielt i det siste? Mye stress på jobben, kanskje?', 'Stalo se v poslední době něco zvláštního? Třeba hodně stresu v práci?'],
      ['Tomáš', 'Ja, vi har fått ny sjef og mange nye oppgaver. Jeg tenker på jobben om kvelden.', 'Ano, máme nového šéfa a spoustu nových úkolů. Večer myslím na práci.'],
      ['Legen', 'Det er en vanlig årsak. Hvor mye kaffe drikker du om dagen?', 'To je častá příčina. Kolik kávy denně vypiješ?'],
      ['Tomáš', 'Kanskje fem eller seks kopper. Den siste rundt klokka åtte om kvelden.', 'Možná pět nebo šest šálků. Poslední kolem osmé večer.'],
      ['Legen', 'Der har vi kanskje noe. Prøv å ikke drikke kaffe etter klokka to.', 'Tak tady možná něco máme. Zkus nepít kávu po druhé hodině.'],
      ['Tomáš', 'Det blir tøft, men jeg skal prøve. Kan jeg få sovetabletter?', 'To bude těžké, ale zkusím to. Můžu dostat prášky na spaní?'],
      ['Legen', 'Jeg vil helst vente med det. Sovetabletter kan gi bivirkninger og bli vanedannende.', 'S tím bych radši počkala. Prášky na spaní můžou mít vedlejší účinky a být návykové.'],
      ['Tomáš', 'Hva kan jeg gjøre i stedet?', 'Co můžu dělat místo toho?'],
      ['Legen', 'Gå en tur hver dag, og legg bort mobilen en time før du legger deg.', 'Choď každý den na procházku a hodinu před spaním odlož mobil.'],
      ['Tomáš', 'Og hvis det ikke blir bedre?', 'A když se to nezlepší?'],
      ['Legen', 'Da bestiller du en ny time om tre uker, så tar vi en blodprøve og snakker videre.', 'Tak se za tři týdny znovu objednej, uděláme krevní test a probereme to dál.']
    ],
    questions: [
      ['Proč Tomáš špatně spí?', 'stres v práci a moc kávy', 'bolí ho záda', 'má hlučného souseda', 'má malé dítě'],
      ['Proč lékařka nechce předepsat prášky?', 'mají vedlejší účinky a jsou návykové', 'jsou drahé', 'nejsou v lékárně', 'Tomáš je na ně alergický'],
      ['Co má Tomáš udělat, když se to nezlepší?', 'objednat se znovu za tři týdny', 'jít na pohotovost', 'vzít si dovolenou', 'pít víc kávy']
    ],
    note: 'Norští lékaři jsou s léky opatrní. Často nejdřív doporučí pohyb, spánkový režim a „vente og se“, tedy počkat a uvidět.'
  },
  {
    id: 'middag', icon: '🍷', level: 'B2', week: 44, title: 'Debata u večeře', no: 'Diskusjon rundt middagsbordet',
    setting: 'Anna je na večeři u norských přátel. Řeč přijde na elektroauta a ropu.',
    lines: [
      ['Erik', 'Har dere sett at nesten alle nye biler som selges i Norge nå er elbiler?', 'Viděli jste, že skoro všechna nová auta, co se v Norsku prodají, jsou teď elektroauta?'],
      ['Siri', 'Ja, det er jo fantastisk. Vi er verdensledende!', 'Jo, to je přece fantastické. Jsme světová špička!'],
      ['Anna', 'Men er det ikke litt paradoksalt? Norge tjener jo samtidig enorme summer på olje og gass.', 'Ale není to trochu paradoxní? Norsko přece zároveň vydělává obrovské peníze na ropě a plynu.'],
      ['Erik', 'Der setter du fingeren på et ømt punkt. Mange nordmenn synes det er ubehagelig.', 'Tady jsi sáhla na citlivé místo. Spoustě Norů je to nepříjemné.'],
      ['Siri', 'Jeg ser det annerledes. Hvis vi ikke selger olje, kjøper verden den bare fra andre land.', 'Já to vidím jinak. Když ropu nebudeme prodávat my, svět ji prostě koupí jinde.'],
      ['Anna', 'Det argumentet har jeg hørt før, men holder det egentlig? Da kan man jo forsvare nesten hva som helst.', 'Ten argument už jsem slyšela, ale obstojí vůbec? Takhle se dá obhájit skoro cokoli.'],
      ['Erik', 'Godt poeng. Samtidig er det mange arbeidsplasser som avhenger av oljenæringen, særlig på Vestlandet.', 'Dobrý postřeh. Zároveň na ropném průmyslu závisí spousta pracovních míst, hlavně na západě.'],
      ['Siri', 'Nettopp. Omstillingen må skje gradvis, ellers mister folk jobben.', 'Přesně. Přechod musí být postupný, jinak lidi přijdou o práci.'],
      ['Anna', 'Enig i det, men spørsmålet er hvor gradvis. Klimaet venter ikke på oss.', 'S tím souhlasím, ale otázka je, jak postupný. Klima na nás čekat nebude.'],
      ['Erik', 'Ærlig talt tror jeg ikke vi blir enige i kveld. Skal vi ta dessert?', 'Upřímně, dneska se asi neshodneme. Dáme si dezert?'],
      ['Siri', 'Ja! Det er i hvert fall noe vi er enige om.', 'Jo! Na tom se aspoň shodneme.']
    ],
    questions: [
      ['Co Anně připadá paradoxní?', 'Norsko jezdí elektricky, ale vydělává na ropě', 'Elektroauta jsou drahá', 'Norové nejezdí autem', 'Ropa dochází'],
      ['Jaký argument používá Siri?', 'Když ropu neprodá Norsko, prodají ji jiní', 'Ropa je ekologická', 'Elektroauta škodí přírodě', 'Klima se nemění'],
      ['Na čem se nakonec shodnou?', 'na dezertu', 'na ropě', 'na elektroautech', 'na ničem']
    ],
    note: 'Norové debatují rádi, ale věcně a klidně. Užitečné obraty: Der setter du fingeren på…, Godt poeng, Jeg ser det annerledes, Enig i det, men… Hádka u stolu se nenosí.'
  },
  {
    id: 'lonn', icon: '💰', level: 'B2', week: 38, title: 'Vyjednávání o platu', no: 'Lønnssamtale',
    setting: 'Anna je v práci rok a jde za vedoucím vyjednat vyšší plat.',
    lines: [
      ['Anna', 'Takk for at du tok deg tid. Jeg ville gjerne snakke om lønnen min.', 'Díky, že sis udělal čas. Chtěla bych mluvit o svém platu.'],
      ['Morten', 'Selvfølgelig. Hva tenker du?', 'Samozřejmě. Co máš na mysli?'],
      ['Anna', 'Jeg har nå jobbet her i et år. I løpet av den tiden har jeg tatt på meg mer ansvar, blant annet opplæring av nyansatte.', 'Pracuju tu teď rok. Za tu dobu jsem na sebe vzala víc odpovědnosti, mimo jiné zaškolování nováčků.'],
      ['Morten', 'Det stemmer, og det setter vi stor pris på.', 'To je pravda a moc si toho vážíme.'],
      ['Anna', 'Jeg har også sett på statistikken, og lønnen min ligger under gjennomsnittet for sykepleiere med min erfaring.', 'Podívala jsem se taky do statistik a můj plat je pod průměrem pro sestry s mou praxí.'],
      ['Morten', 'Jeg forstår. Det er bare det at budsjettet i år er veldig stramt.', 'Rozumím. Jde jen o to, že letošní rozpočet je hodně napjatý.'],
      ['Anna', 'Det skjønner jeg. Men jeg mener at en justering på rundt fire prosent ville vært rimelig.', 'To chápu. Ale myslím, že úprava zhruba o čtyři procenta by byla přiměřená.'],
      ['Morten', 'Fire prosent blir vanskelig. Jeg kan tilby to nå, og så tar vi en ny vurdering til høsten.', 'Čtyři procenta budou těžká. Můžu nabídnout dvě teď a na podzim to znovu posoudíme.'],
      ['Anna', 'Kan vi i så fall avtale at jeg får ansvaret for opplæringen formelt, med et tillegg?', 'Můžeme se v tom případě domluvit, že dostanu zaškolování oficiálně na starost, s příplatkem?'],
      ['Morten', 'Det er en god idé. Det kan jeg ta opp med HR.', 'To je dobrý nápad. To můžu probrat s personálním.'],
      ['Anna', 'Flott. Kan vi få det skriftlig når det er avklart?', 'Skvělé. Můžeme to mít písemně, až to bude jasné?'],
      ['Morten', 'Selvsagt. Jeg sender deg en e-post innen to uker.', 'Samozřejmě. Pošlu ti e-mail do dvou týdnů.']
    ],
    questions: [
      ['Jaké argumenty Anna používá?', 'víc odpovědnosti a plat pod průměrem', 'je ve firmě dlouho', 'má malé děti', 'má nabídku jinde'],
      ['Co Morten nabízí?', '2 % teď a nové posouzení na podzim', '4 % hned', 'nic', 'vánoční prémii'],
      ['Co Anna navrhne navíc?', 'oficiální odpovědnost za zaškolování s příplatkem', 'víc dovolené', 'kratší úvazek', 'služební auto']
    ],
    note: 'V Norsku se platy většinou upravují jednou ročně (lønnsoppgjør), často přes odbory. Pomáhají data: SSB zveřejňuje průměrné platy podle profesí.'
  },
  {
    id: 'nabokonflikt', icon: '🐕', level: 'B2', week: 48, title: 'Spor se sousedem', no: 'En vanskelig nabosamtale',
    setting: 'Soused Geir přijde říct, že pes Anny a Tomáše štěká, když jsou v práci.',
    lines: [
      ['Geir', 'Unnskyld at jeg forstyrrer. Har du et øyeblikk?', 'Promiň, že ruším. Máš chvilku?'],
      ['Anna', 'Ja da, hva gjelder det?', 'Jasně, o co jde?'],
      ['Geir', 'Det er hunden deres. Den bjeffer nesten hele dagen når dere er på jobb. Jeg jobber hjemmefra, og det er ganske slitsomt.', 'Jde o vašeho psa. Štěká skoro celý den, když jste v práci. Pracuju z domova a je to dost vyčerpávající.'],
      ['Anna', 'Å nei, det ante jeg ikke. Det må være kjempeirriterende. Beklager!', 'Ach ne, to jsem netušila. To musí být hrozně otravné. Promiň!'],
      ['Geir', 'Jeg ville si ifra direkte, i stedet for å gå til styret.', 'Chtěl jsem ti to říct přímo, místo abych šel za výborem.'],
      ['Anna', 'Det setter jeg pris på. Hvor lenge har det pågått?', 'Toho si vážím. Jak dlouho to už trvá?'],
      ['Geir', 'Et par uker, kanskje siden dere begynte å jobbe lengre dager.', 'Pár týdnů, možná od té doby, co pracujete déle.'],
      ['Anna', 'Det stemmer. Han er nok ensom. Vi kan finne en hundelufter som tar ham med ut midt på dagen.', 'To sedí. Asi se cítí sám. Můžeme najít venčitele, který ho v poledne vezme ven.'],
      ['Geir', 'Det høres lurt ut. Egentlig kunne jeg gått tur med ham selv innimellom. Jeg liker hunder.', 'To zní rozumně. Vlastně bych ho mohl občas vyvenčit sám. Mám psy rád.'],
      ['Anna', 'Mener du det? Det hadde vært fantastisk! Da får du selvfølgelig en nøkkel.', 'Myslíš to vážně? To by bylo skvělé! Samozřejmě dostaneš klíč.'],
      ['Geir', 'Avtale. La oss prøve en uke og se hvordan det går.', 'Platí. Zkusme to týden a uvidíme, jak to půjde.'],
      ['Anna', 'Tusen takk for at du tok det opp på en så hyggelig måte.', 'Moc děkuju, že jsi to otevřel tak hezky.']
    ],
    questions: [
      ['Proč si Geir stěžuje?', 'pes štěká, když jsou v práci', 'pes kouše', 'hlučná hudba', 'auto na jeho místě'],
      ['Proč Geir nešel za výborem?', 'chtěl to říct přímo', 'výbor nefunguje', 'nezná nikoho z výboru', 'výbor je na dovolené'],
      ['Jak to nakonec vyřeší?', 'Geir bude psa občas venčit', 'dají psa pryč', 'Geir se odstěhuje', 'koupí obojek proti štěkání']
    ],
    note: '„Å si ifra“ znamená upozornit někoho na problém. Norové konflikty často řeší nepřímo, lístkem na nástěnce. Přímý a zdvořilý rozhovor jako tady je ale nejlepší cesta.'
  }
);

/* ---------- Závěrečné testy podle úrovní ----------
   Podle stavby oficiální zkoušky Norskprøven (HK-dir): čtení, poslech, psaní, ústní část.
   gap: [věta s ___, správně, špatně…, vysvětlení?] */
const LEVEL_EXAMS = {
  A1: {
    name: 'Závěrečný test A1', words: 4, gaps: 4, prep: 0, adj: 0, pron: 0, idioms: 0, plays: 2, slow: true,
    writeLen: '20–40 slov', time: 15,
    read: [
      { title: 'Lapp på døra', text: 'Hei! Jeg er ikke hjemme. Jeg er på butikken og kommer tilbake klokka fire. Nøkkelen ligger under matta. Det er pizza i kjøleskapet. Klem fra mamma',
        q: [['Kde je máma?', 'v obchodě', 'v práci', 'u babičky', 'doma'], ['Kdy se vrátí?', 've 4 hodiny', 've 2 hodiny', 'v 6 hodin', 'zítra'], ['Kde je klíč?', 'pod rohožkou', 'v lednici', 'u souseda', 'v kapse']] },
      { title: 'Invitasjon', text: 'Hei Ola! Jeg har bursdag på lørdag og blir tretti år. Vi har fest hjemme hos meg i Parkveien 12 klokka sju. Det blir mat og musikk. Kan du komme? Svar på SMS. Hilsen Lene',
        q: [['Kolik let bude Lene?', '30', '13', '20', '40'], ['Kdy je oslava?', 'v sobotu v 7', 'v neděli v 7', 'v sobotu ve 12', 'v pátek v 7'], ['Jak má Ola odpovědět?', 'SMS', 'e-mailem', 'zavolat', 'dopisem']] },
      { title: 'Matbutikken', text: 'Matbutikken Sentrum. Åpningstider: mandag til fredag 7–23, lørdag 8–21, søndag stengt. Tilbud denne uka: melk 15 kroner, epler 25 kroner kiloen, brød 30 kroner.',
        q: [['Kdy je obchod zavřený?', 'v neděli', 'v sobotu', 'v pondělí', 'nikdy'], ['Kolik stojí kilo jablek?', '25 korun', '15 korun', '30 korun', '23 korun'], ['V kolik se otevírá v sobotu?', 'v 8', 'v 7', 've 21', 've 23']] }
    ],
    listen: [
      { text: 'Hei, jeg heter Maria. Jeg kommer fra Spania, men jeg bor i Bergen. Jeg er lærer.',
        q: [['Odkud je Maria?', 'ze Španělska', 'z Bergenu', 'z Itálie', 'z Česka'], ['Co dělá?', 'je učitelka', 'je lékařka', 'studuje', 'je kuchařka']] },
      { text: 'Bussen til sentrum går fra holdeplass tre. Neste buss går om fem minutter.',
        q: [['Odkud jede autobus?', 'ze zastávky 3', 'ze zastávky 5', 'z nádraží', 'z letiště'], ['Kdy jede další?', 'za 5 minut', 'za 3 minuty', 'za 15 minut', 'za hodinu']] },
      { text: 'En kaffe og en bolle, takk. – Det blir femtifem kroner. – Kan jeg betale med kort? – Ja, selvfølgelig.',
        q: [['Co si objednává?', 'kávu a sladkou bulku', 'čaj a dort', 'kávu a sendvič', 'dvě kávy'], ['Kolik to stojí?', '55 korun', '15 korun', '50 korun', '45 korun']] },
      { text: 'I dag er det mandag. Jeg jobber fra ni til fire. Etter jobben skal jeg trene.',
        q: [['Jaký je dnes den?', 'pondělí', 'neděle', 'pátek', 'středa'], ['Co bude dělat po práci?', 'cvičit', 'nakupovat', 'vařit', 'spát']] }
    ],
    gap: [
      ['Jeg ___ Anna.', 'heter', 'hete', 'navn', 'å hete'],
      ['Hun ___ i Oslo.', 'bor', 'bo', 'å bo', 'boer'],
      ['Vi har ___ bil.', 'en', 'et', 'den', 'det', 'Bil je rodu mužského: en bil.'],
      ['Jeg bor i ___ hus.', 'et', 'en', 'den', 'ei', 'Hus je rodu středního: et hus.'],
      ['___ heter du?', 'Hva', 'Hvor', 'Når', 'Hvem'],
      ['___ bor du? – I Bergen.', 'Hvor', 'Hva', 'Når', 'Hvorfor'],
      ['I dag ___ jeg på jobb.', 'er', 'være', 'å være', 'var i morgen', 'Sloveso je ve větě vždy na 2. místě: I dag er jeg…']
    ],
    write: [
      { task: 'Napiš krátký vzkaz kamarádovi: sedíš v kavárně, ať přijde. Napiš, kde jsi a do kolika tam budeš.',
        model: 'Hei Jonas! Jeg sitter på kafeen ved stasjonen. Kommer du? Jeg er her til klokka fem. Kaffen er veldig god! Hilsen Petra' },
      { task: 'Napiš pár vět o sobě: jak se jmenuješ, odkud jsi, kde bydlíš a jakými jazyky mluvíš.',
        model: 'Hei! Jeg heter Petra. Jeg kommer fra Tsjekkia. Nå bor jeg i Oslo. Jeg snakker tsjekkisk og engelsk, og jeg lærer norsk.' }
    ],
    speak: [
      ['Představ se: jméno, věk, odkud jsi, kde bydlíš a co děláš.', 'Hei! Jeg heter Petra. Jeg er trettito år gammel. Jeg kommer fra Tsjekkia, men nå bor jeg i Oslo. Jeg jobber på en kafé.'],
      ['Řekni, co ráda děláš ve volném čase.', 'I fritiden liker jeg å gå tur og lese. Jeg liker naturen i Norge. Om kvelden ser jeg på TV eller ringer familien min.']
    ],
    checks: ['Pozdrav a podpis', 'Krátké celé věty se slovesem', 'Aspoň 20 slov', 'Odpověděla jsi na všechno ze zadání']
  },
  A2: {
    name: 'Závěrečný test A2', words: 4, gaps: 3, prep: 2, adj: 2, pron: 1, idioms: 0, plays: 2, slow: true,
    writeLen: '30–50 slov', time: 20,
    read: null, listen: null, write: null, /* doplní se z EXAM_READ, EXAM_LISTEN, EXAM_WRITE */
    gap: [
      ['I går ___ jeg på kino.', 'var', 'er', 'blir', 'være', 'I går = včera, proto minulý čas: var.'],
      ['Jeg har ___ i Norge i to år.', 'bodd', 'bor', 'bodde', 'bo', 'Har + příčestí: har bodd.'],
      ['Han liker ikke kaffe, ___ han drikker te.', 'men', 'og', 'eller', 'fordi'],
      ['Jeg kan ikke komme ___ jeg er syk.', 'fordi', 'men', 'så', 'eller'],
      ['Bilen ___ er rød.', 'min', 'mitt', 'mine', 'meg', 'En bil → bilen min.'],
      ['Huset er ___ enn leiligheten.', 'større', 'stor', 'størst', 'stort', 'Stor – større – størst.'],
      ['Neste år ___ jeg reise til Tromsø.', 'skal', 'skulle', 'har', 'blir', 'Plán do budoucna: skal + infinitiv.']
    ],
    speak: [
      ['Popiš svůj obvyklý den od rána do večera.', 'Jeg står opp klokka halv sju. Jeg spiser frokost og drikker kaffe. Så tar jeg bussen til jobben. Jeg jobber fra åtte til fire. Etter jobben handler jeg og lager middag. Om kvelden trener jeg eller ser en film.'],
      ['Vyprávěj o své poslední dovolené: kde jsi byla, s kým a co jste dělali.', 'I sommer var jeg i Lofoten med kjæresten min. Vi bodde i en rorbu ved sjøen. Vi gikk på fjellet, badet og spiste mye fisk. Det var lyst hele natta! Det var en fantastisk ferie.']
    ],
    checks: ['Pozdrav na začátku a podpis na konci', 'Sloveso je ve větě na 2. místě (I morgen <b>kan</b> jeg…)', 'Aspoň 30 slov', 'Odpověděla jsi na všechno ze zadání']
  },
  B1: {
    name: 'Závěrečný test B1', words: 4, gaps: 4, prep: 2, adj: 1, pron: 0, idioms: 1, plays: 2, slow: false,
    writeLen: '80–120 slov', time: 30,
    read: [
      { title: 'Informasjon fra kommunen', text: 'Fra 1. september blir det endringer i avfallshentingen i Solvik kommune. Matavfall skal nå sorteres i grønne poser og hentes hver uke, mens restavfall hentes annenhver uke. Papir og plast hentes som før, én gang i måneden. Hvis du ikke har fått grønne poser, kan du hente dem gratis på biblioteket eller i nærmeste matbutikk. Glass og metall må du fortsatt levere selv på returpunktene. Har du spørsmål, kan du ringe servicetorget mellom klokka 9 og 15 på hverdager.',
        q: [['Jak často se bude vyvážet zbytkový odpad?', 'každý druhý týden', 'každý týden', 'jednou za měsíc', 'dvakrát týdně'], ['Kde dostaneš zelené pytle?', 'v knihovně nebo v obchodě', 'na radnici za poplatek', 'poštou', 'u popelářů'], ['Co musíš odvézt sama?', 'sklo a kov', 'papír', 'bioodpad', 'plast']] },
      { title: 'Stillingsannonse', text: 'Kafé Bølgen i Tromsø søker en blid og serviceinnstilt medarbeider i 60 prosent stilling fra mars. Arbeidstiden er hovedsakelig ettermiddag og annenhver helg. Vi ser etter deg som har erfaring fra servering og som snakker norsk eller et annet skandinavisk språk. Erfaring som barista er en fordel, men ikke et krav – vi gir opplæring. Vi tilbyr et hyggelig arbeidsmiljø, gratis lunsj og personalrabatt. Søknad med CV sendes via nettsiden vår innen 15. februar.',
        q: [['Jaký je to úvazek?', '60 %', 'plný úvazek', '40 %', 'letní brigáda'], ['Co je podmínkou?', 'praxe v obsluze a norština nebo jiný severský jazyk', 'praxe baristy', 'řidičský průkaz', 'vysoká škola'], ['Co kavárna nabízí?', 'oběd zdarma a slevu pro zaměstnance', 'služební byt', 'vyšší plat o víkendech', 'auto']] },
      { title: 'Flere sykler til jobben', text: 'Stadig flere i de store byene sykler til jobben, også om vinteren. I Oslo har antallet syklister økt kraftig de siste ti årene. Én forklaring er at kommunen har bygget mange nye sykkelveier og fjernet parkeringsplasser i sentrum. Mange arbeidsgivere tilbyr dessuten garderobe og dusj. Likevel er ikke alle fornøyde. Noen bilister klager over at det har blitt vanskeligere å komme seg fram, og flere syklister mener at sykkelveiene ikke blir godt nok brøytet om vinteren.',
        q: [['Proč víc lidí jezdí do práce na kole?', 'nové cyklostezky a méně parkování', 'benzín je drahý', 'metro nejezdí', 'nařizuje to zákon'], ['Co nabízejí zaměstnavatelé?', 'šatnu a sprchu', 'peníze za kilometr', 'kola zdarma', 'kratší pracovní dobu'], ['Na co si stěžují cyklisté?', 'stezky nejsou v zimě dobře uklizené', 'auta jezdí rychle', 'kola jsou drahá', 'chybí stojany']] }
    ],
    listen: [
      { text: 'Hei, dette er en beskjed til Anna Nováková fra legekontoret. Timen din på torsdag må dessverre flyttes, fordi legen er på kurs. Vi kan tilby deg fredag klokka halv ni eller mandag klokka to. Ring oss tilbake på telefon 22 33 44 55. Ha en fin dag!',
        q: [['Proč se termín přesouvá?', 'lékař je na kurzu', 'lékař je nemocný', 'ordinace je zavřená', 'Anna zapomněla'], ['Jaké termíny nabízejí?', 'pátek 8:30 nebo pondělí 14:00', 'čtvrtek 9:00', 'pátek 9:30 nebo pondělí 12:00', 'jen pondělí']] },
      { text: 'Vi gjør oppmerksom på at toget til Bergen i dag går fra spor fire, ikke spor to. På grunn av arbeid på linja blir det buss for tog mellom Voss og Bergen. Reisende må regne med cirka tretti minutters forsinkelse.',
        q: [['Odkud vlak jede?', 'z koleje 4', 'z koleje 2', 'z koleje 3', 'z autobusového nádraží'], ['Co se děje mezi Vossem a Bergenem?', 'jede náhradní autobus', 'vlak jede rychleji', 'trať je zavřená bez náhrady', 'jede loď']] },
      { text: '– Skal vi gå på kino i kveld? – Jeg vet ikke, jeg er ganske sliten etter jobben. – Kom igjen, det er en ny norsk film som har fått kjempegode anmeldelser. – Ok, men da vil jeg ta den tidlige forestillingen, klokka seks. – Greit, jeg kjøper billetter.',
        q: [['Proč druhá osoba váhá?', 'je unavená po práci', 'nemá peníze', 'film má špatné recenze', 'je nemocná'], ['Na kterou projekci půjdou?', 'v 6 hodin', 'v 8 hodin', 'v 9 hodin', 'zítra']] },
      { text: 'Værmelding for helgen: Lørdag blir det skyet med litt regn på Østlandet, men det klarner opp utover ettermiddagen. Søndag ventes sol i hele Sør-Norge, og temperaturen kan komme opp i tjuefem grader. I Nord-Norge blir det kjøligere, med kraftig vind langs kysten.',
        q: [['Jaká bude sobota na východě?', 'zataženo, odpoledne se vyjasní', 'slunečno celý den', 'sněžení', 'bouřky'], ['Kde bude silný vítr?', 'na pobřeží severního Norska', 'v Oslu', 'v horách na jihu', 'nikde']] }
    ],
    gap: [
      ['Jeg blir hjemme fordi jeg ___ tid.', 'ikke har', 'har ikke', 'ikke å ha', 'har ikke ikke', 'Ve vedlejší větě (po fordi, at, som, hvis…) jde ikke PŘED sloveso.'],
      ['___ jeg var liten, bodde vi på landet.', 'Da', 'Når', 'Hvis', 'Om', 'Jednorázově v minulosti = da. Opakovaně nebo v budoucnu = når.'],
      ['Det regnet. ___ gikk vi på tur.', 'Likevel', 'Fordi', 'Selv om', 'Hvis', 'Likevel = přesto. Po něm hned sloveso (V2).'],
      ['Hvis jeg ___ mer penger, ville jeg kjøpt en hytte.', 'hadde', 'har', 'ha', 'hatt', 'Nereálná podmínka: hvis + minulý čas.'],
      ['Huset ___ bygget i 1950.', 'ble', 'blir', 'hadde', 'er å', 'Trpný rod v minulosti: ble + příčestí.'],
      ['Jeg gleder meg ___ ferien.', 'til', 'på', 'for', 'om', 'Å glede seg til = těšit se na.'],
      ['Hun er interessert ___ politikk.', 'i', 'på', 'for', 'av', 'Interessert i = zajímat se o.'],
      ['Derfor ___ ikke på festen.', 'kom jeg', 'jeg kom', 'jeg ikke kom', 'kom ikke jeg', 'Po derfor stojí sloveso na 2. místě: Derfor kom jeg ikke.']
    ],
    write: [
      { task: 'Napiš e-mail jazykové škole: chceš se přihlásit na kurz norštiny B2. Napiš, proč se chceš učit dál a kdy máš čas, a zeptej se na cenu a začátek kurzu.',
        model: 'Hei! Jeg heter Anna Nováková og har lært norsk i to år. Nå har jeg nådd B1-nivå, og jeg vil gjerne melde meg på et B2-kurs hos dere. Jeg jobber som sykepleier og trenger bedre norsk i jobben. Dessuten vil jeg kunne snakke mer flytende med kollegene mine. Jeg jobber turnus, så det passer best med kurs på kveldstid eller i helgene. Kan dere fortelle meg når neste kurs starter, og hva det koster? Er det mulig å ta deler av kurset på nett? Jeg ser fram til å høre fra dere. Med vennlig hilsen Anna Nováková' },
      { task: 'Napiš příspěvek do diskuse: Je lepší bydlet ve městě, nebo na venkově? Napiš svůj názor a aspoň dva důvody.',
        model: 'Etter min mening er det bedre å bo i byen, i hvert fall når man er ung. For det første er det lettere å finne jobb, og man trenger ikke bil fordi kollektivtransporten er god. For det andre skjer det mye: konserter, kafeer, kurs og museer. Selvfølgelig har livet på landet også fordeler. Det er roligere, naturen er nærmere, og boligene er billigere. Når jeg får barn, kan jeg godt tenke meg å flytte ut av byen. Men akkurat nå passer bylivet meg best.' }
    ],
    speak: [
      ['Řekni svůj názor: Je lepší pracovat z domova, nebo v kanceláři? Uveď důvody.', 'Jeg synes det er best med en blanding. Hjemme kan jeg konsentrere meg bedre, og jeg sparer tid fordi jeg ikke må reise. På den andre siden savner jeg kollegene mine når jeg jobber hjemme hele uka. På kontoret er det lettere å spørre om hjelp og å bli kjent med folk. Derfor tror jeg at to dager hjemme og tre dager på kontoret er en god løsning.'],
      ['Popiš problém, který jsi v Norsku musela řešit (úřad, byt, lékař), a jak jsi ho vyřešila.', 'Da jeg kom til Norge, fikk jeg ikke åpnet bankkonto fordi jeg ikke hadde personnummer. Det var frustrerende, for jeg trengte konto for å få lønn. Først ringte jeg Skatteetaten, og de forklarte at jeg måtte bestille time til ID-kontroll. Etter noen uker fikk jeg D-nummer, og da gikk alt mye lettere. Jeg lærte at man må være tålmodig i Norge.']
    ],
    checks: ['Úvod, hlavní část a závěr', 'Spojky: fordi, men, derfor, dessuten…', 'Sloveso na 2. místě i po derfor / likevel', 'Ve vedlejší větě ikke před slovesem', 'Aspoň 80 slov']
  },
  B2: {
    name: 'Závěrečný test B2', words: 5, gaps: 5, prep: 0, adj: 0, pron: 0, idioms: 2, plays: 1, slow: false,
    writeLen: '150–200 slov', time: 40,
    read: [
      { title: 'Kronikk: Språket som inngangsbillett', text: 'Det sies ofte at språket er nøkkelen til integrering. Det er riktig, men bare delvis. Mange innvandrere har bestått norskprøver på høyt nivå uten å få en jobb som samsvarer med utdanningen deres. Samtidig finnes det arbeidsplasser der engelsk har blitt hverdagsspråket, og der norsk knapt blir brukt. Problemet er derfor ikke bare språket, men også nettverk og holdninger hos arbeidsgivere. Undersøkelser har vist at søkere med utenlandskklingende navn sjeldnere blir kalt inn til intervju, selv med samme kvalifikasjoner. Skal vi lykkes, må vi derfor jobbe på to fronter: gode språktilbud og en arbeidsgiverkultur som gir folk en reell sjanse.',
        q: [['Jaký je hlavní názor autora?', 'Jazyk nestačí, důležité jsou i kontakty a postoje zaměstnavatelů', 'Jazyk je jediný klíč k integraci', 'Imigranti se nechtějí učit norsky', 'Angličtina by měla nahradit norštinu'], ['Co ukázaly průzkumy?', 'Uchazeče s cize znějícím jménem zvou na pohovor méně často', 'Imigranti mají horší vzdělání', 'Zaměstnavatelé chtějí jen angličtinu', 'Jazykové zkoušky jsou moc snadné'], ['Co autor navrhuje?', 'jazykové kurzy i změnu kultury zaměstnavatelů', 'zrušit jazykové zkoušky', 'povinnou angličtinu', 'vyšší sociální dávky']] },
      { title: 'Friluftsliv under press?', text: 'Allemannsretten gir alle rett til å ferdes fritt i utmark, også på privat grunn, så lenge man tar hensyn. Retten har lange tradisjoner og står sterkt i den norske folkesjelen. De siste årene har imidlertid populære turmål som Preikestolen og Trolltunga opplevd en kraftig økning i antall besøkende, blant annet på grunn av sosiale medier. Resultatet er slitasje på stiene, søppel og flere redningsaksjoner, ofte fordi turister er dårlig forberedt. Enkelte har derfor foreslått å innføre avgifter eller kvoter på de mest besøkte stedene. Motstanderne advarer mot at dette vil undergrave selve prinsippet om fri ferdsel.',
        q: [['Co zaručuje allemannsretten?', 'volný pohyb přírodou i na soukromých pozemcích', 'stanování v cizích zahradách', 'rybaření bez povolení všude', 'vstup do národních parků za poplatek'], ['Proč roste počet návštěvníků?', 'mimo jiné kvůli sociálním sítím', 'kvůli novým silnicím', 'kvůli levnějšímu vstupnému', 'kvůli poplatkům'], ['Proč odpůrci kritizují poplatky?', 'podkopaly by princip volného pohybu', 'jsou příliš nízké', 'turisté je neplatí', 'přinesou víc odpadu']] },
      { title: 'Firedagersuke – framtidens arbeidsliv?', text: 'Flere bedrifter i Norden har de siste årene eksperimentert med firedagersuke uten lønnskutt. Tilhengerne viser til forsøk der de ansatte rapporterte mindre stress og færre sykedager, mens produktiviteten holdt seg stabil. Kritikerne påpeker imidlertid at modellen passer dårlig i yrker der noen må være til stede hele tiden, som i helsevesenet eller i butikker. Der vil kortere arbeidstid i praksis kreve flere ansatte, noe som øker kostnadene. Dessuten kan presset på de fire dagene bli så stort at gevinsten forsvinner. Om firedagersuka er framtiden, avhenger trolig mer av bransjen enn av viljen.',
        q: [['Co podle zastánců ukázaly pokusy?', 'méně stresu a nemocenských, stejná produktivita', 'vyšší platy', 'víc přesčasů', 'nižší produktivitu'], ['Kde podle kritiků model nefunguje?', 'kde musí být někdo stále přítomen', 'v kancelářích', 'v IT firmách', 'na univerzitách'], ['Jaký je závěr textu?', 'záleží hlavně na oboru', 'čtyřdenní týden bude všude', 'měl by se zakázat', 'zaměstnanci ho nechtějí']] }
    ],
    listen: [
      { text: 'God kveld, og velkommen til nyhetene. Regjeringen la i dag fram et forslag om å øke barnetrygden for familier med lav inntekt. Opposisjonen mener tiltaket er for lite og kommer for sent, mens næringslivet frykter at det vil bidra til økt inflasjon. Forslaget skal behandles i Stortinget før sommeren.',
        q: [['Co vláda navrhla?', 'zvýšit přídavky na děti rodinám s nízkým příjmem', 'snížit daně', 'zvýšit důchody', 'zrušit přídavky na děti'], ['Co tvrdí opozice?', 'opatření je malé a přichází pozdě', 'je příliš drahé', 'je zbytečné', 'plně ho podporuje']] },
      { text: '– Jeg skjønner ikke at folk gidder å stå i kø for å gå opp til Trolltunga. – Nei, men du kan jo ikke nekte folk å oppleve naturen? – Det sier jeg ikke heller. Men kanskje vi burde spre turistene litt mer. Det finnes jo hundrevis av like fine steder. – Der er jeg enig med deg.',
        q: [['Co prvnímu mluvčímu vadí?', 'fronty turistů na slavných místech', 'vstupné', 'špatné počasí', 'zakázané túry'], ['Na čem se shodnou?', 'turisté by se měli víc rozptýlit', 'Trolltunga by se měla zavřít', 'všude by mělo být vstupné', 'na ničem']] },
      { text: 'Hei, dette er Kristin fra personalavdelingen. Jeg ringer angående søknaden din om redusert stilling. Vi har sett på saken, og det er i utgangspunktet mulig å gå ned til åtti prosent fra januar. Men vi trenger en skriftlig bekreftelse fra deg innen fredag, og du må være klar over at det påvirker pensjonsopptjeningen din. Ring meg gjerne hvis du har spørsmål.',
        q: [['O co volaný zaměstnanec žádal?', 'o snížení úvazku', 'o vyšší plat', 'o dovolenou', 'o přeložení'], ['Na co ho Kristin upozorňuje?', 'ovlivní to jeho budoucí důchod', 'přijde o prémie', 'musí změnit oddělení', 'ztratí nárok na dovolenou']] },
      { text: 'Ny forskning fra et norsk universitet tyder på at det å lese på papir gir bedre forståelse av lange tekster enn å lese på skjerm. Forskerne understreker likevel at forskjellen er liten for korte tekster, og at vane spiller en stor rolle. Unge som er vant til å lese digitalt, presterte nesten like godt.',
        q: [['Co výzkum naznačuje?', 'papír dává lepší porozumění dlouhým textům', 'obrazovka je vždy lepší', 'čtení na obrazovce škodí očím', 'mladí nečtou'], ['Kdy je rozdíl malý?', 'u krátkých textů', 'u románů', 'u dětí', 'u učebnic']] }
    ],
    gap: [
      ['___ at det regnet, gikk vi på tur.', 'Til tross for', 'På grunn av', 'Derfor', 'Likevel', 'Til tross for at = navzdory tomu, že.'],
      ['Forslaget ble ___ av et flertall i Stortinget.', 'vedtatt', 'vedtok', 'vedta', 'vedtar', 'Trpný rod: ble + příčestí (vedtatt).'],
      ['Vi må ta ___ til miljøet.', 'hensyn', 'vare', 'stilling', 'del', 'Å ta hensyn til = brát ohled na.'],
      ['Det er viktig å legge vekt ___ samarbeid.', 'på', 'til', 'om', 'for', 'Å legge vekt på = klást důraz na.'],
      ['Resultatet avhenger ___ flere faktorer.', 'av', 'på', 'om', 'for', 'Å avhenge av = záviset na.'],
      ['Hadde jeg visst det, ___ jeg aldri sagt ja.', 'hadde', 'har', 'ville ha', 'skulle', 'Nereálná minulost: Hadde jeg visst det, hadde jeg…'],
      ['Saken dreier seg ___ penger.', 'om', 'av', 'på', 'til', 'Å dreie seg om = jít o, týkat se.'],
      ['Ikke bare er det dyrt, ___ det er også upraktisk.', 'men', 'og', 'så', 'eller', 'Ikke bare …, men også … = nejen …, ale i …'],
      ['Han tok ___ til forslaget på møtet.', 'stilling', 'hensyn', 'vare', 'plass', 'Å ta stilling til = zaujmout postoj k.']
    ],
    write: [
      { task: 'Napiš debatní příspěvek do novin: Měly by se na základních školách zakázat mobily? Uveď argumenty pro i proti a svůj závěr.',
        model: 'Mobilforbud i skolen – en god idé? De siste årene har flere skoler innført mobilforbud, og debatten går høyt. Etter min mening er et forbud riktig vei å gå, i hvert fall i barneskolen. For det første stjeler mobilen konsentrasjon. Selv når telefonen ligger i sekken, tenker mange elever på varslene. For det andre kan et forbud redusere mobbing på sosiale medier i friminuttene, og barna får mer tid til å leke og snakke sammen. På den andre siden hevder kritikere at skolen må lære barna å bruke teknologi på en ansvarlig måte, og at et forbud bare utsetter problemet. Dette er et viktig poeng. Likevel mener jeg at digital kompetanse kan læres på skolens egne datamaskiner, under oppsyn av en lærer. Alt i alt tror jeg at fordelene ved et mobilforbud er større enn ulempene. Skolen bør være et sted for læring og fellesskap, ikke for skjermtid.' },
      { task: 'Napiš formální e-mail obci: ve tvé čtvrti se má zavřít knihovna. Vysvětli, proč je důležitá, a navrhni jiné řešení.',
        model: 'Til Solvik kommune, kulturetaten. Jeg viser til nyheten om at biblioteket på Nordby skal stenges fra nyttår, og jeg vil med dette uttrykke min sterke bekymring. Biblioteket er langt mer enn et sted å låne bøker. For mange eldre er det et viktig møtested, og for barnefamilier er det et gratis tilbud i en tid der mye koster penger. I tillegg bruker mange innvandrere biblioteket til leksehjelp og språkkafé, noe som bidrar til integrering. Jeg forstår at kommunen må spare penger. Likevel vil jeg foreslå alternative løsninger. Biblioteket kunne for eksempel bli et meråpent bibliotek, der man kommer inn med lånekort uten bemanning på kveldstid. Det ville redusere kostnadene betydelig. Man kunne også samarbeide med frivillige organisasjoner om arrangementer. Jeg håper at kommunen vil vurdere saken på nytt før det fattes et endelig vedtak. Med vennlig hilsen Anna Nováková' }
    ],
    speak: [
      ['Argumentuj: Měla by být městská hromadná doprava zdarma? Zvaž výhody i nevýhody.', 'Dette er et spørsmål med mange sider. På den ene siden kunne gratis kollektivtransport få flere til å la bilen stå, noe som ville redusere både køer og utslipp. Det ville dessuten være et godt tilbud for folk med dårlig råd. På den andre siden koster det enormt mye, og pengene må tas fra noe annet, for eksempel skole eller helse. Dessuten er det mulig at mange nye passasjerer er folk som tidligere gikk eller syklet, ikke bilister. Alt i alt mener jeg at det er bedre å satse på billigere billetter og hyppigere avganger enn å gjøre alt gratis.'],
      ['Porovnej život v Norsku a v Česku: co je podobné, co jiné a co ti chybí.', 'Det er mer som ligner enn man skulle tro. Begge land har en sterk tradisjon for å være ute i naturen, og folk er ganske reserverte overfor fremmede. Det som er annerledes, er særlig arbeidskulturen. I Norge er hierarkiene flatere, og det er helt vanlig å gå hjem klokka fire for å hente barna. Prisene er selvfølgelig også mye høyere her. Det jeg savner mest fra Tsjekkia, er kafékulturen og det gode, billige ølet. Likevel trives jeg veldig godt i Norge, ikke minst på grunn av tilliten mellom folk.']
    ],
    checks: ['Jasná teze na začátku', 'Argumenty i protiargument (På den andre siden…)', 'Formální spojky: dessuten, imidlertid, til tross for, alt i alt', 'Závěr, který odpovídá na otázku', 'Aspoň 150 slov']
  }
};
LEVEL_EXAMS.A2.read = EXAM_READ; LEVEL_EXAMS.A2.listen = EXAM_LISTEN; LEVEL_EXAMS.A2.write = EXAM_WRITE;
