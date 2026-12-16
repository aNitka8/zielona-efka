/* Ruszające się rysunki do ćwiczeń i jogi.
   Poza = 11 punktów "x,y": głowa, szyja, biodra, łokieć A, dłoń A, łokieć B, dłoń B, kolano A, stopa A, kolano B, stopa B.
   Każdy rysunek: [dodatki w tle, poza 1, poza 2]. Obrazek 200×130, podłoga na wysokości 118. */
(function () {
  var P = {
    bed: '<rect x="8" y="104" width="184" height="12" rx="6" fill="#c9b8e8"/><rect x="14" y="94" width="30" height="11" rx="5" fill="#fff" stroke="#c9b8e8"/>',
    mat: '<rect x="12" y="116" width="176" height="6" rx="3" fill="#f2a7b8"/>',
    sofa: '<rect x="48" y="50" width="20" height="62" rx="9" fill="#e8a86b"/><rect x="50" y="88" width="88" height="24" rx="8" fill="#f0bc86"/>',
    chair: '<path d="M70 46V118M70 90H122M122 90V118" stroke="#a9744a" stroke-width="6" fill="none" stroke-linecap="round"/>',
    chairFront: '<path d="M70 50V118M130 50V118M70 90H130M70 58H130" stroke="#a9744a" stroke-width="5" fill="none" stroke-linecap="round"/>',
    wall: '<rect x="166" y="8" width="14" height="110" rx="3" fill="#d9cdbf"/>',
    counter: '<rect x="138" y="66" width="54" height="8" rx="3" fill="#a9744a"/><path d="M148 74V118M184 74V118" stroke="#a9744a" stroke-width="5"/>',
    plant: '<path d="M160 100h24l-4 18h-16z" fill="#e58a52"/><path d="M172 100V74M172 88q-12 0-12-12M172 84q12 0 12-12" stroke="#4aa85a" stroke-width="7" fill="none" stroke-linecap="round"/>',
    can: '<path d="M0 0" />',
    sun: '<circle cx="170" cy="26" r="13" fill="#ffd34d"/><path d="M170 6v-4M170 46v4M150 26h-4M190 26h4M156 12l-3-3M184 40l3 3M184 12l3-3M156 40l-3 3" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/>',
    note: '<text x="24" y="40" font-size="24" fill="#c2569a">♪</text><text x="164" y="30" font-size="20" fill="#7a5ad1">♫</text>',
    pillow: '<ellipse cx="100" cy="72" rx="12" ry="14" fill="#f7d36b"/>',
    air: '<path d="M126 40q14-8 24 0M128 52q18-6 30 2" stroke="#6bb8d6" stroke-width="3" fill="none" stroke-linecap="round"/>',
    zzz: '<text x="150" y="50" font-size="20" fill="#7a8fd1">z z z</text>'
  };
  function m(base, changes) { var a = base.split(' '); Object.keys(changes).forEach(function (i) { a[i] = changes[i]; }); return a.join(' '); }

  /* pozy bazowe */
  var lie = '30,92 44,98 100,100 62,104 80,104 62,104 80,104 130,101 164,101 130,101 164,101';
  var back = '30,92 44,98 96,100 60,103 74,104 60,103 74,104 118,74 132,102 122,74 138,102';
  var stand = '100,24 100,40 100,74 90,56 88,74 110,56 112,74 94,96 92,116 106,96 108,116';
  var sit = '82,38 82,54 84,88 92,70 104,80 92,70 104,80 118,88 118,116 122,88 124,116';
  var sitF = '100,36 100,52 100,86 84,66 80,82 116,66 120,82 84,92 82,116 116,92 118,116';
  var sofa = '80,42 80,58 84,88 92,74 106,82 92,74 106,82 116,90 118,116 120,90 124,116';
  var wallP = '110,34 118,48 112,80 136,54 164,52 136,58 164,58 106,98 98,116 112,98 108,116';
  var four = '60,62 74,70 118,76 72,92 68,116 78,92 76,116 120,112 150,114 124,112 154,114';
  var floorSit = '100,44 100,60 100,100 84,78 90,104 116,78 110,104 62,106 96,114 138,106 104,114';

  var D = {
    'Przeciąganie jak kot': ['bed', lie, m(lie, { 3: '24,100', 4: '8,98', 5: '24,100', 6: '8,98', 8: '180,101', 10: '180,101' })],
    'Kółka stopami': ['bed', m(lie, { 8: '160,94', 10: '166,104' }), m(lie, { 8: '166,104', 10: '160,94' })],
    'Kolana do brzucha': ['bed', back, m(back, { 3: '70,86', 4: '90,78', 5: '70,86', 6: '90,78', 7: '84,70', 8: '112,80', 9: '88,70', 10: '116,80' })],
    'Leniwy mostek': ['bed', back, m(back, { 2: '96,80', 7: '124,70', 9: '128,70' })],
    'Oddech brzuchem': ['bed air', m(back, { 3: '62,84', 4: '82,94', 2: '96,100' }), m(back, { 3: '62,80', 4: '82,86', 2: '96,94' })],
    'Prostowanie nóg': ['sofa', sofa, m(sofa, { 7: '118,88', 8: '152,86' })],
    'Skręt z oparciem': ['sofa', sofa, m(sofa, { 0: '74,42', 3: '66,66', 4: '56,62', 5: '96,70', 6: '76,78' })],
    'Ściskanie poduszki': ['chairFront pillow', m(sitF, { 3: '72,70', 4: '86,72', 5: '128,70', 6: '114,72' }), m(sitF, { 3: '76,70', 4: '94,72', 5: '124,70', 6: '106,72' })],
    'Palce i pięty': ['sofa', m(sofa, { 8: '120,110', 10: '126,116' }), m(sofa, { 7: '116,86', 8: '114,110', 9: '120,86', 10: '118,110' })],
    'Luźny kark': ['chairFront', m(sitF, { 0: '88,38' }), m(sitF, { 0: '112,38' })],
    'Krążenie ramion': ['chairFront', m(sitF, { 1: '100,54', 3: '82,70', 5: '118,70' }), m(sitF, { 1: '100,48', 3: '80,58', 4: '80,74', 5: '120,58', 6: '120,74' })],
    'Sięganie do sufitu': ['chairFront', m(sitF, { 3: '84,32', 4: '84,6' }), m(sitF, { 5: '116,32', 6: '116,6' })],
    'Marsz na siedząco': ['chair', m(sit, { 7: '116,72', 8: '118,98', 4: '108,68' }), m(sit, { 9: '120,72', 10: '124,98', 6: '108,68' })],
    'Dłonie po pracy': ['chairFront', m(sitF, { 3: '74,70', 4: '66,58', 5: '126,70', 6: '134,58' }), m(sitF, { 3: '74,70', 4: '62,52', 5: '126,70', 6: '138,52' })],
    'Pompki od ściany': ['wall', wallP, m(wallP, { 0: '132,38', 1: '136,52', 2: '122,82', 3: '132,72', 5: '132,76' })],
    'Na jednej nodze': ['wall', m(stand, { 5: '134,48', 6: '164,48' }), m(stand, { 5: '134,48', 6: '164,48', 7: '80,86', 8: '84,106' })],
    'Rozciąganie łydek': ['wall', m(wallP, { 7: '96,98', 8: '72,116', 9: '134,96', 10: '128,116' }), m(wallP, { 0: '124,40', 1: '130,54', 2: '114,86', 3: '144,68', 5: '144,72', 7: '94,102', 8: '72,116', 9: '138,96', 10: '128,116' })],
    'Konewkowy przysiad': ['plant', m(stand, { 5: '118,56', 6: '134,66' }), '108,46 104,60 90,90 98,76 110,88 124,70 144,82 118,90 100,116 122,92 112,116'],
    'Spacer z konewką': ['plant', m(stand, { 0: '72,24', 1: '72,40', 2: '72,74', 3: '62,56', 4: '60,72', 5: '88,54', 6: '104,62', 7: '84,94', 8: '92,116', 9: '64,96', 10: '52,116' }), m(stand, { 0: '72,26', 1: '72,42', 2: '72,76', 3: '64,58', 4: '66,74', 5: '88,56', 6: '106,66', 7: '64,96', 8: '52,116', 9: '82,94', 10: '92,116' })],
    'Powitanie słońca przy oknie': ['sun', stand, m(stand, { 3: '80,26', 4: '86,6', 5: '120,26', 6: '114,6' })],
    'Na palce, gdy woda się gotuje': ['counter', m(stand, { 5: '120,56', 6: '140,66' }), '100,16 100,32 100,66 90,48 88,66 120,48 140,66 96,88 96,110 104,88 104,110'],
    'Taniec do jednej piosenki': ['note', '92,26 96,42 104,74 74,40 62,22 120,56 136,44 86,94 76,116 120,92 126,114', '108,26 104,42 96,74 80,56 64,44 126,40 138,22 80,92 74,114 114,94 124,116'],
    'Kot i krowa': ['mat', m(four, { 0: '58,54', 1: '74,70', 2: '118,74' }), m(four, { 0: '64,86', 1: '76,68', 2: '116,72' })],
    'Pozycja dziecka': ['mat', '46,108 60,104 116,100 44,112 24,114 44,112 24,114 90,114 128,114 90,114 128,114', '46,110 60,106 116,104 44,113 22,114 44,113 22,114 88,114 128,114 88,114 128,114'],
    'Kaktus': ['chairFront', m(sitF, { 3: '74,56', 4: '74,30', 5: '126,56', 6: '126,30' }), m(sitF, { 3: '68,58', 4: '62,32', 5: '132,58', 6: '138,32' })],
    'Góra': ['mat', stand, m(stand, { 0: '100,20', 1: '100,36', 3: '86,52', 4: '80,68', 5: '114,52', 6: '120,68' })],
    'Drzewo przy ścianie': ['wall', m(stand, { 5: '134,48', 6: '164,48', 7: '72,90', 8: '96,98' }), m(stand, { 3: '84,28', 4: '96,8', 5: '134,48', 6: '164,48', 7: '72,90', 8: '96,98' })],
    'Skręt na krześle': ['chair', sit, m(sit, { 0: '76,38', 3: '68,66', 4: '70,80', 5: '100,70', 6: '114,86' })],
    'Skłon na krześle': ['chair', sit, '122,82 110,76 84,88 118,94 126,112 122,94 132,112 118,88 118,116 122,88 124,116'],
    'Ręce orła': ['chairFront', m(sitF, { 3: '102,70', 4: '92,50', 5: '98,70', 6: '108,50' }), m(sitF, { 3: '102,60', 4: '92,38', 5: '98,60', 6: '108,38' })],
    'Leniwy pies przy blacie': ['counter', m(stand, { 0: '96,28', 1: '96,44', 2: '94,76', 3: '114,56', 4: '138,66', 5: '114,58', 6: '138,68' }), '98,70 90,62 50,72 116,66 140,66 116,68 140,68 54,94 56,116 62,94 68,116'],
    'Motyl': ['mat pillow2', floorSit, m(floorSit, { 0: '100,48', 1: '100,64', 7: '58,112', 9: '142,112' })],
    'Skręt leżąc': ['mat', m(lie, { 0: '30,106', 1: '44,110', 2: '98,110', 3: '50,96', 4: '52,82', 5: '62,114', 6: '82,114', 7: '108,82', 8: '132,96', 9: '112,84', 10: '136,100' }), m(lie, { 0: '30,106', 1: '44,110', 2: '98,110', 3: '50,96', 4: '52,82', 5: '62,114', 6: '82,114', 7: '128,100', 8: '122,114', 9: '132,104', 10: '128,114' })],
    'Nogi na ścianie': ['mat wall', '42,106 58,110 138,110 80,114 100,114 80,114 100,114 152,78 164,42 156,82 166,50', '42,106 58,110 138,110 74,100 68,86 80,114 100,114 154,74 164,36 160,78 166,44'],
    'Szczęśliwe dziecko': ['mat', '30,104 46,110 98,110 66,100 100,80 68,102 104,84 112,86 100,66 120,92 110,72', '30,102 46,108 96,108 64,96 94,76 66,98 98,80 106,82 92,62 114,88 104,68'],
    'Oddech 4 i 6': ['mat air', m(floorSit, { 0: '100,46', 1: '100,62' }), m(floorSit, { 0: '100,38', 1: '100,54', 3: '80,74', 5: '120,74' })],
    'Leżenie do woli (savasana)': ['mat zzz', m(lie, { 0: '30,106', 1: '44,110', 2: '98,110', 3: '64,116', 4: '84,116', 5: '64,116', 6: '84,116', 7: '130,112', 8: '166,112', 9: '130,112', 10: '166,112' }), m(lie, { 0: '30,105', 1: '44,108', 2: '98,110', 3: '64,116', 4: '84,116', 5: '64,116', 6: '84,116', 7: '130,112', 8: '166,112', 9: '130,112', 10: '166,112' })]
  };
  P.pillow2 = '<ellipse cx="62" cy="116" rx="13" ry="6" fill="#f7d36b"/><ellipse cx="138" cy="116" rx="13" ry="6" fill="#f7d36b"/>';

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function anim(attr, a, b) { return still || a === b ? '' : '<animate attributeName="' + attr + '" values="' + a + ';' + b + ';' + a + '" dur="3.2s" repeatCount="indefinite"/>'; }
  function limb(a, b, idx, color, w) {
    var d = function (p) { return 'M' + idx.map(function (i) { return p[i]; }).join('L'); };
    return '<path d="' + d(a) + '" stroke="' + color + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round">' + anim('d', d(a), d(b)) + '</path>';
  }
  function head(a, b) {
    function c(r, dx, dy, color) {
      var p = a[0].split(','), q = b[0].split(','), x = +p[0] + dx, y = +p[1] + dy, x2 = +q[0] + dx, y2 = +q[1] + dy;
      return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '">' + anim('cx', x, x2) + anim('cy', y, y2) + '</circle>';
    }
    return c(6, -7, -9, '#6b3f2a') + c(11, 0, -1.5, '#6b3f2a') + c(9, 1, 1, '#f3c29a');
  }
  ZE.draw = function (name) {
    var x = D[name] || D[(ZE.alias || {})[name]]; if (!x) return '';
    var a = x[1].split(' '), b = x[2].split(' ');
    return '<svg viewBox="0 0 200 130" role="img" aria-label="Rysunek: ' + name + '">' + x[0].split(' ').map(function (k) { return k === 'pillow' ? '' : P[k] || ''; }).join('') +
      limb(a, b, [1, 5, 6], '#d99a72', 7) + limb(a, b, [2, 9, 10], '#4a6f8f', 9) +
      limb(a, b, [1, 2], '#2f9e6b', 15) + limb(a, b, [2, 7, 8], '#35597a', 10) +
      head(a, b) + limb(a, b, [1, 3, 4], '#f3c29a', 7) + (/pillow( |$)/.test(x[0]) ? P.pillow : '') + '</svg>';
  };
  ZE.drawings = D;
})();
