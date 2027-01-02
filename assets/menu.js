/* Menú lateral de PedagoIA: un solo archivo para todas las páginas. */
(function () {
  var MENU = [
    { t: 'Portada', h: '/' },
    { t: 'Actualidad', h: '/actualidad', k: ['actualidad'], s: [
      { t: 'Noticias', h: '/actualidad' },
      { t: 'Legislación', h: '/actualidad#legislacion' }
    ] },
    { t: 'Artículos', h: '/articulos', k: ['articulos', 'series'], s: [
      { t: 'El tutor socrático y las 2 sigmas', h: '/series/el-tutor-socratico-y-las-2-sigmas' },
      { t: 'Hacia una pedagogía de la IA', h: '/series/hacia-una-pedagogia-de-la-ia' },
      { t: 'Evaluación y aprendizaje visible', h: '/series/evaluacion-y-aprendizaje-visible' },
      { t: 'Diseño del aprendizaje en tiempos de IA', h: '/series/diseno-del-aprendizaje-en-tiempos-de-ia' },
      { t: 'IA y marco legal educativo', h: '/series/ia-y-marco-legal-educativo' },
      { t: 'Padres ante la IA', h: '/series/padres-ante-la-ia' },
      { t: 'IA para septiembre', h: '/series/ia-para-septiembre' },
      { t: 'Todos los artículos', h: '/articulos', todo: 1 }
    ] },
    { t: 'Vídeos', h: '/videos', k: ['videos'] },
    { t: 'Utilidades gratis', h: '/utilidades', k: ['utilidades', 'sintaxis-en-cajas'], s: [
      { t: 'Sintaxis en cajas con IA', h: '/utilidades#u-sintaxis' },
      { t: 'Barajador de exámenes con IA', h: '/utilidades#u-barajador' },
      { t: 'Concurso de repaso con IA', h: '/utilidades#u-concurso' },
      { t: 'Speaking en clase B1·B2', h: '/utilidades#u-speaking' },
      { t: 'Todas las utilidades', h: '/utilidades', todo: 1 }
    ] },
    { t: 'Productos', h: '/productos', k: ['productos', 'pau-english-ai-lab', 'clasicos'], s: [
      { t: 'PAU English AI Lab', h: '/pau-english-ai-lab', k: ['pau-english-ai-lab'] },
      { t: 'Andalucía', h: 'https://pauenglishlab.pedagoia.com', sub: 1 },
      { t: 'Madrid', h: 'https://madrid.pauenglishlab.pedagoia.com/', sub: 1 },
      { t: 'Clásicos con Escape Rooms', h: '/productos#clasicos', k: ['clasicos'] },
      { t: 'Todos los productos', h: '/productos', todo: 1 }
    ] },
    { t: 'Formación', h: '/formacion', k: ['formacion'] },
    { t: 'Libros', h: '/libros', k: ['libros'] },
    { t: 'Sobre mí', h: '/sobre-mi', k: ['sobre-mi', 'filosofia'] }
  ];

  var ICON = {
    'Portada': 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    'Actualidad': 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4',
    'Artículos': 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
    'Vídeos': 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
    'Utilidades gratis': 'M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 1-2-2z',
    'Productos': 'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9',
    'Formación': 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5',
    'Libros': 'M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z',
    'Sobre mí': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6'
  };

  var css = [
    '.pmenu{position:fixed;top:0;left:0;bottom:0;width:256px;z-index:1200;display:flex;flex-direction:column;background:#0D1B3D;color:#fff;font-family:"DM Sans",system-ui,sans-serif;box-shadow:1px 0 0 rgba(255,255,255,.06)}',
    '.pmenu *{box-sizing:border-box}',
    '.pmenu-logo{display:flex;align-items:center;gap:10px;padding:22px 22px 18px;color:#fff;text-decoration:none}',
    '.pmenu-logo svg{width:40px;height:35px;flex:none}',
    '.pmenu-logo b{font-family:Poppins,"DM Sans",sans-serif;font-size:1.3rem;font-weight:700;letter-spacing:-.01em}.pmenu-logo b span{color:#42C7D6}',
    '.pmenu-nav{flex:1;overflow-y:auto;padding:4px 12px 12px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.18) transparent}',
    '.pmenu-nav ul{list-style:none;margin:0;padding:0}',
    '.pmenu-fila{display:flex;align-items:center;border-radius:12px}',
    '.pmenu-fila>a{flex:1;display:flex;align-items:center;gap:12px;min-height:44px;padding:9px 10px;color:rgba(255,255,255,.86);text-decoration:none;font-size:.95rem;font-weight:600;border-radius:12px}',
    '.pmenu-fila>a svg{width:19px;height:19px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;opacity:.85}',
    '.pmenu-fila:hover{background:rgba(255,255,255,.06)}.pmenu-fila>a:hover{color:#fff}',
    '.pmenu-fila.activa{background:rgba(66,199,214,.14)}.pmenu-fila.activa>a{color:#fff}.pmenu-fila.activa>a svg{color:#42C7D6;opacity:1}',
    '.pmenu-flecha{flex:none;width:40px;height:40px;margin-right:2px;display:grid;place-items:center;border:0;background:none;color:rgba(255,255,255,.7);border-radius:10px;cursor:pointer}',
    '.pmenu-flecha:hover{background:rgba(255,255,255,.08);color:#fff}',
    '.pmenu-flecha svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;transition:transform .2s}',
    '.pmenu-flecha[aria-expanded="true"] svg{transform:rotate(180deg)}',
    '.pmenu-sub{display:none;margin:2px 0 8px 21px;padding-left:12px;border-left:1px solid rgba(255,255,255,.14)}',
    '.pmenu-sub.abierta{display:block}',
    '.pmenu-sub a{display:block;padding:7px 10px;color:rgba(255,255,255,.72);text-decoration:none;font-size:.87rem;line-height:1.3;border-radius:8px}',
    '.pmenu-sub a:hover{color:#fff;background:rgba(255,255,255,.06)}',
    '.pmenu-sub a.sub{padding-left:24px;font-size:.84rem}.pmenu-sub a.sub:before{content:"· ";color:#42C7D6}',
    '.pmenu-sub a.todo{color:#42C7D6;font-weight:700}',
    '.pmenu-sub a.activa{color:#fff;font-weight:700;background:rgba(66,199,214,.14)}',
    '.pmenu-pie{padding:14px 18px 20px;border-top:1px solid rgba(255,255,255,.08)}',
    '.pmenu-boletin{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:999px;background:#00A6B5;color:#fff;text-decoration:none;font-family:Poppins,"DM Sans",sans-serif;font-weight:700;font-size:.92rem;box-shadow:0 8px 20px rgba(0,166,181,.28)}',
    '.pmenu-boletin:hover{background:#0bb8c7}',
    '.pmenu-pie small{display:block;margin-top:8px;text-align:center;color:rgba(255,255,255,.6);font-size:.76rem}',
    '.pmenu a:focus-visible,.pmenu button:focus-visible{outline:2px solid #42C7D6;outline-offset:2px}',
    '.pmenu-cerrar{display:none}',
    '.pmenu-velo{display:none}',
    '@media(min-width:768px){body.con-pmenu{padding-left:256px}body.con-pmenu .header{display:none}}',
    '@media(min-width:768px) and (max-width:1099.98px){.pmenu{width:228px}body.con-pmenu{padding-left:228px}.pmenu-fila>a{font-size:.9rem;gap:10px}.pmenu-sub{margin-left:18px}}',
    '@media(max-width:767.98px){.pmenu{transform:translateX(-102%);transition:transform .25s ease;width:min(300px,86vw);box-shadow:0 0 40px rgba(0,0,0,.35)}',
    '.pmenu.abierto{transform:none}',
    '.pmenu-cerrar{display:grid;place-items:center;position:absolute;top:16px;right:12px;width:40px;height:40px;border:0;border-radius:10px;background:rgba(255,255,255,.08);color:#fff;cursor:pointer}',
    '.pmenu-cerrar svg{width:18px;height:18px;stroke:currentColor;stroke-width:2;fill:none}',
    '.pmenu-velo{position:fixed;inset:0;z-index:1150;background:rgba(13,27,61,.45);opacity:0;pointer-events:none;transition:opacity .25s}',
    '.pmenu-velo.abierto{display:block;opacity:1;pointer-events:auto}',
    'body.con-pmenu .header .navlinks{display:none!important}}',
    '@media(max-width:767.98px){.pmenu-velo{display:block}}'
  ].join('\n');

  function limpia(p) {
    p = (p || '/').replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '').replace(/\/+$/, '');
    return p || '/';
  }
  var aqui = limpia(location.pathname);
  var hashAqui = location.hash;
  var partes = aqui.split('/').filter(Boolean);
  var primera = partes[0] || '';

  function esActiva(it) {
    if (it.h.indexOf('http') === 0) return false;
    var hp = it.h.split('#');
    if (limpia(hp[0]) !== aqui) return false;
    return hp[1] ? hashAqui === '#' + hp[1] : !hashAqui || it.todo;
  }
  function esDeSeccion(it) {
    if (it.h === '/') return aqui === '/';
    return (it.k || []).indexOf(primera) > -1;
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* El menú ocupa 228-256 px: las reglas de la página que dependen del ancho
     de la ventana se adelantan esa misma cantidad, para que nada se desborde. */
  function ajustarPuntosDeCorte() {
    var tramos = [[768, 1099, 228], [1100, 100000, 256]];
    Array.prototype.forEach.call(document.styleSheets, function (hoja) {
      var reglas;
      try { reglas = hoja.cssRules; } catch (e) { return; }
      if (!reglas || (hoja.ownerNode && hoja.ownerNode.id === 'pmenu-css')) return;
      var nuevas = [];
      Array.prototype.forEach.call(reglas, function (r) {
        if (!r.media || !r.cssRules) return;
        var m = /^\(max-width:\s*(\d+(?:\.\d+)?)px\)$/.exec((r.conditionText || r.media.mediaText).trim());
        if (!m) return;
        var n = parseFloat(m[1]), dentro = '';
        Array.prototype.forEach.call(r.cssRules, function (x) { dentro += x.cssText; });
        tramos.forEach(function (tr) {
          var hasta = Math.min(tr[1], n + tr[2]);
          if (hasta >= tr[0] && n < tr[0] + 2000) nuevas.push('@media (min-width:' + tr[0] + 'px) and (max-width:' + hasta + 'px){' + dentro + '}');
        });
      });
      nuevas.forEach(function (c) { try { hoja.insertRule(c, hoja.cssRules.length); } catch (e) {} });
    });
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function construir() {
    if (document.querySelector('.pmenu') || !document.querySelector('.header')) return;
    var st = el('style', { id: 'pmenu-css' }); st.textContent = css; document.head.appendChild(st);

    var logo = document.querySelector('.header .logo svg');
    var aside = el('aside', { 'class': 'pmenu', id: 'pmenu', 'aria-label': 'Menú de PedagoIA' });
    var cab = el('a', { 'class': 'pmenu-logo', href: '/', 'aria-label': 'PedagoIA, portada' });
    if (logo) {
      var lc = logo.cloneNode(true); lc.removeAttribute('class');
      /* Ids propios: los del logo de la cabecera no se pintan si la cabecera está oculta. */
      var html = lc.innerHTML;
      Array.prototype.forEach.call(lc.querySelectorAll('[id]'), function (n) {
        var v = n.id, nv = 'pm-' + v;
        html = html.split('id="' + v + '"').join('id="' + nv + '"').split('#' + v + ')').join('#' + nv + ')');
      });
      html = html.split('#0D1B3D').join('#FFFFFF').split('#0d1b3d').join('#FFFFFF').split('#00A6B5').join('#42C7D6').split('#00a6b5').join('#42C7D6');
      lc.innerHTML = html; cab.appendChild(lc);
    }
    cab.appendChild(el('b', {}, 'Pedago<span>IA</span>'));
    aside.appendChild(cab);
    aside.appendChild(el('button', { 'class': 'pmenu-cerrar', type: 'button', 'aria-label': 'Cerrar menú' }, '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'));

    var nav = el('nav', { 'class': 'pmenu-nav', 'aria-label': 'Secciones' });
    var ul = el('ul');
    MENU.forEach(function (it, i) {
      var li = el('li');
      var fila = el('div', { 'class': 'pmenu-fila' });
      var propia = esDeSeccion(it);
      if (propia) fila.className += ' activa';
      var a = el('a', { href: it.h }, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICON[it.t] || '') + '"/></svg>' + esc(it.t));
      if (propia) a.setAttribute('aria-current', it.s ? 'true' : 'page');
      fila.appendChild(a);
      li.appendChild(fila);
      if (it.s) {
        var id = 'pmenu-s' + i;
        var btn = el('button', { 'class': 'pmenu-flecha', type: 'button', 'aria-expanded': propia ? 'true' : 'false', 'aria-controls': id, 'aria-label': (propia ? 'Plegar ' : 'Desplegar ') + it.t }, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
        fila.appendChild(btn);
        var sub = el('div', { 'class': 'pmenu-sub' + (propia ? ' abierta' : ''), id: id });
        it.s.forEach(function (s) {
          var cls = [];
          if (s.sub) cls.push('sub');
          if (s.todo) cls.push('todo');
          var ext = s.h.indexOf('http') === 0;
          var act = !s.todo && (esActiva(s) || (s.k && s.k.indexOf(primera) > -1 && partes.length && !(primera === 'pau-english-ai-lab' && s.sub)) || (primera === 'series' && limpia(s.h) === aqui));
          if (act) cls.push('activa');
          var sa = el('a', { href: s.h }, esc(s.t));
          if (cls.length) sa.className = cls.join(' ');
          if (act) sa.setAttribute('aria-current', 'page');
          if (ext) { sa.setAttribute('target', '_blank'); sa.setAttribute('rel', 'noopener'); }
          sub.appendChild(sa);
        });
        li.appendChild(sub);
        btn.addEventListener('click', function () {
          var abre = btn.getAttribute('aria-expanded') !== 'true';
          btn.setAttribute('aria-expanded', abre ? 'true' : 'false');
          btn.setAttribute('aria-label', (abre ? 'Plegar ' : 'Desplegar ') + it.t);
          sub.classList.toggle('abierta', abre);
        });
      }
      ul.appendChild(li);
    });
    nav.appendChild(ul);
    aside.appendChild(nav);
    aside.appendChild(el('div', { 'class': 'pmenu-pie' }, '<a class="pmenu-boletin" href="/boletin">Boletín de los viernes</a><small>Gratis, un correo a la semana</small>'));

    /* En un artículo, se marca su serie. */
    if (primera === 'articulos' && partes.length > 1) {
      var vuelta = document.querySelector('main a[href*="series/"]');
      if (vuelta) {
        var serie = limpia(new URL(vuelta.getAttribute('href'), location.href).pathname);
        Array.prototype.forEach.call(aside.querySelectorAll('.pmenu-sub a'), function (a) {
          if (limpia(a.getAttribute('href')) === serie && !a.classList.contains('todo')) { a.classList.add('activa'); a.setAttribute('aria-current', 'true'); }
        });
      }
    }
    ajustarPuntosDeCorte();
    var velo = el('div', { 'class': 'pmenu-velo', 'aria-hidden': 'true' });
    document.body.insertBefore(velo, document.body.firstChild);
    document.body.insertBefore(aside, document.body.firstChild);
    document.body.classList.add('con-pmenu');

    /* Móvil y tableta: el botón de siempre abre el menú lateral. */
    var viejo = document.querySelector('.header .menu-toggle');
    var boton = null;
    if (viejo) {
      boton = viejo.cloneNode(true);
      viejo.parentNode.replaceChild(boton, viejo);
      boton.setAttribute('aria-controls', 'pmenu');
    }
    function abrir(si) {
      aside.classList.toggle('abierto', si);
      velo.classList.toggle('abierto', si);
      if (boton) { boton.setAttribute('aria-expanded', si ? 'true' : 'false'); boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú'); }
      if (si) { var f = aside.querySelector('.pmenu-cerrar'); if (f) f.focus(); }
      else if (boton && window.innerWidth < 768) boton.focus();
    }
    if (boton) boton.addEventListener('click', function () { abrir(!aside.classList.contains('abierto')); });
    aside.querySelector('.pmenu-cerrar').addEventListener('click', function () { abrir(false); });
    velo.addEventListener('click', function () { abrir(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && aside.classList.contains('abierto')) abrir(false); });
    aside.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && window.innerWidth < 768 && a.getAttribute('href').indexOf('#') > -1) abrir(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', construir);
  else construir();
})();
