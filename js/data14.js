/* =========================================================
   DATA 14 – lekce A2 pro plán na 48 týdnů
   Formát řádku: norsky | česky | hovorově | poznámka | množné číslo („a,b“ = vlastní tvar, „-“ = nemá)
   ========================================================= */
TOPICS.push(
  { id: 'a2_post', icon: '📦', name: 'Pošta a balíky', no: 'Post og pakker', words: parseWords(`
et frimerke | známka
en konvolutt | obálka
en avsender | odesílatel | | | avsendere,avsenderne
en mottaker | příjemce | | | mottakere,mottakerne
et postnummer | PSČ | | | postnumre,postnumrene
en hentelapp | lístek k vyzvednutí balíku
en pakkeautomat | balíkový automat
Post i butikk | pošta v obchodě | | Pošty v Norsku jsou většinou okénka v supermarketu. | -
å spore | sledovat (zásilku)
et sporingsnummer | sledovací číslo | | | sporingsnumre,sporingsnumrene
en forsinkelse | zpoždění
toll | clo | | Při nákupu mimo EHP se platí clo a DPH. | -
å fortolle | proclít
et postkort | pohlednice | | | postkort,postkortene
rekommandert | doporučeně
`) },
  { id: 'a2_bank', icon: '🏦', name: 'Banka a placení', no: 'Bank og betaling', words: parseWords(`
en bankkonto | bankovní účet
et bankkort | platební karta | | | bankkort,bankkortene
en minibank | bankomat | | | minibanker,minibankene
å ta ut penger | vybrat peníze
å sette inn penger | vložit peníze
å overføre | převést
en overføring | převod
en saldo | zůstatek
å vippse | poslat peníze přes Vipps
en PIN-kode | PIN
å betale regningen | zaplatit účet
renter | úroky | | | -
en bankboks | bezpečnostní schránka
å sperre kortet | zablokovat kartu
en kortleser | čtečka karet | | | kortlesere,kortleserne
et beløp | částka | | | beløp,beløpene
`) },
  { id: 'a2_apotek', icon: '💊', name: 'V lékárně', no: 'På apoteket', words: parseWords(`
en farmasøyt | lékárník | | | farmasøyter,farmasøytene
reseptfri | volně prodejný
en dose | dávka
dråper | kapky | | | -
en salve | mast
en sprøyte | injekce, stříkačka
smertestillende | proti bolesti | | „Paracet“ = hovorově paracetamol.
et termometer | teploměr | | | termometre,termometrene
hostesaft | sirup proti kašli | | | -
nesespray | sprej do nosu | | | -
to ganger daglig | dvakrát denně
før måltid | před jídlem
å ta medisin | brát lék
allergisk mot | alergický na
et kondom | prezervativ | | | kondomer,kondomene
en vitamin | vitamín | | | vitaminer,vitaminene
`) },
  { id: 'a2_frisor', icon: '💇', name: 'Kadeřník a kosmetika', no: 'Frisør og skjønnhet', words: parseWords(`
en lugg | ofina
krøllete | kudrnatý
rett hår | rovné vlasy | | | -
å farge håret | barvit vlasy
striper | melír | | | -
en hestehale | culík
ei flette | cop
skallet | plešatý
å vaske håret | umýt vlasy
Bare litt kortere, takk. | Jen trochu kratší, prosím.
en neglelakk | lak na nehty
en parfyme | parfém
en leppestift | rtěnka
en maskara | řasenka
solkrem | opalovací krém | | | -
`) },
  { id: 'a2_restaurant', icon: '🍽️', name: 'V restauraci', no: 'På restaurant', words: parseWords(`
en forrett | předkrm
en hovedrett | hlavní chod
en dessert | dezert
en meny | jídelní lístek
dagens rett | denní menu | | | -
å reservere bord | zarezervovat stůl
en serviett | ubrousek
glutenfri | bezlepkový
laktosefri | bez laktózy
vegetarisk | vegetariánský
stekt | smažený, pečený
kokt | vařený
grillet | grilovaný
rå | syrový
krydret | kořeněný
tips | spropitné | | V Norsku se dýško nečeká, ale pár procent potěší. | -
å splitte regningen | rozdělit účet
`) },
  { id: 'a2_frukt', icon: '🍓', name: 'Ovoce a zelenina', no: 'Frukt og grønnsaker', words: parseWords(`
en pære | hruška
ei plomme | švestka
et kirsebær | třešeň | | | kirsebær,kirsebærene
et bringebær | malina | | | bringebær,bringebærene
en sitron | citron
en drue | hroznové víno
en kålrot | tuřín | | | kålrøtter,kålrøttene
en paprika | paprika
en salat | salát
mais | kukuřice | | | -
erter | hrášek | | | -
en ananas | ananas | | | ananaser,ananasene
en avokado | avokádo | | | avokadoer,avokadoene
en fersken | broskev | | | ferskener,ferskenene
en vannmelon | meloun
en rips | rybíz | | | rips,ripsene
et stikkelsbær | angrešt | | | stikkelsbær,stikkelsbærene
et tyttebær | brusinka | | | tyttebær,tyttebærene
ei rødbete | červená řepa
en squash | cuketa | | | squasher,squashene
en blomkål | květák | | | -
en brokkoli | brokolice | | | -
en purre | pórek
`) },
  { id: 'a2_bakeri', icon: '🥐', name: 'Pekárna a sladkosti', no: 'Bakeri og søtsaker', words: parseWords(`
et rundstykke | houska
en skolebolle | „školní bulka“ s krémem a kokosem
ei bløtkake | šlehačkový dort
en muffins | muffin | | | muffins,muffinsene
godteri | sladkosti | snop | „Lørdagsgodt“ – sladkosti v sobotu. | -
krem | šlehačka | | | -
en smultring | kobliha (kroužek)
en sjokoladekake | čokoládový dort
en eplekake | jablečný koláč
et wienerbrød | dánské pečivo | | | wienerbrød,wienerbrødene
grovbrød | celozrnný chléb | | | -
en loff | bílý chléb, veka | | | -
ei brødskive | krajíc chleba
en brødskjærer | kráječ chleba | | | brødskjærere,brødskjærerne
en konditor | cukrář | | | konditorer,konditorene
`) },
  { id: 'a2_hus', icon: '🏡', name: 'Části domu', no: 'Huset', words: parseWords(`
et tak | střecha; strop | | | tak,takene
en vegg | stěna
et gulv | podlaha | | | gulv,gulvene
en gang | chodba
en entré | předsíň | | | entreer,entreene
et loft | půda | | | loft,loftene
en kjeller | sklep | | | kjellere,kjellerne
en balkong | balkon
en dørklokke | zvonek
en pipe | komín
et rekkehus | řadový dům | | | rekkehus,rekkehusene
en enebolig | rodinný dům
en tomannsbolig | dvojdům
`) },
  { id: 'a2_mobler', icon: '🛋️', name: 'Nábytek a vybavení', no: 'Møbler og interiør', words: parseWords(`
en lenestol | křeslo
et salongbord | konferenční stolek | | | salongbord,salongbordene
ei bokhylle | knihovna (polička)
en kommode | komoda
en madrass | matrace
en gardin | záclona
et stearinlys | svíčka | | Norové svítí svíčkami i v kanceláři. | stearinlys,stearinlysene
en peis | krb
en blomsterpotte | květináč
en spisestue | jídelna
et klesskap | šatní skříň | | | klesskap,klesskapene
et nattbord | noční stolek | | | nattbord,nattbordene
en skohylle | botník
en knagg | věšák (háček)
en persienne | žaluzie | | | persienner,persiennene
et sengeteppe | přehoz | | | sengetepper,sengeteppene
et dørhåndtak | klika | | | dørhåndtak,dørhåndtakene
`) },
  { id: 'a2_klaer2', icon: '🧣', name: 'Oblečení a doplňky', no: 'Klær og tilbehør', words: parseWords(`
en vott | palčák
en hanske | rukavice
en dunjakke | péřová bunda
en regnjakke | pláštěnka
en ullgenser | vlněný svetr | | | ullgensere,ullgenserne
en strømpebukse | punčocháče
ei truse | kalhotky
ei badebukse | plavky (pánské)
en bikini | bikiny
et belte | pásek
ei veske | kabelka
en lommebok | peněženka | | | lommebøker,lommebøkene
en paraply | deštník
en glidelås | zip
en knapp | knoflík
for stor | moc velký
`) },
  { id: 'a2_barn', icon: '🧸', name: 'Děti a hračky', no: 'Barn og leker', words: parseWords(`
en baby | miminko | | | babyer,babyene
en barnevogn | kočárek
en smokk | dudlík
et leketøy | hračka | | | leketøy,leketøyene
ei dukke | panenka
en bamse | plyšový medvídek
en ball | míč
et puslespill | puzzle | | | puslespill,puslespillene
en lekeplass | hřiště
ei sandkasse | pískoviště
ei huske | houpačka
ei sklie | skluzavka
gjemsel | schovávaná | | | -
å trøste | utěšit
å skjemme bort | rozmazlit
å legge barna | uložit děti
en godnatthistorie | pohádka na dobrou noc
`) },
  { id: 'a2_kjaeledyr', icon: '🐶', name: 'Domácí mazlíčci', no: 'Kjæledyr', words: parseWords(`
et kjæledyr | mazlíček | | | kjæledyr,kjæledyrene
en valp | štěně
en kattunge | kotě
en kanin | králík
et marsvin | morče | | | marsvin,marsvinene
en hamster | křeček | | | hamstere,hamsterne
en gullfisk | zlatá rybka
en undulat | andulka
et bånd | vodítko | | | bånd,båndene
et halsbånd | obojek | | | halsbånd,halsbåndene
å lufte hunden | vyvenčit psa
en hundepose | sáček na psí exkrementy
å mate | krmit
dyrefôr | krmivo | | | -
en veterinær | veterinář | | | veterinærer,veterinærene
å bjeffe | štěkat
å mjaue | mňoukat
å logre | vrtět ocasem
en hale | ocas
en pote | tlapka
`) },
  { id: 'a2_bygninger', icon: '🏛️', name: 'Budovy a místa', no: 'Bygninger og steder', words: parseWords(`
en politistasjon | policejní stanice
en brannstasjon | hasičská stanice
et slott | zámek, palác | | | slott,slottene
ei borg | hrad
en katedral | katedrála
en bro | most
en havn | přístav
en fabrikk | továrna
en kirkegård | hřbitov
et fyrtårn | maják | | | fyrtårn,fyrtårnene
et akvarium | akvárium | | | akvarier,akvariene
en dyrepark | zoo
en fornøyelsespark | zábavní park
et stadion | stadion | | | stadioner,stadionene
`) },
  { id: 'a2_ferie', icon: '🏖️', name: 'Dovolená a pláž', no: 'Ferie og strand', words: parseWords(`
å bade | koupat se
å sole seg | opalovat se
solbrent | spálený od slunce
en badehette | koupací čepice
en solseng | lehátko
en parasoll | slunečník
en bølge | vlna
et sandslott | hrad z písku | | | sandslott,sandslottene
en livredder | plavčík | | | livreddere,livredderne
en bobil | obytný vůz
en suvenir | suvenýr | | | suvenirer,suvenirene
et reisebyrå | cestovní kancelář | | | reisebyråer,reisebyråene
en sydentur | dovolená na jihu | | Norové jezdí „til Syden“ – k jižnímu moři.
`) },
  { id: 'a2_vinter', icon: '❄️', name: 'Zima a sníh', no: 'Vinter og snø', words: parseWords(`
et snøfnugg | sněhová vločka | | | snøfnugg,snøfnuggene
en snømann | sněhulák | | | snømenn,snømennene
is | led | | | -
en istapp | rampouch
en brodd | nesmeky | | „Brodder“ nosí v zimě i babičky ve městě.
å måke snø | odhazovat sníh
ei snøskuffe | lopata na sníh
en snøfreser | sněhová fréza | | | snøfresere,snøfreserne
et akebrett | plastový bob | | | akebrett,akebrettene
å ake | sáňkovat
en kuldegrad | stupeň pod nulou
minus ti | mínus deset
en vinterjakke | zimní bunda
vinterdekk | zimní pneumatiky | | | -
å fryse | mrznout; být zima
iskald | ledový
`) },
  { id: 'a2_hobby', icon: '🧶', name: 'Koníčky a ruční práce', no: 'Hobbyer', words: parseWords(`
garn | příze | | | -
strikkepinner | jehlice | | | -
å sy | šít
ei symaskin | šicí stroj
å tegne | kreslit
å fotografere | fotografovat
et kamera | fotoaparát | | | kameraer,kameraene
å samle på | sbírat
et frimerkealbum | album na známky | | | frimerkealbum,frimerkealbumene
å spille brettspill | hrát deskové hry
et kortspill | karetní hra | | | kortspill,kortspillene
sjakk | šachy | | | -
ei fiskestang | rybářský prut | | | fiskestenger,fiskestengene
å plukke sopp | sbírat houby
en bokklubb | čtenářský klub
`) },
  { id: 'a2_retning', icon: '🧭', name: 'Směry a poloha', no: 'Retninger og plassering', words: parseWords(`
oppe | nahoře
nede | dole
opp | nahoru
ned | dolů
inn | dovnitř
ut | ven
langt borte | daleko
like ved | hned u
oppover | nahoru, vzhůru
nedover | dolů
bortover | dál po (ulici)
framover | dopředu
bakover | dozadu
innenfor | uvnitř (čeho)
utenfor | venku před
rundt hjørnet | za rohem
på andre siden av | na druhé straně
i nærheten av | v blízkosti
`) },
  { id: 'a2_adverb', icon: '🔁', name: 'Jak často a jak moc', no: 'Hvor ofte og hvor mye', words: parseWords(`
av og til | občas
sjelden | zřídka
vanligvis | obvykle
særlig | zvlášť
heller ikke | také ne
sikkert | určitě, asi
hver dag | každý den
en gang i uka | jednou týdně
to ganger i året | dvakrát ročně
nå og da | tu a tam
stort sett | většinou
helt | úplně
med en gang | hned
`) },
  { id: 'a2_verb5', icon: '🔄', name: 'Užitečná slovesa V', no: 'Hverdagsverb', words: parseWords(`
å skifte | vyměnit; převléct
å kle av seg | svléct se
å slå på | zapnout
å slå av | vypnout
å låne ut | půjčit (někomu)
å vente på | čekat na
å takke | poděkovat
å hilse på | pozdravit
å pusse | leštit; čistit
å henge | viset
å sovne | usnout
`) },
  { id: 'a2_avtale', icon: '📅', name: 'Fráze: domlouvání schůzek', no: 'Å avtale noe', phrases: true, words: parseWords(`
Har du tid på torsdag? | Máš čas ve čtvrtek?
Passer det klokka fem? | Hodí se v pět?
Det passer dårlig. | To se mi moc nehodí.
Kan vi flytte det til neste uke? | Můžeme to přesunout na příští týden?
Hvor skal vi møtes? | Kde se sejdeme?
Vi møtes utenfor stasjonen. | Sejdeme se před nádražím.
Jeg blir litt forsinket. | Trochu se zpozdím.
Jeg er der om ti minutter. | Budu tam za deset minut.
Jeg må dessverre avlyse. | Bohužel to musím zrušit.
Skal vi si halv sju? | Řekneme v půl sedmé?
Gi meg beskjed. | Dej mi vědět.
Jeg sender deg en melding. | Napíšu ti zprávu.
Vi ses der! | Uvidíme se tam!
`) },
  { id: 'a2_reklamasjon', icon: '🧾', name: 'Fráze: reklamace a stížnosti', no: 'Å klage i butikken', phrases: true, words: parseWords(`
Jeg vil gjerne bytte denne. | Ráda bych to vyměnila.
Den er ødelagt. | Je to rozbité.
Den virker ikke. | Nefunguje to.
Jeg har kvitteringen her. | Mám tady účtenku.
Det er feil størrelse. | Je to špatná velikost.
Jeg kjøpte den i forrige uke. | Koupila jsem to minulý týden.
Har dere en annen farge? | Máte jinou barvu?
Det står på kvitteringen. | Je to na účtence.
Kan jeg snakke med sjefen? | Můžu mluvit s vedoucím?
Det er ikke greit. | To není v pořádku.
en reklamasjon | reklamace
en angrerett | právo na odstoupení | | Při nákupu online máš v Norsku 14 dní.
et tilgodebevis | dobropis | | | tilgodebevis,tilgodebevisene
`) }
);
