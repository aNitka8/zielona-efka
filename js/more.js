/* Kolejne gatunki i dodatkowe informacje o roślinach. Orientacyjne – nie sprawdzał ich specjalista. */
(function () {
  ZE.plants.push(
    ['Astrofytum (gwiaździsty)', 'Astrophytum myriostigma', 'k', 'Słońce', 14, 45, 0, 'Wygląda jak biskupia czapka. Bardzo wrażliwy na przelanie.'],
    ['Ferokaktus', 'Ferocactus', 'k', 'Pełne słońce', 14, 45, 0, 'Ma grube, haczykowate kolce.'],
    ['Espostoa (kaktus wełnisty)', 'Espostoa lanata', 'k', 'Pełne słońce', 14, 45, 0, 'Puchate włoski kryją kolce – nie głaszcz.'],
    ['Cereus', 'Cereus repandus', 'k', 'Pełne słońce', 12, 40, 0, 'Rośnie w wysoką kolumnę i potrafi zakwitnąć nocą.'],
    ['Epiphyllum (kaktus orchideowy)', 'Epiphyllum oxypetalum', 'k', 'Jasno, bez ostrego słońca', 7, 20, 0, 'Ogromne kwiaty otwierają się na jedną noc.'],
    ['Parodia', 'Parodia', 'k', 'Słońce', 12, 40, 0, 'Mały kulisty kaktus, chętnie kwitnie na żółto.'],
    ['Agawa', 'Agave americana', 'k', 'Pełne słońce', 14, 40, 1, 'Ostre końce liści. Sok drażni skórę.'],
    ['Graptopetalum', 'Graptopetalum paraguayense', 'k', 'Słońce', 12, 30, 0, 'Perłowe rozety, rozmnaża się z każdego listka.'],
    ['Kalanchoe filcowe (uszy pandy)', 'Kalanchoe tomentosa', 'k', 'Słońce', 14, 30, 1, 'Nie zraszaj puszystych liści.'],
    ['Żyworódka', 'Kalanchoe daigremontiana', 'k', 'Jasno', 10, 25, 1, 'Na brzegach liści wyrastają gotowe maluchy.'],
    ['Stapelia', 'Stapelia gigantea', 'k', 'Jasno', 12, 30, 0, 'Wielkie kwiaty w kształcie gwiazdy brzydko pachną – zwabiają muchy.'],
    ['Haworsja pasiasta (zebra)', 'Haworthiopsis attenuata', 'k', 'Jasno', 14, 30, 0, 'Łatwa dla początkujących.'],
    ['Bananowiec', 'Musa acuminata', 'd', 'Dużo światła', 3, 8, 0, 'Lubi ciepło, wodę i nawóz.'],
    ['Kawa', 'Coffea arabica', 'd', 'Jasno, rozproszone', 5, 9, 1, 'Po kilku latach może dać czerwone owoce.'],
    ['Awokado z pestki', 'Persea americana', 'd', 'Jasno', 4, 8, 1, 'Uszczykuj wierzchołek, żeby się rozkrzewiło.'],
    ['Figowiec lirolistny', 'Ficus lyrata', 'd', 'Bardzo jasno', 7, 12, 1, 'Nie przestawiaj go bez potrzeby.'],
    ['Figowiec sprężysty (gumowy)', 'Ficus elastica', 'd', 'Jasno', 7, 14, 1, 'Przecieraj liście wilgotną szmatką.'],
    ['Cissus', 'Cissus rhombifolia', 'd', 'Półcień', 6, 10, 0, 'Szybko rosnące pnącze.'],
    ['Stefanotis', 'Stephanotis floribunda', 'd', 'Jasno', 5, 12, 0, 'Białe, mocno pachnące kwiaty.'],
    ['Gardenia', 'Gardenia jasminoides', 'd', 'Jasno', 3, 7, 1, 'Kapryśna: miękka woda, kwaśna ziemia.'],
    ['Jaśmin wielkolistny', 'Jasminum sambac', 'd', 'Słońce', 4, 10, 0, 'Pachnie najmocniej wieczorem.'],
    ['Oleander', 'Nerium oleander', 'd', 'Pełne słońce', 3, 14, 1, 'CAŁA roślina jest silnie trująca. Rękawiczki przy cięciu.'],
    ['Hortensja', 'Hydrangea macrophylla', 'd', 'Półcień', 3, 10, 1, 'Kolor kwiatów zależy od kwasowości ziemi.'],
    ['Róża doniczkowa', 'Rosa chinensis', 'd', 'Słońce', 3, 8, 0, 'Obcinaj przekwitłe kwiaty.'],
    ['Gerbera', 'Gerbera jamesonii', 'd', 'Jasno', 4, 8, 0, 'Lej do podstawki, żeby nie gniła nasada.'],
    ['Ciemiężycznik (kliwia)', 'Clivia miniata', 'd', 'Jasno, bez słońca', 10, 30, 1, 'Zimowy chłodny odpoczynek daje kwiaty.'],
    ['Szczawik trójkątny', 'Oxalis triangularis', 'd', 'Jasno', 5, 10, 1, 'Fioletowe listki zamykają się na noc.'],
    ['Muchołówka', 'Dionaea muscipula', 'd', 'Dużo słońca', 2, 5, 0, 'Tylko woda destylowana lub deszczówka. Nie drażnij pułapek dla zabawy.'],
    ['Dzbanecznik', 'Nepenthes', 'd', 'Jasno, wilgotno', 2, 4, 0, 'Dzbanki łapią owady. Deszczówka.'],
    ['Cibora (parasolka)', 'Cyperus alternifolius', 'd', 'Jasno', 2, 3, 0, 'Może stać w podstawce z wodą.']
  );
  ZE.herbs.push(
    ['Stewia', 'Stevia rebaudiana', 'naturalna słodycz', 'Ciepło, słońce.', 'Liście susz i krusz.', 'Przy chorobach i lekach na cukier zapytaj lekarza.'],
    ['Hyzop', 'Hyssopus officinalis', 'kaszel, przyprawa', 'Słońce, sucho.', 'Susz kwitnące pędy.', 'Nie przy padaczce i w ciąży.'],
    ['Cząber', 'Satureja hortensis', 'przyprawa do fasoli', 'Słońce.', 'Susz przed kwitnieniem.', 'Duże ilości nie w ciąży.'],
    ['Estragon', 'Artemisia dracunculus', 'przyprawa', 'Słońce, lekka ziemia.', 'Lepiej mrozić niż suszyć.', 'Nie w dużych ilościach w ciąży.'],
    ['Czosnek niedźwiedzi', 'Allium ursinum', 'wiosenne pesto', 'Cień, wilgoć. W naturze pod ochroną częściową – kupuj.', 'Świeży lub mrożony.', 'Nie pomyl z trującą konwalią i zimowitem. Trujący dla zwierząt.'],
    ['Kozłek lekarski', 'Valeriana officinalis', 'sen, uspokojenie', 'Wilgotne łąki.', 'Susz korzeń.', 'Nie łącz z lekami nasennymi i alkoholem. Kuszy koty.'],
    ['Jeżówka', 'Echinacea purpurea', 'przeziębienia', 'Słońce.', 'Susz ziele i korzeń.', 'Nie przy chorobach autoimmunologicznych.'],
    ['Ogórecznik', 'Borago officinalis', 'niebieskie jadalne kwiaty', 'Słońce, sieje się sam.', 'Kwiaty świeże.', 'Liści nie jedz regularnie – obciążają wątrobę.'],
    ['Trybula', 'Anthriscus cerefolium', 'delikatna przyprawa', 'Półcień.', 'Świeża.', 'Nie zbieraj dzikich roślin baldaszkowatych – są groźne pomyłki.'],
    ['Nasturcja', 'Tropaeolum majus', 'jadalne kwiaty i liście', 'Słońce, łatwa z nasion.', 'Świeża.', 'Nie przy chorych nerkach i wrzodach.']
  );
  var A = [
    ['Domowe', 'Fretka', 'Mustela furo', 'Ruchliwa i ciekawska.', 'Śpi nawet kilkanaście godzin, często bardzo głęboko.'],
    ['Domowe', 'Kanarek', 'Serinus canaria', 'Śpiewający ptak.', 'Dawniej ostrzegał górników przed gazem.'],
    ['Domowe', 'Złota rybka', 'Carassius auratus', 'Potrzebuje dużego akwarium z filtrem.', 'Pamięta przez miesiące, nie kilka sekund.'],
    ['Domowe', 'Żółw stepowy', 'Testudo horsfieldii', 'Długowieczny, potrzebuje lampy UV.', 'Może żyć kilkadziesiąt lat.'],
    ['Gospodarstwo', 'Osioł', 'Equus asinus', 'Spokojny i wytrzymały.', 'Jego „upór” to ostrożność.'],
    ['Gospodarstwo', 'Gęś', 'Anser anser', 'Głośny strażnik podwórka.', 'Klucz gęsi w locie oszczędza siły.'],
    ['Gospodarstwo', 'Kaczka', 'Anas platyrhynchos', 'Świetnie pływa i lata.', 'Jej pióra nie nasiąkają wodą.'],
    ['Gospodarstwo', 'Indyk', 'Meleagris gallopavo', 'Duży ptak z Ameryki.', 'Kolor skóry na głowie zmienia się z nastrojem.'],
    ['Gospodarstwo', 'Alpaka', 'Vicugna pacos', 'Łagodna, ma miękką wełnę.', 'Porozumiewa się mruczeniem.'],
    ['W ogrodzie', 'Nornica', 'Myodes glareolus', 'Mały gryzoń.', 'Ma rudawy grzbiet.'],
    ['W ogrodzie', 'Ryjówka aksamitna', 'Sorex araneus', 'Drobny, żarłoczny łowca owadów.', 'Na zimę zmniejsza się jej czaszka.'],
    ['W ogrodzie', 'Nietoperz (nocek rudy)', 'Myotis daubentonii', 'Poluje nocą na komary. Pod ochroną.', '„Widzi” uszami dzięki echu.'],
    ['W ogrodzie', 'Padalec', 'Anguis fragilis', 'Beznoga jaszczurka, niegroźna.', 'Ma powieki, czego nie mają węże.'],
    ['Ptaki', 'Modraszka', 'Cyanistes caeruleus', 'Mała sikora z niebieską czapką.', 'Zwisa głową w dół, szukając owadów.'],
    ['Ptaki', 'Sroka', 'Pica pica', 'Czarno-biała, z długim ogonem.', 'Rozpoznaje się w lustrze.'],
    ['Ptaki', 'Kawka', 'Coloeus monedula', 'Mały, towarzyski krukowaty.', 'Ma jasne oczy, którymi się porozumiewa.'],
    ['Ptaki', 'Gil', 'Pyrrhula pyrrhula', 'Zimowy gość z czerwoną piersią.', 'Cicho pogwizduje.'],
    ['Ptaki', 'Czapla siwa', 'Ardea cinerea', 'Stoi nieruchomo i łowi ryby.', 'Lata z szyją zgiętą w „S”.'],
    ['Ptaki', 'Żuraw', 'Grus grus', 'Wielki ptak z donośnym głosem.', 'Słynie z tańców godowych.'],
    ['Ptaki', 'Kukułka', 'Cuculus canorus', 'Podrzuca jaja innym ptakom.', 'Kuka tylko samiec.'],
    ['Ptaki', 'Szpak', 'Sturnus vulgaris', 'Zdolny naśladowca.', 'Lata w ogromnych, falujących stadach.'],
    ['Ptaki', 'Zimorodek', 'Alcedo atthis', 'Turkusowy łowca ryb.', 'Nurkuje jak strzała.'],
    ['Las', 'Łoś', 'Alces alces', 'Największy jeleniowaty.', 'Świetnie pływa.'],
    ['Las', 'Wilk', 'Canis lupus', 'Żyje w rodzinnych watahach. Pod ochroną.', 'Wyciem zwołuje rodzinę.'],
    ['Las', 'Zając szarak', 'Lepus europaeus', 'Długie uszy i szybkie nogi.', 'Potrafi biec kilkadziesiąt kilometrów na godzinę.'],
    ['Las', 'Kuna leśna', 'Martes martes', 'Zwinna mieszkanka koron drzew.', 'Ma żółtawą plamę na gardle.'],
    ['Las', 'Popielica', 'Glis glis', 'Puchaty nocny gryzoń.', 'Zapada w bardzo długi sen zimowy.'],
    ['Owady i pająki', 'Ważka', 'Anax imperator', 'Szybka łowczyni komarów.', 'Potrafi lecieć do tyłu.'],
    ['Owady i pająki', 'Cytrynek', 'Gonepteryx rhamni', 'Żółty zwiastun wiosny.', 'Dorosły motyl żyje prawie rok.'],
    ['Owady i pająki', 'Modliszka', 'Mantis religiosa', 'Łowi z zasadzki. Pod ochroną.', 'Potrafi obracać głowę.'],
    ['Owady i pająki', 'Jelonek rogacz', 'Lucanus cervus', 'Wielki chrząszcz z „porożem”. Rzadki.', 'Larwa rozwija się kilka lat.'],
    ['Woda', 'Traszka zwyczajna', 'Lissotriton vulgaris', 'Mały płaz z ogonem.', 'Potrafi odtworzyć utraconą łapkę.'],
    ['Woda', 'Szczupak', 'Esox lucius', 'Drapieżna ryba.', 'Ma setki zębów.'],
    ['Woda', 'Wydra', 'Lutra lutra', 'Świetna pływaczka.', 'Ma bardzo gęste futro.'],
    ['Woda', 'Foka szara', 'Halichoerus grypus', 'Mieszka także w Bałtyku.', 'Wstrzymuje oddech na wiele minut.'],
    ['Świat', 'Tygrys', 'Panthera tigris', 'Największy kot.', 'Paski ma także na skórze.'],
    ['Świat', 'Kangur rudy', 'Osphranter rufus', 'Skacze na tylnych nogach.', 'Młode rodzi się maleńkie i dorasta w torbie.'],
    ['Świat', 'Zebra', 'Equus quagga', 'Pasiasta krewna konia.', 'Każda ma inne paski.'],
    ['Świat', 'Flaming', 'Phoenicopterus roseus', 'Różowy ptak brodzący.', 'Kolor bierze się z pokarmu.'],
    ['Świat', 'Kameleon', 'Chamaeleo calyptratus', 'Jaszczurka o ruchomych oczach.', 'Zmienia barwę głównie z nastroju i temperatury.'],
    ['Świat', 'Surykatka', 'Suricata suricatta', 'Żyje w grupie, ma strażników.', 'Ciemne obwódki oczu chronią przed blaskiem.']
  ];
  var W = [
    ['Drzewa', 'Klon zwyczajny', 'Acer platanoides', 'Liście jak dłoń.', 'Jego owoce wirują jak śmigła.'],
    ['Drzewa', 'Jesion', 'Fraxinus excelsior', 'Wysokie drzewo o pierzastych liściach.', 'Późno wypuszcza liście.'],
    ['Drzewa', 'Modrzew', 'Larix decidua', 'Iglak, który zrzuca igły.', 'Jesienią robi się złoty.'],
    ['Drzewa', 'Jodła', 'Abies alba', 'Gładka kora, miękkie igły.', 'Szyszki stoją na gałęziach pionowo.'],
    ['Drzewa', 'Miłorząb', 'Ginkgo biloba', 'Liście w kształcie wachlarza.', 'To „żywa skamieniałość”.'],
    ['Drzewa', 'Olsza czarna', 'Alnus glutinosa', 'Rośnie na mokradłach.', 'Świeże drewno po ścięciu czerwienieje.'],
    ['Kwiaty', 'Krokus', 'Crocus vernus', 'Wiosenny kwiat łąk. Chroniony.', 'Z innego gatunku krokusa robi się szafran.'],
    ['Kwiaty', 'Rumian i margerytka', 'Leucanthemum vulgare', 'Białe łąkowe „słoneczka”.', 'Z nich wróży się „kocha, nie kocha”.'],
    ['Kwiaty', 'Dzwonek', 'Campanula patula', 'Fioletowe dzwoneczki.', 'Zamyka się przed deszczem.'],
    ['Kwiaty', 'Bez lilak', 'Syringa vulgaris', 'Pachnie w maju.', 'Kwiatek z pięcioma płatkami ma przynosić szczęście.'],
    ['Kwiaty', 'Piwonia', 'Paeonia officinalis', 'Wielkie, pachnące kwiaty.', 'Może rosnąć w jednym miejscu dziesiątki lat.'],
    ['Kwiaty', 'Irys', 'Iris pseudacorus', 'Żółty kosaciec znad wody.', 'Jest trujący.'],
    ['Grzyby (tylko oglądaj)', 'Maślak', 'Suillus luteus', 'Lepki kapelusz, rośnie pod sosnami.', 'Żyje w przyjaźni z korzeniami drzew.'],
    ['Grzyby (tylko oglądaj)', 'Czubajka kania', 'Macrolepiota procera', 'Wysoka, z dużym kapeluszem.', 'Bywa mylona z trującymi muchomorami.'],
    ['Krzewy i runo', 'Malina leśna', 'Rubus idaeus', 'Słodkie owoce na skraju lasu.', 'Jeden owoc to wiele małych pestkowców.'],
    ['Krzewy i runo', 'Głóg', 'Crataegus monogyna', 'Kolczasty krzew.', 'Owoce karmią ptaki zimą.'],
    ['Krzewy i runo', 'Leszczyna', 'Corylus avellana', 'Daje orzechy laskowe.', 'Pyli bardzo wcześnie, nawet w lutym.'],
    ['Krzewy i runo', 'Wrzos', 'Calluna vulgaris', 'Fioletowe wrzosowiska.', 'Daje ciemny, wyrazisty miód.']
  ];
  A.forEach(function (x) { ZE.animals.push(x); ZE.facts.push(x[1] + ': ' + x[4]); });
  W.forEach(function (x) { ZE.wild.push(x); ZE.facts.push(x[1] + ': ' + x[4]); });
  function order(list) { var g = list.map(function (x) { return x[0]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }); return g; }
  ZE.groupOrder = order;

  ZE.moves.push(
    ['W łóżku', '🙆', 'Ramiona nad głowę', 'Leżąc, przenoś powoli proste ręce za głowę i z powrotem.', 40],
    ['Na krześle', '🦵', 'Kopniaki siedząc', 'Siedząc, prostuj na zmianę nogi przed siebie.', 40],
    ['Na krześle', '🤸', 'Skłony na boki', 'Siedząc, sięgaj ręką nad głową w bok. Potem druga strona.', 40],
    ['Przy ścianie', '🪑', 'Krzesełko przy ścianie', 'Oprzyj plecy o ścianę i lekko ugnij kolana. Wytrzymaj tyle, ile wygodnie.', 20]
  );
  ZE.yoga.push(
    ['Rano', '🙌', 'Powitanie dnia', 'Stojąc, z wdechem unieś ręce, z wydechem opuść.', 60],
    ['W ciągu dnia', '🌙', 'Półksiężyc na stojąco', 'Ręce w górze, lekko wygnij się w bok. Potem w drugi.', 40],
    ['Wieczorem', '🐊', 'Krokodyl', 'Leżąc na plecach, ugięte kolana opuść na bok, głowę w drugą stronę.', 60]
  );
  ZE.alias = {
    'Ramiona nad głowę': 'Przeciąganie jak kot', 'Kopniaki siedząc': 'Prostowanie nóg', 'Skłony na boki': 'Sięganie do sufitu', 'Krzesełko przy ścianie': 'Pompki od ściany',
    'Powitanie dnia': 'Powitanie słońca przy oknie', 'Półksiężyc na stojąco': 'Góra', 'Krokodyl': 'Skręt leżąc'
  };

  /* dodatkowe informacje: łacińska -> [skąd pochodzi, temperatura, ziemia, rozmnażanie] */
  var K = 'do kaktusów (z piaskiem i żwirem)', U = 'uniwersalna z drenażem', P = 'próchniczna, przepuszczalna', S = 'z sadzonek pędowych', L = 'z listków lub odrostów', O = 'z odrostów', N = 'z nasion', D = 'przez podział';
  var E = {
    'Cactaceae': ['Ameryka', '15–30°C, zimą 8–12°C', K, 'z odrostów i nasion'], 'Opuntia': ['Ameryka', '5–35°C', K, 'z członów pędu'], 'Mammillaria': ['Meksyk', '10–30°C', K, O], 'Schlumbergera': ['Brazylia', '16–24°C', P, 'z członów pędu'], 'Aloe vera': ['Półwysep Arabski', '13–30°C', K, O], 'Echeveria': ['Meksyk', '10–27°C', K, L], 'Haworthia': ['południowa Afryka', '12–27°C', K, O], 'Crassula ovata': ['południowa Afryka', '10–27°C', K, S], 'Kalanchoe blossfeldiana': ['Madagaskar', '15–26°C', U, S], 'Euphorbia': ['Afryka i inne', '15–30°C', K, S], 'Lithops': ['południowa Afryka', '10–30°C', 'mineralna, prawie sam żwir', N],
    'Echinocactus grusonii': ['Meksyk', '10–30°C', K, N], 'Gymnocalycium mihanovichii': ['Ameryka Południowa', '10–28°C', K, O], 'Rebutia': ['Andy', '5–28°C', K, O], 'Cephalocereus senilis': ['Meksyk', '12–30°C', K, N], 'Rhipsalis': ['lasy tropikalne', '16–26°C', P, S], 'Sedum morganianum': ['Meksyk', '10–27°C', K, L], 'Sempervivum tectorum': ['góry Europy', 'zimuje w mrozie', K, O], 'Gasteria': ['południowa Afryka', '10–27°C', K, L], 'Aeonium arboreum': ['Wyspy Kanaryjskie i okolice', '10–26°C', K, S], 'Curio rowleyanus': ['Namibia i RPA', '12–26°C', K, S], 'Adenium obesum': ['Afryka i Arabia', '18–35°C', K, N],
    'Astrophytum myriostigma': ['Meksyk', '10–30°C', K, N], 'Ferocactus': ['Meksyk i USA', '10–35°C', K, N], 'Espostoa lanata': ['Peru i Ekwador', '10–30°C', K, N], 'Cereus repandus': ['Karaiby i Ameryka Płd.', '10–32°C', K, S], 'Epiphyllum oxypetalum': ['Ameryka Środkowa', '15–28°C', P, S], 'Parodia': ['Ameryka Południowa', '8–30°C', K, O], 'Agave americana': ['Meksyk', '5–35°C', K, O], 'Graptopetalum paraguayense': ['Meksyk', '8–28°C', K, L], 'Kalanchoe tomentosa': ['Madagaskar', '12–28°C', K, L], 'Kalanchoe daigremontiana': ['Madagaskar', '12–28°C', K, 'z młodych na liściach'], 'Stapelia gigantea': ['południowa Afryka', '12–28°C', K, S], 'Haworthiopsis attenuata': ['RPA', '10–27°C', K, O],
    'Dracaena trifasciata': ['zachodnia Afryka', '15–30°C', K, D], 'Zamioculcas zamiifolia': ['wschodnia Afryka', '16–28°C', K, D], 'Monstera deliciosa': ['Ameryka Środkowa', '18–27°C', P, S], 'Epipremnum aureum': ['wyspy Pacyfiku', '17–28°C', U, S], 'Spathiphyllum': ['Ameryka tropikalna', '18–26°C', P, D], 'Ficus': ['Azja i inne', '18–26°C', U, S], 'Phalaenopsis': ['Azja Południowo-Wschodnia', '18–26°C', 'kora dla storczyków', 'z keiki (maluchów na pędzie)'], 'Chlorophytum comosum': ['południowa Afryka', '12–26°C', U, 'z rozetek na pędach'], 'Nephrolepis exaltata': ['tropiki', '16–24°C', P, D], 'Calathea': ['Ameryka Południowa', '18–26°C', P, D], 'Pelargonium': ['południowa Afryka', '10–28°C', U, S], 'Saintpaulia': ['Tanzania', '18–24°C', P, 'z liścia'],
    'Pilea peperomioides': ['Chiny', '15–24°C', U, O], 'Peperomia obtusifolia': ['Ameryka tropikalna', '17–26°C', P, S], 'Hoya carnosa': ['Azja Wschodnia', '15–28°C', P, S], 'Maranta leuconeura': ['Brazylia', '18–26°C', P, D], 'Fittonia albivenis': ['Peru', '18–26°C', P, S], 'Dypsis lutescens': ['Madagaskar', '18–27°C', U, D], 'Chamaedorea elegans': ['Meksyk', '16–26°C', U, N], 'Asplenium nidus': ['tropiki Azji', '18–27°C', P, 'z zarodników'], 'Platycerium bifurcatum': ['Australia i Azja', '15–27°C', 'kora i torf, na desce', O], 'Dieffenbachia seguine': ['Ameryka tropikalna', '18–27°C', U, S], 'Philodendron hederaceum': ['Ameryka tropikalna', '18–28°C', P, S], 'Anthurium andraeanum': ['Kolumbia i Ekwador', '18–26°C', 'luźna, z korą', D], 'Alocasia': ['Azja', '18–28°C', P, 'z bulwek'], 'Syngonium podophyllum': ['Ameryka tropikalna', '17–27°C', P, S], 'Tradescantia zebrina': ['Meksyk', '15–26°C', U, S], 'Yucca gigantea': ['Ameryka Środkowa', '10–30°C', K, S], 'Dracaena marginata': ['Madagaskar', '16–27°C', U, S], 'Aglaonema commutatum': ['Azja Południowo-Wschodnia', '18–27°C', P, D], 'Schefflera arboricola': ['Tajwan', '15–26°C', U, S], 'Codiaeum variegatum': ['Azja i Pacyfik', '18–28°C', P, S], 'Hedera helix': ['Europa', '8–20°C', U, S], 'Aspidistra elatior': ['Japonia', '7–24°C', U, D], 'Cyclamen persicum': ['rejon Morza Śródziemnego', '10–18°C', P, N], 'Rhododendron simsii': ['Azja Wschodnia', '10–18°C', 'kwaśna, do azalii', S], 'Euphorbia pulcherrima': ['Meksyk', '16–22°C', U, S], 'Hippeastrum': ['Ameryka Południowa', '16–24°C', U, 'z cebul przybyszowych'], 'Begonia': ['tropiki', '16–24°C', P, 'z sadzonek lub liścia'], 'Hibiscus rosa-sinensis': ['Azja', '15–28°C', U, S], 'Strelitzia reginae': ['RPA', '12–26°C', U, D], 'Citrus limon': ['Azja', '8–25°C', 'do cytrusów', 'z sadzonek lub pestki'], 'Lilium': ['półkula północna', '10–22°C', P, 'z cebul'],
    'Musa acuminata': ['Azja Południowo-Wschodnia', '18–30°C', P, O], 'Coffea arabica': ['Etiopia', '18–25°C', 'lekko kwaśna', N], 'Persea americana': ['Ameryka Środkowa', '16–28°C', U, 'z pestki'], 'Ficus lyrata': ['zachodnia Afryka', '18–27°C', U, S], 'Ficus elastica': ['Azja', '16–27°C', U, S], 'Cissus rhombifolia': ['Ameryka tropikalna', '13–26°C', U, S], 'Stephanotis floribunda': ['Madagaskar', '14–24°C', P, S], 'Gardenia jasminoides': ['Azja Wschodnia', '16–22°C', 'kwaśna', S], 'Jasminum sambac': ['Azja', '15–30°C', U, S], 'Nerium oleander': ['rejon Morza Śródziemnego', '5–30°C', U, S], 'Hydrangea macrophylla': ['Japonia', '10–22°C', 'lekko kwaśna', S], 'Rosa chinensis': ['Chiny', '10–24°C', P, S], 'Gerbera jamesonii': ['południowa Afryka', '12–22°C', P, D], 'Clivia miniata': ['RPA', '10–24°C', U, O], 'Oxalis triangularis': ['Brazylia', '15–24°C', U, 'z bulwek'], 'Dionaea muscipula': ['USA (Karolina)', '10–30°C, zimą chłodno', 'torf bez nawozu i piasek', D], 'Nepenthes': ['Azja tropikalna', '18–28°C', 'torfowiec i kora', S], 'Cyperus alternifolius': ['Madagaskar', '15–27°C', U, 'z czubków włożonych do wody']
  };
  ZE.extra = E;
})();
