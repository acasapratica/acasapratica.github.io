// Casa Prática: prévia automática dos achadinhos, botão de topo e página ampliada. Sem rastreador, sem cookie.
(function () {
  // 1. Prévia no topo: um mini-card para cada bloco com data-atalho, na ordem da página
  //    (imagem 540 do card, nome do data-atalho e selo "publi" quando o card tem). O e-book vem por último.
  //    Âncoras soltas (como #receitas, dentro do e-book) não ganham mini-card.
  var lista = document.getElementById('lista-atalhos');
  var semMov = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var destaca = function (alvo) {
    var card = alvo && (alvo.closest('.card') || alvo);
    if (!card) return;
    card.classList.remove('destaque');
    void card.offsetWidth; // reinicia a animação se tocar de novo
    card.classList.add('destaque');
  };
  if (lista) {
    var blocos = [], ebook = [];
    document.querySelectorAll('[data-atalho]').forEach(function (el) {
      if (!el.id || el.classList.contains('ancora')) return;
      (el.classList.contains('ebook') ? ebook : blocos).push(el);
    });
    blocos.concat(ebook).forEach(function (el) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'mini';
      a.href = '#' + el.id;
      var caixa = document.createElement('span');
      caixa.className = 'mini-img';
      var foto = el.querySelector('img');
      if (foto) {
        var im = document.createElement('img');
        im.src = foto.getAttribute('src');
        im.alt = '';
        im.width = 270; im.height = 270;
        im.decoding = 'async';
        caixa.appendChild(im);
      }
      if (el.querySelector('.publi')) {
        var p = document.createElement('span');
        p.className = 'publi';
        p.textContent = 'publi';
        caixa.appendChild(p);
      }
      a.appendChild(caixa);
      var t = document.createElement('span');
      t.className = 'mini-nome';
      t.textContent = el.getAttribute('data-atalho');
      a.appendChild(t);
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        el.scrollIntoView({ behavior: semMov ? 'auto' : 'smooth', block: 'start' });
        if (history.pushState) history.pushState(null, '', '#' + el.id); else location.hash = el.id;
        destaca(el);
      });
      li.appendChild(a);
      lista.appendChild(li);
    });
  }
  // Link direto (/#potes, /#receitas...) também destaca o card.
  var pelaHash = function () {
    var id = decodeURIComponent(location.hash.slice(1));
    if (id) destaca(document.getElementById(id));
  };
  window.addEventListener('hashchange', pelaHash);
  pelaHash();

  // 2. Botão "Atalhos" aparece depois de rolar a página.
  var topo = document.querySelector('.btn-topo');
  var alvo = document.querySelector('.atalhos');
  if (topo && alvo) {
    var checa = function () {
      var fim = alvo.getBoundingClientRect().bottom;
      topo.classList.toggle('ver', fim < 0);
    };
    window.addEventListener('scroll', checa, { passive: true });
    checa();
  }

  // 3. Prévia do e-book: toque na página para ampliar.
  var dlg = document.getElementById('zoom');
  if (dlg && typeof dlg.showModal === 'function') {
    var img = dlg.querySelector('img');
    document.querySelectorAll('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        img.src = b.getAttribute('data-zoom');
        img.alt = b.querySelector('img').alt;
        dlg.showModal();
      });
    });
    dlg.addEventListener('click', function () { dlg.close(); });
  }
})();
