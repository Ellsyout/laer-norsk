/* =========================================================
   DATA 9 – Průvodce gramatikou (A1–A2)
   Kapitola: { id, lv, icon, title, desc, html, ex, mistakes, quiz, drills }
   - v html se {norsky} převede na klikací <span class="say">
   - ex: [[norsky, česky]]
   - mistakes: [[špatně, správně, proč]]
   - quiz: [[věta s ___ nebo otázka, správně, [špatně], česká nápověda, vysvětlení]]
   - drills: [[odkaz, popis]] – související cvičení v aplikaci
   ========================================================= */
const GRAMMAR_GUIDE = [

/* ------------------------------------------------ A1 ------------------------------------------------ */
{
  id: 'rod', lv: 'A1', icon: '🏷️', title: 'Rody a členy (en, ei, et)', desc: 'Jak poznat rod a kam se lepí „ten“.',
  html: `
  <p>Každé norské podstatné jméno má <b>rod</b>: mužský (<i>en</i>), ženský (<i>ei</i>) nebo střední (<i>et</i>). Rod poznáš podle <b>neurčitého členu</b>, který stojí před slovem. Znamená zhruba „nějaký, jeden“.</p>
  <table><tr><th>Rod</th><th>Neurčitý tvar</th><th>Určitý tvar (ten …)</th><th>Česky</th></tr>
  <tr><td>mužský</td><td>{en bil}</td><td>{bilen}</td><td>auto – to auto</td></tr>
  <tr><td>mužský</td><td>{en gutt}</td><td>{gutten}</td><td>kluk – ten kluk</td></tr>
  <tr><td>ženský</td><td>{ei jente}</td><td>{jenta}</td><td>holka – ta holka</td></tr>
  <tr><td>ženský</td><td>{ei bok}</td><td>{boka}</td><td>kniha – ta kniha</td></tr>
  <tr><td>střední</td><td>{et hus}</td><td>{huset}</td><td>dům – ten dům</td></tr>
  <tr><td>střední</td><td>{et eple}</td><td>{eplet}</td><td>jablko – to jablko</td></tr></table>
  <h4>Určitý člen se lepí na konec</h4>
  <p>Čeština člen nemá. Norština říká „to auto“ tak, že přilepí koncovku na konec slova: <b>-en</b>, <b>-a</b>, <b>-et</b>. Když slovo končí na -e, přidáš jen <b>-n</b>, <b>-t</b> a u ženského rodu -e nahradíš za -a: {en time → timen}, {et eple → eplet}, {ei hytte → hytta}.</p>
  <h4>Kdy neurčitý a kdy určitý tvar?</h4>
  <ul><li><b>Neurčitý</b>: o věci mluvíš poprvé nebo obecně. {Jeg har en hund.} – Mám psa.</li>
  <li><b>Určitý</b>: obě strany vědí, o kterou věc jde. {Hunden heter Bamse.} – Ten pes se jmenuje Bamse.</li>
  <li><b>Bez členu</b>: povolání, národnost a látky. {Jeg er lærer.} (Jsem učitelka.) · {Hun er norsk.} · {Jeg drikker kaffe.}</li></ul>
  <h4>Ženský rod je volitelný</h4>
  <p>V bokmål smíš každé slovo ženského rodu skloňovat jako mužské: {en bok → boken}, {en jente → jenten}. V běžné řeči ale většina Norů říká {boka}, {jenta}, {hytta}. Obojí je správně, jen se drž jednoho stylu.</p>
  <h4>Jak rod odhadnout?</h4>
  <p>Rod se musíš učit se slovem, ale pomůžou ti koncovky:</p>
  <table><tr><th>Koncovka</th><th>Rod</th><th>Příklady</th></tr>
  <tr><td>-sjon, -het, -dom, -er (osoby)</td><td>en</td><td>{en stasjon}, {en frihet}, {en sykdom}, {en lærer}</td></tr>
  <tr><td>-ing</td><td>en / ei</td><td>{ei/en regjering}, {en/ei bygning}, {ei/en kjøring}</td></tr>
  <tr><td>-eri, -um, -ment, -skap</td><td>et</td><td>{et bakeri}, {et museum}, {et dokument}, {et vennskap}</td></tr></table>
  <p>💡 Asi 3 ze 4 slov jsou rodu <i>en</i>. Když nevíš, tipni si <i>en</i>, většinou se trefíš.</p>`,
  ex: [['Jeg har en bil. Bilen er rød.', 'Mám auto. To auto je červené.'], ['Hun leser ei bok. Boka er spennende.', 'Čte knihu. Ta kniha je napínavá.'],
    ['Vi bor i et hus. Huset er gammelt.', 'Bydlíme v domě. Ten dům je starý.'], ['Hvor er nøkkelen?', 'Kde je ten klíč?'],
    ['Jeg er sykepleier.', 'Jsem zdravotní sestra.'], ['Kan jeg få et glass vann?', 'Můžu dostat sklenici vody?'],
    ['Solen skinner i dag.', 'Dnes svítí slunce.'], ['Jenta heter Ingrid.', 'Ta holka se jmenuje Ingrid.']],
  mistakes: [['Jeg er en lærer.', 'Jeg er lærer.', 'U povolání se člen nepíše.'], ['den bil', 'bilen', '„To auto“ = koncovka na konci, ne „den“ před slovem.'],
    ['et bilen', 'bilen / en bil', 'Člen buď před slovem (neurčitý), nebo na konci (určitý), nikdy obojí.']],
  quiz: [['Jeg har ___ hund.', 'en', ['et', 'ei'], 'Mám psa.', 'en hund – mužský rod.'],
    ['Vi bor i ___ hus.', 'et', ['en', 'ei'], 'Bydlíme v domě.', 'et hus – střední rod.'],
    ['Jeg har en bil. ___ er ny.', 'Bilen', ['Bil', 'Den bil'], 'Mám auto. To auto je nové.', 'Podruhé už víme, o které auto jde → bilen.'],
    ['ei hytte → ___ (ta chata)', 'hytta', ['hytten', 'hyttet'], 'ta chata', 'Ženský rod: -e se mění na -a.'],
    ['et eple → ___ (to jablko)', 'eplet', ['epleet', 'eplen'], 'to jablko', 'Slovo končí na -e, přidáš jen -t.'],
    ['Hun er ___.', 'lege', ['en lege', 'legen'], 'Je lékařka.', 'Povolání bez členu.'],
    ['Které slovo je rodu et?', 'museum', ['stasjon', 'frihet'], 'Nápověda: koncovka', '-um → et.'],
    ['en time → ___ (ta hodina)', 'timen', ['timeen', 'timet'], 'ta hodina', 'Končí na -e → jen -n.']],
  drills: [['#gender', '🏷️ Člen en/ei/et ze slovíček'], ['#def', '🎯 Určitý tvar ze slovíček']]
},
{
  id: 'flertall', lv: 'A1', icon: '👨‍👩‍👧‍👦', title: 'Množné číslo', desc: 'Všech šest skupin: biler, hus, epler, lærere, menn…',
  html: `
  <p>Norské podstatné jméno má čtyři tvary: <b>jednotné neurčité</b> (auto), <b>jednotné určité</b> (to auto), <b>množné neurčité</b> (auta) a <b>množné určité</b> (ta auta). Množné číslo vypadá složitě, ale skoro každé slovo patří do jedné z šesti skupin.</p>
  <h4>Skupina 1: pravidelné -er / -ene (většina slov)</h4>
  <table><tr><th>Jednotné</th><th>to …</th><th>Množné</th><th>ta …</th></tr>
  <tr><td>{en bil}</td><td>{bilen}</td><td>{biler}</td><td>{bilene}</td></tr>
  <tr><td>{en stol}</td><td>{stolen}</td><td>{stoler}</td><td>{stolene}</td></tr>
  <tr><td>{ei seng}</td><td>{senga}</td><td>{senger}</td><td>{sengene}</td></tr>
  <tr><td>{ei avis}</td><td>{avisa}</td><td>{aviser}</td><td>{avisene}</td></tr>
  <tr><td>{et problem}</td><td>{problemet}</td><td>{problemer}</td><td>{problemene}</td></tr>
  <tr><td>{et vindu}</td><td>{vinduet}</td><td>{vinduer}</td><td>{vinduene}</td></tr></table>
  <p>Platí to pro všechny tři rody. Rozhoduje jen zakončení slova.</p>
  <h4>Skupina 2: slova na -e → jen -r / -ne</h4>
  <table><tr><td>{ei jente}</td><td>{jenta}</td><td>{jenter}</td><td>{jentene}</td></tr>
  <tr><td>{en time}</td><td>{timen}</td><td>{timer}</td><td>{timene}</td></tr>
  <tr><td>{et eple}</td><td>{eplet}</td><td>{epler}</td><td>{eplene}</td></tr>
  <tr><td>{et bilde}</td><td>{bildet}</td><td>{bilder}</td><td>{bildene}</td></tr></table>
  <h4>Skupina 3: jednoslabičná slova rodu et → bez koncovky</h4>
  <p>Tohle je nejdůležitější pravidlo. Krátké slovo středního rodu v množném čísle <b>nic nepřidává</b>:</p>
  <table><tr><td>{et hus}</td><td>{huset}</td><td>{hus}</td><td>{husene}</td></tr>
  <tr><td>{et barn}</td><td>{barnet}</td><td>{barn}</td><td>{barna}</td></tr>
  <tr><td>{et år}</td><td>{året}</td><td>{år}</td><td>{årene}</td></tr>
  <tr><td>{et fjell}</td><td>{fjellet}</td><td>{fjell}</td><td>{fjellene}</td></tr>
  <tr><td>{et språk}</td><td>{språket}</td><td>{språk}</td><td>{språkene}</td></tr>
  <tr><td>{et glass}</td><td>{glasset}</td><td>{glass}</td><td>{glassene}</td></tr></table>
  <p>{to hus} = dva domy, {mange år} = mnoho let. 💬 V řeči uslyšíš i {husa}, {fjella}. {barna} je běžný spisovný tvar.</p>
  <p>⚠️ Pár výjimek přece jen -er má: {et sted – steder} (místo), {et kne – knær} (koleno), {et tre – trær} (strom).</p>
  <h4>Skupina 4: osoby na -er → -ere / -erne</h4>
  <table><tr><td>{en lærer}</td><td>{læreren}</td><td>{lærere}</td><td>{lærerne}</td></tr>
  <tr><td>{en baker}</td><td>{bakeren}</td><td>{bakere}</td><td>{bakerne}</td></tr>
  <tr><td>{en nordmann}</td><td>{nordmannen}</td><td>{nordmenn}</td><td>{nordmennene}</td></tr></table>
  <h4>Skupina 5: -el, -er, -en → samohláska vypadne</h4>
  <table><tr><td>{en sykkel}</td><td>{sykkelen}</td><td>{sykler}</td><td>{syklene}</td></tr>
  <tr><td>{en nøkkel}</td><td>{nøkkelen}</td><td>{nøkler}</td><td>{nøklene}</td></tr>
  <tr><td>{en vinter}</td><td>{vinteren}</td><td>{vintrer}</td><td>{vintrene}</td></tr>
  <tr><td>{en sommer}</td><td>{sommeren}</td><td>{somrer}</td><td>{somrene}</td></tr>
  <tr><td>{ei søster}</td><td>{søstera}</td><td>{søstre}</td><td>{søstrene}</td></tr>
  <tr><td>{et teater}</td><td>{teateret}</td><td>{teatre}</td><td>{teatrene}</td></tr></table>
  <p>Je to stejné jako české „sestra – sester“. Slovo by bylo moc dlouhé, tak se nepřízvučné -e- vynechá.</p>
  <h4>Skupina 6: změna samohlásky (nepravidelná, naučit nazpaměť)</h4>
  <table><tr><td>{en mann}</td><td>{menn}</td><td>{mennene}</td><td>muž</td></tr>
  <tr><td>{ei bok}</td><td>{bøker}</td><td>{bøkene}</td><td>kniha</td></tr>
  <tr><td>{en fot}</td><td>{føtter}</td><td>{føttene}</td><td>noha (chodidlo)</td></tr>
  <tr><td>{ei hånd}</td><td>{hender}</td><td>{hendene}</td><td>ruka</td></tr>
  <tr><td>{ei tann}</td><td>{tenner}</td><td>{tennene}</td><td>zub</td></tr>
  <tr><td>{ei natt}</td><td>{netter}</td><td>{nettene}</td><td>noc</td></tr>
  <tr><td>{en bror}</td><td>{brødre}</td><td>{brødrene}</td><td>bratr</td></tr>
  <tr><td>{en far}</td><td>{fedre}</td><td>{fedrene}</td><td>otec</td></tr>
  <tr><td>{ei mor}</td><td>{mødre}</td><td>{mødrene}</td><td>matka</td></tr>
  <tr><td>{ei datter}</td><td>{døtre}</td><td>{døtrene}</td><td>dcera</td></tr>
  <tr><td>{ei ku}</td><td>{kyr}</td><td>{kyrne}</td><td>kráva</td></tr>
  <tr><td>{et øye}</td><td>{øyne}</td><td>{øynene}</td><td>oko</td></tr></table>
  <h4>Slova, která se nemění vůbec</h4>
  <p>{en sko – to sko} (bota), {en ting – mange ting} (věc), {en feil – flere feil} (chyba), {en ski – to ski} (lyže), {ei mus – mus} (myš), {en meter – ti meter}.</p>
  <h4>Jen v množném nebo jen v jednotném čísle</h4>
  <ul><li><b>Jen množné</b>: {penger} (peníze), {klær} (oblečení), {foreldre} (rodiče), {søsken} (sourozenci). {Pengene er borte.} – Peníze jsou pryč.</li>
  <li><b>Jen jednotné</b> (na rozdíl od češtiny): {informasjon} (informace), {forskning} (výzkum), {kunnskap} (znalosti). Naopak nábytek je v norštině množné číslo: {møbler}, {møblene}.</li>
  <li>{en nyhet} = zpráva, novinka. {nyhetene} = zprávy v televizi.</li></ul>
  <h4>Co se mění kolem množného čísla</h4>
  <ul><li>Přídavné jméno dostane <b>-e</b>: {store biler}, {fine hus}. Výjimka: {små} (malé), {små barn}.</li>
  <li>Po číslovce a slovech {mange} (mnoho), {flere} (víc, několik), {noen} (nějaké), {få} (málo) je neurčitý tvar: {tre barn}, {mange bøker}, {noen venner}.</li>
  <li>Po {alle} (všichni), {begge} (oba) a {de} (ti) je určitý tvar: {alle barna}, {begge bilene}, {de nye bøkene}.</li></ul>`,
  ex: [['Jeg har to brødre og ei søster.', 'Mám dva bratry a jednu sestru.'], ['Barna leker i hagen.', 'Děti si hrají na zahradě.'],
    ['Vi har tre barn.', 'Máme tři děti.'], ['Hvor er nøklene mine?', 'Kde jsou moje klíče?'],
    ['Jeg har vondt i føttene.', 'Bolí mě nohy.'], ['Husene i Bergen er fargerike.', 'Domy v Bergenu jsou barevné.'],
    ['Hun har mange bøker.', 'Má hodně knih.'], ['Lærerne er på møte.', 'Učitelé jsou na poradě.'],
    ['Det var mange nordmenn på flyet.', 'V letadle bylo hodně Norů.'], ['Pusser du tennene?', 'Čistíš si zuby?'],
    ['Jeg har bodd her i fem år.', 'Bydlím tu pět let.'], ['Klærne er våte.', 'To oblečení je mokré.'],
    ['Vi kjøpte to nye sykler.', 'Koupili jsme dvě nová kola.'], ['Alle bildene er fine.', 'Všechny obrázky jsou pěkné.']],
  mistakes: [['to huser', 'to hus', 'Jednoslabičné slovo rodu et v množném čísle nic nepřidává.'],
    ['to mann / to manner', 'to menn', 'Nepravidelné: en mann – menn.'],
    ['mange informasjoner', 'mye informasjon', 'Informasjon se v norštině nepočítá, je v jednotném čísle.'],
    ['alle barn er her', 'alle barna er her', 'Po „alle“ (všechny konkrétní) následuje určitý tvar.'],
    ['to sykkeler', 'to sykler', 'Slova na -el ztrácejí -e-.']],
  quiz: [['en bil → to ___', 'biler', ['bil', 'bilene'], 'dvě auta', 'Pravidelné -er.'],
    ['et hus → to ___', 'hus', ['huser', 'husene'], 'dva domy', 'Jednoslabičné et → bez koncovky.'],
    ['ei jente → tre ___', 'jenter', ['jenteer', 'jentene'], 'tři holky', 'Končí na -e → jen -r.'],
    ['en mann → mange ___', 'menn', ['manner', 'mann'], 'mnoho mužů', 'Nepravidelné, změna samohlásky.'],
    ['ei bok → ___ (ty knihy)', 'bøkene', ['bokene', 'bøker'], 'ty knihy', 'Nepravidelné: bøker – bøkene.'],
    ['en lærer → to ___', 'lærere', ['lærerer', 'lærer'], 'dva učitelé', 'Osoby na -er: + -e.'],
    ['en sykkel → ___ (ta kola)', 'syklene', ['sykkelene', 'sykler'], 'ta kola', '-el: -e- vypadne → sykler, syklene.'],
    ['et barn → ___ (ty děti)', 'barna', ['barner', 'barnet'], 'ty děti', 'Běžný tvar je barna.'],
    ['Alle ___ er ferdige.', 'eplene', ['epler', 'eple'], 'Všechna jablka jsou hotová.', 'Po „alle“ následuje určitý tvar.'],
    ['ei hånd → to ___', 'hender', ['hånder', 'hånd'], 'dvě ruce', 'Změna samohlásky å → e.'],
    ['et år → fem ___', 'år', ['årer', 'åra'], 'pět let', 'Jednoslabičné et.'],
    ['en sko → to ___', 'sko', ['skoer', 'skoene'], 'dvě boty', 'Sko se v neurčitém množném čísle nemění.']],
  drills: [['#plural', '🔢 Množné číslo ze slovíček'], ['#def', '🎯 Určitý tvar']]
},
{
  id: 'presens', lv: 'A1', icon: '🎉', title: 'Přítomný čas', desc: 'Jedna koncovka -r pro všechny osoby.',
  html: `
  <p>Nejlepší zpráva norské gramatiky: sloveso se <b>nečasuje podle osob</b>. Vezmeš infinitiv a přidáš <b>-r</b>.</p>
  <table><tr><th>Infinitiv</th><th>Přítomný čas</th><th>Česky</th></tr>
  <tr><td>{å snakke}</td><td>{snakker}</td><td>mluvit</td></tr>
  <tr><td>{å bo}</td><td>{bor}</td><td>bydlet</td></tr>
  <tr><td>{å lese}</td><td>{leser}</td><td>číst</td></tr>
  <tr><td>{å gå}</td><td>{går}</td><td>jít</td></tr></table>
  <p>{jeg snakker, du snakker, han snakker, vi snakker, dere snakker, de snakker}: pořád stejný tvar.</p>
  <h4>Infinitiv s „å“</h4>
  <p>Infinitiv má před sebou malé slovo <b>å</b> (čte se „ó“), jako anglické „to“: {Jeg liker å lese.} – Rád/a čtu. Po způsobových slovesech (kan, vil, må…) se å nepíše. Víc v kapitole o způsobových slovesech.</p>
  <h4>Nepravidelná slovesa</h4>
  <table><tr><td>{å være}</td><td>{er}</td><td>být – jsem, jsi, je…</td></tr>
  <tr><td>{å ha}</td><td>{har}</td><td>mít</td></tr>
  <tr><td>{å gjøre}</td><td>{gjør}</td><td>dělat</td></tr>
  <tr><td>{å vite}</td><td>{vet}</td><td>vědět</td></tr>
  <tr><td>{å si}</td><td>{sier}</td><td>říct</td></tr>
  <tr><td>{å spørre}</td><td>{spør}</td><td>ptát se</td></tr>
  <tr><td>{å se}</td><td>{ser}</td><td>vidět</td></tr>
  <tr><td>{å få}</td><td>{får}</td><td>dostat</td></tr></table>
  <h4>Přítomný čas umí víc než v češtině</h4>
  <ul><li><b>Právě teď</b>: {Jeg spiser.} – Jím (právě teď).</li>
  <li><b>Budoucnost</b> s časovým údajem: {Jeg kommer i morgen.} – Přijdu zítra.</li>
  <li><b>Probíhající děj</b> se dá zdůraznit: {Jeg holder på å lage mat.} – Zrovna vařím. {Hun sitter og leser.} – Sedí a čte. {Vi står og venter.} – Stojíme a čekáme.</li></ul>`,
  ex: [['Jeg bor i Oslo.', 'Bydlím v Oslu.'], ['Snakker du engelsk?', 'Mluvíš anglicky?'], ['Vi spiser middag klokka fem.', 'Večeříme v pět.'],
    ['Hun vet ikke.', 'Neví.'], ['Hva gjør du?', 'Co děláš?'], ['Jeg liker å gå på tur.', 'Rád/a chodím na výlety.'],
    ['De sier at det blir sol.', 'Říkají, že bude slunce.'], ['Jeg holder på å lære norsk.', 'Zrovna se učím norsky.'], ['Barna sitter og tegner.', 'Děti sedí a kreslí.']],
  mistakes: [['jeg snakke', 'jeg snakker', 'V přítomném čase nezapomeň na -r.'], ['Jeg liker lese.', 'Jeg liker å lese.', 'Po běžném slovese následuje å + infinitiv.'],
    ['Jeg er spiser.', 'Jeg spiser.', 'Žádné „er“ jako v angličtině (I am eating).']],
  quiz: [['Jeg ___ i Bergen.', 'bor', ['bo', 'borer'], 'Bydlím v Bergenu.', 'å bo → bor.'],
    ['Hva ___ du?', 'gjør', ['gjører', 'gjøre'], 'Co děláš?', 'Nepravidelné: å gjøre → gjør.'],
    ['Vi ___ norsk.', 'snakker', ['snakke', 'snakkes'], 'Mluvíme norsky.', 'Stejný tvar pro všechny osoby.'],
    ['___ du hvor han bor?', 'Vet', ['Viter', 'Vite'], 'Víš, kde bydlí?', 'å vite → vet.'],
    ['Jeg liker ___ svømme.', 'å', ['og', 'at'], 'Rád/a plavu.', 'Infinitiv po běžném slovese má å.'],
    ['Hun ___ at det er kaldt.', 'sier', ['si', 'siger'], 'Říká, že je zima.', 'å si → sier.'],
    ['Jeg ___ på å lage mat.', 'holder', ['er', 'gjør'], 'Zrovna vařím.', 'holde på å = zrovna něco dělat.'],
    ['De ___ en ny bil.', 'har', ['ha', 'haver'], 'Mají nové auto.', 'å ha → har.']],
  drills: [['#verbs', '🔁 Slovesné tvary']]
},
{
  id: 'v2', lv: 'A1', icon: '2️⃣', title: 'Slovosled V2', desc: 'Sloveso je vždy na druhém místě.',
  html: `
  <p>Čeština má volný slovosled, norština ne. Zlaté pravidlo: <b>v oznamovací větě stojí sloveso na 2. místě</b>. Na 1. místě může být podmět, ale i cokoli jiného: čas, místo, předmět.</p>
  <table><tr><th>1. místo</th><th>2. místo (sloveso)</th><th>Podmět</th><th>Zbytek</th></tr>
  <tr><td>{Jeg}</td><td>{spiser}</td><td>–</td><td>{fisk i dag.}</td></tr>
  <tr><td>{I dag}</td><td>{spiser}</td><td>{jeg}</td><td>{fisk.}</td></tr>
  <tr><td>{Fisk}</td><td>{spiser}</td><td>{jeg}</td><td>{i dag.}</td></tr>
  <tr><td>{I Norge}</td><td>{er}</td><td>{det}</td><td>{kaldt om vinteren.}</td></tr></table>
  <p>Když větu začneš něčím jiným než podmětem, podmět se přesune <b>za sloveso</b>. Říká se tomu inverze.</p>
  <h4>Co se počítá jako „jedno místo“</h4>
  <p>Na prvním místě může být i celá skupina slov: {Neste sommer} · {Etter jobben} · {Klokka åtte om morgenen} · {Den nye læreren vår}. I celá vedlejší věta: {Når jeg kommer hjem, lager jeg mat.}</p>
  <h4>Slova, po kterých přijde inverze</h4>
  <p>{nå} (teď), {da} (tehdy), {så} (pak), {derfor} (proto), {i dag}, {i morgen}, {heldigvis} (naštěstí), {dessverre} (bohužel), {kanskje} (možná; po něm se dá říct obojí).</p>
  <p>{Derfor lærer jeg norsk.} – Proto se učím norsky. · {Så gikk vi hjem.} – Pak jsme šli domů.</p>
  <h4>Výjimka: og, men, eller, for, så</h4>
  <p>Tyhle spojky stojí <b>mimo počítání</b>, takže inverze nenastane: {Jeg er trøtt, men jeg må jobbe.} Pozor na {så}: jako „pak“ způsobí inverzi ({Så spiste vi.}), jako „takže“ ne ({Det regnet, så vi ble hjemme.}).</p>
  <h4>Pořadí na konci věty: KDE – JAK – KDY</h4>
  <p>Na konci věty obvykle stojí nejdřív místo, pak čas: {Jeg skal reise til Bergen i morgen.} – Zítra pojedu do Bergenu.</p>`,
  ex: [['I morgen skal vi på kino.', 'Zítra jdeme do kina.'], ['Om vinteren går jeg på ski.', 'V zimě lyžuju.'], ['Nå må jeg gå.', 'Teď musím jít.'],
    ['Heldigvis var det ikke så kaldt.', 'Naštěstí nebyla taková zima.'], ['Kaffe drikker jeg ikke.', 'Kávu nepiju.'],
    ['Etter jobben trener hun.', 'Po práci trénuje.'], ['Derfor bor vi i Norge.', 'Proto bydlíme v Norsku.'], ['Når det regner, blir vi hjemme.', 'Když prší, zůstáváme doma.']],
  mistakes: [['I dag jeg jobber.', 'I dag jobber jeg.', 'Sloveso musí být na 2. místě.'], ['Nå jeg har tid.', 'Nå har jeg tid.', 'Po „nå“ následuje inverze.'],
    ['Jeg er sulten, men har jeg ikke mat.', 'Jeg er sulten, men jeg har ikke mat.', 'Po „men“ inverze není.']],
  quiz: [['I dag ___ .', 'jobber jeg', ['jeg jobber', 'jobber'], 'Dnes pracuji.', 'Po „i dag“ následuje inverze.'],
    ['Om sommeren ___ på hytta.', 'er vi', ['vi er', 'vi'], 'V létě jsme na chatě.', 'Sloveso na 2. místě.'],
    ['Jeg er trøtt, men ___ jobbe.', 'jeg må', ['må jeg', 'må'], 'Jsem unavená, ale musím pracovat.', 'Po „men“ inverze není.'],
    ['Derfor ___ norsk.', 'lærer jeg', ['jeg lærer', 'lærer'], 'Proto se učím norsky.', 'Po „derfor“ následuje inverze.'],
    ['Når jeg kommer hjem, ___ mat.', 'lager jeg', ['jeg lager', 'jeg lage'], 'Až přijdu domů, uvařím.', 'Vedlejší věta zabírá 1. místo.'],
    ['Det regnet, så ___ hjemme.', 'vi ble', ['ble vi', 'blir vi'], 'Pršelo, takže jsme zůstali doma.', '„så“ = takže, inverze není.'],
    ['Které pořadí je správně?', 'Nå har jeg tid.', ['Nå jeg har tid.', 'Har nå jeg tid.'], 'Teď mám čas.', 'Sloveso na 2. místě.']],
  drills: [['#order', '🔀 Slovosled'], ['#build', '🧱 Skládání vět']]
},
{
  id: 'negasjon', lv: 'A1', icon: '🚫', title: 'Zápor a otázky', desc: 'Kam patří „ikke“ a jak se ptát.',
  html: `
  <h4>Zápor: „ikke“ za sloveso</h4>
  <p>V hlavní větě stojí {ikke} <b>hned za časovaným slovesem</b>:</p>
  <ul><li>{Jeg snakker ikke tysk.} – Nemluvím německy.</li>
  <li>{Hun er ikke hjemme.} – Není doma.</li>
  <li>{Jeg kan ikke komme.} – Nemůžu přijít. (ikke za kan)</li>
  <li>{Vi har ikke spist.} – Nejedli jsme. (ikke za har)</li></ul>
  <p>⚠️ Když je předmět <b>osobní zájmeno</b>, jde před ikke: {Jeg kjenner ham ikke.} – Neznám ho. Ale: {Jeg kjenner ikke Per.}</p>
  <h4>Další záporná slova</h4>
  <table><tr><td>{aldri}</td><td>nikdy</td><td>{Jeg drikker aldri kaffe.}</td></tr>
  <tr><td>{ingen}</td><td>žádný, nikdo</td><td>{Jeg har ingen bil.} = {Jeg har ikke noen bil.}</td></tr>
  <tr><td>{ingenting} / {ikke noe}</td><td>nic</td><td>{Jeg ser ingenting.} · {Det er ikke noe problem.}</td></tr>
  <tr><td>{ikke … heller}</td><td>taky ne</td><td>{Jeg liker ikke fisk.} – {Ikke jeg heller.} (Já taky ne.)</td></tr></table>
  <p>💡 Norština nemá dvojí zápor jako čeština: „nikdo nic neví“ = {Ingen vet noe.}</p>
  <h4>Otázka ano/ne: sloveso na začátek</h4>
  <ul><li>{Du snakker norsk.} → {Snakker du norsk?}</li>
  <li>{Har du barn?} – Máš děti?</li><li>{Kan du hjelpe meg?} – Můžeš mi pomoct?</li></ul>
  <h4>Ja, nei a <b>jo</b></h4>
  <p>Na zápornou otázku se odpovídá {jo}, když chceš říct „ale ano“: {Kommer du ikke?} – {Jo, jeg kommer!} (Ale jo, přijdu!)</p>
  <h4>Tázací slova</h4>
  <table><tr><td>{hva}</td><td>co</td><td>{hvem}</td><td>kdo</td></tr>
  <tr><td>{hvor}</td><td>kde, kam</td><td>{hvor fra / hvor … fra}</td><td>odkud</td></tr>
  <tr><td>{når}</td><td>kdy</td><td>{hvorfor}</td><td>proč</td></tr>
  <tr><td>{hvordan}</td><td>jak</td><td>{hvilken / hvilket / hvilke}</td><td>který</td></tr>
  <tr><td>{hvor mye}</td><td>kolik (nepočitatelné)</td><td>{hvor mange}</td><td>kolik (kusů)</td></tr>
  <tr><td>{hvor gammel}</td><td>jak starý</td><td>{hva slags}</td><td>jaký druh</td></tr></table>
  <p>Po tázacím slově jde hned sloveso: {Hvor bor du?} · {Hva heter du?} · {Hvor kommer du fra?} (předložka může být na konci).</p>`,
  ex: [['Jeg forstår ikke.', 'Nerozumím.'], ['Det er ikke mitt problem.', 'To není můj problém.'], ['Jeg har ikke tid i dag.', 'Dnes nemám čas.'],
    ['Han ringer aldri.', 'Nikdy nevolá.'], ['Ingen er hjemme.', 'Nikdo není doma.'], ['Har du ikke sett filmen? – Jo!', 'Tys ten film neviděla? – Ale jo!'],
    ['Hvor mange søsken har du?', 'Kolik máš sourozenců?'], ['Hvorfor lærer du norsk?', 'Proč se učíš norsky?'], ['Jeg ser deg ikke.', 'Nevidím tě.']],
  mistakes: [['Jeg ikke forstår.', 'Jeg forstår ikke.', 'V hlavní větě je ikke za slovesem.'], ['Ingen vet ikke noe.', 'Ingen vet noe.', 'Dvojí zápor norština nemá.'],
    ['Kommer du ikke? – Ja!', 'Jo!', 'Souhlasná odpověď na zápornou otázku je jo.'], ['Jeg kjenner ikke ham.', 'Jeg kjenner ham ikke.', 'Zájmeno jde před ikke.']],
  quiz: [['Jeg ___ fisk.', 'liker ikke', ['ikke liker', 'liker ingen'], 'Nemám ráda ryby.', 'ikke za sloveso.'],
    ['Jeg har ___ bil.', 'ingen', ['ikke', 'aldri'], 'Nemám auto.', 'ingen = žádný.'],
    ['Kommer du ikke i kveld? – ___, selvfølgelig!', 'Jo', ['Ja', 'Nei'], 'Ty večer nepřijdeš? – Ale jo, samozřejmě!', 'Na zápornou otázku jo.'],
    ['___ bor du?', 'Hvor', ['Hva', 'Hvem'], 'Kde bydlíš?', 'hvor = kde.'],
    ['___ koster det?', 'Hvor mye', ['Hvor mange', 'Hva mye'], 'Kolik to stojí?', 'Cena: hvor mye.'],
    ['Jeg ser ___ .', 'deg ikke', ['ikke deg', 'ingen deg'], 'Nevidím tě.', 'Zájmeno před ikke.'],
    ['Jeg liker ikke kaffe. – Ikke jeg ___ .', 'heller', ['også', 'ikke'], 'Já taky ne.', 'ikke … heller = taky ne.'],
    ['___ du norsk?', 'Snakker', ['Du snakker', 'Snakke'], 'Mluvíš norsky?', 'Otázka: sloveso na začátek.']],
  drills: [['#order', '🔀 Slovosled']]
},
{
  id: 'preteritum', lv: 'A1', icon: '⏪', title: 'Minulý čas (preteritum)', desc: 'Čtyři skupiny pravidelných sloves a ta nepravidelná.',
  html: `
  <p>Minulý čas je opět <b>stejný pro všechny osoby</b>. Pravidelná slovesa mají čtyři skupiny koncovek. Do které sloveso patří, poznáš podle kmene (infinitiv bez -e).</p>
  <table><tr><th>Skupina</th><th>Kdy</th><th>Infinitiv</th><th>Minulý</th><th>Příčestí</th></tr>
  <tr><td>1. <b>-et</b> (-a)</td><td>kmen končí na 2 souhlásky</td><td>{å snakke}, {å jobbe}, {å vaske}</td><td>{snakket}, {jobbet}, {vasket}</td><td>{har snakket}</td></tr>
  <tr><td>2. <b>-te</b></td><td>kmen končí na 1 souhlásku (nebo ll, mm, nn)</td><td>{å spise}, {å kjøpe}, {å spille}</td><td>{spiste}, {kjøpte}, {spilte}</td><td>{har spist}</td></tr>
  <tr><td>3. <b>-de</b></td><td>kmen končí na -v, -g nebo dvojhlásku</td><td>{å leve}, {å prøve}, {å eie}</td><td>{levde}, {prøvde}, {eide}</td><td>{har levd}</td></tr>
  <tr><td>4. <b>-dde</b></td><td>krátká slovesa na samohlásku</td><td>{å bo}, {å tro}, {å nå}</td><td>{bodde}, {trodde}, {nådde}</td><td>{har bodd}</td></tr></table>
  <p>💬 Tvary na <b>-a</b> ({snakka}, {jobba}, {kasta}) jsou ve skupině 1 spisovné a v řeči velmi časté.</p>
  <h4>Nejdůležitější nepravidelná slovesa</h4>
  <table><tr><th>Infinitiv</th><th>Minulý</th><th>Příčestí</th><th>Česky</th></tr>
  <tr><td>{være}</td><td>{var}</td><td>{vært}</td><td>být</td></tr>
  <tr><td>{ha}</td><td>{hadde}</td><td>{hatt}</td><td>mít</td></tr>
  <tr><td>{gå}</td><td>{gikk}</td><td>{gått}</td><td>jít</td></tr>
  <tr><td>{komme}</td><td>{kom}</td><td>{kommet}</td><td>přijít</td></tr>
  <tr><td>{se}</td><td>{så}</td><td>{sett}</td><td>vidět</td></tr>
  <tr><td>{få}</td><td>{fikk}</td><td>{fått}</td><td>dostat</td></tr>
  <tr><td>{gjøre}</td><td>{gjorde}</td><td>{gjort}</td><td>dělat</td></tr>
  <tr><td>{si}</td><td>{sa}</td><td>{sagt}</td><td>říct</td></tr>
  <tr><td>{ta}</td><td>{tok}</td><td>{tatt}</td><td>vzít</td></tr>
  <tr><td>{drikke}</td><td>{drakk}</td><td>{drukket}</td><td>pít</td></tr>
  <tr><td>{skrive}</td><td>{skrev}</td><td>{skrevet}</td><td>psát</td></tr>
  <tr><td>{finne}</td><td>{fant}</td><td>{funnet}</td><td>najít</td></tr>
  <tr><td>{bli}</td><td>{ble}</td><td>{blitt}</td><td>stát se, zůstat</td></tr>
  <tr><td>{vite}</td><td>{visste}</td><td>{visst}</td><td>vědět</td></tr>
  <tr><td>{sove}</td><td>{sov}</td><td>{sovet}</td><td>spát</td></tr></table>
  <h4>Kdy minulý čas?</h4>
  <p>Když řekneš nebo je jasné, <b>kdy</b> se to stalo: {i går} (včera), {i fjor} (loni), {for to år siden} (před dvěma lety), {da jeg var liten} (když jsem byl/a malý/á). Jinak často perfektum ({Jeg har vært i Norge.}), viz kapitola Perfektum.</p>`,
  ex: [['I går jobbet jeg til fem.', 'Včera jsem pracovala do pěti.'], ['Vi bodde i Praha i ti år.', 'Bydleli jsme v Praze deset let.'],
    ['Hun kjøpte en ny jakke.', 'Koupila si novou bundu.'], ['Hva gjorde du i helga?', 'Co jsi dělala o víkendu?'],
    ['Jeg så en elg i skogen!', 'Viděla jsem v lese losa!'], ['Det var kaldt i går.', 'Včera byla zima.'],
    ['Vi gikk på tur og drakk kakao.', 'Šli jsme na výlet a pili kakao.'], ['Jeg visste ikke det.', 'To jsem nevěděla.'], ['De kom hjem sent.', 'Přišli domů pozdě.']],
  mistakes: [['Jeg har vært i Oslo i går.', 'Jeg var i Oslo i går.', 'S konkrétním časem (i går) jde minulý čas.'], ['Jeg gådde', 'Jeg gikk', 'gå je nepravidelné.'],
    ['Jeg kjøpet', 'Jeg kjøpte', 'Kmen kjøp- má jednu souhlásku → -te.']],
  quiz: [['I går ___ jeg norsk.', 'snakket', ['snakker', 'snakkte'], 'Včera jsem mluvila norsky.', 'Skupina 1: -et.'],
    ['Vi ___ i Bergen i fem år.', 'bodde', ['bodet', 'bote'], 'Bydleli jsme v Bergenu pět let.', 'Skupina 4: -dde.'],
    ['Hun ___ en kake.', 'kjøpte', ['kjøpet', 'kjøpde'], 'Koupila dort.', 'Skupina 2: -te.'],
    ['Jeg ___ på kino i helga.', 'gikk', ['gådde', 'gått'], 'O víkendu jsem šla do kina.', 'Nepravidelné: gå – gikk.'],
    ['Det ___ fint vær i går.', 'var', ['er', 'vært'], 'Včera bylo hezky.', 'være – var – vært.'],
    ['Han ___ i Norge i 30 år.', 'levde', ['levet', 'levte'], 'Žil v Norsku 30 let.', 'Kmen na -v → -de.'],
    ['Hva ___ du?', 'sa', ['sagte', 'sagt'], 'Cos říkala?', 'si – sa – sagt.'],
    ['Jeg ___ et brev til mormor.', 'skrev', ['skrivde', 'skrevet'], 'Napsala jsem dopis babičce.', 'skrive – skrev – skrevet.']],
  drills: [['#verbs', '🔁 Slovesné tvary']]
},
{
  id: 'adj', lv: 'A1', icon: '🎨', title: 'Přídavná jména', desc: 'stor – stort – store a „dvojitý člen“.',
  html: `
  <p>Přídavné jméno má v norštině tři hlavní tvary: <b>základní</b>, <b>s -t</b> pro rod et a <b>s -e</b> pro množné číslo a určitý tvar.</p>
  <table><tr><th></th><th>en / ei</th><th>et</th><th>množné</th></tr>
  <tr><td>neurčitý</td><td>{en stor bil}</td><td>{et stort hus}</td><td>{store biler}</td></tr>
  <tr><td>po „er“</td><td>{Bilen er stor.}</td><td>{Huset er stort.}</td><td>{Bilene er store.}</td></tr>
  <tr><td>určitý</td><td>{den store bilen}</td><td>{det store huset}</td><td>{de store bilene}</td></tr></table>
  <h4>Určitý tvar = dvojitý člen</h4>
  <p>Když je před podstatným jménem přídavné jméno, potřebuješ dva členy: {den/det/de} <b>před</b> přídavným jménem a koncovku <b>na konci</b> podstatného jména: {den gamle mannen} (ten starý muž), {det nye kjøkkenet} (ta nová kuchyně).</p>
  <p>Po přivlastňovacím zájmenu nebo jménu s -s je přídavné jméno taky na -e, ale bez den/det: {min nye bil}, {mitt lille hus}, {Karis gamle sykkel}.</p>
  <h4>Výjimky v rodě et</h4>
  <ul><li>Na <b>-ig</b> a <b>-sk</b> bez -t: {et billig hus}, {et norsk ord}, {et praktisk problem}.</li>
  <li>Končí na <b>-t</b> už samo: {et lett spørsmål}, {et svart hus}, {et interessant program}.</li>
  <li>Končí na přízvučnou samohlásku → <b>-tt</b>: {ny → nytt}, {blå → blått}, {fri → fritt}.</li>
  <li>Končí na -e nebo se nemění vůbec: {moderne}, {stille}, {bra}, {gratis}: {et bra forslag}, {moderne hus}.</li></ul>
  <h4>Přídavná jména na -el, -en, -er</h4>
  <p>V množném čísle vypadne -e-: {gammel – gammelt – gamle}, {vakker – vakkert – vakre} (krásný), {sulten – sultent – sultne} (hladový).</p>
  <h4>Nepravidelné: liten a annen</h4>
  <table><tr><td>{en liten bil}</td><td>{ei lita hytte}</td><td>{et lite hus}</td><td>{små hus}</td><td>{den lille bilen}</td></tr>
  <tr><td>{en annen dag}</td><td>{ei anna bok}</td><td>{et annet sted}</td><td>{andre folk}</td><td>{den andre}</td></tr></table>`,
  ex: [['Vi har et stort kjøkken.', 'Máme velkou kuchyň.'], ['Den nye jobben min er fin.', 'Moje nová práce je fajn.'], ['Huset er gammelt, men fint.', 'Ten dům je starý, ale pěkný.'],
    ['Jeg vil ha en kald øl.', 'Chci studené pivo.'], ['De små barna sover.', 'Ty malé děti spí.'], ['Det er et norsk ord.', 'To je norské slovo.'],
    ['Hun har langt, rødt hår.', 'Má dlouhé zrzavé vlasy.'], ['Det var en vakker dag.', 'Byl to krásný den.'], ['Vi bor i et lite hus på landet.', 'Bydlíme v malém domě na venkově.']],
  mistakes: [['Huset er ny.', 'Huset er nytt.', 'Hus je et → nytt i po „er“.'], ['den store bil', 'den store bilen', 'Dvojitý člen: den + -en na konci.'],
    ['et billigt hus', 'et billig hus', '-ig nedostává -t.'], ['liten hus', 'lite hus', 'liten → lite u rodu et.']],
  quiz: [['et ___ hus (velký)', 'stort', ['stor', 'store'], 'velký dům', 'Rod et: + -t.'],
    ['to ___ biler (nový)', 'nye', ['ny', 'nytt'], 'dvě nová auta', 'Množné: + -e.'],
    ['den ___ bilen (starý)', 'gamle', ['gammel', 'gammelt'], 'to staré auto', 'Určitý tvar: -e, -el vypadne.'],
    ['Huset er ___ . (nový)', 'nytt', ['ny', 'nye'], 'Ten dům je nový.', 'ny → nytt.'],
    ['et ___ ord (norský)', 'norsk', ['norskt', 'norske'], 'norské slovo', '-sk nedostává -t.'],
    ['et ___ hus (malý)', 'lite', ['liten', 'lita'], 'malý dům', 'liten – lita – lite – små.'],
    ['mange ___ barn (malý)', 'små', ['lille', 'litene'], 'mnoho malých dětí', 'Množné: små.'],
    ['min ___ jakke (nová)', 'nye', ['ny', 'nyt'], 'moje nová bunda', 'Po min/mitt/mine: tvar na -e.']],
  drills: [['#gram/adj', '🎨 Cvičení přídavná jména']]
},
{
  id: 'pronomen', lv: 'A1', icon: '👤', title: 'Osobní zájmena', desc: 'jeg / meg, han / ham, den / det.',
  html: `
  <p>Norština nemá pády. Zájmena mají jen dva tvary: <b>podmět</b> (kdo dělá) a <b>předmět</b> (koho, komu, s kým).</p>
  <table><tr><th>Podmět</th><th>Předmět</th><th>Česky</th></tr>
  <tr><td>{jeg}</td><td>{meg}</td><td>já – mě, mi, mnou</td></tr>
  <tr><td>{du}</td><td>{deg}</td><td>ty – tě, ti, tebou</td></tr>
  <tr><td>{han}</td><td>{ham} (v řeči i han)</td><td>on – jeho, mu</td></tr>
  <tr><td>{hun}</td><td>{henne}</td><td>ona – ji, jí</td></tr>
  <tr><td>{den / det}</td><td>{den / det}</td><td>ono, to (věci)</td></tr>
  <tr><td>{vi}</td><td>{oss}</td><td>my – nás, nám</td></tr>
  <tr><td>{dere}</td><td>{dere}</td><td>vy – vás, vám</td></tr>
  <tr><td>{de}</td><td>{dem}</td><td>oni – je, jim</td></tr></table>
  <h4>Věci: den, nebo det?</h4>
  <p>Na věc odkazuješ podle jejího rodu: rod en/ei → {den}, rod et → {det}. {Hvor er boka? Den ligger på bordet.} · {Liker du huset? Ja, det er fint.}</p>
  <h4>Předmětné tvary po předložkách</h4>
  <p>{med meg} (se mnou), {til deg} (tobě), {uten oss} (bez nás), {for dem} (pro ně), {hos henne} (u ní).</p>
  <h4>man = člověk, se</h4>
  <p>Obecný podmět jako české „se“: {Man sier at …} – Říká se, že… · {Hvordan sier man det på norsk?} – Jak se to řekne norsky? V řeči se často říká {en} nebo {du}.</p>
  <h4>du, nebo De?</h4>
  <p>Norové si tykají skoro se všemi, i s šéfem a lékařem. Vykání ({De}) je zastaralé. Používej {du}.</p>
  <p>💬 V Oslu uslyšíš {dem} i jako podmět ({Dem kommer i morgen}). Píše se ale {de}.</p>`,
  ex: [['Kan du hjelpe meg?', 'Můžeš mi pomoct?'], ['Jeg elsker deg.', 'Miluju tě.'], ['Vi ser dem i morgen.', 'Uvidíme je zítra.'],
    ['Kjenner du henne?', 'Znáš ji?'], ['Hvor er nøkkelen? – Den er i lomma di.', 'Kde je klíč? – Je ti v kapse.'], ['Vil du bli med oss?', 'Chceš jít s námi?'],
    ['Det er til deg.', 'To je pro tebe.'], ['Man må ha billett.', 'Je nutné mít jízdenku.']],
  mistakes: [['Han hjelper jeg.', 'Han hjelper meg.', 'Po slovese je předmětný tvar.'], ['Boka? Det er fin.', 'Den er fin.', 'Bok je ei/en → den.'],
    ['med de', 'med dem', 'Po předložce předmětný tvar.']],
  quiz: [['Kan du ringe ___ ?', 'meg', ['jeg', 'min'], 'Můžeš mi zavolat?', 'Předmět: meg.'],
    ['___ heter Ola.', 'Han', ['Ham', 'Hans'], 'Jmenuje se Ola.', 'Podmět: han.'],
    ['Jeg kjenner ___ godt.', 'henne', ['hun', 'hennes'], 'Znám ji dobře.', 'Předmět: henne.'],
    ['Hvor er boka? ___ ligger der.', 'Den', ['Det', 'Hun'], 'Kde je kniha? Leží tam.', 'Rod en/ei → den.'],
    ['Eplet? Jeg spiste ___ .', 'det', ['den', 'han'], 'To jablko? Snědla jsem ho.', 'Rod et → det.'],
    ['Vil du bli med ___ ?', 'oss', ['vi', 'vår'], 'Chceš jít s námi?', 'Po předložce: oss.'],
    ['Jeg ringer ___ i kveld.', 'dem', ['de', 'deres'], 'Zavolám jim večer.', 'Předmět: dem.']],
  drills: [['#gram/pron', '👤 Cvičení zájmena']]
},
{
  id: 'eie', lv: 'A1', icon: '🔑', title: 'Přivlastňovací zájmena a sin', desc: 'min/mi/mitt/mine, bilen min a záludné „sin“.',
  html: `
  <p>Zájmena <b>můj, tvůj, náš</b> se řídí rodem věci, kterou vlastníš (ne rodem vlastníka):</p>
  <table><tr><th></th><th>en</th><th>ei</th><th>et</th><th>množné</th></tr>
  <tr><td>můj</td><td>{min}</td><td>{mi}</td><td>{mitt}</td><td>{mine}</td></tr>
  <tr><td>tvůj</td><td>{din}</td><td>{di}</td><td>{ditt}</td><td>{dine}</td></tr>
  <tr><td>svůj (3. os.)</td><td>{sin}</td><td>{si}</td><td>{sitt}</td><td>{sine}</td></tr>
  <tr><td>náš</td><td>{vår}</td><td>{vår}</td><td>{vårt}</td><td>{våre}</td></tr>
  <tr><td>jeho / její</td><td colspan="4">{hans} / {hennes} (nemění se)</td></tr>
  <tr><td>váš / jejich</td><td colspan="4">{deres} (nemění se)</td></tr></table>
  <h4>Dvě pozice: před, nebo za slovem</h4>
  <p>V řeči se zájmeno nejčastěji dává <b>za</b> podstatné jméno v určitém tvaru. Před slovem zní důrazněji nebo formálněji.</p>
  <table><tr><th>Za slovem (běžné)</th><th>Před slovem (důraz)</th></tr>
  <tr><td>{bilen min}</td><td>{min bil}</td></tr>
  <tr><td>{boka mi}</td><td>{mi bok}</td></tr>
  <tr><td>{huset vårt}</td><td>{vårt hus}</td></tr>
  <tr><td>{barna mine}</td><td>{mine barn}</td></tr>
  <tr><td>{mora mi}, {faren min}</td><td>{min mor}, {min far}</td></tr></table>
  <h4>sin, nebo hans/hennes?</h4>
  <p>Tohle Čechům sedí, protože čeština má „svůj“. {sin/si/sitt/sine} použiješ, když věc patří <b>podmětu stejné věty</b> (3. osoba):</p>
  <ul><li>{Per vasker bilen sin.} – Per myje svoje auto.</li>
  <li>{Per vasker bilen hans.} – Per myje jeho auto (někoho jiného).</li>
  <li>{Kari ringer mora si.} – Kari volá své mámě.</li></ul>
  <p>⚠️ {sin} nikdy nestojí v podmětu: {Per og broren hans} (Per a jeho bratr), ne „broren sin“.</p>
  <h4>Přivlastňovací -s a „til“</h4>
  <p>{Karis bil} = auto Kari · {Norges hovedstad} = hlavní město Norska. V řeči: {bilen til Kari}, {mora til Ola}.</p>`,
  ex: [['Dette er mannen min.', 'To je můj manžel.'], ['Hvor er telefonen min?', 'Kde je můj telefon?'], ['Huset vårt er gult.', 'Náš dům je žlutý.'],
    ['Er dette jakka di?', 'Je to tvoje bunda?'], ['Barna mine heter Ella og Jonas.', 'Moje děti se jmenují Ella a Jonas.'], ['Hun besøker foreldrene sine.', 'Navštěvuje své rodiče.'],
    ['Jeg liker kjæresten hennes.', 'Mám ráda jejího přítele.'], ['Bilen til Ola er rød.', 'Olovo auto je červené.']],
  mistakes: [['min hus', 'mitt hus / huset mitt', 'Hus je et → mitt.'], ['huset min', 'huset mitt', 'I za slovem se řídí rodem.'],
    ['Kari ringer mora hennes.', 'Kari ringer mora si.', 'Svoje vlastní máma → si.'], ['Per og broren sin kommer.', 'Per og broren hans kommer.', 'sin nesmí být v podmětu.']],
  quiz: [['Dette er ___ hus.', 'mitt', ['min', 'mine'], 'To je můj dům.', 'et hus → mitt.'],
    ['Hvor er nøklene ___ ?', 'mine', ['min', 'mitt'], 'Kde jsou moje klíče?', 'Množné → mine.'],
    ['Er det boka ___ ?', 'di', ['ditt', 'dine'], 'Je to tvoje kniha?', 'ei bok → di.'],
    ['Per vasker bilen ___ . (svoje auto)', 'sin', ['hans', 'han'], 'Per myje svoje auto.', 'Patří podmětu → sin.'],
    ['Kari liker ikke bilen ___ . (auto jiného muže)', 'hans', ['sin', 'si'], 'Kari se nelíbí jeho auto.', 'Patří někomu jinému → hans.'],
    ['Huset ___ er gammelt.', 'vårt', ['vår', 'våre'], 'Náš dům je starý.', 'et hus → vårt.'],
    ['Hun ringer mora ___ .', 'si', ['sin', 'hennes'], 'Volá své mámě.', 'ei mor → si.'],
    ['Er dette ___ sko?', 'dine', ['din', 'ditt'], 'Jsou to tvoje boty?', 'Množné → dine.']],
  drills: [['#gram/pron', '👤 Cvičení zájmena']]
},
{
  id: 'tall', lv: 'A1', icon: '🕒', title: 'Čísla, čas a datum', desc: 'halv fire, kvart over, 17. mai.',
  html: `
  <h4>Čísla</h4>
  <table><tr><td>1 {en/ett}</td><td>2 {to}</td><td>3 {tre}</td><td>4 {fire}</td><td>5 {fem}</td></tr>
  <tr><td>6 {seks}</td><td>7 {sju / syv}</td><td>8 {åtte}</td><td>9 {ni}</td><td>10 {ti}</td></tr>
  <tr><td>11 {elleve}</td><td>12 {tolv}</td><td>13 {tretten}</td><td>14 {fjorten}</td><td>20 {tjue}</td></tr>
  <tr><td>21 {tjueen}</td><td>30 {tretti}</td><td>40 {førti}</td><td>100 {hundre}</td><td>1000 {tusen}</td></tr></table>
  <p>💬 Starší lidé říkají i {enogtjue} (jedna a dvacet), podobně jako česky „jednadvacet“.</p>
  <h4>Kolik je hodin? {Hva er klokka?}</h4>
  <table><tr><td>3:00</td><td>{Klokka er tre.}</td></tr>
  <tr><td>3:10</td><td>{ti over tre}</td></tr>
  <tr><td>3:15</td><td>{kvart over tre}</td></tr>
  <tr><td>3:25</td><td>{fem på halv fire}</td></tr>
  <tr><td>3:30</td><td>{halv fire} (jako české „půl čtvrté“!)</td></tr>
  <tr><td>3:35</td><td>{fem over halv fire}</td></tr>
  <tr><td>3:45</td><td>{kvart på fire}</td></tr>
  <tr><td>3:50</td><td>{ti på fire}</td></tr></table>
  <p>{over} = po, {på} = za / do. V úředních časech: {klokka 15.30} = {femten tretti}.</p>
  <h4>Řadové číslovky a datum</h4>
  <p>{første} (1.), {andre} (2.), {tredje} (3.), {fjerde} (4.), {femte} (5.), {sjette} (6.), {sjuende} (7.), {åttende} (8.), {niende} (9.), {tiende} (10.), {tjuende} (20.)</p>
  <p>{Det er syttende mai.} – Je 17. května. · {den første januar} – 1. ledna. Měsíce a dny se píšou s malým písmenem: {mandag}, {mai}.</p>
  <p>Roky: {1995 – nittennittifem}, {2026 – tjuetjueseks} nebo {totusenogtjueseks}.</p>
  <h4>Ceny a desetinná čísla</h4>
  <p>{49,90 kr – førtini nitti}. {to og en halv} (2,5) · {en halv time} (půl hodiny) · {halvannen time} (hodina a půl).</p>`,
  ex: [['Hva er klokka? – Den er halv ni.', 'Kolik je hodin? – Je půl deváté.'], ['Toget går kvart over sju.', 'Vlak jede ve čtvrt na osm.'], ['Vi møtes klokka fem på halv tre.', 'Sejdeme se ve 14:25.'],
    ['Jeg er født den tredje mars.', 'Narodila jsem se třetího března.'], ['Det koster hundre og femti kroner.', 'Stojí to sto padesát korun.'], ['Butikken stenger klokka ti.', 'Obchod zavírá v deset.'],
    ['Jeg har bodd her i halvannet år.', 'Bydlím tu rok a půl.']],
  mistakes: [['halv fire = 4:30', 'halv fire = 3:30', 'Stejně jako česky: půl čtvrté.'], ['Mandag', 'mandag', 'Dny a měsíce malým písmenem.'],
    ['kvart før fire', 'kvart på fire', '„Za čtvrt“ = kvart på.']],
  quiz: [['3:30 = ___', 'halv fire', ['halv tre', 'tre og halv'], 'půl čtvrté', 'halv + následující hodina.'],
    ['7:15 = ___', 'kvart over sju', ['kvart på sju', 'kvart over åtte'], 'čtvrt na osm', 'over = po.'],
    ['8:45 = ___', 'kvart på ni', ['kvart over åtte', 'kvart på åtte'], 'tři čtvrtě na devět', 'på = za / do.'],
    ['10:25 = ___', 'fem på halv elleve', ['fem over halv elleve', 'fem på halv ti'], '10:25', '5 minut do půl jedenácté.'],
    ['17. mai = den ___ mai', 'syttende', ['sytten', 'syttiende'], '17. května', 'Řadová číslovka.'],
    ['21 = ___', 'tjueen', ['tolvogti', 'totjue'], '21', 'Moderní tvar tjueen.'],
    ['1,5 time = ___ time', 'halvannen', ['halv to', 'en halv'], 'hodina a půl', 'halvannen = jeden a půl.']],
  drills: [['#tall', '🔢 Čísla a čas']]
},
{
  id: 'imperativ', lv: 'A1', icon: '👉', title: 'Rozkazovací způsob', desc: 'Kom! Vent! Ikke glem!',
  html: `
  <p>Rozkaz vytvoříš snadno: vezmi infinitiv a <b>uber koncové -e</b>.</p>
  <table><tr><th>Infinitiv</th><th>Rozkaz</th><th>Česky</th></tr>
  <tr><td>{å komme}</td><td>{Kom!}</td><td>Pojď!</td></tr>
  <tr><td>{å vente}</td><td>{Vent!}</td><td>Počkej!</td></tr>
  <tr><td>{å glemme}</td><td>{Glem det!}</td><td>Zapomeň na to!</td></tr>
  <tr><td>{å spise}</td><td>{Spis!}</td><td>Jez!</td></tr>
  <tr><td>{å gå}</td><td>{Gå!}</td><td>Jdi! (končí na samohlásku, beze změny)</td></tr>
  <tr><td>{å være}</td><td>{Vær stille!}</td><td>Buď zticha!</td></tr></table>
  <p>Rozkaz je stejný pro jednoho i více lidí: {Kom inn!} = Pojď dál! i Pojďte dál!</p>
  <p>⚠️ Když by bez -e vznikla nevyslovitelná skupina souhlásek, -e zůstane: {Åpne døra!} (Otevři dveře!), {Sykle forsiktig!} (Jezdi opatrně!).</p>
  <h4>Zápor: Ikke …</h4>
  <p>{Ikke glem nøklene!} – Nezapomeň klíče! · {Ikke gjør det!} – Nedělej to! · {Ikke vær redd.} – Neboj se.</p>
  <h4>Zdvořile</h4>
  <ul><li>{Vær så snill og …} / {…, er du snill.} = prosím: {Vent litt, er du snill.}</li>
  <li>Otázkou: {Kan du lukke vinduet?} – Můžeš zavřít okno?</li>
  <li>Změkčení: {Bare kom inn!} (Klidně pojď dál!), {Ta gjerne en kake.} (Vezmi si klidně koláč.), {Kom da!} (No tak, pojď!)</li></ul>`,
  ex: [['Kom inn!', 'Pojď dál!'], ['Snakk saktere, er du snill.', 'Mluv pomaleji, prosím.'], ['Ikke glem lua!', 'Nezapomeň čepici!'],
    ['Ha det bra!', 'Měj se hezky!'], ['Ta det rolig.', 'V klidu.'], ['Hør her!', 'Poslouchej!'], ['Åpne vinduet, er du snill.', 'Otevři okno, prosím.'], ['Bare sett deg!', 'Klidně se posaď!']],
  mistakes: [['Ikke glemmer!', 'Ikke glem!', 'Rozkaz je bez -r.'], ['Åpn døra!', 'Åpne døra!', 'Po skupině souhlásek -e zůstane.']],
  quiz: [['å vente → ___ !', 'Vent', ['Vente', 'Venter'], 'Počkej!', 'Bez -e.'],
    ['å komme → ___ hit!', 'Kom', ['Komm', 'Kommer'], 'Pojď sem!', 'mm se na konci zjednoduší.'],
    ['___ redd!', 'Ikke vær', ['Vær ikke', 'Ikke er'], 'Neboj se!', 'Zápor rozkazu: Ikke + rozkaz.'],
    ['å åpne → ___ døra!', 'Åpne', ['Åpn', 'Åpner'], 'Otevři dveře!', 'Skupina pn → -e zůstane.'],
    ['å gå → ___ hjem!', 'Gå', ['Gåe', 'Går'], 'Jdi domů!', 'Končí na samohlásku → beze změny.'],
    ['Vent litt, er du ___ .', 'snill', ['snilt', 'god'], 'Počkej chvilku, prosím.', 'er du snill = prosím.']],
  drills: []
},

/* ------------------------------------------------ A2 ------------------------------------------------ */
{
  id: 'modal', lv: 'A2', icon: '🔧', title: 'Způsobová slovesa', desc: 'kan, vil, må, skal, bør – a past „må ikke“.',
  html: `
  <p>Po způsobovém slovese jde infinitiv <b>bez å</b>. Způsobová slovesa nemají v přítomném čase -r.</p>
  <table><tr><th>Přítomný</th><th>Minulý</th><th>Význam</th><th>Příklad</th></tr>
  <tr><td>{kan}</td><td>{kunne}</td><td>můžu, umím</td><td>{Jeg kan snakke norsk.}</td></tr>
  <tr><td>{vil}</td><td>{ville}</td><td>chci</td><td>{Jeg vil reise til Tromsø.}</td></tr>
  <tr><td>{må}</td><td>{måtte}</td><td>musím</td><td>{Jeg må jobbe i morgen.}</td></tr>
  <tr><td>{skal}</td><td>{skulle}</td><td>budu, mám v plánu, mám (povinnost)</td><td>{Vi skal flytte i juni.}</td></tr>
  <tr><td>{bør}</td><td>{burde}</td><td>měl/a bych</td><td>{Du bør sove mer.}</td></tr>
  <tr><td>{får (lov til å)}</td><td>{fikk}</td><td>smím</td><td>{Får jeg låne pennen din?}</td></tr></table>
  <h4>⚠️ Dvě velké pasti</h4>
  <ul><li><b>vil = chci</b>, ne budoucnost jako anglické „will“. {Jeg vil spise.} = Chci jíst.</li>
  <li><b>må ikke = nesmíš</b>, ne „nemusíš“! {Du må ikke røyke her.} = Tady nesmíš kouřit. „Nemusíš“ se řekne {Du trenger ikke (å) …}: {Du trenger ikke å komme.} – Nemusíš chodit.</li></ul>
  <h4>Pohybové sloveso se vynechá</h4>
  <p>Po způsobovém slovese se „jít, jet“ často vůbec neřekne: {Jeg skal til Bergen.} (Jedu do Bergenu.) · {Jeg må hjem nå.} (Musím domů.) · {Vil du på kino?} (Chceš jít do kina?)</p>
  <h4>Zdvořilé tvary</h4>
  <p>{Kan jeg få …?} (Můžu dostat…?) · {Jeg vil gjerne ha …} (Rád/a bych…) · {Kunne du hjelpe meg?} (Mohl/a bys mi pomoct?) · {Skal vi gå?} (Půjdeme?)</p>`,
  ex: [['Kan jeg få regningen?', 'Můžu dostat účet?'], ['Jeg vil gjerne ha en kaffe.', 'Dala bych si kávu.'], ['Du må ikke parkere her.', 'Tady nesmíš parkovat.'],
    ['Du trenger ikke å betale.', 'Nemusíš platit.'], ['Vi skal på hytta i helga.', 'O víkendu jedeme na chatu.'], ['Jeg kunne ikke sove i natt.', 'V noci jsem nemohla spát.'],
    ['Du burde ringe mora di.', 'Měla bys zavolat mámě.'], ['Skal vi ta en pause?', 'Dáme si pauzu?'], ['Jeg måtte jobbe hele helga.', 'Musela jsem pracovat celý víkend.']],
  mistakes: [['Jeg kan å svømme.', 'Jeg kan svømme.', 'Po způsobovém slovese bez å.'], ['Du må ikke komme. (= nemusíš)', 'Du trenger ikke å komme.', 'må ikke = nesmíš.'],
    ['Jeg vil komme i morgen. (= přijdu)', 'Jeg kommer i morgen.', 'vil = chci, ne budoucnost.']],
  quiz: [['Jeg kan ___ norsk.', 'snakke', ['å snakke', 'snakker'], 'Umím mluvit norsky.', 'Po kan infinitiv bez å.'],
    ['Du ___ røyke her. (nesmíš)', 'må ikke', ['trenger ikke', 'vil ikke'], 'Tady nesmíš kouřit.', 'må ikke = nesmíš.'],
    ['Du ___ å komme. (nemusíš)', 'trenger ikke', ['må ikke', 'skal ikke'], 'Nemusíš chodit.', 'trenger ikke = nemusíš.'],
    ['___ jeg få et glass vann?', 'Kan', ['Vil', 'Må'], 'Můžu dostat sklenici vody?', 'Zdvořilá prosba: Kan jeg få…'],
    ['I går ___ jeg jobbe sent.', 'måtte', ['må', 'måttet'], 'Včera jsem musela pracovat dlouho.', 'Minulý čas: måtte.'],
    ['Jeg ___ til Oslo i morgen.', 'skal', ['vil å', 'kan å'], 'Zítra jedu do Osla.', 'Plán: skal, pohybové sloveso vypadne.'],
    ['Du ___ sove mer. (měla bys)', 'bør', ['må ikke', 'vil'], 'Měla bys víc spát.', 'bør = měl/a bys.']],
  drills: []
},
{
  id: 'futur', lv: 'A2', icon: '🔮', title: 'Budoucí čas', desc: 'skal, kommer til å a přítomný čas.',
  html: `
  <p>Norština nemá jeden budoucí čas. Má tři způsoby a každý znamená něco trochu jiného.</p>
  <table><tr><th>Tvar</th><th>Kdy</th><th>Příklad</th></tr>
  <tr><td><b>skal</b> + infinitiv</td><td>plán, dohoda, úmysl</td><td>{Jeg skal besøke mormor i helga.}</td></tr>
  <tr><td><b>kommer til å</b> + infinitiv</td><td>předpověď, co se asi stane</td><td>{Det kommer til å regne.}</td></tr>
  <tr><td><b>přítomný čas</b> + časový údaj</td><td>běžná řeč, jízdní řády</td><td>{Jeg kommer i morgen.} · {Toget går klokka sju.}</td></tr>
  <tr><td><b>vil</b> + infinitiv</td><td>formální psaný jazyk (zprávy, předpověď počasí)</td><td>{Det vil bli kaldt i natt.}</td></tr></table>
  <p>💡 Rozdíl skal × kommer til å: {Jeg skal bli lege.} = Chci být doktorka (plán). {Du kommer til å bli en god lege.} = Budeš dobrá doktorka (odhad).</p>
  <h4>Budoucí časové výrazy</h4>
  <p>{i morgen} (zítra), {i overmorgen} (pozítří), {neste uke} (příští týden), {om en time} (za hodinu), {om to uker} (za dva týdny), {snart} (brzy), {senere} (později), {i kveld} (dnes večer).</p>`,
  ex: [['Hva skal du gjøre i helga?', 'Co budeš dělat o víkendu?'], ['Vi skal gifte oss neste sommer.', 'Příští léto se budeme brát.'], ['Det kommer til å gå bra.', 'Dobře to dopadne.'],
    ['Han kommer til å bli sint.', 'Bude naštvaný.'], ['Jeg ringer deg i kveld.', 'Zavolám ti večer.'], ['Bussen kommer om fem minutter.', 'Autobus přijede za pět minut.'], ['I morgen vil det bli sol på Østlandet.', 'Zítra bude na východě Norska slunečno.']],
  mistakes: [['Jeg vil reise i morgen. (= pojedu)', 'Jeg skal reise i morgen.', 'Plán = skal, vil = chci.'], ['Det kommer til regne.', 'Det kommer til å regne.', 'kommer til å – nezapomeň å.'],
    ['i en time (= za hodinu)', 'om en time', 'Za (v budoucnu) = om.']],
  quiz: [['Vi ___ flytte i august. (plán)', 'skal', ['kommer', 'vil'], 'V srpnu se budeme stěhovat.', 'Plán: skal.'],
    ['Se på skyene! Det ___ å regne.', 'kommer til', ['skal til', 'vil til'], 'Podívej na mraky! Bude pršet.', 'Předpověď: kommer til å.'],
    ['Jeg ringer deg ___ en time.', 'om', ['i', 'på'], 'Zavolám ti za hodinu.', 'Za hodinu = om en time.'],
    ['Hva ___ du gjøre i kveld?', 'skal', ['vil å', 'kommer'], 'Co budeš dělat večer?', 'Plány: skal.'],
    ['Du kommer til ___ like det.', 'å', ['og', 'at'], 'Bude se ti to líbit.', 'kommer til å + infinitiv.'],
    ['Toget ___ klokka åtte i morgen.', 'går', ['skal gå å', 'vil gå å'], 'Vlak jede zítra v osm.', 'Jízdní řád: přítomný čas.']],
  drills: []
},
{
  id: 'perfektum', lv: 'A2', icon: '✅', title: 'Perfektum a předminulý čas', desc: 'har vært, har bodd, hadde gått.',
  html: `
  <p><b>Perfektum = har + příčestí.</b> Čeština tenhle čas nemá, takže je to pro Čechy nejzáludnější část slovesa.</p>
  <h4>Kdy perfektum?</h4>
  <ul><li><b>Zkušenost</b>, bez konkrétního času: {Jeg har vært i Tromsø.} – Byla jsem (někdy) v Tromsø. {Har du sett nordlys?} – Viděla jsi (už někdy) polární záři?</li>
  <li><b>Děj trvá dodnes</b>, čeština tu má přítomný čas: {Jeg har bodd her i tre år.} – Bydlím tu tři roky. {Vi har kjent hverandre lenge.} – Známe se dlouho.</li>
  <li><b>Výsledek je důležitý teď</b>: {Jeg har mistet nøkkelen.} – Ztratila jsem klíč (a teď ho nemám). {Har du spist?} – Už jsi jedla?</li></ul>
  <h4>Kdy minulý čas?</h4>
  <p>Když je řečeno nebo jasné, <b>kdy</b>: {Jeg var i Tromsø i fjor.} · {Da jeg var liten, bodde vi i Brno.} · {Hva gjorde du i går?}</p>
  <table><tr><th>Perfektum</th><th>Minulý čas</th></tr>
  <tr><td>{Jeg har lest boka.}</td><td>{Jeg leste boka i sommer.}</td></tr>
  <tr><td>{Har du vært i Bergen?}</td><td>{Når var du i Bergen?}</td></tr>
  <tr><td>{Hun har jobbet her siden 2020.}</td><td>{Hun jobbet her fra 2018 til 2020.}</td></tr></table>
  <h4>er + příčestí u pohybových sloves</h4>
  <p>U sloves pohybu a změny je možné i {er}: {Han er reist.} = {Han har reist.} (Odjel.) · {Hun er blitt syk.} (Onemocněla.) Oba tvary jsou správně.</p>
  <h4>Předminulý čas: hadde + příčestí</h4>
  <p>Něco se stalo <b>ještě před</b> jiným minulým dějem: {Da jeg kom til stasjonen, hadde toget gått.} – Když jsem přišla na nádraží, vlak už odjel. {Hun hadde aldri sett snø før.} – Nikdy předtím neviděla sníh.</p>
  <p>💡 Příčestí najdeš v tabulce sloves ve 3. sloupci: {spist}, {vært}, {gått}, {sett}, {gjort}.</p>`,
  ex: [['Jeg har aldri vært i Nord-Norge.', 'Nikdy jsem nebyla na severu Norska.'], ['Hvor lenge har du bodd i Norge?', 'Jak dlouho bydlíš v Norsku?'], ['Har du spist frokost?', 'Už jsi snídala?'],
    ['Vi har kjøpt hus!', 'Koupili jsme dům!'], ['Hun har lært norsk i ett år.', 'Učí se norsky rok.'], ['Jeg har glemt passordet.', 'Zapomněla jsem heslo.'],
    ['Da vi kom, hadde filmen begynt.', 'Když jsme přišli, film už začal.'], ['Toget er gått.', 'Vlak ujel.'], ['Det har snødd hele natta.', 'Celou noc sněžilo.']],
  mistakes: [['Jeg bor her i tre år.', 'Jeg har bodd her i tre år.', 'Trvá dodnes → perfektum.'], ['Jeg har vært der i 2019.', 'Jeg var der i 2019.', 'Konkrétní čas → minulý čas.'],
    ['Jeg har ser', 'Jeg har sett', 'Po har příčestí.']],
  quiz: [['Jeg ___ i Norge i fem år. (bydlím dodnes)', 'har bodd', ['bodde', 'bor'], 'Bydlím v Norsku pět let.', 'Trvá dodnes → perfektum.'],
    ['Jeg ___ i Bergen i fjor.', 'var', ['har vært', 'er'], 'Loni jsem byla v Bergenu.', 'i fjor → minulý čas.'],
    ['___ du sett filmen?', 'Har', ['Er', 'Hadde du'], 'Viděla jsi ten film?', 'Zkušenost → perfektum.'],
    ['Jeg har ___ nøkkelen. (ztratit)', 'mistet', ['miste', 'mister'], 'Ztratila jsem klíč.', 'Příčestí: mistet.'],
    ['Da jeg kom, ___ de spist.', 'hadde', ['har', 'var'], 'Když jsem přišla, už měli snědeno.', 'Dříve než jiný minulý děj → hadde.'],
    ['Har du ___ i Tromsø?', 'vært', ['var', 'være'], 'Byla jsi v Tromsø?', 'være – var – vært.'],
    ['Hun har ___ hjem.', 'gått', ['gikk', 'gå'], 'Šla domů.', 'gå – gikk – gått.']],
  drills: [['#verbs', '🔁 Slovesné tvary']]
},
{
  id: 'grad', lv: 'A2', icon: '📊', title: 'Stupňování', desc: 'større enn, den største, like … som.',
  html: `
  <p>Pravidelně přidáš <b>-ere</b> (2. stupeň) a <b>-est</b> (3. stupeň).</p>
  <table><tr><td>{billig – billigere – billigst}</td><td>levný</td></tr>
  <tr><td>{varm – varmere – varmest}</td><td>teplý</td></tr>
  <tr><td>{morsom – morsommere – morsomst}</td><td>zábavný (-som zdvojí m)</td></tr>
  <tr><td>{vakker – vakrere – vakrest}</td><td>krásný (-er: e vypadne)</td></tr>
  <tr><td>{enkel – enklere – enklest}</td><td>jednoduchý</td></tr></table>
  <p>Přídavná jména na -ig a -som mají v 3. stupni jen {-st}: {billigst}, {morsomst}.</p>
  <h4>Nepravidelné, naučit nazpaměť</h4>
  <table><tr><td>{god – bedre – best}</td><td>dobrý</td><td>{dårlig – verre – verst}</td><td>špatný</td></tr>
  <tr><td>{stor – større – størst}</td><td>velký</td><td>{liten – mindre – minst}</td><td>malý</td></tr>
  <tr><td>{gammel – eldre – eldst}</td><td>starý</td><td>{ung – yngre – yngst}</td><td>mladý</td></tr>
  <tr><td>{lang – lengre – lengst}</td><td>dlouhý</td><td>{tung – tyngre – tyngst}</td><td>těžký</td></tr>
  <tr><td>{mange – flere – flest}</td><td>mnoho (kusů)</td><td>{mye – mer – mest}</td><td>hodně</td></tr></table>
  <h4>Dlouhá slova: mer / mest</h4>
  <p>{interessant – mer interessant – mest interessant}, {spennende – mer spennende – mest spennende}, {kjent – mer kjent – mest kjent}.</p>
  <h4>Srovnávání</h4>
  <ul><li><b>než = enn</b>: {Oslo er større enn Bergen.}</li>
  <li><b>stejně … jako = like … som</b>: {Hun er like høy som meg.}</li>
  <li><b>ne tak … jako = ikke så … som</b>: {Det er ikke så kaldt som i går.}</li>
  <li><b>čím … tím = jo … jo / desto</b>: {Jo mer du øver, jo bedre blir du.}</li></ul>
  <h4>Určitý tvar 3. stupně</h4>
  <p>S dvojitým členem a -e: {den største byen} (největší město), {det beste huset}, {de fineste dagene}. Samostatně: {Hun er best.} – Je nejlepší.</p>`,
  ex: [['Norge er større enn Tsjekkia.', 'Norsko je větší než Česko.'], ['Det er den beste kaffen i byen.', 'To je nejlepší káva ve městě.'], ['Broren min er eldre enn meg.', 'Můj bratr je starší než já.'],
    ['Det blir kaldere i morgen.', 'Zítra bude chladněji.'], ['Norsk er ikke så vanskelig som tysk.', 'Norština není tak těžká jako němčina.'], ['Jo mer jeg lærer, jo mer forstår jeg.', 'Čím víc se učím, tím víc rozumím.'],
    ['Hvilken film var mest spennende?', 'Který film byl nejnapínavější?'], ['Flere og flere lærer norsk.', 'Čím dál víc lidí se učí norsky.']],
  mistakes: [['godere', 'bedre', 'god je nepravidelné.'], ['større som', 'større enn', 'Než = enn.'], ['den største by', 'den største byen', 'Dvojitý člen.'],
    ['interessantere', 'mer interessant', 'Dlouhá slova: mer.']],
  quiz: [['Oslo er større ___ Bergen.', 'enn', ['som', 'enn som'], 'Oslo je větší než Bergen.', 'Než = enn.'],
    ['god → ___', 'bedre', ['godere', 'mer god'], 'lepší', 'Nepravidelné: god – bedre – best.'],
    ['Hun er like gammel ___ meg.', 'som', ['enn', 'så'], 'Je stejně stará jako já.', 'like … som.'],
    ['Det er den ___ byen i Norge. (velký)', 'største', ['størst', 'stor'], 'Je to největší město v Norsku.', 'Určitý tvar: største.'],
    ['Filmen var ___ enn boka. (zajímavý)', 'mer interessant', ['interessantere', 'mest interessant'], 'Film byl zajímavější než kniha.', 'Dlouhé slovo: mer.'],
    ['liten → ___', 'mindre', ['litere', 'minst'], 'menší', 'liten – mindre – minst.'],
    ['Jo mer du øver, ___ bedre blir du.', 'jo', ['så', 'enn'], 'Čím víc cvičíš, tím jsi lepší.', 'jo … jo.']],
  drills: []
},
{
  id: 'refleksiv', lv: 'A2', icon: '🪞', title: 'Zvratná slovesa', desc: 'meg, deg, seg – a kdy „se“ není.',
  html: `
  <p>Česká „se/si“ se v norštině mění podle osoby:</p>
  <table><tr><td>{jeg setter meg}</td><td>sedám si</td><td>{vi setter oss}</td><td>sedáme si</td></tr>
  <tr><td>{du setter deg}</td><td>sedáš si</td><td>{dere setter dere}</td><td>sedáte si</td></tr>
  <tr><td>{han / hun setter seg}</td><td>sedá si</td><td>{de setter seg}</td><td>sedají si</td></tr></table>
  <h4>Častá zvratná slovesa</h4>
  <table><tr><td>{å glede seg (til)}</td><td>těšit se (na)</td><td>{å kose seg}</td><td>užívat si pohodu</td></tr>
  <tr><td>{å legge seg}</td><td>jít spát, lehnout si</td><td>{å føle seg}</td><td>cítit se</td></tr>
  <tr><td>{å skynde seg}</td><td>pospíchat</td><td>{å gifte seg}</td><td>vzít se</td></tr>
  <tr><td>{å kle på seg}</td><td>obléknout se</td><td>{å forelske seg}</td><td>zamilovat se</td></tr>
  <tr><td>{å bestemme seg}</td><td>rozhodnout se</td><td>{å gå seg vill}</td><td>zabloudit</td></tr></table>
  <h4>⚠️ V češtině zvratné, v norštině ne</h4>
  <p>{å le} (smát se), {å smile} (usmívat se), {å håpe} (doufat), {å spørre} (zeptat se), {å huske} (pamatovat si), {å bli} (stát se), {å møtes} (potkat se), {å synes} (zdát se, myslet si).</p>
  <p>{Hun ler.} – Směje se. · {Jeg husker det.} – Pamatuju si to.</p>
  <h4>seg selv = sám sebe</h4>
  <p>{Han snakker med seg selv.} – Mluví sám se sebou. {Ta vare på deg selv!} – Dávej na sebe pozor!</p>`,
  ex: [['Jeg gleder meg til sommeren!', 'Těším se na léto!'], ['Kos deg!', 'Užij si to!'], ['Vi må skynde oss.', 'Musíme si pospíšit.'],
    ['Hvordan føler du deg?', 'Jak se cítíš?'], ['De giftet seg i fjor.', 'Loni se vzali.'], ['Sett deg, er du snill.', 'Posaď se, prosím.'],
    ['Jeg la meg sent i går.', 'Včera jsem šla spát pozdě.'], ['Hun smiler alltid.', 'Pořád se usmívá.'], ['Har du bestemt deg?', 'Rozhodla ses?']],
  mistakes: [['Jeg gleder seg.', 'Jeg gleder meg.', 'Zájmeno se mění podle osoby.'], ['Hun ler seg.', 'Hun ler.', 'å le není zvratné.'],
    ['Vi setter seg.', 'Vi setter oss.', 'vi → oss.']],
  quiz: [['Jeg gleder ___ til ferien.', 'meg', ['seg', 'deg'], 'Těším se na prázdniny.', 'jeg → meg.'],
    ['Vi må skynde ___ .', 'oss', ['seg', 'vi'], 'Musíme si pospíšit.', 'vi → oss.'],
    ['Hvordan føler du ___ ?', 'deg', ['seg', 'meg'], 'Jak se cítíš?', 'du → deg.'],
    ['De giftet ___ i mai.', 'seg', ['dem', 'oss'], 'Vzali se v květnu.', 'de → seg.'],
    ['Hun ___ . (směje se)', 'ler', ['ler seg', 'leer seg'], 'Směje se.', 'å le není zvratné.'],
    ['Sett ___ ! (vy)', 'dere', ['seg', 'dem'], 'Posaďte se!', 'dere → dere.']],
  drills: []
},
{
  id: 'sted', lv: 'A2', icon: '📍', title: 'Předložky místa a směru', desc: 'i, på, til, hos, ved – a hjemme × hjem.',
  html: `
  <h4>i × på</h4>
  <p>Obě znamenají „v / na“. Pravidla nejsou stoprocentní, ale pomůžou:</p>
  <ul><li><b>i</b>: země, města, uzavřené prostory, uvnitř něčeho: {i Norge}, {i Oslo}, {i stua}, {i bilen}, {i skapet}</li>
  <li><b>på</b>: povrch, instituce, akce, menší místa a ostrovy: {på bordet}, {på jobb}, {på skolen}, {på kino}, {på butikken}, {på hytta}, {på Hamar}, {på Svalbard}</li></ul>
  <p>Místnosti jsou zrádné: {på kjøkkenet}, {på badet}, {på soverommet}, ale {i stua}, {i gangen}. Uč se je jako celek.</p>
  <h4>Další předložky</h4>
  <table><tr><td>{til}</td><td>do, k (směr)</td><td>{Jeg reiser til Bergen.}</td></tr>
  <tr><td>{fra}</td><td>z, od</td><td>{Jeg kommer fra Tsjekkia.}</td></tr>
  <tr><td>{hos}</td><td>u (někoho)</td><td>{hos legen}, {hos meg}, {hos frisøren}</td></tr>
  <tr><td>{ved}</td><td>u, vedle, na (u vody)</td><td>{ved sjøen}, {ved vinduet}</td></tr>
  <tr><td>{ved siden av}</td><td>vedle</td><td>{Banken er ved siden av posten.}</td></tr>
  <tr><td>{mellom}</td><td>mezi</td><td>{mellom Oslo og Bergen}</td></tr>
  <tr><td>{foran / bak}</td><td>před / za</td><td>{foran huset}, {bak døra}</td></tr>
  <tr><td>{over / under}</td><td>nad / pod</td><td>{over sofaen}, {under senga}</td></tr>
  <tr><td>{gjennom}</td><td>skrz</td><td>{gjennom skogen}</td></tr>
  <tr><td>{langs}</td><td>podél</td><td>{langs elva}</td></tr>
  <tr><td>{rundt}</td><td>kolem</td><td>{rundt bordet}</td></tr></table>
  <h4>Kde × kam: hjemme / hjem</h4>
  <p>Jako české „doma / domů“ má norština dvojice pro <b>místo</b> a <b>směr</b>:</p>
  <table><tr><th>Kde (místo)</th><th>Kam (směr)</th></tr>
  <tr><td>{hjemme} (doma)</td><td>{hjem} (domů)</td></tr>
  <tr><td>{ute} (venku)</td><td>{ut} (ven)</td></tr>
  <tr><td>{inne} (uvnitř)</td><td>{inn} (dovnitř)</td></tr>
  <tr><td>{oppe} (nahoře)</td><td>{opp} (nahoru)</td></tr>
  <tr><td>{nede} (dole)</td><td>{ned} (dolů)</td></tr>
  <tr><td>{borte} (pryč, tam)</td><td>{bort} (pryč)</td></tr></table>
  <p>{Jeg er hjemme.} × {Jeg går hjem.} · {Barna er ute.} × {Barna går ut.}</p>`,
  ex: [['Jeg jobber på et sykehus i Trondheim.', 'Pracuju v nemocnici v Trondheimu.'], ['Melken står i kjøleskapet.', 'Mléko je v lednici.'], ['Vi er på hytta.', 'Jsme na chatě.'],
    ['Jeg har time hos tannlegen.', 'Mám objednávku u zubaře.'], ['Hytta ligger ved et vann.', 'Chata leží u jezera.'], ['Katten sover under senga.', 'Kočka spí pod postelí.'],
    ['Kom inn!', 'Pojď dovnitř!'], ['Er du hjemme i kveld?', 'Jsi večer doma?'], ['Vi gikk en tur langs sjøen.', 'Šli jsme se projít podél moře.']],
  mistakes: [['Jeg går hjemme.', 'Jeg går hjem.', 'Směr = hjem.'], ['Jeg er hjem.', 'Jeg er hjemme.', 'Místo = hjemme.'],
    ['i jobb', 'på jobb', 'Práce: på.'], ['på legen', 'hos legen', 'U někoho: hos.']],
  quiz: [['Jeg bor ___ Norge.', 'i', ['på', 'til'], 'Bydlím v Norsku.', 'Země: i.'],
    ['Hun er ___ jobb.', 'på', ['i', 'hos'], 'Je v práci.', 'Práce: på.'],
    ['Jeg skal ___ legen.', 'til', ['på', 'i'], 'Jdu k lékaři.', 'Směr k někomu: til.'],
    ['Jeg har time ___ legen.', 'hos', ['på', 'ved'], 'Mám objednávku u lékaře.', 'U někoho: hos.'],
    ['Jeg er ___ nå. (doma)', 'hjemme', ['hjem', 'hjemmet'], 'Teď jsem doma.', 'Místo: hjemme.'],
    ['Barna går ___ . (ven)', 'ut', ['ute', 'uten'], 'Děti jdou ven.', 'Směr: ut.'],
    ['Vi lager mat ___ kjøkkenet.', 'på', ['i', 'ved'], 'Vaříme v kuchyni.', 'på kjøkkenet.'],
    ['Katten sover ___ sofaen. (pod)', 'under', ['over', 'mellom'], 'Kočka spí pod gaučem.', 'pod = under.']],
  drills: [['#gram/prep', '📍 Cvičení předložky']]
},
{
  id: 'tid', lv: 'A2', icon: '📅', title: 'Časové výrazy', desc: 'om, for … siden, i to år, på mandag.',
  html: `
  <table><tr><th>Česky</th><th>Norsky</th><th>Příklad</th></tr>
  <tr><td>za (v budoucnu)</td><td>{om}</td><td>{om en uke} – za týden</td></tr>
  <tr><td>před (dobou)</td><td>{for … siden}</td><td>{for tre år siden} – před třemi lety</td></tr>
  <tr><td>jak dlouho</td><td>{i}</td><td>{i to timer} – dvě hodiny</td></tr>
  <tr><td>od (bodu v čase)</td><td>{siden}</td><td>{siden mandag} – od pondělí</td></tr>
  <tr><td>do</td><td>{til}</td><td>{til fredag} – do pátku</td></tr>
  <tr><td>nejpozději do</td><td>{innen}</td><td>{innen fredag} – do pátku (nejpozději)</td></tr>
  <tr><td>v (den)</td><td>{på}</td><td>{på mandag} – v pondělí</td></tr>
  <tr><td>v (měsíc, rok)</td><td>{i}</td><td>{i mai}, {i 2020}</td></tr>
  <tr><td>o (svátky)</td><td>{i / til}</td><td>{i jula}, {til jul}, {i påska}</td></tr>
  <tr><td>po / před</td><td>{etter / før}</td><td>{etter jobben}, {før middag}</td></tr></table>
  <h4>Pravidelně × jednou</h4>
  <ul><li>{om sommeren} = v létě (každé léto) × {i sommer} = letos v létě × {i fjor sommer} = loni v létě</li>
  <li>{om morgenen} = ráno (obvykle) × {i morges} = dnes ráno × {i morgen} = zítra!</li>
  <li>{på mandager} = v pondělí (každé) × {på mandag} = v pondělí (to nejbližší) × {mandag} = v pondělí</li>
  <li>{i kveld} = dnes večer · {i natt} = dnes v noci / minulou noc · {i går kveld} = včera večer</li></ul>
  <h4>„Dlouho“ v záporu: på</h4>
  <p>{Jeg har ikke sett ham på lenge.} – Dlouho jsem ho neviděla. · {Vi har ikke vært der på to år.} – Nebyli jsme tam dva roky.</p>
  <h4>Jak často</h4>
  <p>{alltid} (vždy), {ofte} (často), {vanligvis} (obvykle), {noen ganger} (někdy), {sjelden} (zřídka), {aldri} (nikdy), {en gang i uka} (jednou týdně), {to ganger om dagen} (dvakrát denně), {hver dag} (každý den).</p>`,
  ex: [['Jeg kom til Norge for to år siden.', 'Do Norska jsem přišla před dvěma lety.'], ['Vi ses om en uke.', 'Uvidíme se za týden.'], ['Jeg har bodd her i to år.', 'Bydlím tu dva roky.'],
    ['Butikken er åpen til ni.', 'Obchod je otevřený do devíti.'], ['Om vinteren er det mørkt.', 'V zimě je tma.'], ['Hva gjorde du i morges?', 'Co jsi dělala dnes ráno?'],
    ['Søknaden må sendes innen fredag.', 'Přihlášku je třeba poslat do pátku.'], ['Jeg trener tre ganger i uka.', 'Trénuju třikrát týdně.'], ['Jeg har ikke spist på hele dagen.', 'Celý den jsem nejedla.']],
  mistakes: [['før to år', 'for to år siden', 'Před (dobou) = for … siden.'], ['i en uke (= za týden)', 'om en uke', 'Za = om.'],
    ['i morgen (= dnes ráno)', 'i morges', 'i morgen = zítra!']],
  quiz: [['Jeg kom hit ___ tre år siden.', 'for', ['før', 'i'], 'Přišla jsem sem před třemi lety.', 'for … siden.'],
    ['Vi ses ___ to dager.', 'om', ['i', 'på'], 'Uvidíme se za dva dny.', 'Za = om.'],
    ['Jeg har jobbet her ___ fem år.', 'i', ['om', 'på'], 'Pracuju tu pět let.', 'Doba trvání: i.'],
    ['Jeg har ikke sett henne ___ lenge.', 'på', ['i', 'om'], 'Dlouho jsem ji neviděla.', 'Zápor + doba: på.'],
    ['___ sommeren bader vi i sjøen. (každé léto)', 'Om', ['I', 'På'], 'V létě se koupeme v moři.', 'Pravidelně: om.'],
    ['Vi ses ___ fredag.', 'på', ['i', 'om'], 'Uvidíme se v pátek.', 'Dny: på.'],
    ['Jeg drakk kaffe i ___ . (dnes ráno)', 'morges', ['morgen', 'morgenen'], 'Dnes ráno jsem pila kávu.', 'i morges = dnes ráno.']],
  drills: [['#gram/prep', '📍 Cvičení předložky']]
},
{
  id: 'det', lv: 'A2', icon: '🌧️', title: '„Det“ jako podmět', desc: 'Det regner, det finnes, det er … som.',
  html: `
  <p>Norská věta musí mít podmět, i když česká věta podmět nemá. Pak nastoupí <b>det</b>:</p>
  <ul><li><b>Počasí</b>: {Det regner.} (Prší.) · {Det snør.} · {Det er kaldt.} · {Det blåser.} (Fouká.)</li>
  <li><b>Hodnocení</b>: {Det er fint her.} · {Det var hyggelig.} (Bylo to příjemné.) · {Det går bra.}</li>
  <li><b>Čas</b>: {Det er mandag.} · {Det er sent.}</li></ul>
  <h4>Je tu, existuje: det er / det finnes</h4>
  <p>{Det er mange turister i Bergen.} – V Bergenu je hodně turistů. · {Det finnes ikke dårlig vær.} – Neexistuje špatné počasí. · {Det står en mann ute.} – Venku stojí muž.</p>
  <p>💡 Norština nerada začíná větu neznámou věcí. Místo „En mann står ute“ řekne {Det står en mann ute}.</p>
  <h4>Zdůraznění: det er … som</h4>
  <p>{Det er Kari som har laget kaka.} – To Kari upekla ten dort. · {Det var i går det skjedde.} – Stalo se to včera.</p>
  <h4>det jako „to“ pro celou větu</h4>
  <p>{Jeg vet det.} (Já vím.) · {Jeg tror det.} (Myslím, že jo.) · {Det håper jeg.} (To doufám.) · {Det gjør jeg også.} (Já taky.)</p>`,
  ex: [['Det regner i Bergen igjen.', 'V Bergenu zase prší.'], ['Det er ingen her.', 'Nikdo tu není.'], ['Det var en gang en troll.', 'Byl jednou jeden troll.'],
    ['Det finnes mange fjorder i Norge.', 'V Norsku je mnoho fjordů.'], ['Det er lenge siden!', 'To je dávno!'], ['Det var hyggelig å treffe deg.', 'Moc ráda jsem tě poznala.'],
    ['Det er du som bestemmer.', 'Ty rozhoduješ.'], ['Jeg tror ikke det.', 'Myslím, že ne.']],
  mistakes: [['Er kaldt.', 'Det er kaldt.', 'Podmět musí být.'], ['Regner.', 'Det regner.', 'Počasí: det.'], ['Jeg vet.', 'Jeg vet det.', 'Norsky je potřeba „to“.']],
  quiz: [['___ snør i fjellet.', 'Det', ['Den', 'Han'], 'Na horách sněží.', 'Počasí: det.'],
    ['___ mange folk her.', 'Det er', ['Er', 'Den er'], 'Je tu hodně lidí.', 'Existence: det er.'],
    ['Det ___ ikke dårlig vær.', 'finnes', ['finner', 'fins seg'], 'Neexistuje špatné počasí.', 'finnes = existovat.'],
    ['Det er Ola ___ har gjort det.', 'som', ['at', 'hvem'], 'To Ola to udělal.', 'det er … som.'],
    ['Kommer han? – Jeg tror ___ .', 'det', ['den', 'så'], 'Přijde? – Myslím, že jo.', 'det = to.']],
  drills: []
},
{
  id: 'konj', lv: 'A2', icon: '🔗', title: 'Spojky', desc: 'og, men, fordi, når × da, hvis, selv om.',
  html: `
  <h4>Souřadicí spojky (slovosled se nemění)</h4>
  <p>{og} (a), {men} (ale), {eller} (nebo), {for} (neboť), {så} (takže). Po nich následuje normální hlavní věta.</p>
  <p>{Jeg er sulten, så jeg lager mat.} · {Jeg går ikke ut, for det regner.}</p>
  <h4>Podřadicí spojky (uvozují vedlejší větu)</h4>
  <table><tr><td>{at}</td><td>že</td><td>{Jeg vet at du har rett.}</td></tr>
  <tr><td>{fordi}</td><td>protože</td><td>{Jeg er glad fordi det er fredag.}</td></tr>
  <tr><td>{hvis / om}</td><td>jestli, když (podmínka)</td><td>{Hvis det regner, blir vi hjemme.}</td></tr>
  <tr><td>{når}</td><td>když (opakovaně / budoucnost)</td><td>{Når jeg kommer hjem, spiser jeg.}</td></tr>
  <tr><td>{da}</td><td>když (jednou v minulosti)</td><td>{Da jeg var liten, bodde vi i Brno.}</td></tr>
  <tr><td>{mens}</td><td>zatímco, mezitímco</td><td>{Hun leser mens han lager mat.}</td></tr>
  <tr><td>{før}</td><td>než, předtím než</td><td>{Vask hendene før du spiser.}</td></tr>
  <tr><td>{etter at}</td><td>poté co</td><td>{Etter at vi spiste, gikk vi en tur.}</td></tr>
  <tr><td>{selv om}</td><td>i když, přestože</td><td>{Vi går på tur selv om det regner.}</td></tr>
  <tr><td>{siden}</td><td>protože (známý důvod), od té doby co</td><td>{Siden du er her, kan du hjelpe meg.}</td></tr>
  <tr><td>{om}</td><td>jestli (otázka)</td><td>{Jeg lurer på om han kommer.}</td></tr>
  <tr><td>{så (at)}</td><td>aby, takže</td><td>{Snakk høyt så alle hører deg.}</td></tr></table>
  <h4>⚠️ když = når, nebo da?</h4>
  <p><b>da</b> jen pro <b>jednu událost v minulosti</b>. Všechno ostatní je <b>når</b>: přítomnost, budoucnost i opakování v minulosti.</p>
  <ul><li>{Da jeg flyttet til Norge, kunne jeg ikke norsk.} (jednou)</li>
  <li>{Når jeg var liten, badet vi hver sommer.} (opakovaně)</li>
  <li>{Når du kommer, skal vi spise.} (budoucnost)</li></ul>
  <p>A pozor: <b>hvis</b> = podmínka (jestli, kdyby), <b>når</b> = čas (až, když).</p>`,
  ex: [['Jeg lærer norsk fordi jeg vil bo i Norge.', 'Učím se norsky, protože chci bydlet v Norsku.'], ['Hvis du vil, kan vi gå på kino.', 'Jestli chceš, můžeme jít do kina.'], ['Da jeg kom hjem, sov barna.', 'Když jsem přišla domů, děti spaly.'],
    ['Ring meg når du er ferdig.', 'Zavolej mi, až budeš hotová.'], ['Han jobber selv om han er syk.', 'Pracuje, i když je nemocný.'], ['Jeg vet ikke om jeg har tid.', 'Nevím, jestli mám čas.'],
    ['Vi spiste mens vi så på TV.', 'Jedli jsme a u toho koukali na televizi.'], ['Jeg var trøtt, så jeg la meg tidlig.', 'Byla jsem unavená, tak jsem šla brzy spát.']],
  mistakes: [['Når jeg kom til Norge i 2020 …', 'Da jeg kom til Norge i 2020 …', 'Jedna událost v minulosti → da.'], ['Hvis jeg blir 30 …', 'Når jeg blir 30 …', 'To se určitě stane → když = når.'],
    ['Jeg vet ikke hvis han kommer.', 'Jeg vet ikke om han kommer.', 'Jestli (nepřímá otázka) = om.']],
  quiz: [['___ jeg var 10 år, flyttet vi.', 'Da', ['Når', 'Hvis'], 'Když mi bylo 10, přestěhovali jsme se.', 'Jednou v minulosti: da.'],
    ['___ det regner, tar jeg bussen.', 'Når', ['Da', 'At'], 'Když prší, jezdím autobusem.', 'Opakovaně: når.'],
    ['Jeg vet ikke ___ hun kommer.', 'om', ['hvis', 'at om'], 'Nevím, jestli přijde.', 'Nepřímá otázka: om.'],
    ['Vi går på tur ___ det er kaldt.', 'selv om', ['fordi', 'hvis'], 'Jdeme na výlet, i když je zima.', 'i když = selv om.'],
    ['Jeg blir hjemme ___ jeg er syk.', 'fordi', ['for at', 'selv om'], 'Zůstanu doma, protože jsem nemocná.', 'protože = fordi.'],
    ['Han sier ___ han er trøtt.', 'at', ['som', 'om'], 'Říká, že je unavený.', 'že = at.'],
    ['Vask hendene ___ du spiser.', 'før', ['etter', 'mens'], 'Umyj si ruce, než budeš jíst.', 'než = før.']],
  drills: []
},
{
  id: 'leddsetning', lv: 'A2', icon: '🧩', title: 'Slovosled ve vedlejší větě', desc: '…at han ikke kommer. Proč se „ikke“ stěhuje.',
  html: `
  <p>Ve vedlejší větě (po at, fordi, hvis, når, som, om…) platí jiný slovosled:</p>
  <ul><li><b>Žádná inverze</b>: podmět je vždy hned za spojkou.</li>
  <li><b>ikke a příslovce</b> ({aldri}, {alltid}, {ofte}, {bare}, {også}, {kanskje}) jdou <b>PŘED sloveso</b>.</li></ul>
  <table><tr><th>Hlavní věta</th><th>Vedlejší věta</th></tr>
  <tr><td>{Han kommer ikke.}</td><td>{… at han ikke kommer.}</td></tr>
  <tr><td>{Jeg har ikke tid.}</td><td>{… fordi jeg ikke har tid.}</td></tr>
  <tr><td>{Hun drikker aldri kaffe.}</td><td>{… selv om hun aldri drikker kaffe.}</td></tr>
  <tr><td>{Vi kan også komme.}</td><td>{… hvis vi også kan komme.}</td></tr></table>
  <p>Pomůcka: <b>S-I-V</b> = podmět (subjekt) – ikke – sloveso (verb).</p>
  <h4>Vedlejší věta na začátku</h4>
  <p>Když vedlejší věta stojí na začátku souvětí, zabere <b>1. místo</b>, takže v hlavní větě následuje hned sloveso: {Hvis det ikke regner, går vi på tur.} · {Fordi jeg var syk, ble jeg hjemme.}</p>
  <h4>fordi × for</h4>
  <p>Obě znamenají „protože“, ale {for} je souřadicí spojka, takže po ní je slovosled hlavní věty: {… fordi jeg ikke har tid} × {… for jeg har ikke tid}.</p>
  <h4>Nepřímá otázka</h4>
  <p>{Hvor bor han?} → {Vet du hvor han bor?} (žádná inverze!) · {Kommer hun?} → {Jeg lurer på om hun kommer.}</p>`,
  ex: [['Jeg håper at det ikke regner i morgen.', 'Doufám, že zítra nebude pršet.'], ['Han sa at han aldri hadde vært i Norge.', 'Řekl, že nikdy nebyl v Norsku.'], ['Vet du hvor stasjonen er?', 'Víš, kde je nádraží?'],
    ['Hvis du ikke forstår, kan du spørre.', 'Jestli nerozumíš, můžeš se zeptat.'], ['Det er en film som alle bør se.', 'To je film, který by měl vidět každý.'], ['Jeg lurer på om butikken er åpen.', 'Zajímalo by mě, jestli je obchod otevřený.'],
    ['Fordi bussen ikke kom, gikk vi.', 'Protože autobus nepřijel, šli jsme pěšky.']],
  mistakes: [['… at han kommer ikke.', '… at han ikke kommer.', 'Ve vedlejší větě ikke před slovesem.'], ['Vet du hvor bor han?', 'Vet du hvor han bor?', 'Nepřímá otázka bez inverze.'],
    ['Hvis det regner, vi blir hjemme.', 'Hvis det regner, blir vi hjemme.', 'Vedlejší věta = 1. místo → sloveso.']],
  quiz: [['Han sier at han ___ .', 'ikke kommer', ['kommer ikke', 'ikke kommer ikke'], 'Říká, že nepřijde.', 'S-I-V: ikke před slovesem.'],
    ['Vet du hvor ___ ?', 'hun bor', ['bor hun', 'hun bor ikke'], 'Víš, kde bydlí?', 'Nepřímá otázka bez inverze.'],
    ['Hvis det er fint vær, ___ på tur.', 'går vi', ['vi går', 'vi går ikke'], 'Když bude hezky, půjdeme na výlet.', 'Vedlejší věta na začátku → inverze.'],
    ['Jeg blir hjemme fordi jeg ___ .', 'ikke har tid', ['har ikke tid', 'har tid ikke'], 'Zůstanu doma, protože nemám čas.', 'Po fordi ikke před slovesem.'],
    ['Jeg blir hjemme, for jeg ___ .', 'har ikke tid', ['ikke har tid', 'tid har ikke'], 'Zůstanu doma, neboť nemám čas.', 'Po for slovosled hlavní věty.'],
    ['Hun sa at hun ___ kaffe.', 'aldri drikker', ['drikker aldri', 'aldri drikke'], 'Řekla, že nikdy nepije kávu.', 'aldri před slovesem.']],
  drills: [['#order', '🔀 Slovosled']]
},
{
  id: 'demonstrativ', lv: 'A2', icon: '👆', title: 'Ukazovací zájmena', desc: 'denne, dette, disse – a hvilken.',
  html: `
  <table><tr><th></th><th>en / ei</th><th>et</th><th>množné</th></tr>
  <tr><td>tento (blízko)</td><td>{denne bilen}</td><td>{dette huset}</td><td>{disse bøkene}</td></tr>
  <tr><td>ten (tamten)</td><td>{den bilen (der)}</td><td>{det huset (der)}</td><td>{de bøkene (der)}</td></tr>
  <tr><td>který?</td><td>{hvilken bil?}</td><td>{hvilket hus?}</td><td>{hvilke bøker?}</td></tr></table>
  <p>⚠️ Po {denne/dette/disse} a {den/det/de} je podstatné jméno v <b>určitém tvaru</b>: {denne bilen}, ne „denne bil“. Po {hvilken} je neurčitý tvar.</p>
  <h4>Dette er … = Tohle je …</h4>
  <p>Při představování a ukazování se říká vždy {Dette er} / {Det er}, bez ohledu na rod: {Dette er Kari.} · {Dette er bilen min.} · {Det er mine barn.}</p>
  <h4>Další užitečná slova</h4>
  <p>{sånn / slik} (takový): {en sånn bil} · {samme} (stejný): {den samme jakka}, {det samme} · {begge} (oba): {begge barna} · {hver} / {hvert} (každý): {hver dag}, {hvert år} · {all / alt / alle} (všechen): {all maten}, {alt vannet}, {alle folka}.</p>`,
  ex: [['Denne jakka er for liten.', 'Tahle bunda je moc malá.'], ['Hvem bor i det huset der?', 'Kdo bydlí v tamtom domě?'], ['Disse skoene er nye.', 'Tyhle boty jsou nové.'],
    ['Hvilken buss går til sentrum?', 'Který autobus jede do centra?'], ['Dette er min venninne Sara.', 'Tohle je moje kamarádka Sára.'], ['Vi har den samme telefonen.', 'Máme stejný telefon.'],
    ['Jeg trener hver dag.', 'Trénuju každý den.'], ['En sånn hytte vil jeg ha!', 'Takovou chatu chci!']],
  mistakes: [['denne bil', 'denne bilen', 'Po denne určitý tvar.'], ['Denne er Kari.', 'Dette er Kari.', 'Představování: Dette er.'], ['hvilken hus', 'hvilket hus', 'et → hvilket.']],
  quiz: [['___ huset er gammelt.', 'Dette', ['Denne', 'Disse'], 'Tenhle dům je starý.', 'et → dette.'],
    ['___ skoene er dyre.', 'Disse', ['Denne', 'Dette'], 'Tyhle boty jsou drahé.', 'Množné → disse.'],
    ['Denne ___ er fin.', 'jakka', ['jakke', 'jakker'], 'Tahle bunda je pěkná.', 'Po denne určitý tvar.'],
    ['___ hus bor du i?', 'Hvilket', ['Hvilken', 'Hvilke'], 'V kterém domě bydlíš?', 'et → hvilket.'],
    ['___ er broren min.', 'Dette', ['Denne', 'Den'], 'Tohle je můj bratr.', 'Představování: Dette er.'],
    ['Jeg trener ___ dag.', 'hver', ['hvert', 'alle'], 'Trénuju každý den.', 'en dag → hver.']],
  drills: []
}
];

/* převod {norsky} na klikací text */
GRAMMAR_GUIDE.forEach(g => { g.html = g.html.replace(/\{([^{}]+)\}/g, '<span class="say">$1</span>'); });
