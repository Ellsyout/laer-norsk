/* =========================================================
   DATA 5 – čtení (pověsti a texty ze života), ilustrace, těžké zvuky
   Pověsti jsou vlastní zjednodušená převyprávění lidových příběhů.
   ========================================================= */

/* ---------- Ilustrace (jednoduché SVG, tlumené barvy) ---------- */
const ART = (() => {
  const C = '#e9e4d6';          // krémová linka
  const stars = (seed, n = 26) => {
    let s = seed, out = '';
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) out += `<circle cx="${(r() * 640).toFixed(0)}" cy="${(r() * 120).toFixed(0)}" r="${(r() * 1.2 + .3).toFixed(1)}" fill="${C}" opacity="${(r() * .5 + .2).toFixed(2)}"/>`;
    return out;
  };
  const wrap = (id, label, top, bottom, inner, seed) => `<svg class="art" viewBox="0 0 640 240" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="640" height="240" fill="url(#sky-${id})"/>${stars(seed)}${inner}</svg>`;
  const tree = (x, h, fill) => `<polygon points="${x},${240 - h} ${x - h * .2},${240 - h * .45} ${x - h * .1},${240 - h * .45} ${x - h * .26},240 ${x + h * .26},240 ${x + h * .1},${240 - h * .45} ${x + h * .2},${240 - h * .45}" fill="${fill}"/>`;
  const waves = (y0, n, op) => Array.from({ length: n }, (_, i) => {
    const y = y0 + i * 12, off = (i % 2) * 30;
    return `<path d="M${-20 + off},${y} q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="${C}" stroke-width="1" opacity="${op}"/>`;
  }).join('');

  return {
    bukkene: wrap('bukkene', 'Tři kozlové na mostě nad řekou, pod mostem svítí oči trolla', '#0a1428', '#1d3456', `
      <circle cx="530" cy="52" r="20" fill="${C}" opacity=".9"/>
      <polygon points="0,175 70,110 120,145 200,80 290,150 370,95 450,150 540,90 640,160 640,240 0,240" fill="#1b3152"/>
      <rect y="196" width="640" height="44" fill="#0c1d38"/>${waves(206, 3, .25)}
      <path d="M0,200 L140,182 L140,240 L0,240 Z M640,200 L500,182 L500,240 L640,240 Z" fill="#132744"/>
      <path d="M140,182 Q320,118 500,182" fill="none" stroke="${C}" stroke-width="4"/>
      <path d="M140,170 Q320,106 500,170" fill="none" stroke="${C}" stroke-width="1.5" opacity=".8"/>
      ${[180, 230, 280, 330, 380, 430, 470].map(x => { const t = (x - 140) / 360, y = 182 - 128 * t * (1 - t), y2 = 170 - 128 * t * (1 - t); return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y2}" stroke="${C}" stroke-width="1.2" opacity=".8"/>`; }).join('')}
      <path d="M170,240 Q320,150 470,240" fill="#081428" opacity=".85"/>
      <circle cx="309" cy="206" r="3.2" fill="#f2b84b"/><circle cx="327" cy="205" r="3.2" fill="#f2b84b"/>
      <circle cx="318" cy="206" r="14" fill="#f2b84b" opacity=".08"/>
      ${[[215, 1], [262, 1.25], [390, 1.6]].map(([x, s]) => { const t = (x - 140) / 360, y = 182 - 128 * t * (1 - t); return `<g transform="translate(${x},${y - 14 * s}) scale(${s})" fill="${C}"><ellipse cx="0" cy="0" rx="12" ry="6"/><circle cx="12" cy="-5" r="3.6"/><path d="M11,-8 q4,-8 -2,-11" fill="none" stroke="${C}" stroke-width="1.6"/><line x1="-8" y1="4" x2="-8" y2="13" stroke="${C}" stroke-width="1.8"/><line x1="-3" y1="4" x2="-3" y2="13" stroke="${C}" stroke-width="1.8"/><line x1="5" y1="4" x2="5" y2="13" stroke="${C}" stroke-width="1.8"/><line x1="9" y1="4" x2="9" y2="13" stroke="${C}" stroke-width="1.8"/></g>`; }).join('')}`, 7),

    askeladden: wrap('askeladden', 'Malý chlapec s batohem v lese, mezi stromy stojí obrovský troll', '#0b1a2e', '#1f3a4f', `
      <polygon points="0,150 90,90 160,130 250,70 340,140 430,85 520,135 640,95 640,240 0,240" fill="#1a3048"/>
      <path d="M380,240 C372,170 392,122 436,106 C426,86 442,58 470,60 C498,58 510,86 500,106 C546,120 562,172 556,240 Z" fill="#26425d"/>
      <ellipse cx="489" cy="90" rx="11" ry="7" fill="#2f4f6c"/>
      <circle cx="461" cy="80" r="2.6" fill="#f2b84b"/><circle cx="477" cy="79" r="2.6" fill="#f2b84b"/>
      <path d="M420,150 q-30,20 -36,50" fill="none" stroke="#2f4f6c" stroke-width="10" stroke-linecap="round"/>
      ${[[30, 150], [70, 120], [110, 165], [560, 175], [600, 140], [630, 110], [340, 120]].map(([x, h]) => tree(x, h, '#0e2034')).join('')}
      ${[[150, 95], [260, 80], [520, 90]].map(([x, h]) => tree(x, h, '#122a40')).join('')}
      <g transform="translate(215,196)" fill="${C}"><circle cx="0" cy="-26" r="5"/><path d="M-6,-20 L6,-20 L9,4 L-9,4 Z"/><rect x="-14" y="-18" width="8" height="12" rx="2" opacity=".85"/><line x1="-5" y1="4" x2="-6" y2="20" stroke="${C}" stroke-width="2.4"/><line x1="5" y1="4" x2="6" y2="20" stroke="${C}" stroke-width="2.4"/></g>
      <rect y="228" width="640" height="12" fill="#0a1828"/>`, 21),

    kvern: wrap('kvern', 'Loď se potápí v moři, na dně stojí mlýnek a mele sůl', '#0a1428', '#16304d', `
      <circle cx="110" cy="58" r="16" fill="${C}" opacity=".85"/>
      <rect y="120" width="640" height="120" fill="#0c1f3a"/>${waves(128, 6, .22)}
      <g transform="translate(250,112) rotate(-14)">
        <path d="M-70,0 L70,0 L52,22 L-55,22 Z" fill="#1d3557" stroke="${C}" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="-70" stroke="${C}" stroke-width="2.5"/>
        <path d="M2,-66 L44,-12 L2,-12 Z" fill="${C}" opacity=".9"/><path d="M-2,-60 L-36,-14 L-2,-14 Z" fill="${C}" opacity=".7"/>
      </g>
      <path d="M0,232 Q160,214 320,226 T640,220 L640,240 L0,240 Z" fill="#081830"/>
      <g transform="translate(450,206)"><rect x="-22" y="-10" width="44" height="14" rx="3" fill="#2a4563" stroke="${C}" stroke-width="1.5"/><rect x="-18" y="-24" width="36" height="14" rx="3" fill="#2a4563" stroke="${C}" stroke-width="1.5"/><line x1="18" y1="-17" x2="32" y2="-30" stroke="${C}" stroke-width="2"/></g>
      ${Array.from({ length: 34 }, (_, i) => `<circle cx="${450 + Math.sin(i * 2.3) * (6 + i * .9)}" cy="${178 - i * 2.2}" r="${1.5 - i * .02}" fill="#ffffff" opacity="${(.85 - i * .02).toFixed(2)}"/>`).join('')}`, 33),

    huldra: wrap('huldra', 'Žena s dlouhými vlasy v nočním lese, zpod šatů jí vyčuhuje kravský ocas', '#0b1a2a', '#1c3442', `
      <circle cx="320" cy="62" r="26" fill="${C}" opacity=".18"/><circle cx="320" cy="62" r="17" fill="${C}" opacity=".9"/>
      <ellipse cx="320" cy="232" rx="300" ry="22" fill="${C}" opacity=".06"/>
      ${[[20, 200], [70, 170], [120, 215], [170, 150], [470, 160], [520, 210], [575, 175], [625, 205]].map(([x, h]) => tree(x, h, '#0d1f2f')).join('')}
      ${[[230, 110], [410, 120]].map(([x, h]) => tree(x, h, '#132a3c')).join('')}
      <g fill="${C}">
        <circle cx="320" cy="122" r="9"/>
        <path d="M311,118 C304,140 306,170 312,186 L316,130 Z M329,118 C336,140 334,170 328,186 L324,130 Z" fill="#e8c46a"/>
        <path d="M313,132 L327,132 L344,222 L296,222 Z"/>
        <path d="M339,214 C362,224 378,212 372,192" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="372" cy="188" rx="4" ry="6" transform="rotate(20 372 188)"/>
      </g>`, 45),

    nokken: wrap('nokken', 'Tmavé lesní jezero s rákosím a lekníny, z vody hledí dvě oči', '#08141f', '#13283a', `
      <circle cx="470" cy="50" r="15" fill="${C}" opacity=".85"/>
      <polygon points="0,130 80,95 150,120 240,85 330,125 420,90 520,120 640,92 640,140 0,140" fill="#10243a"/>
      <rect y="138" width="640" height="102" fill="#0a1a2c"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${462 - i * 3}" y="${148 + i * 13}" width="${16 + i * 6}" height="2" fill="${C}" opacity="${.45 - i * .06}"/>`).join('')}
      ${waves(160, 5, .12)}
      <circle cx="292" cy="190" r="3" fill="#9ff0c8"/><circle cx="312" cy="189" r="3" fill="#9ff0c8"/>
      <circle cx="302" cy="190" r="18" fill="#9ff0c8" opacity=".07"/>
      ${[[140, 200], [190, 214], [395, 206], [430, 222]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="5" fill="#2f6a55"/><circle cx="${x + 3}" cy="${y - 3}" r="2.6" fill="${C}"/>`).join('')}
      ${[30, 44, 52, 66, 80, 560, 574, 590, 604, 620].map((x, i) => `<path d="M${x},240 q${i % 2 ? 6 : -6},-50 ${i % 2 ? 2 : -3},-${80 + (i * 13) % 40}" fill="none" stroke="#2b4a3f" stroke-width="2.4"/><ellipse cx="${x + (i % 2 ? 2 : -3)}" cy="${160 - (i * 13) % 40}" rx="2.6" ry="8" fill="#5a4630"/>`).join('')}`, 58),

    tor: wrap('tor', 'Bouřková obloha s bleskem a kladivem Mjølner nad horami', '#0c1222', '#24324e', `
      ${[[120, 60, 90], [230, 46, 80], [400, 54, 110], [540, 40, 90]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="26" fill="#2b3a58" opacity=".85"/>`).join('')}
      <polyline points="455,64 432,118 452,118 424,182" fill="none" stroke="#f2d06b" stroke-width="3.5" stroke-linejoin="round"/>
      <polyline points="455,64 432,118 452,118 424,182" fill="none" stroke="#f2d06b" stroke-width="10" opacity=".15"/>
      <polygon points="0,200 90,120 150,165 240,95 330,170 410,125 500,180 580,130 640,170 640,240 0,240" fill="#151f35"/>
      <polygon points="240,95 262,118 250,116 236,104" fill="${C}" opacity=".7"/><polygon points="90,120 106,136 96,134" fill="${C}" opacity=".6"/>
      <g transform="translate(300,92) rotate(-18)" fill="${C}"><rect x="-34" y="-16" width="68" height="30" rx="4"/><rect x="-5" y="14" width="10" height="44" rx="3"/><rect x="-8" y="56" width="16" height="7" rx="3"/></g>`, 61),

    ostenfor: wrap('ostenfor', 'Dívka na zádech bílého medvěda, v dálce zámek mezi sluncem a měsícem', '#101a33', '#2d3550', `
      <circle cx="70" cy="150" r="30" fill="#e8955a" opacity=".85"/>
      <circle cx="575" cy="58" r="20" fill="${C}"/><circle cx="584" cy="52" r="18" fill="#141e38"/>
      <polygon points="0,180 120,130 220,160 320,105 420,150 520,120 640,165 640,240 0,240" fill="#1f2a46"/>
      <g fill="#2a3656"><rect x="296" y="92" width="48" height="26"/><rect x="290" y="78" width="12" height="40"/><rect x="338" y="78" width="12" height="40"/><polygon points="290,78 296,66 302,78"/><polygon points="338,78 344,66 350,78"/><rect x="314" y="80" width="12" height="38"/><polygon points="314,80 320,64 326,80"/></g>
      ${[[296, 84], [344, 84], [320, 88], [306, 100], [332, 100]].map(([x, y]) => `<rect x="${x - 1.6}" y="${y}" width="3.2" height="5" fill="#f2c66d"/>`).join('')}
      <path d="M0,214 Q320,196 640,216 L640,240 L0,240 Z" fill="${C}" opacity=".9"/>
      <g transform="translate(190,200)" fill="#f4f1e8"><ellipse cx="0" cy="0" rx="40" ry="17"/><circle cx="38" cy="-8" r="10"/><ellipse cx="48" cy="-5" rx="7" ry="4.5"/><circle cx="33" cy="-17" r="3"/>
        <rect x="-32" y="8" width="9" height="16" rx="3"/><rect x="-14" y="10" width="9" height="14" rx="3"/><rect x="10" y="10" width="9" height="14" rx="3"/><rect x="24" y="8" width="9" height="16" rx="3"/>
        <circle cx="52" cy="-6" r="1.4" fill="#1d2440"/></g>
      <g transform="translate(184,170)" fill="#c9b8e8"><circle cx="0" cy="-13" r="5"/><path d="M-6,-8 L6,-8 L9,8 L-9,8 Z"/><path d="M-4,-17 C-10,-10 -10,0 -7,6" fill="none" stroke="#e8c46a" stroke-width="2.4"/></g>`, 77)
  };
})();

/* ---------- Texty ke čtení ----------
   paras: odstavce, každý je pole vět [norsky, česky]
   gloss: [norsky, česky], questions: [otázka, správně, špatně, špatně, špatně] */
const TEXTS = [
  {
    id: 'bukkene', kind: 'legend', level: 'A1', art: 'bukkene', icon: '🐐',
    title: 'Tři kozlové Bruse', no: 'De tre bukkene Bruse',
    intro: 'Nejslavnější norská pohádka. Podle ní je i hra Kozel a troll.',
    paras: [
      [['Det var en gang tre bukker.', 'Byli jednou tři kozlové.'], ['De het alle Bruse.', 'Všichni se jmenovali Bruse.'], ['De ville gå opp i lia for å spise gress og bli fete.', 'Chtěli jít nahoru do stráně, spásat trávu a ztloustnout.']],
      [['På veien var det en bru over en elv.', 'Na cestě byl most přes řeku.'], ['Under brua bodde et stort, stygt troll.', 'Pod mostem bydlel velký, ošklivý troll.']],
      [['Først kom den minste bukken Bruse: «Tripp, trapp, tripp, trapp!»', 'Nejdřív přišel nejmenší kozel Bruse: „Ťap, ťap, ťap, ťap!“'], ['«Hvem er det som tripper på brua mi?» ropte trollet.', '„Kdo to ťape po mém mostě?“ zařval troll.'], ['«Nå kommer jeg og tar deg!»', '„Teď si pro tebe přijdu!“'], ['«Nei, ikke ta meg! Vent på den neste bukken. Han er mye større.»', '„Ne, mě neber! Počkej na dalšího kozla. Je mnohem větší.“']],
      [['Trollet ventet, og den mellomste bukken kom.', 'Troll počkal a přišel prostřední kozel.'], ['Det samme skjedde igjen.', 'Stalo se totéž znovu.']],
      [['Til slutt kom den største bukken Bruse. Han var stor og sterk.', 'Nakonec přišel největší kozel Bruse. Byl velký a silný.'], ['Han stanget trollet ut i elva, og trollet kom aldri tilbake.', 'Nabral trolla na rohy a shodil ho do řeky. Troll se už nikdy nevrátil.'], ['Så gikk bukkene opp i lia og spiste seg fete.', 'Pak šli kozlové do stráně a napásli se dotlusta.']],
      [['Snipp, snapp, snute, så er eventyret ute.', 'Zazvonil zvonec a pohádky je konec.']]
    ],
    gloss: [['en bukk', 'kozel'], ['ei bru / brua', 'most / ten most'], ['ei elv', 'řeka'], ['ei li / lia', 'stráň'], ['stygg', 'ošklivý'], ['sterk', 'silný'], ['å vente', 'čekat'], ['å stange', 'nabrat na rohy']],
    questions: [
      ['Kde bydlel troll?', 'Pod mostem', 'V lese', 'Na hoře', 'V jeskyni u moře'],
      ['Proč chtěli kozlové přejít most?', 'Chtěli se napást ve stráni', 'Utíkali před vlkem', 'Šli na trh', 'Hledali vodu'],
      ['Co udělal největší kozel?', 'Shodil trolla do řeky', 'Utekl domů', 'Dal trollovi jídlo', 'Přeskočil řeku']
    ],
    note: '„Snipp, snapp, snute, så er eventyret ute“ je tradiční konec norských pohádek, jako naše „Zazvonil zvonec…“.'
  },
  {
    id: 'askeladden', kind: 'legend', level: 'A2', art: 'askeladden', icon: '🧀',
    title: 'Askeladden jí o závod s trollem', no: 'Askeladden som kappåt med trollet',
    intro: 'Nejmladší bratr, kterého nikdo nebere vážně, vyhraje chytrostí.',
    paras: [
      [['Det var en gang en fattig bonde som hadde tre sønner.', 'Byl jednou jeden chudý sedlák, který měl tři syny.'], ['Den yngste het Askeladden. Han satt mest ved peisen og rotet i asken.', 'Nejmladší se jmenoval Askeladden. Většinou sedával u krbu a hrabal se v popelu.']],
      [['En dag sendte faren sønnene til skogen for å hugge ved.', 'Jednoho dne poslal otec syny do lesa nasekat dříví.'], ['Men i skogen bodde et troll, og de to eldste brødrene løp hjem.', 'Ale v lese bydlel troll a dva starší bratři utekli domů.'], ['Askeladden tok med seg en ost i sekken og gikk alene.', 'Askeladden si vzal do batohu sýr a šel sám.']],
      [['Snart kom trollet. «Hvis du hugger i skogen min, dreper jeg deg!»', 'Brzy přišel troll. „Jestli budeš sekat v mém lese, zabiju tě!“'], ['Askeladden tok fram osten og klemte den så vannet rant.', 'Askeladden vytáhl sýr a zmáčkl ho tak, že z něj tekla voda.'], ['«Hvis du ikke tier, klemmer jeg deg som jeg klemmer denne steinen!»', '„Jestli nebudeš zticha, zmáčknu tě, jako mačkám tenhle kámen!“'], ['Trollet trodde at osten var en stein, og ble redd.', 'Troll si myslel, že sýr je kámen, a dostal strach.']],
      [['Så ville trollet konkurrere om hvem som kunne spise mest.', 'Pak chtěl troll soutěžit, kdo sní víc.'], ['Askeladden hadde sekken under skjorta og la grøten i sekken i stedet for i magen.', 'Askeladden měl batoh pod košilí a kaši dával do batohu místo do břicha.'], ['Til slutt skar han hull i sekken og sa: «Gjør som meg, så kan du spise mer!»', 'Nakonec do batohu vyřízl díru a řekl: „Udělej to jako já a můžeš jíst dál!“'], ['Trollet gjorde det samme – og det var slutten på trollet.', 'Troll udělal totéž, a to byl jeho konec.']],
      [['Askeladden tok med seg gull og sølv fra trollet og gikk hjem.', 'Askeladden si od trolla odnesl zlato a stříbro a šel domů.']]
    ],
    gloss: [['en bonde', 'sedlák'], ['en peis', 'krb'], ['aske', 'popel'], ['å hugge ved', 'sekat dříví'], ['en ost', 'sýr'], ['å klemme', 'mačkat'], ['redd', 'vystrašený'], ['grøt', 'kaše']],
    questions: [
      ['Co Askeladden zmáčkl místo kamene?', 'Sýr', 'Chleba', 'Jablko', 'Sníh'],
      ['O co soutěžili?', 'Kdo sní víc kaše', 'Kdo useká víc dříví', 'Kdo rychleji doběhne', 'Kdo zvedne větší kámen'],
      ['Jaký je Askeladden?', 'Chytrý a vynalézavý', 'Silný, ale hloupý', 'Zlý a lakomý', 'Bojácný a líný']
    ],
    note: 'Askeladden je nejoblíbenější hrdina norských pohádek. Pohádky v 19. století sebrali Peter Chr. Asbjørnsen a Jørgen Moe, něco jako naši bratři Grimmové nebo Erben.'
  },
  {
    id: 'kvern', kind: 'legend', level: 'A2', art: 'kvern', icon: '🧂',
    title: 'Proč je moře slané', no: 'Hvorfor havet er salt',
    intro: 'Pověst o kouzelném mlýnku, který nejde zastavit.',
    paras: [
      [['For lenge siden levde to brødre. Den ene var rik, den andre var fattig.', 'Kdysi dávno žili dva bratři. Jeden byl bohatý, druhý chudý.'], ['På julaften hadde den fattige broren ingen mat.', 'Na Štědrý večer neměl chudý bratr žádné jídlo.']],
      [['En gammel mann ga ham et råd, og han fikk en liten kvern.', 'Jeden stařec mu poradil a on dostal malý mlýnek.'], ['Kverna kunne male alt han ønsket seg: mat, øl og penger.', 'Mlýnek uměl umlít všechno, co si přál: jídlo, pivo i peníze.'], ['Snart ble den fattige broren rikere enn den rike.', 'Brzy byl chudý bratr bohatší než ten bohatý.']],
      [['En dag kom en skipper og kjøpte kverna for mye gull.', 'Jednoho dne přišel kapitán a koupil mlýnek za spoustu zlata.'], ['Ute på havet sa skipperen: «Mal salt, og mal fort!»', 'Na moři kapitán řekl: „Mel sůl, a rychle!“'], ['Kverna malte og malte. Snart var skipet fullt av salt.', 'Mlýnek mlel a mlel. Brzy byla loď plná soli.'], ['Men skipperen visste ikke hvordan han skulle stoppe den.', 'Ale kapitán nevěděl, jak ho zastavit.']],
      [['Skipet ble så tungt at det sank til bunns.', 'Loď byla tak těžká, že klesla ke dnu.'], ['Og der nede står kverna og maler salt den dag i dag.', 'A tam dole stojí mlýnek a mele sůl dodnes.'], ['Derfor er havet salt.', 'Proto je moře slané.']]
    ],
    gloss: [['rik', 'bohatý'], ['fattig', 'chudý'], ['julaften', 'Štědrý večer'], ['ei kvern', 'mlýnek'], ['å male', 'mlít'], ['et skip', 'loď'], ['tung', 'těžký'], ['en bunn', 'dno']],
    questions: [
      ['Kdy neměl chudý bratr co jíst?', 'Na Štědrý večer', 'Na svatbě', 'V létě', 'O Velikonocích'],
      ['Co uměl mlýnek?', 'Umlít cokoli, co si majitel přál', 'Jen mouku', 'Předpovídat počasí', 'Mluvit'],
      ['Proč loď klesla ke dnu?', 'Byla plná soli a mlýnek nešel zastavit', 'Narazila na skálu', 'Přišla bouřka', 'Potopil ji troll']
    ]
  },
  {
    id: 'huldra', kind: 'legend', level: 'A1', art: 'huldra', icon: '🌲',
    title: 'Huldra, lesní žena', no: 'Huldra',
    intro: 'Krásná žena z hlubokého lesa. Má ale jedno tajemství.',
    paras: [
      [['Dypt inne i den norske skogen bor huldra.', 'Hluboko v norském lese bydlí huldra.'], ['Hun ser ut som en vakker ung kvinne med langt, lyst hår.', 'Vypadá jako krásná mladá žena s dlouhými světlými vlasy.'], ['Men hun har en hemmelighet: hun har en lang kuhale.', 'Ale má tajemství: má dlouhý kravský ocas.'], ['Hun prøver å skjule halen under kjolen.', 'Snaží se ocas schovat pod šaty.']],
      [['Om sommeren synger huldra vakre sanger i skogen.', 'V létě zpívá huldra v lese krásné písně.'], ['Unge menn som hører sangen, glemmer alt og følger henne.', 'Mladí muži, kteří tu píseň uslyší, zapomenou na všechno a jdou za ní.'], ['Noen kommer aldri tilbake.', 'Někteří se už nikdy nevrátí.']],
      [['Hvis du ser en vakker kvinne alene i skogen, se etter halen!', 'Když v lese uvidíš osamělou krásnou ženu, podívej se, jestli nemá ocas!'], ['Men vær høflig. Huldra kan også hjelpe folk som er snille mot henne.', 'Ale buď zdvořilá. Huldra umí i pomáhat lidem, kteří jsou k ní hodní.']],
      [['Ved Kjosfossen på Flåmsbana kan turister se en «huldra» danse om sommeren.', 'U vodopádu Kjosfossen na Flåmské dráze můžou turisté v létě vidět tančit „huldru“.']]
    ],
    gloss: [['en skog', 'les'], ['vakker', 'krásný'], ['en hale', 'ocas'], ['en hemmelighet', 'tajemství'], ['å skjule', 'schovat'], ['å synge', 'zpívat'], ['å følge', 'následovat'], ['høflig', 'zdvořilý']],
    questions: [
      ['Co huldra skrývá?', 'Kravský ocas', 'Kouzelný prsten', 'Křídla', 'Rohy'],
      ['Co se stane mužům, kteří uslyší její píseň?', 'Zapomenou na všechno a jdou za ní', 'Usnou', 'Začnou tančit', 'Zkamení'],
      ['Kde můžou turisté „huldru“ vidět?', 'U vodopádu Kjosfossen', 'Na náměstí v Oslu', 'Na lodi Hurtigruten', 'V muzeu vikingů']
    ]
  },
  {
    id: 'nokken', kind: 'legend', level: 'A2', art: 'nokken', icon: '🌊',
    title: 'Nøkken, norský vodník', no: 'Nøkken',
    intro: 'Bytost z tmavých jezer. Trochu jako náš vodník, jen bez dýmky.',
    paras: [
      [['Nøkken bor i mørke vann og elver.', 'Nøkken bydlí v tmavých jezerech a řekách.'], ['Han kan forandre seg. Noen ganger er han en hvit hest ved vannet.', 'Umí se proměňovat. Někdy je to bílý kůň u vody.'], ['Hvis et barn setter seg på hesten, løper den rett ut i vannet.', 'Když si na koně sedne dítě, rozběhne se rovnou do vody.']],
      [['Andre ganger spiller nøkken fele så vakkert at ingen kan gå forbi.', 'Jindy hraje nøkken na housle tak krásně, že nikdo nedokáže projít kolem.'], ['Om natten kan du se øynene hans i vannet.', 'V noci můžeš ve vodě vidět jeho oči.']],
      [['Men nøkken har én svakhet: navnet sitt.', 'Ale nøkken má jednu slabinu: své jméno.'], ['Hvis du roper navnet hans høyt, mister han makten sin.', 'Když jeho jméno nahlas zavoláš, ztratí svou moc.']],
      [['Før sa foreldre til barna: «Ikke gå alene ned til vannet, ellers tar nøkken deg!»', 'Dřív rodiče říkali dětem: „Nechoďte samy k vodě, nebo si vás vezme nøkken!“'], ['Slik lærte barna å være forsiktige ved vannet.', 'Tak se děti učily být u vody opatrné.']]
    ],
    gloss: [['et vann', 'jezero; voda'], ['å forandre seg', 'proměnit se'], ['en hest', 'kůň'], ['ei fele', 'housle'], ['øyne', 'oči'], ['en svakhet', 'slabina'], ['en makt', 'moc'], ['forsiktig', 'opatrný']],
    questions: [
      ['V co se nøkken umí proměnit?', 'V bílého koně', 'V rybu', 'Ve stařenu', 'V ptáka'],
      ['Na co hraje?', 'Na housle', 'Na flétnu', 'Na buben', 'Na harfu'],
      ['Proč rodiče o nøkkenovi vyprávěli?', 'Aby děti nechodily samy k vodě', 'Aby děti lépe spaly', 'Aby se naučily plavat', 'Aby jedly zeleninu']
    ]
  },
  {
    id: 'tor', kind: 'legend', level: 'A2', art: 'tor', icon: '⚡',
    title: 'Thor a ukradené kladivo', no: 'Tor og hammeren',
    intro: 'Severská mytologie: silný bůh hromu, jeden obr a velmi zvláštní svatba.',
    paras: [
      [['Tor er tordenguden i norrøn mytologi.', 'Thor (norsky Tor) je bůh hromu v severské mytologii.'], ['Han er sterk, men ikke alltid så lur.', 'Je silný, ale ne vždycky moc chytrý.'], ['Hammeren hans heter Mjølner. Når han kaster den, tordner det.', 'Jeho kladivo se jmenuje Mjølner. Když ho hodí, zahřmí.']],
      [['En morgen våknet Tor, og hammeren var borte!', 'Jednoho rána se Thor probudil a kladivo bylo pryč!'], ['Jotnen Trym hadde stjålet den.', 'Ukradl ho obr Trym.'], ['«Dere får hammeren tilbake hvis gudinnen Frøya gifter seg med meg,» sa Trym.', '„Kladivo dostanete zpátky, když si mě vezme bohyně Freya,“ řekl Trym.'], ['Frøya ble sint: «Aldri i livet!»', 'Freya se rozzlobila: „Nikdy v životě!“']],
      [['Da fikk guden Loke en idé: Tor skulle kle seg ut som brud.', 'Pak dostal bůh Loki nápad: Thor se převlékne za nevěstu.'], ['Tor fikk brudekjole og slør og reiste til Trym.', 'Thor dostal svatební šaty a závoj a vydal se k Trymovi.'], ['Under bryllupsfesten spiste «bruden» en hel okse og åtte laks.', 'Na svatební hostině „nevěsta“ snědla celého vola a osm lososů.']],
      [['Til slutt kom hammeren inn – og Tor tok den tilbake.', 'Nakonec přinesli kladivo a Thor si ho vzal zpátky.'], ['Det ble et veldig kort bryllup.', 'Byla to hodně krátká svatba.']]
    ],
    gloss: [['torden', 'hrom'], ['en gud / ei gudinne', 'bůh / bohyně'], ['lur', 'chytrý, mazaný'], ['å stjele – stjålet', 'krást – ukradl'], ['å gifte seg', 'vzít se'], ['ei brud', 'nevěsta'], ['et bryllup', 'svatba'], ['sint', 'naštvaný']],
    questions: [
      ['Jak se jmenuje Thorovo kladivo?', 'Mjølner', 'Trym', 'Frøya', 'Loke'],
      ['Za koho se Thor převlékl?', 'Za nevěstu', 'Za obra', 'Za starce', 'Za kapitána'],
      ['Co snědla „nevěsta“ na hostině?', 'Celého vola a osm lososů', 'Jen trochu kaše', 'Svatební dort', 'Nic, měla strach']
    ],
    note: 'Čtvrtek se norsky řekne torsdag, „Thorův den“. A fredag (pátek) je den bohyně Frigg.'
  },
  {
    id: 'ostenfor', kind: 'legend', level: 'A2', art: 'ostenfor', icon: '🐻‍❄️',
    title: 'Na východ od slunce, na západ od měsíce', no: 'Østenfor sol og vestenfor måne',
    intro: 'Bílý medvěd, tajemný princ a dlouhá cesta až na konec světa.',
    paras: [
      [['Det var en gang en fattig familie med mange barn. Den yngste datteren var den vakreste.', 'Byla jednou chudá rodina s mnoha dětmi. Nejmladší dcera byla ze všech nejkrásnější.'], ['En torsdagskveld om høsten banket en stor hvit bjørn på døra.', 'Jednoho čtvrtečního podzimního večera zaklepal na dveře velký bílý medvěd.'], ['«Hvis jeg får den yngste datteren din, skal dere bli rike,» sa bjørnen.', '„Když mi dáš svou nejmladší dceru, zbohatnete,“ řekl medvěd.']],
      [['Jenta ble med bjørnen til et slott langt borte.', 'Dívka odešla s medvědem do zámku daleko odtud.'], ['Om natten ble bjørnen til en mann, men hun fikk aldri se ansiktet hans.', 'V noci se medvěd proměnil v muže, ale ona nikdy nesměla vidět jeho tvář.'], ['En natt tente hun et lys for å se ham. Han var en vakker prins!', 'Jedné noci zapálila svíčku, aby ho viděla. Byl to krásný princ!'], ['Men tre dråper talg falt på skjorta hans, og han våknet.', 'Ale na jeho košili ukáply tři kapky loje ze svíčky a on se probudil.']],
      [['«Nå må jeg reise til slottet østenfor sol og vestenfor måne,» sa han.', '„Teď musím odejít do zámku na východ od slunce a na západ od měsíce,“ řekl.'], ['«Der må jeg gifte meg med en trollprinsesse med en lang nese.»', '„Tam si musím vzít trollí princeznu s dlouhým nosem.“']],
      [['Jenta lette lenge. Til slutt bar Nordavinden henne dit.', 'Dívka dlouho hledala. Nakonec ji tam donesl Severák.'], ['Hun var den eneste som kunne vaske de tre dråpene ut av skjorta.', 'Byla jediná, kdo dokázal ty tři kapky z košile vyprat.'], ['Trollene sprakk av sinne, og prinsen og jenta levde lykkelig sammen.', 'Trollové pukli vzteky a princ s dívkou spolu žili šťastně.']]
    ],
    gloss: [['en bjørn', 'medvěd'], ['et slott', 'zámek'], ['et ansikt', 'tvář'], ['et lys', 'svíčka; světlo'], ['en dråpe', 'kapka'], ['å lete', 'hledat'], ['en vind', 'vítr'], ['lykkelig', 'šťastný']],
    questions: [
      ['Kdo zaklepal na dveře?', 'Velký bílý medvěd', 'Troll', 'Princ', 'Severák'],
      ['Co dívka nesměla?', 'Vidět mužovu tvář', 'Opustit zámek', 'Mluvit s medvědem', 'Jíst v noci'],
      ['Kdo ji donesl k zámku?', 'Severní vítr', 'Medvěd', 'Orel', 'Loď']
    ],
    note: 'Příběh se trochu podobá Krásce a zvířeti. Norský malíř Theodor Kittelsen k němu nakreslil slavné ilustrace.'
  },

  /* ----- Ze života ----- */
  {
    id: 'postkort', kind: 'life', level: 'A1', icon: '💌',
    title: 'Pohlednice z Bergenu', no: 'Postkort fra Bergen',
    intro: 'Eva píše kamarádce z výletu.',
    paras: [
      [['Hei Anna!', 'Ahoj Anno!'], ['Nå er jeg i Bergen. Byen er veldig fin, men det regner hele tiden!', 'Teď jsem v Bergenu. Město je moc hezké, ale pořád prší!']],
      [['I går gikk jeg på Fisketorget og spiste fiskesuppe.', 'Včera jsem šla na rybí trh a jedla rybí polévku.'], ['I dag tok jeg Fløibanen opp på fjellet. Utsikten var fantastisk.', 'Dnes jsem jela lanovkou Fløibanen nahoru na horu. Výhled byl fantastický.'], ['Hotellet ligger like ved Bryggen.', 'Hotel je hned u Bryggenu.']],
      [['I morgen skal jeg ta båten til en fjord. Jeg gleder meg!', 'Zítra pojedu lodí na fjord. Těším se!'], ['Klem fra Eva', 'Objímá Eva']]
    ],
    gloss: [['å regne', 'pršet'], ['hele tiden', 'pořád'], ['i går', 'včera'], ['en utsikt', 'výhled'], ['like ved', 'hned u'], ['å glede seg', 'těšit se'], ['en klem', 'objetí']],
    questions: [
      ['Jaké je v Bergenu počasí?', 'Pořád prší', 'Je horko a slunečno', 'Sněží', 'Fouká, ale neprší'],
      ['Kde jedla rybí polévku?', 'Na rybím trhu', 'V hotelu', 'Na lodi', 'Na hoře'],
      ['Co bude dělat zítra?', 'Pojede lodí na fjord', 'Pojede domů', 'Půjde znovu na trh', 'Zůstane celý den v hotelu']
    ],
    note: 'Bergen je nejdeštivější velké město Evropy. Prší tam asi 200 dní v roce.'
  },
  {
    id: 'sms', kind: 'life', level: 'A1', icon: '📱',
    title: 'Zprávy od kamaráda', no: 'Meldinger',
    intro: 'Mia a Jonas se domlouvají přes mobil, hovorovou norštinou.',
    paras: [
      [['Mia: Heisann! Hva skjer?', 'Mia: Nazdar! Co se děje?'], ['Mia: Skal vi ta en kaffe i morra?', 'Mia: Dáme si zítra kafe?']],
      [['Jonas: Ja, gjerne! Jeg er ferdig på jobb klokka fire.', 'Jonas: Jo, rád! V práci končím ve čtyři.'], ['Jonas: Men kan vi si halv fem? Bussen min er ofte sein.', 'Jonas: Ale můžeme říct půl páté? Můj autobus mívá zpoždění.']],
      [['Mia: Klart det! Halv fem passer fint.', 'Mia: Jasně! Půl páté se hodí.'], ['Mia: Kaffebrenneriet ved Majorstuen?', 'Mia: Kaffebrenneriet u Majorstuen?'], ['Jonas: Perfekt. Ses! 😊', 'Jonas: Perfektní. Uvidíme se!']]
    ],
    gloss: [['heisann', 'nazdar'], ['i morra', 'zítra (hovorově, spisovně i morgen)'], ['ferdig', 'hotový'], ['halv fem', 'půl páté (!)'], ['sein', 'pozdní (hovorově, spisovně sen)'], ['klart det', 'jasně'], ['ses!', 'uvidíme se!']],
    questions: [
      ['V kolik se sejdou?', 'V půl páté', 'Ve čtyři', 'V pět', 'V půl čtvrté'],
      ['Proč chce Jonas později?', 'Jeho autobus mívá zpoždění', 'Musí nakoupit', 'Je nemocný', 'Nemá peníze'],
      ['Co budou dělat?', 'Dají si kávu', 'Půjdou do kina', 'Půjdou běhat', 'Budou vařit']
    ],
    note: 'Pozor: „halv fem“ znamená půl PÁTÉ (4:30), stejně jako v češtině. Norové počítají půl k další hodině.'
  },
  {
    id: 'annonse', kind: 'life', level: 'A2', icon: '🏠',
    title: 'Inzerát: byt k pronájmu', no: 'Leilighet til leie',
    intro: 'Typický inzerát na finn.no, kde Norové hledají byty.',
    paras: [
      [['Til leie: lys 2-roms leilighet på Grünerløkka.', 'K pronájmu: světlý dvoupokojový byt na Grünerløkce.'], ['Leiligheten er 48 kvadratmeter og ligger i tredje etasje.', 'Byt má 48 metrů čtverečních a je ve třetím podlaží.'], ['Den har stue med åpen kjøkkenløsning, ett soverom og nytt bad.', 'Má obývák s otevřenou kuchyní, jednu ložnici a novou koupelnu.'], ['Det er balkong mot bakgården.', 'Je tam balkon do dvora.']],
      [['Husleie: 16 500 kroner i måneden. Strøm er ikke inkludert.', 'Nájem: 16 500 korun měsíčně. Elektřina není v ceně.'], ['Depositum: tre måneders husleie.', 'Kauce: tři měsíční nájmy.'], ['Ingen røyking og ingen husdyr.', 'Zákaz kouření a žádná domácí zvířata.']],
      [['Ledig fra 1. mars. Visning søndag klokka 13–14.', 'Volný od 1. března. Prohlídka v neděli od 13 do 14.']]
    ],
    gloss: [['til leie', 'k pronájmu'], ['ei leilighet', 'byt'], ['en etasje', 'podlaží'], ['ei stue', 'obývák'], ['ei husleie', 'nájem'], ['strøm', 'elektřina'], ['et husdyr', 'domácí zvíře'], ['ei visning', 'prohlídka']],
    questions: [
      ['Kolik stojí nájem?', '16 500 korun měsíčně', '48 000 korun měsíčně', '1 650 korun měsíčně', '16 500 korun ročně'],
      ['Smí se tam mít pes?', 'Ne, žádná domácí zvířata', 'Ano', 'Jen malý', 'Jen v létě'],
      ['Kdy je prohlídka?', 'V neděli od 13 do 14', 'V sobotu od 13 do 14', '1. března', 'Kdykoli po domluvě']
    ],
    note: 'Pozor: norská „1. etasje“ je přízemí. „Tredje etasje“ je tedy u nás druhé patro.'
  },
  {
    id: 'meny', kind: 'life', level: 'A1', icon: '🧇',
    title: 'Jídelní lístek v kavárně', no: 'Meny på kafeen',
    intro: 'Co si dát a kolik to stojí.',
    paras: [
      [['Dagens suppe: tomatsuppe med brød – 129 kroner.', 'Polévka dne: rajská polévka s chlebem – 129 korun.'], ['Smørbrød med reker – 159 kroner.', 'Otevřený chlebíček s krevetami – 159 korun.'], ['Vaffel med syltetøy og rømme – 69 kroner.', 'Vafle s marmeládou a zakysanou smetanou – 69 korun.'], ['Kanelbolle – 45 kroner.', 'Skořicový šnek – 45 korun.']],
      [['Kaffe – 39 kroner. Påfyll er gratis.', 'Káva – 39 korun. Dolití je zdarma.'], ['Te, kakao eller juice – 42 kroner.', 'Čaj, kakao nebo džus – 42 korun.']],
      [['Alle smørbrød kan lages glutenfrie.', 'Všechny chlebíčky můžeme udělat bez lepku.'], ['Vi tar bare kort og Vipps.', 'Bereme jen kartu a Vipps.']]
    ],
    gloss: [['dagens', 'dne (dnešní)'], ['et smørbrød', 'otevřený chlebíček'], ['ei reke', 'kreveta'], ['syltetøy', 'marmeláda'], ['rømme', 'zakysaná smetana'], ['et påfyll', 'dolití'], ['gratis', 'zdarma']],
    questions: [
      ['Kolik stojí káva?', '39 korun', '45 korun', '69 korun', '129 korun'],
      ['Co znamená „påfyll er gratis“?', 'Dolití je zdarma', 'Káva s sebou', 'Mléko navíc', 'Sleva pro studenty'],
      ['Jak tu NEMŮŽEŠ zaplatit?', 'Hotově', 'Kartou', 'Přes Vipps', 'Platební kartou v mobilu']
    ],
    note: 'Vipps je norská platební aplikace v mobilu. Hotovost se v mnoha kavárnách vůbec nebere.'
  },
  {
    id: 'vaer', kind: 'life', level: 'A2', icon: '🌦️',
    title: 'Předpověď počasí', no: 'Værmeldingen',
    intro: 'Krátká předpověď z rádia.',
    paras: [
      [['Her er værmeldingen for Østlandet.', 'Tady je předpověď počasí pro východní Norsko.'], ['I dag blir det sol og opptil 22 grader i Oslo.', 'Dnes bude slunečno a v Oslu až 22 stupňů.'], ['I kveld kommer det skyer fra vest.', 'Večer přijdou mraky od západu.']],
      [['I morgen får vi regn og sterk vind langs kysten.', 'Zítra nás čeká déšť a silný vítr podél pobřeží.'], ['På fjellet kan det komme snø over tusen meter.', 'Na horách může nad tisíc metrů sněžit.'], ['På lørdag blir det oppholdsvær, men kjølig: rundt tolv grader.', 'V sobotu nebude pršet, ale bude chladno: kolem dvanácti stupňů.']],
      [['Husk regnjakke hvis du skal på tur!', 'Jestli jdeš na výlet, nezapomeň na nepromokavou bundu!']]
    ],
    gloss: [['ei værmelding', 'předpověď počasí'], ['opptil', 'až'], ['en sky', 'mrak'], ['en kyst', 'pobřeží'], ['et fjell', 'hora'], ['oppholdsvær', 'počasí bez srážek'], ['kjølig', 'chladný'], ['ei regnjakke', 'bunda do deště']],
    questions: [
      ['Jaké bude dnes počasí v Oslu?', 'Slunečno, až 22 °C', 'Déšť a vítr', 'Sníh', 'Mlha'],
      ['Kde může sněžit?', 'Na horách nad 1000 m', 'V Oslu', 'Na pobřeží', 'Nikde'],
      ['Co znamená „oppholdsvær“?', 'Počasí bez srážek', 'Bouřka', 'Horko', 'Mlha']
    ],
    note: 'Norové rádi říkají: „Det finnes ikke dårlig vær, bare dårlige klær.“ Neexistuje špatné počasí, jen špatné oblečení.'
  },
  {
    id: 'dugnad', kind: 'life', level: 'A2', icon: '🧤',
    title: 'Lístek na nástěnce: dugnad', no: 'Lapp i oppgangen',
    intro: 'Sousedská brigáda. Pro Nory skoro povinnost.',
    paras: [
      [['Hei alle beboere!', 'Ahoj všichni obyvatelé domu!'], ['Lørdag 4. mai klokka 10 har vi dugnad i borettslaget.', 'V sobotu 4. května v 10 hodin máme v družstvu dugnad.'], ['Vi skal rydde i bakgården, vaske vinduer i oppgangen og plante blomster.', 'Budeme uklízet dvůr, mýt okna na schodišti a sázet květiny.']],
      [['Ta gjerne med arbeidshansker.', 'Vezměte si klidně pracovní rukavice.'], ['Styret griller pølser til alle etterpå!', 'Výbor potom pro všechny griluje párky!']],
      [['Kan du ikke komme? Gi beskjed til styret innen 1. mai.', 'Nemůžete přijít? Dejte vědět výboru do 1. května.'], ['Hilsen styret', 'Zdraví výbor']]
    ],
    gloss: [['en beboer', 'obyvatel (domu)'], ['en dugnad', 'společná brigáda'], ['et borettslag', 'bytové družstvo'], ['å rydde', 'uklízet'], ['en oppgang', 'schodiště, vchod'], ['en hanske', 'rukavice'], ['et styre', 'výbor'], ['ei pølse', 'párek']],
    questions: [
      ['Kdy je dugnad?', 'V sobotu 4. května v 10', 'V neděli 1. května', 'V sobotu ve 14', 'V pátek večer'],
      ['Co dostanou všichni na konci?', 'Grilované párky', 'Peníze', 'Dort', 'Květiny'],
      ['Co si mají vzít s sebou?', 'Pracovní rukavice', 'Jídlo', 'Barvu', 'Kolo']
    ],
    note: 'Dugnad je společná dobrovolná práce sousedů, školy nebo klubu. Kdo nepřijde, toho si všimnou. Párky na konec jsou tradice.'
  }
];

/* ---------- Těžké zvuky: dvojice slov ---------- */
const SOUND_PAIRS = [
  { id: 'yu', title: 'y × u', tip: 'Norské y je jako české „i“ se sešpulenými rty. Norské u je mezi „u“ a „ü“.', pairs: [[['lys', 'světlo'], ['lus', 'veš']], [['by', 'město'], ['bu', 'bouda']], [['mygg', 'komár'], ['mugg', 'plíseň']]] },
  { id: 'iy', title: 'i × y', tip: 'Řekni „i“ a pak našpul rty jako na pusu, a máš y.', pairs: [[['lin', 'len'], ['lyn', 'blesk']], [['sin', 'svůj'], ['syn', 'zrak']]] },
  { id: 'uo', title: 'u × o', tip: 'Norské o se často čte jako české „u“. Norské u je ještě „špičatější“.', pairs: [[['hos', 'u (někoho)'], ['hus', 'dům']], [['bo', 'bydlet'], ['bu', 'bouda']], [['los', 'lodivod'], ['lus', 'veš']]] },
  { id: 'oaa', title: 'o × å', tip: 'å je otevřené „o“. Norské o zní spíš jako „u“.', pairs: [[['bot', 'pokuta'], ['båt', 'loď']], [['mote', 'móda'], ['måte', 'způsob']], [['lo', 'smál se'], ['lå', 'ležel']]] },
  { id: 'oeo', title: 'ø × o', tip: 'ø je jako německé ö: řekni „e“ se zakulacenými rty.', pairs: [[['bøk', 'buk'], ['bok', 'kniha']], [['søt', 'sladký'], ['sot', 'saze']], [['før', 'dřív'], ['for', 'pro']], [['rør', 'trubka'], ['ror', 'kormidlo']]] },
  { id: 'eae', title: 'e × æ', tip: 'æ je otevřené „e“, skoro „a“. Hlavně před r.', pairs: [[['her', 'tady'], ['hær', 'armáda']], [['ser', 'vidí'], ['sær', 'podivný']]] },
  { id: 'kjsj', title: 'kj × skj', tip: 'kj je měkké „ch“ (jako v německém „ich“). skj/sj je „š“.', pairs: [[['kjære', 'drahý, milý'], ['skjære', 'řezat']], [['kjøre', 'jet (autem)'], ['skjøre', 'křehké']]] },
  { id: 'len', title: 'dlouhá × krátká samohláska', tip: 'Zdvojená souhláska = krátká samohláska před ní. Jinak bývá dlouhá.', pairs: [[['tak', 'střecha'], ['takk', 'díky']], [['hat', 'nenávist'], ['hatt', 'klobouk']], [['mat', 'jídlo'], ['matt', 'matný']], [['vin', 'víno'], ['vinn', 'vyhraj']]] }
];
