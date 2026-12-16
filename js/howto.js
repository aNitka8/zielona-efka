/* „Krok po kroku”: co dokładnie robić w każdym ćwiczeniu. Te zdania czyta głos i widać je na karcie. */
(function () {
  var SETUP = {
    T: 'Stań prosto, stopy na szerokość bioder, ramiona luźno.',
    L: 'Połóż się wygodnie na plecach.',
    B: 'Połóż się na brzuchu, czoło blisko maty.',
    F: 'Uklęknij na macie i oprzyj się na dłoniach. Dłonie pod barkami, kolana pod biodrami.',
    D: 'Połóż się na brzuchu i oprzyj na przedramionach, łokcie pod barkami.',
    O: 'Połóż się na boku i oprzyj na przedramieniu, łokieć pod barkiem.',
    C: 'Usiądź na stabilnym krześle, plecy proste, stopy płasko na podłodze.',
    S: 'Usiądź wygodnie bliżej brzegu kanapy, plecy proste.',
    P: 'Usiądź na macie, wydłuż plecy.',
    W: 'Stań przy ścianie, tak żeby móc się jej przytrzymać.',
    K: 'Stań przy stabilnym blacie.'
  };
  /* gdy miejsce ćwiczenia nie mówi samo, jak się ustawić */
  var WHO = {
    L: ['Marsz w mostku', 'Martwy robak', 'Lekkie brzuszki', 'Wyciskanie leżąc na podłodze', 'Rozpiętki leżąc', 'Przenoszenie ciężaru za głowę', 'Odwodzenie kolan z gumą', 'Rowerek leżąc', 'Unoszenie nóg zgiętych', 'Mostek biodrowy z ciężarem'],
    B: ['Superman leżąc'],
    F: ['Ptak i pies', 'Pompki na kolanach', 'Plecy jak kot'],
    D: ['Deska', 'Deska na kolanach'],
    O: ['Deska boczna na kolanach'],
    C: ['Marsz na siedząco', 'Wyciskanie nad głowę siedząc', 'Ściskanie piłeczki', 'Skłony boczne z ciężarem', 'Skręty tułowia siedząc z ciężarem'],
    S: ['Wyprost kolana z obciążnikiem', 'Tył uda na krześle'],
    P: ['Wiosłowanie gumą'],
    W: ['Noga w bok', 'Noga w tył', 'Odwodzenie nogi z obciążnikiem', 'Stanie jak bocian', 'Noga w tył na równowagę', 'Deska przy ścianie', 'Uda z przodu'],
    K: ['Pompki przy blacie', 'Wiosłowanie jedną ręką', 'Na palce, gdy woda się gotuje']
  };
  var PLACE = { 'W łóżku': 'L', 'Na kanapie': 'S', 'Na krześle': 'C', 'Przy ścianie': 'W' };
  /* joga: osobno rozpisane ruchy, po kolei */
  var YOGA = {
    'Kot i krowa': ['Uklęknij na macie i oprzyj się na dłoniach. Dłonie pod barkami, kolana pod biodrami.', 'Z wdechem lekko opuść brzuch w dół i spójrz przed siebie.', 'Z wydechem zaokrąglij plecy jak kot i opuść głowę.', 'Powtarzaj powoli, w rytmie swojego oddechu.'],
    'Pozycja dziecka': ['Uklęknij i usiądź na piętach.', 'Powoli pochyl się do przodu i oprzyj czoło o matę lub poduszkę.', 'Ręce połóż przed sobą albo wzdłuż ciała.', 'Zostań tak i oddychaj w plecy.'],
    'Kaktus': ['Usiądź prosto na krześle, stopy na podłodze.', 'Unieś ramiona na boki do wysokości barków.', 'Zegnij łokcie tak, żeby dłonie patrzyły w górę, jak ramiona kaktusa.', 'Delikatnie ściągnij łopatki i otwórz klatkę piersiową.'],
    'Góra': ['Stań stabilnie, stopy na szerokość bioder.', 'Rozłóż ciężar równo na obie stopy.', 'Wydłuż kręgosłup, jakby nitka ciągnęła czubek głowy w górę.', 'Ramiona luźno, barki w dół.'],
    'Drzewo przy ścianie': ['Stań bokiem do ściany i oprzyj o nią dłoń.', 'Przenieś ciężar na nogę bliżej ściany.', 'Drugą stopę oprzyj o łydkę, nigdy o kolano.', 'Patrz w jeden punkt. Potem zmień stronę.'],
    'Skręt na krześle': ['Usiądź bokiem lub prosto na krześle, plecy proste.', 'Z wdechem wydłuż się w górę.', 'Z wydechem obróć tułów w bok i przytrzymaj się oparcia.', 'Wróć do środka i zrób to samo w drugą stronę.'],
    'Skłon na krześle': ['Usiądź na krześle, stopy szeroko na podłodze.', 'Z wydechem pochyl się powoli nad udami.', 'Ręce i głowa zwisają luźno.', 'Wstawaj wolno, głowa na samym końcu.'],
    'Ręce orła': ['Usiądź prosto.', 'Skrzyżuj ramiona przed sobą, jakbyś chciała się przytulić.', 'Lekko unieś łokcie i poczuj, jak rozciągają się plecy.', 'Po chwili skrzyżuj ramiona odwrotnie.'],
    'Leniwy pies przy blacie': ['Stań przodem do stabilnego blatu i oprzyj na nim dłonie.', 'Zrób kilka kroków w tył.', 'Pochyl się, aż plecy i ręce utworzą długą linię.', 'Kolana miękkie, głowa między ramionami.'],
    'Motyl': ['Usiądź na macie.', 'Złącz podeszwy stóp i pozwól kolanom opaść na boki.', 'Pod kolana podłóż poduszki.', 'Siedź prosto i oddychaj. Nie dociskaj kolan na siłę.'],
    'Skręt leżąc': ['Połóż się na plecach, ręce szeroko na boki.', 'Zegnij kolana.', 'Z wydechem opuść oba kolana na jedną stronę.', 'Po chwili wróć i opuść je na drugą stronę.'],
    'Nogi na ścianie': ['Nie rób tego przy jaskrze, wysokim ciśnieniu i w późnej ciąży.', 'Usiądź bokiem tuż przy ścianie.', 'Połóż się na plecach i oprzyj nogi o ścianę.', 'Ręce luźno na bokach. Odpoczywaj i oddychaj.'],
    'Szczęśliwe dziecko': ['Połóż się na plecach.', 'Przyciągnij zgięte kolana na boki, w stronę pach.', 'Chwyć dłońmi uda.', 'Kołysz się łagodnie na boki.'],
    'Oddech 4 i 6': ['Usiądź wygodnie, ramiona luźno.', 'Weź wdech nosem i policz do czterech.', 'Zrób długi wydech i policz do sześciu.', 'Powtarzaj spokojnie, bez wysiłku.'],
    'Leżenie do woli (savasana)': ['Połóż się wygodnie na plecach i przykryj kocem.', 'Ręce trochę od ciała, dłonie otwarte.', 'Zamknij oczy i rozluźnij twarz, barki, brzuch i nogi.', 'Nic nie rób. Po prostu odpoczywaj.'],
    'Powitanie dnia': ['Stań prosto, stopy na szerokość bioder.', 'Z wdechem unieś ręce bokami w górę.', 'Z wydechem powoli je opuść.', 'Powtarzaj i uśmiechnij się do nowego dnia.'],
    'Półksiężyc na stojąco': ['Stań prosto, stopy blisko siebie.', 'Unieś ręce nad głowę i spleć dłonie.', 'Z wydechem delikatnie wygnij się w bok.', 'Wróć z wdechem i wygnij się w drugą stronę.'],
    'Krokodyl': ['Połóż się na plecach, ręce na boki.', 'Zegnij kolana, stopy na macie.', 'Opuść kolana na jedną stronę, a głowę obróć w drugą.', 'Po chwili zmień strony.'],
    'Wojownik I': ['Stań prosto i zrób duży krok w przód.', 'Ugnij przednie kolano, tylna noga prosta.', 'Unieś obie ręce w górę.', 'Oddychaj, a potem zmień nogę.'],
    'Wojownik II': ['Stań w szerokim rozkroku.', 'Obróć jedną stopę w bok i ugnij to kolano.', 'Rozłóż ręce na boki na wysokości barków.', 'Patrz nad przednią dłonią. Potem druga strona.'],
    'Bogini': ['Stań w szerokim rozkroku, palce stóp na zewnątrz.', 'Ugnij kolana i lekko przysiądź.', 'Zegnij łokcie, dłonie w górę, jak świecznik.', 'Plecy proste, oddychaj.'],
    'Trójkąt': ['Stań w szerokim rozkroku.', 'Rozłóż ręce na boki.', 'Skłoń się w bok i oprzyj dłoń o łydkę.', 'Drugą rękę unieś w górę. Potem zmień stronę.'],
    'Krzesło (joga)': ['Stań prosto, stopy blisko siebie.', 'Ugnij kolana, jakbyś siadała na krześle.', 'Unieś ręce w przód i w górę.', 'Ciężar na piętach, oddychaj.'],
    'Drzewo': ['Stań prosto i przenieś ciężar na jedną nogę.', 'Drugą stopę oprzyj o łydkę lub udo, nie o kolano.', 'Złącz dłonie i unieś je nad głowę.', 'Patrz w jeden punkt. Potem zmień nogę.'],
    'Deska boczna': ['Połóż się na boku i oprzyj na przedramieniu, łokieć pod barkiem.', 'Unieś biodra od maty.', 'Drugą rękę wyciągnij w górę.', 'Oddychaj, a potem zmień stronę. Możesz oprzeć kolana.'],
    'Łódka': ['Usiądź na macie, kolana zgięte.', 'Delikatnie odchyl się do tyłu, plecy proste.', 'Unieś stopy nad podłogę i wyciągnij ręce przed siebie.', 'Brzuch napięty, oddychaj.'],
    'Pies z głową w dół': ['Zacznij na czworakach.', 'Podwiń palce stóp i unieś biodra wysoko.', 'Ciało tworzy odwróconą literę V.', 'Kolana mogą być miękkie, głowa luźno.'],
    'Kobra': ['Połóż się na brzuchu, dłonie pod barkami.', 'Łokcie trzymaj przy ciele.', 'Z wdechem unieś klatkę piersiową.', 'Nie przeginaj się na siłę. Z wydechem opuść.'],
    'Skłon w staniu': ['Stań prosto, kolana miękkie.', 'Z wydechem pochyl się powoli w dół.', 'Ręce i głowa zwisają luźno.', 'Wstawaj bardzo wolno, krąg po kręgu.'],
    'Gołąb': ['Zacznij na czworakach.', 'Przesuń jedno kolano do przodu, za dłoń.', 'Drugą nogę wyprostuj z tyłu.', 'Pochyl się tyle, ile wygodnie. Potem druga strona.'],
    'Most': ['Połóż się na plecach, stopy blisko bioder.', 'Ręce wzdłuż ciała.', 'Z wydechem unieś biodra w górę.', 'Oddychaj, a potem powoli opuść plecy.'],
    'Skłon siedząc': ['Usiądź na macie z nogami prostymi.', 'Z wdechem wydłuż plecy.', 'Z wydechem pochyl się w stronę stóp.', 'Tylko tyle, ile wygodnie.']
  };
  function pos(m) { for (var k in WHO) if (WHO[k].indexOf(m[2]) >= 0) return k; return PLACE[m[0]] || 'T'; }
  ZE.steps = function (m) {
    if (m[5]) return m[5].concat('Jeśli coś zaboli, po prostu przestań.');
    if (YOGA[m[2]]) return YOGA[m[2]].concat('Jeśli coś zaboli, po prostu przestań.');
    var d = ZE.drawings[m[2]] || ZE.drawings[(ZE.alias || {})[m[2]]], weights = d && /weights|bottles/.test(d[0]);
    var out = [];
    if (!/^(Stań|Połóż|Usiądź|Uklęknij)/.test(m[3])) out.push(SETUP[pos(m)]);
    if (/weights/.test(d ? d[0] : '')) out.push('Weź lekkie ciężarki albo dwie butelki wody.');
    out = out.concat(m[3].replace(/(\d)–(\d)/g, 'od $1 do $2').match(/[^.!?]+[.!?]*/g).map(function (s) { return s.trim(); }).filter(Boolean));
    if (weights || !/oddech|oddych/i.test(m[3])) out.push(weights ? 'Przy wysiłku zrób wydech, przy powrocie wdech.' : 'Ruszaj się spokojnie i nie wstrzymuj oddechu.');
    return out;
  };
})();
