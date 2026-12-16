/* Trening z obciążeniem i dużo dodatkowych ćwiczeń. [miejsce, ikona, nazwa, jak zrobić, sekundy] */
(function () {
  var D = ZE.drawings;
  /* nowy rysunek na bazie istniejącej pozy; 'w' = z ciężarkami */
  function add(group, list, row) {
    var name = row[0], base = D[row[3]] || D[ZE.alias[row[3]]], props = base[0];
    if (row[4]) props = props.replace(/ ?bottles/, '') + ' weights';
    D[name] = [props, base[1], base[2]];
    list.push([group, '', name, row[1], row[2]]);
  }
  function group(title, rows, list) { rows.forEach(function (r) { add(title, list || ZE.moves, r); }); }
  var P = ' Zrób 8–12 powtórzeń, 2–3 serie.';

  group('🏋️ Nogi z ciężarkami', [
    ['Przysiad z hantlami', 'Hantle przy bokach, siadaj pupą w tył i wstawaj, pchając piętami.' + P, 45, 'Przysiad do krzesła', 1],
    ['Przysiad goblet', 'Jeden ciężar trzymany oburącz przy klatce. Kolana na zewnątrz, plecy proste.' + P, 45, 'Przysiad do krzesła', 1],
    ['Przysiad sumo z ciężarem', 'Szeroki rozkrok, ciężar w obu rękach między nogami. Przysiądź i wstań.' + P, 45, 'Bogini', 1],
    ['Wykroki z hantlami', 'Ciężarki w dłoniach, duży krok w przód, oba kolana ugięte.' + P, 50, 'Wykroki', 1],
    ['Martwy ciąg na prostszych nogach', 'Miękkie kolana, z prostymi plecami pochyl się, ciężarki wzdłuż nóg, wyprostuj biodra.' + P, 45, 'Skłon w staniu', 1],
    ['Wspięcia na palce z hantlami', 'Ciężarki przy bokach, wspinaj się na palce powoli i opuszczaj jeszcze wolniej.' + P, 40, 'Butelki na boki', 1],
    ['Wchodzenie na stopień z hantlami', 'Niski, stabilny stopień, ciężarki w rękach. Obie nogi po kolei.' + P, 60, 'Wchodzenie na stopień', 1],
    ['Mostek biodrowy z ciężarem', 'Ciężar na biodrach, unieś je wysoko, ściśnij pośladki na 2 sekundy.' + P, 45, 'Leniwy mostek', 1],
    ['Wstawanie z krzesła z ciężarem', 'Ciężar przy klatce, wstań bez pomocy rąk i usiądź powoli (licząc do 3).' + P, 45, 'Przysiad do krzesła', 1],
    ['Odwodzenie nogi z obciążnikiem', 'Obciążnik na kostce, trzymaj się ściany, unoś nogę w bok.' + P, 40, 'Noga w bok'],
    ['Wyprost kolana z obciążnikiem', 'Siedząc, obciążnik na kostce, wyprostuj nogę i przytrzymaj.' + P, 40, 'Prostowanie nóg']
  ]);
  group('🏋️ Plecy i klatka z ciężarkami', [
    ['Wiosłowanie w opadzie', 'Pochyl się z prostymi plecami, przyciągaj ciężarki do bioder, ściągaj łopatki.' + P, 45, 'Skłon w staniu', 1],
    ['Wiosłowanie jedną ręką', 'Oprzyj dłoń o blat, drugą przyciągaj ciężar do żeber. Zmień stronę.' + P, 45, 'Leniwy pies przy blacie', 1],
    ['Wyciskanie leżąc na podłodze', 'Na plecach, ciężarki nad klatką, łokcie opuszczaj do podłogi i wypychaj w górę.' + P, 45, 'Martwy robak', 1],
    ['Rozpiętki leżąc', 'Na plecach, ręce nad klatką, rozkładaj szeroko z lekko ugiętymi łokciami.' + P, 40, 'Martwy robak', 1],
    ['Przenoszenie ciężaru za głowę', 'Na plecach, jeden ciężar oburącz, przenoś za głowę i wracaj.' + P, 40, 'Przeciąganie jak kot', 1],
    ['Pompki przy blacie', 'Dłonie na stabilnym blacie, ciało proste, klatka do blatu i od siebie.' + P, 40, 'Leniwy pies przy blacie'],
    ['Pompki na kolanach', 'Na macie, kolana na podłodze, uginaj łokcie tyle, ile dasz radę.' + P, 30, 'Deska na kolanach'],
    ['Odwrotne rozpiętki', 'W lekkim opadzie unoś ciężarki na boki – pracują plecy i barki.' + P, 40, 'Skłon w staniu', 1]
  ]);
  group('🏋️ Ramiona i barki z ciężarkami', [
    ['Wyciskanie nad głowę siedząc', 'Siedząc prosto, wypychaj ciężarki od barków w górę.' + P, 40, 'Sięganie do sufitu', 1],
    ['Uginanie młotkowe', 'Dłonie zwrócone do siebie, unoś ciężarki do barków.' + P, 40, 'Uginanie ramion z butelkami', 1],
    ['Wznosy przodem', 'Proste ręce unoś przed siebie do wysokości barków.' + P, 30, 'Krzesło (joga)', 1],
    ['Wznosy bokiem z hantlami', 'Łokcie lekko ugięte, unoś na boki do barków, powoli w dół.' + P, 40, 'Butelki na boki', 1],
    ['Triceps za głową', 'Jeden ciężar oburącz za głową, prostuj łokcie w górę.' + P, 40, 'Butelki nad głowę', 1],
    ['Triceps w opadzie', 'Pochyl się, łokcie przy ciele, prostuj ręce w tył.' + P, 40, 'Skłon w staniu', 1],
    ['Spacer farmera', 'Weź ciężkie torby lub hantle i chodź wyprostowana. Świetne na chwyt i postawę.', 60, 'Spacer z konewką', 1],
    ['Ściskanie piłeczki', 'Ściskaj mocno piłeczkę lub zwiniętą skarpetę przez 5 sekund. Siła chwytu to ważny znak zdrowia.', 40, 'Ściskanie poduszki']
  ]);
  group('💪 Guma i plecak', [
    ['Przysiad z plecakiem', 'Plecak z książkami na plecach, przysiady jak przy krześle.' + P, 45, 'Przysiad do krzesła'],
    ['Wiosłowanie gumą', 'Siedząc, guma zaczepiona o stopy, przyciągaj łokcie w tył.' + P, 40, 'Skłon siedząc'],
    ['Rozciąganie gumy przed sobą', 'Proste ręce przed sobą, rozciągaj gumę na boki.' + P, 30, 'Butelki na boki'],
    ['Kroki w bok z gumą', 'Guma nad kolanami, lekki przysiad, drobne kroki w bok.', 45, 'Krok dostawny'],
    ['Odwodzenie kolan z gumą', 'Leżąc na plecach z gumą nad kolanami, rozchylaj kolana.' + P, 40, 'Szczęśliwe dziecko']
  ]);
  group('Równowaga', [
    ['Stanie jak bocian', 'Na jednej nodze przy ścianie. Gdy łatwo – spróbuj bez trzymania.', 30, 'Na jednej nodze'],
    ['Chód po linii', 'Idź stopa za stopą jak po linie, blisko ściany.', 45, 'Spacer z konewką'],
    ['Wstań i usiądź', 'Wstawaj z krzesła bez pomocy rąk, tyle razy, ile zdążysz.', 30, 'Przysiad do krzesła'],
    ['Noga w tył na równowagę', 'Powoli unoś nogę w tył, coraz mniej trzymając się ściany.', 40, 'Noga w tył']
  ]);
  group('Brzuch i plecy', [
    ['Deska przy ścianie', 'Przedramiona na ścianie, nogi cofnięte, napnij brzuch.', 30, 'Pompki od ściany'],
    ['Skłony boczne z ciężarem', 'Ciężar w jednej ręce, przechyl się w bok i wróć mięśniami brzucha.' + P, 40, 'Skłony na boki', 1],
    ['Skręty tułowia siedząc z ciężarem', 'Ciężar przy brzuchu, obracaj tułów raz w lewo, raz w prawo.' + P, 40, 'Skręt na krześle', 1],
    ['Rowerek leżąc', 'Na plecach „pedałuj” w powietrzu, lędźwie przy macie.', 30, 'Martwy robak'],
    ['Unoszenie nóg zgiętych', 'Na plecach przyciągaj ugięte kolana do brzucha i opuszczaj tuż nad matę.', 30, 'Kolana do brzucha'],
    ['Deska boczna na kolanach', 'Na przedramieniu i kolanach unieś biodra. Zmień stronę.', 20, 'Deska boczna']
  ]);
  group('Cardio bez skakania', [
    ['Marsz w miejscu', 'Raźny marsz z machaniem rękami.', 120, 'Wysokie kolana'],
    ['Cios i krok', 'Krok w bok i cios przed siebie, na zmianę.', 60, 'Boks w powietrzu'],
    ['Taniec przy radiu', 'Trzy piosenki bez siadania.', 180, 'Krok dostawny'],
    ['Schody', 'Wejdź i zejdź po schodach w swoim tempie, trzymaj poręczy.', 120, 'Wchodzenie na stopień'],
    ['Szybki spacer', 'Na dworze, tak żeby móc mówić, ale już nie śpiewać.', 600, 'Spacer z konewką']
  ]);
  group('Rozciąganie', [
    ['Uda z przodu', 'Trzymając się ściany, przyciągnij piętę do pośladka. Zmień nogę.', 40, 'Pięty do pośladków'],
    ['Tył uda na krześle', 'Wyprostuj nogę na pięcie i pochyl się z prostymi plecami.', 40, 'Prostowanie nóg'],
    ['Klatka w drzwiach', 'Przedramię o framugę, obróć tułów, poczuj rozciąganie klatki.', 30, 'Pompki od ściany'],
    ['Plecy jak kot', 'Na czworakach zaokrąglaj i prostuj plecy.', 45, 'Kot i krowa']
  ]);

  /* gotowe treningi prowadzone głosem: [nazwa, opis, lista ćwiczeń] */
  ZE.programs = [
    ['Poranny rozruch', '5 ćwiczeń, ok. 4 minuty', ['Przeciąganie jak kot', 'Kółka stopami', 'Leniwy mostek', 'Krążenie ramion', 'Powitanie słońca przy oknie']],
    ['Silne nogi (ciężarki)', '6 ćwiczeń, ok. 7 minut', ['Marsz w miejscu', 'Przysiad z hantlami', 'Wykroki z hantlami', 'Mostek biodrowy z ciężarem', 'Wspięcia na palce z hantlami', 'Uda z przodu']],
    ['Silna góra (ciężarki)', '6 ćwiczeń, ok. 6 minut', ['Krążenie ramion', 'Wiosłowanie w opadzie', 'Wyciskanie leżąc na podłodze', 'Wyciskanie nad głowę siedząc', 'Uginanie młotkowe', 'Klatka w drzwiach']],
    ['Całe ciało', '8 ćwiczeń, ok. 10 minut', ['Marsz w miejscu', 'Przysiad goblet', 'Wiosłowanie jedną ręką', 'Martwy ciąg na prostszych nogach', 'Pompki przy blacie', 'Spacer farmera', 'Ptak i pies', 'Deska na kolanach']],
    ['Mocny brzuch i plecy', '6 ćwiczeń, ok. 5 minut', ['Martwy robak', 'Ptak i pies', 'Superman leżąc', 'Deska na kolanach', 'Rowerek leżąc', 'Plecy jak kot']],
    ['Równowaga', '5 ćwiczeń, ok. 4 minuty', ['Stanie jak bocian', 'Chód po linii', 'Noga w bok', 'Wstań i usiądź', 'Rozciąganie łydek']]
  ];
})();
