/* Więcej ćwiczeń i pozycji jogi – aktywniejsze, bez skakania. [miejsce, ikona, nazwa, jak zrobić, sekundy] */
(function () {
  /* pozy: głowa, szyja, biodra, łokieć A, dłoń A, łokieć B, dłoń B, kolano A, stopa A, kolano B, stopa B */
  var S = '100,24 100,40 100,74 90,56 88,74 110,56 112,74 94,96 92,116 106,96 108,116';
  function m(base, ch) { var a = base.split(' '); Object.keys(ch).forEach(function (i) { a[i] = ch[i]; }); return a.join(' '); }
  var four = '60,62 74,70 118,76 72,92 68,116 78,92 76,116 120,112 150,114 124,112 154,114';
  var back = '30,108 44,110 96,110 62,116 82,116 62,116 82,116 118,88 132,114 122,88 138,114';
  var prone = '34,104 48,108 104,112 46,116 30,116 46,116 30,116 138,113 170,114 138,113 170,114';
  var wide = '100,26 100,42 100,76 82,44 62,44 118,44 138,44 76,94 62,116 124,94 138,116';

  var D = {
    'Przysiad do krzesła': ['chair', m(S, { 3: '116,52', 4: '134,52', 5: '116,56', 6: '134,58' }), '108,46 102,60 86,88 120,62 140,60 120,66 140,66 114,88 112,116 118,88 120,116'],
    'Wykroki': ['mat', S, '100,36 100,52 100,86 90,68 98,82 110,68 102,82 128,88 128,116 82,112 56,116'],
    'Noga w bok': ['wall', m(S, { 5: '134,48', 6: '164,48' }), m(S, { 5: '134,48', 6: '164,48', 7: '76,92', 8: '56,106' })],
    'Noga w tył': ['wall', m(S, { 5: '134,48', 6: '164,48' }), m(S, { 0: '108,28', 1: '106,44', 5: '136,50', 6: '164,48', 7: '80,92', 8: '58,102' })],
    'Marsz w mostku': ['mat', m(back, { 2: '94,92', 1: '46,110' }), m(back, { 2: '94,92', 7: '110,70', 8: '130,76' })],
    'Deska na kolanach': ['mat', m(four, { 0: '52,80', 1: '66,86', 2: '108,98', 3: '62,112', 4: '44,114', 5: '68,112', 6: '50,114' }), m(four, { 0: '52,76', 1: '66,82', 2: '108,96', 3: '62,112', 4: '44,114', 5: '68,112', 6: '50,114' })],
    'Deska': ['mat', '48,78 62,84 110,96 58,110 38,114 64,110 44,114 138,104 168,114 140,106 172,114', '48,74 62,80 110,92 58,110 38,114 64,110 44,114 138,102 168,114 140,104 172,114'],
    'Ptak i pies': ['mat', four, m(four, { 3: '48,66', 4: '24,62', 9: '148,76', 10: '176,70' })],
    'Martwy robak': ['mat', '30,108 44,110 96,110 46,88 46,68 58,88 60,68 100,84 126,84 108,86 134,86', '30,108 44,110 96,110 24,102 8,96 58,88 60,68 126,100 156,106 108,86 134,86'],
    'Superman leżąc': ['mat', prone, m(prone, { 0: '36,92', 1: '50,98', 3: '30,96', 4: '12,88', 5: '30,96', 6: '12,88', 7: '138,106', 8: '170,96', 9: '138,106', 10: '170,96' })],
    'Lekkie brzuszki': ['mat', m(back, { 3: '34,96', 4: '32,108', 5: '34,96', 6: '32,108' }), m(back, { 0: '42,84', 1: '52,94', 3: '40,78', 4: '40,90', 5: '40,78', 6: '40,90' })],
    'Butelki nad głowę': ['mat bottles', m(S, { 3: '82,52', 4: '84,34', 5: '118,52', 6: '116,34' }), m(S, { 3: '84,26', 4: '90,8', 5: '116,26', 6: '110,8' })],
    'Uginanie ramion z butelkami': ['mat bottles', m(S, { 3: '86,58', 4: '86,76', 5: '114,58', 6: '114,76' }), m(S, { 3: '84,58', 4: '78,44', 5: '116,58', 6: '122,44' })],
    'Butelki na boki': ['mat bottles', m(S, { 3: '88,58', 4: '86,76', 5: '112,58', 6: '114,76' }), m(S, { 3: '78,42', 4: '58,44', 5: '122,42', 6: '142,44' })],
    'Boks w powietrzu': ['mat', m(S, { 3: '86,58', 4: '112,48', 5: '116,56', 6: '162,40' }), m(S, { 3: '108,44', 4: '154,36', 5: '110,58', 6: '120,46' })],
    'Wysokie kolana': ['mat', m(S, { 4: '108,58', 7: '126,76', 8: '122,100' }), m(S, { 6: '96,58', 9: '130,74', 10: '128,98' })],
    'Krok dostawny': ['note', '76,26 76,42 76,76 62,54 74,66 90,54 80,66 70,98 68,116 82,98 86,116', '124,26 124,42 124,76 110,54 120,66 138,54 126,66 118,98 114,116 130,98 132,116'],
    'Kolano do łokcia': ['mat', m(S, { 3: '78,40', 4: '90,22', 5: '122,40', 6: '110,22' }), '108,30 106,46 100,76 84,40 96,24 116,66 112,70 122,76 116,98 102,96 100,116'],
    'Pięty do pośladków': ['mat', m(S, { 7: '98,96', 8: '72,88', 4: '116,58' }), m(S, { 9: '102,96', 10: '76,90', 6: '124,58' })],
    'Wchodzenie na stopień': ['step', m(S, { 7: '118,86', 8: '132,100' }), '132,14 132,30 132,64 122,46 120,64 142,46 144,64 128,82 130,100 140,82 142,100'],

    'Wojownik I': ['mat', m(S, { 3: '90,24', 4: '94,6', 5: '110,24', 6: '106,6' }), '100,34 100,50 100,84 90,32 94,12 110,32 106,12 128,90 130,116 74,100 52,116'],
    'Wojownik II': ['mat', wide, '100,36 100,52 100,86 78,52 54,52 122,52 146,52 66,94 64,116 126,100 148,116'],
    'Bogini': ['mat', m(wide, { 3: '80,48', 4: '76,26', 5: '120,48', 6: '124,26' }), '100,40 100,56 100,90 78,60 74,38 122,60 126,38 66,92 66,116 134,92 134,116'],
    'Trójkąt': ['mat', wide, '62,46 74,56 100,82 74,78 74,100 76,34 78,12 80,98 62,116 122,98 140,116'],
    'Pies z głową w dół': ['mat', four, '66,96 74,84 112,48 58,100 44,114 64,104 50,116 128,82 144,114 132,84 150,114'],
    'Kobra': ['mat', prone, m(prone, { 0: '46,72', 1: '56,86', 2: '100,112', 3: '54,104', 4: '46,116', 5: '54,104', 6: '46,116' })],
    'Krzesło (joga)': ['mat', m(S, { 3: '116,46', 4: '134,36', 5: '116,50', 6: '134,42' }), '110,40 102,54 88,86 114,36 124,18 118,40 130,22 114,90 102,116 118,92 108,116'],
    'Drzewo': ['mat', m(S, { 7: '74,90', 8: '98,98' }), m(S, { 3: '82,26', 4: '98,8', 5: '118,26', 6: '102,8', 7: '74,90', 8: '98,98' })],
    'Skłon w staniu': ['mat', S, '124,98 116,86 94,70 118,100 122,116 112,102 114,116 92,94 92,116 102,94 104,116'],
    'Gołąb': ['mat', '96,42 98,58 100,104 82,82 78,112 114,82 120,112 70,110 104,115 134,110 172,114', '62,90 74,94 108,104 62,112 38,114 68,112 44,114 82,112 112,115 140,110 174,114'],
    'Most': ['mat', back, m(back, { 2: '94,84', 1: '46,108' })],
    'Deska boczna': ['mat', '52,84 64,92 108,106 60,114 40,114 68,108 92,102 140,110 170,114 142,112 172,116', '52,66 64,74 108,92 60,112 40,114 64,50 62,28 140,104 170,114 142,106 172,116'],
    'Łódka': ['mat', '70,58 74,74 92,110 90,84 114,80 92,86 116,84 118,92 136,112 122,94 142,112', '58,62 66,76 92,110 88,80 116,74 90,84 118,80 120,82 150,66 124,86 154,72'],
    'Skłon siedząc': ['mat', '72,52 72,68 74,108 86,84 100,90 86,86 100,94 112,110 152,112 112,112 152,114', '110,80 100,86 74,108 116,96 140,108 114,100 138,110 112,110 152,112 112,112 152,114']
  };
  Object.keys(D).forEach(function (k) { ZE.drawings[k] = D[k]; });
  ZE.props.step = '<rect x="112" y="102" width="60" height="16" rx="4" fill="#64748b"/>';

  ZE.moves.push(
    ['Nogi i pośladki', '', 'Przysiad do krzesła', 'Stań przed krzesłem. Siadaj powoli, pupa do tyłu, i od razu wstawaj. Ręce przed siebie.', 40],
    ['Nogi i pośladki', '', 'Wykroki', 'Duży krok w przód, ugnij oba kolana i wróć. Na zmianę. Możesz trzymać się krzesła.', 40],
    ['Nogi i pośladki', '', 'Noga w bok', 'Trzymając się ściany, unoś prostą nogę w bok i opuszczaj. Potem druga.', 40],
    ['Nogi i pośladki', '', 'Noga w tył', 'Trzymaj się ściany i unoś prostą nogę w tył, napinając pośladek.', 40],
    ['Nogi i pośladki', '', 'Marsz w mostku', 'Unieś biodra i na zmianę odrywaj stopy od podłogi.', 30],
    ['Brzuch i plecy', '', 'Deska na kolanach', 'Oprzyj się na przedramionach i kolanach. Brzuch napięty, oddychaj.', 30],
    ['Brzuch i plecy', '', 'Deska', 'Przedramiona i palce stóp na macie, ciało w linii prostej. Nie wstrzymuj oddechu.', 30],
    ['Brzuch i plecy', '', 'Ptak i pies', 'Na czworakach wyciągnij prawą rękę i lewą nogę, wróć, zmień strony.', 40],
    ['Brzuch i plecy', '', 'Martwy robak', 'Na plecach ręce w górze, nogi zgięte. Opuszczaj przeciwną rękę i nogę. Lędźwie przy macie.', 40],
    ['Brzuch i plecy', '', 'Superman leżąc', 'Na brzuchu unieś lekko ręce i nogi, przytrzymaj, opuść.', 30],
    ['Brzuch i plecy', '', 'Lekkie brzuszki', 'Kolana zgięte, ręce przy głowie. Unieś tylko głowę i barki.', 30],
    ['Ramiona', '', 'Butelki nad głowę', 'Weź dwie butelki wody i wyciskaj je od barków w górę.', 40],
    ['Ramiona', '', 'Uginanie ramion z butelkami', 'Łokcie przy bokach, unoś butelki do barków i opuszczaj powoli.', 40],
    ['Ramiona', '', 'Butelki na boki', 'Unoś ręce z butelkami na boki do wysokości barków.', 30],
    ['Ramiona', '', 'Boks w powietrzu', 'Wyprowadzaj na zmianę szybkie ciosy przed siebie. Wyobraź sobie listę spraw.', 45],
    ['Cardio bez skakania', '', 'Wysokie kolana', 'Maszeruj, unosząc kolana wysoko i mocno pracując rękami.', 60],
    ['Cardio bez skakania', '', 'Krok dostawny', 'Krok w bok i dostaw nogę, potem w drugą stronę. Najlepiej do muzyki.', 90],
    ['Cardio bez skakania', '', 'Kolano do łokcia', 'Stojąc, przyciągaj kolano do przeciwnego łokcia. Na zmianę.', 45],
    ['Cardio bez skakania', '', 'Pięty do pośladków', 'Maszeruj, zginając nogę tak, żeby pięta szła do pośladka.', 45],
    ['Cardio bez skakania', '', 'Wchodzenie na stopień', 'Wchodź i schodź z niskiego, stabilnego stopnia. Trzymaj się poręczy.', 60]
  );
  ZE.yoga.push(
    ['Siła i równowaga', '', 'Wojownik I', 'Duży krok, przednie kolano ugięte, ręce w górę. Potem druga noga.', 40],
    ['Siła i równowaga', '', 'Wojownik II', 'Szeroki rozkrok, ugnij jedno kolano, ręce na boki, patrz nad dłonią.', 40],
    ['Siła i równowaga', '', 'Bogini', 'Szeroki rozkrok, palce na zewnątrz, przysiądź. Łokcie zgięte jak świecznik.', 30],
    ['Siła i równowaga', '', 'Trójkąt', 'W rozkroku skłoń się w bok: jedna dłoń na łydce, druga w górę.', 40],
    ['Siła i równowaga', '', 'Krzesło (joga)', 'Ugnij kolana jak przy siadaniu, ręce w przód i w górę.', 30],
    ['Siła i równowaga', '', 'Drzewo', 'Stopa na łydce lub udzie (nie na kolanie), dłonie razem nad głową.', 30],
    ['Siła i równowaga', '', 'Deska boczna', 'Oprzyj się na przedramieniu, unieś biodra, druga ręka w górę. Zmień stronę.', 20],
    ['Siła i równowaga', '', 'Łódka', 'Siedząc, odchyl się i unieś stopy. Kolana mogą być zgięte.', 20],
    ['Rozciąganie', '', 'Pies z głową w dół', 'Z czworaków unieś biodra wysoko. Kolana mogą być miękkie.', 30],
    ['Rozciąganie', '', 'Kobra', 'Leżąc na brzuchu, unieś klatkę piersiową, łokcie przy ciele. Bez przeginania na siłę.', 30],
    ['Rozciąganie', '', 'Skłon w staniu', 'Miękkie kolana, pozwól rękom i głowie zwisać. Wstawaj bardzo wolno.', 30],
    ['Rozciąganie', '', 'Gołąb', 'Jedna noga zgięta z przodu, druga prosto z tyłu, pochyl się. Zmień stronę.', 60],
    ['Rozciąganie', '', 'Most', 'Na plecach, stopy blisko bioder, unieś biodra i oddychaj.', 30],
    ['Rozciąganie', '', 'Skłon siedząc', 'Nogi proste, pochyl się do stóp tylko tyle, ile wygodnie.', 45]
  );
})();
