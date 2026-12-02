/* techlight-shop: кнопки Techlight / WERA (шапка, мобільне меню, підвал), «Весь каталог» (v3, 03.12.2026: + «Також у нас») */
(function () {
  'use strict';
  if (window.__tlx) return; window.__tlx = 1;
  var RU = /^\/ru(\/|$)/.test(location.pathname);
  var GO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  var S = [
    { k: 'tl', href: 'https://techlight.com.ua/', name: 'Techlight', cap: RU ? 'Инструмент всех брендов' : 'Інструмент усіх брендів' },
    { k: 'we', href: 'https://tl-shop.com.ua/' + (RU ? 'ru/' : ''), name: 'WERA', cap: RU ? 'Официальный магазин WERA' : 'Офіційний магазин WERA' }
  ];
  function btn(s) {
    var a = document.createElement('a'); a.href = s.href; a.target = '_blank'; a.rel = 'noopener';
    a.className = 'tlx-b tlx-b--' + s.k + (RU ? ' tlx-ru' : ''); a.title = s.name + ' — ' + s.cap; a.setAttribute('aria-label', s.name + ' — ' + s.cap);
    a.innerHTML = '<span class="l"><i></i><small>' + s.cap + '</small></span><span class="go">' + GO + '</span>';
    return a;
  }
  function duo(cls) { var d = document.createElement(cls || 'div'); d.className = 'tlx-duo'; S.forEach(function (s) { d.appendChild(btn(s)); }); return d; }
  function run() {
    // 1. шапка (ПК): кнопки + прапор перед «KNIPEX Quality — Made in Germany» у верхньому рядку
    var sl = document.querySelector('.header__layout--middle .header__column--right .header__slogan');
    if (sl && !document.querySelector('.tlx-top')) {
      var sec = sl.parentNode, box = document.createElement('div'); box.className = 'tlx-top';
      S.forEach(function (s) { box.appendChild(btn(s)); });
      var f = document.createElement('span'); f.className = 'tlx-flag'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<i></i><i></i><i></i>';
      sl.insertBefore(f, sl.firstChild);
      sec.insertBefore(box, sl); box.appendChild(sl);
    }
    // 2. мобільне меню: під «Святкові пропозиції» у списку сторінок
    [].slice.call(document.querySelectorAll('a')).forEach(function (x) {
      if (!/sviatkovi-propozytsii\/?$/.test(x.getAttribute('href') || '')) return;
      var li = x.closest('li'); if (!li || li.closest('header .site-menu, footer, .categories, .catalog, [class*="productsMenu"], [class*="catalog-nav"], [class*="--catalog"]') || li.parentNode.querySelector('.tlx-li')) return;
      if (li.querySelector('ul')) return;
      var n = document.createElement('li'); n.className = (li.className || '') + ' tlx-li'; n.appendChild(duo());
      li.parentNode.insertBefore(n, li.nextSibling);
    });
    // 3. підвал: «Наші магазини»
    var col = document.querySelector('.footer__col--double .footer__col-wrap') || document.querySelector('.footer__base');
    if (col && !document.querySelector('.tlx-shops')) {
      var box2 = document.createElement('div'); box2.className = 'footer__block tlx-shops';
      box2.innerHTML = '<div class="tlx-shops__t">' + (RU ? 'Наши магазины' : 'Наші магазини') + '</div>';
      if (col.classList.contains('footer__base')) box2.appendChild(duo()); else S.forEach(function (s) { box2.appendChild(btn(s)); });
      var pay = col.querySelector('.footer__payment'), ref = pay ? pay.closest('.footer__block') : null, fl = col.querySelector('.footer-links');
      if (ref) ref.parentNode.insertBefore(box2, ref.nextSibling); else if (fl) fl.parentNode.insertBefore(box2, fl.nextSibling); else col.appendChild(box2);
    }
    // 4. підвал: «Весь каталог →»
    var menu = document.querySelector('.footer__columns > .footer__col:nth-child(2) .footer__menu');
    if (menu && menu.children.length > 7 && !menu.querySelector('.tlx-all')) {
      var li2 = document.createElement('li'); li2.className = 'footer__menu-item tlx-all';
      li2.innerHTML = '<a class="footer__link" href="' + (RU ? '/ru' : '') + '/katalog/">Весь каталог →</a>';
      menu.appendChild(li2);
    }
    // 5. зовнішні посилання на Techlight / WERA — у новій вкладці
    [].slice.call(document.querySelectorAll('a[href^="https://techlight.com.ua"], a[href^="https://tl-shop.com.ua"]')).forEach(function (x) { x.target = '_blank'; x.rel = 'noopener'; });
  }
  var _run = run; run = function () { _run(); brands(); };
  // 6. головна: «Також у нас» під текстом про KNIPEX + заголовок «Каталог KNIPEX» над розділами (03.12.2026)
  function brands() {
    var p = location.pathname; if (!/^\/(ru\/?)?$/.test(p)) return;
    var fi = document.querySelector('section.frontInfo'), cat = document.querySelector('section.categories');
    if (!fi || document.querySelector('.tlb')) return;
    var TL = 'https://techlight.com.ua/', M = 'https://techlight.com.ua/index.php?route=product/manufacturer/info&manufacturer_id=';
    var B = [
      ['we', 'https://tl-shop.com.ua/' + (RU ? 'ru/' : ''), 'WERA', RU ? 'Отвёртки, биты, трещотки' : 'Викрутки, біти, тріскачки'],
      ['wiha', TL + 'wiha', 'WIHA', RU ? 'Отвёртки, биты, VDE' : 'Викрутки, біти, VDE'],
      ['klauke', M + '14', 'KLAUKE', RU ? 'Наконечники, пресс-инструмент' : 'Наконечники, прес-інструмент'],
      ['stabila', M + '25', 'STABILA', RU ? 'Уровни, рулетки' : 'Рівні, рулетки'],
      ['volkel', TL + 'r-volkel', 'VÖLKEL', RU ? 'Метчики, плашки, резьба' : 'Мітчики, плашки, різьба'],
      ['greenlee', M + '21', 'GREENLEE', RU ? 'Перфораторы, протяжка кабеля' : 'Пробивачі, протяжка кабелю'],
      ['rennsteig', M + '22', 'RENNSTEIG', RU ? 'Обжимной инструмент' : 'Обтискний інструмент'],
      ['pica', M + '20', 'PICA', RU ? 'Маркеры для разметки' : 'Маркери для розмітки'],
      ['tajima', TL + 'tajima', 'TAJIMA', RU ? 'Рулетки, ножи' : 'Рулетки, ножі'],
      ['weicon', M + '26', 'WEICON', RU ? 'Снятие изоляции' : 'Зняття ізоляції'],
      ['yato', M + '15', 'YATO', RU ? 'Ручной инструмент' : 'Ручний інструмент'],
      ['all', TL, 'Techlight', RU ? 'Все бренды на techlight.com.ua' : 'Усі бренди на techlight.com.ua']
    ];
    var box = document.createElement('div'); box.className = 'tlb';
    var h = '<div class="tlb__h">' + (RU ? 'Также у нас' : 'Також у нас') + '</div><div class="tlb__p">' + (RU ? 'Официальные поставки от Techlight — оригинальный инструмент с гарантией' : 'Офіційні постачання від Techlight — оригінальний інструмент з гарантією') + '</div><div class="tlb__g">';
    B.forEach(function (b) {
      h += '<a class="tlb__c tlb__c--' + b[0] + '" href="' + b[1] + '" target="_blank" rel="noopener" title="' + b[2] + ' — ' + b[3] + '"><span class="ar">' + GO + '</span><i role="img" aria-label="' + b[2] + '"></i><small>' + b[3] + '</small></a>';
    });
    box.innerHTML = h + '</div>';
    var wrap = document.createElement('div'); wrap.className = 'wrapper'; wrap.appendChild(box);
    fi.parentNode.insertBefore(wrap, fi.nextSibling);
    if (cat && !cat.querySelector('.tlcat')) {
      var own = cat.querySelector('h1,h2,h3,.h2,[class*="title"]');
      if (!own || !own.textContent.trim()) {
        var t = document.createElement('div'); t.className = 'tlcat';
        t.innerHTML = '<h2 class="tlcat__h">' + (RU ? 'Каталог' : 'Каталог') + ' <b>KNIPEX</b></h2><span class="tlcat__l"></span>';
        cat.insertBefore(t, cat.firstChild);
      }
    }
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  setTimeout(run, 1500);
})();
