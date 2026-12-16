/* Dziennik Efki i codzienne przypomnienie. Wszystko zostaje w tym urządzeniu (localStorage). */
(function () {
  var MOODS = ['😊', '🙂', '😐', '😔', '😴'];
  var NAMES = ['świetnie', 'dobrze', 'tak sobie', 'smutno', 'zmęczona'];
  var WHAT = ['Czas na ćwiczenia', 'Czas na jogę', 'Podlej rośliny', 'Napisz w dzienniku', 'Czas na spacer'];
  var LINKS = ['#/moves', '#/yoga', '#/mine', '#/diary', '#/photos/spacery'];

  function two(n) { return ('0' + n).slice(-2); }
  function iso(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function nice(s) { return new Date(s + 'T12:00').toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function dayNumber(s) { return Math.floor(Date.parse(s + 'T00:00Z') / 86400000); }

  /* ui = { h, put, toast, mic, S, save } z app.js */
  ZE.diary = function (ui, editing) {
    var h = ui.h, S = ui.S, list = S.diary = S.diary || [];
    var old = list.filter(function (e) { return e.id === editing; })[0];
    var mood = old ? old.mood : '';
    var date = h('input', { cls: 'inp', type: 'date', 'aria-label': 'Data', value: old ? old.date : iso(new Date()) });
    var text = h('textarea', { cls: 'inp', rows: '5', maxlength: '4000', 'aria-label': 'Wpis', placeholder: 'Co dziś u Ciebie? Co urosło, kogo widziałaś na spacerze…' });
    text.value = old ? old.text : '';
    var moods = h('div', { cls: 'moods' }, MOODS.map(function (m, i) {
      return h('button', { cls: m === mood ? 'on' : '', title: NAMES[i], 'aria-label': NAMES[i], onclick: function (ev) {
        mood = mood === m ? '' : m;
        [].forEach.call(moods.children, function (b) { b.className = ''; });
        if (mood) ev.currentTarget.className = 'on';
      } }, m);
    }));
    /* dyktowanie dopisuje do tekstu, nie kasuje tego, co już jest */
    var said = { value: '' };
    var talk = ui.mic(said, function () { text.value = (text.value ? text.value.replace(/\s+$/, '') + ' ' : '') + said.value; });

    function keep() {
      var t = text.value.trim();
      if (!t && !mood) { ui.toast('Napisz coś albo wybierz buźkę'); return; }
      var entry = old || { id: Date.now() };
      entry.date = date.value || iso(new Date()); entry.mood = mood; entry.text = t;
      if (!old) list.push(entry);
      if (!ui.save()) return;
      ui.toast('Zapisane w dzienniku 📔');
      ZE.diary(ui, 0);
    }
    function moved(s) {
      var n = ((S.moved || {})[dayNumber(s)] || []).length, j = ((S.yoga || {})[dayNumber(s)] || []).length;
      return n || j ? h('p', { cls: 'muted' }, [n ? '💪 ćwiczenia: ' + n : '', j ? '🧘 joga: ' + j : ''].filter(Boolean).join(' · ')) : null;
    }
    var entries = list.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; }).map(function (e) {
      return h('div', { cls: 'card entry' }, h('b', {}, (e.mood ? e.mood + ' ' : '') + nice(e.date)), h('p', {}, e.text), moved(e.date),
        h('div', { cls: 'row' },
          h('button', { cls: 'btn ghost', onclick: function () { ZE.diary(ui, e.id); window.scrollTo(0, 0); } }, '✏️ Popraw'),
          h('button', { cls: 'btn ghost', onclick: function () {
            if (!window.confirm('Usunąć ten wpis?')) return;
            S.diary = list.filter(function (x) { return x !== e; }); ui.save(); ZE.diary(ui, 0);
          } }, '🗑️ Usuń')));
    });
    ui.put(h('h1', {}, '📔 Dziennik Efki'), h('p', { cls: 'muted' }, 'Wpisy zostają tylko w tym telefonie.'),
      h('div', { cls: 'card' }, h('b', {}, old ? 'Poprawiasz wpis' : 'Nowy wpis'), date, moods, text,
        h('div', { cls: 'row' }, h('button', { cls: 'btn', onclick: keep }, '💾 Zapisz'), talk,
          old ? h('button', { cls: 'btn ghost', onclick: function () { ZE.diary(ui, 0); } }, 'Anuluj') : null)),
      entries.length ? entries : h('p', { cls: 'muted' }, 'Jeszcze pusto. Pierwszy wpis może być bardzo krótki.'));
  };

  /* ===== Przypomnienie ===== */
  /* najbliższa godzina przypomnienia jako 20261217T180000 (czas w telefonie) */
  function stamp(time, plus) {
    var p = time.split(':'), d = new Date(); d.setHours(+p[0], +p[1] + plus, 0, 0);
    return iso(d).replace(/-/g, '') + 'T' + two(d.getHours()) + two(d.getMinutes()) + '00';
  }
  function google(r) {
    var zone = window.Intl ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'Europe/Warsaw';
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(WHAT[r.what] + ' 🌿') +
      '&dates=' + stamp(r.time, 0) + '/' + stamp(r.time, 10) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY') + '&ctz=' + encodeURIComponent(zone);
  }
  function ics(r) {
    var title = WHAT[r.what];
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Swiat Eko Efki//PL', 'BEGIN:VEVENT',
      'UID:efka-' + r.what + '-' + r.time.replace(':', '') + '@swiat-eko-efki',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''),
      'DTSTART:' + stamp(r.time, 0), 'DTEND:' + stamp(r.time, 10), 'RRULE:FREQ=DAILY', 'SUMMARY:' + title,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + title, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  /* kartka na ekranie Start: po wybranej godzinie, raz dziennie */
  ZE.remindCard = function (ui) {
    var h = ui.h, S = ui.S, r = S.remind, now = new Date();
    if (!r || S.remindSeen === iso(now) || two(now.getHours()) + ':' + two(now.getMinutes()) < r.time) return null;
    var card = h('div', { cls: 'card remind' }, h('b', {}, '⏰ ' + WHAT[r.what]),
      h('div', { cls: 'row' }, h('a', { cls: 'btn', href: LINKS[r.what] }, 'Otwórz'),
        h('button', { cls: 'btn ghost', onclick: function () { S.remindSeen = iso(new Date()); ui.save(); card.remove(); } }, '✓ Zrobione')));
    return card;
  };
  ZE.remind = function (ui) {
    var h = ui.h, S = ui.S, r = S.remind;
    var what = h('select', { cls: 'inp', 'aria-label': 'O czym przypomnieć' }, WHAT.map(function (w, i) {
      var o = h('option', { value: String(i) }, w); if (r && r.what === i) o.selected = true; return o;
    }));
    var time = h('input', { cls: 'inp', type: 'time', 'aria-label': 'Godzina', value: r ? r.time : '18:00' });
    function current() { return { what: +what.value, time: time.value || '18:00' }; }
    function keep() { S.remind = current(); delete S.remindSeen; return ui.save(); }
    ui.put(h('h1', {}, '⏰ Codzienne przypomnienie'),
      h('div', { cls: 'card' }, h('p', {}, 'O czym przypomnieć?'), what, h('p', {}, 'O której godzinie?'), time),
      h('h2', {}, 'Żeby telefon zadzwonił'),
      h('p', { cls: 'muted' }, 'Apka sama nie obudzi telefonu, gdy jest zamknięta. Dlatego wpisz przypomnienie do kalendarza – wybierz jeden przycisk i w kalendarzu naciśnij „Zapisz” lub „Dodaj”.'),
      h('button', { cls: 'btn block', onclick: function () { keep(); window.open(google(current()), '_blank', 'noopener'); } }, '📅 Kalendarz Google (Android)'),
      h('button', { cls: 'btn block', onclick: function () {
        keep();
        var a = h('a', { href: URL.createObjectURL(new Blob([ics(current())], { type: 'text/calendar' })), download: 'przypomnienie-efki.ics' });
        document.body.appendChild(a); a.click(); a.remove();
      } }, '🍏 Kalendarz w iPhonie'),
      h('h2', {}, 'Albo tylko w apce'),
      h('p', { cls: 'muted' }, 'Po tej godzinie na ekranie Start pojawi się kartka z przypomnieniem.'),
      h('button', { cls: 'btn ghost block', onclick: function () { if (keep()) ui.toast('Przypomnę w apce o ' + S.remind.time); } }, '💾 Zapisz w apce'),
      r ? h('button', { cls: 'btn ghost block', onclick: function () { delete S.remind; ui.save(); ui.toast('Wyłączone w apce'); ZE.remind(ui); } }, '🔕 Wyłącz w apce') : null,
      r ? h('p', { cls: 'muted' }, 'Przypomnienie z kalendarza usuwa się w kalendarzu.') : null);
  };
})();
