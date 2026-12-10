/* =========================================================
   DATA 15 – lekce B1 pro plán na 48 týdnů
   ========================================================= */
TOPICS.push(
  { id: 'b1_arbeidsplass', level: 'B1', icon: '🏢', name: 'Na pracovišti', no: 'På arbeidsplassen', words: parseWords(`
en avdeling | oddělení
en arbeidsoppgave | pracovní úkol
et møterom | zasedačka | | | møterom,møterommene
en kveldsvakt | večerní směna
en nattevakt | noční směna
fleksitid | pružná pracovní doba | | | -
å stemple inn | píchnout příchod
en medarbeidersamtale | hodnoticí pohovor
en tillitsvalgt | odborový zástupce | | | tillitsvalgte,tillitsvalgte
et vernombud | bezpečnostní zástupce | | | vernombud,vernombudene
et arbeidsmiljø | pracovní prostředí | | | arbeidsmiljøer,arbeidsmiljøene
en kantine | jídelna (v práci)
en praksisplass | praxe, stáž
en arbeidsavtale | pracovní smlouva
en stillingsbrøk | výše úvazku
`) },
  { id: 'b1_jobbsok', level: 'B1', icon: '📄', name: 'Hledání práce', no: 'Jobbsøking', words: parseWords(`
en søknadsfrist | termín pro podání žádosti
en CV | životopis | | | CV-er,CV-ene
en jobbsøker | uchazeč | | | jobbsøkere,jobbsøkerne
en referanse | reference
en attest | posudek, osvědčení
arbeidserfaring | pracovní zkušenosti | | | -
å kvalifisere seg | kvalifikovat se
en kvalifikasjon | kvalifikace
en fast stilling | stálé místo
et vikariat | zástup (dočasné místo) | | | vikariater,vikariatene
et motivasjonsbrev | motivační dopis | | | motivasjonsbrev,motivasjonsbrevene
en rekrutterer | personalista | | | rekrutterere,rekruttererne
å nettverke | navazovat kontakty
`) },
  { id: 'b1_nav', level: 'B1', icon: '🏛️', name: 'NAV a sociální systém', no: 'NAV og velferd', words: parseWords(`
en stønad | dávka, příspěvek
sykepenger | nemocenská | | | -
foreldrepenger | rodičovský příspěvek | | | -
å melde seg arbeidsledig | přihlásit se jako nezaměstnaný
en saksbehandler | referent (na úřadě) | | | saksbehandlere,saksbehandlerne
et meldekort | hlášení pro úřad práce | | | meldekort,meldekortene
arbeidsavklaringspenger | dávky během pracovní rehabilitace | AAP | | -
uføretrygd | invalidní důchod | | | -
sosialhjelp | sociální podpora | | | -
en aktivitetsplan | plán aktivit (u NAV)
å søke om stønad | žádat o dávku
en kontantstøtte | příspěvek pro děti mimo školku | | | -
en bostøtte | příspěvek na bydlení | | | -
`) },
  { id: 'b1_skatt', level: 'B1', icon: '🧮', name: 'Daně a účty', no: 'Skatt og regninger', words: parseWords(`
et fradrag | odpočet | | | fradrag,fradragene
å trekke fra | odečíst
brutto | hrubý
en restskatt | nedoplatek daně
å få penger tilbake på skatten | dostat přeplatek daně
moms | DPH | | | -
et fødselsnummer | rodné číslo | | | fødselsnumre,fødselsnumrene
en eFaktura | elektronická faktura | | | eFakturaer,eFakturaene
et forfall | splatnost | | | forfall,forfallene
en lønnsslipp | výplatní páska
feriepenger | peníze na dovolenou | | Vyplácí se místo platu v červnu. | -
et skattetrekk | srážka daně | | | skattetrekk,skattetrekkene
å levere skattemeldingen | podat daňové přiznání
en skatteklasse | daňová třída
`) },
  { id: 'b1_forsikring', level: 'B1', icon: '🛡️', name: 'Pojištění', no: 'Forsikring', words: parseWords(`
en forsikring | pojištění
et forsikringsselskap | pojišťovna | | | forsikringsselskaper,forsikringsselskapene
en innboforsikring | pojištění domácnosti
en bilforsikring | pojištění auta
en premie | pojistné
å melde en skade | nahlásit škodu
en skademelding | hlášení škody
å dekke | krýt, hradit
en erstatning | náhrada
et innbrudd | vloupání | | | innbrudd,innbruddene
å bli frastjålet | být okraden
et tyveri | krádež | | | tyverier,tyveriene
en takst | odhad (ceny)
å si opp forsikringen | vypovědět pojištění
vilkår | podmínky | | | -
`) },
  { id: 'b1_flytting', level: 'B1', icon: '📦', name: 'Stěhování', no: 'Flytting', words: parseWords(`
en flyttebil | stěhovací auto
en flytteeske | stěhovací krabice
et flyttebyrå | stěhovací firma | | | flyttebyråer,flyttebyråene
å pakke ned | zabalit
å pakke ut | vybalit
en adresseendring | změna adresy
en innflytningsfest | kolaudační večírek
en utvask | úklid při odchodu | | Z bytu se odchází po důkladném úklidu.
en overtagelse | předání (bytu)
en strømavtale | smlouva o elektřině
å bytte strømleverandør | změnit dodavatele elektřiny
et bredbånd | širokopásmový internet | | | bredbånd,bredbåndene
`) },
  { id: 'b1_forbruker', level: 'B1', icon: '🛍️', name: 'Spotřebitel a nákupy online', no: 'Forbruker', words: parseWords(`
en forbruker | spotřebitel | | | forbrukere,forbrukerne
Forbrukerrådet | spotřebitelská rada | | Pomůže, když se obchod nechce domluvit. | -
å handle på nett | nakupovat online
en nettbutikk | e-shop
en handlekurv | nákupní košík
en levering | doručení
en retur | vrácení zboží
å reklamere | reklamovat
en rabatt | sleva
et abonnement | předplatné | | | abonnementer,abonnementene
å si opp et abonnement | zrušit předplatné
skjulte kostnader | skryté poplatky | | | -
`) },
  { id: 'b1_trafikk', level: 'B1', icon: '🚗', name: 'Řízení a předpisy', no: 'Bilkjøring og regler', words: parseWords(`
en kjøretime | jízda v autoškole
en oppkjøring | závěrečná jízda (zkouška)
en fartsbot | pokuta za rychlost
en fotoboks | radar
å kjøre for fort | jet příliš rychle
å vike | dát přednost
en vikeplikt | povinnost dát přednost
en forkjørsvei | hlavní silnice
et piggdekk | hřebové pneu | | | piggdekk,piggdekkene
EU-kontroll | technická kontrola | | | -
en parkeringsbot | pokuta za parkování
promille | promile | | Limit v Norsku je 0,2 ‰. | -
`) },
  { id: 'b1_sykdom', level: 'B1', icon: '🤒', name: 'Nemoci a léčba', no: 'Sykdom og behandling', words: parseWords(`
en røntgen | rentgen
å bli innlagt | být hospitalizován
diabetes | cukrovka | | | -
høyt blodtrykk | vysoký tlak | | | -
astma | astma | | | -
et brudd | zlomenina | | | brudd,bruddene
å komme seg | zotavit se
fysioterapi | fyzioterapie | | | -
en sykehusinnleggelse | hospitalizace
en narkose | narkóza
et sting | steh | | | sting,stingene
en gips | sádra
krykker | berle | | | -
en rullestol | invalidní vozík
å bli utskrevet | být propuštěn (z nemocnice)
`) },
  { id: 'b1_tannlege', level: 'B1', icon: '🦷', name: 'Zubař a oční', no: 'Tannlege og optiker', words: parseWords(`
et hull i tanna | díra v zubu | | | hull,hullene
en fylling | plomba
å bedøve | umrtvit
en visdomstann | zub moudrosti | | | visdomstenner,visdomstennene
tannkjøtt | dáseň | | | -
tannstein | zubní kámen | | | -
å trekke en tann | vytrhnout zub
en tannregulering | rovnátka
tannhelse | zubní zdraví | | Dospělí v Norsku platí zubaře sami, a je to drahé. | -
en optiker | optik | | | optikere,optikerne
briller | brýle | | | -
kontaktlinser | kontaktní čočky | | | -
nærsynt | krátkozraký
langsynt | dalekozraký
en synstest | test zraku
`) },
  { id: 'b1_trening', level: 'B1', icon: '🏋️', name: 'Fitness a strava', no: 'Trening og kosthold', words: parseWords(`
en treningsøkt | trénink
styrketrening | posilování | | | -
utholdenhet | vytrvalost | | | -
å tøye ut | protáhnout se
en muskel | sval | | | muskler,musklene
stiv | ztuhlý
støl | mající svalovou horečku | | „Jeg er støl i beina.“
å gå ned i vekt | zhubnout
å legge på seg | přibrat
et kosthold | jídelníček, strava | | | kosthold,kostholdene
protein | bílkoviny | | | -
karbohydrater | sacharidy | | | -
fett | tuky | | | -
en kalori | kalorie | | | kalorier,kaloriene
en personlig trener | osobní trenér
å være i form | být ve formě
`) },
  { id: 'b1_oppdragelse', level: 'B1', icon: '👪', name: 'Výchova a školka', no: 'Oppdragelse og barnehage', words: parseWords(`
en barnehageplass | místo ve školce
en tilvenning | adaptace (ve školce)
en pedagogisk leder | pedagogický vedoucí
å kjefte | nadávat, hubovat
en trassalder | období vzdoru | | | -
et skolebytte | změna školy | | | skolebytter,skolebyttene
mobbing | šikana | | | -
en skolestart | začátek školy
en klassekontakt | zástupce rodičů ve třídě | | | klassekontakter,klassekontaktene
en kontaktlærer | třídní učitel | | | kontaktlærere,kontaktlærerne
en skoletur | školní výlet
`) },
  { id: 'b1_frivillig', level: 'B1', icon: '🤝', name: 'Spolky a dobrovolnictví', no: 'Frivillighet', words: parseWords(`
frivillig | dobrovolný
en frivillig | dobrovolník | | | frivillige,frivillige
en forening | spolek
et idrettslag | sportovní klub | | | idrettslag,idrettslagene
å melde seg inn | přihlásit se (do spolku)
å melde seg ut | odhlásit se
en kontingent | členský příspěvek
et årsmøte | výroční schůze | | | årsmøter,årsmøtene
et styre | výbor | | | styrer,styrene
et loddsalg | prodej losů | | | loddsalg,loddsalgene
et kakelotteri | tombola | | | kakelotterier,kakelotteriene
et korps | dechovka | | Školní dechovky hrají hlavně 17. května. | korps,korpsene
å engasjere seg | angažovat se
`) },
  { id: 'b1_underholdning', level: 'B1', icon: '🎭', name: 'Kultura a zábava', no: 'Kultur og underholdning', words: parseWords(`
en premiere | premiéra
en sesong | řada (seriálu)
underholdende | zábavný
en teksting | titulky
en dokumentar | dokument (film) | | | dokumentarer,dokumentarene
en standup | stand-up | | | standuper,standupene
en revy | kabaret, revue
en musikal | muzikál | | | musikaler,musikalene
en ballett | balet | | | balletter,ballettene
en opera | opera | | | operaer,operaene
en applaus | potlesk
et ekstranummer | přídavek | | | ekstranumre,ekstranumrene
en publikumsfavoritt | hit, oblíbenec publika
å gå på byen | jít ven za zábavou
et utested | podnik, bar | | | utesteder,utestedene
en quiz | kvíz (v hospodě) | | | quizer,quizene
`) },
  { id: 'b1_karakter', level: 'B1', icon: '🧑‍🤝‍🧑', name: 'Charakter a chování', no: 'Personlighet og oppførsel', words: parseWords(`
hjelpsom | ochotný
utadvendt | extrovertní
innadvendt | introvertní
usikker | nejistý
misunnelig | závistivý
gjerrig | lakomý
raus | velkorysý
frekk | drzý
punktlig | dochvilný
selvopptatt | zahleděný do sebe
hissig | prchlivý
`) },
  { id: 'b1_kommunikasjon', level: 'B1', icon: '🗨️', name: 'Komunikace a nedorozumění', no: 'Kommunikasjon', words: parseWords(`
en misforståelse | nedorozumění
å misforstå | špatně pochopit
å gjenta | zopakovat
å avbryte | přerušit
å unnskylde seg | omluvit se
en unnskyldning | omluva
å overtale | přesvědčit
å rose | pochválit
en tilbakemelding | zpětná vazba
å skryte | chlubit se
å tulle | dělat si legraci
å sladre | žalovat, drbat
`) },
  { id: 'b1_preposisjon', level: 'B1', icon: '🔗', name: 'Spojení s předložkami', no: 'Faste uttrykk med preposisjon', words: parseWords(`
å være glad i | mít rád
å være interessert i | zajímat se o
å være redd for | bát se (čeho)
å være lei av | mít dost (čeho)
å være flink til | být dobrý v
å være stolt av | být hrdý na
å være fornøyd med | být spokojený s
å være vant til | být zvyklý na
å være enig med | souhlasit s
å tenke på | myslet na
å drømme om | snít o
å lure på | přemýšlet o, zajímat se
å se etter | hledat; dohlížet na
å glede seg til | těšit se na
å bry seg om | starat se o
å be om | požádat o
å svare på | odpovědět na
å takke for | poděkovat za
`) },
  { id: 'b1_verb2', level: 'B1', icon: '⚙️', name: 'Slovesa B1 II', no: 'Flere verb B1', words: parseWords(`
å foretrekke | dávat přednost
å forberede | připravit
å avgjøre | rozhodnout
å delta | zúčastnit se
å oppføre seg | chovat se
å tillate | dovolit
å etterlyse | žádat, postrádat
å forsikre | ujistit; pojistit
å omgås | stýkat se
å anstrenge seg | snažit se, namáhat se
å godta | přijmout, akceptovat
å avslå | odmítnout
å fortsette | pokračovat
å prøve å | zkusit
`) },
  { id: 'b1_mengdeord', level: 'B1', icon: '📊', name: 'Vyjádření míry a změny', no: 'Mengde og endring', words: parseWords(`
å stige | stoupat
en økning | nárůst
en nedgang | pokles
cirka | asi
over halvparten | přes polovinu
de fleste | většina
noen få | několik málo
flere og flere | čím dál víc
færre | méně (počitatelných)
mindre | méně (nepočitatelných)
stadig | neustále, čím dál
i gjennomsnitt | v průměru
i forhold til | ve srovnání s
`) },
  { id: 'b1_telefonfraser', level: 'B1', icon: '☎️', name: 'Fráze: telefonování s úřady', no: 'Å ringe til et kontor', phrases: true, words: parseWords(`
Jeg ringer angående … | Volám ohledně …
Kan du sette meg over til …? | Můžete mě přepojit na …?
Jeg har ventet i kø i en halvtime. | Čekala jsem ve frontě půl hodiny.
Kan du stave det? | Můžete to hláskovat?
Jeg hørte ikke hva du sa. | Neslyšela jsem, co jste říkal.
Hva er saksnummeret? | Jaké je číslo jednací?
Kan jeg få en skriftlig bekreftelse? | Můžu dostat písemné potvrzení?
Hvem kan jeg snakke med om dette? | S kým o tom můžu mluvit?
Når kan jeg forvente svar? | Kdy můžu čekat odpověď?
Kan du ringe meg tilbake? | Můžete mi zavolat zpátky?
Linja er dårlig. | Je špatné spojení.
Jeg legger på nå. | Teď zavěsím.
Takk for hjelpen, ha en fin dag. | Díky za pomoc, hezký den.
`) },
  { id: 'b1_mote', level: 'B1', icon: '👥', name: 'Fráze: porady a prezentace', no: 'Møter og presentasjoner', phrases: true, words: parseWords(`
Skal vi sette i gang? | Začneme?
Første punkt på agendaen er … | Prvním bodem programu je …
Jeg vil gjerne si noe om … | Ráda bych řekla něco k …
Kan jeg bare legge til én ting? | Můžu jen něco doplnit?
Hva tenker dere om det? | Co si o tom myslíte?
La oss gå videre. | Pojďme dál.
Hvem tar ansvar for det? | Kdo za to vezme odpovědnost?
Hvem skriver referat? | Kdo píše zápis?
Kan vi ta det opp neste gang? | Můžeme to otevřít příště?
Som dere ser på lysbildet … | Jak vidíte na snímku …
Har dere noen spørsmål? | Máte nějaké otázky?
Takk for oppmerksomheten. | Děkuji za pozornost.
Da avslutter vi for i dag. | Tak to pro dnešek ukončíme.
`) }
);
