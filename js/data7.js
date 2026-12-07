/* =========================================================
   DATA 7 – slovní zásoba a fráze pro úroveň B1 a B2
   Řádek: norsky | česky | hovorově | poznámka | množné číslo
   (množné číslo jen tam, kde ho aplikace neodvodí sama; „-“ = nemá)
   Výslovnost u B1/B2 neuvádím: pravidla čtení už znáš, slovo si pusť přes 🔊.
   ========================================================= */
const parseWords = s => s.trim().split('\n').map(l => {
  const [no, cz, spoken = '', note = '', pl = ''] = l.split('|').map(x => x.trim());
  return [no, cz, '', spoken, note, pl];
});

TOPICS.push(
  /* ===================== B1 ===================== */
  { id: 'b1_jobb', level: 'B1', icon: '💼', name: 'Práce a kariéra', no: 'Arbeidsliv', words: parseWords(`
en arbeidsgiver | zaměstnavatel
en arbeidstaker | zaměstnanec
en leder | vedoucí, manažer
en stilling | pracovní místo, pozice
en stillingsannonse | inzerát na pracovní místo
en søknad | žádost (o práci)
et jobbintervju | pracovní pohovor
en arbeidskontrakt | pracovní smlouva
en lønnsøkning | zvýšení platu
en heltidsstilling | plný úvazek
en deltidsstilling | částečný úvazek
en vikar | zástup (na dobu určitou)
en prøvetid | zkušební doba
en oppsigelse | výpověď
å si opp | dát výpověď
å bli sagt opp | dostat výpověď
å søke på en jobb | ucházet se o práci
å ansette | zaměstnat, přijmout
å bli ansatt | být přijat(a) do práce
en frist | termín, lhůta
overtid | přesčasy | | | -
en arbeidsplass | pracoviště
en fagforening | odbory
en erfaring | zkušenost
en kompetanse | kvalifikace, kompetence
en kunde | zákazník
en oppgave | úkol
et ansvar | odpovědnost | | | -
å ha ansvar for | mít na starost
en permisjon | volno (placené či neplacené)
en foreldrepermisjon | rodičovská dovolená | | Otcové v Norsku mají nárok na několik měsíců vlastní rodičovské dovolené.
en pensjon | důchod
å gå av med pensjon | odejít do důchodu
et hjemmekontor | domácí kancelář
å jobbe hjemmefra | pracovat z domova
en turnus | směnný provoz
`) },
  { id: 'b1_samfunn', level: 'B1', icon: '🏛️', name: 'Úřady a společnost', no: 'Samfunn og offentlige kontorer', words: parseWords(`
en kommune | obec, město (samospráva)
et fylke | kraj
en stat | stát
en regjering | vláda
Stortinget | norský parlament | | | -
en skatt | daň
en skattemelding | daňové přiznání | | Chodí elektronicky každé jaro, většinou ji stačí jen zkontrolovat.
et D-nummer | dočasné identifikační číslo | | Dostanou ho cizinci, kteří v Norsku pracují jen krátce. | D-numre,D-numrene
en oppholdstillatelse | povolení k pobytu
et statsborgerskap | státní občanství | | | statsborgerskap,statsborgerskapene
et skjema | formulář
å fylle ut et skjema | vyplnit formulář
en underskrift | podpis
å signere | podepsat
å bestille time | objednat se (k lékaři, na úřad)
en trygd | sociální dávka
Folkeregisteret | registr obyvatel | | | -
å melde flytting | nahlásit stěhování
BankID | elektronická identita | | Bez BankID se v Norsku skoro nic online nevyřídí. | -
en innvandrer | přistěhovalec
en flyktning | uprchlík
et valg | volby; výběr
å stemme | volit, hlasovat
en rettighet | právo (nárok)
en plikt | povinnost
en lov | zákon
en ambassade | velvyslanectví
en tolk | tlumočník
å fornye passet | obnovit si pas
et gebyr | poplatek
`) },
  { id: 'b1_bolig', level: 'B1', icon: '🔑', name: 'Bydlení a nájem', no: 'Bolig og leie', words: parseWords(`
en leietaker | nájemník
en leiekontrakt | nájemní smlouva
et depositum | kauce | | Obvykle 3 měsíční nájmy na zvláštním bankovním účtu. | -
strøm | elektřina | | | -
en strømregning | účet za elektřinu
fellesutgifter | poplatky za společné prostory | | | -
et borettslag | bytové družstvo | | | borettslag,borettslagene
en selveierleilighet | byt v osobním vlastnictví
å eie | vlastnit
å leie ut | pronajímat (komu)
et boliglån | hypotéka | | | boliglån,boliglånene
en eiendomsmegler | realitní makléř
en visning | prohlídka (bytu)
et bud | nabídka (při koupi)
en tørketrommel | sušička | | | tørketromler,tørketromlene
en varmepumpe | tepelné čerpadlo
en bod | sklep, komora
en terrasse | terasa
en garasje | garáž
å pusse opp | renovovat
en rørlegger | instalatér
en lekkasje | únik vody
å flytte inn | nastěhovat se
å flytte ut | vystěhovat se
husordensregler | domovní řád | | | -
å klage | stěžovat si
mugg | plíseň | | | -
`) },
  { id: 'b1_helse', level: 'B1', icon: '🩺', name: 'Zdraví podrobněji', no: 'Helse', words: parseWords(`
en fastlege | praktický lékař | | Každý má svého přiděleného fastlege.
en resept | recept
en bivirkning | vedlejší účinek
en allergi | alergie
en diagnose | diagnóza
en undersøkelse | vyšetření; průzkum
en operasjon | operace
en blodprøve | krevní test
et blodtrykk | krevní tlak | | | -
en vaksine | očkování, vakcína
en skade | zranění
å brekke armen | zlomit si ruku
å forstue foten | vyvrtnout si kotník
en hjernerystelse | otřes mozku
en infeksjon | infekce
en betennelse | zánět
kvalme | nevolnost | | | -
svimmel | mít závrať
å kaste opp | zvracet
å nyse | kýchat
tett i nesen | ucpaný nos
stress | stres | | | -
en egenandel | spoluúčast (poplatek u lékaře)
et frikort | průkaz osvobozující od poplatků | | Když za rok zaplatíš u lékaře nad určitou částku, další návštěvy máš zdarma. | frikort,frikortene
psykisk helse | duševní zdraví | | | -
en psykolog | psycholog
å bli frisk | uzdravit se
`) },
  { id: 'b1_folk', level: 'B1', icon: '💞', name: 'Povaha a vztahy', no: 'Personlighet og forhold', words: parseWords(`
tålmodig | trpělivý
utålmodig | netrpělivý
selvsikker | sebevědomý
pålitelig | spolehlivý
flittig | pilný
nysgjerrig | zvědavý
sta | tvrdohlavý
sjalu | žárlivý
skuffet | zklamaný
lettet | (cítit) úlevu
flau | trapně (stydět se) | | Typicky norský pocit. „Så flaut!“ = To je trapné!
irritert | podrážděný
fornøyd | spokojený
ensom | osamělý
et forhold | vztah | | | forhold,forholdene
å bli forelsket | zamilovat se
å slå opp | rozejít se
en skilsmisse | rozvod
å krangle | hádat se
å stole på | věřit (komu), spolehnout se
å komme overens | vycházet spolu
`) },
  { id: 'b1_natur', level: 'B1', icon: '🌍', name: 'Příroda a klima', no: 'Natur og miljø', words: parseWords(`
et miljø | životní prostředí
en klimaendring | změna klimatu
global oppvarming | globální oteplování | | | -
et utslipp | emise | | | utslipp,utslippene
fornybar energi | obnovitelná energie | | | -
vannkraft | vodní energie | | Téměř všechna elektřina v Norsku pochází z vodních elektráren. | -
en vindmølle | větrná elektrárna
å resirkulere | recyklovat
å kildesortere | třídit odpad | | V Norsku se třídí pečlivě: papír, plast, sklo, bioodpad…
plast | plast | | | -
et landskap | krajina | | | landskap,landskapene
en nasjonalpark | národní park
en bre | ledovec | | | breer,breene
et skred | lavina, sesuv půdy | | | skred,skredene
en flom | povodeň | | | flommer,flommene
tørke | sucho | | | -
et uvær | nečas, bouřka | | | uvær,uværene
allemannsretten | právo volného pohybu přírodou | | Smíš chodit a stanovat i na cizím pozemku (ne u domů a na polích). | -
å telte | stanovat
å plukke bær | sbírat borůvky, bobule
`) },
  { id: 'b1_media', level: 'B1', icon: '📱', name: 'Média a technologie', no: 'Medier og teknologi', words: parseWords(`
en nyhet | zpráva, novinka
nyhetene | zprávy (v televizi) | | | -
en artikkel | článek | | | artikler,artiklene
en overskrift | titulek
et intervju | rozhovor
en kilde | zdroj
falske nyheter | falešné zprávy | | | -
sosiale medier | sociální sítě | | | -
et innlegg | příspěvek | | | innlegg,innleggene
å dele | sdílet
å laste opp | nahrát
en oppdatering | aktualizace
å logge inn | přihlásit se
en skjerm | obrazovka
et nettverk | síť | | | nettverk,nettverkene
trådløst nett | wifi | | | -
en strømmetjeneste | streamovací služba
en podkast | podcast
å abonnere på | předplatit si
personvern | ochrana soukromí | | | -
kunstig intelligens | umělá inteligence | | | -
en reklame | reklama
å google | googlit
`) },
  { id: 'b1_verb', level: 'B1', icon: '🔁', name: 'Slovesa B1', no: 'Verb B1', words: parseWords(`
å oppnå | dosáhnout
å foreslå | navrhnout
å forbedre | zlepšit
å utvikle | rozvíjet
å påvirke | ovlivnit
å oppdage | objevit
å innrømme | přiznat
å unngå | vyhnout se
å forvente | očekávat
å anbefale | doporučit
å redde | zachránit
å ødelegge | zničit, pokazit
å reparere | opravit
å skuffe | zklamat
å overraske | překvapit
å legge merke til | všimnout si
å ta vare på | starat se o
å holde på med | právě něco dělat
å gi opp | vzdát se
å finne ut | zjistit
å se fram til | těšit se na
å passe på | dávat pozor na
å være enig | souhlasit
å være uenig | nesouhlasit
å diskutere | diskutovat
å sammenligne | srovnat
å beskrive | popsat
å nevne | zmínit
å utsette | odložit
å avlyse | zrušit (akci)
å takke ja | přijmout (pozvání)
å takke nei | odmítnout (pozvání)
å øke | zvýšit (se)
å synke | klesat
`) },
  { id: 'b1_adj', level: 'B1', icon: '🎨', name: 'Přídavná jména B1', no: 'Adjektiver B1', words: parseWords(`
nødvendig | nutný
uvanlig | neobvyklý
spesiell | zvláštní, výjimečný
tydelig | zřetelný, jasný
praktisk | praktický
nyttig | užitečný
farlig | nebezpečný
trygg | bezpečný
sunn | zdravý
usunn | nezdravý
fersk | čerstvý
ekte | pravý, skutečný
falsk | falešný
moderne | moderní
tradisjonell | tradiční
offentlig | veřejný
privat | soukromý
lokal | místní
internasjonal | mezinárodní
fornuftig | rozumný
merkelig | divný
heldig | šťastný (mající štěstí)
uheldig | nešťastný (mající smůlu)
grei | fajn, v pohodě | | „Han er grei“ = Je to fajn člověk.
slitsom | vyčerpávající
`) },
  { id: 'b1_bind', level: 'B1', icon: '🔗', name: 'Spojky a příslovce', no: 'Bindeord og adverb', words: parseWords(`
selv om | i když, přestože
derfor | proto | | Po „derfor“ hned sloveso (V2): Derfor kommer jeg ikke.
likevel | přesto
dessuten | navíc, kromě toho
imidlertid | avšak (spisovně)
ellers | jinak
i stedet | místo toho
da | když (jednou v minulosti); tehdy | | „Da jeg var liten…“ = Když jsem byla malá…
mens | zatímco
etter at | poté, co
siden | od té doby; protože
enten … eller | buď … nebo
verken … eller | ani … ani
både … og | jak … tak
for eksempel | například
altså | tedy, takže
faktisk | ve skutečnosti, opravdu
ganske | docela
akkurat | přesně; právě
nettopp | právě (teď)
etterpå | potom
tidligere | dříve
foreløpig | zatím, prozatím
endelig | konečně
plutselig | najednou
heldigvis | naštěstí
uansett | každopádně
`) },
  { id: 'b1_mening', level: 'B1', phrases: true, icon: '🗣️', name: 'Názor a diskuse', no: 'Meninger', words: parseWords(`
Etter min mening … | Podle mého názoru …
Jeg er helt enig. | Úplně souhlasím.
Jeg er ikke helt enig. | Úplně nesouhlasím.
Det er et godt poeng. | To je dobrý postřeh.
Jeg ser det annerledes. | Vidím to jinak.
På den ene siden …, på den andre siden … | Na jednu stranu …, na druhou stranu …
Det kommer an på. | Záleží na tom.
Det spiller ingen rolle. | Na tom nezáleží.
Hva mener du med det? | Co tím myslíš?
Kan du utdype det? | Můžeš to rozvést?
Jeg er usikker. | Nejsem si jistá.
Det tviler jeg på. | O tom pochybuju.
Du har rett. | Máš pravdu.
Der tar du feil. | V tom se mýlíš.
Det er lett å si, men … | To se snadno řekne, ale …
Jeg skjønner hva du mener. | Chápu, co myslíš.
Jeg har ombestemt meg. | Rozmyslela jsem si to.
Hva synes du om det? | Co si o tom myslíš?
Det er ikke så farlig. | To není tak hrozné. / To nevadí.
Ærlig talt … | Upřímně řečeno …
Med andre ord … | Jinými slovy …
Jeg vil bare si at … | Chci jen říct, že …
Det var ikke det jeg mente. | Tak jsem to nemyslela.
Vi får se. | Uvidíme.
Jeg er helt imot det. | Jsem úplně proti.
Jeg er for det. | Jsem pro.
Det høres fornuftig ut. | To zní rozumně.
Ikke sant? | Že jo? | ikkesant?
`) },
  { id: 'b1_situasjon', level: 'B1', phrases: true, icon: '🧾', name: 'Řešení situací', no: 'Hverdagssituasjoner', words: parseWords(`
Jeg vil gjerne klage på noe. | Chtěla bych si na něco stěžovat.
Varen var ødelagt da jeg fikk den. | Zboží bylo poškozené, když jsem ho dostala.
Kan jeg få pengene tilbake? | Můžu dostat peníze zpět?
Kan jeg bytte den? | Můžu ji vyměnit?
Jeg har ikke kvitteringen. | Nemám účtenku.
Jeg må dessverre avlyse timen min. | Bohužel musím zrušit svůj termín.
Passer det på torsdag i stedet? | Hodí se to místo toho ve čtvrtek?
Kan vi flytte møtet? | Můžeme přesunout schůzku?
Jeg ringer angående regningen. | Volám kvůli účtu.
Kan du sette meg over til kundeservice? | Můžete mě přepojit na zákaznický servis?
Kan du sende det på e-post? | Můžete to poslat e-mailem?
Hvor lang er ventetiden? | Jak dlouho se čeká?
Det har skjedd en misforståelse. | Došlo k nedorozumění.
Beklager, det var min feil. | Promiňte, byla to moje chyba.
Ingen fare! | To nic! / Žádný problém!
Har du tid til en prat? | Máš čas si popovídat?
Jeg rekker det ikke. | Nestihnu to.
Jeg er på vei. | Jsem na cestě.
Jeg er forsinket, beklager! | Mám zpoždění, promiň!
Kan du hjelpe meg med å fylle ut skjemaet? | Můžete mi pomoct vyplnit formulář?
Hva er fristen? | Jaký je termín?
Jeg har mistet lommeboka mi. | Ztratila jsem peněženku.
Jeg vil gjerne melde fra om en feil. | Chtěla bych nahlásit závadu.
Vannet er stengt i hele bygget. | V celé budově je zastavená voda.
Det går fint. | To půjde. / V pohodě.
Skal vi dele regningen? | Rozdělíme si účet?
Jeg spanderer! | Zvu tě! / Platím já!
`) },
  { id: 'b1_jobbfraser', level: 'B1', phrases: true, icon: '🧑‍💼', name: 'Fráze v práci', no: 'På jobben', words: parseWords(`
Jeg søker på stillingen som sykepleier. | Ucházím se o místo zdravotní sestry.
Jeg har fem års erfaring. | Mám pět let praxe.
Mine sterke sider er … | Moje silné stránky jsou …
Når kan du begynne? | Kdy můžete nastoupit?
Jeg kan begynne om en måned. | Můžu nastoupit za měsíc.
Hva er arbeidstiden? | Jaká je pracovní doba?
Kan vi ta en kort pause? | Můžeme si dát krátkou pauzu?
Jeg er ferdig med oppgaven. | Mám úkol hotový.
Jeg rekker ikke fristen. | Nestihnu termín.
Kan du se over dette? | Můžeš se na to podívat?
Hvem har ansvaret for dette? | Kdo to má na starosti?
La oss ta det på møtet. | Probereme to na poradě.
Jeg er syk i dag og blir hjemme. | Dnes jsem nemocná a zůstanu doma.
Jeg har fri i morgen. | Zítra mám volno.
Jeg jobber hjemmefra i dag. | Dnes pracuju z domova.
Takk for et godt samarbeid! | Díky za dobrou spolupráci!
Har du et øyeblikk? | Máš chvilku?
Jeg forstod ikke helt. Kan du gjenta? | Úplně jsem nerozuměla. Můžeš to zopakovat?
Kan du snakke litt saktere? | Můžeš mluvit trochu pomaleji?
Hva betyr det ordet? | Co znamená to slovo?
Skal vi spise lunsj klokka elleve? | Půjdeme na oběd v jedenáct? | | Norové obědvají brzy, často kolem 11. hodiny.
Jeg har lyst til å lære mer om det. | Ráda bych se o tom dozvěděla víc.
Jeg ønsker å si opp stillingen min. | Chci dát výpověď.
`) },

  /* ===================== B2 ===================== */
  { id: 'b2_abstrakt', level: 'B2', icon: '💭', name: 'Abstraktní pojmy', no: 'Abstrakte begreper', words: parseWords(`
en utfordring | výzva
en sammenheng | souvislost
en forutsetning | předpoklad
en konsekvens | důsledek
en årsak | příčina
en virkning | účinek
en løsning | řešení
en hensikt | záměr
en holdning | postoj
en oppfatning | názor, pojetí
en tendens | trend, sklon
en utvikling | vývoj
en endring | změna
en likhet | podobnost
en frihet | svoboda
likestilling | rovnost (pohlaví) | | Pro Nory jedna z klíčových hodnot. | -
et mangfold | rozmanitost | | | -
et fellesskap | společenství | | | fellesskap,fellesskapene
tillit | důvěra | | | -
rettferdighet | spravedlnost | | | -
et hensyn | ohled | | | hensyn,hensynene
en fordel | výhoda
en ulempe | nevýhoda
en betydning | význam
et inntrykk | dojem | | | inntrykk,inntrykkene
en kunnskap | znalost
oppmerksomhet | pozornost | | | -
en sannhet | pravda
tvil | pochybnost | | | -
et perspektiv | perspektiva
et prinsipp | princip
en prioritet | priorita
et mål | cíl
`) },
  { id: 'b2_politikk', level: 'B2', icon: '📊', name: 'Politika a ekonomika', no: 'Politikk og økonomi', words: parseWords(`
et demokrati | demokracie
et parti | politická strana
en statsminister | předseda/předsedkyně vlády | | | statsministre,statsministrene
en opposisjon | opozice
et forslag | návrh | | | forslag,forslagene
et vedtak | rozhodnutí, usnesení | | | vedtak,vedtakene
lovgivning | legislativa | | | -
en velferdsstat | sociální stát
en økonomi | ekonomika
inflasjon | inflace | | | -
en rente | úroková sazba
et budsjett | rozpočet
arbeidsledighet | nezaměstnanost | | | -
en inntekt | příjem
en utgift | výdaj
et underskudd | schodek | | | underskudd,underskuddene
et overskudd | přebytek | | | overskudd,overskuddene
en avgift | poplatek, spotřební daň
et samfunn | společnost | | | samfunn,samfunnene
en befolkning | obyvatelstvo
innvandring | imigrace | | | -
integrering | integrace | | | -
en ulikhet | nerovnost
Oljefondet | norský ropný fond | | Státní fond z peněz za ropu, jeden z největších na světě. | -
eksport | vývoz | | | -
import | dovoz | | | -
et stortingsvalg | parlamentní volby | | | stortingsvalg,stortingsvalgene
en kandidat | kandidát
en debatt | debata
en reform | reforma
en krise | krize
en konflikt | konflikt
`) },
  { id: 'b2_verb', level: 'B2', icon: '⚙️', name: 'Slovesa B2', no: 'Verb B2', words: parseWords(`
å vurdere | zvážit, posoudit
å hevde | tvrdit
å påstå | tvrdit (něco sporného)
å understreke | zdůraznit
å bidra | přispět
å medføre | mít za následek
å innebære | znamenat, zahrnovat
å forårsake | způsobit
å kreve | vyžadovat
å tilby | nabídnout
å etablere | založit, zavést
å gjennomføre | uskutečnit, provést
å opprettholde | udržet
å redusere | snížit
å forhindre | zabránit
å håndtere | zvládat, řešit
å prioritere | upřednostnit
å tilpasse seg | přizpůsobit se
å utnytte | využít
å avhenge av | záviset na
å bestå av | skládat se z
å dreie seg om | týkat se
å gå ut på | spočívat v
å legge vekt på | klást důraz na
å ta stilling til | zaujmout postoj k
å komme fram til | dospět k
å sette pris på | ocenit
å stille spørsmål ved | zpochybnit
å gjøre rede for | objasnit, vyložit
å tolke | vyložit, interpretovat
å kritisere | kritizovat
å støtte | podporovat
å motsette seg | stavět se proti
å overbevise | přesvědčit
å forhandle | vyjednávat
`) },
  { id: 'b2_adj', level: 'B2', icon: '🔍', name: 'Přídavná jména B2', no: 'Adjektiver B2', words: parseWords(`
bærekraftig | udržitelný
omfattende | rozsáhlý
betydelig | značný
avgjørende | rozhodující
grunnleggende | základní
tilsynelatende | zdánlivý; zdánlivě
troverdig | věrohodný
kontroversiell | kontroverzní
nøytral | neutrální
objektiv | objektivní
subjektiv | subjektivní
relevant | relevantní
aktuell | aktuální
effektiv | efektivní
tilstrekkelig | dostatečný
utilstrekkelig | nedostatečný
ansvarlig | zodpovědný
selvstendig | samostatný
omtenksom | ohleduplný
fordomsfri | bez předsudků
sårbar | zranitelný
langsiktig | dlouhodobý
kortsiktig | krátkodobý
gradvis | postupný
fremtidig | budoucí
nåværende | současný
sannsynlig | pravděpodobný
usannsynlig | nepravděpodobný
åpenbar | zřejmý
kompleks | složitý
krevende | náročný
`) },
  { id: 'b2_kultur', level: 'B2', icon: '🎓', name: 'Vzdělání, věda, kultura', no: 'Utdanning, forskning og kultur', words: parseWords(`
forskning | výzkum | | | -
en forsker | vědec
en studie | studie
en spørreundersøkelse | dotazníkový průzkum
et resultat | výsledek
en teori | teorie
en metode | metoda
en avhandling | disertace, odborná práce
en bachelorgrad | bakalářský titul
en mastergrad | magisterský titul
et universitet | univerzita
en høyskole | vysoká škola
en forelesning | přednáška
en eksamen | zkouška | | | eksamener,eksamenene
et stipend | stipendium
et studielån | studentská půjčka | | | studielån,studielånene
en utstilling | výstava
et maleri | obraz
en forfatter | spisovatel
en roman | román
et dikt | báseň
en forestilling | představení
en anmeldelse | recenze
en tradisjon | tradice
arv | dědictví | | | -
en oppfinnelse | vynález
`) },
  { id: 'b2_idiom', level: 'B2', phrases: true, icon: '🦉', name: 'Idiomy a rčení', no: 'Idiomer og ordtak', words: parseWords(`
Det er ikke min kopp te. | To není můj šálek čaje.
Å ha mange jern i ilden. | Mít víc želízek v ohni.
Å gå som hånd i hanske. | Jít jako po másle. | | Doslova: jako ruka v rukavici.
Å snakke rett fra levra. | Mluvit bez obalu. | | Doslova: rovnou z jater.
Det er hipp som happ. | To je fuk. / Nastejno.
Å skjære alle over én kam. | Házet všechny do jednoho pytle.
Å ta noe med en klype salt. | Brát něco s rezervou.
Å ha sommerfugler i magen. | Mít motýlky v břiše.
Å legge seg flat. | Přiznat chybu a omluvit se. | | Doslova: lehnout si naplocho.
Det er ugler i mosen. | Něco tu nehraje. | | Doslova: v mechu jsou sovy.
Å være på bærtur. | Být úplně vedle. | | Doslova: být na sběru borůvek.
Å ikke ha peiling. | Nemít tušení. | null peiling | Hovorově: „Aner ikke!“
Å slå to fluer i én smekk. | Zabít dvě mouchy jednou ranou.
Å koste skjorta. | Stát majlant. | | Doslova: stát košili.
Å gå over bekken etter vann. | Dělat si to zbytečně složité. | | Doslova: chodit pro vodu přes potok.
Å ha en finger med i spillet. | Mít v tom prsty.
Å sitte midt i smørøyet. | Mít se jako prase v žitě. | | Doslova: sedět uprostřed oka z másla (v kaši).
Det ligger en hund begravet her. | Tady je zakopaný pes.
Å få kalde føtter. | Dostat strach na poslední chvíli. | | Doslova: dostat studené nohy.
Å holde tunga rett i munnen. | Soustředit se, dávat pozor. | | Doslova: držet jazyk rovně v puse.
Å være helt på jordet. | Být úplně mimo.
Rome ble ikke bygget på én dag. | Řím nebyl postaven za den.
Borte bra, men hjemme best. | Všude dobře, doma nejlíp.
Ingen roser uten torner. | Žádná růže bez trní.
Smi mens jernet er varmt. | Kuj železo, dokud je žhavé.
Det finnes ikke dårlig vær, bare dårlige klær. | Neexistuje špatné počasí, jen špatné oblečení.
Ta deg en bolle! | Uklidni se! | | Doslova: dej si buchtu.
Å kaste perler for svin. | Házet perly sviním.
Alle monner drar. | Každá troška pomůže.
I like måte! | Nápodobně!
`) },
  { id: 'b2_argument', level: 'B2', phrases: true, icon: '📝', name: 'Argumentace a formální jazyk', no: 'Argumentasjon', words: parseWords(`
Først og fremst … | Především …
Dessuten må vi huske at … | Navíc musíme pamatovat, že …
På grunn av været … | Kvůli počasí …
Som en følge av dette … | V důsledku toho …
Det fører til at … | To vede k tomu, že …
Til tross for at … | Navzdory tomu, že …
Det er verdt å merke seg at … | Stojí za povšimnutí, že …
Det kan diskuteres om … | Dá se diskutovat, zda …
Mange hevder at … | Mnozí tvrdí, že …
Kritikere mener at … | Kritici se domnívají, že …
Forskning viser at … | Výzkum ukazuje, že …
Ifølge statistikken … | Podle statistiky …
Det er både fordeler og ulemper. | Má to výhody i nevýhody.
Spørsmålet er om … | Otázkou je, zda …
I motsetning til … | Na rozdíl od …
Når det gjelder … | Pokud jde o …
Alt i alt … | Celkově vzato …
Avslutningsvis vil jeg si at … | Na závěr bych ráda řekla, že …
For å oppsummere … | Shrnuto …
Jeg vil argumentere for at … | Budu argumentovat pro to, že …
Det er vanskelig å gi et entydig svar. | Je těžké dát jednoznačnou odpověď.
Dette er et komplekst spørsmål. | Je to složitá otázka.
Vi bør ta hensyn til … | Měli bychom brát ohled na …
Det avhenger av situasjonen. | Záleží na situaci.
Jeg vil gjerne påpeke at … | Ráda bych upozornila, že …
Hvis vi ser på … | Když se podíváme na …
Dette eksempelet viser at … | Tento příklad ukazuje, že …
Jeg viser til … | Odkazuji na … | | Typický začátek formálního dopisu.
Med vennlig hilsen | S pozdravem | | Formální konec dopisu či e-mailu.
`) },
  { id: 'b2_samtale', level: 'B2', phrases: true, icon: '💬', name: 'Plynulá konverzace', no: 'Flyt i samtalen', words: parseWords(`
Altså … | No, takže … | | Norové „altså“ říkají pořád, když přemýšlejí.
Liksom … | Jako … | | Hovorově u mladých: „Han var liksom helt sjokkert.“
Sant nok. | To je pravda.
Ja vel. | Aha. / No dobře.
Jaså? | Vážně? / Ale!
Nei, nå må du gi deg! | Ne, to snad ne! / Nepřeháněj!
Det sier du ikke! | Neříkej!
Så kult! | To je super!
Fy søren! | Sakra! | | Mírné zaklení.
Herregud! | Proboha!
Uff da. | Ach jo. / Jejda.
Det var på tide! | Už bylo načase!
Godt spørsmål. | Dobrá otázka.
La meg tenke litt. | Nech mě chvíli přemýšlet.
Hvordan skal jeg si det … | Jak bych to řekla …
Det var det jeg mente. | Přesně to jsem myslela.
Forresten … | Mimochodem …
Apropos … | Když už jsme u toho …
Hvor var vi? | Kde jsme skončili?
Hva var det jeg skulle si? | Co jsem to chtěla říct?
Det er en lang historie. | To je na dlouho.
Kort sagt … | Zkrátka …
For å være ærlig … | Abych byla upřímná …
Jeg tuller bare! | Dělám si legraci!
Seriøst? | Vážně?
Kjenner meg igjen! | To znám! | | Doslova: poznávám se v tom.
Det samme her. | U mě taky.
Det er helt greit. | To je úplně v pohodě.
`) }
);
