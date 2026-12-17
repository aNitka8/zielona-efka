(function () {
  var KEY = 'zef-v1', S = { mine: [], mode: 'light', key: '' };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); for (var k in saved) S[k] = saved[k]; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { toast('Brak miejsca w telefonie – nie zapisano'); return false; } }
  var app = document.getElementById('app');
  function h(tag, attrs) {
    var el = document.createElement(tag), a = attrs || {};
    Object.keys(a).forEach(function (n) { if (n.slice(0, 2) === 'on') el[n] = a[n]; else if (a[n] !== null && a[n] !== undefined && a[n] !== false) el.setAttribute(n === 'cls' ? 'class' : n, a[n]); });
    [].slice.call(arguments, 2).forEach(function add(c) { if (c === null || c === undefined || c === false) return; if (Array.isArray(c)) c.forEach(add); else el.appendChild(c.nodeType ? c : document.createTextNode(String(c))); });
    return el;
  }
  function put() { app.innerHTML = ''; [].slice.call(arguments).forEach(function add(n) { if (Array.isArray(n)) n.forEach(add); else if (n) app.appendChild(n); }); }
  var tt;
  function toast(m) { var t = document.getElementById('toast'); t.textContent = m; t.className = 'on'; clearTimeout(tt); tt = setTimeout(function () { t.className = ''; }, 3000); }
  function plain(s) { return String(s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function item(href, pic, title, sub) {
    return h('div', { cls: 'card' }, h('a', { cls: 'item', href: href }, /^(https|data|img)/.test(pic) ? h('img', { src: pic, alt: '' }) : h('span', { cls: 'ico' }, pic), h('span', {}, h('b', {}, title), h('small', {}, sub))));
  }
  function mic(input, after) {
    var R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
    var b = h('button', { cls: 'btn', type: 'button', 'aria-label': 'Powiedz' }, '🎤');
    b.onclick = function () {
      var r = new R(); r.lang = 'pl-PL'; b.classList.add('on');
      r.onresult = function (e) { input.value = e.results[0][0].transcript.replace(/[.!?]$/, ''); if (after) after(); };
      r.onerror = function () { toast('Mikrofon nie zadziałał'); };
      r.onend = function () { b.classList.remove('on'); };
      try { r.start(); } catch (e) { b.classList.remove('on'); }
    };
    return b;
  }
  function get(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  var INAT = 'https://api.inaturalist.org/v1/';

  function img(latin) { var p = (ZE.photos || {})[latin]; return p ? 'img/' + p[0] : null; }
  function figure(latin, alt) {
    var p = (ZE.photos || {})[latin]; if (!p) return null;
    return h('figure', {}, h('img', { cls: 'big', src: 'img/' + p[0], alt: alt }), h('figcaption', { cls: 'muted' }, 'Zdjęcie: ' + p[1] + ', iNaturalist'));
  }
  /* opis z Wikipedii zapisany w apce */
  function about(latin) {
    var w = (ZE.info || {})[latin]; if (!w) return null;
    return h('div', { cls: 'card' }, h('h2', {}, '📖 Więcej o gatunku'),
      w[1].map(function (s, i) { return i ? h('details', {}, h('summary', {}, s[0] || 'Dalej'), h('p', {}, s[1])) : h('p', {}, s[1]); }),
      h('p', { cls: 'muted' }, 'Źródło: ', h('a', { href: 'https://pl.wikipedia.org/?curid=' + w[0], target: '_blank', rel: 'noopener' }, 'Wikipedia – ' + w[2]), ' (CC BY-SA 4.0), skrócone'));
  }
  function grow(p) {
    var e = (ZE.extra || {})[p[1]], k = p[2] === 'k';
    var food = /Dionaea|Nepenthes/.test(p[1]) ? 'Nie nawoź – nawóz jej szkodzi.' : p[1] === 'Lithops' ? 'Prawie nie nawoź.' : p[1] === 'Phalaenopsis' ? 'Słaby nawóz do storczyków co 2–3 tygodnie.' : k ? 'Nawóz do kaktusów co ok. 4 tygodnie od kwietnia do sierpnia.' : 'Nawóz co ok. 2 tygodnie wiosną i latem, zimą wcale.';
    var rows = [['🌍 Skąd pochodzi', e && e[0]], ['🌡️ Temperatura', e && e[1]], ['🪨 Ziemia', e && e[2]], ['✂️ Rozmnażanie', e && e[3]], ['🧪 Nawożenie', food], ['🪴 Przesadzanie', k ? 'Co 2–3 lata, wiosną, do niewiele większej doniczki.' : 'Co 1–2 lata, gdy korzenie wychodzą otworem w dnie.']];
    return h('div', { cls: 'card' }, h('h2', {}, 'Uprawa'), rows.filter(function (r) { return r[1]; }).map(function (r) { return h('p', {}, h('b', {}, r[0] + ': '), r[1]); }));
  }
  function factCard() {
    var i = Math.floor(Date.now() / 86400000) % ZE.facts.length, t = h('span', {}, ZE.facts[i]);
    return h('div', { cls: 'card' }, h('b', {}, '💡 Czy wiesz, że… '), t, h('div', {}, h('button', { cls: 'btn ghost', onclick: function () { i = (i + 1) % ZE.facts.length; t.textContent = ZE.facts[i]; } }, 'Jeszcze jedną')));
  }

  function goodToKnow() {
    return h('details', { cls: 'card know' }, h('summary', {}, '💡 Dobrze wiedzieć'),
      h('p', {}, h('b', {}, '🌿 Rośliny i zwierzaki. '), 'Niektóre rośliny domowe szkodzą kotom i psom, na przykład lilia (dla kota bardzo groźna), difenbachia, gwiazda betlejemska i jemioła. Gdy pupil coś zje, od razu zadzwoń do weterynarza.'),
      h('p', {}, h('b', {}, '🍄 Grzyby i zioła. '), 'Zdjęcie ani apka nie dają pewności. Nie jedz niczego, czego nie znasz na 100%. Grzyby pokaż grzyboznawcy w sanepidzie. Zioła potrafią kłócić się z lekami, więc zapytaj lekarza lub farmaceutę.'),
      h('p', {}, h('b', {}, '🧘 Ćwiczenia i joga. '), 'Ruszaj się łagodnie, bez bólu. Przy chorobach serca, ciśnienia, stawów, kręgosłupa lub po operacji najpierw porozmawiaj z lekarzem. Ból w klatce, duszność albo zawroty głowy to znak, żeby przerwać.'),
      h('p', {}, h('b', {}, '🆘 Nagły wypadek. '), 'Zatrucie, silny ból lub kłopoty z oddychaniem: dzwoń pod 112.'),
      h('p', {}, h('b', {}, '📱 W telefonie. '), 'W menu przeglądarki wybierz „Dodaj do ekranu głównego”, a apka będzie jak zwykła aplikacja. Twoje rośliny i zestawy zapisują się tylko na tym urządzeniu. Rozpoznawanie ze zdjęcia wymaga internetu i wysyła zdjęcie do serwisu Pl@ntNet.'),
      h('p', {}, h('b', {}, '📚 Skąd wiedza. '), 'Opisy i zdjęcia pochodzą m.in. z Wikipedii i iNaturalist, rozpoznawanie z Pl@ntNet. Porady to ogólna wiedza, nie sprawdzał ich specjalista, więc traktuj je jak życzliwą podpowiedź.'));
  }
  /* instalacja na telefonie: przycisk znika, gdy apka jest już otwarta z ikonki */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  function installCard() {
    if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) return null;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return h('details', { cls: 'card know' }, h('summary', {}, '📲 Zainstaluj apkę na telefonie'),
      h('p', {}, ios ? 'Otwórz tę stronę w Safari, kliknij „Udostępnij” (kwadrat ze strzałką), potem „Do ekranu początkowego”.' : 'Kliknij przycisk poniżej. Gdyby nic się nie stało, w menu przeglądarki (⋮) wybierz „Dodaj do ekranu głównego” albo „Zainstaluj aplikację”.'),
      ios ? null : h('button', { cls: 'btn block', onclick: function () { if (deferred) { deferred.prompt(); deferred = null; } else toast('Użyj menu przeglądarki ⋮ → Dodaj do ekranu głównego'); } }, 'Dodaj na ekran główny'));
  }
  /* ===== Dziennik i przypomnienie (js/diary.js) ===== */
  function ui() { return { h: h, put: put, toast: toast, mic: mic, S: S, save: save }; }
  function diary() { ZE.diary(ui(), 0); }
  function remind() { ZE.remind(ui()); }

  /* ===== Start ===== */
  function todayCard() {
    var t = ZE.today(new Date());
    return h('details', { cls: 'today' },
      h('summary', {}, h('small', {}, t.date.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' })), t.names.length ? h('span', {}, '🎉 ' + t.names[0]) : null, h('em', {}, 'więcej ▾')),
      t.names.length > 1 ? h('p', {}, '🎉 ' + t.names.slice(1, 3).join(' · ')) : null,
      t.saints ? h('p', {}, '🎂 Imieniny: ' + t.saints) : null,
      h('p', { cls: 'proverb' }, '„' + t.proverb + '”'),
      h('p', {}, h('b', {}, 'Porada dnia: '), t.tip));
  }
  function home() {
    var q = h('input', { cls: 'inp', type: 'search', placeholder: 'Roślina lub zwierzątko…' });
    function go() { if (q.value.trim()) location.hash = '#/search/' + encodeURIComponent(q.value.trim()); }
    q.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    var thirsty = S.mine.filter(function (p) { return due(p) <= 0; });
    put(h('h1', {}, 'Czym zajmuje się dziś Efcia? 🌿'), todayCard(), ZE.remindCard(ui()), h('div', { cls: 'row' }, q, mic(q, go), h('button', { cls: 'btn', 'aria-label': 'Szukaj', onclick: go }, '🔎')),
      thirsty.length ? item('#/mine', '💧', 'Czas podlać: ' + thirsty.length, thirsty.map(function (p) { return p.name; }).join(', ')) : null,
      h('div', { cls: 'tiles' }, [['#/scan', '📷', 'Co to jest?'], ['#/doctor', '🩺', 'Doktor roślin'], ['#/mine', '🌺', 'Moje rośliny'], ['#/diary', '📔', 'Dziennik'], ['#/remind', '⏰', 'Przypomnienie'], ['#/plants/k', '🌵', 'Kaktusy'], ['#/plants/d', '🌱', 'Doniczkowe'], ['#/herbs', '🌿', 'Zioła'], ['#/vinegar', '🍶', 'Octy'], ['#/nature/animals', '🐾', 'Zwierzątka'], ['#/nature/wild', '🌳', 'Przyroda'], ['#/mushrooms', '🍄', 'Grzyby'], ['#/birds', '🐦', 'Ptaki'], ['#/garden', '🥕', 'Mój ogródek'], ['#/photos', '📸', 'Moje zdjęcia']].map(function (t) { return h('a', { href: t[0] }, h('span', {}, t[1]), t[2]); })),
      h('div', { cls: 'duo' }, [['#/moves', 'Butelki nad głowę', 1, 'Ćwiczenia dla lenia'], ['#/yoga', 'Drzewo', 2, 'Joga dla Boga']].map(function (t) { var pic = h('span', {}); pic.innerHTML = ZE.icon(t[1], t[2]); return h('a', { href: t[0] }, pic, t[3]); })),
      factCard(),
      h('div', { cls: 'card' }, h('b', {}, '📅 W tym miesiącu: '), ZE.months[new Date().getMonth()]),
      installCard(),
      goodToKnow(),
      h('p', { cls: 'sign' }, 'stworzone przez: aNitka ;)'));
  }

  /* ===== Szukanie w encyklopedii przyrody ===== */
  function search(q) {
    var inp = h('input', { cls: 'inp', type: 'search', placeholder: 'Nazwa po polsku lub po łacinie', value: q || '' }), box = h('div', {}), n = 0;
    function go() {
      var t = inp.value.trim(), my = ++n; if (!t) return;
      box.textContent = 'Szukam…';
      get(INAT + 'taxa/autocomplete?per_page=20&locale=pl&preferred_place_id=7800&q=' + encodeURIComponent(t)).then(function (d) {
        if (my !== n) return; box.textContent = '';
        if (!d.results.length) box.textContent = 'Nic nie znalazłam. Spróbuj krótszej nazwy albo łacińskiej.';
        d.results.forEach(function (r) { box.appendChild(item('#/taxon/' + r.id, r.default_photo ? r.default_photo.square_url : '🍃', r.preferred_common_name || r.name, r.name)); });
      }).catch(function () { if (my === n) box.textContent = 'Do szukania potrzebny jest internet. Spróbuj za chwilę.'; });
    }
    inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    put(h('h1', {}, 'Szukaj'), h('p', { cls: 'muted' }, 'Rośliny, zwierzęta, grzyby – cała przyroda.'), h('div', { cls: 'row' }, inp, mic(inp, go), h('button', { cls: 'btn', 'aria-label': 'Szukaj', onclick: go }, '🔎')), box);
    if (q) go();
  }
  function taxon(id) {
    var here = location.hash; put(h('p', {}, 'Wczytuję…'));
    get(INAT + 'taxa/' + encodeURIComponent(id) + '?locale=pl&preferred_place_id=7800').then(function (d) {
      if (location.hash !== here) return;
      var t = d.results[0], name = t.preferred_common_name || t.name, about = h('div', { cls: 'card' }, 'Szukam opisu…'), ph = t.default_photo;
      put(h('a', { href: '#/search', onclick: function (e) { e.preventDefault(); history.back(); } }, '← Wróć'), h('h1', {}, name), h('p', { cls: 'muted' }, h('i', {}, t.name)),
        ph ? h('img', { cls: 'big', src: ph.medium_url, alt: name }) : null, ph ? h('p', { cls: 'muted' }, 'Zdjęcie: ' + ph.attribution) : null,
        h('div', { cls: 'card' }, h('b', {}, 'Rodzina i grupy: '), (t.ancestors || []).filter(function (a) { return /^(kingdom|class|order|family)$/.test(a.rank); }).map(function (a) { return a.preferred_common_name || a.name; }).join(' › '),
          t.conservation_status ? h('p', {}, h('b', {}, 'Status ochrony: '), String(t.conservation_status.status_name || t.conservation_status.status).replace(/_/g, ' ')) : null),
        about,
        h('div', { cls: 'card warn' }, 'Nie jedz niczego tylko na podstawie zdjęcia lub rozpoznania w apce – są bardzo podobne gatunki, także trujące.'),
        h('a', { cls: 'btn ghost', href: 'https://www.google.com/search?q=' + encodeURIComponent(name + ' ' + t.name), target: '_blank', rel: 'noopener' }, 'Więcej w Google'));
      wiki(t.name).catch(function () { return wiki(name); }).then(function (w) {
        about.textContent = '';
        w.extract.split(/\n(?===)/).forEach(function (part, i) {
          var m = part.match(/^==+\s*(.*?)\s*==+\s*([\s\S]*)$/), title = m ? m[1] : '', body = (m ? m[2] : part).trim();
          if (!body || /Przypisy|Zobacz też|Linki|Bibliografia|Uwagi/.test(title)) return;
          about.appendChild(i ? h('details', {}, h('summary', {}, title), h('p', {}, body)) : h('p', {}, body));
        });
        about.appendChild(h('p', { cls: 'muted' }, 'Źródło: ', h('a', { href: 'https://pl.wikipedia.org/?curid=' + w.pageid, target: '_blank', rel: 'noopener' }, 'Wikipedia'), ' (CC BY-SA 4.0)'));
      }).catch(function () {
        about.textContent = 'Nie mam polskiego opisu tego gatunku. ';
        if (t.wikipedia_url) about.appendChild(h('a', { href: t.wikipedia_url, target: '_blank', rel: 'noopener' }, 'Opis po angielsku'));
      });
    }).catch(function () { if (location.hash === here) put(h('p', {}, 'Nie udało się wczytać. Sprawdź internet.')); });
  }
  function wiki(title) {
    return get('https://pl.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=extracts&explaintext=1&titles=' + encodeURIComponent(title)).then(function (d) {
      var p = d.query.pages[Object.keys(d.query.pages)[0]]; if (!p.extract) throw new Error('brak'); return p;
    });
  }

  /* ===== Zdjęcie ===== */
  function loadPhoto(file, max) {
    return new Promise(function (ok, no) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () { var k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c); };
      img.onerror = no; img.src = u;
    });
  }
  function picker(on, max) {
    function one(label, cam) {
      var i = h('input', { type: 'file', accept: 'image/*', capture: cam ? 'environment' : null, hidden: 'hidden' });
      i.onchange = function () { if (i.files[0]) loadPhoto(i.files[0], max).then(on).catch(function () { toast('Nie umiem otworzyć tego zdjęcia'); }); };
      return [i, h('button', { cls: 'btn block' + (cam ? '' : ' ghost'), onclick: function () { i.value = ''; i.click(); } }, label)];
    }
    return h('div', {}, one('📷 Zrób zdjęcie', true), one('🖼️ Wybierz z galerii', false));
  }
  function script(src) { return new Promise(function (ok, no) { if (document.querySelector('script[data-ok][src="' + src + '"]')) return ok(); var s = document.createElement('script'); s.src = src; s.onload = function () { s.setAttribute('data-ok', '1'); ok(); }; s.onerror = function () { s.remove(); no(); }; document.head.appendChild(s); }); }
  var model = null;
  function animals(canvas, out) {
    out.textContent = 'Oglądam zdjęcie… (za pierwszym razem dłużej)';
    script('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js').then(function () { return script('https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js'); })
      .then(function () { model = model || window.mobilenet.load({ version: 2, alpha: 1.0 }); return model; })
      .then(function (m) { return m.classify(canvas, 3); })
      .then(function (res) {
        out.textContent = '';
        out.appendChild(h('p', {}, h('b', {}, 'To może być'), ' (nazwy po angielsku – dotknij, żeby zobaczyć po polsku):'));
        res.forEach(function (r) {
          var en = r.className.split(',')[0];
          out.appendChild(h('button', { cls: 'btn ghost block', onclick: function () {
            get(INAT + 'taxa?per_page=1&q=' + encodeURIComponent(en)).then(function (d) { location.hash = d.results[0] ? '#/taxon/' + d.results[0].id : '#/search/' + encodeURIComponent(en); }).catch(function () { toast('Brak internetu'); });
          } }, en + ' – ' + Math.round(r.probability * 100) + '%'));
        });
      }).catch(function () { model = null; out.textContent = 'Nie udało się uruchomić rozpoznawania. Sprawdź internet.'; });
  }
  /* adres pośrednika (folder posrednik/) – dzięki niemu nikt nie musi wpisywać klucza; klucz trzyma Cloudflare, nie ma go w apce */
  var PROXY = 'https://swiat-efki-zdjecia.aanita.workers.dev';
  function canRecognise() { return !!(S.key || PROXY); }
  /* własny klucz z Ustawień ma pierwszeństwo */
  function pnUrl(kind, query) { return S.key ? 'https://my-api.plantnet.org/v2/' + query + '&api-key=' + encodeURIComponent(S.key) : PROXY + '/' + kind; }
  function plantnet(canvas, out) {
    if (!canRecognise()) { out.textContent = ''; out.appendChild(h('div', { cls: 'card warn' }, 'Rozpoznawanie roślin wymaga darmowego klucza Pl@ntNet. Wpisz go w ', h('a', { href: '#/settings' }, 'Ustawieniach'), '.')); return; }
    out.textContent = 'Pytam Pl@ntNet…';
    canvas.toBlob(function (blob) {
      var f = new FormData(); f.append('organs', 'auto'); f.append('images', blob, 'foto.jpg');
      fetch(pnUrl('identify', 'identify/all?lang=pl&nb-results=5'), { method: 'POST', body: f })
        .then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (d) {
          out.textContent = '';
          d.results.slice(0, 5).forEach(function (r) { var s = r.species, latin = s.scientificNameWithoutAuthor; out.appendChild(item('#/search/' + encodeURIComponent(latin), '🌿', (s.commonNames || [])[0] || latin, latin + ' – ' + Math.round(r.score * 100) + '%')); });
        }).catch(function (s) { out.textContent = s === 404 ? 'Nie rozpoznaję rośliny. Sfotografuj z bliska liść albo kwiat.' : s === 401 || s === 403 ? 'Klucz Pl@ntNet nie działa – sprawdź go w Ustawieniach.' : s === 429 ? 'Dzisiejszy darmowy limit się skończył.' : 'Nie udało się połączyć z Pl@ntNet (internet albo ustawienia klucza).'; });
    }, 'image/jpeg', 0.9);
  }
  function scan() {
    var photo = null, view = h('div', {}), out = h('div', {});
    function need(fn) { return function () { if (!photo) return toast('Najpierw dodaj zdjęcie'); fn(photo, out); }; }
    put(h('h1', {}, 'Co to jest?'), picker(function (c) { photo = c; view.innerHTML = ''; view.appendChild(h('img', { cls: 'big', src: c.toDataURL('image/jpeg', 0.85), alt: 'Twoje zdjęcie' })); out.textContent = 'Teraz wybierz: roślina czy zwierzątko?'; }, 1000), view,
      h('div', { cls: 'row' }, h('button', { cls: 'btn', onclick: need(plantnet) }, '🌿 To roślina'), h('button', { cls: 'btn', onclick: need(animals) }, '🐾 To zwierzątko')), out,
      h('p', { cls: 'muted' }, 'Zdjęcie z internetu: zapisz je w telefonie i wybierz z galerii. Rozpoznanie bywa błędne. ', h('a', { href: '#/settings' }, 'Ustawienia')));
  }
  function settings() {
    var inp = h('input', { cls: 'inp', value: S.key, placeholder: 'Klucz Pl@ntNet', autocomplete: 'off' });
    put(h('h1', {}, 'Ustawienia'), h('div', { cls: 'card' }, h('h2', {}, 'Rozpoznawanie roślin'),
      PROXY ? h('p', {}, h('b', {}, '✅ Działa od razu, nic nie musisz wpisywać. '), 'Własny klucz poniżej jest tylko dla chętnych.') : null,
      h('ol', {}, h('li', {}, 'Załóż darmowe konto na ', h('a', { href: 'https://my.plantnet.org/', target: '_blank', rel: 'noopener' }, 'my.plantnet.org'), '.'), h('li', {}, 'W ustawieniach klucza zaznacz „expose my API key” i dopisz domenę ' + location.origin), h('li', {}, 'Skopiuj klucz i wklej tutaj.')),
      inp, h('button', { cls: 'btn block', onclick: function () { S.key = inp.value.trim(); if (save()) toast('Zapisano'); } }, 'Zapisz klucz'),
      h('p', { cls: 'muted' }, 'Klucz zostaje tylko w tym telefonie. Zdjęcie rośliny jest wysyłane do Pl@ntNet (w Doktorze także do Cloudflare). Zwierzątka apka rozpoznaje sama w telefonie.')));
  }
  /* choroby ze zdjęcia: Pl@ntNet (darmowy klucz), a bez klucza – wyszukanie zdjęciem w Google */
  function diseases(canvas, out) {
    if (!canRecognise()) { out.innerHTML = ''; out.appendChild(h('div', { cls: 'card warn' }, 'Żeby apka sama rozpoznawała chorobę ze zdjęcia, potrzebny jest darmowy klucz Pl@ntNet – raz wpisany w ', h('a', { href: '#/settings' }, 'Ustawieniach'), '. Bez niego użyj przycisku „Wyszukaj to zdjęcie w internecie”.')); return; }
    out.textContent = 'Sprawdzam zdjęcie w internecie…';
    canvas.toBlob(function (blob) {
      var f = new FormData(); f.append('organs', 'auto'); f.append('images', blob, 'foto.jpg');
      fetch(pnUrl('diseases', 'diseases/identify?lang=pl&nb-results=4&include-related-images=true'), { method: 'POST', body: f })
        .then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (d) {
          out.innerHTML = '';
          out.appendChild(h('h2', {}, 'Co to może być'));
          /* poniżej 30% to zgadywanie (np. korniki na fikusie) – lepiej nie straszyć */
          (d.results || []).filter(function (r) { return r.score >= 0.3; }).slice(0, 4).forEach(function (r) {
            var name = r.description || r.label || r.name, pic = r.images && r.images[0], src = pic && pic.url && (pic.url.m || pic.url.s), more = h('p', {});
            var card = h('div', { cls: 'card' }, h('b', {}, name + (r.score ? ' – ' + Math.round(r.score * 100) + '%' : '')), src ? h('img', { cls: 'big', src: src, alt: name }) : null, src && pic.author ? h('p', { cls: 'muted' }, 'Zdjęcie przykładowe: ' + pic.author) : null, more,
              h('a', { cls: 'btn block', href: 'https://www.google.com/search?q=' + encodeURIComponent(name + ' roślina jak leczyć zwalczanie'), target: '_blank', rel: 'noopener' }, '💊 Jak to leczyć (internet)'));
            out.appendChild(card);
            wiki(name.split(' – ')[0]).then(function (w) { more.textContent = w.extract.split('\n==')[0].slice(0, 500) + '… (Wikipedia)'; }).catch(function () {});
          });
          if (!out.querySelector('.card')) out.appendChild(h('div', { cls: 'card' }, 'Nie widzę na zdjęciu pewnej choroby. Zrób ostre zdjęcie chorego liścia z bliska albo zaznacz objawy poniżej.'));
        }).catch(function (s) { out.textContent = s === 404 ? 'Nie widzę na zdjęciu znanej mi choroby (ta usługa zna głównie rośliny uprawne). Zobacz objawy poniżej albo wyszukaj zdjęcie w internecie.' : s === 401 || s === 403 ? 'Klucz Pl@ntNet nie działa – sprawdź go w Ustawieniach.' : s === 429 ? 'Dzisiejszy darmowy limit się skończył.' : 'Nie udało się połączyć. Potrzebny jest internet.'; });
    }, 'image/jpeg', 0.9);
  }
  /* objawy widoczne na zdjęciu (model przez pośrednika); zwraca klucze z ZE.problems */
  function look(canvas, done) {
    canvas.toBlob(function (blob) {
      var f = new FormData(); f.append('images', blob, 'foto.jpg');
      fetch(PROXY + '/look', { method: 'POST', body: f })
        .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
        .then(function (d) { done(d.objawy || []); }).catch(function () { done(null); });
    }, 'image/jpeg', 0.85);
  }
  /* telefon: „Udostępnij” zdjęcie do Obiektywu Google; komputer: otwiera Obiektyw */
  function webSearch(canvas) {
    canvas.toBlob(function (blob) {
      var file = new File([blob], 'chora-roslina.jpg', { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], text: 'Co dolega tej roślinie?' }).catch(function () {}); return; }
      var link = h('a', { href: URL.createObjectURL(blob), download: 'chora-roslina.jpg' }); document.body.appendChild(link); link.click(); link.remove();
      window.open('https://lens.google.com/', '_blank', 'noopener'); toast('Zdjęcie zapisane – dodaj je w Obiektywie Google.');
    }, 'image/jpeg', 0.9);
  }
  var shots = 0;
  function doctor() {
    var on = {}, out = h('div', {}), view = h('div', {}), note = h('p', { cls: 'muted' }), online = h('div', {});
    /* przyciski w grupach, żeby łatwiej było znaleźć objaw */
    var GROUPS = [['🍃 Liście', 'yellow brown veins pale fall curl crisp sticky powder spots holes sunburn mosaic silver red smallleaf'], ['🐛 Szkodniki i zwierzaki', 'bugs cotton whitefly scale flies bite'],
      ['🌱 Łodyga, korzenie i ziemia', 'soft rot wrinkle crack cork mold smell rootsout water lean'], ['🌸 Kwiaty i wzrost', 'drop budsdry nobloom stunted']];
    function chip(p) { return h('button', { 'data-k': p[0], onclick: function () {
      on[p[0]] = !on[p[0]]; draw();
      /* porada jest pod przyciskami – przewiń do niej, żeby było widać, że przycisk zadziałał */
      var card = out.querySelector('[data-p="' + p[0] + '"]'); if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } }, p[1]);  }
    var listed = GROUPS.map(function (g) { return g[1]; }).join(' ').split(' ');
    var chips = h('div', {}, GROUPS.concat([['Inne', ZE.problems.map(function (p) { return p[0]; }).filter(function (k) { return listed.indexOf(k) < 0; }).join(' ')]]).map(function (g) {
      var keys = g[1] ? g[1].split(' ') : [];
      return keys.length ? [h('h3', {}, g[0]), h('div', { cls: 'chips wrap' }, keys.map(function (k) { var p = ZE.problems.filter(function (x) { return x[0] === k; })[0]; return p ? chip(p) : null; }))] : null;
    }));
    function draw() {
      [].forEach.call(chips.querySelectorAll('button'), function (b) { b.className = on[b.getAttribute('data-k')] ? 'on' : ''; });
      out.innerHTML = '';
      ZE.problems.filter(function (p) { return on[p[0]]; }).forEach(function (p) {
        out.appendChild(h('div', { cls: 'card symptom', 'data-p': p[0] }, h('h2', {}, p[1]), p[2].map(function (c, i) { return h('details', { open: i ? null : 'open' }, h('summary', {}, c[0]), h('p', {}, h('b', {}, 'Sprawdź: '), c[1]), h('p', {}, h('b', {}, 'Jak wyleczyć: '), c[2])); })));
      });
      if (out.firstChild) out.appendChild(h('div', { cls: 'card' }, h('h2', {}, '🌱 Jak odbudować roślinę'), h('ol', {}, ['Odstaw ją od innych roślin na 2 tygodnie.', 'Obetnij czystymi nożyczkami to, co zgniłe lub mocno chore. Nie wyrzucaj na kompost.', 'Postaw w jasnym miejscu bez ostrego słońca i przeciągu.', 'Podlewaj dopiero, gdy ziemia przeschnie. Nie nawoź, dopóki nie pojawi się nowy listek.', 'Obejrzyj co kilka dni i zrób zdjęcie, żeby porównać.', 'Gdy się nie da uratować – zetnij zdrowy pęd i ukorzeń go w wodzie (kaktus: obeschnięty odrost w suchej ziemi).'].map(function (t) { return h('li', {}, t); }))));
    }
    put(h('h1', {}, 'Doktor roślin 🩺'), h('p', { cls: 'muted' }, 'Zrób zdjęcie rośliny lub chorego liścia – poszukam, co jej dolega.'), picker(function (c) {
      view.innerHTML = ''; view.appendChild(h('img', { cls: 'big', src: c.toDataURL('image/jpeg', 0.85), alt: 'Chora roślina' }));
      view.appendChild(h('button', { cls: 'btn block', onclick: function () { webSearch(c); } }, '🌐 Wyszukaj to zdjęcie w internecie'));
      on = {}; draw();
      var mine = ++shots; note.textContent = 'Oglądam zdjęcie…';
      look(c, function (keys) {
        if (mine !== shots) return; /* w międzyczasie wybrano inne zdjęcie */
        if (!keys || !keys.length) { note.textContent = (keys ? 'Nie widzę wyraźnych objawów. ' : 'Nie udało się obejrzeć zdjęcia. ') + 'Zaznacz poniżej, co widzisz na roślinie.'; return; }
        keys.forEach(function (k) { on[k] = true; }); draw();
        var seen = ZE.problems.filter(function (p) { return keys.indexOf(p[0]) >= 0; }).map(function (p) { return p[1]; }).join(', ');
        note.textContent = 'Na zdjęciu widzę: ' + seen + '. Porady są niżej. Popraw zaznaczenie, jeśli się mylę.';
      });
      var who = h('div', {}), ill = h('div', {}); online.innerHTML = ''; online.appendChild(who); online.appendChild(ill); if (canRecognise()) plantnet(c, who); diseases(c, ill);
    }, 1000), view, online, note, h('h2', {}, 'Co widzisz na roślinie?'), h('p', { cls: 'muted' }, 'Dotknij objawu, a pokażę poradę.'), chips, out,
      h('p', { cls: 'muted' }, 'Zdjęcie z Doktora jest wysyłane do sprawdzenia do usług Pl@ntNet i Cloudflare. Ocena bywa błędna.'));
  }

  /* ===== Katalogi i moje rośliny ===== */
  function water(p) { var m = new Date().getMonth(), c = ZE.plants.filter(function (x) { return x[0] === p.type; })[0]; return c ? c[m >= 3 && m <= 8 ? 4 : 5] : 7; }
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function due(p) { return p.last + water(p) - today(); }
  function plants(g) {
    var q = h('input', { cls: 'inp', type: 'search', placeholder: 'Szukaj na liście…' }), box = h('div', {});
    function draw() { box.innerHTML = ''; ZE.plants.forEach(function (p, i) { if (p[2] === g && plain(p[0] + ' ' + p[1]).indexOf(plain(q.value)) >= 0) box.appendChild(item('#/care/' + i, img(p[1]) || (g === 'k' ? '🌵' : '🌺'), p[0], p[1] + (p[6] ? ' · ⚠️ trująca dla zwierząt' : ''))); }); }
    q.oninput = draw; draw();
    put(h('h1', {}, g === 'k' ? 'Kaktusy i sukulenty' : 'Rośliny doniczkowe'), q, box, h('a', { cls: 'btn ghost block', href: '#/search' }, 'Nie ma na liście? Szukaj w encyklopedii'));
  }
  function care(i) {
    var p = ZE.plants[i]; if (!p) return home();
    put(h('a', { href: '#/plants/' + p[2] }, '← Lista'), h('h1', {}, p[0]), h('p', { cls: 'muted' }, h('i', {}, p[1])), figure(p[1], p[0]),
      h('div', { cls: 'card' }, h('p', {}, '☀️ ', h('b', {}, 'Światło: '), p[3]), h('p', {}, '💧 ', h('b', {}, 'Podlewanie: '), 'latem co ok. ' + p[4] + ' dni, zimą co ok. ' + p[5] + ' dni. Zawsze najpierw sprawdź ziemię.'), h('p', {}, '💡 ', p[7])),
      h('div', { cls: 'card' + (p[6] ? ' warn' : '') }, p[6] ? '⚠️ Trująca dla kotów i psów, niebezpieczna też dla małych dzieci. Postaw poza ich zasięgiem.' : '🐾 Uznawana za bezpieczną dla kotów i psów.'),
      grow(p), about(p[1]),
      h('a', { cls: 'btn block', href: '#/add/' + i }, '➕ Dodaj do moich roślin'), h('a', { cls: 'btn ghost block', href: '#/doctor' }, '🩺 Coś jej dolega?'), h('a', { cls: 'btn ghost block', href: '#/search/' + encodeURIComponent(p[1]) }, '📚 Zdjęcia i opis w encyklopedii'));
  }
  function mine() {
    put(h('h1', {}, 'Moje rośliny'), h('a', { cls: 'btn block', href: '#/add' }, '➕ Dodaj roślinę'),
      S.mine.length ? S.mine.slice().sort(function (a, b) { return due(a) - due(b); }).map(function (p) {
        var d = due(p);
        return h('div', { cls: 'card' }, h('div', { cls: 'row' }, p.photo ? h('img', { src: p.photo, alt: '', style: 'width:64px;height:64px;object-fit:cover;border-radius:12px' }) : '🌺', h('div', { style: 'flex:1' }, h('b', {}, p.name), h('div', { cls: 'muted' }, (p.type || 'Inna') + ' · ' + (d <= 0 ? '💧 podlej dziś' : 'podlewanie za ' + d + ' dni'))),
          h('button', { cls: 'btn', onclick: function () { p.last = today(); save(); mine(); } }, '💧 Podlane')),
          p.note ? h('p', {}, p.note) : null,
          h('button', { cls: 'btn ghost', onclick: function () { if (confirm('Usunąć „' + p.name + '”?')) { S.mine.splice(S.mine.indexOf(p), 1); save(); mine(); } } }, 'Usuń'));
      }) : h('p', { cls: 'muted' }, 'Jeszcze pusto. Dodaj pierwszą roślinkę, a gdy otworzysz apkę, przypomnę o podlewaniu.'));
  }
  function add(i) {
    var photo = '', view = h('div', {}), pre = ZE.plants[i];
    var name = h('input', { cls: 'inp', placeholder: 'Imię lub nazwa, np. Kaktus z okna', value: pre ? pre[0] : '' });
    var type = h('select', { cls: 'inp' }, h('option', { value: '' }, 'Inna roślina (co 7 dni)'), ZE.plants.map(function (p) { return h('option', {}, p[0]); }));
    if (pre) type.value = pre[0];
    var note = h('textarea', { cls: 'inp', rows: '3', placeholder: 'Notatka, np. kiedy przesadzona' });
    put(h('h1', {}, 'Nowa roślina'), h('div', { cls: 'row' }, name, mic(name)), type, h('div', { cls: 'row' }, note, mic(note)), picker(function (c) { photo = c.toDataURL('image/jpeg', 0.7); view.innerHTML = ''; view.appendChild(h('img', { cls: 'big', src: photo, alt: '' })); }, 400), view,
      h('button', { cls: 'btn block', onclick: function () {
        if (!name.value.trim()) return toast('Wpisz nazwę');
        S.mine.push({ name: name.value.trim(), type: type.value, note: note.value.trim(), photo: photo, last: today() });
        if (save()) location.hash = '#/mine'; else S.mine.pop();
      } }, 'Zapisz (podlana dziś)'));
  }
  /* karta rozwijana – treść i zdjęcie ładują się dopiero po otwarciu */
  function fold(title, make, cls) {
    var inside = h('div', {}), card = h('details', { cls: 'card' + (cls ? ' ' + cls : '') }, h('summary', {}, title), inside);
    card.ontoggle = function () { if (card.open && !inside.firstChild) make().forEach(function (x) { if (x) inside.appendChild(x); }); };
    return card;
  }
  var RATE = { j: ['Jadalny', '#2f8f5b'], o: ['Ostrożnie', '#b7791f'], n: ['Niejadalny', '#6b7280'], t: ['TRUJĄCY', '#c2410c'], s: ['ŚMIERTELNIE TRUJĄCY', '#9f1239'] };
  var MIES = ['', 'styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
  function inSeason(name) { var s = ZE.season[name], m = new Date().getMonth() + 1; return !!s && (s[0] <= s[1] ? m >= s[0] && m <= s[1] : m >= s[0] || m <= s[1]); }
  function seasonText(name) { var s = ZE.season[name]; return !s ? '' : s[0] === 1 && s[1] === 12 ? 'cały rok' : MIES[s[0]] + ' – ' + MIES[s[1]]; }
  function pairsCard() {
    return fold('👀 Nie pomyl! ' + ZE.pairs.length + ' groźnych sobowtórów', function () {
      return ZE.pairs.map(function (p) {
        function side(name, label, color) {
          var m = ZE.mushrooms.filter(function (x) { return x[1] === name; })[0], src = m && img(m[2]), tag = h('b', {}, label);
          tag.style.color = color;
          return h('div', {}, src ? h('img', { src: src, alt: name, loading: 'lazy' }) : h('div', { cls: 'noimg' }, '🍄'), tag, h('span', {}, name));
        }
        return h('div', { cls: 'pair' }, h('div', { cls: 'two' }, side(p[0], 'Jadalny', '#2f8f5b'), side(p[1], 'Groźny', '#c2410c')), h('p', {}, p[2]));
      });
    });
  }
  function aidCard() {
    return fold('🚑 Podejrzenie zatrucia – co robić', function () {
      return [h('ol', {}, ['Dzwoń 112 od razu – nie czekaj, aż przejdzie.', 'Przy muchomorze sromotnikowym objawy przychodzą po wielu godzinach, potem jest pozorna poprawa. To złudzenie.', 'Zachowaj resztki grzybów, obierki i wymiociny – pomogą lekarzom.', 'Nie pij alkoholu ani mleka i nie wywołuj wymiotów bez polecenia lekarza.', 'Powiedz o wszystkich, którzy jedli to samo danie.'].map(function (t) { return h('li', {}, t); }))];
    });
  }
  function mushrooms() {
    var chosen = '', q = h('input', { cls: 'inp', type: 'search', placeholder: 'Szukaj: kurka, muchomor…' }), box = h('div', {});
    var chips = h('div', { cls: 'chips' }, ['', 'teraz'].concat(Object.keys(RATE)).map(function (k) { return h('button', { cls: k ? '' : 'on', onclick: function (e) { chosen = k; [].forEach.call(chips.children, function (c) { c.className = ''; }); e.currentTarget.className = 'on'; draw(); } }, k === 'teraz' ? '🗓 Teraz rosną' : k ? RATE[k][0] : 'Wszystkie'); }));
    function draw() {
      box.innerHTML = '';
      var list = ZE.mushrooms.filter(function (m) { return (!chosen || (chosen === 'teraz' ? inSeason(m[1]) : m[0] === chosen)) && plain(m[1] + ' ' + m[2] + ' ' + m[3]).indexOf(plain(q.value)) >= 0; });
      box.appendChild(h('p', { cls: 'muted' }, 'Grzybów: ' + list.length));
      list.slice().sort(function (x, y) { return x[1].localeCompare(y[1], 'pl'); }).forEach(function (m) {
        var r = RATE[m[0]], badge = h('em', { cls: 'badge' }, r[0]); badge.style.background = r[1];
        var card = fold(m[1], function () {
          return [h('p', { cls: 'muted' }, h('i', {}, m[2])), figure(m[2], m[1]), h('p', {}, m[3]), h('p', {}, h('b', {}, 'Kiedy rośnie: '), seasonText(m[1])), h('p', {}, '⚠️ ' + m[4]), about(m[2])];
        }, 'mush');
        card.firstChild.appendChild(badge); card.style.borderLeftColor = r[1];
        if (img(m[2])) card.firstChild.insertBefore(h('img', { cls: 'thumb', src: img(m[2]), alt: '', loading: 'lazy' }), card.firstChild.firstChild);
        box.appendChild(card);
      });
    }
    q.oninput = draw; draw();
    put(h('h1', {}, 'Grzyby'), h('div', { cls: 'card warn' }, h('b', {}, 'Nigdy nie jedz grzyba na podstawie zdjęcia ani tej apki. '), 'Zbiór pokaż grzyboznawcy – w sanepidzie sprawdzają za darmo. Po zatruciu od razu dzwoń 112.'), pairsCard(), aidCard(), q, chips, box);
  }
  /* Ptaki: zdjęcia i opisy dopinamy do wspólnych spisów */
  (ZE.birds || []).forEach(function (b) {
    if (b[5] && !ZE.photos[b[1]]) ZE.photos[b[1]] = [b[5], b[6], b[1]];
    if (b[7] && !(ZE.info || {})[b[1]]) { ZE.info = ZE.info || {}; ZE.info[b[1]] = [b[7], b[8], b[0]]; }
  });
  var player = null;
  /* śpiew: nagranie z iNaturalist pobierane dopiero po naciśnięciu */
  function song(latin) {
    var box = h('div', {}), btn = h('button', { cls: 'btn block', onclick: function () {
      btn.disabled = true; btn.textContent = 'Szukam nagrania…';
      /* pojedyncze nagrania są krótkie, więc gramy kilkanaście po kolei */
      get(INAT + 'observations?taxon_name=' + encodeURIComponent(latin) + '&sounds=true&sound_license=cc0,cc-by,cc-by-nc&quality_grade=research&order_by=votes&per_page=30').then(function (d) {
        var list = d.results.map(function (o) { return (o.sounds || []).filter(function (x) { return x.file_url; })[0]; }).filter(Boolean).slice(0, 15);
        btn.disabled = false; btn.textContent = '🔊 Posłuchaj od początku';
        if (!list.length) { toast('Nie ma nagrania tego ptaka.'); return; }
        if (player) player.pause();
        var n = 0, who = h('p', { cls: 'muted' });
        box.innerHTML = ''; player = h('audio', { controls: '' }); player.style.width = '100%';
        var mine = player;
        function play(k) {
          n = k; mine.src = list[n].file_url; who.textContent = 'Nagranie ' + (n + 1) + ' z ' + list.length + ': ' + list[n].attribution;
          mine.play().catch(function () {});
        }
        function next() { if (mine === player && mine.isConnected && n + 1 < list.length) play(n + 1); }
        mine.onended = next; mine.onerror = next;
        box.appendChild(mine); box.appendChild(who);
        if (list.length > 1) box.appendChild(h('button', { cls: 'btn ghost', onclick: function () { if (player !== mine) mine.pause(); player = mine; play((n + 1) % list.length); } }, '⏭ Następne nagranie'));
        play(0);
      }).catch(function () { btn.disabled = false; btn.textContent = '🔊 Posłuchaj głosu'; toast('Do nagrań potrzebny jest internet.'); });
    } }, '🔊 Posłuchaj głosu');
    return h('div', {}, btn, box);
  }
  function birds() {
    var all = ZE.birds || [], chosen = '', q = h('input', { cls: 'inp', type: 'search', placeholder: 'Szukaj: sikora, bocian…' }), box = h('div', {});
    var orders = all.map(function (b) { return b[2]; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var chips = h('div', { cls: 'chips' }, [''].concat(orders).map(function (o) { return h('button', { cls: o ? '' : 'on', onclick: function (e) { chosen = o; [].forEach.call(chips.children, function (c) { c.className = ''; }); e.currentTarget.className = 'on'; draw(); } }, o || 'Wszystkie'); }));
    function draw() {
      box.innerHTML = '';
      var list = all.filter(function (b) { return (!chosen || b[2] === chosen) && plain(b[0] + ' ' + b[1] + ' ' + b[3]).indexOf(plain(q.value)) >= 0; });
      box.appendChild(h('p', { cls: 'muted' }, 'Ptaków: ' + list.length + ' · od najczęściej widywanych'));
      list.forEach(function (b) {
        var card = fold(b[0], function () {
          return [h('p', { cls: 'muted' }, h('i', {}, b[1]), ' · ' + b[2] + (b[3] ? ', ' + b[3] : '')), figure(b[1], b[0]), song(b[1]), about(b[1]) || h('p', {}, h('a', { href: '#/search/' + encodeURIComponent(b[1]) }, '📚 Zdjęcia i opis'))];
        });
        if (img(b[1])) card.firstChild.insertBefore(h('img', { cls: 'thumb', src: img(b[1]), alt: '', loading: 'lazy' }), card.firstChild.firstChild);
        box.appendChild(card);
      });
    }
    q.oninput = draw; draw();
    put(h('h1', {}, 'Ptaki'),
      fold('🌻 Dokarmianie zimą', function () { return [h('ul', {}, ['Ziarna słonecznika, proso, płatki owsiane, niesolona słonina (dla sikor, nie dłużej niż ok. 2 tygodnie), jabłka dla kosów.', 'Nigdy: chleb, sól, przyprawy, spleśniałe jedzenie.', 'Jak zaczniesz, dokarmiaj regularnie do wiosny i czyść karmnik.', 'Obok miseczka z wodą, jeśli nie zamarza.'].map(function (t) { return h('li', {}, t); }))]; }),
      q, chips, box);
  }
  /* Mój ogródek */
  function garden(tab) {
    var now = new Date(), m = now.getMonth() + 1, day = Math.floor((now - now.getTimezoneOffset() * 6e4) / 864e5);
    var tabs = [['', '🗓 Teraz'], ['veg', '🥕 Warzywa i owoce'], ['pairs', '🤝 Sąsiedztwo'], ['guides', '📚 Porady']];
    var body = h('div', {});
    function vegCard(v) {
      var card = fold(v[1] + ' ' + v[0], function () {
        function row(t, x) { return x ? h('p', {}, h('b', {}, t + ': '), x) : null; }
        function months(a) { return a.map(function (n) { return MIES[n]; }).join(', '); }
        var ph = (ZE.gardenPhotos || {})[v[2]];
        return [ph ? h('img', { cls: 'big', src: 'img/' + ph[0], alt: v[0], loading: 'lazy' }) : null, ph ? h('p', { cls: 'muted' }, 'Zdjęcie: ' + ph[1]) : null,
          row('Na rozsadę', months(v[3])), row('Do gruntu', months(v[4])), row('Zbiór', v[5]), row('☀️ Stanowisko', v[6]), row('🌍 Ziemia', v[7]), row('💧 Woda', v[8]), row('📏 Siew', v[9]),
          h('p', { cls: 'good' }, h('b', {}, '✅ Sadź obok: '), v[10]), h('p', { cls: 'bad' }, h('b', {}, '❌ Nie łącz z: '), v[11]), row('💡 Rada', v[12])];
      });
      return card;
    }
    function list(q) { body.innerHTML = ''; ZE.veg.filter(function (v) { return plain(v[0]).indexOf(plain(q)) >= 0; }).forEach(function (v) { body.appendChild(vegCard(v)); }); }
    var content;
    if (tab === 'veg') {
      var q = h('input', { cls: 'inp', type: 'search', placeholder: 'Szukaj: marchew, pomidor…', oninput: function () { list(q.value); } }); list(''); content = [q, body];
    } else if (tab === 'pairs') {
      content = [h('p', { cls: 'muted' }, 'Sąsiedztwo to wskazówki z praktyki ogrodników – różne źródła czasem podają inaczej.'),
        ZE.veg.map(function (v) { return h('div', { cls: 'card' }, h('b', {}, v[1] + ' ' + v[0]), h('p', { cls: 'good' }, '✅ ' + v[10]), h('p', { cls: 'bad' }, '❌ ' + v[11])); })];
    } else if (tab === 'guides') {
      content = ZE.gardenGuides.map(function (g) { return fold(g[0], function () { return g[1].map(function (s) { return h('div', {}, h('h3', {}, s[0]), h('ul', {}, s[1].map(function (t) { return h('li', {}, t); }))); }); }); });
    } else {
      var now_ = ZE.veg.filter(function (v) { return v[3].indexOf(m) >= 0 || v[4].indexOf(m) >= 0; });
      content = [h('div', { cls: 'card' }, h('b', {}, '📅 Prace w tym miesiącu'), h('p', {}, ZE.gardenMonths[m - 1])),
        h('h2', {}, 'Teraz możesz siać lub sadzić'), now_.length ? now_.map(vegCard) : h('p', {}, 'O tej porze grządki odpoczywają. Czas na planowanie.'),
        h('h2', {}, 'Cały rok'), ZE.gardenMonths.map(function (t) { var p = t.split(': '); return fold(p[0], function () { return [h('p', {}, p.slice(1).join(': '))]; }); })];
    }
    put(h('h1', {}, 'Mój ogródek'),
      h('div', { cls: 'chips wrap' }, tabs.map(function (t) { return h('button', { cls: (tab || '') === t[0] ? 'on' : '', onclick: function () { location.hash = '#/garden' + (t[0] ? '/' + t[0] : ''); } }, t[1]); })),
      content,
      h('div', { cls: 'boost' }, '🌼 Ciekawostka dnia: ' + ZE.gardenFacts[day % ZE.gardenFacts.length]),
      h('div', { cls: 'card' }, h('b', {}, '🧤 Porada dnia: '), ZE.gardenTips[day % ZE.gardenTips.length]));
  }
  function herbs() {
    var q = h('input', { cls: 'inp', type: 'search', placeholder: 'Zioło albo na co…' }), box = h('div', {});
    function draw() {
      box.innerHTML = '';
      var list = ZE.herbs.slice().sort(function (x, y) { return x[0].localeCompare(y[0], 'pl'); }).filter(function (z) { return plain(z.join(' ')).indexOf(plain(q.value)) >= 0; });
      list.forEach(function (z) {
        box.appendChild(fold('🌿 ' + z[0] + ' – ' + z[2], function () {
          return [h('p', { cls: 'muted' }, h('i', {}, z[1])), figure(z[1], z[0]), h('p', {}, h('b', {}, 'Uprawa: '), z[3]), h('p', {}, h('b', {}, 'Suszenie i napar: '), z[4]), h('p', {}, '⚠️ ' + z[5]), about(z[1]), h('a', { href: '#/search/' + encodeURIComponent(z[1]) }, '📚 Zdjęcia i opis')];
        }));
      });
      box.insertBefore(h('p', { cls: 'muted' }, 'Ziół: ' + list.length), box.firstChild);
    }
    q.oninput = draw; draw();
    put(h('h1', {}, 'Zioła'), h('p', { cls: 'muted' }, 'Zioła nie zastępują lekarza. Przy lekach, ciąży i chorobach najpierw zapytaj.'), q, box);
  }
  function vinegar() {
    var chosen = '', q = h('input', { cls: 'inp', type: 'search', placeholder: 'Szukaj: malina, mięta…' }), box = h('div', {}), count = h('p', { cls: 'muted' });
    var groups = ZE.vinegars.map(function (v) { return v[4]; }).filter(function (g, i, a) { return a.indexOf(g) === i; });
    var chips = h('div', { cls: 'chips' }, [''].concat(groups).map(function (g) { return h('button', { cls: g ? '' : 'on', onclick: function (e) { chosen = g; [].forEach.call(chips.children, function (c) { c.className = ''; }); e.currentTarget.className = 'on'; draw(); } }, g || 'Wszystkie'); }));
    function draw() {
      box.innerHTML = ''; var n = 0;
      ZE.vinegars.forEach(function (v) {
        if (chosen && v[4] !== chosen || plain(v[0] + ' ' + v[2]).indexOf(plain(q.value)) < 0) return; n++;
        var inside = h('div', {}), card = h('details', { cls: 'card' }, h('summary', {}, v[1] + ' ' + v[0]), inside);
        card.ontoggle = function () {
          if (!card.open || inside.firstChild) return;
          [figure(v[5], v[0]), h('p', {}, h('b', {}, 'Potrzebne: '), v[2]), h('ol', {}, v[3].map(function (s) { return h('li', {}, s); }))].forEach(function (x) { if (x) inside.appendChild(x); });
        };
        box.appendChild(card);
      });
      count.textContent = 'Przepisów: ' + n;
    }
    q.oninput = draw; draw();
    put(h('h1', {}, 'Naturalne octy 🍶'), q, chips, count, box, h('div', { cls: 'card warn' }, h('h2', {}, 'Ważne'), ZE.vinegarWarn.map(function (w) { return h('p', {}, w); })));
  }
  function nature(kind) {
    var animals = kind === 'animals', all = animals ? ZE.animals : ZE.wild, chosen = '';
    var q = h('input', { cls: 'inp', type: 'search', placeholder: 'Szukaj na liście…' }), box = h('div', {});
    var groups = all.map(function (x) { return x[0]; }).filter(function (g, i, a) { return a.indexOf(g) === i; });
    var chips = h('div', { cls: 'chips' }, [''].concat(groups).map(function (g) { return h('button', { cls: g ? '' : 'on', onclick: function (e) { chosen = g; [].forEach.call(chips.children, function (c) { c.className = ''; }); e.currentTarget.className = 'on'; draw(); } }, g || 'Wszystkie'); }));
    function draw() {
      box.innerHTML = '';
      all.forEach(function (x, i) { if ((!chosen || x[0] === chosen) && plain(x[1] + ' ' + x[2]).indexOf(plain(q.value)) >= 0) box.appendChild(item('#/org/' + (animals ? 'a' : 'w') + i, img(x[2]) || (animals ? '🐾' : '🌳'), x[1], x[3])); });
    }
    q.oninput = draw; draw();
    put(h('h1', {}, animals ? 'Zwierzątka 🐾' : 'Przyroda 🌳'), q, chips, box, h('a', { cls: 'btn ghost block', href: '#/search' }, '🔎 Nie ma na liście? Szukaj w encyklopedii'));
  }
  function org(id) {
    var animals = id.charAt(0) === 'a', x = (animals ? ZE.animals : ZE.wild)[id.slice(1)]; if (!x) return home();
    put(h('a', { href: '#/nature/' + (animals ? 'animals' : 'wild') }, '← Lista'), h('h1', {}, x[1]), h('p', { cls: 'muted' }, h('i', {}, x[2]), ' · ' + x[0]), figure(x[2], x[1]),
      h('div', { cls: 'card' }, x[3]), h('div', { cls: 'card' }, h('b', {}, '💡 Ciekawostka: '), x[4]), about(x[2]),
      h('a', { cls: 'btn block', href: '#/search/' + encodeURIComponent(x[2]) }, '📚 Więcej w encyklopedii'));
  }

  /* ===== Ćwiczenia dla lenia ===== */
  var timer = null;
  var SETS = { moves: { title: 'Ćwiczenia dla lenia', list: 'moves', key: 'moved' }, yoga: { title: 'Joga dla Boga', list: 'yoga', key: 'yoga' } };
  function doneToday(k) { return (S[k] || {})[today()] || []; }
  function markDone(k, i) { S[k] = S[k] || {}; var d = S[k][today()] = doneToday(k); if (d.indexOf(i) < 0) d.push(i); save(); }
  function streak(k) { var n = 0, d = today(); if (!(S[k] || {})[d]) d--; while ((S[k] || {})[d]) { n++; d--; } return n; }
  /* głos: odlicza po polsku */
  var lead = null;
  /* płeć głosu po imieniu; najpierw usuwamy „Polish (Poland)”, bo „Poland” zawiera „ola” */
  var FEMALE = /\b(zofia|paulina|zosia|agnieszka|ewa|maja|ola|female|kobiecy)\b/i, MALE = /\b(adam|marek|pawel|paweł|jakub|krzysztof|jacek|jan|male|męski)(?![a-z])/i;
  function who(v) { var n = v.name.replace(/polish|poland|polski|\(.*?\)/gi, ' '); return FEMALE.test(n) ? 1 : MALE.test(n) ? -1 : 0; }
  function voices() { return window.speechSynthesis ? speechSynthesis.getVoices().filter(function (x) { return /^pl/i.test(x.lang); }) : []; }
  function score(v) { return (v.name === S.voice2 ? 100 : 0) + who(v) * 20 + (/natural|neural|online/i.test(v.name) ? 5 : 0) + (/zofia/i.test(v.name) ? 2 : 0); }
  function voice() { return voices().sort(function (a, b) { return score(b) - score(a); })[0]; }
  /* mówi łagodnie i kobieco; done() po skończeniu (albo od razu, gdy głos wyłączony) */
  function say(text, done) {
    var ended = false, guard;
    function end() { if (ended) return; ended = true; clearTimeout(guard); if (done) done(); }
    if (S.mute || !window.speechSynthesis) { if (done) setTimeout(end, 1000 + text.length * 55); return; }
    speechSynthesis.cancel();
    var calm = text.replace(/!/g, '.').replace(/\. /g, '.  '), u = new SpeechSynthesisUtterance(calm), v = voice(); u.lang = 'pl-PL'; u.rate = .8; u.volume = .85; u.pitch = v && who(v) < 0 ? 1.4 : 1;
    if (v) u.voice = v;
    if (done) { var id = ++speaking; u.onend = u.onerror = function () { if (id === speaking) end(); }; guard = setTimeout(function () { if (id === speaking) end(); }, 4000 + text.length * 140); }
    saying = u; speechSynthesis.speak(u);
  }
  var saying = null; /* bez tej referencji przeglądarka gubi koniec zdania */
  var speaking = 0;
  /* czyta kroki po kolei, zdanie po zdaniu; mark(k) podświetla czytany krok */
  function sayAll(list, mark, done) {
    var k = 0;
    clearTimeout(lead);
    (function next() {
      if (k >= list.length) { mark(-1); done(); return; }
      mark(k);
      say(list[k++], function () { lead = setTimeout(next, 600); });
    })();
  }
  function moving(m) { return ZE.moves.indexOf(m) >= 0; }
  function ambient(m) { ZE.ambient.start(S.amb || (moving(m) ? 'music' : 'both'), moving(m) ? 'move' : 'calm'); }
  function stepList(m) {
    var list = h('ol', { cls: 'steps' }, ZE.steps(m).map(function (t) { return h('li', {}, t); }));
    return { el: list, mark: function (k) { Array.prototype.forEach.call(list.children, function (li, n) { li.className = n === k ? 'now' : ''; }); } };
  }
  /* dwa obrazki obok siebie: 1 początek, 2 ruch */
  function pictures(name) {
    var box = h('div', {}), f = ZE.frames(name);
    box.className = 'frames' + (f.wide ? ' wide' : '') + (f.list.length < 2 ? ' one' : '');
    f.list.forEach(function (svg, n) {
      var c = h('figure', {}); c.innerHTML = svg;
      if (f.list.length > 1) c.appendChild(h('figcaption', {}, n ? '2 · ruch' : '1 · start'));
      box.appendChild(c);
    });
    return box;
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  var SOFT = ['Oddychaj spokojnie.', 'Pięknie. Delikatnie, bez pośpiechu.', 'Jesteś we właściwym miejscu.', 'Rozluźnij ramiona. Dobrze Ci idzie.', 'Ten czas jest tylko dla Ciebie.', 'Czujesz, jak ciało budzi się do życia.', 'Każdy ruch Cię wzmacnia.'];
  function soft() { return SOFT[Math.floor(Math.random() * SOFT.length)]; }
  var NUMS = ['', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć'];
  function stopAll() {
    clearInterval(timer); clearInterval(lead); speaking++; ZE.ambient.stop();
    if (window.speechSynthesis) speechSynthesis.cancel();
    [].forEach.call(document.querySelectorAll('button.on[data-t]'), function (x) { x.classList.remove('on'); x.textContent = x.getAttribute('data-t'); });
  }
  var CHEERS = ['Brawo, Efka! 💪', 'Pięknie Ci poszło! ✨', 'Twoje ciało mówi: dziękuję! 💚', 'Jeszcze jedna do kolekcji! 🌟', 'Kaktusy biją brawo! 🌵'];
  var BOOST = ['Nie musisz być idealna – wystarczy, że zaczniesz.', 'Pięć minut dla siebie to nie egoizm, to podlewanie.', 'Dziś trochę, jutro trochę – i nagle schody są łatwiejsze.', 'Twoje plecy czekały na to cały dzień.', 'Silna kobieta to nie ta, co dźwiga wszystko, tylko ta, co dba o siebie.',
    'Włącz ulubioną piosenkę i zrób pierwsze ćwiczenie. Reszta pójdzie sama.', 'Rośliny podlewasz regularnie – teraz kolej na Ciebie.', 'Najtrudniej wstać z kanapy. Reszta to już z górki.', 'Każde powtórzenie to prezent dla Ciebie za dziesięć lat.', 'Nie porównuj się z nikim. Wczoraj zero, dziś jedno – to wygrana.'];
  var DAYSETS = ['❤️ Ulubione', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
  function sets() { S.sets = S.sets || {}; return S.sets; }
  function setNames() { return DAYSETS.concat(Object.keys(sets()).filter(function (n) { return DAYSETS.indexOf(n) < 0; })); }
  function exercise(name) { return ZE.moves.concat(ZE.yoga).filter(function (m) { return m[2] === name; })[0]; }
  function toggleIn(set, name) {
    var l = sets()[set] = sets()[set] || [], k = l.indexOf(name);
    if (k < 0) l.push(name); else l.splice(k, 1);
    save(); return k < 0;
  }
  /* rozwijany wybór: do których zestawów należy to ćwiczenie */
  function setPicker(name) {
    var box = h('div', { cls: 'chips wrap' });
    function draw() {
      box.innerHTML = '';
      setNames().forEach(function (n) {
        var has = (sets()[n] || []).indexOf(name) >= 0;
        box.appendChild(h('button', { cls: has ? 'on' : '', onclick: function () { toast(toggleIn(n, name) ? 'Dodane: ' + n : 'Usunięte: ' + n); draw(); } }, (has ? '✓ ' : '') + n));
      });
      box.appendChild(h('button', { onclick: function () { var n = (window.prompt('Nazwa nowego zestawu:') || '').trim().slice(0, 40); if (!n) return; if ((sets()[n] || []).indexOf(name) < 0) toggleIn(n, name); draw(); } }, '➕ Nowy zestaw'));
    }
    draw();
    return h('details', { cls: 'pick' }, h('summary', {}, '➕ Dodaj do moich zestawów'), box);
  }
  function mySets() {
    var filled = setNames().filter(function (n) { return (sets()[n] || []).length; });
    put(h('a', { href: '#/moves' }, '← Ćwiczenia'), h('h1', {}, 'Moje zestawy'),
      h('p', { cls: 'muted' }, filled.length ? 'Otwórz zestaw i naciśnij „Zaczynamy” w treningu.' : 'Jeszcze pusto. Przy dowolnym ćwiczeniu naciśnij „➕ Dodaj do moich zestawów”.'),
      filled.map(function (n) {
        return h('div', { cls: 'card' }, h('b', {}, n + ' (' + sets()[n].length + ')'),
          h('a', { cls: 'btn block', href: '#/training/' + encodeURIComponent('m:' + n) }, '▶ Trening z tego zestawu'),
          sets()[n].map(function (x) { return h('div', { cls: 'setrow' }, h('span', {}, x), h('button', { cls: 'btn ghost', 'aria-label': 'Usuń ' + x, onclick: function () { toggleIn(n, x); mySets(); } }, '✕')); }));
      }));
  }
  function moveCard(set, i) {
    var m = ZE[set.list][i], done = doneToday(set.key).indexOf(i) >= 0;
    var label = '▶ Start (' + m[4] + ' s)';
    var b = h('button', { cls: 'btn block' }, label);
    function run() {
      var end = Date.now() + m[4] * 1000, last = m[4];
      function tick() {
        var left = Math.ceil((end - Date.now()) / 1000);
        if (left > 0) {
          b.textContent = '⏸ Stop – zostało ' + left + ' s';
          if (left !== last) {
            last = left;
            if (left <= 10) say(NUMS[left]);
            else if (m[4] >= 30 && left === Math.round(m[4] / 2)) say('Przypominam. ' + m[3].replace(/(\d)–(\d)/g, 'od $1 do $2'));
            else if (left % 10 === 0) say(left % 20 === 0 ? soft() : 'Jeszcze ' + left + ' sekund.');
          }
          return;
        }
        clearInterval(timer); b.classList.remove('on'); b.textContent = '✅ Brawo! Jeszcze raz?'; markDone(set.key, i); say('Zrobione. Pięknie o siebie dbasz.', function () { ZE.ambient.stop(); });  if (navigator.vibrate) navigator.vibrate(300); toast(CHEERS[Math.floor(Math.random() * CHEERS.length)]);
      }
      timer = setInterval(tick, 250); tick();
    }
    var steps = stepList(m), more = h('details', { cls: 'pick' }, h('summary', {}, '📋 Krok po kroku'), steps.el);
    b.onclick = function () {
      var running = b.classList.contains('on'); stopAll(); steps.mark(-1);
      if (running) return;
      ambient(m);
      b.classList.add('on'); b.setAttribute('data-t', label);
      b.textContent = '⏸ Posłuchaj, co robić…'; more.open = true;
      function begin() {
        if (!b.classList.contains('on')) return;
        var n = 3;
        function count() {
          if (n > 0) { b.textContent = '⏸ Przygotuj się… ' + n; say(NUMS[n]); n--; return; }
          clearInterval(lead); say('Zacznijmy, spokojnie.'); run();
        }
        count(); lead = setInterval(count, 1500);
      }
      sayAll([m[2] + '.'].concat(ZE.steps(m)), function (k) { steps.mark(k - 1); }, begin);
    };
    return h('div', { cls: 'card move' }, h('div', { cls: 'mhead' }, h('div', {}, h('b', {}, m[2] + (done ? ' ✅' : '')), h('div', { cls: 'muted' }, m[0]))), pictures(m[2]), h('p', {}, m[3]), more, b, setPicker(m[2]));
  }
  function voiceLabel() { return S.mute ? '🔇 Głos wyłączony' : '🔊 Głos włączony'; }
  function voiceChoice() {
    var sel = h('select', { cls: 'inp', 'aria-label': 'Głos', onchange: function () { S.voice2 = sel.value; save(); say('Cześć! Będę Ci towarzyszyć przy ćwiczeniach.'); } });
    function fill() {
      var v = voices(), best = voice(); sel.innerHTML = '';
      v.forEach(function (x) { var o = h('option', { value: x.name }, x.name.replace(/Microsoft |\(.*?\)| - Polish.*$/g, '') + (who(x) > 0 ? ' – damski' : who(x) < 0 ? ' – męski' : '')); if (best && x.name === best.name) o.selected = true; sel.appendChild(o); });
    }
    fill(); if (window.speechSynthesis) speechSynthesis.onvoiceschanged = fill;
    return h('details', { cls: 'pick' }, h('summary', {}, '🎙 Wybierz głos'), sel, h('button', { cls: 'btn ghost', onclick: function () { say('Cześć! Świetnie, że jesteś. Zaczniemy spokojnie.'); } }, '▶ Posłuchaj'));
  }
  function ambientChoice() {
    var sel = h('select', { cls: 'inp', 'aria-label': 'Tło', onchange: function () { S.amb = sel.value; save(); ZE.ambient.stop(); } },
      [['both', '🎶 Muzyka i ptaki'], ['birds', '🐦 Same ptaki'], ['music', '🎵 Sama muzyka'], ['off', '🔕 Bez tła']].map(function (o) { var x = h('option', { value: o[0] }, o[1]); if ((S.amb || 'both') === o[0]) x.selected = true; return x; }));
    return h('details', { cls: 'pick' }, h('summary', {}, '🌿 Relaksujące tło'), sel, h('button', { cls: 'btn ghost', onclick: function () { ZE.ambient.start(S.amb || 'both', /moves/.test(location.hash) ? 'move' : 'calm'); } }, '▶ Posłuchaj'), h('button', { cls: 'btn ghost', onclick: function () { ZE.ambient.stop(); } }, '⏹ Cisza'));
  }
  function practice(id, place) {
    var set = SETS[id], all = ZE[set.list];
    var places = all.map(function (m) { return m[0]; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var start = today() % all.length, daily = [0, 1, 2, 3, 4].map(function (k) { return (start + k * Math.floor(all.length / 5)) % all.length; });
    /* działy zwijane: karty powstają dopiero po otwarciu */
    function cards(ix) { return ix.map(function (i) { return moveCard(set, i); }); }
    var folds = [fold('⭐ Zestaw na dziś (5)', function () { return cards(daily); }, 'sec')].concat(places.map(function (x) {
      var ix = all.map(function (m, i) { return i; }).filter(function (i) { return all[i][0] === x; });
      var f = fold(x + ' (' + ix.length + ')', function () { return cards(ix); }, 'sec');
      if (x === place) f.open = true;
      return f;
    }));
    if (!place) folds[0].open = true;
    var shelf = h('div', {}, folds), found = h('div', {});
    function plain(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l'); }
    /* mówiąc używa się całych zdań i odmiany („pokaż ćwiczenia na nogi”), więc zostają same rdzenie słów */
    function stems(text) {
      return plain(text).split(/[^a-z]+/).filter(function (w) { return w.length > 2 && !/^(dla|cos|jakie|jakies|pokaz|znajdz|szukaj|wyszukaj|poprosze|prosze|chce|cwicz\w*|joga|jogi|joge)$/.test(w); })
        .map(function (w) { return w.length < 4 ? w : w.slice(0, w.length < 6 ? -1 : -2); });
    }
    var seek = h('input', { cls: 'inp', type: 'search', placeholder: '🔎 Szukaj, np. kark, plecy, krzesło', oninput: function () {
      var words = stems(seek.value); stopAll(); found.innerHTML = ''; shelf.hidden = words.length > 0;
      if (!words.length) return;
      var ix = all.map(function (m, i) { return i; }).filter(function (i) { var t = plain(all[i][0] + ' ' + all[i][2] + ' ' + all[i][3]); return words.every(function (w) { return t.indexOf(w) >= 0; }); });
      found.appendChild(h('p', { cls: 'muted' }, ix.length ? 'Znalazłam: ' + ix.length + (ix.length > 20 ? ' (pokazuję 20, dopisz coś więcej)' : '') : 'Nic nie znalazłam. Spróbuj innego słowa.'));
      cards(ix.slice(0, 20)).forEach(function (c) { found.appendChild(c); });
    } });
    var talk = mic(seek, function () { seek.oninput(); });
    if (talk) { var listen = talk.onclick; talk.onclick = function () { stopAll(); listen(); }; }
    put(h('h1', {}, set.title), h('div', { cls: 'boost' }, BOOST[(today() + (id === 'yoga' ? 5 : 0)) % BOOST.length]),
      id === 'moves' ? [sarco(), h('h2', {}, 'Gotowe treningi'), h('div', { cls: 'programs' }, ZE.programs.map(function (p, n) { return h('a', { href: '#/training/' + n }, h('b', {}, p[0]), h('small', {}, p[1])); })), h('h2', {}, 'Pojedyncze ćwiczenia (' + ZE.moves.length + ')')] : null, h('p', {}, 'Dziś zrobione: ', h('b', {}, doneToday(set.key).length), ' · dni z rzędu: ', h('b', {}, streak(set.key))),
      h('div', { cls: 'row' }, h('a', { cls: 'btn', href: '#/mysets' }, '❤️ Moje zestawy'),
        h('button', { cls: 'btn ghost', onclick: function (e) { S.mute = !S.mute; save(); stopAll(); e.currentTarget.textContent = voiceLabel(); } }, voiceLabel())),
      voiceChoice(), ambientChoice(),
      h('div', { cls: 'row' }, seek, talk), found, shelf,
      h('div', { cls: 'card warn' }, 'Ćwicz spokojnie, bez bólu. Przy bólu, zawrotach głowy lub duszności przerwij. Jeśli masz kłopoty ze zdrowiem albo jesteś w ciąży, najpierw zapytaj lekarza.'));
  }
  /* sarkopenia: po co ćwiczyć siłowo + prosty test krzesła */
  function sarco() {
    var out = h('p', {}), t0 = 0, b = h('button', { cls: 'btn block', onclick: function () {
      if (!t0) { t0 = Date.now(); b.textContent = '⏹ Stop – wstałam 5 razy'; out.textContent = 'Liczę czas…'; return; }
      var s = (Date.now() - t0) / 1000; t0 = 0; b.textContent = '▶ Zrób test jeszcze raz';
      out.textContent = 'Twój czas: ' + s.toFixed(1) + ' s. ' + (s > 15 ? 'Powyżej 15 sekund to sygnał słabych mięśni – porozmawiaj z lekarzem i zacznij spokojnie ćwiczyć.' : 'Do 15 sekund to dobry znak. Ćwicz, żeby tak zostało!');
    } }, '▶ Start testu krzesła');
    function part(t, p) { return [h('h3', {}, t), h('p', {}, p)]; }
    return h('details', { cls: 'card sarco' }, h('summary', {}, '💪 Sarkopenia – dlaczego warto budować mięśnie'),
      part('Co to jest?', 'To stopniowa utrata mięśni i siły z wiekiem. Zaczyna się po cichu: mniej więcej od 30. roku życia tracimy ok. 3–5% mięśni na każde 10 lat, a po menopauzie łatwiej to odczuć. Słabe mięśnie to trudniejsze schody i zakupy, gorsza równowaga, upadki i złamania.'),
      part('Dobra wiadomość', 'Mięśnie reagują na trening w każdym wieku. To nie jest wyrok – możesz je odbudować. Silne mięśnie pomagają też kościom, cukrowi we krwi i samodzielności na długie lata.'),
      part('Jak ćwiczyć?', 'Co najmniej 2 razy w tygodniu, wszystkie duże mięśnie: nogi, pośladki, plecy, klatka, ramiona, brzuch. 8–12 powtórzeń, 2–3 serie. Ostatnie 2 powtórzenia mają być trudne, ale zrobione poprawnie. Gdy robi się łatwo – dołóż ciężar. Mięśnie rosną w czasie odpoczynku, więc daj im dzień przerwy.'),
      part('Od czego zacząć?', 'Butelki z wodą 0,5–1,5 l, potem hantle 1–3 kg, plecak z książkami, guma do ćwiczeń.'),
      part('Jedzenie dla mięśni', 'Białko w każdym posiłku: jajka, nabiał, ryby, mięso, strączki, tofu. Przy regularnym treningu siłowym często zaleca się ok. 1–1,2 g białka na kilogram masy ciała dziennie. Przy chorych nerkach ilość ustal z lekarzem.'),
      h('h3', {}, 'Test krzesła'), h('p', {}, 'Usiądź na stabilnym krześle, skrzyżuj ręce na piersi. Naciśnij start, wstań i usiądź 5 razy najszybciej, jak umiesz bezpiecznie, potem stop.'), b, out,
      h('p', { cls: 'muted' }, 'To nie diagnoza. Źródła: ', h('a', { href: 'https://womenshealth.gov/sarcopenia/about-sarcopenia', target: '_blank', rel: 'noopener' }, 'womenshealth.gov'), ', ', h('a', { href: 'https://www.health.harvard.edu/staying-healthy/muscle-loss-and-protein-needs-in-older-adults', target: '_blank', rel: 'noopener' }, 'Harvard Health'), '; próg 15 s według europejskich zaleceń EWGSOP2.'));
  }
  /* trening prowadzony: ćwiczenie po ćwiczeniu, z przerwami i głosem */
  function training(i) {
    var own = i.indexOf('m:') === 0 ? i.slice(2) : '', pr = own ? [own, ((sets()[own] || []).length) + ' ćwiczeń z Twojego zestawu', sets()[own] || []] : ZE.programs[+i];
    if (!pr) return moves('');
    var steps = pr[2].map(exercise).filter(Boolean); if (!steps.length) return mySets();
    var box = h('div', {}), k = 0, left = 0, rest = true, paused = false, talking = false;
    var go = h('button', { cls: 'btn block', onclick: function () { clearInterval(timer); show(true); tick(); timer = setInterval(tick, 1000); } }, '▶ Zaczynamy');
    var time = h('div', { cls: 'bigtime' }), pause = h('button', { cls: 'btn ghost', onclick: function () { paused = !paused; pause.textContent = paused ? '▶ Dalej' : '⏸ Pauza'; if (paused) { speaking++; clearTimeout(lead); if (window.speechSynthesis) speechSynthesis.cancel(); } else if (talking) { show(true); pause.textContent = '⏸ Pauza'; } } }, '⏸ Pauza');
    function show(start) {
      var m = steps[k], how = stepList(m);
      box.innerHTML = '';
      [h('p', { cls: 'muted' }, 'Ćwiczenie ' + (k + 1) + ' z ' + steps.length), h('h2', {}, m[2]), pictures(m[2]), how.el, time, pause,
        h('button', { cls: 'btn ghost', onclick: function () { next(); } }, 'Pomiń ⏭')].forEach(function (x) { box.appendChild(x); });
      if (!start) return;
      rest = true; talking = true; paused = false; pause.textContent = '⏸ Pauza'; time.textContent = 'Posłuchaj, co robić…'; ambient(m);
      sayAll(['Następne ćwiczenie: ' + m[2] + '.'].concat(ZE.steps(m)), function (n) { how.mark(n - 1); }, function () { talking = false; left = 4; });
    }
    function next() {
      if (++k >= steps.length) {
        clearInterval(timer); box.innerHTML = ''; box.appendChild(h('div', { cls: 'boost' }, 'Cały trening zrobiony! Brawo, Efka! 🏆')); say('Cały trening za Tobą. Weź głęboki oddech. Jestem z Ciebie dumna.', function () { ZE.ambient.stop(); });
        steps.forEach(function (m) { var k2 = ZE.moves.indexOf(m); if (k2 >= 0) markDone('moved', k2); else markDone('yoga', ZE.yoga.indexOf(m)); }); return;
      }
      show(true);
    }
    function tick() {
      if (paused || talking) return;
      time.textContent = (rest ? 'Za chwilę: ' : 'Ćwicz: ') + left + ' s';
      if (left <= 0) { if (rest) { rest = false; left = steps[k][4]; say('Zacznijmy, spokojnie.'); } else next(); return; }
      if (left <= 3) say(NUMS[left]); else if (!rest && left % 20 === 0 && left !== steps[k][4]) say('Jeszcze ' + left + ' sekund');
      left--;
    }
    box.appendChild(h('ol', {}, steps.map(function (m) { return h('li', {}, m[2]); }))); box.appendChild(go);
    put(h('a', { href: '#/moves' }, '← Ćwiczenia'), h('h1', {}, pr[0]), h('p', { cls: 'muted' }, pr[1] + ' · przed każdym ćwiczeniem krótka przerwa'), box);
  }
  function moves(place) { practice('moves', place); }
  function yoga(place) { practice('yoga', place); }

  function photos(cat) { ZE.myPhotos({ h: h, put: put, toast: toast }, cat, location.hash.split('/')[3] || ''); }

  function route() {
    stopAll();
    if (player) player.pause();
    var p = location.hash.slice(2).split('/'), r = p[0] || 'home', a = p[1] ? decodeURIComponent(p[1]) : '';
    var pages = { home: home, search: search, taxon: taxon, scan: scan, settings: settings, doctor: doctor, plants: plants, care: care, mine: mine, add: add, herbs: herbs, mushrooms: mushrooms, birds: birds, garden: garden, vinegar: vinegar, nature: nature, org: org, moves: moves, yoga: yoga, training: training, mysets: mySets, photos: photos, diary: diary, remind: remind };
    (pages[r] || home)(a);
    [].forEach.call(document.querySelectorAll('.tabs a'), function (t) { t.classList.toggle('on', t.getAttribute('data-t') === r); });
    window.scrollTo(0, 0);
  }
  function applyMode() { document.documentElement.setAttribute('data-mode', S.mode); }
  document.getElementById('mode').onclick = function () { S.mode = S.mode === 'dark' ? 'light' : 'dark'; save(); applyMode(); };
  window.addEventListener('hashchange', route);
  applyMode(); route();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js');
})();
