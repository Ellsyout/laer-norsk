/* =========================================================
   DATA 12 – další slovní zásoba: všední věci, příroda, geografie, B1/B2 témata
   Formát řádku: norsky | česky | hovorově | poznámka | množné číslo („a,b“ = vlastní tvar, „-“ = nemá)
   ========================================================= */
TOPICS.push(
  /* ===================== A1–A2 ===================== */
  { id: 'bad', icon: '🛁', name: 'Koupelna a hygiena', no: 'Bad og hygiene', words: parseWords(`
et badekar | vana | | | badekar,badekarene
en vask | umyvadlo; praní
toalettpapir | toaletní papír | dopapir | | -
en tannbørste | kartáček na zuby
tannkrem | zubní pasta | | | -
et håndkle | ručník | | | håndklær,håndklærne
en såpe | mýdlo
en sjampo | šampon
en balsam | kondicionér
en hårføner | fén | føner
en kam | hřeben
en hårbørste | kartáč na vlasy
å barbere seg | holit se
en barberhøvel | holicí strojek | | | barberhøvler,barberhøvlene
deodorant | deodorant | deo | | -
en krem | krém
sminke | make-up | | | -
å sminke seg | líčit se
en neglesaks | nůžky na nehty | | | neglesakser,neglesaksene
en bleie | plenka
`) },
  { id: 'verktoy', icon: '🔨', name: 'Nářadí a kutilství', no: 'Verktøy og oppussing', words: parseWords(`
en hammer | kladivo | | | hamre,hamrene
en spiker | hřebík | | | spiker,spikrene
en skrutrekker | šroubovák | | | skrutrekkere,skrutrekkerne
en skrue | šroub
en drill | vrtačka
ei sag | pila | | | sager,sagene
en tang | kleště | | | tenger,tengene
et målebånd | metr (svinovací) | | | målebånd,målebåndene
en stige | žebřík
maling | barva (na natírání) | | | -
å male | malovat, natírat
en pensel | štětec | | | pensler,penslene
en tapet | tapeta
oppussing | renovace | | Norové rádi renovují sami, hlavně o víkendech. | -
å skru | šroubovat
å bore | vrtat
å henge opp | pověsit
en lyspære | žárovka
en stikkontakt | zásuvka
en skjøteledning | prodlužovačka
å montere | smontovat | | „Å montere IKEA-møbler“ – národní sport.
en bruksanvisning | návod k použití
en jernvarehandel | železářství | | | jernvarehandler,jernvarehandlene
`) },
  { id: 'hage', icon: '🌷', name: 'Zahrada', no: 'Hagen', words: parseWords(`
en plen | trávník
en gressklipper | sekačka | | | gressklippere,gressklipperne
å klippe plenen | posekat trávník
et bed | záhon | | | bed,bedene
en spade | rýč
ei rake | hrábě
ei hagekanne | konev
en hageslange | zahradní hadice
et frø | semínko | | | frø,frøene
å så | sít
å plante | sázet
å luke | plít
ugress | plevel | | | -
en busk | keř
en hekk | živý plot
et epletre | jabloň | | | epletrær,epletrærne
en kompost | kompost
et drivhus | skleník | | | drivhus,drivhusene
en hagestol | zahradní židle
en grill | gril | | „Skal vi grille i kveld?“
å grille | grilovat
en veranda | veranda
en postkasse | poštovní schránka
`) },
  { id: 'kropp2', icon: '🫀', name: 'Tělo podrobně', no: 'Kroppen i detalj', words: parseWords(`
en panne | čelo
et øyenbryn | obočí | | | øyenbryn,øyenbrynene
ei øyevippe | řasa
et kinn | tvář | | | kinn,kinnene
ei hake | brada
ei leppe | ret | | Hlavně v množném čísle: „leppene“. | lepper,leppene
ei tunge | jazyk
en hals | krk
en nakke | zátylek, šíje
en skulder | rameno | | | skuldre,skuldrene
en albue | loket
et håndledd | zápěstí | | | håndledd,håndleddene
en tommel | palec | tommeltott | | tomler,tomlene
en negl | nehet | | | negler,neglene
et bryst | hruď; prs | | | bryster,brystene
en navle | pupík
en hofte | bok, kyčel
et lår | stehno | | | lår,lårene
et kne | koleno | | | knær,knærne
en legg | lýtko
en ankel | kotník | | | ankler,anklene
en hæl | pata
en tå | prst u nohy | | | tær,tærne
en lunge | plíce
en lever | játra | | | levrer,levrene
en nyre | ledvina
en hud | kůže
et skjelett | kostra | | | skjeletter,skjelettene
`) },
  { id: 'dyr2', icon: '🐋', name: 'Divoká a mořská zvířata', no: 'Ville dyr og havet', words: parseWords(`
et reinsdyr | sob | rein | | reinsdyr,reinsdyrene
en gaupe | rys
en jerv | rosomák
en hare | zajíc
et ekorn | veverka | | | ekorn,ekornene
et pinnsvin | ježek | | | pinnsvin,pinnsvinene
en ørn | orel
en ugle | sova
en lundefugl | papuchalk | | | lundefugler,lundefuglene
en sel | tuleň
en hvalross | mrož
en isbjørn | lední medvěd | | Žije na Svalbardu.
en makrell | makrela
en krabbe | krab
en manet | medúza
en kongekrabbe | krab královský
en mygg | komár | | V létě na severu velmi otravní. | mygg,myggene
en flått | klíště
`) },
  { id: 'geografi', icon: '🗺️', name: 'Geografie Norska', no: 'Norges geografi', words: parseWords(`
en hovedstad | hlavní město | | | hovedsteder,hovedstedene
en halvøy | poloostrov
en kyst | pobřeží
et skjær | útes | | | skjær,skjærene
Nord-Norge | sever Norska | | | -
Vestlandet | západní Norsko | | Fjordy, déšť, Bergen. | -
Østlandet | východní Norsko | | Oslo a okolí. | -
Sørlandet | jižní Norsko | | Bílé dřevěné domky a letní dovolené. | -
Trøndelag | střední Norsko | | Trondheim. | -
Lofoten | Lofoty | | Souostroví za polárním kruhem. | -
Finnmark | Finnmark | | Nejsevernější kraj, domov mnoha Sámů. | -
Svalbard | Špicberky | | | -
polarsirkelen | polární kruh | | | -
samisk | sámský | | Sámové jsou původní obyvatelé severu.
en grense | hranice
et nes | výběžek (pevniny) | | | nes,nesene
en skjærgård | souostroví (u pobřeží)
et sund | průliv | | | sund,sundene
Nordkapp | Nordkapp | | Nejsevernější bod Evropy dostupný autem. | -
Bergen | Bergen | | Druhé největší město, „hlavní město fjordů“. | -
Trondheim | Trondheim | | Bývalé královské město, katedrála Nidarosdomen. | -
Tromsø | Tromsø | | „Paříž severu“, polární záře. | -
`) },
  { id: 'mengde', icon: '⚖️', name: 'Množství a míry', no: 'Mengder og mål', words: parseWords(`
et gram | gram | | | gram,grammene
en liter | litr | | | liter,literne
en desiliter | decilitr | dl | V receptech se míří v dl. | desiliter,desiliterne
en teskje | lžička
en spiseskje | lžíce
en bit | kousek
ei skive | plátek
en boks | plechovka; krabice
en klype | špetka
et dusin | tucet | | | dusin,dusinene
halvparten | polovina | | | -
en tredjedel | třetina
en firedel | čtvrtina
en prosent | procento | | | prosent,prosentene
en meter | metr | | | meter,meterne
en centimeter | centimetr | | | centimeter,centimeterne
en kilometer | kilometr | | | kilometer,kilometerne
en mil | míle (10 km) | | Norská míle = 10 km! „Det er tre mil til Oslo.“ | mil,milene
nok | dost
for mye | příliš mnoho
`) },
  { id: 'materialer', icon: '🧶', name: 'Materiály a tvary', no: 'Materialer og former', words: parseWords(`
tre (materiál) | dřevo | | Pozor: „et tre“ = strom, „tre“ = dřevo i číslo 3. | -
metall | kov | | | -
jern | železo | | | -
stål | ocel | | | -
gull | zlato | | | -
sølv | stříbro | | | -
glass (materiál) | sklo | | „et glass“ = sklenice. | -
papp | lepenka | | | -
bomull | bavlna | | | -
skinn | kůže (materiál) | | | -
betong | beton | | | -
rund | kulatý
firkantet | čtvercový, hranatý
trekantet | trojúhelníkový
oval | oválný
spiss | špičatý
flat | plochý
myk | měkký
hard | tvrdý
ru | drsný
`) },
  { id: 'trafikk', icon: '🚋', name: 'Městská doprava', no: 'Kollektivtrafikk', words: parseWords(`
kollektivtrafikk | MHD | kollektiv | | -
T-banen | metro (v Oslu) | | | -
et stoppested | zastávka | | | stoppesteder,stoppestedene
en rute | linka; trasa
en rutetabell | jízdní řád
et bytte | přestup | | | bytter,byttene
en periodebillett | časová jízdenka
et månedskort | měsíční jízdenka | | | månedskort,månedskortene
å stemple | označit (jízdenku)
en billettkontrollør | revizor | | | billettkontrollører,billettkontrollørene
rushtid | špička | | | -
en fotgjenger | chodec | | | fotgjengere,fotgjengerne
et fotgjengerfelt | přechod | | | fotgjengerfelt,fotgjengerfeltene
et lyskryss | křižovatka se semafory | | | lyskryss,lyskryssene
en sykkelvei | cyklostezka
en bysykkel | sdílené kolo | | | bysykler,bysyklene
en sparkesykkel | koloběžka | sparkesykkel | Elektrické koloběžky jsou ve městech všude. | sparkesykler,sparkesyklene
å gå av | vystoupit
å gå på | nastoupit
Neste stopp … | Příští zastávka …
`) },
  { id: 'nod', icon: '🚨', name: 'Nouzové situace', no: 'Nødsituasjoner', words: parseWords(`
Hjelp! | Pomoc!
en ulykke | nehoda
en brann | požár
Det brenner! | Hoří!
en brannalarm | požární hlásič
et brannslukningsapparat | hasicí přístroj | | | brannslukningsapparater,brannslukningsapparatene
å ringe brannvesenet | zavolat hasiče
politiet | policie | | | -
å skade seg | zranit se
å blø | krvácet
bevisstløs | v bezvědomí
førstehjelp | první pomoc | | | -
et plaster | náplast | | | plastre,plastrene
å puste | dýchat
Er du skadet? | Jsi zraněný?
Hold deg rolig. | Zůstaň v klidu.
Ikke rør ham! | Nehýbej s ním!
en hjertestarter | defibrilátor | | | hjertestartere,hjertestarterne
et snøskred | lavina | | | snøskred,snøskredene
et jordskred | sesuv půdy | | | jordskred,jordskredene
`) },
  { id: 'kjaerlighet', icon: '💘', name: 'Láska a randění', no: 'Kjærlighet', words: parseWords(`
å date | randit | | „Vi dater.“
en date | rande
å flørte | flirtovat
å kysse | líbat
et kyss | polibek | | | kyss,kyssene
å klemme | obejmout
å være sammen | chodit spolu
å bli sammen | dát se dohromady
å være singel | být nezadaný
å fri | požádat o ruku
en forlovelse | zasnoubení
forlovet | zasnoubený
en brud | nevěsta
en brudgom | ženich
en bryllupsreise | svatební cesta
Jeg er glad i deg. | Mám tě rád/a. | | Slabší než „Jeg elsker deg“, používá se i k rodině a přátelům.
å gå på date | jít na rande
en kjærlighetssorg | nešťastná láska, žal z lásky
å være utro | být nevěrný
sjarmerende | okouzlující
romantisk | romantický
en svigermor | tchyně | | | svigermødre,svigermødrene
`) },
  { id: 'aret', icon: '🎄', name: 'Svátky během roku', no: 'Høytider gjennom året', words: parseWords(`
jul | Vánoce | | | -
julaften | Štědrý den | | | -
en nisse | skřítek; Santa | julenissen | „Julenissen“ nosí dárky.
et juletre | vánoční stromek | | | juletrær,juletrærne
en julegave | vánoční dárek
en adventskalender | adventní kalendář | | | adventskalendere,adventskalenderne
romjul | dny mezi Vánocemi a Novým rokem | | | -
nyttårsaften | Silvestr | | | -
påske | Velikonoce | | Norové jezdí na chaty a čtou detektivky – „påskekrim“. | -
et påskeegg | velikonoční vajíčko (s cukrovím) | | | påskeegg,påskeeggene
påskekrim | velikonoční detektivka | | | -
sankthans | Svatojánská noc (23. června) | | Slaví se ohněm na pobřeží. | -
fellesferien | společná letní dovolená (červenec) | | Spousta firem v červenci zavře. | -
høstferie | podzimní prázdniny | | | -
vinterferie | jarní / zimní prázdniny | | | -
en helligdag | státní svátek
en fridag | volný den
Kristi himmelfartsdag | Nanebevstoupení Páně | | | -
pinse | Letnice | | | -
Samefolkets dag | Den Sámů (6. února) | | | -
`) },
  { id: 'verb4', icon: '🏃', name: 'Užitečná slovesa IV', no: 'Flere verb', words: parseWords(`
å bære | nést
å dytte | tlačit, strkat
å trekke | táhnout
å kaste | hodit; vyhodit
å fange | chytit
å slippe | pustit
å løfte | zvednout
å rekke | stihnout; podat
å vekke | vzbudit
å gjemme | schovat
å låse | zamknout
å låse opp | odemknout
å skru på | zapnout (otočit)
å telle | počítat
å måle | měřit
å veie | vážit
å tørke | sušit; utřít
å fylle | naplnit
å tømme | vyprázdnit
å blande | míchat
å lukte | čichat; vonět
å hviske | šeptat
å rope | volat, křičet
å vinke | mávat
`) },
  { id: 'adj3', icon: '🎚️', name: 'Další přídavná jména III', no: 'Flere adjektiver', words: parseWords(`
skarp | ostrý
sløv | tupý; malátný
bred | široký
smal | úzký
dyp | hluboký
grunn | mělký
stille | tichý
bråkete | hlučný
lys | světlý
treg | pomalý (nemotorný) | | „PC-en er så treg i dag.“
tett | hustý; ucpaný; těsný
løs | volný, uvolněný
skjev | křivý, nakřivo
rett | rovný; správný
bratt | strmý
råtten | shnilý | | | råtne
moden | zralý | | | modne
bitter | hořký
seig | houževnatý; tuhý | | „Hun er seig!“ = Ta má výdrž!
sprø | křupavý; šílený
klissete | lepkavý
tettpakket | nacpaný
nøyaktig | přesný
grundig | důkladný
`) },
  { id: 'hoflighet', icon: '🙏', name: 'Fráze: zdvořilost a small talk', no: 'Høflighet og småprat', phrases: true, words: parseWords(`
Unnskyld at jeg forstyrrer. | Promiň, že ruším.
Takk for i dag! | Díky za dnešek! | | Říká se kolegům na konci dne nebo po společné akci.
Velbekomme! | Není zač (po jídle). / Dobrou chuť.
Ha en fin helg! | Hezký víkend!
Ikke noe problem. | Žádný problém.
Bare hyggelig! | Rádo se stalo!
Hva driver du med for tiden? | Co teď děláš?
Lenge siden sist! | Dlouho jsme se neviděli!
Sov godt! | Dobře se vyspi!
Unnskyld meg. | Promiňte. (když chceš projít)
Tusen takk for hjelpen! | Moc díky za pomoc!
Det var snilt av deg. | To bylo od tebe milé.
Hyggelig å se deg igjen! | Rád tě zase vidím!
Hvordan har du hatt det? | Jak ses měl/a? (od minula)
Jeg må dessverre gå nå. | Bohužel už musím jít.
Takk for at du kom! | Díky, žes přišel/přišla!
Ha det så lenge! | Zatím ahoj!
Vi ses snart! | Brzy se uvidíme!
Ses i morgen! | Uvidíme se zítra!
Hvordan går det med familien? | Jak se daří rodině?
`) },
  { id: 'b1_brev', level: 'B1', phrases: true, icon: '✉️', name: 'Fráze: e-maily a dopisy', no: 'Formelle e-poster', words: parseWords(`
Jeg skriver for å … | Píšu, abych …
Viser til telefonsamtalen i går. | Odkazuji na včerejší telefonický rozhovor.
Viser til e-posten din av 3. mai. | Odkazuji na váš e-mail ze 3. května.
Vedlagt følger … | V příloze posílám …
Jeg ønsker å søke på stillingen som … | Ráda bych se ucházela o pozici …
Jeg ønsker å klage på … | Chci si stěžovat na …
Jeg ber om at … | Žádám, aby …
Kan du bekrefte at …? | Můžete potvrdit, že …?
Jeg ser fram til å høre fra deg. | Těším se na vaši odpověď.
Ta gjerne kontakt hvis du har spørsmål. | Pokud máte otázky, klidně se ozvěte.
På forhånd takk. | Předem děkuji.
Beklager sent svar. | Omlouvám se za pozdní odpověď.
Jeg har dessverre ikke mottatt … | Bohužel jsem nedostala …
Jeg kan dessverre ikke komme. | Bohužel nemůžu přijít.
Jeg vil gjerne avbestille timen min. | Ráda bych zrušila svůj termín.
Svarfrist | Termín pro odpověď | | | -
Emne: | Předmět: (e-mailu)
`) },
  { id: 'b1_handverk', level: 'B1', icon: '🔧', name: 'Řemeslníci a opravy', no: 'Håndverkere og reparasjoner', words: parseWords(`
en håndverker | řemeslník | | | håndverkere,håndverkerne
en maler | malíř (pokojů) | | | malere,malerne
Det lekker. | Teče to. / Kape to.
Avløpet er tett. | Odpad je ucpaný.
et sikringsskap | pojistková skříň | | | sikringsskap,sikringsskapene
Sikringen har gått. | Vyhodilo pojistky.
en varmtvannsbereder | bojler | | | varmtvannsberedere,varmtvannsberederne
en vannskade | škoda způsobená vodou
et pristilbud | cenová nabídka | | | pristilbud,pristilbudene
et overslag | odhad (ceny) | | | overslag,overslagene
å sende en faktura | poslat fakturu
svart arbeid | práce na černo | | V Norsku přísně stíhaná. | -
en vaktmester | správce domu | | | vaktmestere,vaktmesterne
en dugnad | společná brigáda
å bytte en lås | vyměnit zámek
`) },
  { id: 'b1_religion', level: 'B1', icon: '⛪', name: 'Víra a hodnoty', no: 'Tro og livssyn', words: parseWords(`
en stavkirke | dřevěný sloupový kostel | | Středověké norské kostely, např. v Urnes nebo Borgundu.
en prest | farář, kněz
en tro | víra
å tro på | věřit v
troende | věřící
en ateist | ateista
et livssyn | životní názor | | | livssyn,livssynene
Den norske kirke | Norská církev | | Luteránská, dříve státní církev. | -
en moske | mešita
en synagoge | synagoga
en religion | náboženství
en begravelse | pohřeb
en verdi | hodnota
en menneskerettighet | lidské právo
toleranse | tolerance | | | -
dugnadsånd | duch spolupráce | | Ochota pomáhat ve prospěch všech. | -
`) },
  { id: 'b2_historie', level: 'B2', icon: '🏰', name: 'Historie Norska', no: 'Norgeshistorie', words: parseWords(`
vikingtiden | doba Vikingů | | Asi 793–1066. | -
en viking | Viking
et vikingskip | vikingská loď | | | vikingskip,vikingskipene
middelalderen | středověk | | | -
en konge | král
ei dronning | královna
en union | unie | | Norsko bylo v unii s Dánskem (1380–1814) a se Švédskem (1814–1905).
grunnloven | ústava | | Podepsána 17. května 1814 na Eidsvollu. | -
selvstendighet | nezávislost | | | -
en okkupasjon | okupace | | Německá okupace 1940–1945.
motstandsbevegelsen | odboj | | | -
frigjøringen | osvobození | | 8. května 1945. | -
gjenoppbyggingen | poválečná obnova | | | -
oljefunnet | objev ropy | | Ropné pole Ekofisk, 1969. | -
velferdsstaten | sociální stát | | | -
en utvandring | vystěhovalectví | | Do USA odešla v 19. století skoro třetina Norů.
en oppdagelsesreisende | objevitel | | Nansen, Amundsen… | -
en polfarer | polárník | | | polfarere,polfarerne
en epoke | epocha
`) },
  { id: 'b2_vitenskap', level: 'B2', icon: '🔬', name: 'Věda a výzkum', no: 'Forskning og vitenskap', words: parseWords(`
en hypotese | hypotéza
et eksperiment | experiment | | | eksperimenter,eksperimentene
et funn | zjištění, objev | | | funn,funnene
et utvalg | vzorek | | | utvalg,utvalgene
en konklusjon | závěr
å påvise | prokázat
å analysere | analyzovat
signifikant | významný (statisticky)
en fagfelle | odborník z oboru | | „fagfellevurdert“ = recenzovaný (článek) | fagfeller,fagfellene
å publisere | publikovat
empirisk | empirický
å henvise til | odkazovat na
statistikk | statistika | | | -
et gjennomsnitt | průměr | | | gjennomsnitt,gjennomsnittene
en tolkning | interpretace
en målgruppe | cílová skupina
`) },
  { id: 'b2_uttrykk', level: 'B2', icon: '💬', name: 'Hovorové výrazy a slang', no: 'Muntlige uttrykk', phrases: true, words: parseWords(`
Same det. | To je fuk.
Det gidder jeg ikke. | Na to nemám náladu.
Jeg orker ikke. | Nemám na to sílu.
Hæ? | Cože?
Digg! | Paráda! (o jídle i věcech)
Sykt bra! | Strašně dobrý! | | „sykt“ = doslova „nemocně“, hovorově „hrozně, šíleně“.
Null stress. | V klidu, žádný stres.
Kjempefint! | Super!
Bare tull! | Nesmysl!
Gi deg! | Nech toho! / Přestaň!
Jeg er helt ferdig. | Jsem úplně hotová.
Det funker. | Funguje to.
Kult! | Cool!
Jeg tuller! | Dělám si legraci!
Kjør på! | Do toho!
Nå skjønner jeg ingenting. | Teď už ničemu nerozumím.
Det er helt på trynet. | To je úplně mimo. (vulg.)
Jeg digger det! | To se mi hrozně líbí!
Ha det på badet! | Měj se! (vtipně)
`) }
);
