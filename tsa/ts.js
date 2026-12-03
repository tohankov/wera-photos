/* tl-shop: кнопки Techlight / KNIPEX (верхня лінія, мобільне меню, підвал), «Також у нас», без «Створено з Хорошоп» (03.12.2026) */
(function () {
  'use strict';
  if (window.__tsx) return; window.__tsx = 1;
  var RU = /^\/ru(\/|$)/.test(location.pathname);
  var GO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  var S = [
    { k: 'tl', href: 'https://techlight.com.ua/', name: 'Techlight', cap: RU ? 'Инструмент всех брендов' : 'Інструмент усіх брендів' },
    { k: 'kx', href: 'https://techlight-shop.com.ua/' + (RU ? 'ru/' : ''), name: 'KNIPEX', cap: RU ? 'Официальный импортёр KNIPEX' : 'Офіційний імпортер KNIPEX' }
  ];
  function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function lnk(s, cls, inner) { var a = el('a', cls, inner); a.href = s.href; a.target = '_blank'; a.rel = 'noopener'; a.title = s.name + ' — ' + s.cap; a.setAttribute('aria-label', s.name + ' — ' + s.cap); return a; }
  function big(s) { return lnk(s, 'tsx-b tsx-b--' + s.k, '<span class="l"><i></i><small>' + s.cap + '</small></span><span class="go">' + GO + '</span>'); }
  function small(s) { return lnk(s, 'tsx-s tsx-s--' + s.k, '<i></i><span class="c">' + s.cap + '</span><span class="go">' + GO + '</span>'); }
  function run() {
    // 1. верхня лінія шапки (ПК)
    var tr = document.querySelector('.header__layout--top .header__column--right');
    if (tr && !tr.querySelector('.tsx-top')) {
      var box = el('div', 'header__section tsx-top'); S.forEach(function (s) { box.appendChild(small(s)); });
      tr.insertBefore(box, tr.firstChild);
    }
    // 2. мобільне меню: на початку списку сторінок
    var pages = [].slice.call(document.querySelectorAll('.mm-panel ul, .menu__section ul, ul.main-nav')).filter(function (u) {
      return !/catalog/i.test(u.className) && !u.closest('[class*="catalog"], footer, header .header__layout') && u.querySelector('a[href*="pro-nas"], a[href*="oplata"]');
    })[0];
    if (pages && !pages.querySelector('.tsx-li')) {
      var li = el('li', 'main-nav__item tsx-li'), d = el('div', 'tsx-duo'); S.forEach(function (s) { d.appendChild(big(s)); }); li.appendChild(d);
      pages.insertBefore(li, pages.firstChild);
    }
    // 3. підвал: «Наші магазини»
    var col = document.querySelector('.footer__columns > .footer__col:first-child .footer__col-wrap') || document.querySelector('.footer__base');
    if (col && !document.querySelector('.tsx-shops')) {
      var sh = el('div', 'footer__block tsx-shops', '<div class="tsx-shops__t">' + (RU ? 'Наши магазины' : 'Наші магазини') + '</div>');
      S.forEach(function (s) { sh.appendChild(big(s)); });
      var after = col.querySelector('.footer__copyright') || col.querySelector('.footer-links');
      if (after) after.parentNode.insertBefore(sh, after.nextSibling); else col.appendChild(sh);
    }
    // 4. прибрати «Створено з Хорошоп» (щоб повернути — видалити цей блок)
    [].slice.call(document.querySelectorAll('.footer__development, .footer__bottom')).forEach(function (e) { if (/horoshop/i.test(e.innerHTML)) e.remove(); });
    // 5. головна: «Також у нас»
    brands();
    [].slice.call(document.querySelectorAll('a[href^="https://techlight.com.ua"], a[href^="https://techlight-shop.com.ua"]')).forEach(function (x) { x.target = '_blank'; x.rel = 'noopener'; });
  }
  function brands() {
    if (!/^\/(ru\/?)?$/.test(location.pathname) || document.querySelector('.tlb')) return;
    var fi = document.querySelector('section.frontInfo') || document.querySelector('section.about'); if (!fi) return;
    var TL = 'https://techlight.com.ua/', M = 'https://techlight.com.ua/index.php?route=product/manufacturer/info&manufacturer_id=';
    var B = [
      ['kx', 'https://techlight-shop.com.ua/' + (RU ? 'ru/' : ''), 'KNIPEX', RU ? 'Клещи, кусачки, VDE' : 'Кліщі, кусачки, VDE'],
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
    var box = el('div', 'tlb'), h = '<div class="tlb__h">' + (RU ? 'Также у нас' : 'Також у нас') + '</div><div class="tlb__p">' + (RU ? 'Официальные поставки от Techlight — оригинальный инструмент с гарантией' : 'Офіційні постачання від Techlight — оригінальний інструмент з гарантією') + '</div><div class="tlb__g">';
    B.forEach(function (b) { h += '<a class="tlb__c tlb__c--' + b[0] + '" href="' + b[1] + '" target="_blank" rel="noopener" title="' + b[2] + ' — ' + b[3] + '"><span class="ar">' + GO + '</span><i role="img" aria-label="' + b[2] + '"></i><small>' + b[3] + '</small></a>'; });
    box.innerHTML = h + '</div>';
    var w = el('div', 'wrapper'); w.appendChild(box); fi.parentNode.insertBefore(w, fi);
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  setTimeout(run, 1500);
})();
