/* Grzyby. NIE sprawdzał tego grzyboznawca – apka nie służy do decydowania, co zjeść.
   [ocena: j=jadalny, o=jadalny tylko po obróbce / z zastrzeżeniem, n=niejadalny, t=trujący, s=śmiertelnie trujący; nazwa; łacińska; jak wygląda i gdzie; uwaga] */
ZE.mushrooms = [
  ['j', 'Borowik szlachetny (prawdziwek)', 'Boletus edulis', 'Brązowy kapelusz, gruby trzon z jasną siateczką, rurki białe, potem oliwkowe. Lasy iglaste i liściaste.', 'Mylony z gorzkim goryczakiem (różowiejące pory, ciemna siateczka).'],
  ['j', 'Borowik usiatkowany', 'Boletus reticulatus', 'Jaśniejszy, matowy kapelusz, siateczka na całym trzonie. Pod dębami, już od maja.', 'Mylony z goryczakiem.'],
  ['j', 'Borowik sosnowy', 'Boletus pinophilus', 'Ciemnoczerwonobrązowy kapelusz, pękaty trzon. Bory sosnowe.', 'Mylony z goryczakiem.'],
  ['j', 'Podgrzybek brunatny', 'Imleria badia', 'Kasztanowy kapelusz, żółtawe rurki siniejące po dotknięciu. Bory.', 'Zbieraj tylko młode i zdrowe.'],
  ['j', 'Podgrzybek zajączek', 'Xerocomus subtomentosus', 'Zamszowy, oliwkowobrązowy kapelusz, żółte pory.', 'Szybko pleśnieje – starych nie brać.'],
  ['j', 'Podgrzybek złotopory', 'Xerocomellus chrysenteron', 'Spękany kapelusz z czerwonawym miąższem w pęknięciach.', 'Często robaczywy i spleśniały.'],
  ['j', 'Maślak zwyczajny', 'Suillus luteus', 'Śluzowaty brązowy kapelusz, pierścień na trzonie. Pod sosnami.', 'Zdejmij skórkę; u niektórych przeczyszcza.'],
  ['j', 'Maślak żółty (modrzewiowy)', 'Suillus grevillei', 'Żółtopomarańczowy, lepki. Tylko pod modrzewiami.', 'Zdejmij śliską skórkę.'],
  ['j', 'Maślak sitarz', 'Suillus bovinus', 'Skórzasty kapelusz, duże kanciaste pory. Mokre bory.', 'W gotowaniu robi się fioletowawy – to normalne.'],
  ['j', 'Maślak pstry', 'Suillus variegatus', 'Kosmkowaty, żółtobrązowy kapelusz. Piaszczyste bory.', 'Młode są najlepsze.'],
  ['j', 'Koźlarz babka', 'Leccinum scabrum', 'Szarobrązowy kapelusz, trzon z ciemnymi łuseczkami. Pod brzozami.', 'Dobrze ugotować.'],
  ['o', 'Koźlarz czerwony', 'Leccinum aurantiacum', 'Pomarańczowoczerwony kapelusz, pod osikami. Miąższ ciemnieje.', 'Gotować długo (min. 20 minut); surowy szkodzi.'],
  ['o', 'Koźlarz pomarańczowożółty', 'Leccinum versipelle', 'Żółtopomarańczowy, czarne łuski na trzonie. Pod brzozami.', 'Tylko dobrze ugotowany.'],
  ['o', 'Borowik ceglastopory', 'Neoboletus erythropus', 'Ciemny kapelusz, czerwone pory, mocno sinieje.', 'Tylko po długim gotowaniu; łatwo pomylić z trującymi.'],
  ['o', 'Borowik ponury', 'Suillellus luridus', 'Czerwonawa siateczka na trzonie, sinieje.', 'Surowy trujący; nie łączyć z alkoholem.'],
  ['j', 'Piaskowiec kasztanowaty', 'Gyroporus castaneus', 'Kasztanowy, pusty w środku trzon, jasne pory.', 'Rzadki – lepiej zostawić.'],
  ['j', 'Pieprznik jadalny (kurka)', 'Cantharellus cibarius', 'Cały żółty, fałdy zbiegają po trzonie, pachnie morelą. Lasy.', 'Mylona z lisówką pomarańczową.'],
  ['j', 'Pieprznik trąbkowy', 'Craterellus tubaeformis', 'Brązowy lejek na żółtym trzonie, rośnie gromadami jesienią.', 'Uważaj na małe brązowe trujące grzyby obok.'],
  ['j', 'Lejkowiec dęty', 'Craterellus cornucopioides', 'Czarny, cienki lejek. Lasy liściaste. Świetny suszony.', 'Trudno go pomylić.'],
  ['j', 'Kolczak obłączasty', 'Hydnum repandum', 'Kremowy, pod spodem kolce zamiast blaszek.', 'Starsze bywają gorzkie.'],
  ['j', 'Czubajka kania', 'Macrolepiota procera', 'Duży parasol z łuskami, ruchomy pierścień, „zygzaki” na trzonie.', 'BARDZO groźne pomyłki z muchomorem sromotnikowym i plamistym. Nie zbieraj zamkniętych!'],
  ['o', 'Czubajka czerwieniejąca', 'Chlorophyllum rhacodes', 'Jak kania, ale miąższ czerwienieje, trzon gładki.', 'U części osób powoduje dolegliwości.'],
  ['j', 'Gołąbek zielonawy', 'Russula virescens', 'Zielony, spękany w łatki kapelusz. Lasy liściaste.', 'Zielone gołąbki myli się z muchomorem sromotnikowym!'],
  ['j', 'Gołąbek wyborny (modrożółty)', 'Russula cyanoxantha', 'Kapelusz fioletowozielony, blaszki miękkie, elastyczne.', 'Sprawdź, czy nie ma pochwy ani pierścienia.'],
  ['j', 'Gołąbek oliwkowy', 'Russula olivacea', 'Duży, oliwkowoczerwony.', 'Surowy szkodzi – gotować.'],
  ['j', 'Mleczaj rydz', 'Lactarius deliciosus', 'Pomarańczowy z kręgami, wypływa marchwiowe mleczko. Pod sosnami.', 'Mylony z wełnianką (białe mleczko).'],
  ['j', 'Mleczaj świerkowy (rydz)', 'Lactarius deterrimus', 'Jak rydz, zielenieje; pod świerkami.', 'Często robaczywy.'],
  ['o', 'Opieńka miodowa', 'Armillaria mellea', 'Kępy na pniach, miodowe kapelusze z pierścieniem. Jesień.', 'Surowa trująca: obgotować, wodę wylać. Mylona z maślanką i hełmówką.'],
  ['o', 'Opieńka ciemna', 'Armillaria ostoyae', 'Brązowe łuski, kępy na drewnie.', 'Tylko po obgotowaniu.'],
  ['j', 'Łuskwiak nameko', 'Pholiota microspora', 'Azjatycki, śluzowaty pomarańczowy; z uprawy.', 'Nie zbierać „podobnych” w lesie.'],
  ['j', 'Boczniak ostrygowaty', 'Pleurotus ostreatus', 'Szarobrązowe muszle na pniach, późną jesienią i zimą.', 'Jadalny, łatwy w domowej uprawie.'],
  ['j', 'Boczniak łyżkowaty', 'Pleurotus pulmonarius', 'Jasne muszle na drewnie, latem.', 'Sprawdź, czy rośnie na drewnie.'],
  ['o', 'Płomiennica zimowa (zimówka)', 'Flammulina velutipes', 'Pomarańczowe lepkie kapelusze, aksamitny ciemny trzon. Zimą.', 'Mylona z hełmówką obrzeżoną.'],
  ['j', 'Twardzioszek przydrożny', 'Marasmius oreades', 'Mały, beżowy, rośnie w „czarcich kręgach” w trawie.', 'Mylony z trującymi lejkówkami.'],
  ['o', 'Gąsówka naga (fioletowa)', 'Lepista nuda', 'Fioletowe blaszki, pachnie kwiatowo. Późna jesień.', 'Surowa szkodzi; mylona z zasłonakami.'],
  ['j', 'Pieczarka polna', 'Agaricus campestris', 'Biała, blaszki różowe, potem brązowe. Łąki.', 'ŚMIERTELNE pomyłki z muchomorami (mają stale białe blaszki).'],
  ['j', 'Pieczarka leśna', 'Agaricus sylvaticus', 'Brązowe łuski, miąższ czerwienieje. Lasy iglaste.', 'Sprawdź kolor blaszek i podstawę trzonu.'],
  ['j', 'Czernidłak kołpakowaty', 'Coprinus comatus', 'Wysoki biały, kosmaty; tylko młode, z białymi blaszkami.', 'Jeść od razu; starsze czernieją.'],
  ['o', 'Czernidłak pospolity', 'Coprinopsis atramentaria', 'Szary dzwonek w kępach.', 'Z alkoholem (nawet 3 dni później) wywołuje zatrucie.'],
  ['j', 'Purchawica olbrzymia', 'Calvatia gigantea', 'Biała kula jak piłka na łące.', 'Tylko biała i jednolita w środku.'],
  ['j', 'Purchawka chropowata', 'Lycoperdon perlatum', 'Biała gruszka z kolcami.', 'Przekrój: musi być jednolicie biała – nie może mieć zarysu blaszek!'],
  ['o', 'Smardz jadalny', 'Morchella esculenta', 'Kapelusz jak plaster miodu, pusty w środku. Wiosna.', 'W Polsce częściowo chroniony poza ogrodami i sadami. Tylko po ugotowaniu. Mylony z piestrzenicą.'],
  ['n', 'Naparstniczka czeska', 'Verpa bohemica', 'Pomarszczona czapeczka na długim trzonie, wiosną.', 'Może szkodzić.'],
  ['o', 'Siedzuń sosnowy (kozia broda)', 'Sparassis crispa', 'Wygląda jak duża gąbka lub sałata u podstawy sosen.', 'Zbieraj z umiarem, dobrze oczyść.'],
  ['j', 'Ozorek dębowy', 'Fistulina hepatica', 'Czerwony jak język, na dębach, „krwawi” sokiem.', 'Lekko kwaśny.'],
  ['j', 'Żagiew łuskowata', 'Cerioporus squamosus', 'Duża, łuskowata huba, pachnie ogórkiem.', 'Tylko młode, miękkie.'],
  ['o', 'Żółciak siarkowy', 'Laetiporus sulphureus', 'Jaskrawożółte półki na drzewach.', 'Gotować; z cisa i robinii nie zbierać.'],
  ['j', 'Uszak bzowy', 'Auricularia auricula-judae', 'Brązowe „uszy” na czarnym bzie, galaretowate.', 'Jeść po ugotowaniu.'],
  ['j', 'Soplówka jeżowata', 'Hericium erinaceus', 'Biała „broda” z długich kolców na pniach.', 'W lesie CHRONIONA – tylko z uprawy.'],
  ['o', 'Mleczaj smaczny', 'Lactifluus volemus', 'Pomarańczowobrązowy, dużo białego mleczka, pachnie śledziem.', 'Rzadki; lepiej zostawić.'],
  ['o', 'Muchomor czerwieniejący', 'Amanita rubescens', 'Różowobrązowy z łatkami, miąższ czerwienieje.', 'Surowy trujący. Bardzo łatwo o pomyłkę – nie dla początkujących.'],
  ['j', 'Wodnicha modrzewiowa', 'Hygrophorus lucorum', 'Cytrynowożółta, lepka, pod modrzewiami.', 'Mała – łatwo pomylić.'],
  ['j', 'Gąska niekształtna (siwa)', 'Tricholoma portentosum', 'Szary kapelusz z ciemnymi włóknami, żółtawe blaszki.', 'Mylona z trującą gąską tygrysią.'],
  ['n', 'Goryczak żółciowy', 'Tylopilus felleus', 'Podobny do prawdziwka, pory różowieją, ciemna siatka.', 'Bardzo gorzki – psuje całą potrawę.'],
  ['n', 'Lisówka pomarańczowa', 'Hygrophoropsis aurantiaca', 'Udaje kurkę, ale ma cienkie, gęste, pomarańczowe blaszki.', 'Może wywołać dolegliwości.'],
  ['t', 'Kielichowiec oliwny', 'Omphalotus olearius', 'Pomarańczowe kępy na drewnie, rzadki.', 'Powoduje zatrucie – nie brać za kurki.'],
  ['n', 'Muchomor cytrynowy', 'Amanita citrina', 'Bladożółty z łatkami, pachnie ziemniakami.', 'Łatwo pomylić ze sromotnikowym – nie dotykać zbiorów.'],
  ['n', 'Wrośniak różnobarwny', 'Trametes versicolor', 'Wachlarzyki w kolorowe pasy na pniach.', 'Twardy jak skóra.'],
  ['n', 'Hubiak pospolity', 'Fomes fomentarius', 'Szare „kopyto” na brzozach i bukach.', 'Dawniej robiono z niego hubkę.'],
  ['n', 'Białoporek brzozowy', 'Fomitopsis betulina', 'Jasna huba na brzozach.', 'Twardy, gorzkawy.'],
  ['n', 'Lakownica spłaszczona', 'Ganoderma applanatum', 'Płaska, twarda huba; biały spód ciemnieje od rysowania.', 'Nie do jedzenia.'],
  ['n', 'Czarka austriacka', 'Sarcoscypha austriaca', 'Szkarłatne miseczki na gałęziach przedwiośniem.', 'Ozdoba lasu – zostaw.'],
  ['n', 'Sromotnik smrodliwy (bezwstydny)', 'Phallus impudicus', 'Biały trzon z zieloną czapką, czuć go z daleka.', 'Nie do jedzenia.'],
  ['n', 'Gwiazdosz potrójny', 'Geastrum triplex', 'Purchawka rozchylona w gwiazdę.', 'Ciekawostka, nie jedzenie.'],
  ['t', 'Muchomor czerwony', 'Amanita muscaria', 'Czerwony w białe kropki. Pod brzozami i świerkami.', 'Zatrucie układu nerwowego.'],
  ['t', 'Muchomor plamisty', 'Amanita pantherina', 'Brązowy z białymi łatkami, gładki pierścień.', 'Bardzo groźny, może zabić. Mylony z kanią i czerwieniejącym.'],
  ['t', 'Borowik szatański', 'Rubroboletus satanas', 'Prawie biały kapelusz, pękaty czerwony trzon, czerwone pory.', 'Silne wymioty.'],
  ['t', 'Tęgoskór pospolity', 'Scleroderma citrinum', 'Twarda żółtawa kula, w środku ciemnofioletowa.', 'Mylony z purchawką i truflą.'],
  ['t', 'Maślanka wiązkowa', 'Hypholoma fasciculare', 'Siarkowożółte kępy na pniach, zielonkawe blaszki.', 'Mylona z opieńką.'],
  ['t', 'Gołąbek wymiotny', 'Russula emetica', 'Jaskrawoczerwony, biały trzon, piekący.', 'Wymioty i biegunka.'],
  ['t', 'Mleczaj wełnianka', 'Lactarius torminosus', 'Różowy, włochaty brzeg, białe piekące mleczko.', 'Mylona z rydzem.'],
  ['t', 'Pieczarka karbolowa', 'Agaricus xanthodermus', 'Jak pieczarka, ale żółknie u podstawy i śmierdzi apteką.', 'Zatrucie żołądka.'],
  ['t', 'Gąska tygrysia', 'Tricholoma pardinum', 'Szary z ciemnymi łuskami, masywna.', 'Ciężkie zatrucie.'],
  ['t', 'Gąska zielonka', 'Tricholoma equestre', 'Żółtozielona w piasku. Dawniej powszechnie jedzona.', 'Może niszczyć mięśnie – dziś uznawana za trującą.'],
  ['t', 'Wieruszka zatokowata', 'Entoloma sinuatum', 'Jasna, duża, blaszki od żółtych po różowe.', 'Ciężkie zatrucie.'],
  ['t', 'Lejkówka jadowita', 'Clitocybe rivulosa', 'Mała, biaława, w trawie.', 'Zawiera dużo muskaryny. Mylona z twardzioszkiem.'],
  ['t', 'Czubajeczka cuchnąca', 'Lepiota cristata', 'Mała „kania” z brązowymi łuskami i brzydkim zapachem.', 'Nigdy nie zbieraj małych „kanii”.'],
  ['t', 'Łysiczka lancetowata', 'Psilocybe semilanceata', 'Mały spiczasty kapelusz na łąkach.', 'Halucynogenna i zakazana prawem.'],
  ['s', 'Muchomor sromotnikowy (zielonawy)', 'Amanita phalloides', 'Oliwkowozielony, białe blaszki, pierścień, bulwa w pochwie.', 'Jeden owocnik może zabić. Objawy po 8–24 godzinach, gdy wątroba już jest uszkodzona.'],
  ['s', 'Muchomor jadowity', 'Amanita virosa', 'Cały śnieżnobiały, lepki, z pochwą u dołu.', 'Śmiertelny. Mylony z pieczarką.'],
  ['s', 'Muchomor wiosenny', 'Amanita verna', 'Biały, wiosną i latem.', 'Śmiertelny. Mylony z pieczarką.'],
  ['s', 'Hełmówka obrzeżona', 'Galerina marginata', 'Mała miodowobrązowa na drewnie, z pierścionkiem.', 'Śmiertelna. Mylona z opieńką i zimówką.'],
  ['s', 'Zasłonak rudy', 'Cortinarius orellanus', 'Rudopomarańczowy, lasy liściaste.', 'Niszczy nerki, objawy nawet po 2 tygodniach.'],
  ['s', 'Zasłonak rubinowy (spiczasty)', 'Cortinarius rubellus', 'Rudy, ze spiczastym garbkiem, mokre bory.', 'Niszczy nerki. Mylony z kurką trąbkową.'],
  ['s', 'Krowiak podwinięty (olszówka)', 'Paxillus involutus', 'Brązowy, brzeg mocno podwinięty, ciemnieje po dotknięciu.', 'Dawniej jedzony – potrafi zabić, także po latach jedzenia.'],
  ['s', 'Piestrzenica kasztanowata', 'Gyromitra esculenta', 'Brązowy „mózg” wiosną w borach.', 'Śmiertelna – gotowanie i suszenie nie dają pewności. Mylona ze smardzem.'],
  ['s', 'Strzępiak ceglasty', 'Inosperma erubescens', 'Białawy, potem ceglastoczerwony, włóknisty kapelusz.', 'Śmiertelnie trujący (muskaryna).'],
  ['s', 'Czubajeczka brązowoczerwonawa', 'Lepiota brunneoincarnata', 'Mały parasolik z winnobrązowymi łuskami, w parkach.', 'Śmiertelna – niszczy wątrobę.']
];

/* Orientacyjna pora roku (miesiące od–do). Liczy się też pogoda. */
ZE.season = {};
(function () {
  var s = function (a, b, names) { names.split('|').forEach(function (n) { ZE.season[n] = [a, b]; }); };
  s(6, 10, 'Borowik szlachetny (prawdziwek)|Borowik ceglastopory|Borowik ponury|Koźlarz babka|Koźlarz czerwony|Koźlarz pomarańczowożółty|Podgrzybek zajączek|Gołąbek zielonawy|Gołąbek wyborny (modrożółty)|Gołąbek oliwkowy|Gołąbek wymiotny|Pieczarka karbolowa|Borowik szatański');
  s(5, 9, 'Borowik usiatkowany|Żółciak siarkowy|Żagiew łuskowata|Muchomor plamisty|Muchomor czerwieniejący|Strzępiak ceglasty');
  s(6, 11, 'Borowik sosnowy|Podgrzybek brunatny|Podgrzybek złotopory|Pieprznik jadalny (kurka)|Czubajka kania|Czubajka czerwieniejąca|Muchomor sromotnikowy (zielonawy)|Muchomor jadowity|Muchomor cytrynowy|Pieczarka polna|Pieczarka leśna|Purchawka chropowata|Tęgoskór pospolity|Krowiak podwinięty (olszówka)|Czubajeczka cuchnąca|Czubajeczka brązowoczerwonawa|Sromotnik smrodliwy (bezwstydny)|Goryczak żółciowy|Uszak bzowy');
  s(7, 10, 'Piaskowiec kasztanowaty|Kolczak obłączasty|Lejkowiec dęty|Siedzuń sosnowy (kozia broda)|Ozorek dębowy|Purchawica olbrzymia|Mleczaj smaczny|Wieruszka zatokowata|Kielichowiec oliwny|Zasłonak rudy');
  s(8, 11, 'Maślak zwyczajny|Maślak żółty (modrzewiowy)|Maślak sitarz|Maślak pstry|Pieprznik trąbkowy|Mleczaj rydz|Mleczaj świerkowy (rydz)|Mleczaj wełnianka|Muchomor czerwony|Gąska niekształtna (siwa)|Gąska tygrysia|Gąska zielonka|Lejkówka jadowita|Lisówka pomarańczowa|Zasłonak rubinowy (spiczasty)|Łysiczka lancetowata|Gwiazdosz potrójny|Wodnicha modrzewiowa|Maślanka wiązkowa|Hełmówka obrzeżona|Czernidłak kołpakowaty|Soplówka jeżowata');
  s(9, 11, 'Opieńka miodowa|Opieńka ciemna|Gąsówka naga (fioletowa)');
  s(5, 10, 'Twardzioszek przydrożny|Czernidłak pospolity|Boczniak łyżkowaty');
  s(10, 3, 'Boczniak ostrygowaty|Płomiennica zimowa (zimówka)');
  s(3, 5, 'Smardz jadalny|Naparstniczka czeska|Piestrzenica kasztanowata|Muchomor wiosenny');
  s(1, 4, 'Czarka austriacka');
  s(1, 12, 'Wrośniak różnobarwny|Hubiak pospolity|Białoporek brzozowy|Lakownica spłaszczona');
})();
/* Nie pomyl: [jadalny, groźny sobowtór, po czym poznać] */
ZE.pairs = [
  ['Czubajka kania', 'Muchomor sromotnikowy (zielonawy)', 'Kania ma łuski, ruchomy pierścień, zygzaki na trzonie i bulwę BEZ pochwy. Sromotnik ma gładki zielonkawy kapelusz i pochwę (woreczek) u dołu.'],
  ['Pieczarka polna', 'Muchomor jadowity', 'Pieczarka ma blaszki różowe, potem brązowe. Muchomor ma zawsze białe blaszki i pochwę u dołu.'],
  ['Gołąbek zielonawy', 'Muchomor sromotnikowy (zielonawy)', 'Gołąbek nie ma pierścienia ani pochwy, a trzon łamie się jak kreda.'],
  ['Pieprznik jadalny (kurka)', 'Lisówka pomarańczowa', 'Kurka ma grube fałdy zrośnięte z kapeluszem i biały w środku miąższ. Lisówka – cienkie, gęste, pomarańczowe blaszki.'],
  ['Borowik szlachetny (prawdziwek)', 'Goryczak żółciowy', 'Goryczak ma różowiejące pory i ciemną siateczkę. Jest bardzo gorzki.'],
  ['Opieńka miodowa', 'Maślanka wiązkowa', 'Maślanka jest siarkowożółta, ma zielonkawe blaszki i nie ma pierścienia.'],
  ['Płomiennica zimowa (zimówka)', 'Hełmówka obrzeżona', 'Zimówka nie ma pierścienia i ma aksamitny, ciemny trzon. Hełmówka ma pierścionek.'],
  ['Smardz jadalny', 'Piestrzenica kasztanowata', 'Smardz ma jamki jak plaster miodu i jest pusty. Piestrzenica jest pofałdowana jak mózg.'],
  ['Pieprznik trąbkowy', 'Zasłonak rubinowy (spiczasty)', 'Kurka trąbkowa ma pusty trzon i fałdy. Zasłonak ma prawdziwe blaszki i pełny trzon.'],
  ['Twardzioszek przydrożny', 'Lejkówka jadowita', 'Twardzioszek ma rzadkie blaszki i sprężysty trzon. Lejkówka – gęste, zbiegające na trzon.'],
  ['Mleczaj rydz', 'Mleczaj wełnianka', 'Rydz puszcza pomarańczowe mleczko, wełnianka białe i ma włochaty brzeg.'],
  ['Purchawka chropowata', 'Tęgoskór pospolity', 'Purchawka w środku biała i miękka, tęgoskór twardy i ciemny.']
];
