/* techlight-shop: обране (сердечко) без реєстрації — зберігається в браузері покупця (03.12.2026) */
(function () {
  'use strict';
  if (window.__tlFav) return; window.__tlFav = 1;
  var RU = /^\/ru(\/|$)/.test(location.pathname), KEY = 'tl_fav_v1';
  var T = RU ? { add: 'В желания', added: 'В желаниях', list: 'Желания', empty: 'Пока пусто. Нажмите ♡ на товаре, чтобы сохранить его здесь.', del: 'Убрать', clear: 'Очистить список', buy: 'Купить', inCart: 'В корзине', total: 'Всего в желаниях', sel: 'Выбрано', buySel: 'Добавить выбранное в корзину', buyAll: 'Добавить всё в корзину', inCartNow: 'Сейчас в корзине', more: 'ещё', checkout: 'Оформить заказ', selAll: 'Выбрать все', na: 'Нет в наличии', toCart: 'Перейти в корзину', rmCart: 'Убрать из корзины', freeSub: 'с бесплатной доставкой', need: 'До бесплатной доставки Новой почтой не хватает', free: 'Бесплатная доставка Новой почтой', sgH: 'Добавьте товары — и доставка будет бесплатной', popH: 'Популярные товары', byC: 'по тарифам перевозчика', freeS: 'бесплатно', frP: 'Бесплатная доставка Новой почтой', frC: 'Бесплатная доставка', recH: 'Рекомендуем купить', clr: 'Очистить корзину', clrQ: 'Очистить корзину?', clrS: 'Все товары будут удалены из корзины', clrY: 'Да, очистить', rmQ: 'Удалить товар из корзины?', rmY: 'Да, удалить', rmN: 'Нет, оставить' }
             : { add: 'В бажання', added: 'У бажаннях', list: 'Бажання', empty: 'Поки порожньо. Натисніть ♡ на товарі, щоб зберегти його тут.', del: 'Прибрати', clear: 'Очистити список', buy: 'Купити', inCart: 'У кошику', total: 'Усього в бажаннях', sel: 'Обрано', buySel: 'Додати обране в кошик', buyAll: 'Додати все в кошик', inCartNow: 'Зараз у кошику', more: 'ще', checkout: 'Оформити замовлення', selAll: 'Обрати всі', na: 'Немає в наявності', toCart: 'Перейти в кошик', rmCart: 'Прибрати з кошика', freeSub: 'з безкоштовною доставкою', need: 'До безкоштовної доставки Новою поштою не вистачає', free: 'Безкоштовна доставка Новою поштою', sgH: 'Додайте товари — і доставка буде безкоштовною', popH: 'Популярні товари', byC: 'за тарифами перевізника', freeS: 'безкоштовно', frP: 'Безкоштовна доставка Новою поштою', frC: 'Безкоштовна доставка', recH: 'Рекомендуємо придбати', clr: 'Очистити кошик', clrQ: 'Очистити кошик?', clrS: 'Усі товари буде видалено з кошика', clrY: 'Так, очистити', rmQ: 'Видалити товар з кошика?', rmY: 'Так, видалити', rmN: 'Ні, залишити' };
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
  var CSS = '.tlf-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;transition:fill .15s,stroke .15s,transform .15s}' +
    '.tlf-on .tlf-ic svg,.tlf-card.tlf-on svg{fill:#e30613;stroke:#e30613}' +
    '.tlf-btn{display:inline-flex;align-items:center;gap:10px;background:none;border:0;padding:0;cursor:pointer;font:inherit;color:#1a1a1a}' +
    '.tlf-btn .tlf-ic{width:46px;height:46px;border:1.5px solid #cfd6d9;border-radius:50%;display:grid;place-items:center;transition:border-color .15s}' +
    '.tlf-btn:hover .tlf-ic{border-color:#e30613}.tlf-btn:hover svg{transform:scale(1.08)}' +
    '.tlf-btn span.tlf-t{border-bottom:1px solid #b8c0c4;line-height:1.2;font-size:15px}' +
    '.tlf-card{position:absolute;top:8px;right:8px;z-index:3;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(0,0,0,.12);display:grid;place-items:center;cursor:pointer;color:#5b6670;padding:0;transition:transform .15s}' +
    '.tlf-card svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round}.tlf-card:hover{transform:scale(1.08);color:#e30613}' +
    '.tlf-head{position:relative;display:inline-flex;align-items:center;gap:6px;background:none;border:0;cursor:pointer;color:inherit;font:inherit;padding:0 10px;margin-right:14px}' +
    '.tlf-head svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9}.tlf-head.tlf-has svg{fill:#e30613;stroke:#e30613}' +
    '.tlf-n{position:absolute;top:-8px;left:20px;min-width:17px;height:17px;border-radius:9px;background:#e30613;color:#fff;font-size:11px;line-height:17px;text-align:center;padding:0 4px;font-weight:700}' +
    '.tlf-n:empty{display:none}' +
    '.tlf-ov{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:9998;opacity:0;pointer-events:none;transition:opacity .2s}.tlf-ov.tlf-o{opacity:1;pointer-events:auto}' +
    '.tlf-pn{position:fixed;top:0;right:0;bottom:0;width:400px;max-width:92vw;background:#fff;z-index:9999;transform:translateX(100%);transition:transform .25s;display:flex;flex-direction:column;box-shadow:-6px 0 24px rgba(0,0,0,.15)}.tlf-pn.tlf-o{transform:none}' +
    '.tlf-ph{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid #eee;font:700 20px/1 "Roboto Condensed",Arial,sans-serif}' +
    '.tlf-x{background:none;border:0;font-size:28px;line-height:1;cursor:pointer;color:#555}' +
    '.tlf-pn{overflow-y:auto;overscroll-behavior:contain}.tlf-ph{position:sticky;top:0;background:#fff;z-index:2}.tlf-ls{flex:none;padding:8px 20px}.tlf-ft{margin-top:auto}' +
    '.tlf-it{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #f0f0f0}' +
    '.tlf-it img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}' +
    '.tlf-it a{color:#1a1a1a;text-decoration:none;font-size:14px;line-height:1.3;display:block}.tlf-it a:hover{color:#004f9f}' +
    '.tlf-it b{display:block;margin-top:4px;font-size:15px;color:#e30613}' +
    '.tlf-rm{margin-left:auto;background:none;border:0;color:#999;cursor:pointer;font-size:20px;padding:4px}.tlf-rm:hover{color:#e30613}' +
    '.tlf-em{color:#777;padding:30px 0;text-align:center;font-size:15px;line-height:1.4}' +
    '.tlf-cl{margin:0 20px 18px;padding:10px;border:1px solid #ddd;border-radius:8px;background:#fff;cursor:pointer;color:#666}' +
    '.tlf-it>div{flex:1;min-width:0}.tlf-row{display:flex;align-items:center;gap:10px;margin-top:6px}.tlf-row b{margin:0}' +
    '.tlf-by{margin-left:auto;background:#e30613;color:#fff;border:0;border-radius:6px;padding:7px 14px;font:600 13px/1 inherit;cursor:pointer;white-space:nowrap;text-decoration:none}.tlf-by:hover{background:#c00510;color:#fff}' +
    '.tlf-by.tlf-in{background:#eef1f2;color:#3a4a50;cursor:default}.tlf-by.tlf-na{background:#fff;color:#1a1a1a;border:1px solid #cfd6d9}' +
    '.tlf-ft{border-top:1px solid #eee;padding:14px 20px 0}.tlf-sum{display:flex;justify-content:space-between;align-items:baseline;font-size:16px;margin-bottom:12px}.tlf-sum b{font-size:22px;color:#e30613}' +
    '.tlf-pn input.tlf-ck{position:static!important;left:auto!important;display:inline-block!important;-webkit-appearance:checkbox!important;appearance:auto!important;opacity:1!important;visibility:visible!important;flex:0 0 20px;width:20px;height:20px;accent-color:#e30613;cursor:pointer;margin:0}.tlf-it.tlf-off{opacity:.55}' +
    '.tlf-sa{display:flex;align-items:center;gap:8px;padding:10px 0 4px;font-size:14px;color:#555;cursor:pointer}' +
    '.tlf-sum.tlf-s2{font-size:14px;color:#666;margin-bottom:8px}.tlf-sum.tlf-s2 b{font-size:15px;color:#666}' +
    '.tlf-all[disabled]{background:#ccc;cursor:default}.tlf-all2{display:block;width:100%;padding:11px;border:1.5px solid #e30613;border-radius:8px;background:#fff;color:#e30613;font:700 15px/1 inherit;cursor:pointer;margin-bottom:10px}' +
    '.tls-bar{background:#f4f6f7;border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:14px;line-height:1.35;color:#1a1a1a}.tls-bar b{color:#e30613;white-space:nowrap}.tls-bar.tls-ok{background:#eaf7ee;color:#1d7a3a;font-weight:600}' +
    '.tls-p{height:6px;border-radius:3px;background:#dde3e6;margin-top:8px;overflow:hidden}.tls-p i{display:block;height:100%;background:#e30613;border-radius:3px;transition:width .3s}.tls-ok .tls-p i{background:#2bbf3c}' +
    '.tls-sg{margin:4px 0 14px}.tls-sh{font:700 15px/1.3 "Roboto Condensed",Arial,sans-serif;margin:0 0 8px;color:#1a1a1a}.tls-row{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory}' +
    '.tls-c{flex:0 0 132px;scroll-snap-align:start;border:1px solid #e6eaec;border-radius:10px;padding:8px;display:flex;flex-direction:column;background:#fff}.tls-c img{width:100%;height:96px;object-fit:contain}' +
    '.tls-l{display:block;color:#1a1a1a;text-decoration:none;cursor:pointer}.tls-l:hover span{color:#004f9f;text-decoration:underline}.tls-l span{font-size:12px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin:6px 0 4px;min-height:47px}' +
    '.tlq-ov{position:fixed;inset:0;background:rgba(20,24,28,.5);z-index:2147483000;display:grid;place-items:center;padding:16px;animation:tlqf .15s}@keyframes tlqf{from{opacity:0}}' +
    '.tlq{background:#fff;border-radius:14px;padding:24px 22px 20px;width:100%;max-width:380px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.25);font-family:"Roboto Condensed",Arial,sans-serif}' +
    '.tlq-i{width:52px;height:52px;border-radius:50%;background:#fdecee;display:grid;place-items:center;margin:0 auto 12px;font-size:24px}.tlq-t{font-size:20px;font-weight:700;color:#1a1a1a}.tlq-s{font-size:14px;color:#666;margin-top:8px;line-height:1.35}' +
    '.tlq-b{display:flex;gap:10px;margin-top:20px}.tlq-b button{flex:1;padding:12px 10px;border-radius:8px;font:600 15px/1 inherit;cursor:pointer}.tlq-n{background:#fff;border:1.5px solid #cfd6d9;color:#1a1a1a}.tlq-n:hover{border-color:#1a1a1a}.tlq-y{background:#e30613;border:1.5px solid #e30613;color:#fff}.tlq-y:hover{background:#c00510}' +
    '.tls-c b{font-size:14px;color:#e30613;margin-bottom:6px}' +
    '.tls-c button{margin-top:auto;background:#e30613;color:#fff;border:0;border-radius:6px;padding:7px 4px;font:600 13px/1 inherit;cursor:pointer}.tls-c button:hover{background:#c00510}.tls-c button[disabled]{background:#eef1f2;color:#3a4a50;cursor:default}' +
    '.tlf-all small{display:block;font-weight:400;font-size:12px;margin-top:4px;opacity:.95}.tlf-go{display:block;width:100%;padding:11px;border:0;border-radius:8px;background:#1a3c8e;color:#fff;font:700 15px/1 inherit;cursor:pointer;margin-bottom:10px}' +
    '.tlf-all2 small{display:block;font-weight:400;font-size:12px;margin-top:4px}.tlf-cb{border:1px solid #e6eaec;border-radius:10px;padding:10px 12px;margin:0 0 10px;background:#fafbfb}.tlf-cbh{display:flex;justify-content:space-between;font-size:14px;font-weight:600;margin-bottom:6px}.tlf-cb ul{list-style:none;margin:0 0 10px;padding:0}.tlf-cb li{display:flex;gap:8px;justify-content:space-between;font-size:12px;color:#555;padding:2px 0}.tlf-cb li span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tlf-cb li i{font-style:normal;white-space:nowrap}.tlf-cbm{color:#888}.tlf-cb .tlf-go{margin:0}' +
    '.tls-hf{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#2bbf3c;color:#fff;margin-left:6px;vertical-align:middle;flex:0 0 24px}.tls-hf svg{width:15px;height:15px}.header__button--cart .tls-hf{position:absolute;left:4px;bottom:14px;width:18px;height:18px;margin:0;pointer-events:none}.header__button--cart .tls-hf svg{width:12px;height:12px}@media (max-width:767px){.tlf-head .tlf-n{top:14px}}' +
    '.tls-hasrec > .j-cart-additional{display:none!important}.tls-rec{margin-top:6px}.tls-clr{display:block;margin:-4px 0 10px auto;background:none;border:0;color:#7a868c;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline;padding:2px 0}.tls-clr:hover{color:#e30613}section.order .tls-rec.tls-co2{padding:12px 16px 4px;border-top:1px solid #eee;box-sizing:border-box}.tls-rec.tls-co2{width:0;min-width:100%;max-width:100%}' +
    '.tls-bar.tls-ck{margin:4px 0 18px}section.order .tls-sg.tls-co{padding:12px 16px 4px;border-top:1px solid #eee;box-sizing:border-box}.tls-sg.tls-co{width:0;min-width:100%;max-width:100%}.tls-sg.tls-co .tls-c{flex-basis:128px}' +
    '.tls-fp{display:flex;align-items:center;gap:8px;margin:12px 0 4px;color:#1d7a3a;font-weight:600;font-size:15px}.tls-fp svg,.tls-fc svg{width:22px;height:22px;flex:0 0 22px}' +
    '.tls-fc{display:flex;align-items:center;gap:5px;color:#1d7a3a;font-size:12px;font-weight:600;margin:2px 0 4px;width:100%}.tls-fc svg{width:16px;height:16px;flex-basis:16px}' +
    '.tlf-rc{background:none;border:0;padding:0;margin-left:8px;color:#888;font-size:12px;text-decoration:underline;cursor:pointer}.tlf-rc:hover{color:#e30613}.tlf-ls .tls-sg{margin-top:14px}' +
    '.cart .tls-bar,.cart__content .tls-bar{margin:12px 0}.order .tls-bar{margin:12px 16px}' +
    '.tlf-all{display:block;width:100%;padding:13px;border:0;border-radius:8px;background:#e30613;color:#fff;font:700 16px/1 inherit;cursor:pointer;margin-bottom:10px}.tlf-all:hover{background:#c00510}.tlf-ft .tlf-cl{display:block;width:100%;margin:0 0 16px}';
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } }
  function put(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} sync(); }
  function norm(u) { return (u || '').replace(/^https?:\/\/[^/]+/, '').replace(/^\/ru\//, '/').replace(/[?#].*$/, ''); }
  function has(u) { u = norm(u); return get().some(function (x) { return x.u === u; }); }
  function toggle(it) {
    var a = get(), u = norm(it.u), i = -1;
    a.forEach(function (x, k) { if (x.u === u) i = k; });
    if (i >= 0) a.splice(i, 1); else { it.u = u; a.unshift(it); }
    put(a.slice(0, 100));
    try { if (i < 0 && window.dataLayer) window.dataLayer.push({ event: 'add_to_wishlist', item_name: it.t }); } catch (e) {}
  }
  function num(p) { var n = parseInt(String(p || '').replace(/[^\d]/g, ''), 10); return isNaN(n) ? 0 : n; }
  function fmt(n) { return n.toLocaleString('uk-UA') + ' грн'; }
  function cartIds() { try { return Object.values(AjaxCart.getInstance().Cart.products).filter(function (e) { return !e.related_to; }).map(function (e) { return String(e.id); }); } catch (e) { return []; } }
  function canBuy() { return typeof window.AjaxCart === 'function' && AjaxCart.getInstance && AjaxCart.getInstance(); }
  function upd(u, f) { var a = get(), ch = 0; a.forEach(function (x) { if (x.u === u) { for (var k in f) if (x[k] !== f[k]) { x[k] = f[k]; ch = 1; } } }); if (ch) put(a); }
  // товари, збережені без id (або давно) — дочитуємо id і ціну зі сторінки товару
  var resolving = {};
  function resolve() {
    get().forEach(function (x) {
      if ((x.d && x.d !== '-') || resolving[x.u]) return; resolving[x.u] = 1;
      fetch(link(x.u), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html');
        var b = d.querySelector('.product__section--order [id^="j-buy-button-widget-"], .product-card--main [id^="j-buy-button-widget-"]'), m = d.querySelector('meta[itemprop="price"]');
        var f = { d: b ? b.id.slice(20) : '-' }; if (m && +m.content) f.p = fmt(Math.round(+m.content));
        upd(x.u, f);
      }).catch(function () {});
    });
  }
  function buy(ids) {
    if (!canBuy() || !ids.length) return;
    try {
      AjaxCart.openCartOnAdd = false;
      // по одному: масове додавання Хорошопа не оновлює кошик у шапці
      var q = ids.slice(), C = AjaxCart.getInstance().Cart;
      (function next() {
        if (!q.length) return;
        if (C.ajaxProcessing) return setTimeout(next, 150);
        C.appendProduct({ type: 'product', quantity: 1, id: +q.shift() }, []);
        setTimeout(next, 250);
      })();
      try { if (window.dataLayer) window.dataLayer.push({ event: 'wishlist_buy', items: ids.length }); } catch (e) {}
    } catch (e) {}
  }
  function link(u) { return (RU ? '/ru' : '') + u; }
  var els = { head: [] };
  function sync(quiet) {
    var n = get().length;
    els.head.forEach(function (h) { var c = h.querySelector('.tlf-n'), v = n ? String(n) : ''; if (c.textContent !== v) c.textContent = v; h.classList.toggle('tlf-has', n > 0); });
    [].slice.call(document.querySelectorAll('[data-tlf]')).forEach(function (b) {
      var on = has(b.getAttribute('data-tlf')); b.classList.toggle('tlf-on', on);
      var t = b.querySelector('.tlf-t'), v = on ? T.added : T.add; if (t && t.textContent !== v) t.textContent = v;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (pn && pn.classList.contains('tlf-o') && !quiet) render();
  }
  // панель
  var pn, ov;
  function panel() {
    if (pn) return;
    ov = document.createElement('div'); ov.className = 'tlf-ov'; ov.onclick = close;
    pn = document.createElement('aside'); pn.className = 'tlf-pn'; pn.setAttribute('aria-label', T.list);
    document.body.appendChild(ov); document.body.appendChild(pn);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  // ===== безкоштовна доставка від 5000 грн (Нова пошта) + підбір товарів =====
  var FREE = 5000;
  function cartObj() { try { return AjaxCart.getInstance().Cart; } catch (e) { return null; } }
  function cartSum() { var c = cartObj(); return c && c.total ? +c.total.sum || 0 : 0; }
  function cartCount() { var c = cartObj(); return c ? Object.values(c.products).filter(function (e) { return !e.related_to; }).length : 0; }
  function shipBar(sum) {
    var ok = sum >= FREE, pc = Math.min(100, Math.round(sum / FREE * 100));
    return '<div class="tls-bar' + (ok ? ' tls-ok' : '') + '">' + (ok ? '✓ ' + T.free : '🚚 ' + T.need + ' <b>' + fmt(FREE - sum) + '</b>') + '<div class="tls-p"><i style="width:' + pc + '%"></i></div></div>';
  }
  function openCart() {
    var a = document.querySelector('a[href="#cart-drawer"]'), d = document.querySelector('.j-basket-link');
    if (a) a.click(); else if (d && window.jQuery) jQuery(d).trigger('click'); else location.href = (RU ? '/ru' : '') + '/checkout/';
  }
  function rmCart(id) { var c = cartObj(); if (!c) return; Object.values(c.products).forEach(function (p) { if (String(p.id) === String(id) && !p.related_to) c.removeProductByHash(p.hash); }); }
  // пул товарів: розділи товарів (з хлібних крихт), потім головна
  var POOLKEY = 'tls_pool_v3';
  function cacheGet(k) { try { var o = JSON.parse(sessionStorage.getItem(POOLKEY) || '{}'); return o[k] && Date.now() - o[k].t < 20 * 60e3 ? o[k].v : null; } catch (e) { return null; } }
  function cacheSet(k, v) { try { var o = JSON.parse(sessionStorage.getItem(POOLKEY) || '{}'); o[k] = { t: Date.now(), v: v }; var ks = Object.keys(o); if (ks.length > 40) delete o[ks[0]]; sessionStorage.setItem(POOLKEY, JSON.stringify(o)); } catch (e) {} }
  function html(u) { return fetch(u, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); }); }
  function parseCards(d) {
    var out = [];
    [].slice.call(d.querySelectorAll('.j-buy-button-add[id^="j-buy-button-widget-"]')).forEach(function (b) {
      var c = b.closest('.catalogCard, .catalog-card, .productsSlider-i, li'); if (!c) return;
      var a = c.querySelector('.catalogCard-title a, .catalog-card__title a') || c.querySelector('a[href^="/"]'), img = c.querySelector('img');
      var pe = c.querySelector('.catalog-card__price--new, .catalogCard-price, .catalog-card__price, .productsSlider-price, [class*="price"]'), pr = pe ? num(pe.textContent) : 0;
      if (!a || !pr) return;
      var tt = c.querySelector('.productsSlider-title'); if (tt) a = { getAttribute: a.getAttribute.bind(a), textContent: tt.textContent };
      var src = img ? (img.getAttribute('src') || '') : ''; src = src.replace(/\/\d+x\d+l\d+nn0\//, '/480x480l85nn0/');
      out.push({ d: b.id.slice(20), u: norm(a.getAttribute('href')), t: a.textContent.replace(/\s+/g, ' ').trim(), i: src, n: pr });
    });
    return out;
  }
  function listing(u) { var c = cacheGet('L' + u); if (c) return Promise.resolve(c); return html(u).then(function (d) { var r = parseCards(d); cacheSet('L' + u, r); return r; }).catch(function () { return []; }); }
  function leafOf(u) {
    var c = cacheGet('B' + u); if (c) return Promise.resolve(c);
    return html(link(u)).then(function (d) {
      var hs = [].slice.call(d.querySelectorAll('[itemtype*="BreadcrumbList"] a[href]')).map(function (a) { return a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''); })
        .filter(function (h) { return h && h !== '/' && !/\/filter\//.test(h) && !/^\/(ru\/)?katalog\/?$/.test(h) && h !== '/ru/'; });
      var leaf = [hs[hs.length - 1] || '', hs[hs.length - 2] || '']; cacheSet('B' + u, leaf); return leaf;
    }).catch(function () { return ['', '']; });
  }
  function subcats(u) { var c = cacheGet('S' + u); if (c) return Promise.resolve(c); return html(u).then(function (d) { var r = [].slice.call(d.querySelectorAll('.catalogCard.__category a[href], .catalog-card--category a[href], .categories a[href]')).map(function (a) { return a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''); }).filter(function (h, i, arr) { return /^\//.test(h) && arr.indexOf(h) === i; }); cacheSet('S' + u, r); return r; }).catch(function () { return []; }); }
  function suggest(gap, seeds, box, exclude) {
    exclude = exclude || [];
    var leaves = [], parents = [];
    Promise.all(seeds.slice(0, 4).map(leafOf)).then(function (ls) {
      ls.forEach(function (l) { if (l[0] && leaves.indexOf(l[0]) < 0) leaves.push(l[0]); if (l[1] && parents.indexOf(l[1]) < 0) parents.push(l[1]); });
      return Promise.all(parents.slice(0, 2).map(subcats));
    }).then(function (subs) {
      var sib = []; subs.forEach(function (l) { l.forEach(function (h) { if (leaves.indexOf(h) < 0 && sib.indexOf(h) < 0) sib.push(h); }); });
      var srcs = leaves.map(function (u) { return [u, 0]; }).concat(sib.slice(0, 5).map(function (u) { return [u, 1]; }), [[RU ? '/ru/' : '/', 2]]);
      return Promise.all(srcs.map(function (sv) { return listing(sv[0]).then(function (l) { return l.map(function (x) { return Object.assign({ r: sv[1] }, x); }); }); }));
    }).then(function (lists) {
      var pool = [], ids = {}; exclude.forEach(function (i) { ids[i] = 1; });
      lists.forEach(function (l) { l.forEach(function (x) { if (!ids[x.d]) { ids[x.d] = 1; pool.push(x); } }); });
      var lo = Math.max(50, Math.round(gap * 0.12)), hi = Math.round(gap * 1.35) + 300;
      var fit = pool.filter(function (x) { return x.n >= lo && x.n <= hi; }).sort(function (a, b) { return a.r - b.r || Math.abs(a.n - gap) - Math.abs(b.n - gap); });
      var head = T.sgH;
      if (fit.length < 4) fit = fit.concat(pool.filter(function (x) { return fit.indexOf(x) < 0 && x.n > hi; }).sort(function (a, b) { return a.n - b.n; }));
      if (!fit.length) { fit = pool.filter(function (x) { return x.r === 2; }); head = T.popH; }
      fit = fit.slice(0, 12);
      if (!fit.length || !box.isConnected) { box.innerHTML = ''; return; }
      drawRow(box, head, fit);
    });
  }
  function drawRow(box, head, fit) {
    box.innerHTML = '<div class="tls-sh">' + head + '</div><div class="tls-row">' + fit.map(function (x) {
        return '<div class="tls-c"><a class="tls-l" href="' + link(x.u) + '">' + (x.i ? '<img src="' + esc(x.i) + '" alt="" loading="lazy">' : '') + '<span>' + esc(x.t) + '</span></a><b>' + fmt(x.n) + '</b><button type="button" data-d="' + esc(x.d) + '">' + T.buy + '</button></div>';
      }).join('') + '</div>';
    [].slice.call(box.querySelectorAll('a.tls-l')).forEach(function (a) { a.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.button) return; e.preventDefault(); e.stopPropagation(); location.href = a.href; }); });
    [].slice.call(box.querySelectorAll('button[data-d]')).forEach(function (b) { b.onclick = function () { b.disabled = true; b.textContent = '✓ ' + T.inCart; if (box.closest('.popup.__cart, #cart-drawer') || /\/checkout\//.test(location.pathname)) needReload = true; try { AjaxCart.openCartOnAdd = false; AjaxCart.getInstance().appendProduct({ type: 'product', quantity: 1, id: +b.getAttribute('data-d') }, []); } catch (e) {} }; });
  }
  // розумні рекомендації: аксесуари → схожі з сусідніх розділів → інший напрям
  var DIR = [
    [/cobra|alligator|santekh|trubni|haikovyi-kliuch|smartgrip|twingrip|khomut|knipextend|сантехн|трубн|гайков/i, ['/truboriz-knipex-tubix/', '/truboriz-dlia-bahatosharovykh-i-plastmasovykh-trub/', '/rizaky-dlia-polimernykh-trub/', '/truboriz-dlia-plastykovykh-trub-knipex-bix/', '/rozvidnyi-kliuch/']],
    [/opresuv|obtysk|obpres|crimp|preciforce|twistor|обпрес|обтиск/i, ['/hilzy-kontaktni-z-plastmasovymy-izoliatoramy/', '/nabory-z-izolovanymy-kontaktnymy-hilzamy/', '/nakonechnyky-kabelni-kiltseva-forma/', '/avtomatychnyi-instrument-dlia-vydalennia-izoliatsii/']],
    [/hilz|nakonechnyk|shteker|ziednuvach|гільз|наконечн/i, ['/instrument-dlia-obtysku-kontaktnykh-hilz/', '/klishchi-dlia-opresuvannia/', '/avtomatychnyi-instrument-dlia-vydalennia-izoliatsii/']],
    [/izoliatsii|obolon|stryp|strix|ergostrip|multistrip|precistrip|ізоляц|оболон/i, ['/instrument-dlia-obtysku-kontaktnykh-hilz/', '/hilzy-kontaktni-z-plastmasovymy-izoliatoramy/', '/nabory-z-izolovanymy-kontaktnymy-hilzamy/', '/nozhytsi-elektryka/']],
    [/rizannia-kabel|rizak-dlia-kabel|кабел/i, ['/avtomatychnyi-instrument-dlia-vydalennia-izoliatsii/', '/instrumenty-dlia-vydalennia-obolonok/', '/instrument-dlia-obtysku-kontaktnykh-hilz/']],
    [/vde|elektroizol|ізольован|dielektr/i, ['/nabory-dielektrychnoho-instrumentu/', '/rukavychky-elektroizoliuiuchi/', '/kovpachok-izoliuiuchyi/', '/kylymok-izoliuiuchyi/']],
    [/pintset|elektronik|super-knips|пінцет|електрон/i, ['/pretsyziini-kusachky-bichni-dlia-elektroniky/', '/ploskohubtsi-zakhvatni-dlia-elektroniky/', '/universalni-pintsety/']],
    [/kusachk|cobolt|x-cut|twinforce|boltoriz|кусачк|болторіз/i, ['/ploskohubtsi-kombinovani/', '/dovhohubtsi-z-rizhuchymy-kraikamy/', '/knipex-cobra/']],
    [/ploskohubtsi|pasatyzhi|dovhohub|kruhlohub|leleka|плоскогуб|довгогуб|пасатиж/i, ['/kusachky-bokovi/', '/knipex-cobra/', '/avtomatychnyi-instrument-dlia-vydalennia-izoliatsii/']],
    [/vykrutk|викрут/i, ['/ploskohubtsi-kombinovani/', '/kusachky-bokovi/', '/nabory-dielektrychnoho-instrumentu/']]
  ];
  var DEF_DIR = ['/knipex-cobra/', '/ploskohubtsi-kombinovani/', '/kusachky-bokovi/'];
  function accOf(id) {
    var c = cacheGet('A' + id); if (c) return Promise.resolve(c);
    return new Promise(function (res) {
      try {
        sendAjax('/_widget/horoshop_viewStrategies_product_modern_blocks_associatedProducts_widget/load-associated-products/', { id: +id, settings: { title: 'a', sibling: 'accessories', widgetSkin: 'modern', showBuyButton: 1 } }, function (st, n) {
          var r = []; if (st === 'OK' && n && n.products) r = parseCards(new DOMParser().parseFromString('<div>' + n.products + '</div>', 'text/html'));
          cacheSet('A' + id, r); res(r);
        });
      } catch (e) { res([]); }
    });
  }
  function recommend(seeds, ids, box, exclude) {
    var ex = {}; (exclude || []).forEach(function (i) { ex[i] = 1; });
    var leaves = [], parents = [];
    Promise.all([Promise.all(ids.slice(0, 4).map(accOf)), Promise.all(seeds.slice(0, 4).map(leafOf))]).then(function (rs) {
      var acc = []; rs[0].forEach(function (l) { acc = acc.concat(l); });
      rs[1].forEach(function (l) { if (l[0] && leaves.indexOf(l[0]) < 0) leaves.push(l[0]); if (l[1] && parents.indexOf(l[1]) < 0) parents.push(l[1]); });
      var key = leaves.concat(parents).join(' ') + ' ' + seeds.join(' '), dirs = [];
      DIR.forEach(function (r) { if (r[0].test(key)) r[1].forEach(function (u) { if (dirs.indexOf(u) < 0 && leaves.indexOf(u) < 0) dirs.push(u); }); });
      if (!dirs.length) dirs = DEF_DIR.filter(function (u) { return leaves.indexOf(u) < 0; });
      return Promise.all(parents.slice(0, 2).map(subcats)).then(function (subs) {
        var sib = []; subs.forEach(function (l) { l.forEach(function (h) { if (leaves.indexOf(h) < 0 && sib.indexOf(h) < 0 && dirs.indexOf(h) < 0) sib.push(h); }); });
        return Promise.all([Promise.all(sib.slice(0, 4).map(listing)), Promise.all(dirs.slice(0, 4).map(listing))]).then(function (ls) { return [acc, ls[0], ls[1]]; });
      });
    }).then(function (g) {
      var out = [];
      function take(x) { if (x && !ex[x.d]) { ex[x.d] = 1; out.push(x); return 1; } return 0; }
      g[0].slice(0, 8).forEach(take);
      var simN = 0, k, m; for (k = 0; k < 3 && simN < 4; k++) g[1].forEach(function (l) { if (simN < 4 && take(l[k])) simN++; });
      var dirN = 0; for (m = 0; m < 3 && dirN < 6; m++) g[2].forEach(function (l) { if (dirN < 6 && take(l[m])) dirN++; });
      if (!out.length || !box.isConnected) { box.innerHTML = ''; if (box.parentNode) box.parentNode.classList.remove('tls-hasrec'); return; }
      drawRow(box, T.recH, out.slice(0, 16));
      if (box.parentNode) box.parentNode.classList.add('tls-hasrec');
    }).catch(function () {});
  }
  function recBox(parent, before) {
    var b = parent.querySelector(':scope > .tls-rec');
    if (!b) { b = document.createElement('div'); b.className = 'tls-sg tls-rec'; parent.insertBefore(b, before || null); }
    return b;
  }
  function recFill(box, scope) {
    var seeds = [].slice.call(scope.querySelectorAll('a[href^="/"]')).map(function (a) { return norm(a.getAttribute('href')); }).filter(function (h, i, arr) { return h && !/checkout/.test(h) && arr.indexOf(h) === i; });
    var cp = []; try { cp = Object.values(cartObj().products).filter(function (e) { return !e.related_to; }); } catch (e) {}
    var ids = cp.map(function (e) { return String(e.id); }), key = ids.join(',') + '|' + seeds.length;
    if (!ids.length || !seeds.length) return;
    if (box.dataset.key === key) return; box.dataset.key = key;
    recommend(seeds, ids, box, ids);
  }
  // гарне підтвердження видалення з кошика замість системного вікна
  function ask(title, sub, yes, yesLabel) {
    var ov = document.createElement('div'); ov.className = 'tlq-ov';
    ov.innerHTML = '<div class="tlq" role="dialog" aria-modal="true"><div class="tlq-i">🗑</div><div class="tlq-t">' + esc(title) + '</div>' + (sub ? '<div class="tlq-s">' + esc(sub) + '</div>' : '') + '<div class="tlq-b"><button type="button" class="tlq-n">' + T.rmN + '</button><button type="button" class="tlq-y">' + (yesLabel || T.rmY) + '</button></div></div>';
    function done() { ov.remove(); document.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') { e.stopPropagation(); done(); } }
    ov.addEventListener('click', function (e) { if (e.target === ov) done(); });
    ov.querySelector('.tlq-n').onclick = done;
    ov.querySelector('.tlq-y').onclick = function () { done(); yes(); };
    document.addEventListener('keydown', key, true);
    document.body.appendChild(ov); ov.querySelector('.tlq-y').focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.j-remove-p');
    if (!b || b.__tlqOk) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var it = b.closest('.j-cart-product, .cart-item, tr'), tt = it && it.querySelector('.cart-title, .cart-item__title, .cart-item__link');
    ask(T.rmQ, tt ? tt.textContent.replace(/\s+/g, ' ').trim() : '', function () {
      var oc = window.confirm; window.confirm = function () { return true; };
      b.__tlqOk = 1; try { b.click(); } finally { b.__tlqOk = 0; setTimeout(function () { window.confirm = oc; }, 0); }
    });
  }, true);
  function clearCart() {
    var n = cartCount(); if (!n) return;
    ask(T.clrQ, T.clrS + ' (' + n + ')', function () {
      var C = cartObj(), q = Object.values(C.products).map(function (p) { return p.hash; });
      (function next() {
        if (!q.length) { setTimeout(function () { try { AjaxCart.getInstance().reloadHtml(); } catch (e) {} }, 400); return; }
        if (C.ajaxProcessing) return setTimeout(next, 150);
        C.removeProductByHash(q.shift()); setTimeout(next, 300);
      })();
    }, T.clrY);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.j-decrease-p');
    if (!b || b.__tlqOk) return;
    var it = b.closest('.j-cart-product, .cart-item, tr'), inp = it && it.querySelector('.j-quantity-p');
    if (!inp || +inp.value > 1) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var tt = it.querySelector('.cart-title, .cart-item__title, .cart-item__link');
    ask(T.rmQ, tt ? tt.textContent.replace(/\s+/g, ' ').trim() : '', function () {
      var oc = window.confirm; window.confirm = function () { return true; };
      b.__tlqOk = 1; try { b.click(); } finally { b.__tlqOk = 0; setTimeout(function () { window.confirm = oc; }, 0); }
    });
  }, true);
  // кошик (попап на ПК, шторка на телефоні) і сторінка оформлення
  var needReload = false;
  function cartInject() {
    if (!cartObj()) return;
    var sum = cartSum();
    [].slice.call(document.querySelectorAll('.popup.__cart .cart-content, #cart-drawer .cart__content, section.order')).forEach(function (ct) {
      var host = ct.matches('section.order') ? ct : ct;
      var bar = host.querySelector(':scope > .tls-bar');
      if (!sum) { if (bar) bar.remove(); var cl0 = host.querySelector('.tls-clr'); if (cl0) cl0.remove(); var r0 = host.parentNode && host.parentNode.querySelector(':scope > .tls-rec'); if (r0) { r0.remove(); host.parentNode.classList.remove('tls-hasrec'); } return; }
      if (!bar || bar.getAttribute('data-s') !== String(sum)) {
        var w = document.createElement('div'); w.innerHTML = shipBar(sum); var nb = w.firstChild; nb.setAttribute('data-s', String(sum));
        if (bar) bar.replaceWith(nb); else { var hd = host.querySelector(':scope > .order-header'); if (hd) hd.after(nb); else host.insertBefore(nb, host.firstChild); }
      }
      if (ct.matches('section.order')) return;
      var parent = ct.parentNode, sg = parent.querySelector(':scope > .tls-sg:not(.tls-rec)');
      if (!ct.querySelector('.tls-clr') && cartCount()) { var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'tls-clr'; cb.textContent = '🗑 ' + T.clr; cb.onclick = clearCart; var bb = ct.querySelector(':scope > .tls-bar'); if (bb) bb.after(cb); else ct.insertBefore(cb, ct.firstChild); }
      var add = parent.querySelector(':scope > .j-cart-additional');
      if (sum) recFill(recBox(parent, add), ct);
      if (sum >= FREE || !sum) { if (sg) sg.remove(); return; }
      if (!sg) { sg = document.createElement('div'); sg.className = 'tls-sg'; parent.insertBefore(sg, ct.nextSibling); sg.dataset.gap = ''; }
      var gap = FREE - sum;
      var seeds = [].slice.call(ct.querySelectorAll('a[href^="/"]')).map(function (a) { return norm(a.getAttribute('href')); }).filter(function (h, i, arr) { return h && !/checkout/.test(h) && arr.indexOf(h) === i; });
      if (seeds.length && sg.dataset.gap !== gap + '|' + seeds.length) {
        sg.dataset.gap = gap + '|' + seeds.length;
        suggest(gap, seeds, sg, cartIds());
      }
    });
  }
  // оформлення замовлення: смуга під «Доставка» і замість «уточнюється»
  function checkoutSuggest(sum) {
    if (!/\/checkout\//.test(location.pathname)) return;
    var host = document.querySelector('section.order') || document.querySelector('.order-details'); if (!host) return;
    var after = host.matches('section.order') ? null : host, par = after ? host.parentNode : host;
    var sg = document.querySelector('.tls-sg.tls-co');
    if (sum) { var rb = document.querySelector('.tls-rec.tls-co2'); if (!rb) { rb = document.createElement('div'); rb.className = 'tls-sg tls-rec tls-co2'; if (after) par.insertBefore(rb, after.nextSibling); else par.appendChild(rb); } recFill(rb, host); }
    if (sum >= FREE || !sum) { if (sg) sg.remove(); return; }
    if (!sg) { sg = document.createElement('div'); sg.className = 'tls-sg tls-co'; var rb2 = document.querySelector('.tls-rec.tls-co2'); par.insertBefore(sg, rb2 || (after ? after.nextSibling : null)); }
    var gap = FREE - sum;
    if (sg.dataset.gap !== String(gap)) {
      sg.dataset.gap = String(gap);
      var seeds = [].slice.call(document.querySelectorAll('section.order a[href^="/"], .order-list a[href^="/"], .order-details a[href^="/"], .order-product a[href^="/"]')).map(function (a) { return norm(a.getAttribute('href')); }).filter(function (h, i, arr) { return h && !/checkout/.test(h) && arr.indexOf(h) === i; });
      suggest(gap, seeds, sg, cartIds());
    }
  }
  function checkoutInject() {
    var dm = document.querySelector('.j-delivery-main-container'); if (!dm || !cartObj()) return;
    var sum = cartSum(); checkoutSuggest(sum); var sec = dm.closest('.checkout-step, section') || dm.parentNode;
    var bar = sec.querySelector('.tls-bar');
    if (!bar || bar.getAttribute('data-s') !== String(sum)) {
      var w = document.createElement('div'); w.innerHTML = shipBar(sum); var nb = w.firstChild; nb.setAttribute('data-s', String(sum)); nb.classList.add('tls-ck');
      if (bar) bar.replaceWith(nb); else sec.appendChild(nb);
    }
    var sel = dm.querySelector('select.j-delivery-type'), np = !sel || /^(3|17)$/.test(sel.value);
    [].slice.call(document.querySelectorAll('.j-delivery-commission-sum')).forEach(function (e) {
      if (/^\s*(уточнюється|уточняется)\s*$/i.test(e.textContent)) e.textContent = (sum >= FREE && np) ? T.freeS : T.byC;
    });
  }
  function render() {
    var a = get(), inC = cartIds(), sum = 0, sumSel = 0, nSel = 0, sel = [], all = [], cb = canBuy(), cS = cartSum(), cN = cartCount();
    var h = '<div class="tlf-ph"><span>♡ ' + T.list + (a.length ? ' (' + a.length + ')' : '') + '</span><button class="tlf-x" type="button" aria-label="×">×</button></div><div class="tlf-ls">';
    if (!a.length) h += '<div class="tlf-em">' + T.empty + '</div>';
    else h += '<label class="tlf-sa"><input type="checkbox" class="tlf-ck tlf-ckall"' + (a.every(function (x) { return x.s !== false; }) ? ' checked' : '') + '>' + T.selAll + '</label>';
    var selSum = 0;
    a.forEach(function (x, k) {
      var n = num(x.p), ok = x.d && x.d !== '-', inCart = ok && inC.indexOf(String(x.d)) >= 0, on = x.s !== false;
      sum += n; if (on) { sumSel += n; nSel++; }
      if (ok && !inCart) { all.push(x.d); if (on) { sel.push(x.d); selSum += n; } }
      var st = inCart ? '<span class="tlf-by tlf-in">✓ ' + T.inCart + '</span><button class="tlf-rc" type="button" data-rc="' + esc(x.d) + '">' + T.rmCart + '</button>' : (x.d === '-' ? '<a class="tlf-by tlf-na" href="' + link(x.u) + '">' + T.na + '</a>' : '');
      h += '<div class="tlf-it' + (on ? '' : ' tlf-off') + '"><input type="checkbox" class="tlf-ck" data-k="' + k + '"' + (on ? ' checked' : '') + ' aria-label="' + esc(x.t) + '">' + (x.i ? '<img src="' + x.i + '" alt="" loading="lazy">' : '') + '<div><a href="' + link(x.u) + '">' + esc(x.t) + '</a><div class="tlf-row">' + (x.p ? '<b>' + esc(x.p) + '</b>' : '') + st + '</div></div><button class="tlf-rm" type="button" data-k="' + k + '" title="' + T.del + '">×</button></div>';
    });
    var after = cS + selSum, gap = FREE - after;
    if (a.length && cb && gap > 0) h += '<div class="tls-sg"></div>';
    h += '</div>';
    if (a.length) {
      h += '<div class="tlf-ft">' + (cb ? shipBar(after) : '') + '<div class="tlf-sum tlf-s2"><span>' + T.total + ' (' + a.length + '):</span><b>' + fmt(sum) + '</b></div>' +
        '<div class="tlf-sum"><span>' + T.sel + ' (' + nSel + '):</span><b>' + fmt(sumSel) + '</b></div>';
      if (cb) {
        var allSum = 0; a.forEach(function (x) { if (all.indexOf(x.d) >= 0) allSum += num(x.p); });
        h += '<button class="tlf-all" type="button"' + (sel.length ? '' : ' disabled') + '>' + T.buySel + (sel.length ? ' (' + sel.length + ') · ' + fmt(selSum) : '') + (sel.length && after >= FREE ? '<small>🚚 ' + T.freeSub + '</small>' : '') + '</button>';
        if (all.length > sel.length) h += '<button class="tlf-all2" type="button">' + T.buyAll + ' (' + all.length + ') · ' + fmt(allSum) + (cS + allSum >= FREE ? '<small>🚚 ' + T.freeSub + '</small>' : '') + '</button>';
        if (cN) {
          var cp = []; try { cp = Object.values(cartObj().products).filter(function (e) { return !e.related_to; }); } catch (e) {}
          h += '<div class="tlf-cb"><div class="tlf-cbh"><span>🛒 ' + T.inCartNow + ' (' + cN + ')</span><b>' + fmt(cS) + '</b></div><ul>' + cp.slice(0, 3).map(function (e) { return '<li><span>' + esc(e.title) + '</span><i>' + (e.quantity > 1 ? e.quantity + ' × ' : '') + fmt(+e.price || 0) + '</i></li>'; }).join('') + (cp.length > 3 ? '<li class="tlf-cbm">+ ' + T.more + ' ' + (cp.length - 3) + '</li>' : '') + '</ul>' +
            '<button class="tlf-go" type="button">' + T.checkout + ' · ' + fmt(cS) + '</button></div>';
        }
      }
      h += '<button class="tlf-cl" type="button">' + T.clear + '</button></div>';
    }
    pn.innerHTML = h;
    pn.querySelector('.tlf-x').onclick = close;
    [].slice.call(pn.querySelectorAll('.tlf-rm')).forEach(function (b) { b.onclick = function () { var a2 = get(); a2.splice(+b.getAttribute('data-k'), 1); put(a2); }; });
    [].slice.call(pn.querySelectorAll('.tlf-ck[data-k]')).forEach(function (c) { c.onchange = function () { var a2 = get(), x = a2[+c.getAttribute('data-k')]; if (x) { x.s = c.checked; put(a2); render(); } }; });
    [].slice.call(pn.querySelectorAll('.tlf-rc')).forEach(function (b) { b.onclick = function () { b.disabled = true; rmCart(b.getAttribute('data-rc')); }; });
    var ca = pn.querySelector('.tlf-ckall'); if (ca) ca.onchange = function () { var a2 = get(); a2.forEach(function (x) { x.s = ca.checked; }); put(a2); render(); };
    var al = pn.querySelector('.tlf-all'); if (al) al.onclick = function () { buy(sel); };
    var al2 = pn.querySelector('.tlf-all2'); if (al2) al2.onclick = function () { buy(all); };
    var go = pn.querySelector('.tlf-go'); if (go) go.onclick = function () { close(); location.href = (RU ? '/ru' : '') + '/checkout/'; };
    var cl = pn.querySelector('.tlf-cl'); if (cl) cl.onclick = function () { put([]); };
    var sg = pn.querySelector('.tls-sg'); if (sg) suggest(gap, a.map(function (x) { return x.u; }), sg, inC.concat(a.map(function (x) { return String(x.d); })));
  }
  function open() { panel(); resolve(); render(); pn.classList.add('tlf-o'); ov.classList.add('tlf-o'); }
  function close() { if (pn) { pn.classList.remove('tlf-o'); ov.classList.remove('tlf-o'); } }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // шапка: сердечко з лічильником біля кошика
  function head() {
    var spots = [document.querySelector('.header__layout--bottom .header__column--right'), document.querySelector('.header__right, .header .header__icons, .header__actions')];
    spots.forEach(function (sp) {
      if (!sp || sp.querySelector('.tlf-head')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tlf-head'; b.setAttribute('aria-label', T.list); b.title = T.list;
      b.innerHTML = HEART + '<span class="tlf-n"></span>'; b.onclick = open;
      var cart = [].slice.call(sp.children).filter(function (c) { return /cart|кошик|корзин/i.test(c.className + ' ' + c.innerHTML.slice(0, 400)); }).pop();
      if (cart) sp.insertBefore(b, cart); else sp.appendChild(b);
      els.head.push(b);
    });
  }
  // сторінка товару
  function product() {
    var ps = document.querySelector('.product__section--price'), mob = !ps && document.querySelector('.product-card--main .product-card__price-box'), h1 = document.querySelector('h1.product-title, h1');
    if (!(ps || mob) || !h1 || document.querySelector('.tlf-btn')) return;
    var u = location.pathname, m = document.querySelector('meta[itemprop="price"]'), og = document.querySelector('meta[property="og:image"]');
    var bb = document.querySelector('.product__section--order [id^="j-buy-button-widget-"], .product-card--main [id^="j-buy-button-widget-"]');
    var it = { d: bb ? bb.id.slice(20) : '', u: u, t: h1.textContent.trim().replace(/\s+/g, ' '), i: og ? og.content.replace(/\/\d+x\d+l\d+\w+\//, '/480x480l85nn0/') : '', p: m ? Math.round(+m.content).toLocaleString('uk-UA') + ' грн' : '' };
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tlf-btn'; b.setAttribute('data-tlf', norm(u));
    b.innerHTML = '<span class="tlf-ic">' + HEART + '</span><span class="tlf-t">' + T.add + '</span>';
    b.onclick = function () { toggle(it); };
    if (ps) {
      var slot = ps.querySelectorAll('.product__block')[1] || ps;
      slot.style.display = 'flex'; slot.style.alignItems = 'center'; slot.style.justifyContent = 'flex-end';
      slot.appendChild(b);
    } else { var w = document.createElement('div'); w.style.cssText = 'margin:10px 0 4px'; w.appendChild(b); mob.parentNode.insertBefore(w, mob.nextSibling); }
  }
  // мінікартки
  function cards() {
    [].slice.call(document.querySelectorAll('.catalogCard, .catalog-card')).forEach(function (c) {
      var v = c.querySelector('.catalogCard-view, .catalog-card__view'), a = c.querySelector('a.catalogCard-image, a.catalog-card__image');
      if (!v || !a || v.querySelector('.tlf-card')) return;
      var img = c.querySelector('img.catalogCard-img, img.image__src'), pr = c.querySelector('[class*="catalogCard-price"], [class*="catalog-card__price"]');
      var cb = c.querySelector('[id^="j-buy-button-widget-"]'), cd = c.closest('[data-id]') || c.querySelector('[data-id]');
      var it = { d: cb ? cb.id.slice(20) : (cd ? cd.getAttribute('data-id') : ''), u: a.getAttribute('href'), t: (a.getAttribute('aria-label') || (img && img.alt) || '').replace(/\s*фото$/, ''), i: img ? img.getAttribute('src') : '', p: pr ? pr.textContent.replace(/\s+/g, ' ').trim().split(' грн')[0] + ' грн' : '' };
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tlf-card'; b.setAttribute('data-tlf', norm(it.u)); b.setAttribute('aria-label', T.add); b.title = T.add;
      b.innerHTML = HEART; b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); toggle(it); };
      if (getComputedStyle(v).position === 'static') v.style.position = 'relative';
      v.appendChild(b);
    });
  }
  // позначка «безкоштовна доставка» на товарах від 5000 грн
  var TRUCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7" cy="17" r="1.8" fill="currentColor"/><circle cx="17" cy="17" r="1.8" fill="currentColor"/></svg>';
  function headFree() {
    var sum = cartSum(), ok = sum >= FREE;
    [].slice.call(document.querySelectorAll('.j-basket-header, .header__button--cart')).forEach(function (h) {
      var b = h.querySelector('.tls-hf');
      if (ok && !b) { b = document.createElement('span'); b.className = 'tls-hf'; b.title = T.frP; b.innerHTML = TRUCK; (h.querySelector('.j-basket-link') || h).appendChild(b); }
      if (!ok && b) b.remove();
    });
  }
  function freeBadges() { headFree();
    var m = document.querySelector('meta[itemprop="price"]'), pr = m ? +m.content : 0;
    var spot = document.querySelector('.product__section--order') || document.querySelector('.product-card--main .product-card__price-box');
    if (spot && pr >= FREE && !document.querySelector('.tls-fp')) { var e = document.createElement('div'); e.className = 'tls-fp'; e.innerHTML = TRUCK + '<span>' + T.frP + '</span>'; spot.parentNode.insertBefore(e, spot.nextSibling); }
    [].slice.call(document.querySelectorAll('.catalogCard-price, .catalog-card__prices')).forEach(function (pe) {
      var host = pe.closest('.catalogCard, .catalog-card'); if (!host || host.querySelector('.tls-fc') || host.classList.contains('__category')) return;
      var v = pe.querySelector('.catalog-card__price--new, .catalog-card__price') || pe; if (num(v.textContent) < FREE) return;
      var e = document.createElement('div'); e.className = 'tls-fc'; e.innerHTML = TRUCK + '<span>' + T.frC + '</span>'; pe.parentNode.insertBefore(e, pe.nextSibling);
    });
  }
  function all() { freeBadges(); head(); product(); cards(); sync(); cartInject();
    try { AjaxCart.getInstance().attachEventHandler('onChange', function () { setTimeout(function () { if (needReload) { needReload = false; try { AjaxCart.getInstance().reloadHtml(); } catch (e) {} } cartInject(); headFree(); checkoutInject(); if (pn && pn.classList.contains('tlf-o')) render(); }, 50); }); } catch (e) {}
  }
  var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  var tmr; new MutationObserver(function () { clearTimeout(tmr); tmr = setTimeout(function () { cards(); sync(true); cartInject(); freeBadges(); checkoutInject(); }, 250); }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('storage', function (e) { if (e.key === KEY) sync(); });
})();
