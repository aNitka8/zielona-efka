/* Relaksujące tło: muzyka robiona w telefonie (bez plików) i nagrania ptaków z iNaturalist (CC0). */
(function () {
  var ctx = null, out = null, timers = [], bird = null, on = false;
  var BIRDS = ['snd/kos.m4a', 'snd/drozd.m4a', 'snd/slowik.mp3'], k = 0;
  /* spokojne akordy: C-dur z septymą, a-moll, F-dur, G */
  var CHORDS = [[130.81, 196, 246.94, 329.63], [110, 164.81, 261.63, 329.63], [87.31, 174.61, 220, 329.63], [98, 146.83, 220, 293.66]];
  var BELLS = [523.25, 587.33, 659.25, 783.99, 880];
  function tone(freq, start, len, level, attack) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(level, start + attack);
    g.gain.linearRampToValueAtTime(0, start + len);
    o.connect(g); g.connect(out); o.start(start); o.stop(start + len + .1);
  }
  function music() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); out = ctx.createGain(); out.gain.value = 1; out.connect(ctx.destination);
    var i = 0;
    function chord() {
      var t = ctx.currentTime;
      CHORDS[i++ % CHORDS.length].forEach(function (f) { tone(f, t, 10, .028, 3.5); tone(f * 1.003, t, 10, .016, 4); });
    }
    function bell() { if (Math.random() < .6) tone(BELLS[Math.floor(Math.random() * BELLS.length)], ctx.currentTime, 4, .022, .05); }
    chord(); timers.push(setInterval(chord, 8000), setInterval(bell, 2600));
  }
  /* spokojna, ale motywująca: miękki rytm ok. 88 na minutę i jasne akordy */
  var MOVE = [[130.81, 261.63, 329.63, 392], [98, 246.94, 293.66, 392], [110, 261.63, 329.63, 440], [87.31, 261.63, 349.23, 440]];
  function pluck(freq, start, len, level) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, start); g.gain.linearRampToValueAtTime(level, start + .02); g.gain.exponentialRampToValueAtTime(.0001, start + len);
    o.connect(g); g.connect(out); o.start(start); o.stop(start + len + .1);
  }
  function kick(t) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(52, t + .18);
    g.gain.setValueAtTime(.11, t); g.gain.exponentialRampToValueAtTime(.0001, t + .3);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + .35);
  }
  function shaker(t, noise) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = 'highpass'; f.frequency.value = 6000;
    g.gain.setValueAtTime(.022, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + .1);
  }
  function rhythm() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); out = ctx.createGain(); out.gain.value = 1; out.connect(ctx.destination);
    var noise = ctx.createBuffer(1, ctx.sampleRate / 10, ctx.sampleRate), d = noise.getChannelData(0);
    for (var n = 0; n < d.length; n++) d[n] = Math.random() * 2 - 1;
    var beat = 60 / 88, i = 0, next = ctx.currentTime + .1;
    function bar() {
      var c = MOVE[i++ % MOVE.length], t = next;
      tone(c[0], t, beat * 4, .05, .08);
      c.slice(1).forEach(function (f) { tone(f, t, beat * 4.2, .014, .6); });
      for (var k = 0; k < 4; k++) {
        if (k % 2 === 0) kick(t + k * beat);
        shaker(t + (k + .5) * beat, noise);
      }
      [1, 2, 3, 2, 1, 2, 3, 2].forEach(function (p, k) { pluck(c[p] * 2, t + k * beat / 2, .5, k % 2 ? .016 : .028); });
      next += beat * 4;
    }
    function fill() { while (next < ctx.currentTime + 3) bar(); }
    fill(); timers.push(setInterval(fill, 500));
  }
  function birds() {
    bird = new Audio(BIRDS[k % BIRDS.length]); bird.volume = .22;
    bird.onended = function () { k++; if (on) timers.push(setTimeout(function () { if (on) birds(); }, 2500)); };
    var p = bird.play(); if (p) p.catch(function () {});
  }
  ZE.ambient = {
    start: function (mode, style) {
      this.stop();
      if (mode === 'off') return;
      on = true;
      if (mode !== 'birds') { if (style === 'move') rhythm(); else music(); }
      if (mode !== 'music') birds();
    },
    stop: function () {
      on = false; timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = [];
      if (bird) { bird.pause(); bird = null; }
      if (ctx) { ctx.close(); ctx = null; }
    }
  };
})();
