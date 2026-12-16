/* Dużo więcej octów. Opracowane własnymi słowami na podstawie popularnych przepisów (m.in. z sieci); proporcje orientacyjne. */
(function () {
  /* dopisanie działu i zdjęcia do pierwszych 13 przepisów */
  [['Owocowe', 'Malus domestica'], ['Owocowe', 'Pyrus communis'], ['Owocowe', 'Rubus idaeus'], ['Owocowe', 'Rosa canina'], ['Mieszanki ziół', 'Thymus vulgaris'], ['Do domu', 'Citrus limon'],
    ['Owocowe', 'Prunus domestica'], ['Owocowe', 'Fragaria ananassa'], ['Owocowe', 'Vitis vinifera'], ['Kwiatowe', 'Sambucus nigra'], ['Do ciała i włosów', 'Urtica dioica'], ['Warzywne i korzenne', 'Allium sativum'], ['Do domu', 'Lavandula angustifolia']]
    .forEach(function (x, i) { ZE.vinegars[i].push(x[0], x[1]); });

  function add(group, icon, latin, name, what, steps) { ZE.vinegars.push([name, icon, what, steps, group, latin]); }
  var BASE = 'ocet jabłkowy (ok. 5%) – 0,5 l; ';
  var RAW = ['Umyj i dobrze osusz owoce, włóż do czystego słoja.', 'Zalej wodą z cukrem (1 łyżka na szklankę), owoce muszą być pod wodą.', 'Przykryj gazą, mieszaj codziennie przez 2 tygodnie.', 'Przecedź i zostaw pod gazą na 4–8 tygodni, aż zapachnie kwaśno.'];
  var INF = ['Włóż składniki do czystego słoja.', 'Zalej octem tak, by wszystko było przykryte.', 'Zamknij (pod metalową nakrętkę daj papier do pieczenia) i odstaw w ciemne miejsce na 2–4 tygodnie.', 'Co kilka dni potrząśnij, potem przecedź do butelki.'];

  /* owocowe nastawiane od zera */
  [['🍒', 'Prunus cerasus', 'Ocet wiśniowy', 'wiśnie (pestki lepiej wyjąć)'], ['🫐', 'Vaccinium myrtillus', 'Ocet jagodowy', 'jagody lub borówki'], ['🫐', 'Aronia melanocarpa', 'Ocet z aronii', 'aronia'],
    ['🔴', 'Ribes rubrum', 'Ocet porzeczkowy', 'porzeczki czerwone lub czarne'], ['🖤', 'Rubus fruticosus', 'Ocet jeżynowy', 'jeżyny'], ['🟡', 'Cydonia oblonga', 'Ocet z pigwy', 'pigwa lub pigwowiec, pokrojone'],
    ['🌿', 'Rheum rhabarbarum', 'Ocet rabarbarowy', 'łodygi rabarbaru (NIGDY liście – są trujące)'], ['🍍', 'Ananas comosus', 'Ocet ananasowy', 'skórki i środek dobrze umytego ananasa'], ['🟠', 'Hippophae rhamnoides', 'Ocet rokitnikowy', 'owoce rokitnika']]
    .forEach(function (x) { add('Owocowe', x[0], x[1], x[2], x[3] + ', woda, cukier', RAW); });

  /* jedno zioło w occie */
  [['Mentha', 'Ocet miętowy', 'garść mięty', 'sałatki, woda do picia'], ['Melissa officinalis', 'Ocet melisowy', 'garść melisy', 'sałatki z owocami'], ['Salvia rosmarinus', 'Ocet rozmarynowy', '3–4 gałązki rozmarynu', 'marynaty, płukanka do ciemnych włosów'],
    ['Thymus vulgaris', 'Ocet tymiankowy', 'garść tymianku', 'sosy i mięsa'], ['Ocimum basilicum', 'Ocet bazyliowy', 'garść liści bazylii', 'pomidory'], ['Artemisia dracunculus', 'Ocet estragonowy', 'kilka gałązek estragonu', 'klasyk kuchni francuskiej'],
    ['Anethum graveolens', 'Ocet koperkowy', 'baldachy kopru', 'ogórki i ryby'], ['Levisticum officinale', 'Ocet lubczykowy', 'liście lubczyku', 'zupy i sosy'], ['Allium schoenoprasum', 'Ocet szczypiorkowy', 'szczypiorek i jego kwiaty', 'różowy, do sałatek'],
    ['Salvia officinalis', 'Ocet szałwiowy', 'liście szałwii', 'płukanka; nie w ciąży'], ['Calendula officinalis', 'Ocet nagietkowy', 'suszone płatki nagietka', 'do ciała'], ['Matricaria chamomilla', 'Ocet rumiankowy', 'suszony rumianek', 'płukanka do jasnych włosów; uczula astrowate']]
    .forEach(function (x) { add('Ziołowe', '🌿', x[0], x[1], BASE + x[2] + '. Zastosowanie: ' + x[3], INF); });

  /* mieszanki ziół */
  [['Origanum vulgare', 'Zioła prowansalskie', 'tymianek, rozmaryn, oregano, majeranek, odrobina lawendy'], ['Petroselinum crispum', 'Ocet sałatkowy „ogródek”', 'pietruszka, koper, szczypiorek, estragon'], ['Melissa officinalis', 'Spokojny wieczór', 'melisa, mięta, lipa (do sałatek lub z miodem i wodą)'],
    ['Urtica dioica', 'Zielona łąka', 'pokrzywa, mniszek, skrzyp, liście babki (nie przy chorych nerkach)'], ['Thymus serpyllum', 'Na jesienne dni', 'macierzanka, szałwia, lipa, kwiat bzu']]
    .forEach(function (x) { add('Mieszanki ziół', '🌾', x[0], x[1], BASE + x[2], INF); });
  add('Mieszanki ziół', '🧄', 'Salvia rosmarinus', 'Ocet czterech złodziei', BASE + 'po łyżce suszonych: rozmaryn, szałwia, tymianek, lawenda, mięta; kilka goździków, 2 ząbki czosnku', INF.concat('Dawna legenda mówi, że chronił przed zarazą – to tylko opowieść. Nie zastępuje szczepień ani higieny. Dziś: do sałatek i marynat.'));

  /* owoce z ziołami i przyprawami */
  [['Rubus idaeus', 'Malina z miętą', 'szklanka malin, garść mięty'], ['Malus domestica', 'Jabłko z cynamonem i goździkami', 'skórki jabłek, laska cynamonu, 4 goździki'], ['Fragaria ananassa', 'Truskawka z bazylią', 'szklanka truskawek, liście bazylii'],
    ['Pyrus communis', 'Gruszka z rozmarynem', 'pokrojona gruszka, gałązka rozmarynu'], ['Prunus domestica', 'Śliwka z cynamonem', 'śliwki bez pestek, cynamon'], ['Citrus sinensis', 'Pomarańcza z goździkami', 'skórka i plastry pomarańczy, goździki'],
    ['Citrus limon', 'Cytryna z tymiankiem', 'skórka cytryny, tymianek'], ['Vaccinium myrtillus', 'Jagoda z lawendą', 'szklanka jagód, łyżeczka suszonej lawendy'], ['Prunus cerasus', 'Wiśnia z wanilią', 'wiśnie, pół laski wanilii'],
    ['Rosa canina', 'Dzika róża z hibiskusem', 'nacięte owoce róży, suszony hibiskus'], ['Ribes nigrum', 'Czarna porzeczka z melisą', 'porzeczki, garść melisy'], ['Cydonia oblonga', 'Pigwa z imbirem', 'plastry pigwy i imbiru']]
    .forEach(function (x) { add('Owoce z ziołami', '🍓', x[0], x[1], BASE + x[2], INF); });

  /* kwiatowe */
  [['Rosa rugosa', 'Ocet różany', 'płatki róży z niepryskanego ogrodu'], ['Viola odorata', 'Ocet fiołkowy', 'kwiaty fiołka wonnego'], ['Tilia cordata', 'Ocet lipowy', 'kwiaty lipy'], ['Trifolium pratense', 'Ocet z czerwonej koniczyny', 'kwiaty koniczyny (nie przy lekach na krzepnięcie)'],
    ['Robinia pseudoacacia', 'Ocet akacjowy', 'same białe kwiaty robinii (reszta drzewa jest trująca)']]
    .forEach(function (x) { add('Kwiatowe', '🌸', x[0], x[1], BASE + 'garść: ' + x[2], INF); });

  /* warzywne i korzenne */
  add('Warzywne i korzenne', '🫚', 'Zingiber officinale', 'Ocet imbirowy', BASE + 'kawałek imbiru w plasterkach', INF);
  add('Warzywne i korzenne', '🌶️', 'Capsicum annuum', 'Ocet z chili', BASE + '2–3 suszone papryczki (ostrożnie, pali)', INF);
  add('Warzywne i korzenne', '🌱', 'Armoracia rusticana', 'Ocet chrzanowy', BASE + 'starty chrzan', INF);
  add('Warzywne i korzenne', '🧅', 'Allium cepa', 'Ocet z czerwonej cebuli', BASE + 'piórka czerwonej cebuli; trzymaj w lodówce i zużyj w 2 tygodnie', INF);
  add('Warzywne i korzenne', '🔥', 'Armoracia rusticana', '„Ognisty cydr” (fire cider)', BASE + 'chrzan, imbir, cebula, czosnek, papryczka; miód do smaku',
    ['Pokrój wszystko i włóż do słoja.', 'Zalej octem, odstaw na 3–4 tygodnie, potrząsaj codziennie.', 'Przecedź, dodaj miód, trzymaj w lodówce.', 'Bardzo ostry: nie przy wrzodach i zgadze. Miodu nie dla dzieci poniżej roku.']);

  /* do picia */
  var OXY = ['Zioła włóż do słoja do 1/3 wysokości.', 'Zalej mieszanką pół na pół: ocet jabłkowy i miód.', 'Odstaw na 2–4 tygodnie w ciemne miejsce, potrząsaj.', 'Przecedź. Pij łyżkę w szklance wody. Miód nie dla dzieci poniżej roku.'];
  add('Do picia', '🍯', 'Thymus vulgaris', 'Oxymel tymiankowy', 'tymianek, ocet jabłkowy, miód', OXY);
  add('Do picia', '🍯', 'Melissa officinalis', 'Oxymel melisowy', 'melisa, ocet jabłkowy, miód', OXY);
  add('Do picia', '🍯', 'Sambucus nigra', 'Oxymel z kwiatów bzu', 'suszone kwiaty bzu, ocet jabłkowy, miód', OXY);
  var SHRUB = ['Rozgnieć owoce z cukrem (po szklance) i zostaw na dobę w lodówce.', 'Odcedź syrop i dodaj szklankę octu jabłkowego.', 'Trzymaj w lodówce do 2–3 tygodni.', 'Do picia: 1–2 łyżki na szklankę wody gazowanej i lód.'];
  add('Do picia', '🥤', 'Rubus idaeus', 'Napój malinowy (shrub)', 'maliny, cukier, ocet jabłkowy, mięta', SHRUB);
  add('Do picia', '🥤', 'Rheum rhabarbarum', 'Napój rabarbarowy (shrub)', 'łodygi rabarbaru, cukier, ocet jabłkowy, imbir', SHRUB);
  add('Do picia', '🥤', 'Fragaria ananassa', 'Napój truskawkowy (shrub)', 'truskawki, cukier, ocet jabłkowy, bazylia', SHRUB);

  /* do ciała, włosów i domu */
  add('Do ciała i włosów', '💆', 'Salvia rosmarinus', 'Płukanka rozmarynowo-pokrzywowa', BASE + 'rozmaryn i suszona pokrzywa', INF.concat('Do włosów: 1–2 łyżki na litr wody. Unikaj oczu.'));
  add('Do ciała i włosów', '🛁', 'Lavandula angustifolia', 'Ocet do kąpieli z lawendą i różą', BASE + 'lawenda, płatki róży', INF.concat('Pół szklanki do wanny. Nie na podrażnioną skórę.'));
  add('Do domu', '🧽', 'Pinus sylvestris', 'Ocet sosnowy do podłóg', 'ocet spirytusowy, młode gałązki sosny', INF.concat('Rozcieńcz wodą. Nie na kamień i marmur, nigdy z wybielaczem.'));
  add('Do domu', '🧼', 'Mentha', 'Ocet miętowy do kuchni', 'ocet spirytusowy, garść mięty, skórka cytryny', INF.concat('Rozcieńcz pół na pół z wodą.'));

  ZE.vinegarWarn.push('Świeże zioła i czosnek zalewaj tylko kupnym octem (co najmniej 5%) i zawsze w całości przykryte.', 'Nie dodawaj roślin, których nie znasz na pewno. Piołunu, ruty i żywokostu tu nie ma celowo – mogą szkodzić.');
})();
