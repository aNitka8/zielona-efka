/* Wiedza w apce. Orientacyjna, spisana z ogólnej wiedzy ogrodniczej i zielarskiej – nie sprawdzał jej specjalista. */
window.ZE = {};
/* [nazwa, łacińska, grupa k=kaktusy i sukulenty / d=doniczkowe, światło, podlewanie co ile dni latem, zimą, trujące dla kota i psa (1/0), rada] */
ZE.plants = [
  ['Kaktus (większość gatunków)', 'Cactaceae', 'k', 'Pełne słońce', 14, 40, 0, 'Ziemia do kaktusów z piaskiem i doniczka z dziurką. Zimą chłodno (8–12°C) i prawie sucho – wtedy chętniej kwitnie. Uwaga na kolce.'],
  ['Opuncja', 'Opuntia', 'k', 'Pełne słońce', 14, 45, 0, 'Lubi upał. Drobne kolce łatwo wchodzą w skórę – przesadzaj w grubych rękawicach.'],
  ['Mammillaria', 'Mammillaria', 'k', 'Pełne słońce', 14, 40, 0, 'Kwitnie wianuszkiem po chłodnym i suchym zimowaniu.'],
  ['Grudnik', 'Schlumbergera', 'k', 'Jasno, bez ostrego słońca', 7, 10, 0, 'To kaktus z lasu: lubi lekko wilgotną ziemię. Gdy ma pąki, nie przestawiaj go, bo je zrzuci.'],
  ['Aloes', 'Aloe vera', 'k', 'Dużo słońca', 14, 30, 1, 'Lej po brzegu doniczki, nie w środek rozety.'],
  ['Eszeweria', 'Echeveria', 'k', 'Pełne słońce', 10, 30, 0, 'Gdy się wyciąga i blednie, ma za mało światła.'],
  ['Haworsja', 'Haworthia', 'k', 'Jasno', 14, 30, 0, 'Dobra na północne i wschodnie okno.'],
  ['Drzewko szczęścia (grubosz)', 'Crassula ovata', 'k', 'Jasno, trochę słońca', 12, 30, 1, 'Pomarszczone liście to pragnienie, miękkie i żółte to nadmiar wody.'],
  ['Kalanchoe', 'Kalanchoe blossfeldiana', 'k', 'Jasno', 10, 20, 1, 'Po kwitnieniu przytnij przekwitłe pędy.'],
  ['Wilczomlecz (udaje kaktus)', 'Euphorbia', 'k', 'Słońce', 14, 30, 1, 'Biały sok parzy skórę i oczy. Rękawiczki obowiązkowe.'],
  ['Litops (żywe kamienie)', 'Lithops', 'k', 'Pełne słońce', 21, 60, 0, 'Bardzo łatwo go przelać. Gdy zmienia liście, nie podlewaj wcale.'],
  ['Sansewieria', 'Dracaena trifasciata', 'd', 'Od cienia po słońce', 14, 30, 1, 'Znosi zapominanie. Zgniłe liście to przelanie.'],
  ['Zamiokulkas', 'Zamioculcas zamiifolia', 'd', 'Półcień', 14, 30, 1, 'Magazynuje wodę w bulwach, więc podlewaj oszczędnie.'],
  ['Monstera', 'Monstera deliciosa', 'd', 'Jasno, światło rozproszone', 7, 12, 1, 'Daj jej podporę. Dziury w liściach pojawiają się przy dobrym świetle.'],
  ['Epipremnum', 'Epipremnum aureum', 'd', 'Jasno lub półcień', 7, 12, 1, 'Łatwo się ukorzenia w szklance wody.'],
  ['Skrzydłokwiat', 'Spathiphyllum', 'd', 'Półcień', 5, 8, 1, 'Gdy klapnie, chce pić. Lubi wilgotne powietrze.'],
  ['Fikus', 'Ficus', 'd', 'Jasno', 7, 12, 1, 'Nie lubi przestawiania i przeciągów – zrzuca wtedy liście.'],
  ['Storczyk (falenopsis)', 'Phalaenopsis', 'd', 'Jasno, bez ostrego słońca', 7, 10, 0, 'Zanurz doniczkę na 15 minut i dobrze odsącz. Srebrne korzenie chcą wody, zielone nie.'],
  ['Zielistka', 'Chlorophytum comosum', 'd', 'Jasno lub półcień', 6, 12, 0, 'Brązowe końce: suche powietrze albo twarda woda.'],
  ['Paprotka', 'Nephrolepis exaltata', 'd', 'Półcień', 3, 6, 0, 'Ziemia stale lekko wilgotna, częste zraszanie.'],
  ['Kalatea', 'Calathea', 'd', 'Półcień', 5, 8, 0, 'Lubi miękką wodę i wilgotne powietrze.'],
  ['Pelargonia', 'Pelargonium', 'd', 'Słońce', 3, 21, 1, 'Obrywaj przekwitłe kwiaty. Zimuj jasno i chłodno.'],
  ['Fiołek afrykański', 'Saintpaulia', 'd', 'Jasno, bez słońca', 5, 8, 0, 'Podlewaj od spodka, nie po liściach.']
];
/* [nazwa, łacińska, na co stosowane tradycyjnie, uprawa, suszenie i parzenie, uwaga] */
ZE.herbs = [
  ['Mięta', 'Mentha', 'trawienie, orzeźwienie', 'Wilgotna ziemia, słońce lub półcień. Sadź w donicy, bo się rozrasta.', 'Susz w cieniu. Łyżeczka na szklankę, 5–10 minut pod przykryciem.', 'Przy zgadze może ją nasilać.'],
  ['Melisa', 'Melissa officinalis', 'uspokojenie, sen, trawienie', 'Słońce, żyzna ziemia.', 'Zbieraj przed kwitnieniem. Parz pod przykryciem 10 minut.', 'Ostrożnie przy chorej tarczycy i lekach nasennych.'],
  ['Rumianek', 'Matricaria chamomilla', 'żołądek, łagodzenie podrażnień', 'Słońce, lekka ziemia.', 'Susz same koszyczki.', 'Może uczulać osoby z alergią na rośliny astrowate.'],
  ['Szałwia', 'Salvia officinalis', 'płukanie gardła i jamy ustnej', 'Słońce, przepuszczalna ziemia, mało wody.', 'Liście susz cienko rozłożone.', 'Nie w ciąży i przy karmieniu; nie pij długo.'],
  ['Tymianek', 'Thymus vulgaris', 'kaszel, przyprawa', 'Pełne słońce, sucho.', 'Susz całe gałązki w pęczkach.', 'Olejku nie pij.'],
  ['Pokrzywa', 'Urtica dioica', 'napar „na włosy i skórę”, zupy', 'Rośnie dziko; zbieraj z dala od dróg.', 'Młode listki. Po suszeniu nie parzy.', 'Ostrożnie przy chorych nerkach, sercu i lekach moczopędnych.'],
  ['Nagietek', 'Calendula officinalis', 'skóra, maceraty w oleju', 'Słońce, łatwy z nasion.', 'Susz płatki w przewiewie.', 'Możliwe uczulenie (astrowate).'],
  ['Lawenda', 'Lavandula', 'wyciszenie, zapach w szafie', 'Słońce, sucha wapienna ziemia.', 'Ścinaj, gdy pąki się otwierają.', 'Olejek może drażnić i szkodzi kotom.'],
  ['Rozmaryn', 'Salvia rosmarinus', 'przyprawa, płukanka do włosów', 'Słońce; zimą jasno i chłodno.', 'Susz gałązki.', 'Dużych ilości nie jedz w ciąży.'],
  ['Bazylia', 'Ocimum basilicum', 'przyprawa', 'Ciepło, słońce, podlewaj od dołu.', 'Lepiej świeża lub mrożona.', 'Nie znosi zimna.'],
  ['Babka lancetowata', 'Plantago lanceolata', 'syrop na gardło', 'Dziko na łąkach.', 'Młode liście, susz szybko.', 'Uważaj, by nie pomylić rośliny.'],
  ['Krwawnik', 'Achillea millefolium', 'trawienie, przemywanie', 'Słońce, znosi suszę.', 'Susz kwiatostany.', 'Nie w ciąży; może uczulać (astrowate).'],
  ['Lipa', 'Tilia', 'przeziębienie, rozgrzanie', 'Drzewo – zbieraj kwiaty z przylistkami.', 'Parz 10 minut.', 'Zbieraj z dala od ruchliwych ulic.'],
  ['Czarny bez (kwiat)', 'Sambucus nigra', 'napar, syrop', 'Dziko rosnący krzew.', 'Susz całe baldachy.', 'Surowe owoce, liście i łodygi są trujące.'],
  ['Dziurawiec', 'Hypericum perforatum', 'nastrój, trawienie', 'Słońce, suche łąki.', 'Susz ziele z kwiatami.', 'WAŻNE: osłabia wiele leków (m.in. antykoncepcję i leki na serce) i uwrażliwia na słońce. Najpierw spytaj lekarza.']
];
/* [nazwa, ikona, składniki, kroki] */
ZE.vinegars = [
  ['Ocet jabłkowy', '🍎', 'jabłka lub obierki i gniazda nasienne; woda przegotowana, ostudzona; 1 łyżka cukru na szklankę wody', ['Napełnij czysty słój do połowy jabłkami.', 'Zalej wodą z rozpuszczonym cukrem tak, by owoce były przykryte.', 'Przykryj gazą i postaw w cieple bez słońca.', 'Przez 2 tygodnie mieszaj codziennie czystą łyżką, zatapiając owoce.', 'Przecedź i zostaw pod gazą na 4–6 tygodni.', 'Gdy pachnie ostro i kwaśno, przelej do butelek.']],
  ['Ocet gruszkowy', '🍐', 'dojrzałe gruszki, woda, cukier jak w jabłkowym', ['Pokrój gruszki i włóż do słoja.', 'Dalej tak samo jak ocet jabłkowy.']],
  ['Ocet malinowy', '🍓', 'maliny, woda, 1 łyżka cukru lub miodu na szklankę', ['Zalej owoce słodką wodą.', 'Mieszaj codziennie przez 10 dni.', 'Przecedź i dojrzewaj 4 tygodnie pod gazą.']],
  ['Ocet z dzikiej róży', '🌹', 'owoce dzikiej róży (umyte, nacięte), woda, cukier', ['Jak ocet jabłkowy, ale dojrzewaj dłużej – około 2 miesięcy.']],
  ['Ocet ziołowy', '🌿', 'gotowy ocet jabłkowy i suszone zioła (np. tymianek, rozmaryn, szałwia)', ['Włóż garść suszonych ziół do butelki.', 'Zalej octem i zamknij.', 'Odstaw w ciemne miejsce na 2–3 tygodnie i przecedź.']],
  ['Ocet do sprzątania', '🍋', 'ocet spirytusowy i skórki cytrusów', ['Zalej skórki octem w słoiku.', 'Po 2 tygodniach przecedź i rozcieńcz wodą pół na pół.', 'Nie używaj na marmur i kamień. Nigdy nie mieszaj z wybielaczem!']]
];
ZE.vinegarWarn = ['Pojawiła się puszysta albo kolorowa pleśń? Wyrzuć całość. Gładka, galaretowata błona to zwykle „matka octowa”.', 'Domowego octu nie używaj do zaprawiania i przechowywania przetworów – nie znasz jego mocy.', 'Do picia zawsze mocno rozcieńczaj. Niszczy szkliwo i drażni żołądek; przy lekach i chorobach spytaj lekarza.'];
/* objawy: [klucz, nazwa, [ [przyczyna, jak sprawdzić, co zrobić] ]] */
ZE.problems = [
  ['yellow', '🟡 Żółte liście', [['Za dużo wody', 'Ziemia długo mokra, liście miękkie.', 'Przestań podlewać, aż ziemia przeschnie. Wylej wodę z podstawki.'], ['Za mało wody', 'Ziemia sucha i odstaje od doniczki.', 'Zanurz doniczkę w wodzie na 15 minut i odsącz.'], ['Brak składników', 'Liście żółkną, a nerwy zostają zielone.', 'Od wiosny do jesieni nawoź co 2–4 tygodnie.'], ['Naturalne starzenie', 'Pojedyncze liście na samym dole.', 'Usuń je – to normalne.']]],
  ['brown', '🟤 Brązowe końce lub plamy', [['Suche powietrze', 'Grzejnik w pobliżu, suche brzegi.', 'Odsuń od grzejnika, ustaw na tacy z mokrym keramzytem.'], ['Poparzenie słońcem', 'Jasne lub brązowe plamy od strony okna.', 'Przestaw w miejsce z rozproszonym światłem.'], ['Twarda woda lub za dużo nawozu', 'Biały osad na ziemi.', 'Lej odstaną lub przefiltrowaną wodę, przepłucz ziemię.'], ['Choroba grzybowa', 'Okrągłe plamy z żółtą obwódką.', 'Obetnij chore liście, nie zraszaj, przewietrz.']]],
  ['drop', '🌸 Opadają kwiaty lub pąki', [['Przestawienie lub przeciąg', 'Roślina niedawno zmieniła miejsce.', 'Zostaw ją w jednym miejscu.'], ['Nierówne podlewanie', 'Raz sucho, raz mokro.', 'Podlewaj regularnie, gdy przeschnie góra ziemi.'], ['Koniec kwitnienia', 'Kwiaty po prostu przekwitły.', 'Obetnij i daj roślinie odpocząć.']]],
  ['soft', '🥀 Miękka, więdnie', [['Gnicie korzeni', 'Ziemia mokra, brzydki zapach, ciemna nasada.', 'Wyjmij z doniczki, obetnij czarne korzenie, przesadź do suchej świeżej ziemi i nie podlewaj kilka dni.'], ['Przesuszenie', 'Ziemia sucha, doniczka bardzo lekka.', 'Zanurz w wodzie na 15 minut.'], ['Zimno', 'Stała przy zimnym oknie.', 'Przenieś w cieplejsze miejsce i usuń przemarznięte części.']]],
  ['pale', '⬜ Blada, wyciągnięta', [['Za mało światła', 'Długie, cienkie pędy w stronę okna.', 'Stopniowo przestaw bliżej okna. Obracaj doniczkę.']]],
  ['bugs', '🕷️ Robaczki, pajęczynki, naloty', [['Przędziorek', 'Drobna pajęczynka, żółte kropki.', 'Odizoluj, opłucz pod prysznicem, zwiększ wilgotność, powtarzaj co kilka dni.'], ['Wełnowiec', 'Białe kłaczki jak wata (częste na kaktusach).', 'Zmywaj patyczkiem z alkoholem, sprawdź też korzenie.'], ['Ziemiórki', 'Małe czarne muszki z ziemi.', 'Przesusz ziemię, postaw żółte lepy.'], ['Mączniak', 'Biały mączysty nalot.', 'Usuń chore liście, przewietrz, nie mocz liści.']]],
  ['wrinkle', '💦 Pomarszczona (kaktus, sukulent)', [['Pragnienie', 'Ziemia sucha od dawna, korzenie zdrowe.', 'Porządnie podlej raz i poczekaj.'], ['Zgniłe korzenie', 'Ziemia mokra, a roślina mimo to się marszczy.', 'Obetnij zgniłe części, osusz 3–5 dni, posadź w suchej ziemi.']]]
];
ZE.problems.push(
  ['powder', '🤍 Biały mączysty nalot', [['Mączniak prawdziwy', 'Biały pyłek na liściach, który daje się zetrzeć.', 'Usuń chore liście, zapewnij przewiew, nie mocz liści. Pomaga oprysk z mleka (1 część na 9 części wody) albo preparat z siarką.']]],
  ['spots', '⚫ Czarne lub brunatne kropki', [['Plamistość grzybowa', 'Okrągłe plamy, często z żółtą obwódką.', 'Obetnij chore liście, nie zraszaj, odsuń od innych roślin. Gdy się rozchodzi – środek grzybobójczy ze sklepu ogrodniczego.']]],
  ['holes', '🕳️ Dziury i obgryzione brzegi', [['Ślimaki lub gąsienice', 'Śluz, odchody, ślady pod liśćmi i w ziemi.', 'Zbierz je ręcznie, najlepiej wieczorem. Zabezpiecz doniczkę lub grządkę.'], ['Uszkodzenie mechaniczne albo kot', 'Równe ślady zębów lub pęknięcia.', 'Przestaw roślinę. Sprawdź, czy nie jest trująca dla zwierzaka.']]],
  ['flies', '🦟 Muszki nad ziemią', [['Ziemiórki', 'Małe czarne muszki i ciągle mokra ziemia.', 'Daj ziemi przeschnąć, nasyp warstwę piasku, powieś żółte lepy.']]],
  ['rot', '🟫 Gnije u nasady', [['Zgnilizna korzeni lub łodygi', 'Miękka, ciemna nasada, przykry zapach.', 'Wyjmij, obetnij wszystko ciemne do zdrowej tkanki, obsusz i posadź w suchej, świeżej ziemi. Zdrowy wierzchołek ukorzeń osobno.']]]
);
ZE.problems.push(
  ['fall', '🍂 Opadają liście', [['Przelanie', 'Ziemia mokra, spadają także zielone, miękkie liście.', 'Daj ziemi przeschnąć na 2–3 cm w głąb, wylej wodę z podstawki.'], ['Przesuszenie', 'Ziemia sucha, liście żółkną lub schną przed opadnięciem.', 'Wstaw doniczkę na 20 minut do wody, potem odsącz.'], ['Zmiana miejsca, przeciąg lub zimno', 'Roślina niedawno przestawiona albo stoi przy oknie czy drzwiach.', 'Postaw w ciepłym, jasnym miejscu i nie przestawiaj.'], ['Mało światła zimą', 'Opadają głównie dolne liście.', 'Przysuń bliżej okna i podlewaj rzadziej.']]],
  ['curl', '🌀 Zwinięte lub pofalowane liście', [['Brak wody lub suche powietrze', 'Ziemia sucha, liście zwijają się do środka.', 'Podlej porządnie, odsuń od grzejnika.'], ['Mszyce lub wciornastki', 'Obejrzyj spód liści i młode pędy przez lupę.', 'Opłucz roślinę, powtórz opryski szarym mydłem z wodą co kilka dni.'], ['Za ostre słońce lub gorąco', 'Zwinięte liście od strony okna.', 'Odsuń od szyby, w południe osłoń firanką.']]],
  ['crisp', '🏜️ Suche, chrupiące liście', [['Długie przesuszenie', 'Ziemia twarda, odstaje od doniczki.', 'Namocz doniczkę w wodzie, suche liście obetnij.'], ['Za suche powietrze', 'Schną brzegi i końce, zwłaszcza zimą.', 'Ustaw na tacy z mokrym keramzytem, trzymaj z dala od grzejnika.']]],
  ['sticky', '🍯 Lepkie liście', [['Mszyce, tarczniki lub miseczniki', 'Brązowe tarczki na łodygach, małe owady na młodych pędach.', 'Zetrzyj wacikiem z wodą i szarym mydłem, odizoluj roślinę, powtarzaj co tydzień.'], ['Naturalne kropelki (nektar)', 'Brak owadów, roślina kwitnie lub ma pąki, np. hoja.', 'Nic nie rób, możesz przetrzeć wilgotną ściereczką.']]],
  ['sunburn', '☀️ Jasne, wypalone plamy', [['Poparzenie słoneczne', 'Plamy od strony okna, po nagłym wystawieniu na słońce.', 'Odsuń od ostrego słońca. Przyzwyczajaj stopniowo przez 1–2 tygodnie. Plamy nie znikną, ale nowe liście będą zdrowe.']]],
  ['mold', '🍄 Pleśń lub grzybki na ziemi', [['Za mokra ziemia i mało powietrza', 'Biały puch albo małe kapelusze na powierzchni.', 'Zdejmij wierzchnią warstwę ziemi, podlewaj rzadziej, przewietrz. Grzybki wyrzuć i nie pozwól zjeść ich zwierzakom.'], ['Osad z twardej wody', 'Twarda, biała skorupka, która nie jest puszysta.', 'Zeskrob ją, podlewaj odstaną lub przegotowaną wodą.']]],
  ['stunted', '🐌 Nie rośnie', [['Spoczynek zimowy', 'Jest jesień lub zima, roślina wygląda zdrowo.', 'To normalne. Podlewaj mniej, nie nawoź do wiosny.'], ['Za ciasna doniczka lub wyjałowiona ziemia', 'Korzenie wychodzą dołem.', 'Wiosną przesadź do trochę większej doniczki ze świeżą ziemią.'], ['Mało światła', 'Roślina stoi daleko od okna.', 'Przysuń bliżej światła.']]],
  ['nobloom', '🌷 Nie chce kwitnąć', [['Mało światła', 'Rośnie w liście, pąków brak.', 'Postaw w jaśniejszym miejscu.'], ['Brak zimowego odpoczynku (kaktusy, grudnik)', 'Cały rok ciepło i mokro.', 'Zimą trzymaj chłodniej i podlewaj bardzo mało. Kaktusom daj jasne, chłodne miejsce.'], ['Za dużo azotu', 'Bujne liście, mocno nawożona.', 'Zmień nawóz na taki do roślin kwitnących i dawaj rzadziej.']]],
  ['crack', '💥 Pęka łodyga, liść lub kaktus', [['Nagłe obfite podlanie po suszy', 'Pęknięcia pojawiły się po podlaniu.', 'Podlewaj regularniej i mniejszymi porcjami. Rana zaschnie, trzymaj ją suchą.'], ['Mróz', 'Roślina stała na balkonie lub dotykała zimnej szyby.', 'Przenieś w cieplejsze miejsce, miękkie części obetnij.']]],
  ['red', '🔴 Czerwienieje lub fioletowieje', [['Mocne słońce lub chłód', 'Sukulenty i kaktusy rumienią się od strony światła.', 'Często to naturalna ochrona. Jeśli marnieje, osłoń przed ostrym słońcem i chłodem.'], ['Brak składników lub chore korzenie', 'Liście matowe, roślina nie rośnie.', 'Sprawdź korzenie, wiosną przesadź lub delikatnie nawieź.']]]
);
ZE.problems.push(
  ['veins', '🍃 Żółte liście, zielone żyłki', [['Chloroza (brak żelaza lub magnezu)', 'Najpierw bledną młode albo starsze liście, a żyłki zostają zielone.', 'Podlewaj miękką, odstaną wodą i nawieź nawozem z żelazem i magnezem.'], ['Za twarda woda', 'Na ziemi biały osad.', 'Używaj deszczówki lub wody przegotowanej, wiosną wymień ziemię.']]],
  ['mosaic', '🎨 Dziwne wzory, mozaika na liściach', [['Możliwy wirus', 'Jasne i ciemne łatki, pierścienie, zniekształcone liście.', 'Na wirusy nie ma lekarstwa. Odizoluj roślinę, umyj ręce i narzędzia, a gdy się rozszerza, wyrzuć ją do śmieci.'], ['Naturalna pstrość odmiany', 'Roślina taka była od początku i dobrze rośnie.', 'Nic nie rób.']]],
  ['silver', '🌫️ Srebrzyste smugi i plamki', [['Wciornastki', 'Drobne czarne kropki i wąskie, ruchliwe owady pod liściem.', 'Opłucz roślinę, powieś niebieskie lub żółte lepy, powtarzaj opryski szarym mydłem.']]],
  ['cotton', '☁️ Białe kłaczki jak wata', [['Wełnowce', 'Watowate kępki w kątach liści i na łodygach, lepkość.', 'Usuń patyczkiem z wacikiem z alkoholem, odizoluj, sprawdzaj co kilka dni.']]],
  ['whitefly', '🦋 Białe muszki podrywają się z liści', [['Mączlik', 'Po potrząśnięciu rośliną unosi się chmurka białych owadów.', 'Powieś żółte lepy, opłucz spód liści, pryskaj szarym mydłem z wodą co kilka dni.']]],
  ['scale', '🐚 Brązowe tarczki na łodydze', [['Tarczniki lub miseczniki', 'Twarde wypukłe tarczki, które da się zdrapać paznokciem.', 'Zdrap lub zetrzyj szczoteczką z wodą i mydłem, obetnij mocno zajęte pędy, powtarzaj co tydzień.']]],
  ['bite', '🐱 Nadgryziona przez zwierzaka', [['Kot lub pies', 'Ślady zębów, połamane liście, rozkopana ziemia.', 'Przestaw roślinę wyżej. Sprawdź, czy nie jest trująca. Gdy zwierzak źle się czuje, od razu dzwoń do weterynarza.']]],
  ['smell', '👃 Brzydki zapach z doniczki', [['Gnicie korzeni w mokrej ziemi', 'Zapach stęchlizny, ziemia długo mokra, brak dziurek w donicy.', 'Wyjmij roślinę, obetnij zgniłe korzenie, przesadź do świeżej ziemi w donicy z dziurkami.']]],
  ['rootsout', '🌱 Korzenie wychodzą z doniczki', [['Za ciasna doniczka', 'Korzenie dołem lub na wierzchu, woda szybko przelatuje.', 'Wiosną przesadź do doniczki o 2–4 cm większej.'], ['Korzenie powietrzne', 'Rosną z łodygi, np. u monstery czy storczyka.', 'To zdrowe. Nie obcinaj ich.']]],
  ['water', '🚰 Woda stoi albo od razu przelatuje', [['Zbita ziemia', 'Woda długo stoi na wierzchu.', 'Spulchnij ziemię patyczkiem, a wiosną przesadź do lżejszej, z drenażem.'], ['Przeschnięta bryła', 'Woda spływa bokiem i wylatuje dołem.', 'Zanurz doniczkę w wodzie na 20–30 minut.']]],
  ['lean', '↗️ Przechyla się lub przewraca', [['Rośnie do światła', 'Pochyla się w stronę okna.', 'Obracaj doniczkę co tydzień o ćwierć obrotu.'], ['Słabe korzenie lub za lekka donica', 'Roślina chwieje się w ziemi.', 'Sprawdź korzenie, dodaj podpórkę, wybierz cięższą donicę.']]],
  ['smallleaf', '🔎 Nowe liście małe lub zniekształcone', [['Mało światła lub składników', 'Każdy kolejny liść mniejszy.', 'Przysuń do okna, wiosną i latem lekko nawoź.'], ['Szkodniki w wierzchołku', 'Obejrzyj najmłodsze liście przez lupę.', 'Odizoluj, opłucz, pryskaj szarym mydłem z wodą.']]],
  ['cork', '🌵 Kaktus drewnieje, brązowa skorupa', [['Starzenie (korkowacenie)', 'Twarde, suche, brązowe od dołu, kaktus rośnie dalej.', 'To naturalne, nic nie trzeba robić.'], ['Uraz, słońce lub szkodniki', 'Plamy pojawiają się wyżej i szybko.', 'Obejrzyj pod lupą, osłoń przed ostrym słońcem. Miękkie miejsca wytnij do zdrowej tkanki.']]],
  ['budsdry', '🥀 Pąki i kwiaty szybko schną', [['Za sucho lub za gorąco', 'Stoi przy grzejniku lub w pełnym słońcu.', 'Odsuń od ciepła, podlewaj równo.'], ['Naturalne przekwitanie', 'Kwiaty mają już kilka tygodni.', 'Obetnij przekwitłe, roślina odpocznie.']]]
);
ZE.months = ['Zaplanuj wysiewy i sprawdź, czy rośliny nie stoją w przeciągu.', 'Czas wysiać pierwsze zioła na parapecie.', 'Czas przesadzania i pierwszego nawożenia.', 'Budź kaktusy większą ilością wody i powoli przyzwyczajaj je do słońca.', 'Po 15 maja wystaw rośliny na balkon i posadź zioła.', 'Zbieraj kwiat lipy, bzu i rumianek.', 'Susz zioła; podlewaj rano lub wieczorem.', 'Zbieraj miętę i melisę, rozmnażaj rośliny z sadzonek.', 'Zbieraj dziką różę i jabłka na ocet; wnieś rośliny do domu przed zimnem.', 'Ograniczaj podlewanie i nawożenie.', 'Przenieś kaktusy na chłodne, jasne zimowanie.', 'Uważaj na grzejniki i rośliny trujące dla zwierząt (gwiazda betlejemska, jemioła).'];
