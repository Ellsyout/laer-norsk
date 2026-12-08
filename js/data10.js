/* =========================================================
   DATA 10 – Průvodce gramatikou (B1–B2)
   Stejný formát jako data9.js
   ========================================================= */
GRAMMAR_GUIDE.push(
/* ------------------------------------------------ B1 ------------------------------------------------ */
{
  id: 'som', lv: 'B1', icon: '🪢', title: 'Vztažné věty se „som“', desc: 'mannen som bor her, boka (som) jeg leser.',
  html: `
  <p>{som} odpovídá českému „který, která, které, co“. Nemění se podle rodu ani čísla.</p>
  <ul><li>{Mannen som bor her, er lege.} – Muž, který tu bydlí, je lékař.</li>
  <li>{Jenta som jeg møtte, heter Sara.} – Holka, kterou jsem potkala, se jmenuje Sára.</li>
  <li>{Husene som ligger ved sjøen, er dyre.} – Domy, které stojí u moře, jsou drahé.</li></ul>
  <h4>Kdy se som smí vynechat</h4>
  <p>Když som <b>není podmětem</b> vedlejší věty (za som následuje jiný podmět), můžeš ho vynechat:</p>
  <ul><li>{Boka (som) jeg leser, er spennende.} – Kniha, kterou čtu, je napínavá.</li>
  <li>{Mannen som bor her …} – tady je som podmět, vynechat nejde.</li></ul>
  <h4>Předložka jde na konec</h4>
  <p>Čeština řekne „s kterou jsem mluvila“, norština předložku dá <b>na konec</b> věty:</p>
  <ul><li>{Jenta (som) jeg snakket med, er fra Bergen.} – Holka, se kterou jsem mluvila, je z Bergenu.</li>
  <li>{Det er noe (som) jeg har lyst på.} – To je něco, na co mám chuť.</li>
  <li>{Byen (som) jeg kommer fra, er liten.} – Město, ze kterého pocházím, je malé.</li></ul>
  <h4>der / hvor = kde</h4>
  <p>U místa se místo „som … i“ často řekne {der} nebo {hvor}: {Byen der jeg bor, er fin.} = {Byen som jeg bor i, er fin.}</p>
  <h4>det som / hva</h4>
  <p>„To, co“: {Alt (det) som skjer, er bra.} · {Jeg forstår ikke hva du sier.} (nepřímá otázka) · {Det jeg vil si, er …} (To, co chci říct, je…).</p>
  <p>💡 Ve vztažné větě platí slovosled vedlejší věty: {… som ikke liker kaffe} (ikke před slovesem).</p>`,
  ex: [['Kjenner du kvinnen som står der?', 'Znáš tu ženu, co tam stojí?'], ['Filmen vi så i går, var kjedelig.', 'Film, který jsme včera viděli, byl nudný.'],
    ['Det er huset jeg vokste opp i.', 'To je dům, ve kterém jsem vyrostla.'], ['Han er en person som alltid hjelper andre.', 'Je to člověk, který vždycky pomáhá druhým.'],
    ['Vennen jeg reiste med, ble syk.', 'Kamarád, se kterým jsem cestovala, onemocněl.'], ['Gjør det du vil.', 'Dělej, co chceš.'],
    ['Landet der jeg ble født, heter Tsjekkia.', 'Země, kde jsem se narodila, se jmenuje Česko.'], ['Det er mange som ikke vet det.', 'Je hodně lidí, kteří to nevědí.']],
  mistakes: [['jenta med som jeg snakket', 'jenta (som) jeg snakket med', 'Předložka jde na konec.'], ['Mannen bor her er lege.', 'Mannen som bor her, er lege.', 'Když je som podmět, nesmí chybět.'],
    ['folk som liker ikke …', 'folk som ikke liker …', 'Vztažná věta = slovosled vedlejší věty.']],
  quiz: [['Mannen ___ bor her, er norsk.', 'som', ['hva', 'hvem'], 'Muž, který tu bydlí, je Nor.', 'který = som.'],
    ['Jenta jeg snakket ___ , er fra Oslo.', 'med', ['som', 'til som'], 'Holka, se kterou jsem mluvila, je z Osla.', 'Předložka na konci.'],
    ['Jeg forstår ikke ___ du sier.', 'hva', ['som', 'det'], 'Nerozumím, co říkáš.', 'Nepřímá otázka: hva.'],
    ['Byen ___ jeg bor, er liten.', 'der', ['som', 'hva'], 'Město, kde bydlím, je malé.', 'Místo: der / hvor.'],
    ['Det er mange ___ ikke liker fisk.', 'som', ['hva', 'der'], 'Je hodně lidí, kteří nemají rádi ryby.', 'som jako podmět.'],
    ['Které som se dá vynechat?', 'Boka (som) jeg leser', ['Mannen (som) bor her', 'Barn (som) leker'], 'Kdy smí som chybět?', 'Jen když není podmětem.']],
  drills: []
},
{
  id: 'passiv', lv: 'B1', icon: '🏗️', title: 'Trpný rod', desc: 'selges, må gjøres, ble bygd.',
  html: `
  <p>Norština má dva trpné rody: <b>-s pasivum</b> a <b>bli + příčestí</b>.</p>
  <h4>1. -s pasivum</h4>
  <p>K infinitivu přidáš {-s}. Používá se hlavně v <b>přítomném čase</b> (obecně, opakovaně) a <b>po způsobových slovesech</b>:</p>
  <ul><li>{Huset selges.} – Dům se prodává. (inzerát: {Selges}, {Leies ut} – k pronájmu)</li>
  <li>{Butikken åpnes klokka ni.} – Obchod se otevírá v devět.</li>
  <li>{Dette må gjøres i dag.} – Tohle se musí udělat dnes.</li>
  <li>{Billetter kan kjøpes på nett.} – Lístky se dají koupit online.</li></ul>
  <h4>2. bli + příčestí</h4>
  <p>Pro <b>konkrétní událost</b>, hlavně v minulosti a v budoucnosti:</p>
  <ul><li>{Huset ble bygd i 1920.} – Dům byl postaven v roce 1920.</li>
  <li>{Han ble påkjørt av en bil.} – Srazilo ho auto.</li>
  <li>{Møtet blir holdt i morgen.} – Schůze se bude konat zítra.</li>
  <li>{Hun har blitt valgt.} – Byla zvolena.</li></ul>
  <h4>Kdo to udělal: av</h4>
  <p>{Skrik ble malt av Edvard Munch.} – Výkřik namaloval Edvard Munch.</p>
  <h4>er + příčestí = stav</h4>
  <p>{Butikken er stengt.} – Obchod je zavřený. · {Bordet er reservert.} – Stůl je rezervovaný. Popisuje výsledek, ne děj.</p>
  <table><tr><th>Aktivum</th><th>-s pasivum</th><th>bli-pasivum</th></tr>
  <tr><td>{Vi selger huset.}</td><td>{Huset selges.}</td><td>{Huset ble solgt.}</td></tr>
  <tr><td>{Man må vaske bilen.}</td><td>{Bilen må vaskes.}</td><td>{Bilen ble vasket i går.}</td></tr></table>`,
  ex: [['Norsk snakkes i Norge.', 'Norsky se mluví v Norsku.'], ['Leiligheten leies ut fra 1. mars.', 'Byt se pronajímá od 1. března.'], ['Søknaden må sendes innen fredag.', 'Žádost je třeba odeslat do pátku.'],
    ['Brua ble åpnet i 2015.', 'Most byl otevřen v roce 2015.'], ['Han ble født i Tromsø.', 'Narodil se v Tromsø.'], ['Boka er oversatt til tsjekkisk.', 'Kniha je přeložená do češtiny.'],
    ['Det blir sagt at vinteren blir kald.', 'Říká se, že zima bude studená.'], ['Røyking er forbudt.', 'Kouření je zakázáno.']],
  mistakes: [['Huset ble selges.', 'Huset selges. / Huset ble solgt.', 'Nemíchej oba typy pasiva dohromady.'],
    ['Huset selgtes i går.', 'Huset ble solgt i går.', 'Konkrétní minulá událost: bli-pasivum.'], ['Bilen må bli vaske.', 'Bilen må vaskes.', 'Po způsobovém slovese -s.']],
  quiz: [['Leiligheten ___ ut. (pronajímá se)', 'leies', ['leier', 'leide'], 'Byt se pronajímá.', '-s pasivum.'],
    ['Huset ___ bygd i 1950.', 'ble', ['har', 'er'], 'Dům byl postaven v roce 1950.', 'Minulá událost: ble + příčestí.'],
    ['Dette må ___ i dag.', 'gjøres', ['gjort', 'gjør'], 'Tohle se musí udělat dnes.', 'Po må: -s.'],
    ['Butikken er ___ . (zavřený)', 'stengt', ['stenges', 'stenge'], 'Obchod je zavřený.', 'Stav: er + příčestí.'],
    ['Boka ble skrevet ___ Ibsen.', 'av', ['fra', 'med'], 'Knihu napsal Ibsen.', 'Původce: av.'],
    ['Billetter kan ___ på nett.', 'kjøpes', ['kjøpe', 'kjøpt'], 'Lístky se dají koupit online.', 'Po kan: -s.']],
  drills: []
},
{
  id: 'indirekte', lv: 'B1', icon: '🗨️', title: 'Nepřímá řeč', desc: 'Han sa at han var syk. Hun spurte om …',
  html: `
  <p>V češtině čas v nepřímé řeči zůstává: „Řekl, že je nemocný.“ V norštině se po minulém slovese (sa, spurte, trodde) čas <b>posune do minulosti</b>:</p>
  <table><tr><th>Přímá řeč</th><th>Nepřímá řeč</th></tr>
  <tr><td>{«Jeg er syk.»}</td><td>{Han sa at han var syk.}</td></tr>
  <tr><td>{«Jeg har mistet nøkkelen.»}</td><td>{Hun sa at hun hadde mistet nøkkelen.}</td></tr>
  <tr><td>{«Vi skal reise.»}</td><td>{De sa at de skulle reise.}</td></tr>
  <tr><td>{«Jeg kan ikke komme.»}</td><td>{Hun sa at hun ikke kunne komme.}</td></tr></table>
  <p>💬 V řeči se přítomný čas často nechá, když to platí pořád: {Han sa at han er syk.} Ve psaní a u zkoušky ale čas posuň.</p>
  <p>Když je uvozovací sloveso v přítomném čase, nic se neposouvá: {Hun sier at hun kommer.}</p>
  <h4>Otázky v nepřímé řeči</h4>
  <ul><li>Ano/ne → <b>om</b>: {«Er du norsk?»} → {Hun spurte om jeg var norsk.}</li>
  <li>S tázacím slovem → slovo zůstane, <b>bez inverze</b>: {«Hvor bor du?»} → {Han spurte hvor jeg bodde.}</li>
  <li>Když je tázací slovo podmětem, přidá se <b>som</b>: {«Hvem ringte?»} → {Hun spurte hvem som hadde ringt.} · {Jeg vet ikke hva som skjedde.}</li></ul>
  <h4>Prosby a rozkazy</h4>
  <p>{«Kom hit!»} → {Han ba meg (om å) komme.} · {Hun sa at jeg skulle vente.}</p>
  <h4>Slovosled</h4>
  <p>Nepřímá řeč je vedlejší věta, takže ikke stojí před slovesem: {Han sa at han ikke hadde tid.}</p>`,
  ex: [['Hun sa at hun var trøtt.', 'Řekla, že je unavená.'], ['Han fortalte at han hadde fått ny jobb.', 'Vyprávěl, že dostal novou práci.'], ['Legen spurte om jeg hadde feber.', 'Doktor se ptal, jestli mám horečku.'],
    ['Jeg lurte på hvor toget gikk.', 'Zajímalo mě, kam jede ten vlak.'], ['Vet du hvem som har tatt kaffen min?', 'Víš, kdo mi vzal kávu?'], ['Sjefen ba meg om å ringe kunden.', 'Šéf mě požádal, abych zavolala zákazníkovi.'],
    ['De trodde at butikken var åpen.', 'Mysleli si, že obchod je otevřený.']],
  mistakes: [['Hun spurte hvis jeg var norsk.', 'Hun spurte om jeg var norsk.', 'Jestli = om.'], ['Han spurte hvor bodde jeg.', 'Han spurte hvor jeg bodde.', 'Bez inverze.'],
    ['Jeg vet ikke hvem ringte.', 'Jeg vet ikke hvem som ringte.', 'Tázací slovo jako podmět → som.']],
  quiz: [['«Jeg er sulten.» → Han sa at han ___ sulten.', 'var', ['er', 'ble'], 'Řekl, že má hlad.', 'Posun času: er → var.'],
    ['«Er du gift?» → Hun spurte ___ jeg var gift.', 'om', ['hvis', 'at'], 'Ptala se, jestli jsem vdaná.', 'Ano/ne otázka → om.'],
    ['«Hvor jobber du?» → Han spurte hvor ___ .', 'jeg jobbet', ['jobbet jeg', 'jeg jobber ikke'], 'Ptal se, kde pracuju.', 'Bez inverze, posun času.'],
    ['Jeg vet ikke hva ___ skjedde.', 'som', ['at', 'det'], 'Nevím, co se stalo.', 'hva jako podmět → som.'],
    ['«Jeg har sett filmen.» → Hun sa at hun ___ filmen.', 'hadde sett', ['har sett', 'så'], 'Řekla, že ten film viděla.', 'har → hadde.'],
    ['«Jeg kan ikke.» → Hun sa at hun ___ .', 'ikke kunne', ['kunne ikke', 'kan ikke'], 'Řekla, že nemůže.', 'Vedlejší věta: ikke před slovesem, posun času.']],
  drills: []
},
{
  id: 'hypotetisk', lv: 'B1', icon: '💭', title: 'Podmínky a „kdyby“', desc: 'Hvis jeg hadde tid, ville jeg …',
  html: `
  <h4>1. Reálná podmínka</h4>
  <p>{Hvis det regner, blir vi hjemme.} – Jestli bude pršet, zůstaneme doma. (přítomný čas v obou větách)</p>
  <h4>2. Nereálná podmínka v přítomnosti (kdybych …, …bych)</h4>
  <p><b>hvis + minulý čas</b>, v hlavní větě <b>ville / skulle + infinitiv</b>:</p>
  <ul><li>{Hvis jeg hadde mer tid, ville jeg lært mer norsk.} – Kdybych měla víc času, učila bych se víc norsky. (v řeči často {ville jeg lært}, spisovně {ville jeg lære})</li>
  <li>{Hvis jeg var deg, ville jeg ringt henne.} – Na tvém místě bych jí zavolala.</li></ul>
  <h4>3. Nereálná podmínka v minulosti (kdybych byl/a …, byl/a bych …)</h4>
  <p><b>hvis + hadde + příčestí</b>, v hlavní větě <b>ville ha + příčestí</b> nebo zkráceně <b>hadde + příčestí</b>:</p>
  <ul><li>{Hvis jeg hadde visst det, ville jeg ha kommet.} = {Hvis jeg hadde visst det, hadde jeg kommet.} – Kdybych to věděla, byla bych přišla.</li></ul>
  <h4>Bez hvis: inverze</h4>
  <p>Jako české „Kdybych to bývala věděla…“: {Hadde jeg visst det, hadde jeg kommet.} · {Var jeg rik, ville jeg kjøpt en hytte.}</p>
  <h4>Přání a zdvořilost</h4>
  <ul><li>{Jeg skulle ønske (at) jeg kunne fly.} – Kéž bych uměla létat.</li>
  <li>{Det hadde vært fint om du kunne komme.} – Bylo by hezké, kdybys mohla přijít.</li>
  <li>{Jeg ville gjerne …} (Ráda bych…) · {Kunne du …?} (Mohl/a bys…?) · {Skulle du ønske noe mer?} (Přál/a byste si ještě něco?)</li></ul>`,
  ex: [['Hvis du kommer tidlig, kan vi spise sammen.', 'Jestli přijdeš brzy, můžeme se najíst spolu.'], ['Hvis jeg vant i Lotto, ville jeg reist jorda rundt.', 'Kdybych vyhrála v loterii, cestovala bych kolem světa.'],
    ['Hvis jeg var deg, ville jeg tatt jobben.', 'Na tvém místě bych tu práci vzala.'], ['Hadde vi dratt tidligere, hadde vi rukket toget.', 'Kdybychom vyrazili dřív, stihli bychom vlak.'],
    ['Jeg skulle ønske det var sommer.', 'Kéž by bylo léto.'], ['Det hadde vært hyggelig å se deg.', 'Bylo by příjemné tě vidět.'], ['Kunne du sende meg filen?', 'Mohl/a bys mi poslat ten soubor?']],
  mistakes: [['Hvis jeg har tid, ville jeg …', 'Hvis jeg hadde tid, ville jeg …', 'Nereálná podmínka: minulý čas.'], ['Hvis jeg ville vite det …', 'Hvis jeg hadde visst det …', '„Kdybych“ se netvoří s ville.']],
  quiz: [['Hvis jeg ___ rik, ville jeg kjøpt en båt.', 'var', ['er', 'ville være'], 'Kdybych byla bohatá, koupila bych si loď.', 'Nereálná přítomnost: minulý čas.'],
    ['Hvis det regner, ___ vi hjemme.', 'blir', ['ville bli', 'ble'], 'Jestli bude pršet, zůstaneme doma.', 'Reálná podmínka: přítomný čas.'],
    ['Hvis jeg hadde visst det, ___ jeg kommet.', 'hadde', ['har', 'var'], 'Kdybych to věděla, přišla bych.', 'hadde + příčestí.'],
    ['___ jeg visst det, hadde jeg ringt.', 'Hadde', ['Hvis', 'Har'], 'Kdybych to bývala věděla, zavolala bych.', 'Inverze bez hvis.'],
    ['Jeg skulle ___ jeg kunne fly.', 'ønske', ['ønsker', 'ville'], 'Kéž bych uměla létat.', 'skulle ønske = kéž by.'],
    ['Hvis jeg var deg, ___ jeg sagt nei.', 'ville', ['vil', 'skal'], 'Na tvém místě bych řekla ne.', 'ville + příčestí/infinitiv.']],
  drills: []
},
{
  id: 'partikkelverb', lv: 'B1', icon: '🧷', title: 'Frázová slovesa', desc: 'stå opp, gi opp, finne ut, slå av.',
  html: `
  <p>Frázové sloveso = sloveso + malé slovo (částice), které mění význam. <b>Přízvuk je na částici</b>: {å stå OPP}.</p>
  <table><tr><td>{å stå opp}</td><td>vstávat</td><td>{å gi opp}</td><td>vzdát to</td></tr>
  <tr><td>{å finne ut}</td><td>zjistit</td><td>{å se ut}</td><td>vypadat</td></tr>
  <tr><td>{å slå av / på}</td><td>vypnout / zapnout</td><td>{å skru opp / ned}</td><td>zesílit / ztlumit</td></tr>
  <tr><td>{å ta på seg}</td><td>obléct si</td><td>{å ta av seg}</td><td>svléct si</td></tr>
  <tr><td>{å holde opp}</td><td>přestat</td><td>{å komme an på}</td><td>záležet na</td></tr>
  <tr><td>{å se fram til}</td><td>těšit se na</td><td>{å passe på}</td><td>dávat pozor (na)</td></tr>
  <tr><td>{å legge merke til}</td><td>všimnout si</td><td>{å bli kjent med}</td><td>seznámit se s</td></tr>
  <tr><td>{å gå ut}</td><td>jít ven; vypršet</td><td>{å ta opp}</td><td>zvednout; nahrát; otevřít (téma)</td></tr></table>
  <h4>Slovosled</h4>
  <ul><li>Zápor a příslovce jdou <b>před</b> částici: {Jeg står ikke opp før ni.}</li>
  <li>Podstatné jméno jako předmět může jít za částici: {Slå av lyset!}</li>
  <li>Zájmeno jde <b>před</b> částici: {Slå det av!} (ne „slå av det“) · {Ta den på deg!}</li></ul>
  <h4>Ve formálním stylu: předpona</h4>
  <p>Z mnoha frázových sloves vznikla formální slovesa a podstatná jména s předponou: {å sette opp → en oppsetning}, {å ta opp → et opptak}, {å legge fram → å framlegge}. V úředních textech uvidíš {å avlyse} (zrušit), {å utsette} (odložit), {å innføre} (zavést).</p>`,
  ex: [['Jeg står opp klokka seks.', 'Vstávám v šest.'], ['Ikke gi opp!', 'Nevzdávej to!'], ['Du ser trøtt ut.', 'Vypadáš unaveně.'],
    ['Kan du slå av TV-en?', 'Můžeš vypnout televizi?'], ['Det kommer an på været.', 'Záleží na počasí.'], ['Jeg ser fram til ferien.', 'Těším se na prázdniny.'],
    ['Pass på bilene!', 'Pozor na auta!'], ['Vi må finne ut hva som skjedde.', 'Musíme zjistit, co se stalo.'], ['Hold opp!', 'Přestaň!'], ['Ta på deg jakka!', 'Obleč si bundu!']],
  mistakes: [['Slå av det!', 'Slå det av!', 'Zájmeno před částici.'], ['Jeg står opp ikke.', 'Jeg står ikke opp.', 'ikke před částici.'], ['Du ser trøtt.', 'Du ser trøtt ut.', 'vypadat = se ut.']],
  quiz: [['Jeg står ___ klokka sju.', 'opp', ['ut', 'på'], 'Vstávám v sedm.', 'stå opp = vstávat.'],
    ['Du ser glad ___ !', 'ut', ['opp', 'på'], 'Vypadáš šťastně!', 'se ut = vypadat.'],
    ['Lyset er på. Kan du slå ___ ?', 'det av', ['av det', 'det på'], 'Světlo svítí. Můžeš ho zhasnout?', 'Zájmeno před částici.'],
    ['Det kommer ___ på.', 'an', ['opp', 'ut'], 'To záleží.', 'komme an på.'],
    ['Vi gleder oss, vi ser fram ___ sommeren.', 'til', ['på', 'for'], 'Těšíme se na léto.', 'se fram til.'],
    ['Jeg gir ikke ___ !', 'opp', ['ut', 'av'], 'Nevzdám to!', 'gi opp = vzdát.']],
  drills: []
},
{
  id: 'sverb', lv: 'B1', icon: '🤝', title: 'Slovesa na -s a synes × tror × mener', desc: 'Vi ses! Jeg trives. Tři způsoby, jak říct „myslím“.',
  html: `
  <p>Některá slovesa končí na {-s}, ale <b>nejsou trpná</b>. Mají normální činný význam.</p>
  <h4>Slovesa jen s -s</h4>
  <table><tr><th>Infinitiv / přítomný</th><th>Minulý</th><th>Perfektum</th><th>Význam</th></tr>
  <tr><td>{synes}</td><td>{syntes}</td><td>{har syntes}</td><td>myslet si (názor)</td></tr>
  <tr><td>{trives}</td><td>{trivdes}</td><td>{har trivdes}</td><td>cítit se dobře, líbit se (někde)</td></tr>
  <tr><td>{finnes / fins}</td><td>{fantes}</td><td>{har funnes}</td><td>existovat</td></tr>
  <tr><td>{lykkes}</td><td>{lyktes}</td><td>{har lyktes}</td><td>podařit se, uspět</td></tr>
  <tr><td>{minnes}</td><td>{mintes}</td><td>{har minnes}</td><td>vzpomínat</td></tr></table>
  <h4>Vzájemnost: -s = „navzájem“</h4>
  <p>{Vi møtes klokka fem.} (Sejdeme se v pět.) · {Vi ses!} (Uvidíme se!) · {Snakkes!} (Uslyšíme se!) · {De slåss.} (Perou se.) · {Vi treffes i morgen.}</p>
  <h4>⚠️ synes × tror × mener</h4>
  <p>Všechna tři česky znamenají „myslím“, ale používají se jinak:</p>
  <ul><li><b>synes</b>: osobní názor nebo dojem z vlastní zkušenosti: {Jeg synes filmen var bra.} (Myslím, že ten film byl dobrý.) · {Hva synes du om Oslo?} (Jak se ti líbí Oslo?)</li>
  <li><b>tror</b>: domněnka, když si nejsi jistá: {Jeg tror det blir regn.} (Myslím, že bude pršet.) · {Jeg tror han heter Ola.}</li>
  <li><b>mener</b>: postoj k veřejné otázce, argument: {Jeg mener at skatten er for høy.} (Zastávám názor, že daně jsou moc vysoké.) Taky „myslet tím“: {Hva mener du?} (Jak to myslíš?)</li></ul>`,
  ex: [['Jeg trives godt i Norge.', 'V Norsku se mi líbí.'], ['Hva synes du om maten?', 'Jak ti chutná?'], ['Jeg tror bussen er sen.', 'Myslím, že autobus má zpoždění.'],
    ['Vi ses i morgen!', 'Uvidíme se zítra!'], ['Det fantes ingen butikk i bygda.', 'Ve vesnici nebyl žádný obchod.'], ['Hun lyktes med å finne jobb.', 'Podařilo se jí najít práci.'],
    ['Mange mener at oljen bør bli i bakken.', 'Mnozí zastávají názor, že ropa by měla zůstat v zemi.'], ['Hva mener du med det?', 'Co tím myslíš?']],
  mistakes: [['Jeg tror filmen var kjedelig. (viděla jsem ho)', 'Jeg synes filmen var kjedelig.', 'Vlastní zkušenost → synes.'], ['Jeg synes det blir regn.', 'Jeg tror det blir regn.', 'Domněnka → tror.'],
    ['Jeg trivser meg.', 'Jeg trives.', 'trives je jen tvar na -s.']],
  quiz: [['Jeg ___ at filmen var fantastisk! (viděla jsem ho)', 'synes', ['tror', 'mener'], 'Myslím, že ten film byl úžasný!', 'Vlastní dojem → synes.'],
    ['Jeg ___ det blir sol i morgen.', 'tror', ['synes', 'mener'], 'Myslím, že zítra bude slunečno.', 'Odhad → tror.'],
    ['Jeg ___ at alle bør ha rett til gratis skole.', 'mener', ['synes', 'tror'], 'Zastávám názor, že každý má mít právo na školu zdarma.', 'Názor na veřejnou věc → mener.'],
    ['Hun ___ godt på den nye jobben.', 'trives', ['triver', 'trives seg'], 'V nové práci je spokojená.', 'trives = cítit se dobře.'],
    ['Vi ___ klokka sju! (sejdeme se)', 'møtes', ['møter', 'møter oss'], 'Sejdeme se v sedm!', 'Vzájemnost: møtes.'],
    ['Hva ___ du om boka?', 'syntes', ['trodde', 'mente seg'], 'Jak se ti líbila ta kniha?', 'Minulý čas: syntes.']],
  drills: []
},
{
  id: 'partisipp', lv: 'B1', icon: '🍳', title: 'Příčestí jako přídavné jméno', desc: 'stekt fisk, en spennende bok, hun kom gående.',
  html: `
  <h4>Minulé příčestí</h4>
  <p>Příčestí ({stekt}, {stengt}, {kjent}) se dá použít jako přídavné jméno:</p>
  <ul><li>{stekt fisk} (smažená ryba), {kokte poteter} (vařené brambory), {en stengt butikk} (zavřený obchod), {en kjent forfatter} (známý spisovatel), {en brukt sykkel} (ojeté kolo)</li></ul>
  <p>Skloňuje se jako přídavné jméno: v množném a určitém tvaru dostane {-e}: {de kokte potetene}. Příčestí na -et má v množném čísle {-ede}: {en malt vegg} → {malte vegger}, ale {en åpnet pakke} → {åpnede pakker}. U silných sloves na -en se -e- vynechá: {skrevet} → {skrevne regler} (psaná pravidla).</p>
  <h4>Přítomné příčestí: -ende</h4>
  <p>K infinitivu se přidá {-ende}. Tvar se <b>nemění</b>:</p>
  <ul><li>Přídavné jméno: {en spennende film} (napínavý), {kommende uke} (příští týden), {flytende norsk} (plynulá norština), {et levende lys} (svíčka, „živé světlo“)</li>
  <li>Se slovesy pohybu: {Hun kom gående.} – Přišla pěšky. {Han kom løpende.} – Přiběhl.</li>
  <li>Jako podstatné jméno: {en reisende} (cestující), {en besøkende} (návštěvník), {de pårørende} (příbuzní pacienta).</li></ul>
  <p>⚠️ Na rozdíl od angličtiny se -ende <b>nepoužívá pro průběhový čas</b>. „Čtu“ není „jeg er lesende“, ale {jeg leser} nebo {jeg sitter og leser}.</p>`,
  ex: [['Vi spiste stekt laks og kokte poteter.', 'Jedli jsme smaženého lososa a vařené brambory.'], ['Det var en veldig spennende kamp.', 'Byl to hodně napínavý zápas.'], ['Hun snakker flytende norsk.', 'Mluví plynně norsky.'],
    ['Jeg kjøpte en brukt bil.', 'Koupila jsem ojeté auto.'], ['Butikken er stengt på søndag.', 'V neděli je obchod zavřený.'], ['Han kom syklende til jobben.', 'Přijel do práce na kole.'],
    ['Alle reisende må vise pass.', 'Všichni cestující musí ukázat pas.'], ['Det er en kjent sak.', 'To je známá věc.']],
  mistakes: [['Jeg er lesende.', 'Jeg leser.', '-ende nevyjadřuje průběhový čas.'], ['en spennendt film', 'en spennende film', '-ende se nemění.'], ['de koktene poteter', 'de kokte potetene', 'Určitý tvar: -e u příčestí, -ene u podstatného jména.']],
  quiz: [['Vi spiste ___ fisk. (smažená)', 'stekt', ['steikende', 'steke'], 'Jedli jsme smaženou rybu.', 'Minulé příčestí.'],
    ['Det var en ___ film. (napínavý)', 'spennende', ['spent', 'spennendt'], 'Byl to napínavý film.', 'Přítomné příčestí -ende.'],
    ['Hun snakker ___ norsk.', 'flytende', ['flytt', 'flyter'], 'Mluví plynně norsky.', 'flytende = plynně.'],
    ['Han kom ___ . (přiběhl)', 'løpende', ['løpt', 'løper'], 'Přiběhl.', 'Pohyb: komme + -ende.'],
    ['Butikken er ___ . (zavřená)', 'stengt', ['stengende', 'stenger'], 'Obchod je zavřený.', 'Stav: příčestí.'],
    ['to ___ vegger (natřené)', 'malte', ['malt', 'malende'], 'dvě natřené stěny', 'Množné číslo: -e.']],
  drills: []
},

/* ------------------------------------------------ B2 ------------------------------------------------ */
{
  id: 'orddannelse', lv: 'B2', icon: '🧱', title: 'Tvoření slov a složeniny', desc: 'arbeidsdag, umulig, vennskap – a proč se píše dohromady.',
  html: `
  <h4>Složeniny se píšou dohromady</h4>
  <p>Norština skládá slova jako němčina: {sykkel + verksted → sykkelverksted}. Píše se <b>jedno slovo</b>. Psaní zvlášť ({særskriving}) je nejčastější chyba a může změnit význam:</p>
  <ul><li>{røykfritt} (nekuřácké) × {røyk fritt} (kuř klidně)</li>
  <li>{lammekoteletter} (jehněčí kotlety) × {lamme koteletter} (chromé kotlety)</li></ul>
  <p><b>Rod a význam určuje poslední část</b>: {et hus + en vegg → en husvegg}, {ei bok + en hylle → en bokhylle}.</p>
  <h4>Spojovací -s- a -e-</h4>
  <ul><li><b>-s-</b> po slovech na -ing, -het, -sjon, -dom, -else a u mnoha dalších: {regjeringssjef}, {sikkerhetsbelte}, {stasjonsbygning}, {arbeidsdag}, {fødselsdag}</li>
  <li><b>-e-</b> u některých slov: {barnehage} (školka), {gutteklubb}, {juletre}</li>
  <li>Bez spojky: {skolebuss}, {fotballbane}, {kjøkkenbord}</li></ul>
  <h4>Předpony</h4>
  <table><tr><td>{u-}</td><td>ne-</td><td>{mulig → umulig}, {lykkelig → ulykkelig}, {vær → uvær} (nečas)</td></tr>
  <tr><td>{mis-}</td><td>špatně</td><td>{forstå → misforstå}, {en misforståelse}</td></tr>
  <tr><td>{gjen-}</td><td>znovu</td><td>{gjenta} (opakovat), {gjenbruk} (opětovné použití)</td></tr>
  <tr><td>{sam-}</td><td>spolu</td><td>{samarbeid} (spolupráce), {samfunn} (společnost)</td></tr>
  <tr><td>{for-}</td><td>(různé)</td><td>{forklare} (vysvětlit), {forandre} (změnit)</td></tr></table>
  <h4>Přípony</h4>
  <table><tr><td>{-het}</td><td>en</td><td>{fri → frihet}, {sikker → sikkerhet}</td></tr>
  <tr><td>{-ing / -ning}</td><td>en/ei</td><td>{løse → løsning}, {endre → endring}</td></tr>
  <tr><td>{-else}</td><td>en</td><td>{føle → følelse}, {forstå → forståelse}</td></tr>
  <tr><td>{-skap}</td><td>et</td><td>{venn → vennskap}, {ektefelle → ekteskap}</td></tr>
  <tr><td>{-dom}</td><td>en</td><td>{syk → sykdom}, {ung → ungdom}</td></tr>
  <tr><td>{-lig}</td><td>adj.</td><td>{venn → vennlig}, {fare → farlig}</td></tr>
  <tr><td>{-som}</td><td>adj.</td><td>{moro → morsom}, {spare → sparsom}</td></tr>
  <tr><td>{-løs}</td><td>bez-</td><td>{arbeid → arbeidsløs}, {håp → håpløs}</td></tr>
  <tr><td>{-bar}</td><td>-telný</td><td>{bruke → brukbar}, {lese → lesbar}</td></tr>
  <tr><td>{-vis}</td><td>-ně, příslovce</td><td>{heldig → heldigvis}, {vanlig → vanligvis}</td></tr></table>`,
  ex: [['Barnehagen åpner klokka sju.', 'Školka otevírá v sedm.'], ['Det er umulig å finne parkering.', 'Je nemožné najít parkování.'], ['Vi har et godt samarbeid.', 'Máme dobrou spolupráci.'],
    ['Heldigvis gikk alt bra.', 'Naštěstí všechno dobře dopadlo.'], ['Arbeidsledigheten har økt.', 'Nezaměstnanost vzrostla.'], ['Det var en misforståelse.', 'To bylo nedorozumění.'],
    ['Vennskap er viktig.', 'Přátelství je důležité.'], ['Husk sikkerhetsbeltet!', 'Nezapomeň na bezpečnostní pás!']],
  mistakes: [['sykkel verksted', 'sykkelverksted', 'Složeniny se píšou dohromady.'], ['arbeiddag', 'arbeidsdag', 'Spojovací -s-.'], ['et bokhylle', 'en bokhylle', 'Rod určuje poslední část (en hylle).']],
  quiz: [['mulig → ___ (nemožný)', 'umulig', ['ikkemulig', 'mismulig'], 'nemožný', 'Předpona u-.'],
    ['fri → ___ (svoboda)', 'frihet', ['friing', 'friskap'], 'svoboda', 'Přípona -het.'],
    ['arbeid + dag = ___', 'arbeidsdag', ['arbeid dag', 'arbeiddag'], 'pracovní den', 'Spojovací -s-, dohromady.'],
    ['venn → ___ (přátelství)', 'vennskap', ['vennhet', 'vennlighet'], 'přátelství', 'Přípona -skap.'],
    ['et barn + en hage → ___ barnehage', 'en', ['et', 'ei'], 'školka', 'Rod podle poslední části: en hage.'],
    ['heldig → ___ (naštěstí)', 'heldigvis', ['heldiglig', 'uheldig'], 'naštěstí', 'Přípona -vis.']],
  drills: []
},
{
  id: 'smaord', lv: 'B2', icon: '🧂', title: 'Částice jo, da, vel, nok', desc: 'Malá slova, díky kterým zníš jako Nor.',
  html: `
  <p>Norové ve větách používají malá slovíčka, která nemají přesný překlad. Mění tón věty, podobně jako česká „přece“, „asi“, „no“ nebo „vždyť“. Učebnice je často vynechávají, ale v řeči jsou všude.</p>
  <table><tr><th>Slovo</th><th>Funkce</th><th>Příklad</th></tr>
  <tr><td>{jo}</td><td>„přece, vždyť“: obě strany to vědí</td><td>{Det er jo fredag!} – Vždyť je pátek!</td></tr>
  <tr><td>{da}</td><td>změkčení, povzbuzení, „no tak“; na konci věty „ale“</td><td>{Kom da!} – No tak, pojď! · {Det går bra, da.} – Však to bude dobrý.</td></tr>
  <tr><td>{vel}</td><td>„asi, snad, ne?“: předpoklad, čekáš souhlas</td><td>{Du er vel sulten?} – Máš asi hlad, ne?</td></tr>
  <tr><td>{nok}</td><td>„určitě, asi (skoro jistě)“</td><td>{Han kommer nok snart.} – Určitě brzy přijde.</td></tr>
  <tr><td>{visst}</td><td>„prý, prej“</td><td>{Hun er visst syk.} – Prý je nemocná.</td></tr>
  <tr><td>{altså}</td><td>„takže, no“, zdůraznění</td><td>{Det var altså ikke min feil!} – No ale nebyla to moje chyba!</td></tr>
  <tr><td>{liksom}</td><td>„jakože, jako“</td><td>{Det var liksom litt rart.} – Bylo to jako trochu divný.</td></tr>
  <tr><td>{egentlig}</td><td>„vlastně“</td><td>{Hva gjør du egentlig?} – Co vlastně děláš?</td></tr>
  <tr><td>{faktisk}</td><td>„opravdu, ve skutečnosti“</td><td>{Det er faktisk sant.} – Je to opravdu pravda.</td></tr></table>
  <h4>Krátké reakce</h4>
  <p>{Ja da!} (Ale jo, jasně!) · {Nei da!} (Vůbec ne, ale ne!) · {Javel.} (Aha, dobře.) · {Å ja?} (Vážně?) · {Sant?} (Fakt?) · {Ikke sant?} (Viď?) · {Jøss!} (Jéje!) · {Uff.} (Fuj, ach jo.) · {Oi!} (Jejda!) · {Herlig!} (Paráda!)</p>
  <h4>Pozice</h4>
  <p>{jo}, {vel}, {nok}, {visst} stojí jako {ikke}: hned za slovesem v hlavní větě: {Han er jo ikke her.} · {Det blir nok fint.} {da} a {altså} často stojí na konci.</p>`,
  ex: [['Det er jo helt greit!', 'Vždyť je to úplně v pořádku!'], ['Ta en kake til, da!', 'Vezmi si ještě koláč, no tak!'], ['Du kommer vel i morgen?', 'Zítra přijdeš, ne?'],
    ['Det ordner seg nok.', 'To se určitě vyřeší.'], ['Butikken er visst stengt i dag.', 'Obchod je prý dnes zavřený.'], ['Er du sliten? – Nei da!', 'Jsi unavená? – Vůbec ne!'],
    ['Hvor bor du egentlig?', 'Kde vlastně bydlíš?'], ['Det er kaldt i dag, ikke sant?', 'Dneska je zima, viď?']],
  mistakes: [['Han er syk jo.', 'Han er jo syk.', 'jo stojí za slovesem.'], ['Ja da! (jako „ano, prosím“ ve formálním dopise)', 'Ja, takk.', 'Částice patří do mluvené řeči.']],
  quiz: [['Det er ___ fredag! (vždyť)', 'jo', ['vel', 'nok'], 'Vždyť je pátek!', 'jo = vždyť, přece.'],
    ['Du er ___ trøtt etter turen? (asi, ne?)', 'vel', ['jo', 'da'], 'Asi jsi po výletě unavená, ne?', 'vel = předpoklad.'],
    ['Han kommer ___ snart. (určitě)', 'nok', ['visst', 'liksom'], 'Určitě brzy přijde.', 'nok = skoro jistě.'],
    ['Hun er ___ syk. (prý)', 'visst', ['nok', 'jo'], 'Prý je nemocná.', 'visst = prý.'],
    ['Kom ___ ! (no tak)', 'da', ['jo', 'vel'], 'No tak, pojď!', 'da = povzbuzení.'],
    ['Er du sint? – Nei ___ !', 'da', ['jo', 'vel'], 'Zlobíš se? – Vůbec ne!', 'Nei da = ale ne.']],
  drills: []
},
{
  id: 'stil', lv: 'B2', icon: '🎭', title: 'Bokmål, nynorsk, nářečí a styl', desc: 'Formální × hovorová norština a co uslyšíš v Oslu, Bergenu a Trondheimu.',
  html: `
  <h4>Dvě spisovné normy</h4>
  <ul><li><b>Bokmål</b> („knižní jazyk“): píše ho asi 85–90 % Norů. Vychází z dánštiny. Tahle aplikace učí bokmål.</li>
  <li><b>Nynorsk</b> („nová norština“): vytvořil ho v 19. století Ivar Aasen z venkovských nářečí. Používá se hlavně na západě. Např. {eg} (jeg), {ikkje} (ikke), {kva} (hva), {kvifor} (hvorfor), {me / vi}, {heime} (hjemme).</li></ul>
  <p>Ve škole se učí obě normy. Úřady musí odpovídat v té, ve které jim napíšeš.</p>
  <h4>Nářečí</h4>
  <p>Mluvená norština nemá jednu „správnou“ výslovnost. Norové mluví nářečím i v televizi a v parlamentu.</p>
  <table><tr><th>Region</th><th>Typické</th></tr>
  <tr><td>Oslo / východ</td><td>„tlusté L“ ({blå, sola}), {dem} jako podmět, {-a} v minulém čase ({kasta}), {itte} pro ikke na venkově</td></tr>
  <tr><td>Bergen / západ</td><td>„ráčkované“ R v krku, jen dva rody (en a et, žádné ei), {eg}</td></tr>
  <tr><td>Trondheim / Trøndelag</td><td>{æ} (jeg), {ikkje}, zkracování koncovek ({kast} místo kaste)</td></tr>
  <tr><td>Sever (Nord-Norge)</td><td>{æ}, {ka} (hva), melodický projev, {mæ} (meg)</td></tr></table>
  <h4>Formální × hovorový styl</h4>
  <table><tr><th>Formálně (dopis, úřad, zkouška)</th><th>Hovorově (kamarádi, chat)</th></tr>
  <tr><td>{God dag} / {Hei}</td><td>{Hei}, {Heisann}, {Halla}</td></tr>
  <tr><td>{Med vennlig hilsen}</td><td>{Hilsen}, {Klem} (pusa)</td></tr>
  <tr><td>{Jeg ønsker å …}</td><td>{Jeg vil …}, {Jeg har lyst til å …}</td></tr>
  <tr><td>{motta}, {erverve}, {benytte}</td><td>{få}, {skaffe}, {bruke}</td></tr>
  <tr><td>{derfor}, {imidlertid}, {dessuten}</td><td>{så}, {men}, {og så}</td></tr>
  <tr><td>{ikke}, {jeg}, {meg}</td><td>{ikke}, {jæ / æ}, {mæ} (výslovnost)</td></tr></table>
  <h4>Psaní e-mailu nebo dopisu</h4>
  <p>Oslovení: {Hei Kari,} nebo jen {Hei,}. Na úřad: {Hei,} / {Til NAV}. Na konci: {Med vennlig hilsen} + jméno. Norové jsou i formálně dost neformální: {Hei} je v pořádku skoro všude.</p>`,
  ex: [['Eg kjem frå Bergen. (nynorsk)', 'Jsem z Bergenu.'], ['Æ veit ikkje. (trøndersk)', 'Nevím.'], ['Med vennlig hilsen, Eva', 'S pozdravem Eva'],
    ['Jeg ønsker å søke på stillingen.', 'Chtěla bych se ucházet o tu pozici.'], ['Halla! Skal vi ta en kaffe?', 'Čau! Dáme si kafe?'], ['Dem kommer i morra. (Oslo, hovorově)', 'Přijdou zítra.']],
  mistakes: [['Halla! (v žádosti o práci)', 'Hei, …', 'Hovorový pozdrav se do formálního dopisu nehodí.'], ['Dem er hyggelige. (psaně)', 'De er hyggelige.', 'Dem jako podmět jen v řeči.']],
  quiz: [['Kolik Norů píše bokmål?', 'asi 85–90 %', ['asi 50 %', 'asi 10 %'], 'Podíl bokmål', 'Bokmål je většinový.'],
    ['„eg, ikkje, kva“ jsou tvary …', 'nynorsk', ['bokmål', 'dánské'], 'Která norma?', 'Nynorsk.'],
    ['Formální závěr dopisu:', 'Med vennlig hilsen', ['Klem', 'Snakkes'], 'S pozdravem', 'Formálně: Med vennlig hilsen.'],
    ['Hovorově „æ“ znamená …', 'jeg', ['meg', 'hva'], 'Trøndelag a sever', 'æ = jeg.'],
    ['Formálně místo „Jeg vil søke“:', 'Jeg ønsker å søke', ['Jeg har lyst å søke', 'Æ vil søke'], 'Chtěla bych se ucházet', 'ønske å = formální „chtít“.']],
  drills: []
}
);

/* převod {norsky} na klikací text (jen u nově přidaných kapitol) */
GRAMMAR_GUIDE.forEach(g => { if (!g.html.includes('class="say"')) g.html = g.html.replace(/\{([^{}]+)\}/g, '<span class="say">$1</span>'); });
