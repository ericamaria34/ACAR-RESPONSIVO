(function () {
  'use strict';

  var ATRASO_PADRAO = 800;

  function reduzMovimento() {
    return window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function abrir(link, href) {
    if (!href || href === '#') return;
    if (link.target === '_blank') {
      window.open(href, '_blank', 'noopener');
    } else {
      window.location.assign(href);
    }
  }

  function iniciar(link) {
    link.addEventListener('click', function (evento) {
      if (link.classList.contains('is-flash')) {
        evento.preventDefault();
        return;
      }
      if (reduzMovimento()) return;

      var href = link.getAttribute('href');
      var atraso = parseInt(link.getAttribute('data-rd-atraso'), 10);
      if (isNaN(atraso)) atraso = ATRASO_PADRAO;

      evento.preventDefault();
      link.classList.add('is-flash');

      window.setTimeout(function () {
        link.classList.remove('is-flash');
        abrir(link, href);
      }, atraso);
    });
  }

  function iniciarTodos() {
    var icones = document.querySelectorAll('.rede-icone');
    for (var i = 0; i < icones.length; i++) iniciar(icones[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarTodos);
  } else {
    iniciarTodos();
  }
})();