/* techlight-shop: кнопки Techlight / WERA у меню, блок «Наші магазини» у підвалі, «Весь каталог» (02.12.2026) */
(function () {
  'use strict';
  if (window.__tlx) return; window.__tlx = 1;
  var RU = /^\/ru(\/|$)/.test(location.pathname);
  var S = [
    { cls: 'tl', href: 'https://techlight.com.ua/', name: 'Techlight', note: RU ? 'все бренды' : 'усі бренди', title: RU ? 'Techlight — профессиональный инструмент ведущих брендов' : 'Techlight — професійний інструмент провідних брендів' },
    { cls: 'we', href: 'https://tl-shop.com.ua/' + (RU ? 'ru/' : ''), name: 'WERA', note: 'tl-shop', title: RU ? 'WERA — официальный дистрибьютор в Украине' : 'WERA — офіційний дистриб’ютор в Україні' }
  ];
  function a(s, cls, inner) {
    var e = document.createElement('a'); e.href = s.href; e.target = '_blank'; e.rel = 'noopener';
    e.className = cls; e.title = s.title; e.setAttribute('aria-label', s.name + ' — ' + s.title); e.innerHTML = inner; return e;
  }
  function pill(s) { return a(s, 'tlx-pill tlx-' + s.cls, '<i></i><b>↗</b>'); }
  function run() {
    // 1. шапка (ПК): після «Святкові пропозиції»
    var sv = [].slice.call(document.querySelectorAll('.site-menu__link')).filter(function (x) { return /sviatkovi-propozytsii/.test(x.getAttribute('href') || ''); })[0];
    if (sv && !document.querySelector('.site-menu .tlx-pill')) {
      var after = sv.parentNode;
      S.forEach(function (s) {
        var sp = document.createElement('span'); sp.className = 'site-menu__item tlx-item'; sp.appendChild(pill(s));
        after.parentNode.insertBefore(sp, after.nextSibling); after = sp;
      });
    }
    // 2. мобільне меню: після «Святкові пропозиції» у списку сторінок
    [].slice.call(document.querySelectorAll('a')).forEach(function (x) {
      if (!/sviatkovi-propozytsii\/?$/.test(x.getAttribute('href') || '')) return;
      var li = x.closest('li'); if (!li || li.closest('header .site-menu, footer, .categories, .catalog, [class*="productsMenu"], [class*="catalog-nav"], [class*="--catalog"]') || li.parentNode.querySelector('.tlx-li')) return;
      if (li.querySelector('ul')) return;
      var prev = li;
      S.forEach(function (s) {
        var n = document.createElement('li'); n.className = (li.className || '') + ' tlx-li';
        n.style.cssText = 'padding:6px 16px';
        n.appendChild(pill(s)); prev.parentNode.insertBefore(n, prev.nextSibling); prev = n;
      });
    });
    // 3. підвал: «Наші магазини» під способами оплати
    var col = document.querySelector('.footer__col--double .footer__col-wrap') || document.querySelector('.footer__base');
    if (col && !document.querySelector('.tlx-shops')) {
      var box = document.createElement('div'); box.className = 'footer__block tlx-shops';
      box.innerHTML = '<div class="tlx-shops__t">' + (RU ? 'Наши магазины' : 'Наші магазини') + '</div>';
      S.forEach(function (s) { box.appendChild(a(s, 'tlx-shop tlx-shop--' + s.cls, '<i></i><small>' + s.note + ' ↗</small>')); });
      var pay = col.querySelector('.footer__payment'); var ref = pay ? pay.closest('.footer__block') : null;
      var fl = col.querySelector('.footer-links');
      if (ref) ref.parentNode.insertBefore(box, ref.nextSibling); else if (fl) fl.parentNode.insertBefore(box, fl.nextSibling); else col.appendChild(box);
    }
    // 4. підвал: «Весь каталог →»
    var menu = document.querySelector('.footer__columns > .footer__col:nth-child(2) .footer__menu');
    if (menu && menu.children.length > 7 && !menu.querySelector('.tlx-all')) {
      var li2 = document.createElement('li'); li2.className = 'footer__menu-item tlx-all';
      li2.innerHTML = '<a class="footer__link" href="' + (RU ? '/ru' : '') + '/katalog/">' + (RU ? 'Весь каталог →' : 'Весь каталог →') + '</a>';
      menu.appendChild(li2);
    }
    // 5. банери Techlight / WERA відкривати в новій вкладці
    [].slice.call(document.querySelectorAll('a[href^="https://techlight.com.ua"], a[href^="https://tl-shop.com.ua"]')).forEach(function (x) { x.target = '_blank'; x.rel = 'noopener'; });
  }
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  setTimeout(run, 1500);
})();
