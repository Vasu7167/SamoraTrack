// Drop AR (2 Dec 2026): Brazilian Portuguese, and Spanish for Latin America
// or for Spain, wherever SAM's languages are offered.
(function () {
  'use strict';
  if (typeof G32_LANGS === 'undefined' || !Array.isArray(G32_LANGS)) return;
  var add = [
    { code: 'es-419', name: 'Spanish (Latin America)', native: 'Español (Latinoamérica)' },
    { code: 'es-ES', name: 'Spanish (Spain)', native: 'Español (España)' },
    { code: 'pt-BR', name: 'Portuguese (Brazil)', native: 'Português (Brasil)' }
  ];
  var at = G32_LANGS.findIndex(function (l) { return l.code === 'es'; });
  add.forEach(function (l, i) { if (!G32_LANGS.some(function (x) { return x.code === l.code; })) G32_LANGS.splice(at >= 0 ? at + 1 + i : G32_LANGS.length, 0, l); });
  var es = G32_LANGS.find(function (l) { return l.code === 'es'; });
  if (es && es.name === 'Spanish') es.name = 'Spanish (neutral)';
})();
