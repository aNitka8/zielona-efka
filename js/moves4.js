/* Jeszcze więcej ćwiczeń i jogi. Wiersz: nazwa | sekundy | rysunek (istniejące ćwiczenie) | jak zrobić (w jodze: kroki po kolei). */
(function () {
  var D = ZE.drawings;
  function add(list, group, text) {
    text.trim().split('\n').forEach(function (line) {
      var p = line.trim().split('|'), base = D[p[2]] || D[(ZE.alias || {})[p[2]]];
      D[p[0]] = [base[0], base[1], base[2]];
      var row = [group, '', p[0], p[3], +p[1]];
      if (list === ZE.yoga) row.push(p[3].match(/[^.!?]+[.!?]+/g).map(function (s) { return s.trim(); }));
      list.push(row);
    });
  }
  var M = ZE.moves, Y = ZE.yoga;
  add(M, 'W łóżku', `
Kolano do klatki|40|Kolana do brzucha|Przyciągnij jedno kolano do klatki piersiowej i przytrzymaj. Potem drugie.
Kołysanie kolanami|40|Skręt leżąc|Kolana zgięte, opuszczaj je powoli raz w jedną, raz w drugą stronę.
Rowerek w łóżku|30|Rowerek leżąc|Unieś nogi i pedałuj powoli, jak na rowerze.
Napinanie ud|30|Przeciąganie jak kot|Leżąc z prostymi nogami, napnij uda na pięć sekund i rozluźnij.`);
  add(M, 'Na kanapie', `
Unoszenie kolan|40|Marsz na siedząco|Siedząc prosto, unieś jedno kolano, przytrzymaj i opuść. Na zmianę.
Ściąganie łopatek|30|Krążenie ramion|Ściągnij łopatki do tyłu, przytrzymaj trzy sekundy i puść.
Krążenie kostkami|30|Palce i pięty|Unieś stopę i zataczaj nią kółka. Potem druga stopa.
Ściskanie kolanami poduszki|30|Ściskanie poduszki|Włóż poduszkę między kolana i ściskaj przez pięć sekund.
Sięganie do stóp|40|Skłon na krześle|Siedząc, wyprostuj nogi i sięgaj dłońmi w stronę stóp.
Wstawanie z kanapy|40|Przysiad do krzesła|Stań przed kanapą. Usiądź powoli i wstań, pomagając sobie jak najmniej.`);
  add(M, 'Na krześle', `
Rozciąganie nadgarstków|30|Dłonie po pracy|Wyciągnij rękę przed siebie i drugą dłonią delikatnie odchyl palce.
Objęcie siebie|30|Ręce orła|Obejmij się ramionami i lekko pochyl głowę. Potem zmień ręce.
Kółka głową w dół|30|Luźny kark|Opuść brodę i powoli przetaczaj głowę od ramienia do ramienia.`);
  add(M, 'Przy ścianie', `
Aniołek przy ścianie|40|Butelki nad głowę|Stań plecami do ściany i przesuwaj ręce po niej w górę i w dół.
Ślimak po ścianie|30|Na jednej nodze|Stań bokiem do ściany i wspinaj się po niej palcami jak najwyżej. Potem druga ręka.
Klatka przy ścianie|40|Klatka w drzwiach|Stań bokiem, oprzyj dłoń o ścianę i powoli obróć tułów.
Wspięcia przy ścianie|40|Na palce, gdy woda się gotuje|Stań przodem do ściany, oprzyj dłonie i wspinaj się na palce.
Kolano w górę|40|Stanie jak bocian|Trzymając się ściany, unieś kolano do biodra i opuść. Na zmianę.
Mostek o ścianę|40|Leniwy mostek|Połóż się, stopy oprzyj o ścianę i unoś biodra.`);
  add(M, 'Przy roślinach', `
Sięganie do wiszącej doniczki|30|Powitanie słońca przy oknie|Stań na palcach i sięgaj jedną ręką wysoko, potem drugą.
Przesadzanie w klęku|40|Plecy jak kot|Uklęknij na macie, proste plecy, i powoli sięgaj ręką daleko przed siebie.
Skłon z konewką|30|Skłon w staniu|Stań stabilnie, ugnij kolana i pochyl się z prostymi plecami.
Konewki w obu rękach|40|Spacer farmera|Weź dwie konewki z wodą i przejdź się wyprostowana.
Wykrok do doniczki|40|Wykroki|Zrób krok w przód, ugnij kolana i wróć. Na zmianę.
Skręt ze zraszaczem|30|Cios i krok|Stań w rozkroku i obracaj tułów raz w lewo, raz w prawo, z ręką przed sobą.
Głęboki oddech przy zieleni|60|Góra|Stań przy roślinach, weź spokojny wdech nosem i długi wydech ustami.`);
  add(M, 'Przy kuchni', `
Przysiady przy blacie|40|Przysiad do krzesła|Stań przy blacie, trzymaj się go i powoli przysiadaj.
Pompki od blatu|40|Pompki przy blacie|Stań przy blacie, oprzyj dłonie, uginaj łokcie i odpychaj się.
Noga w bok przy zlewie|40|Noga w bok|Trzymaj się blatu i unoś nogę w bok. Potem druga.
Noga w tył przy blacie|40|Noga w tył|Trzymaj się blatu i unoś prostą nogę w tył.
Butelki przy kuchni|40|Uginanie ramion z butelkami|Stań prosto i uginaj ręce z butelkami wody.
Łydki przy blacie|40|Rozciąganie łydek|Stań przy blacie, jedna noga z tyłu, pięta na podłodze. Zmień nogę.
Marsz przy garnkach|60|Marsz w miejscu|Maszeruj w miejscu, czekając, aż coś się ugotuje.`);
  add(M, 'Nogi i pośladki', `
Przysiad z przytrzymaniem|30|Krzesło (joga)|Stań prosto, przysiądź do połowy i wytrzymaj.
Przysiad sumo|40|Bogini|Stań w szerokim rozkroku, palce na zewnątrz, przysiądź i wstań.
Mostek na jednej nodze|40|Leniwy mostek|Połóż się na plecach, jedną nogę wyprostuj i unoś biodra. Zmień nogę.
Muszelka|40|Odwodzenie kolan z gumą|Połóż się, stopy razem, rozchylaj kolana i łącz je.
Wykrok w bok|40|Wojownik II|Stań w rozkroku i przenoś ciężar raz na jedno, raz na drugie ugięte kolano.`);
  add(M, 'Ramiona', `
Kółka wyprostowanymi rękami|30|Butelki na boki|Unieś ręce na boki i zataczaj małe kółka.
Pompki przy ścianie wąsko|40|Pompki od ściany|Stań przy ścianie, dłonie blisko siebie, łokcie przy ciele.
Wyciskanie przed siebie|40|Boks w powietrzu|Stań prosto i wypychaj dłonie przed siebie, potem przyciągaj.
Ręce w górę i w dół|40|Butelki nad głowę|Stań prosto i unoś ręce nad głowę, powoli opuszczaj.
Modlitwa przed klatką|30|Góra|Złącz dłonie przed klatką i mocno dociskaj przez pięć sekund.
Uginanie na przemian|40|Uginanie ramion z butelkami|Uginaj raz jedną, raz drugą rękę z butelką.`);
  add(M, 'Równowaga', `
Na palcach z zamkniętymi oczami|30|Na palce, gdy woda się gotuje|Stań przy ścianie, wspnij się na palce i na chwilę zamknij oczy.
Kołysanie pięta–palce|40|Góra|Stań stabilnie i powoli przenoś ciężar z pięt na palce.
Krążenie nogą|40|Noga w bok|Trzymaj się ściany, unieś nogę i rysuj nią małe kółka.
Sięganie na jednej nodze|40|Stanie jak bocian|Stań na jednej nodze i powoli sięgaj ręką przed siebie.
Krzyżowany krok|40|Chód po linii|Idź bokiem, przekładając nogę przed nogę, blisko ściany.
Drzewko z rękami w górze|30|Drzewo|Stań na jednej nodze, stopę oprzyj o łydkę, ręce unieś.`);
  add(M, 'Rozciąganie', `
Bok w staniu|30|Półksiężyc na stojąco|Stań prosto, ręka nad głową, pochyl się w bok. Potem druga strona.
Ramię przez klatkę|30|Ręce orła|Przyciągnij wyprostowaną rękę do klatki drugą ręką. Zmień strony.
Triceps za plecami|30|Triceps za głową|Zegnij rękę za głową i lekko dociśnij łokieć drugą dłonią.
Skłon do stóp siedząc|45|Skłon siedząc|Usiądź na macie z nogami prostymi i powoli sięgaj do stóp.
Pośladek na leżąco|45|Kolana do brzucha|Połóż się, załóż kostkę na drugie kolano i przyciągnij udo do siebie.
Biodra w wykroku|45|Wojownik I|Zrób duży krok w przód i łagodnie opuść biodra. Zmień nogę.
Uda od środka|45|Motyl|Usiądź, złącz stopy i pozwól kolanom opaść.
Szyja na boki|30|Luźny kark|Usiądź prosto, przechyl ucho do barku i oddychaj. Potem druga strona.
Klatka z rękami za plecami|30|Góra|Stań prosto, spleć dłonie za plecami i delikatnie je unieś.
Skręt w staniu|30|Cios i krok|Stań w rozkroku i łagodnie obracaj tułów na boki, ręce luźno.
Plecy przy krześle|45|Skłon na krześle|Usiądź na krześle, pochyl się i obejmij kolana, zaokrąglając plecy.
Kobra na przedramionach|40|Kobra|Połóż się na brzuchu i unieś klatkę, opierając się na przedramionach.`);
  add(M, '💪 Guma i plecak', `
Wyciskanie gumy w górę|45|Butelki nad głowę|Stań na gumie i wypychaj jej końce nad głowę.
Uginanie ramion z gumą|45|Uginanie ramion z butelkami|Stań na gumie i uginaj łokcie, przyciągając końce do barków.
Noga w bok z gumą|40|Noga w bok|Guma nad kostkami, trzymaj się ściany i unoś nogę w bok.
Marsz z plecakiem|90|Marsz w miejscu|Załóż lekki plecak i maszeruj wyprostowana.`);

  add(Y, 'Rano', `
Przeciąganie ku słońcu|45|Powitanie dnia|Stań prosto. Spleć dłonie i unieś je wysoko nad głowę. Wyciągaj się, jakbyś chciała dotknąć sufitu. Z wydechem opuść ręce.
Koci grzbiet na krześle|40|Skłon na krześle|Usiądź na krześle, dłonie na kolanach. Z wdechem wypnij klatkę. Z wydechem zaokrąglij plecy. Powtarzaj w rytmie oddechu.
Otwarte serce|40|Góra|Stań prosto i spleć dłonie za plecami. Ściągnij łopatki. Unieś lekko klatkę piersiową. Oddychaj spokojnie.
Krążenie bioder|40|Góra|Stań w lekkim rozkroku, dłonie na biodrach. Zataczaj biodrami duże, wolne kółka. Po chwili zmień kierunek.
Gwiazda|30|Wojownik II|Stań w szerokim rozkroku. Rozłóż ręce na boki. Wyciągaj się we wszystkie strony. Oddychaj głęboko.
Budzący skręt|40|Skręt leżąc|Połóż się na plecach, ręce na boki. Opuść zgięte kolana w prawo. Po chwili przenieś je w lewo. Ruszaj się powoli.`);
  add(Y, 'W ciągu dnia', `
Orzeł dla barków|30|Ręce orła|Usiądź prosto. Skrzyżuj ręce przed sobą i spleć przedramiona. Unieś łokcie. Zmień ułożenie rąk.
Gołąb na krześle|45|Skłon na krześle|Usiądź na krześle. Załóż kostkę na drugie kolano. Lekko pochyl się z prostymi plecami. Potem zmień nogę.
Bok na krześle|30|Skłony na boki|Usiądź prosto. Unieś jedną rękę i pochyl się w bok. Wróć z wdechem. Zrób to w drugą stronę.
Kark od biurka|30|Luźny kark|Usiądź prosto, barki w dół. Przechyl głowę do ramienia. Zostań na kilka oddechów. Zmień stronę.
Pies przy ścianie|45|Leniwy pies przy blacie|Stań przed ścianą i oprzyj dłonie na wysokości bioder. Cofnij się o kilka kroków. Opuść klatkę, aż plecy będą proste. Oddychaj.
Wojownik przy krześle|40|Wojownik I|Stań za krzesłem i trzymaj się oparcia. Cofnij jedną nogę. Ugnij przednie kolano. Potem zmień nogę.`);
  add(Y, 'Wieczorem', `
Motyl leżąc|90|Szczęśliwe dziecko|Połóż się na plecach. Złącz stopy i pozwól kolanom opaść na boki. Podłóż poduszki pod uda. Odpoczywaj.
Kolana do serca|60|Kolana do brzucha|Połóż się na plecach. Obejmij kolana i przyciągnij je do siebie. Kołysz się łagodnie. Rozluźnij kark.
Dziecko z rękami w bok|60|Pozycja dziecka|Uklęknij i usiądź na piętach. Pochyl się do przodu. Przesuń obie ręce w prawo, potem w lewo. Oddychaj w bok ciała.
Ryba na poduszce|60|Leżenie do woli (savasana)|Połóż poduszkę pod łopatki. Połóż się na niej plecami. Ręce rozłóż na boki. Oddychaj w klatkę piersiową.
Oddech nosem na przemian|60|Oddech 4 i 6|Usiądź wygodnie. Zatkaj prawą dziurkę nosa i weź wdech lewą. Zatkaj lewą i wypuść powietrze prawą. Powtarzaj spokojnie.`);
  add(Y, 'Rozciąganie', `
Szczenię|45|Pies z głową w dół|Uklęknij na czworakach. Przesuwaj dłonie daleko przed siebie. Biodra zostaw nad kolanami. Opuść czoło i klatkę w stronę maty.
Nić przez igłę|45|Plecy jak kot|Uklęknij na czworakach. Wsuń prawą rękę pod lewą, aż bark dotknie maty. Oddychaj. Wróć i zmień stronę.
Skłon w rozkroku|45|Skłon w staniu|Stań w szerokim rozkroku. Ugnij lekko kolana. Pochyl się i oprzyj dłonie o podłogę lub krzesło. Wstawaj powoli.
Niski wykrok|45|Wojownik I|Uklęknij i postaw jedną stopę przed sobą. Przesuń biodra do przodu. Unieś ręce, jeśli chcesz. Potem druga noga.
Półszpagat|45|Skłon siedząc|Uklęknij i wyprostuj jedną nogę przed siebie. Cofnij biodra. Pochyl się z prostymi plecami. Zmień nogę.
Głowa do kolana|45|Skłon siedząc|Usiądź na macie, jedna noga prosta, druga zgięta. Z wdechem wydłuż plecy. Z wydechem pochyl się do prostej nogi. Zmień stronę.
Skręt siedząc|40|Motyl|Usiądź ze skrzyżowanymi nogami. Połóż prawą dłoń na lewym kolanie. Z wydechem obróć tułów. Potem druga strona.
Krowi pysk dla rąk|40|Triceps za głową|Usiądź prosto. Jedną rękę zegnij za głową, drugą za plecami. Spróbuj złapać ręcznik obiema dłońmi. Zmień ręce.
Trójkąt z krzesłem|40|Trójkąt|Stań w rozkroku obok krzesła. Skłoń się w bok i oprzyj dłoń na siedzeniu. Drugą rękę unieś w górę. Zmień stronę.
Czwórka leżąc|45|Kolana do brzucha|Połóż się na plecach. Załóż kostkę na drugie kolano. Przyciągnij udo do siebie. Zmień nogę.
Pas do nogi|45|Unoszenie nóg zgiętych|Połóż się na plecach. Zahacz pasek o stopę. Unieś prostą nogę tyle, ile wygodnie. Potem druga noga.
Banan leżąc|60|Przeciąganie jak kot|Połóż się na plecach, ręce za głową. Przesuń nogi i ręce w jedną stronę. Poczuj długi bok. Zmień stronę.`);
})();
