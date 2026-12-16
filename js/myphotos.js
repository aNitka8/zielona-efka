/* „Moje zdjęcia”: rośliny, zwierzęta, spacery i inne. Zdjęcia zostają tylko w tym urządzeniu (IndexedDB). */
(function () {
  var CATS = [['rosliny', '🌵', 'Rośliny'], ['zwierzeta', '🐾', 'Zwierzęta'], ['spacery', '🚶‍♀️', 'Ze spacerów'], ['inne', '✨', 'Inne']];
  var db = null, urls = [];

  function open() {
    if (db) return Promise.resolve(db);
    return new Promise(function (ok, no) {
      var r = indexedDB.open('efka-zdjecia', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('p', { keyPath: 'id', autoIncrement: true }); };
      r.onsuccess = function () { db = r.result; ok(db); };
      r.onerror = function () { no(r.error); };
    });
  }
  /* jedna operacja na bazie; obietnica kończy się dopiero po zapisaniu */
  function run(mode, make) {
    return open().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction('p', mode), req = make(t.objectStore('p'));
        t.oncomplete = function () { ok(req.result); };
        t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  function all() { return run('readonly', function (s) { return s.getAll(); }); }
  function save(p) { return run('readwrite', function (s) { return s.put(p); }); }
  function remove(id) { return run('readwrite', function (s) { return s.delete(id); }); }

  /* zmniejsza zdjęcie, żeby nie zapychało telefonu */
  function shrink(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), src = URL.createObjectURL(file);
      img.onload = function () {
        var k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(src);
        c.toBlob(function (b) { if (b) ok(b); else no(new Error('zdjęcie')); }, 'image/jpeg', .84);
      };
      img.onerror = function () { URL.revokeObjectURL(src); no(new Error('zdjęcie')); };
      img.src = src;
    });
  }
  function day(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nice(s) { return new Date(s + 'T12:00').toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function url(p) { var u = URL.createObjectURL(p.blob); urls.push(u); return u; }

  /* ui = { h, put, toast } z app.js */
  ZE.myPhotos = function (ui, cat, id) {
    var h = ui.h, put = ui.put, toast = ui.toast, here = location.hash;
    var info = CATS.filter(function (c) { return c[0] === cat; })[0];
    function again() { ZE.myPhotos(ui, cat, id); }
    function fail() { toast('Nie udało się. Sprawdź, czy w telefonie jest wolne miejsce.'); }

    function adder(key) {
      function input(label, camera) {
        var f = h('input', { type: 'file', accept: 'image/*', hidden: 'hidden' });
        if (camera) f.setAttribute('capture', 'environment'); else f.multiple = true;
        f.onchange = function () {
          var files = [].slice.call(f.files); if (!files.length) return;
          toast('Zapisuję…');
          if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
          files.reduce(function (chain, file) {
            return chain.then(function () { return shrink(file); }).then(function (blob) {
              return save({ cat: key, title: '', date: day(new Date(camera || !file.lastModified ? Date.now() : file.lastModified)), blob: blob });
            });
          }, Promise.resolve()).then(function () { toast('Zapisane 📸'); again(); }, function () { fail(); again(); });
        };
        return h('label', { cls: 'btn block' }, label, f);
      }
      return h('div', {}, input('📷 Zrób zdjęcie', true), input('🖼️ Wybierz z galerii', false));
    }

    all().then(function (list) {
      if (location.hash !== here) return;
      urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = [];
      list.sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; });
      if (!info) return start(list);
      var mine = list.filter(function (p) { return p.cat === cat; });
      var one = mine.filter(function (p) { return String(p.id) === id; })[0];
      if (one) return view(one);
      var names = mine.map(function (p) { return p.title; }).filter(function (t, i, a) { return t && a.indexOf(t) === i; });
      var grid = h('div', { cls: 'gallery' });
      function fill(name) {
        grid.innerHTML = '';
        mine.filter(function (p) { return !name || p.title === name; }).forEach(function (p) {
          grid.appendChild(h('a', { href: '#/photos/' + cat + '/' + p.id }, h('img', { src: url(p), alt: p.title || 'Zdjęcie' }), h('small', {}, (p.title ? p.title + ' · ' : '') + nice(p.date))));
        });
      }
      var filter = names.length ? h('select', { cls: 'inp', 'aria-label': 'Pokaż nazwę', onchange: function () { fill(filter.value); } },
        [h('option', { value: '' }, 'Wszystkie zdjęcia')].concat(names.map(function (n) { return h('option', { value: n }, n); }))) : null;
      fill('');
      put(h('a', { href: '#/photos' }, '← Moje zdjęcia'), h('h1', {}, info[1] + ' ' + info[2]), adder(cat), filter,
        mine.length ? grid : h('p', { cls: 'muted' }, 'Jeszcze pusto. Dodaj pierwsze zdjęcie.'));
    }).catch(function () {
      if (location.hash === here) put(h('h1', {}, 'Moje zdjęcia'), h('p', {}, 'Ta przeglądarka nie pozwala zapisać zdjęć. Wyłącz tryb prywatny i spróbuj jeszcze raz.'));
    });

    function start(list) {
      put(h('h1', {}, '📸 Moje zdjęcia'), h('p', { cls: 'muted' }, 'Wybierz folder. Zdjęcia zapisują się tylko w tym telefonie, więc ważne zostaw też w swojej galerii.'),
        h('div', { cls: 'folders' }, CATS.map(function (c) {
          var mine = list.filter(function (p) { return p.cat === c[0]; });
          return h('a', { href: '#/photos/' + c[0] }, mine.length ? h('img', { src: url(mine[0]), alt: '' }) : h('span', {}, c[1]), h('b', {}, c[2]), h('small', {}, 'zdjęć: ' + mine.length));
        })));
    }

    function view(p) {
      var name = h('input', { cls: 'inp', placeholder: 'Nazwa, np. Mój kaktus', value: p.title, maxlength: '60' });
      var date = h('input', { cls: 'inp', type: 'date', value: p.date });
      var move = h('select', { cls: 'inp', 'aria-label': 'Folder' }, CATS.map(function (c) { var o = h('option', { value: c[0] }, c[2]); if (c[0] === p.cat) o.selected = true; return o; }));
      function keep() {
        p.title = name.value.trim(); p.date = date.value || p.date; p.cat = move.value;
        save(p).then(function () { toast('Zapisane'); if (p.cat !== cat) location.hash = '#/photos/' + p.cat + '/' + p.id; }, fail);
      }
      name.onchange = date.onchange = move.onchange = keep;
      put(h('a', { href: '#/photos/' + cat }, '← ' + info[2]), h('img', { cls: 'big', src: url(p), alt: p.title || 'Zdjęcie' }),
        h('p', {}, 'Nazwa'), name, h('p', { cls: 'muted' }, 'Ta sama nazwa przy kolejnych zdjęciach pokaże, jak coś rośnie albo się zmienia.'),
        h('p', {}, 'Kiedy zrobione'), date, h('p', {}, 'Folder'), move,
        h('button', { cls: 'btn ghost', onclick: function () {
          if (window.confirm('Usunąć to zdjęcie z aplikacji?')) remove(p.id).then(function () { location.hash = '#/photos/' + cat; }, fail);
        } }, '🗑️ Usuń zdjęcie'));
    }
  };
})();
