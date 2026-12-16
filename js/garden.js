/* Mój ogródek. Terminy orientacyjne dla Polski – zależą od pogody i odmiany (sprawdź torebkę z nasionami). */
(function () {
  /* [nazwa, ikona, hasło Wikipedii, miesiące na rozsadę, miesiące siewu/sadzenia w gruncie, zbiór,
      słońce, ziemia, woda, rozstawa i głębokość, dobrzy sąsiedzi, źli sąsiedzi, rada] */
  var veg = [
    ['Marchew', '🥕', 'Marchew zwyczajna', [], [3, 4, 5, 6], 'czerwiec – październik', 'Słońce, znosi lekki półcień.', 'Lekka, głęboka, piaszczysto-gliniasta, bez kamieni. Bez świeżego obornika (korzenie się rozwidlają).', 'Równo wilgotna. Po suszy i ulewie pęka.', 'Rzędy co 30 cm, w rzędzie 3–5 cm; głęb. 1–2 cm.', 'cebula, por, szczypiorek, pomidor, sałata, groch, rozmaryn', 'pietruszka, koper (w pobliżu), seler', 'Sąsiedztwo cebuli i pora odstrasza połyśnicę marchwiankę. Przerywaj siewki i przykryj ramiona korzeni ziemią, żeby nie zieleniały.'],
    ['Pietruszka', '🌿', 'Pietruszka zwyczajna', [], [3, 4, 8], 'lipiec – październik', 'Słońce lub półcień.', 'Żyzna, próchniczna, przepuszczalna.', 'Lubi wilgoć, nie znosi zalania.', 'Rzędy co 30 cm; głęb. 1–2 cm.', 'pomidor, rzodkiewka, szczypiorek, truskawka', 'marchew, sałata, seler', 'Kiełkuje długo (nawet 3–4 tygodnie) – namocz nasiona.'],
    ['Pomidor', '🍅', 'Pomidor zwyczajny', [3, 4], [5], 'lipiec – wrzesień', 'Pełne słońce, ciepło, osłona od wiatru.', 'Żyzna z kompostem, lekko kwaśna.', 'Regularnie pod korzeń, nie po liściach.', 'Co 50–70 cm; sadź głęboko, po 15 maja.', 'bazylia, marchew, sałata, cebula, czosnek, aksamitka, pietruszka', 'ziemniak, ogórek, koper, kapusta, groch, fasola', 'Usuwaj „wilki” u wysokich odmian. Nieregularne podlewanie = pękanie i sucha zgnilizna.'],
    ['Ogórek', '🥒', 'Ogórek siewny', [4], [5, 6], 'lipiec – wrzesień', 'Słońce, ciepło, bez przeciągów.', 'Bardzo żyzna, próchniczna, ciepła.', 'Dużo, ciepłą wodą. Susza daje gorycz.', 'Co 20–30 cm w rzędach co 120 cm; głęb. 2 cm.', 'koper, fasola, groch, cebula, czosnek, sałata, kukurydza', 'pomidor, ziemniak, rzodkiewka, szałwia', 'Zbieraj często, to więcej owocuje. Nie mocz liści – mączniak.'],
    ['Ziemniak', '🥔', 'Ziemniak', [], [4, 5], 'czerwiec – wrzesień', 'Słońce.', 'Lekka, przepuszczalna, lekko kwaśna.', 'Najbardziej w czasie kwitnienia; nie zalewać.', 'Co 35 cm, rzędy co 70 cm; głęb. 10 cm.', 'fasola, bób, chrzan, aksamitka, kapusta', 'pomidor, ogórek, słonecznik, dynia, seler', 'Obsypuj ziemią. Zielonych części bulw nie jedz – są trujące.'],
    ['Cebula', '🧅', 'Cebula zwyczajna', [2, 3], [3, 4], 'lipiec – wrzesień', 'Pełne słońce.', 'Żyzna, przepuszczalna, bez świeżego obornika.', 'Umiarkowanie; przed zbiorem przestań.', 'Co 5–10 cm, rzędy co 25 cm.', 'marchew, sałata, burak, truskawka, ogórek, koper', 'fasola, groch, bób, kapusta', 'Zbieraj, gdy szczypior się położy. Dobrze dosusz.'],
    ['Czosnek', '🧄', 'Czosnek pospolity', [], [3, 10, 11], 'lipiec – sierpień', 'Słońce.', 'Przepuszczalna, żyzna.', 'Umiarkowanie, nie lubi stojącej wody.', 'Ząbki co 10 cm, głęb. 5–8 cm.', 'truskawka, marchew, pomidor, ogórek, burak, róże', 'fasola, groch, kapusta', 'Sadzony jesienią daje większe główki. Obetnij pęd kwiatowy.'],
    ['Por', '🧅', 'Por', [2, 3, 4], [5, 6], 'sierpień – listopad', 'Słońce, lekki półcień.', 'Żyzna, głęboka, wilgotna.', 'Dużo.', 'Co 15 cm, rzędy co 40 cm; sadź głęboko.', 'marchew, seler, pomidor, sałata', 'fasola, groch, burak', 'Obsypuj, żeby wybielić.'],
    ['Seler', '🥬', 'Selery zwyczajne', [2, 3], [5], 'wrzesień – październik', 'Słońce.', 'Bardzo żyzna, wilgotna.', 'Dużo i regularnie.', 'Co 40 cm; nie sadź za głęboko.', 'por, pomidor, kapusta, fasola', 'marchew, pietruszka, sałata, ziemniak', 'Zmarznięta rozsada potem kwitnie zamiast budować korzeń.'],
    ['Burak ćwikłowy', '🫜', 'Burak zwyczajny', [], [4, 5, 6], 'lipiec – październik', 'Słońce, lekki półcień.', 'Żyzna, niekwaśna.', 'Umiarkowanie, równo.', 'Co 8–10 cm, rzędy co 30 cm; głęb. 2–3 cm.', 'cebula, sałata, kapusta, czosnek, koper', 'por, szpinak, fasola tyczna, ziemniak', 'Młode liście (botwina) są pyszne.'],
    ['Rzodkiewka', '🔴', 'Rzodkiewka', [], [3, 4, 5, 8, 9], 'kwiecień – październik', 'Słońce; latem półcień.', 'Lekka, próchniczna.', 'Stale wilgotna, bo inaczej parcieje i piecze.', 'Co 3–5 cm; głęb. 1 cm.', 'sałata, marchew, fasola, groch, szpinak', 'ogórek, hyzop', 'Gotowa po 4–6 tygodniach. Siej co 2 tygodnie po trochu.'],
    ['Rzepa', '⚪', 'Rzepa', [], [4, 7, 8], 'czerwiec – październik', 'Słońce, półcień.', 'Wilgotna, żyzna.', 'Dużo.', 'Co 10–15 cm.', 'groch, sałata, szpinak', 'gorczyca i inne kapustne po kolei', 'Lipcowy siew daje najsmaczniejszą jesienną.'],
    ['Sałata', '🥬', 'Sałata siewna', [2, 3], [3, 4, 5, 8], 'maj – październik', 'Słońce, latem półcień.', 'Próchniczna, lekka.', 'Często, małymi porcjami.', 'Co 25–30 cm; nasion prawie nie przykrywaj.', 'marchew, rzodkiewka, ogórek, truskawka, cebula', 'pietruszka, seler', 'W upale wybija w pęd – wybieraj letnie odmiany.'],
    ['Szpinak', '🍃', 'Szpinak warzywny', [], [3, 4, 8, 9], 'maj, październik', 'Słońce lub półcień.', 'Żyzna, wilgotna.', 'Dużo, ale bez zalewania.', 'Rzędy co 20 cm; głęb. 2 cm.', 'truskawka, rzodkiewka, kapusta, pomidor, fasola', 'burak', 'Siany wiosną i pod koniec lata; w upale kwitnie.'],
    ['Jarmuż', '🥬', 'Jarmuż', [4, 5], [5, 6], 'wrzesień – zima', 'Słońce, półcień.', 'Żyzna, niekwaśna.', 'Regularnie.', 'Co 50 cm.', 'seler, burak, sałata, koper', 'truskawka, czosnek', 'Po przymrozku jest słodszy.'],
    ['Kapusta', '🥬', 'Kapusta warzywna', [3, 4], [4, 5, 6], 'czerwiec – listopad', 'Słońce.', 'Ciężka, żyzna, niekwaśna (wapnowana).', 'Dużo, zwłaszcza przy zawiązywaniu główek.', 'Co 50–60 cm.', 'seler, koper, mięta, burak, fasola, aksamitka', 'truskawka, cebula, czosnek, pomidor', 'Siatka chroni przed bielinkiem. Nie po innych kapustnych przez 3–4 lata.'],
    ['Kalafior', '🥦', 'Kalafior', [2, 3, 5], [4, 6], 'czerwiec – październik', 'Słońce.', 'Bardzo żyzna, niekwaśna.', 'Dużo i równo.', 'Co 50 cm.', 'seler, fasola, koper, burak', 'truskawka, cebula, pomidor', 'Załam liść nad różą, żeby została biała.'],
    ['Brokuł', '🥦', 'Brokuł', [3, 4, 5], [4, 5, 6], 'czerwiec – październik', 'Słońce, lekki półcień.', 'Żyzna, wilgotna.', 'Regularnie.', 'Co 45–50 cm.', 'seler, cebula, sałata, koper', 'truskawka, pomidor', 'Po ścięciu głównej róży rosną boczne.'],
    ['Kalarepa', '🟢', 'Kalarepa', [2, 3, 6], [4, 5, 7], 'maj – październik', 'Słońce.', 'Żyzna, próchniczna.', 'Równo, bo drewnieje i pęka.', 'Co 25–30 cm.', 'burak, sałata, fasola, cebula', 'truskawka, pomidor', 'Zbieraj młode, wielkości piłki tenisowej.'],
    ['Brukselka', '🥬', 'Kapusta brukselska', [3, 4], [5], 'październik – zima', 'Słońce.', 'Ciężka, żyzna.', 'Regularnie.', 'Co 60 cm.', 'seler, sałata, koper', 'truskawka, cebula', 'Smaczniejsza po przymrozku.'],
    ['Papryka', '🫑', 'Papryka roczna', [2, 3], [5, 6], 'lipiec – październik', 'Pełne słońce, bardzo ciepło.', 'Żyzna, przepuszczalna.', 'Regularnie ciepłą wodą.', 'Co 40–50 cm.', 'bazylia, marchew, cebula', 'koper włoski, fasola', 'Najlepiej w tunelu. Pierwszy kwiat w rozwidleniu można usunąć.'],
    ['Bakłażan', '🍆', 'Psianka podłużna', [2, 3], [5, 6], 'sierpień – wrzesień', 'Pełne słońce, upał.', 'Żyzna, ciepła.', 'Regularnie.', 'Co 50 cm.', 'bazylia, fasola', 'ziemniak, pomidor', 'W Polsce pewniejszy pod osłoną.'],
    ['Cukinia', '🥒', 'Cukinia', [4], [5, 6], 'czerwiec – wrzesień', 'Słońce.', 'Bardzo żyzna – lubi rosnąć przy kompoście.', 'Dużo, pod korzeń.', 'Co 80–100 cm.', 'fasola, kukurydza, cebula, nasturcja', 'ziemniak, ogórek', 'Zbieraj małe (20 cm). Jedna roślina wystarczy rodzinie.'],
    ['Dynia', '🎃', 'Dynia zwyczajna', [4], [5], 'wrzesień – październik', 'Słońce.', 'Bardzo żyzna.', 'Dużo.', 'Co 1–2 m.', 'kukurydza, fasola, nasturcja', 'ziemniak', 'Dynia, kukurydza i fasola to słynne „trzy siostry”.'],
    ['Fasola szparagowa', '🫘', 'Fasola zwykła', [], [5, 6, 7], 'lipiec – wrzesień', 'Słońce, ciepło.', 'Lekka, ciepła; nie potrzebuje azotu.', 'Umiarkowanie, więcej przy kwitnieniu.', 'Co 10 cm, rzędy co 40 cm; głęb. 3–4 cm.', 'ogórek, kapusta, burak, truskawka, ziemniak, cząber', 'cebula, czosnek, por, groch, koper włoski', 'Siej po 10–15 maja. Surowej fasolki nie jedz.'],
    ['Groch', '🫛', 'Groch zwyczajny', [], [3, 4], 'czerwiec – lipiec', 'Słońce.', 'Przepuszczalna, niekwaśna.', 'Przy kwitnieniu dużo.', 'Co 5 cm, rzędy co 40 cm; głęb. 5 cm.', 'marchew, ogórek, sałata, rzodkiewka, kukurydza', 'cebula, czosnek, por, fasola', 'Korzenie zostaw w ziemi – wiążą azot.'],
    ['Bób', '🫘', 'Bób', [], [2, 3, 4], 'czerwiec – lipiec', 'Słońce, półcień.', 'Cięższa, wilgotna.', 'Regularnie.', 'Co 15 cm; głęb. 5–8 cm.', 'ziemniak, sałata, koper, cząber', 'cebula, czosnek, por', 'Obetnij wierzchołki – mniej mszyc.'],
    ['Kukurydza', '🌽', 'Kukurydza zwyczajna', [4], [5], 'sierpień – wrzesień', 'Pełne słońce.', 'Żyzna.', 'Dużo przy kwitnieniu.', 'Co 30 cm, w kwadracie (lepsze zapylenie).', 'fasola, dynia, ogórek, groch', 'seler, burak', 'Zbieraj, gdy ziarno po nakłuciu daje mleczny sok.'],
    ['Koper', '🌿', 'Koper ogrodowy', [], [4, 5, 6, 7], 'maj – wrzesień', 'Słońce.', 'Zwykła ogrodowa.', 'Umiarkowanie.', 'Rzutowo lub rzędy co 20 cm.', 'ogórek, kapusta, cebula, sałata', 'marchew, pomidor, koper włoski', 'Sam się wysiewa na kolejny rok.'],
    ['Bazylia', '🌱', 'Bazylia pospolita', [3, 4], [5, 6], 'czerwiec – wrzesień', 'Słońce, ciepło.', 'Żyzna, przepuszczalna.', 'Rano, pod korzeń.', 'Co 20–25 cm.', 'pomidor, papryka, ogórek', 'szałwia, ruta', 'Uszczykuj wierzchołki, nie pozwól kwitnąć.'],
    ['Szczypiorek', '🌱', 'Czosnek szczypiorek', [3], [4], 'kwiecień – październik', 'Słońce, półcień.', 'Wilgotna, żyzna.', 'Regularnie.', 'Kępy co 20 cm.', 'marchew, pomidor, truskawka', 'fasola, groch', 'Wraca co roku.'],
    ['Pasternak', '🥕', 'Pasternak zwyczajny', [], [3, 4], 'październik – zima', 'Słońce, półcień.', 'Głęboka, bez kamieni.', 'Umiarkowanie.', 'Co 10 cm, rzędy co 35 cm.', 'sałata, rzodkiewka, cebula', 'marchew, seler', 'Sok z liści w słońcu parzy skórę – noś rękawice.'],
    ['Chrzan', '🌿', 'Chrzan pospolity', [], [3, 4, 10], 'październik – marzec', 'Słońce, półcień.', 'Wilgotna, głęboka.', 'Sam sobie radzi.', 'Sadzonki korzeniowe co 50 cm.', 'ziemniak', 'trudno go potem usunąć z grządki', 'Posadź w beczce bez dna, żeby się nie rozłaził.'],
    ['Rabarbar', '🌿', 'Rzewień', [], [3, 4, 9, 10], 'maj – czerwiec', 'Słońce, półcień.', 'Bardzo żyzna.', 'Dużo.', 'Co 1 m.', 'fasola, kapusta, sałata', 'ziemniak, pomidor', 'Jedz tylko ogonki – liście są trujące. Po czerwcu nie zrywaj.'],
    ['Truskawka', '🍓', 'Truskawka', [], [7, 8, 9, 4], 'czerwiec – lipiec', 'Słońce.', 'Lekko kwaśna, próchniczna.', 'Pod korzeń, ważne przy owocowaniu.', 'Co 30 cm, rzędy co 60 cm; serce nad ziemią.', 'czosnek, cebula, szpinak, sałata, ogórecznik', 'kapusta i inne kapustne, ziemniak, pomidor', 'Ściółkuj słomą. Po 3–4 latach załóż nową grządkę.'],
    ['Malina', '🍇', 'Malina właściwa', [], [3, 4, 10, 11], 'czerwiec – październik', 'Słońce.', 'Próchniczna, lekko kwaśna.', 'Regularnie, ściółka.', 'Co 40–50 cm, rzędy co 1,5 m.', 'czosnek, aksamitka', 'ziemniak, pomidor, truskawka', 'Po owocowaniu wytnij stare pędy przy ziemi.'],
    ['Porzeczka', '🍒', 'Porzeczka czarna', [], [3, 10, 11], 'lipiec', 'Słońce, półcień.', 'Żyzna, wilgotna.', 'Przy owocowaniu.', 'Co 1,5 m.', 'czosnek, cebula', 'sosna wejmutka (rdza)', 'Co roku wycinaj najstarsze gałęzie.'],
    ['Borówka amerykańska', '🫐', 'Borówka wysoka', [], [4, 9, 10], 'lipiec – wrzesień', 'Słońce.', 'Kwaśna (pH 4–5): torf, kora.', 'Często, najlepiej deszczówką.', 'Co 1–1,5 m.', 'wrzosy, inne borówki', 'rośliny lubiące wapń', 'Posadź co najmniej dwie odmiany.'],
    ['Jabłoń', '🍎', 'Jabłoń domowa', [], [3, 10, 11], 'sierpień – październik', 'Słońce.', 'Żyzna, przepuszczalna.', 'Młode drzewka w suszy.', 'Zależnie od podkładki 2–6 m.', 'szczypiorek, nasturcja, czosnek', 'orzech włoski', 'Tnij późną zimą. Większość potrzebuje drugiej jabłoni do zapylenia.']
  ];
  ZE.veg = veg;

  ZE.gardenMonths = [
    'Styczeń: zaplanuj grządki, przejrzyj nasiona, zrób próbę kiełkowania. Strząsaj ciężki śnieg z iglaków.',
    'Luty: wysiej na rozsadę seler, pora, wczesną sałatę i paprykę. Tnij drzewa owocowe w dni bez mrozu.',
    'Marzec: siej do gruntu marchew, pietruszkę, groch, bób, rzodkiewkę, szpinak. Pomidory na rozsadę.',
    'Kwiecień: cebula dymka, ziemniaki, buraki. Na rozsadę ogórki, cukinie, dynie. Przerzuć kompost.',
    'Maj: po 15 maja („zimni ogrodnicy”) sadź pomidory, paprykę, ogórki, fasolę, dynie. Ściółkuj.',
    'Czerwiec: piel, podlewaj, uszczykuj pomidory, zbieraj truskawki. Siej fasolkę i koper drugi raz.',
    'Lipiec: zbiory! Siej rzepę i jarmuż, sadź nowe truskawki pod koniec miesiąca. Susz zioła.',
    'Sierpień: siej szpinak, rzodkiewkę, sałatę na jesień. Zbieraj cebulę i czosnek. Zbieraj nasiona.',
    'Wrzesień: zbiory dyni i ziemniaków, poplon (facelia, gorczyca), porządki.',
    'Październik: sadź czosnek ozimy, drzewka i krzewy. Grab liście na kompost i na ściółkę.',
    'Listopad: ostatnie zbiory (por, jarmuż, brukselka), okryj wrażliwe rośliny, spuść wodę z węży.',
    'Grudzień: odpoczynek. Naostrz narzędzia, przeczytaj o nowych odmianach, dokarmiaj ptaki.'
  ];

  /* działy z poradami: [tytuł, [[nagłówek, [punkty]]]] */
  ZE.gardenGuides = [
    ['♻️ Kompostownik', [
      ['Jak zacząć', ['Postaw w półcieniu, bezpośrednio na ziemi (dla dżdżownic).', 'Na dno daj gałązki, żeby był dopływ powietrza.', 'Układaj na przemian „zielone” i „brązowe” – mniej więcej 1 część zielonych na 2–3 brązowe.']],
      ['✅ Zielone (azot)', ['Obierki warzyw i owoców', 'Skoszona trawa cienką warstwą', 'Fusy z kawy i herbaty', 'Młode chwasty bez nasion', 'Pokrzywa']],
      ['✅ Brązowe (węgiel)', ['Suche liście', 'Słoma, siano', 'Trociny z surowego drewna', 'Podarte kartony bez nadruków i taśmy', 'Skorupki jajek (rozgniecione)']],
      ['❌ Nie wrzucaj', ['Mięsa, ryb, nabiału, tłuszczu', 'Chorych roślin i chwastów z nasionami', 'Perzu i powoju z korzeniami', 'Odchodów psa i kota', 'Plastiku, popiołu z węgla']],
      ['Kłopoty', ['Śmierdzi – za mokro: dodaj brązowe i przerzuć.', 'Nic się nie dzieje – za sucho: podlej, dodaj zielone.', 'Muszki – przykryj obierki ziemią lub liśćmi.', 'Gotowy po 6–12 miesiącach: ciemny, pachnie lasem.']]
    ]],
    ['🌍 Ziemia i nawozy', [
      ['Jaką mam ziemię?', ['Ściśnij wilgotną garść: piaszczysta się sypie, gliniasta daje się wałkować, dobra kruszy się na grudki.', 'Kwasowość sprawdzisz tanim kwasomierzem; większość warzyw lubi pH 6–7.', 'Mech, skrzyp i szczaw często zdradzają kwaśną ziemię.']],
      ['Ściółkowanie', ['Słoma, skoszona trawa (podsuszona), liście, kora.', 'Trzyma wilgoć, hamuje chwasty, karmi dżdżownice.']],
      ['Gnojówka z pokrzyw', ['1 kg świeżej pokrzywy (bez nasion) na 10 l wody.', 'Fermentuje ok. 2 tygodnie, mieszaj codziennie.', 'Podlewaj rozcieńczoną 1:10, pod korzeń. Nie pod fasolę, groch i cebulę.']],
      ['Poplony (zielony nawóz)', ['Facelia – pasuje po wszystkim, kochają ją pszczoły.', 'Gorczyca – szybka, ale nie przed kapustą.', 'Łubin i wyka – wzbogacają w azot.']],
      ['Obornik i popiół', ['Świeży obornik tylko jesienią.', 'Popiół drzewny z czystego drewna – potas i wapń, z umiarem; nie pod borówki.']]
    ]],
    ['🔄 Płodozmian (co po czym)', [
      ['Zasada', ['Nie sadź tej samej rodziny w tym samym miejscu przez 3–4 lata.', 'Rok 1 (dużo jedzą): kapusta, dynia, ogórek, seler – na kompost.', 'Rok 2 (średnio): marchew, burak, cebula, sałata, pomidor.', 'Rok 3 (oddają azot): fasola, groch, bób.', 'Potem od nowa.']]
    ]],
    ['🐌 Szkodniki i choroby', [
      ['Ślimaki', ['Zbieraj wieczorem, rozkładaj deski jako pułapki.', 'Bariery z miedzi; jeże i ropuchy to sprzymierzeńcy.']],
      ['Mszyce', ['Spłucz wodą lub opryskaj roztworem szarego mydła (łyżka płatków na litr).', 'Zaproś biedronki: nie pryskaj chemią.']],
      ['Bielinek', ['Siatka od maja, zgniataj żółte jajka pod liśćmi.']],
      ['Zaraza ziemniaczana', ['Pomidory pod daszkiem, nie mocz liści, usuwaj chore – nie na kompost.']],
      ['Mączniak', ['Przewiew, podlewanie rano; pomaga roztwór mleka 1:9 jako zapobieganie.']],
      ['Krety i nornice', ['Kret jest pod częściową ochroną, pomaga siatka pod trawnikiem. Na nornice – siatka wokół korzeni.']],
      ['Rośliny pomocnicy', ['Aksamitka – przeciw nicieniom.', 'Nagietek i nasturcja – przyciągają pożyteczne owady i mszyce na siebie.', 'Lawenda i mięta – mniej mrówek.']]
    ]],
    ['💧 Podlewanie i pielęgnacja', [
      ['Podlewanie', ['Rano, rzadziej a obficie, pod korzeń.', 'Deszczówka jest najlepsza.', 'Test: wsadź palec na 3–4 cm; sucho – podlej.']],
      ['Rozsada', ['Jasny parapet, chłodniej po wschodach, żeby się nie wyciągała.', 'Hartuj przez 7–10 dni przed wysadzeniem.']],
      ['Przymrozki', ['„Zimni ogrodnicy” i „zimna Zośka” to 12–15 maja. Miej w pogotowiu agrowłókninę.']]
    ]]
  ];

  ZE.gardenFacts = [
    'Marchew dawniej bywała fioletowa i żółta. Pomarańczową upowszechnili Holendrzy.',
    'Pomidor botanicznie jest owocem (jagodą).', 'Truskawka to nie jagoda – prawdziwe owoce to te „pesteczki” na wierzchu.',
    'Jedna dżdżownica przerabia w roku sporo ziemi i spulchnia ją lepiej niż łopata.', 'Ogórek to w około 95% woda.',
    'Kapusta, brokuł, kalafior, kalarepa i brukselka to jeden gatunek.', 'Fasola i groch „produkują” nawóz azotowy dzięki bakteriom na korzeniach.',
    'Banan jest botanicznie jagodą, a malina nie.', 'Słonecznik w młodości obraca się za słońcem.', 'Czosnek rozmnaża się z ząbków – prawie nigdy z nasion.',
    'Cebula wyciska łzy, bo po przecięciu uwalnia lotny związek siarki.', 'Dynia to jeden z najdawniej uprawianych owoców Ameryki.',
    'Ziemniak trafił do Polski za czasów Jana III Sobieskiego.', 'Liście rzodkiewki są jadalne.', 'Liście rabarbaru i ziemniaka są trujące.',
    'Pszczoła w jednym locie odwiedza dziesiątki kwiatów.', 'Biedronka potrafi zjeść kilkadziesiąt mszyc dziennie.', 'Pokrzywa to jedna z najlepszych wskazówek żyznej ziemi.',
    'Nagietek zamyka kwiaty przed deszczem.', 'Papryka czerwona to najczęściej dojrzała zielona.', 'Seler naciowy, korzeniowy i liściowy to ten sam gatunek.',
    'Koper włoski hamuje wzrost wielu sąsiadów – lepiej sadzić go osobno.', 'Orzech włoski wydziela juglon, który szkodzi roślinom pod nim.',
    'Jeż w ogrodzie zjada w nocy ślimaki i owady.', 'Mulcz potrafi mocno ograniczyć parowanie wody.', 'Arbuz i ogórek to krewni.',
    'Nasiona pasternaku szybko tracą kiełkowanie – kupuj świeże.', 'Jarmuż po mrozie ma więcej cukru w liściach.',
    'Szpinak wcale nie ma rekordowo dużo żelaza – to stary mit.', 'W jednej łyżce zdrowej ziemi żyją miliardy mikroorganizmów.',
    'Kukurydza ma na kolbie zwykle parzystą liczbę rzędów.', 'Truskawkę ściółkuje się słomą – stąd angielska nazwa „strawberry” bywa z nią kojarzona.',
    'Pietruszka potrzebuje cierpliwości: kiełkuje nawet miesiąc.', 'Skoszona trawa zostawiona na trawniku oddaje mu azot.',
    'Sadzonki pomidora położone ukośnie puszczają korzenie wzdłuż łodygi.'
  ];
  ZE.gardenTips = [
    'Opisz rzędy patyczkami – po tygodniu nie pamięta się, co gdzie.', 'Siej po trochu co 2 tygodnie, zamiast wszystkiego naraz.', 'Zapisuj, co gdzie rosło – przyda się za rok.',
    'Podlewaj rano, liście zdążą obeschnąć.', 'Nie przekopuj za głęboko – życie w ziemi ma swoje piętra.', 'Zostaw kawałek ogrodu „na dziko” dla zapylaczy.',
    'Zbierz deszczówkę do beczki (i przykryj ją).', 'Chwasty wyrywaj po deszczu – wychodzą z korzeniem.', 'Czyste narzędzia to mniej chorób.',
    'Zacznij od małej grządki – łatwiej ją kochać.', 'Posadź kwiaty między warzywami: ładniej i zdrowiej.', 'Ostatnie owoce zostaw ptakom.',
    'Rozsadę hartuj, zanim wyjdzie na stałe.', 'Naostrz sekator – równe cięcie szybciej się goi.', 'Zanim kupisz nasiona, przejrzyj zapasy.',
    'Ściółka zamiast pielenia: mniej pracy, więcej kawy.', 'Uklęknij na macie, oszczędzaj kolana i plecy.', 'Po pracy w ogrodzie obejrzyj skórę – kleszcze.',
    'Rękawice i krem z filtrem to też narzędzia ogrodnika.'
  ];
})();
