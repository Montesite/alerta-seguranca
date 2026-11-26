/* Alerta Segurança: header, gaveta, comparador e reveals (uma vez) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  /* Sombra no header ao sair do topo (IntersectionObserver, sem scroll listener) */
  var topo = document.getElementById('topo');
  var hero = document.getElementById('inicio');
  if (topo && hero && 'IntersectionObserver' in window) {
    var sentinela = document.createElement('div');
    sentinela.setAttribute('aria-hidden', 'true');
    sentinela.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none';
    hero.prepend(sentinela);
    new IntersectionObserver(function (e) {
      topo.classList.toggle('is-rolado', !e[0].isIntersecting);
    }).observe(sentinela);
  }

  /* WhatsApp flutuante: escondido (só no celular, via CSS) enquanto os botões do hero estão visíveis */
  var ctasHero = document.querySelector('.hero__ctas');
  if (ctasHero && 'IntersectionObserver' in window) {
    doc.classList.add('wa-esconde');
    new IntersectionObserver(function (e) {
      doc.classList.toggle('wa-esconde', e[0].isIntersecting);
    }).observe(ctasHero);
  }

  /* Gaveta mobile */
  var gaveta = document.getElementById('gaveta');
  var botaoMenu = document.querySelector('.topo__menu');
  var timerFecha;
  function setInert(v) {
    ['topo', 'conteudo'].forEach(function (id) { var el = document.getElementById(id); if (el) el.inert = v; });
    var r = document.querySelector('.rodape'); if (r) r.inert = v;
  }
  function abrir() {
    clearTimeout(timerFecha);
    gaveta.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { gaveta.classList.add('is-aberta'); });
    });
    botaoMenu.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setInert(true);
    var primeiro = gaveta.querySelector('a, button');
    if (primeiro) primeiro.focus({ preventScroll: true });
  }
  function fechar(devolverFoco) {
    gaveta.classList.remove('is-aberta');
    botaoMenu.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setInert(false);
    timerFecha = setTimeout(function () { gaveta.hidden = true; }, 320);
    if (devolverFoco) botaoMenu.focus({ preventScroll: true });
  }
  if (gaveta && botaoMenu) {
    botaoMenu.addEventListener('click', abrir);
    gaveta.addEventListener('click', function (ev) {
      var alvo = ev.target.closest('[data-fechar]');
      if (alvo) fechar(alvo.tagName === 'BUTTON' || alvo.classList.contains('gaveta__fundo'));
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !gaveta.hidden) fechar(true);
    });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', function (m) {
      if (m.matches && !gaveta.hidden) fechar(false);
    });
  }

  /* Comparador antes/depois: o range controla --pos */
  document.querySelectorAll('[data-comparar]').forEach(function (fig) {
    var range = fig.querySelector('input[type=range]');
    if (!range) return;
    function atualiza() { fig.style.setProperty('--pos', range.value + '%'); }
    range.addEventListener('input', atualiza);
    /* arrastar a partir de qualquer ponto da imagem (iOS só move pelo polegar invisível) */
    var arrastando = false;
    function moverPara(x) {
      var r = range.getBoundingClientRect();
      var v = Math.round(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
      range.value = v;
      atualiza();
    }
    range.addEventListener('pointerdown', function (ev) {
      arrastando = true;
      range.setPointerCapture(ev.pointerId);
      moverPara(ev.clientX);
    });
    range.addEventListener('pointermove', function (ev) { if (arrastando) moverPara(ev.clientX); });
    range.addEventListener('pointerup', function () { arrastando = false; });
    range.addEventListener('pointercancel', function () { arrastando = false; });
    atualiza();
  });

  /* Reveals (uma vez): foto do capítulo azul e cabo da trajetória */
  var alvos = document.querySelectorAll('.revela, [data-draw]');
  if (!('IntersectionObserver' in window)) {
    alvos.forEach(function (el) { el.classList.add('is-on'); });
    return;
  }
  /* clip-path recorta a caixa observada: observa o pai e liga o filho */
  var mapa = new Map();
  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) {
        (mapa.get(en.target) || []).forEach(function (el) { el.classList.add('is-on'); });
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.2 });
  alvos.forEach(function (el) {
    var obs = el.classList.contains('revela') ? el.parentElement : el;
    if (!mapa.has(obs)) mapa.set(obs, []);
    mapa.get(obs).push(el);
    io.observe(obs);
  });

  /* ---------- v2: efeitos ---------- */
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Entrada escalonada: cada grupo numera seus filhos (--i) */
  var grupos = [
    '.sec-cab', '.problema__texto', '.condo__texto', '.valores__mv', '.fatias', '.faixa__in > div', '.bento', '.traj__lista', '.canais', '.faq__intro', '.faq__lista', '.depo__grid'
  ];
  var rvs = [];
  grupos.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (el, i) {
        el.classList.add('rv');
        el.style.setProperty('--i', Math.min(i, 6));
        rvs.push(el);
      });
    });
  });
  ['.comparar', '.faixa__in > .btn'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { el.classList.add('rv'); rvs.push(el); });
  });
  var ioRv = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-on'); ioRv.unobserve(en.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  rvs.forEach(function (el) { ioRv.observe(el); });

  /* Pulso da trajetória só roda enquanto visível */
  var trilho = document.querySelector('[data-traj]');
  if (trilho) {
    new IntersectionObserver(function (e) {
      trilho.classList.toggle('is-vis', e[0].isIntersecting);
    }).observe(trilho);
  }

  /* Brilho que segue o cursor nas células de serviço (só transform via variáveis na própria célula) */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.cel').forEach(function (cel) {
      var raf = 0;
      cel.addEventListener('pointermove', function (ev) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = cel.getBoundingClientRect();
          cel.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
          cel.style.setProperty('--my', (ev.clientY - r.top) + 'px');
        });
      });
    });
  }

  /* Comparador: demonstra o arraste uma vez ao entrar na tela */
  var cmp = document.querySelector('[data-comparar]');
  if (cmp && !reduz) {
    var rng = cmp.querySelector('input[type=range]');
    var mexeu = false;
    rng.addEventListener('pointerdown', function () { mexeu = true; });
    rng.addEventListener('keydown', function () { mexeu = true; });
    var ioCmp = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      ioCmp.disconnect();
      var pontos = [50, 22, 74, 50];
      var dur = [700, 900, 700];
      var etapa = 0, t0 = 0;
      function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
      function passo(ts) {
        if (mexeu) return;
        if (!t0) t0 = ts;
        var t = Math.min(1, (ts - t0) / dur[etapa]);
        var v = pontos[etapa] + (pontos[etapa + 1] - pontos[etapa]) * ease(t);
        rng.value = Math.round(v);
        cmp.style.setProperty('--pos', v.toFixed(2) + '%');
        if (t >= 1) { etapa++; t0 = 0; if (etapa >= dur.length) return; }
        requestAnimationFrame(passo);
      }
      setTimeout(function () { requestAnimationFrame(passo); }, 500);
    }, { threshold: 0.6 });
    ioCmp.observe(cmp);
  }
})();
