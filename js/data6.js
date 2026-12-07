/* =========================================================
   DATA 6 – rozhovory na výběr, gramatická cvičení, zkouška nanečisto
   ========================================================= */

/* ---------- Rozhovory ----------
   uzel: { npc: [norsky, česky], opts: [[norsky, česky, další uzel | null, vysvětlení když špatně]] }
   uzel s end: true rozhovor ukončí. */
const ROLEPLAYS = [
  {
    id: 'kafe', icon: '☕', level: 'A1', title: 'Objednávka v kavárně', no: 'På kafé', who: 'Barista',
    setting: 'Stojíš u pultu v kavárně v Oslu a chceš si něco dát.',
    nodes: {
      start: { npc: ['Hei! Hva skal det være?', 'Ahoj! Co to bude?'], opts: [
        ['Jeg vil gjerne ha en kaffe, takk.', 'Dala bych si kávu, prosím.', 'size'],
        ['En kanelbolle, takk.', 'Skořicového šneka, prosím.', 'drink'],
        ['Jeg har det bra, takk.', 'Mám se dobře, díky.', null, 'Barista se neptá, jak se máš, ale co si dáš.']] },
      size: { npc: ['Stor eller liten?', 'Velkou, nebo malou?'], opts: [
        ['Stor, takk.', 'Velkou, prosím.', 'more'],
        ['Liten, takk.', 'Malou, prosím.', 'more'],
        ['Ja, takk.', 'Ano, děkuju.', null, 'Na otázku „velkou, nebo malou?“ nejde odpovědět „ano“.']] },
      drink: { npc: ['Selvfølgelig. Noe å drikke?', 'Samozřejmě. Něco k pití?'], opts: [
        ['Ja, en kaffe, takk.', 'Ano, kávu, prosím.', 'size'],
        ['Nei takk, det er alt.', 'Ne, děkuju, to je všechno.', 'here'],
        ['Klokka er tre.', 'Jsou tři hodiny.', null, 'Ptá se na pití, ne kolik je hodin.']] },
      more: { npc: ['Noe mer?', 'Ještě něco?'], opts: [
        ['Nei takk, det er alt.', 'Ne, děkuju, to je všechno.', 'here'],
        ['Ja, en kanelbolle også.', 'Ano, ještě skořicového šneka.', 'here'],
        ['Jeg kommer fra Tsjekkia.', 'Jsem z Česka.', null, '„Noe mer?“ znamená „Ještě něco?“.']] },
      here: { npc: ['Spise her eller ta med?', 'Tady, nebo s sebou?'], opts: [
        ['Her, takk.', 'Tady, prosím.', 'pay'],
        ['Ta med, takk.', 'S sebou, prosím.', 'pay'],
        ['Det er greit.', 'To je v pohodě.', null, 'Musíš vybrat: her (tady), nebo ta med (s sebou).']] },
      pay: { npc: ['Det blir 84 kroner. Kort eller Vipps?', 'Bude to 84 korun. Kartou, nebo přes Vipps?'], opts: [
        ['Kort, takk.', 'Kartou, prosím.', 'end'],
        ['Jeg betaler med Vipps.', 'Zaplatím přes Vipps.', 'end'],
        ['Hvor mye koster det?', 'Kolik to stojí?', null, 'Cenu už řekla: 84 korun (åttifire kroner).']] },
      end: { npc: ['Tusen takk! Ha en fin dag!', 'Moc děkuju! Hezký den!'], end: true }
    }
  },
  {
    id: 'nabo', icon: '🏠', level: 'A1', title: 'Nový soused', no: 'Ny nabo', who: 'Ola',
    setting: 'Na schodech potkáš souseda. Právě ses nastěhovala.',
    nodes: {
      start: { npc: ['Hei! Er du den nye naboen?', 'Ahoj! Ty jsi ta nová sousedka?'], opts: [
        ['Ja, jeg flyttet inn i går.', 'Ano, nastěhovala jsem se včera.', 'name'],
        ['Ja! Jeg heter Anna.', 'Ano! Jmenuju se Anna.', 'from'],
        ['Nei, jeg er ikke sulten.', 'Ne, nemám hlad.', null, '„Naboen“ je soused, ne jídlo 🙂']] },
      name: { npc: ['Velkommen! Jeg heter Ola. Hva heter du?', 'Vítej! Jmenuju se Ola. Jak se jmenuješ ty?'], opts: [
        ['Jeg heter Anna. Hyggelig!', 'Jmenuju se Anna. Těší mě!', 'from'],
        ['Anna. Hyggelig å treffe deg!', 'Anna. Ráda tě poznávám!', 'from'],
        ['Jeg bor i tredje etasje.', 'Bydlím ve třetím podlaží.', null, 'Ptá se na jméno: Hva heter du?']] },
      from: { npc: ['Hyggelig! Hvor kommer du fra?', 'Těší mě! Odkud jsi?'], opts: [
        ['Jeg kommer fra Tsjekkia.', 'Jsem z Česka.', 'work'],
        ['Fra Brno, i Tsjekkia.', 'Z Brna, z Česka.', 'work'],
        ['Jeg er tjuefem år.', 'Je mi pětadvacet.', null, '„Hvor kommer du fra?“ = Odkud jsi?']] },
      work: { npc: ['Så spennende! Hva gjør du her i Norge?', 'To je zajímavé! Co tady v Norsku děláš?'], opts: [
        ['Jeg jobber som sykepleier.', 'Pracuju jako zdravotní sestra.', 'norsk'],
        ['Jeg studerer på universitetet.', 'Studuju na univerzitě.', 'norsk'],
        ['Jeg liker pizza.', 'Mám ráda pizzu.', null, 'Ptá se, co tu děláš: práci, nebo školu.']] },
      norsk: { npc: ['Du snakker jo godt norsk!', 'Ty ale mluvíš dobře norsky!'], opts: [
        ['Takk! Jeg øver hver dag.', 'Díky! Cvičím každý den.', 'dugnad'],
        ['Takk, men bare litt.', 'Díky, ale jen trochu.', 'dugnad'],
        ['Nei.', 'Ne.', null, 'Na pochvalu se v Norsku odpovídá „Takk!“.']] },
      dugnad: { npc: ['Forresten, vi har dugnad på lørdag. Blir du med?', 'Mimochodem, v sobotu máme dugnad. Přidáš se?'], opts: [
        ['Ja, gjerne! Når begynner det?', 'Jo, ráda! Kdy to začíná?', 'yes'],
        ['Beklager, jeg er bortreist på lørdag.', 'Promiň, v sobotu jsem pryč.', 'no'],
        ['Hva er klokka?', 'Kolik je hodin?', null, 'Ptá se, jestli přijdeš na sousedskou brigádu (dugnad).']] },
      yes: { npc: ['Klokka ti. Det blir pølser etterpå! Vi ses!', 'V deset. Potom budou párky! Uvidíme se!'], end: true },
      no: { npc: ['Ikke noe problem. Vi ses!', 'To nevadí. Uvidíme se!'], end: true }
    }
  },
  {
    id: 'klaer', icon: '🧥', level: 'A2', title: 'V obchodě s oblečením', no: 'I klesbutikken', who: 'Prodavačka',
    setting: 'Potřebuješ novou bundu na norskou zimu.',
    nodes: {
      start: { npc: ['Hei! Trenger du hjelp?', 'Dobrý den! Potřebujete pomoct?'], opts: [
        ['Ja, jeg ser etter en vinterjakke.', 'Ano, hledám zimní bundu.', 'size'],
        ['Nei takk, jeg bare ser.', 'Ne, děkuju, jen se dívám.', 'later'],
        ['Jeg er sulten.', 'Mám hlad.', null, 'Jsi v obchodě s oblečením, ne v restauraci.']] },
      later: { npc: ['Bare si fra hvis du trenger noe!', 'Řekněte, kdybyste něco potřebovala!'], opts: [
        ['Unnskyld, har dere denne jakka i medium?', 'Promiňte, máte tuhle bundu ve velikosti M?', 'have'],
        ['Takk, det skal jeg gjøre.', 'Díky, to udělám.', 'size2'],
        ['God natt!', 'Dobrou noc!', null, 'Dobrou noc se v obchodě neříká 🙂']] },
      size2: { npc: ['Har du funnet noe?', 'Našla jste něco?'], opts: [
        ['Ja, men jeg trenger en større størrelse.', 'Ano, ale potřebuju větší velikost.', 'size'],
        ['Hun er norsk.', 'Ona je Norka.', null, 'Ptá se, jestli jsi něco našla.']] },
      size: { npc: ['Hvilken størrelse bruker du?', 'Jakou velikost nosíte?'], opts: [
        ['Medium, tror jeg.', 'Myslím, že M.', 'have'],
        ['Jeg bruker 38.', 'Nosím 38.', 'have'],
        ['Den er rød.', 'Je červená.', null, 'Ptá se na velikost, ne na barvu.']] },
      have: { npc: ['Her er en i medium. Vil du prøve den?', 'Tady je jedna v M. Chcete si ji vyzkoušet?'], opts: [
        ['Ja, hvor er prøverommet?', 'Ano, kde je zkušební kabinka?', 'try'],
        ['Nei, den er for dyr.', 'Ne, je moc drahá.', 'bye'],
        ['Ha det!', 'Ahoj!', null, 'Ještě nekončíš, ptá se, jestli si bundu zkusíš.']] },
      try: { npc: ['Der borte, til venstre. … Passet den?', 'Tamhle vlevo. … Padla vám?'], opts: [
        ['Ja, den passer perfekt! Jeg tar den.', 'Ano, padne perfektně! Beru ji.', 'pay'],
        ['Den er litt for liten. Har dere large?', 'Je trochu malá. Máte L?', 'large'],
        ['Jeg liker ikke kaffe.', 'Nemám ráda kávu.', null, '„Passet den?“ = Padla vám?']] },
      large: { npc: ['Dessverre ikke i blått, men vi har den i svart.', 'V modré bohužel ne, ale máme ji v černé.'], opts: [
        ['Fint, jeg prøver den svarte.', 'Fajn, zkusím tu černou.', 'pay'],
        ['Nei takk, da venter jeg.', 'Ne, děkuju, tak počkám.', 'bye'],
        ['Hvor er toalettet?', 'Kde je záchod?', null, 'Nabízí ti černou barvu. Chceš ji?']] },
      pay: { npc: ['Flott! Det blir 1200 kroner. Vil du ha pose?', 'Výborně! Bude to 1200 korun. Chcete tašku?'], opts: [
        ['Nei takk, jeg har med egen pose.', 'Ne, děkuju, mám vlastní tašku.', 'end'],
        ['Ja takk.', 'Ano, prosím.', 'end'],
        ['Jeg heter Anna.', 'Jmenuju se Anna.', null, 'Ptá se, jestli chceš tašku (pose).']] },
      end: { npc: ['Takk for handelen! Ha en fin dag.', 'Děkujeme za nákup! Hezký den.'], end: true },
      bye: { npc: ['Helt i orden. Velkommen tilbake!', 'V pořádku. Přijďte zas!'], end: true }
    }
  },
  {
    id: 'lege', icon: '🩺', level: 'A2', title: 'U lékaře', no: 'Hos legen', who: 'Lékař',
    setting: 'Bolí tě v krku a máš teplotu. Jsi na prohlídce u praktického lékaře (fastlege).',
    nodes: {
      start: { npc: ['Hei, kom inn. Hva kan jeg hjelpe deg med?', 'Dobrý den, pojďte dál. S čím vám můžu pomoct?'], opts: [
        ['Jeg har vondt i halsen.', 'Bolí mě v krku.', 'long'],
        ['Jeg har feber og hodepine.', 'Mám horečku a bolí mě hlava.', 'long'],
        ['Jeg vil gjerne bestille et bord.', 'Chtěla bych rezervovat stůl.', null, 'To se říká v restauraci, ne u lékaře.']] },
      long: { npc: ['Hvor lenge har du hatt det sånn?', 'Jak dlouho to máte?'], opts: [
        ['Siden mandag.', 'Od pondělí.', 'temp'],
        ['I tre dager.', 'Tři dny.', 'temp'],
        ['Klokka tre.', 'Ve tři hodiny.', null, 'Ptá se „jak dlouho“, ne „v kolik“.']] },
      temp: { npc: ['Har du målt temperaturen?', 'Měřila jste si teplotu?'], opts: [
        ['Ja, jeg hadde 38,5 i går.', 'Ano, včera jsem měla 38,5.', 'look'],
        ['Nei, det har jeg ikke.', 'Ne, neměřila.', 'look'],
        ['Jeg er tretti år.', 'Je mi třicet.', null, 'Ptá se na teplotu, ne na věk.']] },
      look: { npc: ['Jeg skal se i halsen din. Gap opp og si «aaa».', 'Podívám se vám do krku. Otevřete pusu a řekněte „ááá“.'], opts: [
        ['Aaa…', 'Ááá…', 'result'],
        ['Nei takk.', 'Ne, děkuju.', null, 'U lékaře „ne, děkuju“ nepomůže 😉']] },
      result: { npc: ['Det er en virusinfeksjon. Hvil og drikk mye vann.', 'Je to virová infekce. Odpočívejte a pijte hodně vody.'], opts: [
        ['Trenger jeg sykemelding?', 'Potřebuju neschopenku?', 'sick'],
        ['Takk for hjelpen!', 'Díky za pomoc!', 'end'],
        ['Hvor er stasjonen?', 'Kde je nádraží?', null, 'Zeptej se na něco k nemoci, nebo poděkuj.']] },
      sick: { npc: ['Ja, jeg skriver ut en sykemelding for tre dager.', 'Ano, vypíšu vám neschopenku na tři dny.'], opts: [
        ['Tusen takk!', 'Moc děkuju!', 'end'],
        ['Kan jeg få en kaffe?', 'Můžu dostat kávu?', null, 'Teď stačí poděkovat.']] },
      end: { npc: ['God bedring!', 'Brzy se uzdravte!'], end: true }
    }
  },
  {
    id: 'tog', icon: '🚆', level: 'A2', title: 'Na nádraží', no: 'På stasjonen', who: 'Pokladní',
    setting: 'Chceš jet vlakem z Osla do Bergenu a kupuješ jízdenku u přepážky.',
    nodes: {
      start: { npc: ['Hei, hvor skal du reise?', 'Dobrý den, kam chcete jet?'], opts: [
        ['Jeg skal til Bergen.', 'Jedu do Bergenu.', 'when'],
        ['En billett til Bergen, takk.', 'Jednu jízdenku do Bergenu, prosím.', 'when'],
        ['Jeg kommer fra Bergen.', 'Jsem z Bergenu.', null, 'Ptá se, KAM jedeš: til Bergen.']] },
      when: { npc: ['Når vil du reise?', 'Kdy chcete jet?'], opts: [
        ['I morgen tidlig.', 'Zítra brzy ráno.', 'ret'],
        ['Med toget klokka åtte.', 'Vlakem v osm.', 'ret'],
        ['I to timer.', 'Dvě hodiny.', null, '„Når?“ = Kdy? Odpověz časem nebo dnem.']] },
      ret: { npc: ['Én vei eller tur-retur?', 'Jednosměrnou, nebo zpáteční?'], opts: [
        ['Tur-retur, takk.', 'Zpáteční, prosím.', 'seat'],
        ['Bare én vei.', 'Jen jednosměrnou.', 'seat'],
        ['Ja, gjerne.', 'Ano, rád/a.', null, 'Musíš vybrat: én vei (jedním směrem), nebo tur-retur.']] },
      seat: { npc: ['Vil du ha vindusplass?', 'Chcete místo u okna?'], opts: [
        ['Ja, gjerne! Det er en fin tur.', 'Ano, ráda! Je to krásná cesta.', 'pay'],
        ['Nei, det spiller ingen rolle.', 'Ne, na tom nezáleží.', 'pay'],
        ['Vinduet er åpent.', 'Okno je otevřené.', null, 'Nabízí ti místo u okna (vindusplass).']] },
      pay: { npc: ['Det blir 849 kroner. Toget går fra spor 3.', 'Bude to 849 korun. Vlak jede z koleje 3.'], opts: [
        ['Takk! Hvor lang tid tar turen?', 'Díky! Jak dlouho cesta trvá?', 'time'],
        ['Takk, ha en fin dag!', 'Díky, hezký den!', 'end'],
        ['Spor tre? Er det en sport?', 'Kolej tři? To je sport?', null, '„Spor“ je kolej, nástupiště.']] },
      time: { npc: ['Cirka sju timer. Det er en av verdens vakreste togturer!', 'Asi sedm hodin. Je to jedna z nejkrásnějších cest vlakem na světě!'], opts: [
        ['Så flott! Tusen takk.', 'To je skvělé! Moc děkuju.', 'end']] },
      end: { npc: ['God tur!', 'Šťastnou cestu!'], end: true }
    }
  }
];

/* ---------- Gramatika: předložky ----------
   [věta s ___, správně, česky, vysvětlení, také správně?] */
const PREP_Q = [
  ['Jeg bor ___ Oslo.', 'i', 'Bydlím v Oslu.', 'Města a země: i (i Oslo, i Norge).'],
  ['Vi møtes ___ kafeen.', 'på', 'Sejdeme se v kavárně.', 'Kavárna, restaurace, pošta, kino: på.'],
  ['Jeg skal ___ butikken.', 'på', 'Jdu do obchodu.', 'Do obchodu: på butikken (jde i til butikken).', ['til']],
  ['Hun reiser ___ Bergen i morgen.', 'til', 'Zítra jede do Bergenu.', 'Směr kam: til.'],
  ['Boka ligger ___ bordet.', 'på', 'Kniha leží na stole.', 'Na povrchu: på.'],
  ['Melken står ___ kjøleskapet.', 'i', 'Mléko je v lednici.', 'Uvnitř něčeho: i.'],
  ['Jeg kommer ___ Tsjekkia.', 'fra', 'Jsem z Česka.', 'Odkud: fra.'],
  ['Jeg jobber ___ et sykehus.', 'på', 'Pracuji v nemocnici.', 'Pracoviště: på (på sykehus, på kontoret, på skolen).'],
  ['Barna er ___ skolen.', 'på', 'Děti jsou ve škole.', 'Škola, univerzita, práce: på.'],
  ['Vi drar ___ hytta i helga.', 'på', 'O víkendu jedeme na chatu.', 'Na chatu: på hytta (i til hytta).', ['til']],
  ['Kaffe ___ melk, takk.', 'med', 'Kávu s mlékem, prosím.', 'S něčím: med.'],
  ['Jeg er glad ___ deg.', 'i', 'Mám tě rád/a.', 'Pevné spojení: være glad i noen = mít rád.'],
  ['Vi snakker ___ været.', 'om', 'Mluvíme o počasí.', 'O čem: om.'],
  ['Takk ___ maten!', 'for', 'Díky za jídlo!', 'Děkovat za: takk for.'],
  ['Jeg har bodd her ___ to år.', 'i', 'Bydlím tu dva roky.', 'Jak dlouho: i (i to år, i tre dager).'],
  ['Vi ses ___ mandag.', 'på', 'Uvidíme se v pondělí.', 'Dny v týdnu: på (på mandag).'],
  ['Jeg har bursdag ___ mai.', 'i', 'Narozeniny mám v květnu.', 'Měsíce: i (i mai).'],
  ['Hun bor ___ landet.', 'på', 'Bydlí na venkově.', 'Pevné spojení: på landet = na venkově.'],
  ['Jeg venter ___ bussen.', 'på', 'Čekám na autobus.', 'Čekat na: vente på.'],
  ['Han er gift ___ en nordmann.', 'med', 'Je ženatý s Norkou.', 'Ženatý/vdaná s: gift med.'],
  ['Hva er dette ___ norsk?', 'på', 'Co je tohle norsky?', 'V jazyce: på norsk, på engelsk.'],
  ['Jeg går ___ jobb klokka åtte.', 'på', 'Do práce chodím v osm.', 'Do práce: på jobb.'],
  ['Hun er ___ Bergen nå.', 'i', 'Teď je v Bergenu.', 'Ve městě: i.'],
  ['Vi skal reise ___ fly.', 'med', 'Poletíme letadlem.', 'Dopravním prostředkem: med (med fly, med tog).']
];
const PREPS = ['i', 'på', 'til', 'fra', 'med', 'om', 'for', 'av'];

/* ---------- Gramatika: přídavná jména ----------
   [základ, střední rod, množné/určité, česky] */
const ADJ = {
  stor: ['stor', 'stort', 'store', 'velký'], fin: ['fin', 'fint', 'fine', 'pěkný'], ny: ['ny', 'nytt', 'nye', 'nový'],
  gammel: ['gammel', 'gammelt', 'gamle', 'starý'], dyr: ['dyr', 'dyrt', 'dyre', 'drahý'], billig: ['billig', 'billig', 'billige', 'levný'],
  rød: ['rød', 'rødt', 'røde', 'červený'], hvit: ['hvit', 'hvitt', 'hvite', 'bílý'], god: ['god', 'godt', 'gode', 'dobrý'],
  varm: ['varm', 'varmt', 'varme', 'teplý'], kald: ['kald', 'kaldt', 'kalde', 'studený'], norsk: ['norsk', 'norsk', 'norske', 'norský'],
  pen: ['pen', 'pent', 'pene', 'hezký'], lang: ['lang', 'langt', 'lange', 'dlouhý']
};
/* [člen, slovo, množné, určité, česky, přídavná jména která se hodí] */
const ADJ_NOUNS = [
  ['en', 'bil', 'biler', 'bilen', 'auto', ['stor', 'ny', 'gammel', 'dyr', 'billig', 'rød', 'hvit', 'fin']],
  ['et', 'hus', 'hus', 'huset', 'dům', ['stor', 'ny', 'gammel', 'dyr', 'rød', 'hvit', 'fin', 'varm', 'kald']],
  ['ei', 'bok', 'bøker', 'boka', 'kniha', ['ny', 'gammel', 'god', 'lang', 'norsk', 'fin', 'dyr', 'billig']],
  ['en', 'jakke', 'jakker', 'jakken', 'bunda', ['ny', 'varm', 'rød', 'hvit', 'dyr', 'billig', 'lang', 'fin', 'pen']],
  ['et', 'eple', 'epler', 'eplet', 'jablko', ['stor', 'rød', 'god', 'fin']],
  ['ei', 'hytte', 'hytter', 'hytta', 'chata', ['stor', 'ny', 'gammel', 'rød', 'varm', 'kald', 'fin', 'pen']],
  ['en', 'kopp', 'kopper', 'koppen', 'hrnek', ['stor', 'hvit', 'varm', 'ny', 'fin']],
  ['et', 'glass', 'glass', 'glasset', 'sklenice', ['stor', 'kald', 'fin', 'ny']],
  ['en', 'film', 'filmer', 'filmen', 'film', ['god', 'lang', 'ny', 'gammel', 'norsk']],
  ['et', 'land', 'land', 'landet', 'země', ['stor', 'kald', 'fin', 'pen', 'gammel']],
  ['en', 'dag', 'dager', 'dagen', 'den', ['fin', 'lang', 'kald', 'varm', 'god']]
];

/* ---------- Gramatika: zájmena ----------
   [věta, správně, [špatně], česká nápověda, vysvětlení, také správně?] */
const PRON_Q = [
  ['___ heter Anna.', 'Jeg', ['Meg', 'Min'], '(já)', 'Podmět: jeg.'],
  ['Kan du hjelpe ___?', 'meg', ['jeg', 'min'], '(mi)', 'Předmět: meg.'],
  ['Dette er ___ bil.', 'min', ['mitt', 'mine'], '(moje auto)', 'en bil → min.'],
  ['Dette er ___ hus.', 'mitt', ['min', 'mine'], '(můj dům)', 'et hus → mitt.'],
  ['Dette er ___ bøker.', 'mine', ['min', 'mitt'], '(moje knihy)', 'Množné číslo → mine.'],
  ['Er dette ___ jakke?', 'din', ['ditt', 'dine'], '(tvoje bunda)', 'en jakke → din.'],
  ['Er dette ___ glass?', 'ditt', ['din', 'dine'], '(tvoje sklenice)', 'et glass → ditt.'],
  ['Vi ses! Jeg ringer ___ i morgen.', 'deg', ['du', 'din'], '(ti)', 'Předmět: deg.'],
  ['___ bor i Bergen.', 'De', ['Dem', 'Deres'], '(oni)', 'Podmět: de.'],
  ['Jeg ringer ___ i kveld.', 'dem', ['de', 'deres'], '(jim)', 'Předmět: dem.'],
  ['Kan du hjelpe ___?', 'oss', ['vi', 'vår'], '(nám)', 'Předmět: oss.'],
  ['Det er ___ hytte.', 'vår', ['vårt', 'våre'], '(naše chata)', 'ei hytte → vår.'],
  ['Det er ___ hus.', 'vårt', ['vår', 'våre'], '(náš dům)', 'et hus → vårt.'],
  ['Hun ga ___ en gave.', 'ham', ['han', 'hans'], '(jemu)', 'Předmět: ham (v řeči i han).', ['han']],
  ['Kari vasker ___ bil.', 'sin', ['hennes', 'hun'], '(svoje vlastní auto)', 'Patří podmětu (Kari) → sin.'],
  ['Kari vasker ___ bil.', 'hennes', ['sin', 'hun'], '(auto jiné ženy)', 'Patří někomu jinému → hennes.'],
  ['Per besøker ___ mor.', 'sin', ['hans', 'han'], '(svou mámu)', 'Patří podmětu (Per) → sin.'],
  ['Jeg kjenner ___. Hun er norsk.', 'henne', ['hun', 'hennes'], '(ji)', 'Předmět: henne.'],
  ['Hvor er nøklene? Jeg finner ___ ikke.', 'dem', ['de', 'den'], '(je)', 'Množné číslo, předmět: dem.'],
  ['Hvor er boka? Jeg finner ___ ikke.', 'den', ['det', 'dem'], '(ji – tu knihu)', 'Věc rodu en/ei → den.'],
  ['Hvor er eplet? Jeg spiste ___.', 'det', ['den', 'dem'], '(ho – to jablko)', 'Věc rodu et → det.']
];

/* ---------- Zkouška nanečisto A2 ---------- */
const EXAM_READ = [
  { title: 'Beskjed fra skolen', text: 'Hei alle foreldre! Fredag 14. juni er siste skoledag før sommerferien. Skolen slutter klokka 12. Vi har sommeravslutning i gymsalen klokka 11, og alle foreldre er velkomne. Ta gjerne med kake eller frukt! Skolen begynner igjen mandag 19. august. God sommer! Hilsen rektor',
    q: [['Kdy končí škola poslední den?', 've 12 hodin', 'v 11 hodin', 've 14 hodin', 'v 19 hodin'],
        ['Co mají rodiče přinést?', 'koláč nebo ovoce', 'dárek pro učitele', 'peníze', 'nic'],
        ['Kdy začíná nový školní rok?', '19. srpna', '14. června', '1. září', '11. srpna']] },
  { title: 'Annonse: sykkel til salgs', text: 'Selger damesykkel, blå, 7 gir. Sykkelen er tre år gammel, men i veldig god stand. Ny pris var 6000 kroner – nå 2500 kroner. Hjelm følger med. Kan hentes på Majorstuen. Send SMS til 912 34 567, ikke ring etter klokka 21.',
    q: [['Kolik kolo stojí teď?', '2500 korun', '6000 korun', '3000 korun', '7000 korun'],
        ['Co dostaneš navíc?', 'helmu', 'zámek', 'košík', 'nic'],
        ['Co se nemá dělat?', 'volat po 21. hodině', 'posílat SMS', 'přijet na Majorstuen', 'ptát se na kolo']] },
  { title: 'E-post fra jobben', text: 'Hei Anna! Møtet i morgen er flyttet fra klokka ni til klokka ti, fordi Per er syk. Vi skal være i møterom 3 i andre etasje, ikke i kantina. Kan du ta med rapporten fra forrige uke? Takk! Hilsen Lise',
    q: [['Proč je schůzka přesunutá?', 'Per je nemocný', 'Lise nemá čas', 'zasedačka je obsazená', 'Anna přijde pozdě'],
        ['Kde bude schůzka?', 'v zasedačce 3', 'v kantýně', 'v přízemí', 'online'],
        ['Co má Anna přinést?', 'zprávu z minulého týdne', 'kávu', 'počítač', 'nic']] },
  { title: 'Treningssenteret', text: 'Fra 1. januar har vi nye åpningstider. Mandag til fredag åpner vi klokka seks og stenger klokka 22. I helgene er vi åpne fra ni til åtte. Yoga er nå på tirsdager og torsdager klokka 18. Nye medlemmer får første måned gratis!',
    q: [['V kolik se otevírá ve všední dny?', 'v 6 hodin', 'v 9 hodin', 'v 8 hodin', 've 22 hodin'],
        ['Kdy je jóga?', 'v úterý a ve čtvrtek', 'v pondělí a v pátek', 'o víkendu', 'každý den'],
        ['Co dostanou noví členové?', 'první měsíc zdarma', 'ručník', 'slevu na jógu', 'tričko']] }
];
const EXAM_LISTEN = [
  { text: 'Neste stasjon er Lillestrøm. Toget er forsinket med ti minutter. Vi beklager.',
    q: [['Jaká je další stanice?', 'Lillestrøm', 'Oslo S', 'Drammen', 'Gardermoen'], ['O kolik má vlak zpoždění?', '10 minut', '2 minuty', '20 minut', 'nemá zpoždění']] },
  { text: 'Hei, det er Martin. Jeg kommer ikke på trening i kveld, fordi jeg må jobbe. Kan vi heller løpe på torsdag? Ring meg!',
    q: [['Proč Martin nepřijde?', 'musí pracovat', 'je nemocný', 'nemá boty', 'jede na výlet'], ['Kdy chce běhat?', 've čtvrtek', 'v úterý', 'dnes večer', 'v sobotu']] },
  { text: 'Hei! I dag er det tilbud på jordbær: to kurver for femti kroner. Og alle brød koster bare tjue kroner etter klokka seks.',
    q: [['Kolik stojí dva košíky jahod?', '50 korun', '20 korun', '25 korun', '60 korun'], ['Kdy je chleba levnější?', 'po šesté hodině', 'ráno', 'celý den', 'v neděli']] },
  { text: 'I morgen blir det regn på Vestlandet, men sol i Oslo. Temperaturen blir mellom femten og atten grader.',
    q: [['Kde bude zítra pršet?', 'na západě Norska', 'v Oslu', 'všude', 'nikde'], ['Jaké budou teploty?', '15–18 °C', '5–8 °C', '25–28 °C', '50–80 °C']] },
  { text: 'Velkommen til Café Fjord. Dagens suppe er fiskesuppe. Kjøkkenet stenger klokka ni, men baren er åpen til midnatt.',
    q: [['Jaká je polévka dne?', 'rybí', 'rajská', 'zeleninová', 'houbová'], ['Kdy zavírá kuchyně?', 'v 9 hodin', 'o půlnoci', 'v 7 hodin', 'v 10 hodin']] }
];
const EXAM_WRITE = [
  { task: 'Napiš SMS kamarádce Kari: v sobotu nemůžeš přijít na oslavu. Omluv se, napiš proč a navrhni jiný den.',
    model: 'Hei Kari! Takk for invitasjonen, men jeg kan dessverre ikke komme på lørdag. Jeg må jobbe hele dagen. Kan vi ses på søndag i stedet? Kanskje vi kan ta en kaffe på byen? Klem fra Anna' },
  { task: 'Napiš e-mail pronajímateli: v bytě nefunguje sprcha. Popiš problém a zeptej se, kdy může přijít opravář.',
    model: 'Hei! Jeg bor i leiligheten i Storgata 5. Dusjen virker ikke, det kommer bare kaldt vann. Kan du sende en rørlegger? Når passer det for deg? Jeg er hjemme etter klokka fire. Hilsen Anna Nováková' },
  { task: 'Napiš krátký text o sobě: jak se jmenuješ, odkud jsi, kde bydlíš, co děláš a co ráda děláš ve volném čase.',
    model: 'Jeg heter Anna, og jeg kommer fra Tsjekkia. Nå bor jeg i Oslo. Jeg jobber som sykepleier på et sykehus. I fritiden liker jeg å gå på tur i skogen og lese bøker. Jeg lærer norsk hver dag.' }
];
