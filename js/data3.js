/* =========================================================
   DATA 3 – další gramatika, tvary sloves a slovní zásoba
   ========================================================= */

/* Tvary sloves: [infinitiv, přítomný, minulý, perfektum, česky] */
const VERB_FORMS = [
  ["å være", "er", "var", "har vært", "být"],
  ["å ha", "har", "hadde", "har hatt", "mít"],
  ["å gå", "går", "gikk", "har gått", "jít"],
  ["å komme", "kommer", "kom", "har kommet", "přijít"],
  ["å se", "ser", "så", "har sett", "vidět"],
  ["å gjøre", "gjør", "gjorde", "har gjort", "dělat"],
  ["å si", "sier", "sa", "har sagt", "říct"],
  ["å få", "får", "fikk", "har fått", "dostat"],
  ["å ta", "tar", "tok", "har tatt", "vzít"],
  ["å gi", "gir", "ga", "har gitt", "dát"],
  ["å vite", "vet", "visste", "har visst", "vědět"],
  ["å drikke", "drikker", "drakk", "har drukket", "pít"],
  ["å sove", "sover", "sov", "har sovet", "spát"],
  ["å skrive", "skriver", "skrev", "har skrevet", "psát"],
  ["å finne", "finner", "fant", "har funnet", "najít"],
  ["å stå", "står", "sto", "har stått", "stát"],
  ["å sitte", "sitter", "satt", "har sittet", "sedět"],
  ["å ligge", "ligger", "lå", "har ligget", "ležet"],
  ["å bli", "blir", "ble", "har blitt", "stát se"],
  ["å dra", "drar", "dro", "har dratt", "jet, odjet"],
  ["å synge", "synger", "sang", "har sunget", "zpívat"],
  ["å forstå", "forstår", "forsto", "har forstått", "rozumět"],
  ["å legge", "legger", "la", "har lagt", "položit"],
  ["å selge", "selger", "solgte", "har solgt", "prodat"],
  ["å fortelle", "forteller", "fortalte", "har fortalt", "vyprávět"],
  ["å hjelpe", "hjelper", "hjalp", "har hjulpet", "pomoct"],
  ["å treffe", "treffer", "traff", "har truffet", "potkat"],
  ["å vinne", "vinner", "vant", "har vunnet", "vyhrát"],
  ["å le", "ler", "lo", "har ledd", "smát se"],
  ["å kunne", "kan", "kunne", "har kunnet", "moct, umět"],
  ["å ville", "vil", "ville", "har villet", "chtít"],
  ["å måtte", "må", "måtte", "har måttet", "muset"],
  ["å skulle", "skal", "skulle", "har skullet", "mít (v plánu)"],
  ["å snakke", "snakker", "snakket", "har snakket", "mluvit (pravidelné)"],
  ["å spise", "spiser", "spiste", "har spist", "jíst (pravidelné)"],
  ["å bo", "bor", "bodde", "har bodd", "bydlet (pravidelné)"],
  ["å lese", "leser", "leste", "har lest", "číst (pravidelné)"],
  ["å kjøpe", "kjøper", "kjøpte", "har kjøpt", "koupit (pravidelné)"],
  ["å leve", "lever", "levde", "har levd", "žít (pravidelné)"]
];

GRAMMAR.push(
  {
    title: "9. Osobní zájmena – já, mě, mi",
    html: `<table><tr><th>Podmět</th><th>Předmět</th><th>Česky</th></tr>
    <tr><td><span class="say">jeg</span></td><td><span class="say">meg</span></td><td>já – mě, mi</td></tr>
    <tr><td><span class="say">du</span></td><td><span class="say">deg</span></td><td>ty – tě, ti</td></tr>
    <tr><td><span class="say">han / hun</span></td><td><span class="say">ham / henne</span></td><td>on / ona – jeho / ji</td></tr>
    <tr><td><span class="say">vi</span></td><td><span class="say">oss</span></td><td>my – nás</td></tr>
    <tr><td><span class="say">dere</span></td><td><span class="say">dere</span></td><td>vy – vás</td></tr>
    <tr><td><span class="say">de</span></td><td><span class="say">dem</span></td><td>oni – je</td></tr></table>
    <ul><li><span class="say">Jeg elsker deg.</span> – Miluju tě.</li><li><span class="say">Kan du hjelpe meg?</span> – Můžeš mi pomoct?</li><li><span class="say">Vi ser dem i morgen.</span> – Uvidíme je zítra.</li></ul>
    <p>💡 Norština nemá pády jako čeština – stačí vědět, jestli je to podmět, nebo předmět.</p>`
  },
  {
    title: "10. Můj, tvůj… (přivlastňovací zájmena)",
    html: `<p>Zájmeno se řídí rodem věci, kterou vlastníš:</p>
    <table><tr><th></th><th>m. (en)</th><th>ž. (ei)</th><th>stř. (et)</th><th>mn. č.</th></tr>
    <tr><td>můj</td><td>min</td><td>mi</td><td>mitt</td><td>mine</td></tr>
    <tr><td>tvůj</td><td>din</td><td>di</td><td>ditt</td><td>dine</td></tr>
    <tr><td>náš</td><td>vår</td><td>vår</td><td>vårt</td><td>våre</td></tr>
    <tr><td>jeho / její</td><td colspan="4">hans / hennes (nemění se)</td></tr>
    <tr><td>váš / jejich</td><td colspan="4">deres (nemění se)</td></tr></table>
    <p>💬 <b>V řeči se zájmeno nejčastěji dává ZA slovo</b> v určitém tvaru:</p>
    <ul><li><span class="say">bilen min</span> = min bil (moje auto)</li>
    <li><span class="say">boka mi</span> = mi bok (moje kniha)</li>
    <li><span class="say">huset vårt</span> = vårt hus (náš dům)</li>
    <li><span class="say">barna mine</span> = mine barn (moje děti)</li></ul>`
  },
  {
    title: "11. Způsobová slovesa – můžu, chci, musím",
    html: `<p>Po způsobovém slovese jde infinitiv <b>bez „å“</b>:</p>
    <table><tr><td><span class="say">kan</span></td><td>můžu, umím</td><td><span class="say">Jeg kan snakke norsk.</span></td></tr>
    <tr><td><span class="say">vil</span></td><td>chci</td><td><span class="say">Jeg vil spise nå.</span></td></tr>
    <tr><td><span class="say">må</span></td><td>musím</td><td><span class="say">Jeg må jobbe i morgen.</span></td></tr>
    <tr><td><span class="say">skal</span></td><td>budu, mám v plánu</td><td><span class="say">Vi skal reise i sommer.</span></td></tr>
    <tr><td><span class="say">bør</span></td><td>měl/a bych</td><td><span class="say">Du bør sove mer.</span></td></tr>
    <tr><td><span class="say">får</span></td><td>smím</td><td><span class="say">Får jeg låne pennen din?</span></td></tr></table>
    <p>💡 Zdvořilá prosba: <span class="say">Kan jeg få …?</span> (Můžu dostat…?) a <span class="say">Jeg vil gjerne …</span> (Rád/a bych…).</p>`
  },
  {
    title: "12. Budoucí čas",
    html: `<p>Norština má tři způsoby, jak mluvit o budoucnosti:</p>
    <ul><li><b>skal + infinitiv</b> – plán, dohoda: <span class="say">Jeg skal besøke mormor i helga.</span></li>
    <li><b>kommer til å + infinitiv</b> – předpověď: <span class="say">Det kommer til å regne.</span> (Bude pršet.)</li>
    <li><b>přítomný čas + časový údaj</b> – nejčastější v řeči: <span class="say">Jeg kommer i morgen.</span> (Přijdu zítra.)</li></ul>`
  },
  {
    title: "13. Perfektum – har + příčestí",
    html: `<p>Perfektum = <b>har + příčestí</b>. Používá se, když nejde o konkrétní čas, nebo děj trvá dodnes:</p>
    <ul><li><span class="say">Jeg har vært i Norge.</span> – Byla jsem v Norsku (někdy).</li>
    <li><span class="say">Jeg har bodd her i to år.</span> – Bydlím tu (už) dva roky.</li>
    <li><span class="say">Har du spist?</span> – Už jsi jedla?</li></ul>
    <p>Když řekneš <b>kdy</b>, použij minulý čas: <span class="say">Jeg var i Norge i fjor.</span> (Loni jsem byla v Norsku.)</p>
    <p>💡 Všechny tvary najdeš v tabulce nepravidelných sloves dole a procvičíš ve cvičení <a href="#verbs">Slovesné tvary</a>.</p>`
  },
  {
    title: "14. Stupňování – větší, největší",
    html: `<p>Pravidelně: <b>-ere</b> a <b>-est</b>. Srovnání: <b>enn</b> (než).</p>
    <table><tr><td><span class="say">billig – billigere – billigst</span></td><td>levný</td></tr>
    <tr><td><span class="say">varm – varmere – varmest</span></td><td>teplý</td></tr>
    <tr><th colspan="2">Nepravidelné (naučit nazpaměť):</th></tr>
    <tr><td><span class="say">god – bedre – best</span></td><td>dobrý</td></tr>
    <tr><td><span class="say">stor – større – størst</span></td><td>velký</td></tr>
    <tr><td><span class="say">liten – mindre – minst</span></td><td>malý</td></tr>
    <tr><td><span class="say">gammel – eldre – eldst</span></td><td>starý</td></tr>
    <tr><td><span class="say">ung – yngre – yngst</span></td><td>mladý</td></tr>
    <tr><td><span class="say">mange – flere – flest</span></td><td>mnoho</td></tr>
    <tr><td><span class="say">mye – mer – mest</span></td><td>hodně</td></tr></table>
    <ul><li><span class="say">Oslo er større enn Bergen.</span> – Oslo je větší než Bergen.</li>
    <li>Dlouhá slova: <span class="say">mer interessant</span>, <span class="say">mest interessant</span>.</li></ul>`
  },
  {
    title: "15. Zvratná slovesa – se, si",
    html: `<p>Česká „se/si“ se v norštině mění podle osoby:</p>
    <table><tr><td><span class="say">jeg vasker meg</span></td><td>umývám se</td></tr>
    <tr><td><span class="say">du vasker deg</span></td><td>umýváš se</td></tr>
    <tr><td><span class="say">han / hun vasker seg</span></td><td>umývá se</td></tr>
    <tr><td><span class="say">vi vasker oss</span></td><td>umýváme se</td></tr>
    <tr><td><span class="say">dere vasker dere</span></td><td>umýváte se</td></tr>
    <tr><td><span class="say">de vasker seg</span></td><td>umývají se</td></tr></table>
    <p>Časté: <span class="say">å glede seg</span> (těšit se), <span class="say">å kose seg</span> (užívat si), <span class="say">å legge seg</span> (jít spát), <span class="say">å føle seg</span> (cítit se), <span class="say">å skynde seg</span> (pospíchat).</p>`
  },
  {
    title: "16. Předložky „i“ a „på“",
    html: `<p>Obě znamenají „v / na“ a Norové je používají po svém. Pár pravidel:</p>
    <ul><li><b>i</b> – země, velká města, uzavřené prostory: <span class="say">i Norge</span>, <span class="say">i Oslo</span>, <span class="say">i stua</span>, <span class="say">i bilen</span></li>
    <li><b>på</b> – ostrovy, menší místa, instituce a činnosti: <span class="say">på jobb</span>, <span class="say">på skolen</span>, <span class="say">på kino</span>, <span class="say">på butikken</span>, <span class="say">på hytta</span>, <span class="say">på kjøkkenet</span></li></ul>
    <p><b>Čas:</b> <span class="say">i dag</span> (dnes), <span class="say">i fjor</span> (loni), <span class="say">på mandag</span> (v pondělí), <span class="say">om sommeren</span> (v létě, pravidelně), <span class="say">i sommer</span> (letos v létě), <span class="say">om en time</span> (za hodinu).</p>
    <p>💡 Nejlepší je učit se celé spojení – <i>på kjøkkenet</i>, ale <i>i stua</i>.</p>`
  },
  {
    title: "17. Vedlejší věty – „ikke“ se stěhuje",
    html: `<p>Po spojkách <b>at, fordi, hvis, når, som, om</b> se nedělá inverze a <b>„ikke“ jde PŘED sloveso</b>:</p>
    <ul><li><span class="say">Jeg kommer ikke.</span> – Nepřijdu. (hlavní věta)</li>
    <li><span class="say">Han sier at han ikke kommer.</span> – Říká, že nepřijde.</li>
    <li><span class="say">Jeg blir hjemme fordi jeg ikke har tid.</span> – Zůstanu doma, protože nemám čas.</li>
    <li><span class="say">Hvis det ikke regner, går vi på tur.</span> – Když nebude pršet, půjdeme na výlet.</li></ul>
    <p>💡 Všimni si poslední věty: když vedlejší věta stojí na začátku, zabírá 1. místo, takže sloveso hlavní věty jde hned za ni (V2).</p>`
  },
  {
    title: "18. Rozkazovací způsob",
    html: `<p>Vezmi infinitiv a uber koncové <b>-e</b>:</p>
    <table><tr><td>å komme → <span class="say">Kom!</span></td><td>Pojď!</td></tr>
    <tr><td>å vente → <span class="say">Vent!</span></td><td>Počkej!</td></tr>
    <tr><td>å snakke → <span class="say">Snakk saktere!</span></td><td>Mluv pomaleji!</td></tr>
    <tr><td>å spise → <span class="say">Spis!</span></td><td>Jez!</td></tr>
    <tr><td>å gå → <span class="say">Gå!</span></td><td>Jdi! (končí na samohlásku – beze změny)</td></tr></table>
    <p>Zdvořile: přidej <span class="say">er du snill</span> (doslova „jsi-li hodný“) = prosím: <span class="say">Vent litt, er du snill.</span></p>`
  },
  {
    title: "19. Řadové číslovky a datum",
    html: `<table><tr><td>1.</td><td><span class="say">første</span></td><td>6.</td><td><span class="say">sjette</span></td></tr>
    <tr><td>2.</td><td><span class="say">andre</span></td><td>7.</td><td><span class="say">sjuende</span></td></tr>
    <tr><td>3.</td><td><span class="say">tredje</span></td><td>8.</td><td><span class="say">åttende</span></td></tr>
    <tr><td>4.</td><td><span class="say">fjerde</span></td><td>9.</td><td><span class="say">niende</span></td></tr>
    <tr><td>5.</td><td><span class="say">femte</span></td><td>10.</td><td><span class="say">tiende</span></td></tr></table>
    <p>Datum: <span class="say">Det er syttende mai.</span> (Je 17. května.) · <span class="say">den første januar</span> (1. ledna)</p>
    <p>Rok: 2026 = <span class="say">tjue tjueseks</span> · narozen/a: <span class="say">Jeg er født i nittennittifem.</span></p>`
  },
  {
    title: "20. „Det“ jako podmět",
    html: `<p>Norská věta musí mít podmět – i když česká ho nemá. Pak nastoupí <b>det</b>:</p>
    <ul><li><span class="say">Det regner.</span> – Prší.</li>
    <li><span class="say">Det er kaldt.</span> – Je zima.</li>
    <li><span class="say">Det er fint her.</span> – Je tu hezky.</li>
    <li><span class="say">Det er mange folk her.</span> – Je tu hodně lidí.</li>
    <li><span class="say">Det finnes ikke …</span> – Neexistuje…</li>
    <li><span class="say">Det går bra.</span> – Jde to dobře.</li></ul>`
  }
);

TOPICS.push(
  {
    id: "ting", icon: "📦", name: "Běžná podstatná jména", no: "Vanlige substantiv",
    words: [
      ["en ting", "věc", "tiŋ"],
      ["en gang", "jednou; krát", "gaŋ", "", "„en gang til“ = ještě jednou, „første gang“ = poprvé."],
      ["et sted", "místo", "sté"],
      ["en måte", "způsob", "móte"],
      ["et problem", "problém", "problém"],
      ["et spørsmål", "otázka", "spörsmól"],
      ["et svar", "odpověď", "svár"],
      ["en idé", "nápad", "idé"],
      ["en grunn", "důvod", "grun"],
      ["en mulighet", "možnost", "mulihét"],
      ["hjelp", "pomoc", "jelp"],
      ["en feil", "chyba", "fejl"],
      ["en forskjell", "rozdíl", "foršel"],
      ["en del", "část", "dél"],
      ["en plan", "plán", "plán"],
      ["et navn", "jméno", "navn"],
      ["en adresse", "adresa", "adrese"],
      ["et nummer", "číslo", "numer"],
      ["en avtale", "schůzka; dohoda", "ávtále"],
      ["en beskjed", "vzkaz", "bešéd"],
      ["ei avis", "noviny", "avís"],
      ["et brev", "dopis", "brév"],
      ["en drøm", "sen", "dröm"],
      ["et liv", "život", "lív"],
      ["et menneske", "člověk", "meneske"],
      ["folk", "lidé", "folk"],
      ["en lyd", "zvuk", "lýd"],
      ["et bilde", "obrázek, fotka", "bilde"],
      ["en slutt", "konec", "slut"],
      ["en begynnelse", "začátek", "bejynelse"]
    ]
  },
  {
    id: "adj2", icon: "🌈", name: "Další přídavná jména", no: "Flere adjektiv",
    words: [
      ["viktig", "důležitý", "vikti"],
      ["mulig", "možný", "múli"],
      ["umulig", "nemožný", "úmúli"],
      ["riktig", "správný", "rikti"],
      ["feil", "chybný, špatně", "fejl"],
      ["ferdig", "hotový", "ferdi"],
      ["klar", "připravený", "klár"],
      ["åpen", "otevřený", "ópen"],
      ["stengt", "zavřený (obchod)", "steŋt"],
      ["ledig", "volný", "lédi"],
      ["opptatt", "obsazený, zaneprázdněný", "optat"],
      ["full", "opilý; plný", "ful", "", "Pozor! „Jeg er full“ znamená ‚jsem opilá‘. Najedená = „mett“."],
      ["mett", "najedený, sytý", "met"],
      ["tom", "prázdný", "tom"],
      ["sikker", "jistý", "siker"],
      ["enkel", "jednoduchý", "enkel"],
      ["vanlig", "obvyklý", "vánli"],
      ["annen", "jiný", "ánen"],
      ["samme", "stejný", "same"],
      ["neste", "příští", "neste"],
      ["siste", "poslední", "siste"],
      ["hel", "celý", "hél"],
      ["lang", "dlouhý", "laŋ"],
      ["kort", "krátký", "kort"],
      ["tung", "těžký (váhou)", "tuŋ"],
      ["ren", "čistý", "rén"],
      ["skitten", "špinavý", "šiten"],
      ["våt", "mokrý", "vót"],
      ["tørr", "suchý", "tör"],
      ["deilig", "lahodný, nádherný", "dejli", "", "Velmi časté: „Så deilig!“ – o jídle, počasí i saunování."],
      ["herlig", "skvělý, báječný", "hérli"],
      ["nydelig", "překrásný", "nýdeli"],
      ["spennende", "napínavý, zajímavý", "spenende"],
      ["ekkel", "odporný, nechutný", "ekel"]
    ]
  },
  {
    id: "byen", icon: "🏙️", name: "Ve městě", no: "I byen",
    words: [
      ["en bank", "banka", "bank"],
      ["et bibliotek", "knihovna", "bibliotek"],
      ["ei kirke", "kostel", "šírke"],
      ["en park", "park", "park"],
      ["et torg", "náměstí, trh", "tor"],
      ["ei bru", "most", "brú", "bro"],
      ["et museum", "muzeum", "muséum"],
      ["et teater", "divadlo", "teáter"],
      ["en kafé", "kavárna", "kafé"],
      ["en bensinstasjon", "benzínka", "bensínstašún"],
      ["et kjøpesenter", "nákupní centrum", "šöpesenter"],
      ["et bakeri", "pekárna", "bakerí"],
      ["et rådhus", "radnice", "ródhús"],
      ["en barnehage", "školka", "bárneháge"],
      ["et kryss", "křižovatka", "krys"],
      ["et fortau", "chodník", "fortau"],
      ["en holdeplass", "zastávka", "holeplas"],
      ["en t-bane", "metro", "té-báne"],
      ["en trikk", "tramvaj", "trik"],
      ["et sentrum", "centrum", "sentrum"],
      ["Hvor er nærmeste …?", "Kde je nejbližší …?", "vúr ér nermeste"]
    ]
  },
  {
    id: "natur2", icon: "🌲", name: "Krajina a rostliny", no: "Landskap og planter",
    words: [
      ["en blomst", "květina", "blomst"],
      ["gress", "tráva", "gres"],
      ["en sopp", "houba", "sop"],
      ["et blad", "list", "blá"],
      ["en stein", "kámen", "stejn"],
      ["en strand", "pláž", "stran"],
      ["en bekk", "potok", "bek"],
      ["en dal", "údolí", "dál"],
      ["en bakke", "kopec, svah", "bake"],
      ["en sti", "stezka", "stí"],
      ["ei vidde", "náhorní planina", "vide", "", "Např. Hardangervidda – největší náhorní planina Evropy."],
      ["ei bjørk", "bříza", "björk"],
      ["ei gran", "smrk", "grán"],
      ["ei furu", "borovice", "fúru"],
      ["ei stjerne", "hvězda", "stjérne"],
      ["månen", "měsíc (na nebi)", "mónen"],
      ["himmelen", "nebe", "himelen"],
      ["mørketid", "polární noc", "mörketíd", "", "Období, kdy na severu Norska vůbec nevyjde slunce."]
    ]
  },
  {
    id: "laere", icon: "📝", name: "Učení a jazyk", no: "Å lære språk",
    words: [
      ["et ord", "slovo", "úr"],
      ["ei setning", "věta", "setniŋ"],
      ["grammatikk", "gramatika", "gramatik"],
      ["uttale", "výslovnost", "úttále"],
      ["å oversette", "přeložit", "o óveršete"],
      ["å øve", "cvičit, trénovat", "o öve"],
      ["ei ordbok", "slovník", "úrbúk"],
      ["en prøve", "test, písemka", "pröve"],
      ["et kurs", "kurz", "kuš"],
      ["et nivå", "úroveň", "nivó"],
      ["å stave", "hláskovat", "o stáve"],
      ["Hvordan staver du det?", "Jak se to píše?", "vurdan stáver dú dé"],
      ["Kan du gjenta?", "Můžeš to zopakovat?", "kan dú jenta"],
      ["Snakk saktere, er du snill.", "Mluv pomaleji, prosím.", "snak saktere, ér dú snil", "", "„er du snill“ = prosím (doslova ‚jsi-li hodný‘)."],
      ["Jeg øver hver dag.", "Cvičím každý den.", "jaj över vér dág"],
      ["Jeg har lært norsk i tre måneder.", "Učím se norsky tři měsíce.", "jaj hár lért nošk i tré móneder"]
    ]
  },
  {
    id: "bil", icon: "🚗", name: "Auto a silnice", no: "Bil og vei",
    words: [
      ["bensin", "benzín", "bensín"],
      ["en parkering", "parkoviště", "parkériŋ"],
      ["en kø", "fronta, kolona", "kö"],
      ["et trafikklys", "semafor", "trafiklýs"],
      ["ei rundkjøring", "kruhový objezd", "runšöriŋ"],
      ["et førerkort", "řidičák", "förerkort", "lappen", "„Ta lappen“ = udělat si řidičák."],
      ["bompenger", "mýtné", "bompenger", "", "V Norsku se platí mýtné skoro všude, auto se automaticky vyfotí."],
      ["en sykkel", "kolo", "sykel"],
      ["en motorvei", "dálnice", "mútorvej"],
      ["en tunnel", "tunel", "tunel", "", "Norsko má přes 1000 tunelů, nejdelší (Lærdal) má 24,5 km!"],
      ["et dekk", "pneumatika", "dek"],
      ["ei fartsgrense", "rychlostní limit", "fartsgrense"],
      ["å parkere", "zaparkovat", "o parkére"],
      ["å fylle bensin", "natankovat", "o fyle bensín"],
      ["å lade bilen", "nabít auto", "o láde bílen", "", "Většina nových aut v Norsku je elektrická."],
      ["Hvor kan jeg parkere?", "Kde můžu zaparkovat?", "vúr kan jaj parkére"]
    ]
  },
  {
    id: "sosial", icon: "💞", name: "Vztahy a společnost", no: "Relasjoner",
    words: [
      ["kjærlighet", "láska", "šérlihét"],
      ["forelsket", "zamilovaný", "forelsket"],
      ["en samboer", "partner (žijeme spolu bez svatby)", "sambúer", "", "V Norsku velmi běžné – i s dětmi."],
      ["gift", "ženatý, vdaná", "jift"],
      ["skilt", "rozvedený", "šilt"],
      ["singel", "nezadaný", "siŋel"],
      ["å invitere", "pozvat", "o invitére"],
      ["en gjest", "host", "jest"],
      ["en klem", "objetí", "klem", "", "Ve zprávách se píše „Klem“ jako ‚obejmutí, pa‘."],
      ["en kollega", "kolega", "koléga"],
      ["å bli kjent med", "seznámit se s", "o blí šent mé"],
      ["Vil du bli med?", "Chceš jít s námi?", "vil dú blí mé"],
      ["Takk for invitasjonen!", "Díky za pozvání!", "tak for invitašúnen"],
      ["Hyggelig å bli kjent med deg.", "Ráda jsem tě poznala.", "hygeli o blí šent mé daj"]
    ]
  },
  {
    id: "verb3", icon: "🔄", name: "Užitečná slovesa III", no: "Enda flere verb",
    words: [
      ["å bety", "znamenat", "o béty"],
      ["å la", "nechat", "o lá"],
      ["å virke", "fungovat; zdát se", "o virke"],
      ["å skje", "stát se (událost)", "o šé", "", "„Hva skjer?“ = Co se děje?"],
      ["å passe", "hodit se; hlídat", "o pase"],
      ["å håpe", "doufat", "o hópe"],
      ["å ønske", "přát si", "o önske"],
      ["å klare", "zvládnout", "o kláre", "", "„Jeg klarer det!“ = Zvládnu to!"],
      ["å orke", "mít sílu, mít na něco náladu", "o orke", "", "„Jeg orker ikke.“ = Nemám na to sílu."],
      ["å gidde", "chtít se (hovor.)", "o jide", "gidder'kke", "„Gidder ikke.“ = Nechce se mi."],
      ["å slappe av", "odpočívat", "o slape áv"],
      ["å kjede seg", "nudit se", "o šéde saj"],
      ["å savne", "stýskat se", "o savne"],
      ["å komme tilbake", "vrátit se", "o kome tilbáke"],
      ["å kle på seg", "obléct se", "o klé pó saj"],
      ["å dusje", "sprchovat se", "o duše"],
      ["å pusse tennene", "čistit si zuby", "o puse tenene"],
      ["å skynde seg", "pospíchat", "o šyne saj"],
      ["å bestemme seg", "rozhodnout se", "o besteme saj"],
      ["å endre", "změnit", "o endre"],
      ["å bygge", "stavět", "o byge"],
      ["å selge", "prodat", "o selge"],
      ["å låne", "půjčit si; půjčit", "o lóne"],
      ["å forklare", "vysvětlit", "o forkláre"],
      ["å oppleve", "zažít", "o opléve"],
      ["å smile", "usmát se", "o smíle"],
      ["å le", "smát se", "o lé"],
      ["å gråte", "plakat", "o gróte"],
      ["å treffe", "potkat; trefit", "o trefe"]
    ]
  },
  {
    id: "dagen", icon: "☀️", name: "Fráze: můj den", no: "Dagen min",
    words: [
      ["Jeg står opp klokka sju.", "Vstávám v sedm.", "jaj stór op kloka šú"],
      ["Jeg dusjer og spiser frokost.", "Osprchuji se a nasnídám.", "jaj dušer o spíser frúkost"],
      ["Jeg tar bussen til jobben.", "Jezdím do práce autobusem.", "jaj tár busen til joben"],
      ["Jeg jobber fra åtte til fire.", "Pracuji od osmi do čtyř.", "jaj jober frá ote til fíre"],
      ["Etter jobben handler jeg.", "Po práci nakupuju.", "eter joben handler jaj"],
      ["Jeg lager middag.", "Vařím večeři.", "jaj láger midag"],
      ["Om kvelden ser jeg på TV.", "Večer se dívám na televizi.", "om kvelen sér jaj pó téve"],
      ["Jeg leser før jeg legger meg.", "Než jdu spát, čtu si.", "jaj léser för jaj leger maj"],
      ["Jeg legger meg klokka elleve.", "Chodím spát v jedenáct.", "jaj leger maj kloka elve"],
      ["I helga slapper jeg av.", "O víkendu odpočívám.", "i helga slaper jaj áv"],
      ["Hva gjør du i dag?", "Co dnes děláš?", "va jör dú i dág"]
    ]
  }
);

SENTENCES.push(
  ["Jeg har aldri vært i Norge.", "Nikdy jsem nebyla v Norsku."],
  ["Vi skal reise til Bergen i sommer.", "V létě pojedeme do Bergenu.", ["I sommer skal vi reise til Bergen."]],
  ["Jeg kan ikke komme fordi jeg er syk.", "Nemůžu přijít, protože jsem nemocná."],
  ["Hun er eldre enn meg.", "Je starší než já."],
  ["Boka mi ligger på bordet.", "Moje kniha leží na stole."],
  ["Jeg vasker meg hver morgen.", "Každé ráno se umývám.", ["Hver morgen vasker jeg meg."]],
  ["Jeg vet at han ikke kommer.", "Vím, že nepřijde."],
  ["Det kommer til å regne i morgen.", "Zítra bude pršet.", ["I morgen kommer det til å regne."]],
  ["Har du spist frokost?", "Už jsi snídala?"],
  ["Jeg gleder meg til ferien.", "Těším se na dovolenou."]
);
