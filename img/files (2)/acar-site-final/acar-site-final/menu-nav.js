(function () {
  'use strict';

  var nav = document.querySelector('.nav-principal');
  if (!nav) return;

  var botao = nav.querySelector('.nav-toggle');
  var menu = nav.querySelector('.menu');
  if (!botao || !menu) return;

  var ultimaLargura = 0;

  nav.classList.add('nav--js');

  function definirAberto(aberto, devolverFoco) {
    nav.classList.toggle('nav--aberto', aberto);
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    if (!aberto && devolverFoco) botao.focus();
  }

  // Os links cabem na mesma linha? (sem quebra e sem estourar a largura)
  function cabeNaLinha() {
    return nav.scrollWidth <= nav.clientWidth + 1;
  }

  // Testa o menu aberto em linha; se não couber, usa o hambúrguer.
  // Roda de forma síncrona, então não há "piscada" na tela.
  function ajustar() {
    nav.classList.remove('nav--compacta');
    definirAberto(false);
    if (!cabeNaLinha()) nav.classList.add('nav--compacta');
  }

  botao.addEventListener('click', function () {
    definirAberto(!nav.classList.contains('nav--aberto'));
  });

  // Esc fecha e devolve o foco ao botão
  nav.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && nav.classList.contains('nav--aberto')) {
      definirAberto(false, true);
    }
  });

  // Clicar em um link fecha o menu (útil em links de âncora)
  menu.addEventListener('click', function (evento) {
    if (evento.target.closest('a')) definirAberto(false);
  });

  // Clicar fora fecha
  document.addEventListener('click', function (evento) {
    if (!nav.contains(evento.target)) definirAberto(false);
  });

  // Tab para fora do menu fecha
  nav.addEventListener('focusout', function (evento) {
    if (evento.relatedTarget && !nav.contains(evento.relatedTarget)) {
      definirAberto(false);
    }
  });

  // Reavalia quando a largura muda (rotação, zoom, redimensionar)
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () {
      var largura = nav.clientWidth;
      if (largura === ultimaLargura) return;   // ignora mudança só de altura
      ultimaLargura = largura;
      window.requestAnimationFrame(ajustar);
    }).observe(nav);
  } else {
    window.addEventListener('resize', ajustar);
  }

  ajustar();

  // A fonte web muda a largura dos links: mede de novo quando carregar
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(ajustar);
  }
})();
