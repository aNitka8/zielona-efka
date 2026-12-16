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
  function birds() {
    bird = new Audio(BIRDS[k % BIRDS.length]); bird.volume = .22;
    bird.onended = function () { k++; if (on) timers.push(setTimeout(function () { if (on) birds(); }, 2500)); };
    var p = bird.play(); if (p) p.catch(function () {});
  }
  ZE.ambient = {
    start: function (mode) {
      this.stop();
      if (mode === 'off') return;
      on = true;
      if (mode !== 'birds') music();
      if (mode !== 'music') birds();
    },
    stop: function () {
      on = false; timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = [];
      if (bird) { bird.pause(); bird = null; }
      if (ctx) { ctx.close(); ctx = null; }
    }
  };
})();
