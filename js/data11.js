/* =========================================================
   DATA 11 – další lekce pro rozšířený plán (týdny 13–24)
   Formát řádku stejný jako v data7.js:
   norsky | česky | hovorově | poznámka | množné číslo („a,b“ = vlastní tvar, „-“ = nemá)
   ========================================================= */
TOPICS.push(
  /* ===================== A2 – rozšíření ===================== */
  { id: 'husarbeid', icon: '🧹', name: 'Domácí práce', no: 'Husarbeid', words: parseWords(`
å tørke støv | utírat prach
å vaske klær | prát prádlo
å henge opp klesvasken | pověsit prádlo
å stryke | žehlit
å re opp senga | ustlat postel
å lage middag | vařit večeři
å tømme oppvaskmaskinen | vyndat myčku
å ta ut søpla | vynést odpadky
et strykejern | žehlička | | | strykejern,strykejernene
en bøtte | kbelík
en mopp | mop
en klut | hadr, utěrka
en søppelpose | pytel na odpadky
et vaskemiddel | prací / čisticí prostředek | | | vaskemidler,vaskemidlene
husarbeid | domácí práce | | Nepočitatelné. „Hvem gjør husarbeidet hos dere?“ | -
å vaske badet | uklidit koupelnu
å skifte på senga | převléknout postel
å pusse vinduer | mýt okna
å vanne blomstene | zalít květiny
å lufte | vyvětrat
en vaskeliste | rozpis úklidu | | Ve sdílených bytech („kollektiv“) visí na lednici.
en gulvklut | hadr na podlahu
et kosteskaft | násada od koštěte | | | kosteskaft,kosteskaftene
en feiekost | smeták | | | feiekoster,feiekostene
`) },
  { id: 'norskmat', icon: '🧇', name: 'Norská jídla a pečení', no: 'Norsk mat', words: parseWords(`
en ostehøvel | kráječ na sýr | | Norský vynález z roku 1925. | ostehøvler,ostehøvlene
en lefse | lefse (tenká placka) | | Měkká bramborová placka, často s máslem, cukrem a skořicí.
lapskaus | hustý guláš z masa a brambor | | | -
fårikål | jehněčí se zelím | | Národní jídlo. Poslední čtvrtek v září je „fårikålens dag“. | -
pinnekjøtt | sušená jehněčí žebírka | | Vánoční jídlo hlavně na západě Norska. | -
ribbe | vepřový bok s kůrčičkou | | Vánoční jídlo hlavně na východě. | -
en kjøttkake | masová kulička (větší, placatá) | | „kjøttkaker i brun saus“ = klasika k večeři
røkelaks | uzený losos | | | -
en reke | kreveta | | V létě se jedí čerstvé krevety na nábřeží s bílým chlebem a majonézou.
en kanelbolle | skořicový šnek
et knekkebrød | křehký chléb | | | knekkebrød,knekkebrødene
en grøt | kaše | | „risengrynsgrøt“ = rýžová kaše, v ní se o Vánocích schovává mandle. | -
å bake | péct
en deig | těsto
gjær | droždí | | | -
en bolledeig | těsto na bulky
å elte | hníst
en stekeovn | trouba
en svele | sladký lívanec (západní Norsko) | | | sveler,svelene
rømmegrøt | kaše ze zakysané smetany | | Slavnostní jídlo s máslem, cukrem a skořicí. | -
lutefisk | louhovaná treska | | Vánoční specialita, kterou ne každý Nor miluje. | -
tørrfisk | sušená treska | | Z Lofot, vyváží se do celého světa. | -
en krumkake | trubička (vánoční pečivo)
pepperkaker | perníčky | | Vánoce bez perníčků si Norové neumějí představit. | -
`) },
  { id: 'skole', icon: '🎒', name: 'Škola a školka', no: 'Skole og barnehage', words: parseWords(`
en barneskole | 1. stupeň (1.–7. třída)
en ungdomsskole | 2. stupeň (8.–10. třída)
en videregående skole | střední škola | vgs | Hovorově „videregående“ nebo „vgs“.
en rektor | ředitel/ka
et klasserom | třída (místnost) | | | klasserom,klasserommene
en klasse | třída (skupina žáků)
en lekse | domácí úkol | | Většinou v množném čísle: „Har du gjort leksene?“
et fag | předmět | | | fag,fagene
en karakter | známka | | V Norsku je 6 nejlepší a 1 nejhorší! | karakterer,karakterene
et friminutt | přestávka | | | friminutt,friminuttene
en skoleferie | prázdniny
et foreldremøte | třídní schůzky
en utviklingssamtale | konzultace o dítěti (s rodiči)
SFO | družina | | Skolefritidsordning – odpolední družina pro mladší děti. | -
en matpause | svačinová přestávka
en sekk | batoh
en blyant | tužka
et viskelær | guma | | | viskelær,viskelærne
å levere | odevzdat; vyzvednout (dítě)
å hente | vyzvednout | | „Jeg henter ungene i barnehagen klokka fire.“
en skolegård | školní dvůr
en gymsal | tělocvična
gym | tělocvik (předmět) | | | -
en timeplan | rozvrh
en skolebuss | školní autobus
`) },
  { id: 'sport', icon: '⛷️', name: 'Sport a zimní sporty', no: 'Sport', words: parseWords(`
å stå på slalåm | sjezdovat | | Sjezdovka = „slalåmbakke“, sjezdařský areál = „alpinanlegg“.
en skiløype | běžecká stopa
en skiheis | vlek, lanovka
en slalåmbakke | sjezdovka
et hopp | skokanský můstek; skok | | | hopp,hoppene
å gå på skøyter | bruslit
en kjelke | sáňky | akebrett | „å ake“ = sáňkovat; „akebrett“ = plastový klouzák
en svømmehall | krytý bazén
å klatre | lézt
å padle | pádlovat
en kajakk | kajak
en fotballkamp | fotbalový zápas
et lag | tým | | | lag,lagene
uavgjort | nerozhodně | | „Det ble uavgjort, 1–1.“
en tilskuer | divák
en medalje | medaile
en ballbinge | malé hřiště s mantinely | | Najdeš ho u skoro každé školy.
en tribune | tribuna
en trener | trenér | | | trenere,trenerne
å score | dát gól
et mesterskap | mistrovství | | | mesterskap,mesterskapene
et skirenn | lyžařský závod | | | skirenn,skirennene
en stav | hůlka (lyžařská) | | | staver,stavene
`) },
  { id: 'musikk', icon: '🎸', name: 'Hudba, film a umění', no: 'Kultur og underholdning', words: parseWords(`
en sanger | zpěvák | | | sangere,sangerne
en sang | píseň
et band | kapela | | | band,bandene
å spille gitar | hrát na kytaru
en tekst | text (písně)
en festival | festival
en serie | seriál | | „Hva ser du på nå?“ = Na co teď koukáš?
å strømme | streamovat
en skuespiller | herec | | | skuespillere,skuespillerne
en regissør | režisér
utsolgt | vyprodáno
en scene | jeviště, pódium
et publikum | publikum | | | -
å klappe | tleskat
et instrument | hudební nástroj | | | instrumenter,instrumentene
et piano | klavír | | | pianoer,pianoene
et kor | sbor | | | kor,korene
en kinosal | kinosál
en tegneserie | komiks
`) },
  { id: 'flyplass', icon: '🛫', name: 'Letiště, vlak a ubytování', no: 'Reise og overnatting', words: parseWords(`
en avgang | odlet, odjezd
en ankomst | přílet, příjezd
et boardingkort | palubní vstupenka | | | boardingkort,boardingkortene
å sjekke inn | odbavit se
håndbagasje | příruční zavazadlo | | | -
en koffert | kufr
forsinket | zpožděný
innstilt | zrušený (spoj)
en perrong | nástupiště | | „Toget går fra spor 3“ – nástupiště se často říká i „spor“.
en billettautomat | automat na jízdenky
en enveisbillett | jednosměrná jízdenka
tur-retur | zpáteční (jízdenka) | | | -
en resepsjon | recepce
et dobbeltrom | dvoulůžkový pokoj | | | dobbeltrom,dobbeltrommene
et enkeltrom | jednolůžkový pokoj | | | enkeltrom,enkeltrommene
frokost inkludert | se snídaní
en overnatting | přenocování, ubytování
en campingplass | kemp
en sikkerhetskontroll | bezpečnostní kontrola
å gå om bord | nastoupit (do letadla)
en vindusplass | místo u okna
en midtgangsplass | místo do uličky
en nattoverfart | noční trajekt
`) },
  { id: 'kjop', icon: '🛍️', name: 'Obchody a služby', no: 'Butikker og tjenester', words: parseWords(`
en klesbutikk | obchod s oblečením
et prøverom | kabinka | | | prøverom,prøverommene
en størrelse | velikost
Passer den? | Padne to?
for stor / for liten | moc velký / moc malý
et salg | výprodej | | „Det er salg!“ | salg,salgene
å bytte | vyměnit
å returnere | vrátit (zboží)
å få pengene tilbake | dostat peníze zpět
å klippe håret | ostříhat vlasy
et postkontor | pošta (pobočka) | | Balíky se dnes vyzvedávají hlavně v obchodech („post i butikk“). | postkontor,postkontorene
å hente en pakke | vyzvednout balík
et renseri | čistírna | | | renserier,renseriene
et verksted | dílna, servis | | | verksteder,verkstedene
en reparasjon | oprava
garanti | záruka | | | -
Vinmonopolet | obchod s alkoholem | polet | Víno a silný alkohol se prodávají jen tam. | -
en kassadame | pokladní
å betale med kort | zaplatit kartou
å prute | smlouvat | | V Norsku se běžně nesmlouvá, kromě bleších trhů.
et loppemarked | bleší trh | | | loppemarkeder,loppemarkedene
brukt | použitý, z druhé ruky
`) },
  { id: 'hytte', icon: '🏕️', name: 'Na chatě a v přírodě', no: 'På hytta og på tur', words: parseWords(`
friluftsliv | život v přírodě | | Klíčové norské slovo – čas venku jako životní styl. | -
en tur | výlet, procházka | | „Skal vi gå en tur?“
en fjelltur | túra na hory
en varde | kamenný mužík | | Kupka kamenů, která v horách značí cestu.
et telt | stan | | | telt,teltene
en sovepose | spacák
et liggeunderlag | karimatka | | | liggeunderlag,liggeunderlagene
en ryggsekk | batoh
et kompass | kompas | | | kompass,kompassene
et bål | táborák | | Od 15. dubna do 15. září je v lese zákaz rozdělávání ohně. | bål,bålene
en termos | termoska
en kvikklunsj | čokoládová oplatka | | „Turens beste venn“ – patří na každý výlet.
et utedo | suchý záchod (venkovní) | | | utedoer,utedoene
en vedovn | kamna na dřevo
å hogge ved | štípat dříví
en multe | moruška | | Vzácná oranžová bobule rostoucí na rašeliništích.
å overnatte | přespat
DNT | Norský turistický spolek | | Den Norske Turistforening – spravuje chaty a značí cesty. | -
en turisthytte | turistická chata
en hytteeier | majitel chaty | | | hytteeiere,hytteeierne
en sti merket med rød T | stezka značená červeným T | | Turistické značení DNT. | -
en myr | rašeliniště, močál
`) },

  /* ===================== B1 – rozšíření ===================== */
  { id: 'b1_familieliv', level: 'B1', icon: '👨‍👩‍👧', name: 'Rodinný život', no: 'Familieliv', words: parseWords(`
å være gravid | být těhotná
en fødsel | porod | | | fødsler,fødslene
å føde | porodit
et ekteskap | manželství | | | ekteskap,ekteskapene
å skille seg | rozvést se
en alenemor | samoživitelka | | | alenemødre,alenemødrene
en bonusforelder | nevlastní rodič | | Norové raději říkají „bonusmamma, bonuspappa“ než „stemor“. | bonusforeldre,bonusforeldrene
en tenåring | puberťák, teenager
å oppdra | vychovávat
en oppdragelse | výchova
å passe på barna | hlídat děti
en barnevakt | chůva, hlídání | | „Vi trenger barnevakt på lørdag.“
grenser | hranice (ve výchově) | | „sette grenser“ = stanovit hranice | -
en bursdagsfeiring | oslava narozenin
en dåp | křest
en konfirmasjon | konfirmace | | Velká rodinná oslava v 15 letech, i civilní („borgerlig konfirmasjon“).
et slektstreff | rodinné setkání | | | slektstreff,slektstreffene
å komme godt overens | dobře vycházet
barnetrygd | přídavky na děti | | Stát vyplácí každému dítěti do 18 let. | -
et barnebarn | vnouče | | | barnebarn,barnebarna
et oldebarn | pravnouče | | | oldebarn,oldebarna
å adoptere | adoptovat
`) },
  { id: 'b1_okonomi', level: 'B1', icon: '🏦', name: 'Peníze a osobní finance', no: 'Privatøkonomi', words: parseWords(`
bruttolønn | hrubá mzda | | | -
netto | čistý (o mzdě) | | | -
et skattekort | daňová karta | | Každý zaměstnanec v Norsku ho potřebuje. Vydává ho Skatteetaten. | skattekort,skattekortene
å betale skatt | platit daně
en regning | účet, faktura
en faktura | faktura
en forfallsdato | datum splatnosti
en purring | upomínka
et lån | půjčka, úvěr | | | lån,lånene
å spare | šetřit
en sparekonto | spořicí účet
utgifter | výdaje | | | -
inntekter | příjmy | | | -
å overføre penger | převést peníze
en kredittkortregning | výpis z kreditní karty
gjeld | dluh | | | -
en fast utgift | pevný výdaj
å gå i minus | být v mínusu
et forbrukslån | spotřebitelský úvěr | | | forbrukslån,forbrukslånene
inkasso | vymáhání dluhů | | | -
en nettbank | internetové bankovnictví
et kontonummer | číslo účtu | | | kontonumre,kontonumrene
`) },
  { id: 'b1_reise', level: 'B1', icon: '🧳', name: 'Problémy na cestách', no: 'Når noe går galt på reisen', words: parseWords(`
Flyet mitt er innstilt. | Můj let je zrušený.
Jeg har mistet bagasjen min. | Ztratilo se mi zavazadlo.
Bagasjen min har ikke kommet. | Moje zavazadlo nedorazilo.
Hvor kan jeg klage? | Kde si můžu stěžovat?
Jeg har rett på kompensasjon. | Mám nárok na odškodnění.
Jeg rakk ikke forbindelsen. | Nestihla jsem přípoj.
Er det noen alternativ transport? | Je nějaká náhradní doprava?
Rommet er ikke rengjort. | Pokoj není uklizený.
Det er ikke varmtvann. | Neteče teplá voda.
Jeg vil gjerne bytte rom. | Ráda bych vyměnila pokoj.
Jeg har gått meg bort. | Zabloudila jsem.
Kan du vise meg på kartet? | Můžete mi to ukázat na mapě?
Jeg har blitt frastjålet lommeboka. | Ukradli mi peněženku.
Hvor er nærmeste politistasjon? | Kde je nejbližší policejní stanice?
Det er en nødsituasjon. | Jde o nouzovou situaci.
Jeg har ikke dekning. | Nemám signál.
Batteriet er tomt. | Mám vybitou baterii.
Kan jeg få refusjon? | Můžu dostat peníze zpět?
en reiseforsikring | cestovní pojištění
Jeg vil gjerne snakke med en ansvarlig. | Ráda bych mluvila s odpovědnou osobou.
Kan dere ringe en taxi? | Můžete zavolat taxi?
`), phrases: true },
  { id: 'b1_utdanning', level: 'B1', icon: '🎓', name: 'Studium a kurzy', no: 'Utdanning', words: parseWords(`
et studium | studium | | | studier,studiene
et emne | předmět, kurz (na VŠ)
en masteroppgave | diplomová práce
å søke opptak | podat přihlášku ke studiu
å bestå | složit, projít (zkouškou)
å stryke | propadnout (u zkoušky) | | Pozor: „stryke“ je i žehlit.
et vitnemål | vysvědčení, diplom | | | vitnemål,vitnemålene
å godkjenne | uznat, schválit
en godkjenning | uznání (diplomu)
et norskkurs | kurz norštiny | | | norskkurs,norskkursene
en etterutdanning | další vzdělávání
et nettkurs | online kurz | | | nettkurs,nettkursene
å ta opp et fag | opakovat předmět (zlepšit si známku)
en semesteravgift | semestrální poplatek
et kollokvium | studijní skupinka | | Studenti se scházejí a připravují se spolu. | kollokvier,kollokviene
en veileder | vedoucí práce, školitel | | | veiledere,veilederne
en studiekamerat | spolužák (na VŠ)
en lesesal | studovna
`) },
  { id: 'b1_psyke', level: 'B1', icon: '🧠', name: 'Emoce a psychika', no: 'Følelser og psykisk helse', words: parseWords(`
utslitt | vyčerpaný
å bekymre seg | dělat si starosti
en bekymring | starost
å stresse | stresovat (se)
angst | úzkost | | | -
depresjon | deprese | | | -
å ha det tungt | mít to těžké | | „Jeg har det litt tungt for tiden.“
å snakke ut | promluvit si (o problému)
selvtillit | sebevědomí | | | -
å miste motivasjonen | ztratit motivaci
å være i godt humør | mít dobrou náladu
å være i dårlig humør | mít špatnou náladu
humørsyk | náladový
å ta seg sammen | dát se dohromady, sebrat se
å takle | zvládnout | | „Hvordan takler du stress?“
en følelse | pocit
å juble | jásat
å grue seg | obávat se, nemít chuť na něco | | Opak „å glede seg“. „Jeg gruer meg til eksamen.“
utbrenthet | vyhoření | | | -
mindfulness | všímavost | | | -
`) },

  /* ===================== B2 – rozšíření ===================== */
  { id: 'b2_miljo', level: 'B2', icon: '🌍', name: 'Životní prostředí a energie', no: 'Miljø og energi', words: parseWords(`
miljøvern | ochrana životního prostředí | | | -
en klimagass | skleníkový plyn | | | klimagasser,klimagassene
vindkraft | větrná energie | | | -
en elbil | elektromobil | | Přes 90 % nových aut v Norsku jsou elektromobily.
å lade | nabíjet
en ladestasjon | nabíjecí stanice
bærekraft | udržitelnost | | | -
forurensning | znečištění | | | -
et naturinngrep | zásah do přírody | | | naturinngrep,naturinngrepene
oljeutvinning | těžba ropy | | | -
å fase ut | postupně ukončit
et tiltak | opatření | | | tiltak,tiltakene
en ressurs | zdroj (surovina)
det grønne skiftet | zelená transformace | | Častý politický pojem. | -
et klimamål | klimatický cíl | | | klimamål,klimamålene
havvind | větrná energie na moři | | | -
karbonfangst | zachytávání CO₂ | | | -
plastforsøpling | znečištění plasty | | | -
et artsmangfold | biodiverzita | | | -
en hetebølge | vlna veder
en skogbrann | lesní požár | | | skogbranner,skogbrannene
`) },
  { id: 'b2_jus', level: 'B2', icon: '⚖️', name: 'Právo a spravedlnost', no: 'Jus og rettsvesen', words: parseWords(`
en domstol | soud
en dommer | soudce | | | dommere,dommerne
en tiltalt | obžalovaný | | | tiltalte,de tiltalte
et vitne | svědek
en rettssak | soudní proces
å anmelde | nahlásit (trestný čin), podat trestní oznámení
en dom | rozsudek | | | dommer,dommene
å dømme | odsoudit
skyldig | vinný
uskyldig | nevinný
en straff | trest
en bot | pokuta | | | bøter,bøtene
et fengsel | vězení | | | fengsler,fengslene
en forbrytelse | zločin
en kontrakt | smlouva
å bryte loven | porušit zákon
å klage på et vedtak | odvolat se proti rozhodnutí
ytringsfrihet | svoboda projevu | | | -
en lagmannsrett | odvolací soud
Høyesterett | Nejvyšší soud | | | -
en forsvarer | obhájce | | | forsvarere,forsvarerne
en aktor | žalobce, státní zástupce
å frifinne | zprostit obžaloby
en løslatelse | propuštění na svobodu
`) },
  { id: 'b2_arbeidsliv', level: 'B2', icon: '🤝', name: 'Pracovní právo a trh práce', no: 'Arbeidsmarkedet', words: parseWords(`
arbeidsmiljøloven | zákoník práce | | Upravuje pracovní dobu, přesčasy a ochranu zaměstnanců. | -
en tariffavtale | kolektivní smlouva
et lønnsoppgjør | mzdové vyjednávání | | | lønnsoppgjør,lønnsoppgjørene
en streik | stávka
å streike | stávkovat
sykefravær | pracovní neschopnost (absence) | | | -
en sykemelding | neschopenka
en egenmelding | omluvenka na pár dní bez lékaře | | V Norsku můžeš být nemocná několik dní jen na vlastní ohlášení.
permittert | dočasně propuštěný | | Zaměstnavatel tě dočasně nepotřebuje, ale smlouva trvá.
dagpenger | podpora v nezaměstnanosti | | | -
en arbeidsinnvandrer | pracovní migrant | | | arbeidsinnvandrere,arbeidsinnvandrerne
en fast ansettelse | stálý pracovní poměr
en midlertidig stilling | místo na dobu určitou
et trepartssamarbeid | tripartita | | Spolupráce státu, odborů a zaměstnavatelů – základ „norského modelu“. | trepartssamarbeid,trepartssamarbeidene
likelønn | stejná mzda pro muže a ženy | | | -
en omstilling | restrukturalizace, přeorientování
et bemanningsbyrå | personální agentura | | | bemanningsbyråer,bemanningsbyråene
et HMS-kurs | kurz BOZP | | HMS = helse, miljø og sikkerhet. | HMS-kurs,HMS-kursene
et verneombud | zástupce pro bezpečnost práce | | | verneombud,verneombudene
`) },
  { id: 'b2_helse', level: 'B2', icon: '🏥', name: 'Zdravotnictví a společnost', no: 'Helsevesenet', words: parseWords(`
helsevesenet | zdravotnictví | | | -
en spesialist | specialista
en henvisning | doporučení (ke specialistovi)
en ventetid | čekací doba
legevakten | lékařská pohotovost | | | -
en pasient | pacient
en pårørende | příbuzný pacienta | | | pårørende,de pårørende
en behandling | léčba
forebygging | prevence | | | -
folkehelse | veřejné zdraví | | | -
en eldrebølge | stárnutí populace („vlna seniorů“)
et sykehjem | domov pro seniory | | | sykehjem,sykehjemmene
hjemmetjenesten | domácí péče | | | -
en fastlegeordning | systém praktických lékařů
en ambulanse | sanitka
en rehabilitering | rehabilitace
en kronisk sykdom | chronická nemoc
en livsstilssykdom | civilizační choroba
et helseforetak | nemocniční podnik (regionální) | | | helseforetak,helseforetakene
fritt sykehusvalg | svobodná volba nemocnice | | | -
`) },
  { id: 'b2_teknologi', level: 'B2', icon: '🤖', name: 'Technologie a digitalizace', no: 'Teknologi og digitalisering', words: parseWords(`
digitalisering | digitalizace | | | -
en datalekkasje | únik dat
å lagre | uložit
en algoritme | algoritmus
svindel | podvod | | | -
å hacke | hacknout
et nettangrep | kybernetický útok | | | nettangrep,nettangrepene
skjermtid | čas u obrazovky | | | -
kildekritikk | kritické hodnocení zdrojů | | | -
å automatisere | automatizovat
en innovasjon | inovace
en oppstartsbedrift | start-up
en utvikler | vývojář | | | utviklere,utviklerne
et virus | virus | | | virus,virusene
å oppdatere | aktualizovat
en robot | robot
en chatbot | chatbot
tofaktorautentisering | dvoufázové ověření | | | -
en skytjeneste | cloudová služba
`) }
);
