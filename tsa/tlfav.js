/* techlight-shop: обране (сердечко) без реєстрації — зберігається в браузері покупця (03.12.2026) */
(function () {
  'use strict';
  if (window.__tlFav) return; window.__tlFav = 1;
  var RU = /^\/ru(\/|$)/.test(location.pathname), KEY = 'tl_fav_v1';
  var T = RU ? { add: 'В желания', added: 'В желаниях', list: 'Желания', empty: 'Пока пусто. Нажмите ♡ на товаре, чтобы сохранить его здесь.', del: 'Убрать', clear: 'Очистить список', buy: 'Купить', inCart: 'В корзине', total: 'Всего в желаниях', sel: 'Выбрано', buySel: 'Добавить выбранное в корзину', buyAll: 'Добавить всё в корзину', inCartNow: 'Сейчас в корзине', more: 'ещё', checkout: 'Оформить заказ', selAll: 'Выбрать все', na: 'Нет в наличии', toCart: 'Перейти в корзину', rmCart: 'Убрать из корзины', freeSub: 'с бесплатной доставкой', need: 'До бесплатной доставки Новой почтой не хватает', free: 'Бесплатная доставка Новой почтой', sgH: 'Добавьте товары — и доставка будет бесплатной', popH: 'Популярные товары', byC: 'по тарифам перевозчика', freeS: 'бесплатно', frP: 'Бесплатная доставка Новой почтой', frC: 'Бесплатная доставка', ord: 'Оформить заказ', alsoIn: 'В заказ также войдут из корзины', recH: 'Рекомендуем купить', clr: 'Очистить корзину', clrQ: 'Очистить корзину?', clrS: 'Все товары будут удалены из корзины', clrY: 'Да, очистить', rmQ: 'Удалить товар из корзины?', rmY: 'Да, удалить', rmN: 'Нет, оставить' }
             : { add: 'В бажання', added: 'У бажаннях', list: 'Бажання', empty: 'Поки порожньо. Натисніть ♡ на товарі, щоб зберегти його тут.', del: 'Прибрати', clear: 'Очистити список', buy: 'Купити', inCart: 'У кошику', total: 'Усього в бажаннях', sel: 'Обрано', buySel: 'Додати обране в кошик', buyAll: 'Додати все в кошик', inCartNow: 'Зараз у кошику', more: 'ще', checkout: 'Оформити замовлення', selAll: 'Обрати всі', na: 'Немає в наявності', toCart: 'Перейти в кошик', rmCart: 'Прибрати з кошика', freeSub: 'з безкоштовною доставкою', need: 'До безкоштовної доставки Новою поштою не вистачає', free: 'Безкоштовна доставка Новою поштою', sgH: 'Додайте товари — і доставка буде безкоштовною', popH: 'Популярні товари', byC: 'за тарифами перевізника', freeS: 'безкоштовно', frP: 'Безкоштовна доставка Новою поштою', frC: 'Безкоштовна доставка', ord: 'Оформити замовлення', alsoIn: 'До замовлення також увійдуть з кошика', recH: 'Рекомендуємо придбати', clr: 'Очистити кошик', clrQ: 'Очистити кошик?', clrS: 'Усі товари буде видалено з кошика', clrY: 'Так, очистити', rmQ: 'Видалити товар з кошика?', rmY: 'Так, видалити', rmN: 'Ні, залишити' };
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
    '.tlf-ord{display:block;width:100%;padding:13px;border:0;border-radius:8px;background:#e30613;color:#fff;font:700 16px/1.1 inherit;cursor:pointer;margin-bottom:10px}.tlf-ord:hover{background:#c00510}.tlf-ord[disabled]{background:#ccc;cursor:default}.tlf-ord small{display:block;font-weight:400;font-size:12px;margin-top:4px}.tlf-warn{font-size:12px;color:#6b7280;margin:-2px 0 8px;text-align:center}.tlf-ft .tlf-all{background:#fff;color:#e30613;border:1.5px solid #e30613;font-size:15px;padding:11px}.tlf-ft .tlf-all:hover{background:#fdecee}.tlf-ft .tlf-all[disabled]{background:#fff;color:#bbb;border-color:#ddd}.tlf-ft .tlf-all2{border-color:#cfd6d9;color:#3a4a50;font-size:14px}' +
    '.tlf-all2 small{display:block;font-weight:400;font-size:12px;margin-top:4px}.tlf-cb{border:1px solid #e6eaec;border-radius:10px;padding:10px 12px;margin:0 0 10px;background:#fafbfb}.tlf-cbh{display:flex;justify-content:space-between;font-size:14px;font-weight:600;margin-bottom:6px}.tlf-cb ul{list-style:none;margin:0 0 10px;padding:0}.tlf-cb li{display:flex;gap:8px;justify-content:space-between;font-size:12px;color:#555;padding:2px 0}.tlf-cb li span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tlf-cb li i{font-style:normal;white-space:nowrap}.tlf-cbm{color:#888}.tlf-cb .tlf-go{margin:0}' +
    '.tlp-add{position:relative}.phones--header .phones__item--email{padding-right:12px!important}.phones--header .phones__item--email .phones__item-link{display:inline-flex!important;align-items:center;gap:8px;white-space:nowrap;overflow:visible!important;max-width:none!important}.tlp-mail{display:inline-flex;line-height:0}' +
    '.tlp-m{display:inline-flex;gap:6px;margin-left:8px;vertical-align:middle}.tlp-m a{display:inline-flex;line-height:0;border:0!important}.tlp-m a:hover{opacity:.8}' +
    '.phones--dropdown.phones--header .phones__dropdown,.phones--dropdown.phones--header .phones__callback{transition:opacity .15s,visibility 0s linear .15s!important}.phones--dropdown.phones--header:hover .phones__dropdown,.phones--dropdown.phones--header:hover .phones__callback{transition:opacity .2s .4s,visibility 0s linear .4s!important}.phones--dropdown.phones--header{transition:z-index 0s linear .15s!important}.phones--dropdown.phones--header:hover{transition:z-index 0s linear .4s!important}' +
    '.tls-sets{margin:22px 0!important;border:1px solid #e3e7ea;border-left:4px solid #1f5fa8;border-radius:10px;padding:14px 16px;background:#f7f9fa;clear:both}.tls-sets .tls-sets-h{font:700 17px/1.3 "Roboto Condensed",Arial,sans-serif;color:#1a1a1a;margin:0 0 12px;display:flex;align-items:center;gap:8px}.tls-sets .tls-sc{display:inline-block!important;width:auto!important;min-width:22px;height:22px;line-height:22px;border-radius:11px;background:#1f5fa8;color:#fff;font:700 12px/22px Arial,sans-serif;text-align:center;padding:0 7px;font-style:normal}' +
    '.tls-sets .tls-sets-g{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin:0;padding:0}.tls-sets a.tls-set{display:flex!important;gap:12px;align-items:center;background:#fff;border:1px solid #e3e7ea;border-radius:8px;padding:8px 10px;text-decoration:none!important;color:#1a1a1a!important;transition:border-color .15s,box-shadow .15s;min-width:0}.tls-sets a.tls-set:hover{border-color:#e30613;box-shadow:0 2px 8px rgba(0,0,0,.06)}' +
    '.tls-sets .tls-si{width:72px;height:72px;flex:0 0 72px;display:flex;align-items:center;justify-content:center;background:#fff}.tls-sets .tls-si img{max-width:72px!important;max-height:72px!important;width:auto!important;height:auto!important;margin:0!important;display:block}.tls-sets .tls-sd{display:block;min-width:0;flex:1}.tls-sets .tls-sn{font:500 14px/1.3 Arial,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0}.tls-sets a.tls-set:hover .tls-sn{color:#e30613}.tls-sets .tls-sa{font-size:12px;color:#6b7780;margin:3px 0 0}.tls-sets .tls-sp{font:700 15px/1.2 "Roboto Condensed",Arial,sans-serif;color:#e30613;margin:4px 0 0}.tls-sets a.tls-set.tls-hid{display:none!important}.tls-sets .tls-more{display:block;margin:12px auto 0;background:#fff;border:1px solid #1f5fa8;color:#1f5fa8;border-radius:6px;padding:8px 16px;font:600 14px/1 Arial,sans-serif;cursor:pointer}.tls-sets .tls-more:hover{background:#1f5fa8;color:#fff}@media (max-width:767px){.tls-sets{padding:12px}.tls-sets .tls-sets-g{grid-template-columns:1fr}}' +
    '.tls-when{display:flex;flex-wrap:wrap;gap:4px 16px;margin:10px 0 4px;font-size:14px;line-height:1.35;color:#333}.tls-when b{color:#1a7f37}.tls-when .tls-wr{color:#5b6770}.tls-when a{color:#1f5fa8}' +
    '.tls-qk{margin:0 0 14px!important}.tls-qkb{display:block;width:100%;margin:-4px 0 16px;padding:10px 12px;border:1px dashed #1f5fa8;border-radius:8px;background:#f4f8fc;color:#1f5fa8;font:600 14px/1.3 inherit;cursor:pointer}.tls-qkb:hover{border-color:#e30613;color:#e30613}' +
    '.tls-also{margin:0 0 30px}.tls-also .tls-sg{margin:12px 0 0}.tls-also .tls-c{flex-basis:178px;padding:10px}.tls-also .tls-c img{height:140px}.tls-also .tls-l span{font-size:13.5px;min-height:53px}.tls-also .tls-c b{font-size:16px}@media (max-width:767px){.tls-also .tls-c{flex-basis:150px}.tls-also .tls-c img{height:115px}}' +
    '.tls-hf{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#2bbf3c;color:#fff;margin-left:6px;vertical-align:middle;flex:0 0 24px}.tls-hf svg{width:15px;height:15px}.header__button--cart .tls-hf{position:absolute;left:4px;bottom:14px;width:18px;height:18px;margin:0;pointer-events:none}.header__button--cart .tls-hf svg{width:12px;height:12px}@media (max-width:767px){.tlf-head .tlf-n{top:14px}}' +
    '.j-site-menu>.site-menu__item+.site-menu__item{margin-left:14px!important}.tls-hasrec > .j-cart-additional{display:none!important}.tls-rec{margin-top:6px}.tls-clr{display:block;margin:-4px 0 10px auto;background:none;border:0;color:#7a868c;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline;padding:2px 0}.tls-clr:hover{color:#e30613}section.order .tls-rec.tls-co2{padding:12px 16px 4px;border-top:1px solid #eee;box-sizing:border-box}.tls-rec.tls-co2{width:0;min-width:100%;max-width:100%}' +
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
  function buy(ids, done) {
    if (!canBuy()) return;
    if (!ids.length) { if (done) done(); return; }
    try {
      AjaxCart.openCartOnAdd = false;
      // по одному: масове додавання Хорошопа не оновлює кошик у шапці
      var q = ids.slice(), C = AjaxCart.getInstance().Cart;
      (function next() {
        if (!q.length) { if (done) (function w() { if (C.ajaxProcessing) return setTimeout(w, 150); setTimeout(done, 200); })(); return; }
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
  var FREE = 5000, FIT_FROM = 2500;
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
  // справжні «Хіти продажу» + «Новинки» з вітрини головної (віджет special_offers), через один
  function hitsNew() {
    var c = cacheGet('HN'); if (c) return Promise.resolve(c);
    function blk(r) { return new Promise(function (res) { try { sendAjax((window.GLOBAL && GLOBAL.URI_PREFIX || (RU ? '/ru/' : '/')) + '_widget/special_offers/block/' + r + '/', { token: 'homepage-showcase-default-1', settingsStorage: { type: 'cache', keyPrefix: 'pages/1' } }, function (st, n) { res(st === 'OK' && n && n.html ? parseCards(new DOMParser().parseFromString('<div>' + n.html + '</div>', 'text/html')) : []); }); } catch (e) { res([]); } }); }
    return Promise.all([blk('hits'), blk('novelties')]).then(function (l) {
      var out = [], i; for (i = 0; i < Math.max(l[0].length, l[1].length); i++) { if (l[0][i]) out.push(l[0][i]); if (l[1][i]) out.push(l[1][i]); }
      cacheSet('HN', out); return out;
    });
  }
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
  // набори: склад → набори (артикул компонента → id наборів), id → [url, к-сть позицій]
  var SETS = {"636":["/nabor-kabelnykh-nakonechnykov-dlia-opressovky-dlia-hylz-kontaktnykh-knipex-97-90-13/",1],"768":["/nabir-kabelnykh-nakonechnykiv-z-instrumentom-dlia-obpresuvannia-knipex-97-90-05/",1],"769":["/nabir-kabelnykh-nakonechnykiv-dlia-obpresuvannia-z-obtysknym-instrumentom-knipex-97-90-21/",1],"770":["/nabir-kabelnykh-nakonechnykiv-dlia-obpresuvannia-z-obtysknym-instrumentom-i-znimachem-izoliatsii-knipex-97-90-22/",2],"771":["/nabir-kabelnykh-nakonechnykiv-z-instrumentom-dlia-obpresuvannia-knipex-97-90-06/",1],"772":["/nabir-kabelnykh-nakonechnykiv-z-instrumentom-dlia-obpresuvannia-kintsevykh-hilz-knipex-97-90-09/",1],"773":["/nabir-kabelnykh-nakonechnykiv-z-instrumentom-dlia-obpresuvannia-kintsevykh-hilz-i-instrumentom-dlia-vydalennia-izoliatsii-knipex-97-90-10/",2],"775":["/nabir-kabelnykh-nakonechnykiv-z-instrumentom-dlia-obpresuvannia-kontaktnykh-hilz-knipex-97-90-23/",1],"776":["/nabir-kabelnykh-nakonechnykiv-dlia-obpresuvannia-z-klishchamy-dlia-obtysku-i-zniattia-izoliatsii-knipex-97-90-25/",1],"777":["/nabir-kabelnykh-nakonechnykiv-dlia-obpresuvannia-z-klishchamy-dlia-obtysku-i-zniattia-izoliatsii-knipex-97-90-26/",1],"778":["/valiza-dlia-fotohalvaniky-knipex-97-91-01/",3],"869":["/korobka-z-naborom-z-izolovanymy-kontaktnymy-hilzamy-knipex-97-99-905/",1],"889":["/nabir-perestavnykh-klishchiv-haikovykh-klіuchiv-5-predmetiv-knipex-00-19-55-s4/",5],"890":["/nabir-cobra-5-predmetiv-knipex-00-19-55-s5/",6],"891":["/nabir-shchyptsiv-dlia-stopornykh-kilets-4-predmeta-knipex-00-19-56/",4],"892":["/nabir-shchyptsiv-dlia-stopornykh-kilets-4-predmeta-knipex-00-19-56-v01/",4],"893":["/nabir-pretsyziinykh-shchyptsiv-dlia-stopornykh-kilets-4-predmeta-knipex-00-19-57/",4],"894":["/nabir-shchyptsiv-dlia-stopornykh-kilets-4-predmeta-knipex-00-19-57-v01/",4],"895":["/nabir-shchyptsiv-dlia-stopornykh-kilets-8-predmetiv-knipex-00-19-58-v01/",8],"896":["/nabir-shchyptsiv-dlia-stopornykh-kilets-8-predmetiv-knipex-00-19-58-v02/",8],"897":["/nabir-dlia-podilu-kabelnykh-stiazhok-knipex-00-19-72-v01/",3],"898":["/nabir-instrumentiv-srz-6-pretsyziinykh-shchyadyshi-z-pptsiv-dlia-stopornykh-kilets-u-vkloroplastu-knipex-00-20-01-v02/",6],"899":["/nabir-shchyptsiv-dlia-stopornykh-kilets-srz-ii-nabir-z-chotyrokh-pretsyziinykh-shchyptsiv-dlia-stopornykh-kilets-u-vkladyshi-z-poroplastu-knipex-00-20-01-v09/",4],"900":["/nabir-klishchiv-basic-knipex-00-20-01-v15/",4],"901":["/nabir-instrumentiv-avtomobilnyi-knipex-00-20-01-v16/",4],"902":["/nabir-khromovanykh-instrumentiv-basic-chrom-knipex-00-20-01-v17/",4],"903":["/nabir-pretsyziinykh-shchyptsiv-dlia-stopornykh-kilets-knipex-00-20-03-sb/",4],"904":["/nabir-shchyptsiv-dlia-stopornykh-kilets-knipex-00-20-03-v02/",4],"905":["/nabir-pretsyziinykh-shchyptsiv-dlia-stopornykh-kilets-knipex-00-20-04-sb/",8],"906":["/nabir-shchyptsiv-dlia-stopornykh-kilets-knipex-00-20-04-v01/",8],"907":["/nabir-bestseller-knipex-00-20-09-v01/",3],"908":["/nabir-cobra-knipex-00-20-09-v02/",4],"909":["/nabir-alligator-knipex-00-20-09-v03/",3],"910":["/korobka-z-instrumentamy-osoblyvoi-potuzhnosti-knipex-00-20-10/",3],"911":["/nabir-montazhnyi-knipex-00-20-11/",3],"912":["/nabir-montazhnyi-knipex-00-20-11-v01/",3],"913":["/nabir-instrumentiv-elektroizolovani-knipex-00-20-12/",3],"914":["/paket-vykrutky-knipex-00-20-12-v01/",6],"915":["/nabir-vykrutok-po-normam-vde-priamyi-shlits-phillips-knipex-00-20-12-v02/",6],"916":["/nabir-vykrutok-po-normam-vde-phillips-pozidriv-knipex-00-20-12-v03/",6],"917":["/nabir-vykrutok-po-normam-vde-priamyi-shlits-phillips-pozidriv-knipex-00-20-12-v04/",6],"918":["/nabir-vykrutok-po-normam-vde-plusminus-priamyi-shlits-knipex-00-20-12-v05/",6],"919":["/nabir-instrumentiv-elektroizolovani-knipex-00-20-13/",2],"921":["/nabir-ploskohubtsiv-dlia-elektroniky-knipex-00-20-16/",7],"922":["/nabir-ploskohubtsiv-dlia-elektroniky-knipex-00-20-16-p/",6],"923":["/nabir-ploskohubtsiv-dlia-elektroniky-knipex-00-20-16-p-esd/",6],"924":["/nabir-ploskohubtsiv-dlia-elektroniky-knipex-00-20-17/",6],"925":["/nabir-ploskohubtsiv-dlia-elektroniky-knipex-00-20-18/",2],"926":["/nabir-ploskohubtsiv-dlia-elektroniky-knipex-00-20-18-esd/",2],"927":["/nabir-mini-klishchiv-v-poiasnii-sumtsi-dlia-instrumentiv-knipex-00-20-72-v01/",3],"928":["/nabir-mini-klishchiv-v-poiasnii-sumtsi-dlia-instrumentu-knipex-00-20-72-v02/",3],"929":["/nabir-mini-klishchiv-v-poiasnii-sumtsi-dlia-instrumentiv-knipex-00-20-72-v06/",2],"930":["/l-boxx-elektro-65-predmetiv-knipex-00-21-19-lb-e/",14],"931":["/l-boxx-santekhnika-52-predmeta-knipex-00-21-19-lb-s/",13],"933":["/instrumentalna-valiza-robust34-elektro-26-predmetiv-knipex-00-21-36/",9],"934":["/instrumentalna-valiza-robust45-elektro-63-predmeta-z-vbudovanymy-kolishchatkamy-i-vysuvnoіu-ruchkoіu-knipex-00-21-37/",13],"935":["/sumka-dlia-instrumentiv-elektro-knipex-00-21-02-el/",12],"936":["/valiza-z-instrumentom-dlia-elektromontazhu-7-predmetiv-knipex-00-21-15/",5],"937":["/valiza-z-instrumentom-nabir-elektryka-20-predmetiv-knipex-00-21-20/",19],"938":["/valiza-z-instrumentom-santekhnika-52-predmeta-knipex-00-21-21-hk-s/",6],"939":["/nabir-pretsyziinykh-shchyptsiv-dlia-stopornykh-kilets-8-predmetiv-knipex-00-21-25/",8],"940":["/nabir-klishchiv-knipex-00-31-20-v01/",2],"941":["/nabir-klishchiv-knipex-00-31-20-v02/",2],"942":["/nabir-klishchiv-knipex-00-31-20-v03/",2],"946":["/nabir-dlia-fiksatsii-instrumentu-00-50-04-t-bk/",3],"1694":["/nabor-kabelnykh-nakonechnykiv-dlia-obpresuvannia-zi-strypperom-ta-pres-klishchamy-knipex-97-90-14/",2],"1695":["/nabor-kabelnykh-nakonechnykiv-dlia-obpresuvannia-zi-strypperom-ta-pres-klishchamy-knipex-97-90-15/",2],"1696":["/nabor-kabelnykh-nakonechnykiv-dlia-obpresuvannia-zi-strypperom-ta-pres-klishchamy-knipex-97-90-16/",2],"1697":["/nabor-kabelnykh-nakonechnykiv-dlia-obpresuvannia-zi-strypperom-ta-pres-klishchamy-knipex-97-90-17/",2],"1752":["/nabir-dlia-elektromontazhu-knipex-00-31-30-bk-v01/",3],"1753":["/nabir-mini-klishchiv-u-poiasnii-sumtsi-dlia-instrumentiv-knipex-00-20-72-v04/",2],"1754":["/instrumentalna-valiza-big-twin-nabir-elektryka-knipex-00-21-42/",13],"1755":["/nabir-elektryka-v-sumtsi-compact-14-predmetiv-knipex-00-21-11/",12],"1756":["/instrumentalna-valiza-robust23-elektro-knipex-00-21-35/",7],"1757":["/nabir-mini-klishchiv-xs-v-poiasnii-sumtsi-knipex-00-20-72-v04-xs/",3],"1758":["/nabir-cobra-3-sektsiinyi-knipex-00-19-55-s8/",3],"1760":["/nabir-perestavnykh-klishchiv-haikovykh-klіuchiv-3-sektsiinyi-knipex-00-19-55-s7/",6],"1761":["/nabir-perestavnykh-klishchiv-haikovykh-klіuchiv-3-sektsiinyi-knipex-00-19-55-s6/",4],"1762":["/nabir-instrumentiv-electro-1-knipex-00-20-90-v01/",8],"1763":["/nabir-instrumentiv-electro-2-knipex-00-20-90-v02/",11],"1918":["/chemodan-kompaktnyi-z-elektroizolovanymy-instrumentamy-17-predmetiv-knipex-98-99-11/",15],"1936":["/chemodan-standartnyi-z-elektroizolovanymy-instrumentamy-26-predmetiv-knipex-98-99-12/",24],"1998":["/nabir-pretsyziinykh-pintsetiv-5-sht.-knipex-92-00-02/",6],"2000":["/nabir-universalnykh-pintsetiv-esd-5-predmetiv-knipex-92-00-01-esd/",6],"2001":["/nabir-pretsyziinykh-pintsetiv-smd-5-predmetiv-knipex-92-00-03/",6],"2002":["/nabir-izolovanykh-pintsetiv-5-predmetiv-knipex-92-00-04/",6],"2006":["/nabir-plastykovykh-pintsetiv-esd-5-predmetiv-knipex-92-00-05-esd/",6],"2060":["/valiza-dlia-instrumentiv-basic-e-mobility-knipex-00-21-05-ev/",24],"2061":["/valiza-dlia-instrumentiv-big-basic-move-elektroplus-68-shtuk-knipex-00-21-06/",26],"2062":["/valiza-dlia-santekhnichnykh-instrumentiv-big-basic-move-knipex-00-21-06-hk-s/",4],"2063":["/valiza-dlia-elektroinstrumentu-big-basic-move-24-shtuk-knipex-00-21-06-hl-s/",5],"2079":["/valiza-z-instrumentamy-big-twin-move-elektro-63-predmeta-knipex-00-21-41/",13],"2103":["/nabir-klishchiv-z-3-kh-shtuk-knipex-twingrip-z-frontalnym-zakhoplenniam-knipex-00-19-61-v01/",4],"2104":["/nabir-klishchiv-knipex-z-2-shtuk-twingrip-z-frontalnym-zakhoplenniam-knipex-00-19-61-v02/",3],"2119":["/nabir-kabelnykh-nakonechnykiv-dlia-opresuvannia-dlia-kontaktnykh-hilz-13-teilig-knipex-97-90-27/",1],"2120":["/komplekt-dlia-montazhu-fotoelektrychnykh-system-z-ergostrip-pv-ta-knipex-preciforce-knipex-00-31-31-v01-sb/",2],"2164":["/nabir-klishchiv-vde-chrom-i-4-predmety-knipex-00-20-01-v20/",4],"2165":["/nabir-klishchiv-vde-chrom-ii-4-predmety-knipex-00-20-01-v21/",4],"2166":["/nabir-klishchiv-santekhnichnykh-cobra-4-predmety-knipex-00-20-01-v23/",4],"2167":["/nabir-klishchiv-haikovykh-kliuchiv-pliers-wrench-5-predmetiv-knipex-00-20-01-v24/",5],"2168":["/nabir-klishchiv-basic-ii-4-predmety-knipex-00-20-01-v25/",4],"2169":["/nabir-klishchiv-bestseller-3-predmety-knipex-00-20-01-v26/",3]}, SIDX = {"97 53 18":[636,1694,2061],"97 71 180":[768,771],"97 52 36":[769,770],"12 42 195":[770,1697],"97 53 04":[772,773,930,933,934,1754,1755,1756,2079],"12 40 200":[773,933,937,1696,1755,1756],"97 52 38":[775],"97 22 240":[776],"97 32 240":[777],"97 43 200 A":[778],"95 16 165":[778,1762,1763],"12 12 11":[778],"97 99 330":[869],"86 03 125":[889,1753,1761,2167],"86 03 150":[889,927,1760,2167],"86 03 180":[889,930,934,937,942,1754,1761,2079,2167],"86 03 250":[889,931,938,1760,1761,2062,2167],"86 03 300":[889,1760],"87 01 125":[890,927,1753,1758,2166],"87 01 300":[890,908,1760,2166],"87 01 150":[890,908,928,929,1760],"87 01 180":[890,908,930,933,934,940,1754,1756,1758,1762,1763,2061,2079,2166],"87 01 250":[890,900,907,908,910,931,938,940,942,1755,1758,1760,2166,2168,2169],"00 19 55 S5 LE":[890],"44 21 J21":[891,895,906],"46 21 A21":[891,895,906],"44 11 J2":[891,892,895,904,906],"46 11 A2":[891,892,895,904,906],"44 11 J1":[892,895,904,906],"46 11 A1":[892,895,904,906],"48 11 J1":[893,896,898,903,905,939],"48 11 J2":[893,894,896,898,899,903,905,939],"49 11 A2":[893,894,896,898,899,903,905,939],"49 11 A1":[893,896,898,903,905,939],"48 21 J21":[894,896,898,899,905,939],"49 21 A21":[894,896,898,899,905,939],"44 21 J11":[895,906],"46 21 A11":[895,906],"48 21 J11":[896,905,939],"49 21 A11":[896,905,939],"79 02 125 S1":[897],"86 05 150":[897],"86 05 150 S02":[897],"03 02 180":[900,907,911,2169],"26 12 200":[900,911],"74 02 180":[900],"08 21 145":[901],"28 71 280":[901],"28 81 280":[901],"74 01 180":[901],"03 05 180":[902,912],"26 15 200":[902,912],"74 05 180":[902,912],"87 05 250":[902],"70 02 160":[907,911,2168,2169],"88 01 180":[909,941],"88 01 250":[909,941,2062],"88 01 300":[909,2062],"02 01 180":[910],"74 01 160":[910,928],"03 06 180":[913,935,936,937,2063,2164,2165],"26 16 200":[913,919,931,936,937,938,2060,2063,2164,2165],"70 06 160":[913,919,930,933,934,935,936,937,1752,1754,1755,1756,2060,2061,2062,2063,2079,2164,2165],"98 20 30":[914,915],"98 20 40":[914,1918,1936],"98 20 55":[914,931,1918,1936],"98 20 65":[914,2060],"98 24 01":[914,931,1936,2060],"98 24 02":[914,931,1936,2060],"98 20 40 SL":[915,917,918,937,2061],"98 20 55 SL":[915,935,937,2061],"98 20 65 SL":[915,935,937],"98 24 01 SL":[915,916,917,935,937,2061],"98 24 02 SL":[915,916,917,935,937,1755,2061],"98 24 00":[916,1918,1936],"98 25 00":[916],"98 25 01 SL":[916,917,930,934,937,1754,1755,2061,2079],"98 25 02 SL":[916,917,937,1755,2061],"98 20 25":[917,918,935,937,1936,2061],"98 24 01 SLS":[918],"98 24 02 SLS":[918],"98 25 01 SLS":[918,1762,1763,2061],"98 25 02 SLS":[918,1762,1763,2061],"35 12 115":[921],"35 22 115":[921,925],"35 32 115":[921],"64 32 120":[921],"77 02 115":[921,925],"77 42 115":[921],"92 34 36":[921],"34 12 130":[922],"34 22 130":[922],"34 32 130":[922],"79 02 120":[922],"79 02 125":[922],"79 42 125":[922],"34 12 130 ESD":[923],"34 22 130 ESD":[923],"34 32 130 ESD":[923],"79 02 120 ESD":[923],"79 02 125 ESD":[923],"79 42 125 ESD":[923],"35 12 115 ESD":[924],"35 22 115 ESD":[924,926],"35 42 115 ESD":[924],"64 32 120 ESD":[924],"77 32 115 ESD":[924],"77 02 115 ESD":[924,926],"00 19 72 LE":[927,928],"08 22 145":[929],"00 21 19 LB WK":[930],"00 21 19 LB":[930],"16 95 01 SB":[930,933,934,935,937,1752,1754,1755,1756,1763,2061,2079],"98 20 35 SL":[930,934,935,1754,1755,2061,2079],"08 26 145":[930,933,934,1754,2061,2079],"13 86 200":[930,933,934,1752,1754,1755,1756,2061,2079,2164],"26 26 200":[930,934,937,1754,1762,1763,2061,2079],"74 06 200":[930,934,937,1754,1762,1763,2061,2079],"00 11 01":[930,931,933,934,938,1754,1762,1763,2061,2079],"74 06 180":[931,938],"87 01 400":[931,938],"98 26 25":[931,2061],"98 26 20":[931,2061],"98 26 15":[931,2061],"98 20 35":[931,1918,1936,2060],"00 21 36 LE":[933],"00 21 37 LE":[934],"11 06 160":[935,2063],"16 20 165 SB":[935,2063],"25 06 160":[935],"00 21 15 LE":[936],"88 03 180":[936],"00 21 20 LE":[937],"87 03 250":[937],"95 16 200":[937],"00 50 01 T BK":[946],"00 50 02 T BK":[946],"00 50 03 T BK":[946],"12 52 195":[1694,1695],"97 53 09":[1695,1696,1697],"00 21 42 LE":[1754],"78 06 125":[1755,1763,2061],"00 21 11 LE":[1755],"00 21 41 LE":[2079],"00 21 35 LE":[1756],"87 00 100":[1757],"86 04 100":[1757,2167],"00 19 72 XS LE":[1757],"00 19 55 S6 LE":[1761],"16 80 125 SB":[1762],"12 62 180":[1763],"97 78 180":[1763],"98 45 250":[1918],"98 45 125":[1918],"03 07 200":[1918,1936],"70 07 160":[1918,1936],"98 47 14":[1918,1936],"98 47 13":[1918,1936],"98 47 17":[1918,1936],"98 47 12":[1918,1936],"98 47 11":[1918,1936],"98 47 10":[1918,1936],"98 47 19":[1918,1936],"98 53 03":[1936],"98 00 12":[1936,2060],"98 00 17":[1936],"98 00 14":[1936],"98 00 19":[1936],"98 00 13":[1936,2060],"98 00 11":[1936,2060],"98 00 10":[1936,2060],"92 21 01":[1998],"92 21 02":[1998],"92 21 03":[1998],"92 31 01":[1998],"92 51 01":[1998],"00 19 92 V02 LE":[1998,2000,2001,2006],"92 28 69 ESD":[2000],"92 28 70 ESD":[2000],"92 28 71 ESD":[2000],"92 38 75 ESD":[2000],"92 58 74 ESD":[2000],"92 01 01":[2001],"92 01 02":[2001],"92 01 03":[2001],"92 01 04":[2001],"92 02 54":[2001],"92 27 61":[2002],"92 27 62":[2002],"92 37 64":[2002],"92 47 01":[2002],"92 67 63":[2002],"00 19 92 V01 LE":[2002],"92 09 01 ESD":[2006],"92 09 02 ESD":[2006],"92 09 03 ESD":[2006],"92 09 04 ESD":[2006],"92 09 05 ESD":[2006],"98 35 250":[2060],"98 35 125":[2060],"86 06 250":[2060],"98 37 10":[2060],"98 37 13":[2060],"98 37 11":[2060],"98 37 12":[2060],"98 00 08":[2060],"98 62 01":[2060],"98 65 41":[2060],"98 66 30":[2060],"98 00 09":[2060],"98 62 02":[2060],"98 24 03":[2060],"00 21 06 LE":[2061],"98 26 10":[2061],"98 26 30":[2061],"82 01 150":[2103,2104],"82 01 200":[2103,2168],"82 01 250":[2103,2104],"00 19 61 LE":[2103,2104],"12 72 190":[2119],"16 95 03 SB":[2120],"97 52 42":[2120],"87 26 250":[2165],"25 02 160":[2168]};
  function setCard(id, any) {
    var s = SETS[id]; if (!s) return Promise.resolve(null);
    var c = cacheGet('N' + id + (RU ? 'r' : '')); if (c) return Promise.resolve(c.d && (any || c.b) ? c : null);
    return html(link(s[0])).then(function (d) {
      var b = d.querySelector('#j-buy-button-widget-' + id), h = d.querySelector('h1'), pm = d.querySelector('meta[itemprop=price]'), im = d.querySelector('meta[property="og:image"]');
      var r = h && pm && +pm.content ? { b: b ? 1 : 0, d: String(id), u: norm(s[0]), t: h.textContent.replace(/\s+/g, ' ').trim(), i: im ? im.content.replace(/^https?:\/\/[^/]+/, '') : '', n: Math.round(+pm.content) } : {};
      cacheSet('N' + id + (RU ? 'r' : ''), r); return r.d && (any || r.b) ? r : null;
    }).catch(function () { return null; });
  }
  function bestSets(arts, inCart) {
    var sc = {};
    arts.forEach(function (a) { (SIDX[a] || []).forEach(function (id) { if (!inCart[id]) sc[id] = (sc[id] || 0) + 1; }); });
    var ks = Object.keys(sc).sort(function (a, b) { return sc[b] - sc[a] || SETS[a][1] - SETS[b][1]; }), top = ks.length ? sc[ks[0]] : 0;
    return ks.filter(function (k) { return sc[k] === top; }).slice(0, 5);
  }
  var CONS = /наконечн|гільз|гильз|з'єднувач|соединит|клем|ізолятор|изолятор/i;
  var SPARE = /запасн|змінн|сменн|ремкомплект|лезо|лезв/i;
  function fam(t) { return (t || '').toLowerCase().replace(/[^a-zа-яіїєґё\s-]/g, ' ').trim().split(/\s+/)[0] || ''; }
  // дані «що обтискає» (ті самі, що в блоці на сторінці товару): інструмент → типи наконечників/гільз → товари
  function tlkx() {
    try { var c = JSON.parse(sessionStorage.getItem('tlkx_v4') || 'null'); if (c && c.d && c.d.cr) return Promise.resolve(c.d); } catch (e) {}
    return fetch('/znachky-knipex/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/<script type="application\/json" id="tlkx-data">([\s\S]*?)<\/script>/); return m ? JSON.parse(m[1]) : null;
    }).catch(function () { return null; });
  }
  function prodCard(slug) {
    var c = cacheGet('P' + slug + (RU ? 'r' : '')); if (c) return Promise.resolve(c.d ? c : null);
    return html(link('/' + slug + '/')).then(function (d) {
      var b = d.querySelector('[id^="j-buy-button-widget-"]'), h = d.querySelector('h1'), pm = d.querySelector('meta[itemprop=price]'), im = d.querySelector('meta[property="og:image"]');
      var r = b && h && pm && +pm.content ? { d: b.id.slice(20), u: '/' + slug + '/', t: h.textContent.replace(/\s+/g, ' ').trim(), i: im ? im.content.replace(/^https?:\/\/[^/]+/, '').replace(/\/\d+x\d+l\d+(mc|nn)\d\//, '/480x480l85nn0/') : '', n: Math.round(+pm.content) } : {};
      cacheSet('P' + slug + (RU ? 'r' : ''), r); return r.d ? r : null;
    }).catch(function () { return null; });
  }
  function crimpPicks(seeds) {
    return tlkx().then(function (D) {
      if (!D || !D.cr) return [];
      var lists = [];
      seeds.forEach(function (u) { var r = D.cr.m[String(u).replace(/^\/(ru\/)?|\/$/g, '')]; if (r) r[0].forEach(function (c) { var t = D.cr.t[c]; if (t && t[2] && t[2].length) lists.push(t[2].filter(function (x) { return !/^https?:/.test(x[0]); })); }); });
      var pick = [], i, j;
      for (i = 0; i < 4; i++) for (j = 0; j < lists.length; j++) { var l = lists[j], x = l[Math.min(l.length - 1, Math.floor(l.length / 2) + (i % 2 ? -1 : 1) * Math.ceil(i / 2))]; if (x && pick.indexOf(x[0]) < 0) pick.push(x[0]); }
      return Promise.all(pick.slice(0, 8).map(prodCard)).then(function (l) { return l.filter(Boolean); });
    });
  }
  // один розумний ряд: аксесуари (спільні першими) → набір → під суму до безкоштовної → популярне з інших груп → хіти
  function recommend(seeds, cp, box, sum) {
    var ids = cp.map(function (e) { return String(e.id); }), ex = {}, fams = {};
    ids.forEach(function (i) { ex[i] = 1; });
    cp.forEach(function (e) { var f = fam(e.title); if (f.length > 2) fams[f] = 1; });
    var arts = cp.map(function (e) { return String(e.article || '').trim(); }).filter(Boolean);
    var fitMode = sum >= FIT_FROM && sum < FREE, gap = FREE - sum, leaves = [], parents = [];
    var cons = cp.some(function (e) { return CONS.test(e.title || ''); });
    var crimp = cp.some(function (e) { return /обпрес|опрес|обтиск|обжим|плашк|crimp/i.test(e.title || ''); });
    Promise.all([
      Promise.all(ids.slice(0, 5).map(accOf)),
      Promise.all(seeds.slice(0, 5).map(leafOf)),
      Promise.all(bestSets(arts, ex).map(setCard)).then(function (l) { return l.filter(Boolean).sort(function (a, b) { return a.n - b.n; }); }),
      crimp ? crimpPicks(seeds) : []
    ]).then(function (rs) {
      rs[1].forEach(function (l) { if (l[0] && leaves.indexOf(l[0]) < 0) leaves.push(l[0]); if (l[1] && parents.indexOf(l[1]) < 0) parents.push(l[1]); });
      var key = leaves.concat(parents).join(' ') + ' ' + seeds.join(' '), dirs = [], hitR = [], j;
      DIR.forEach(function (r) { if (r[0].test(key)) hitR.push(r[1].filter(function (u) { return leaves.indexOf(u) < 0; })); });
      for (j = 0; j < 5; j++) hitR.forEach(function (l) { if (l[j] && dirs.indexOf(l[j]) < 0) dirs.push(l[j]); });
      if (!dirs.length) dirs = DEF_DIR.filter(function (u) { return leaves.indexOf(u) < 0; });
      return Promise.all([Promise.all(dirs.slice(0, 6).map(function (u) { return listing(link(u)); })), hitsNew(), cons ? Promise.all(leaves.slice(0, 3).map(listing)) : []]).then(function (ls) { return [rs[0], rs[2], ls[0], ls[1], ls[2], rs[3]]; });
    }).then(function (g) {
      var out = [], used = {};
      function ok(x) { return x && !ex[x.d] && !used[x.d]; }
      function take(x) { if (ok(x)) { used[x.d] = 1; out.push(x); return 1; } return 0; }
      var lo = gap, hi = gap + Math.max(300, gap * 0.4);
      function fits(x) { return x.n >= lo && x.n <= hi; }
      // 1. аксесуари: ті, що підходять до кількох товарів кошика — першими
      var cnt = {}, first = {}, accAll = [], k = 0;
      g[0].forEach(function (l) { l.forEach(function (x) { if (!cnt[x.d]) { cnt[x.d] = 0; first[x.d] = k++; accAll.push(x); } cnt[x.d]++; }); });
      accAll.sort(function (a, b) { return cnt[b.d] - cnt[a.d] || first[a.d] - first[b.d]; });
      // аксесуари того ж виду, що вже в кошику (плашка → інші плашки) — не більше 1, щоб ряд не складався з одного виду
      var accN = 0, accSame = 0; accAll.forEach(function (x) { if (accN >= 5 || SPARE.test(x.t)) return; var same = !!fams[fam(x.t)]; if (same && accSame >= 1) return; if (take(x)) { accN++; if (same) accSame++; } });
      // 2. витратні матеріали (наконечники, гільзи…) — інші розміри / види з того ж розділу
      // наконечники/гільзи саме тих типів, які обтискає інструмент із кошика — першими
      var cs = (g[5] || []).slice(); (g[4] || []).forEach(function (l) { l.forEach(function (x) { if (CONS.test(x.t) && cs.indexOf(x) < 0) cs.push(x); }); });
      // кліщі / плашка для обпресування в кошику → наконечники й гільзи, які ними обтискають (з розділів «інший напрям»)
      if (crimp) { var cm; for (cm = 0; cm < 8; cm++) (g[2] || []).forEach(function (l) { var x = l[cm]; if (x && CONS.test(x.t) && cs.indexOf(x) < 0) cs.push(x); }); }
      var csN = 0, csMax = g[5] && g[5].length ? 6 : 4; cs.forEach(function (x) { if (csN < csMax && take(x)) csN++; });
      var pop = [], pk = {}, m;
      for (m = 0; m < 6; m++) g[2].forEach(function (l) { var x = l[m]; if (x && !pk[x.d] && !fams[fam(x.t)] && !SPARE.test(x.t)) { pk[x.d] = 1; pop.push(x); } });
      var hits = g[3].filter(function (x) { return !fams[fam(x.t)] && !SPARE.test(x.t); });
      // 3. до безкоштовної доставки (2500–4999): товари, що найточніше закривають залишок до 5000
      if (fitMode) {
        var fit = [];
        [accAll, cs, pop, hits].forEach(function (src, r) { src.forEach(function (x) { if (ok(x) && fits(x) && !SPARE.test(x.t) && fit.indexOf(x) < 0) fit.push(x); }); });
        fit.sort(function (a, b) { return a.n - b.n; });
        fit.slice(0, 3).forEach(take);
      }
      // 4. популярне з інших груп — перша половина
      var popA = 0; pop.forEach(function (x) { if (popA < 3 && take(x)) popA++; });
      // 5. набір із товаром кошика — у середині; у режимі «до безкоштовної» — лише якщо не перебиває залишок
      g[1].some(function (x) { return (!fitMode || x.n <= hi) && take(x); });
      // 6. решта популярного
      var popN = 0; pop.forEach(function (x) { if (popN < 4 && take(x)) popN++; });
      // 7. хіти та новинки — завжди
      var hitN = 0; hits.forEach(function (x) { if (hitN < (sum >= FREE ? 6 : 4) && take(x)) hitN++; });
      if (!out.length || !box.isConnected) { box.innerHTML = ''; if (box.parentNode) box.parentNode.classList.remove('tls-hasrec'); return; }
      drawRow(box, fitMode ? T.sgH : T.recH, out.slice(0, 20));
      if (box.parentNode) box.parentNode.classList.add('tls-hasrec');
    }).catch(function () {});
  }
  function artOf(t) { var m = String(t || '').match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i); return m ? m[1].replace(/\s+/g, ' ').trim() : ''; }
  function crumbs(d) {
    return [].slice.call(d.querySelectorAll('[itemtype*="BreadcrumbList"] a[href]')).map(function (a) { return a.getAttribute('href').replace(/^https?:\/\/[^/]+/, ''); })
      .filter(function (h) { return h && h !== '/' && !/\/filter\//.test(h) && !/^\/(ru\/)?katalog\/?$/.test(h) && h !== '/ru/'; });
  }
  function blockBy(re) { return [].slice.call(document.querySelectorAll('.j-product-block')).filter(function (b) { var t = b.querySelector('.j-product-block-title'); return t && re.test(t.textContent); })[0]; }
  var ACC_RE = /Аксесуари|Аксессуары/i, ALSO_RE = /Дивіться також|Смотрите также/i;
  // «Аксесуари»: без запасних частин (вони — у вкладці «Запчастини»); порожній блок ховаємо
  function accClean() {
    var na = blockBy(ALSO_RE); if (na && document.querySelector('.tls-also .tls-c')) na.style.display = 'none';
    var b = blockBy(ACC_RE); if (!b) return;
    var sp = (window.__kxSpare || []).map(function (a) { return '/' + a + '/'; });
    var li = [].slice.call(b.querySelectorAll('.productsSlider-i')), vis = 0;
    li.forEach(function (c) {
      var a = c.querySelector('a[href]'), u = a ? norm(a.getAttribute('href')) : '', t = c.textContent;
      try { u = decodeURIComponent(u); } catch (e) {}
      var hide = SPARE.test(t) || sp.indexOf(u) >= 0;
      if (hide) { c.style.display = 'none'; c.classList.remove('swiper-slide'); } else vis++;
    });
    if (!vis) b.style.display = 'none';
    else { var sw = b.querySelector('.swiper-container-initialized'); try { if (sw && sw.swiper) sw.swiper.update(); } catch (e) {} }
  }
  // «Дивіться також»: схожі з того ж розділу + сусідні розділи + набір + інший напрям + хіти
  // «Входить у набори»: усі набори, до яких входить цей товар — картки з фото, ціною; 2 колонки
  var setsDone = 0, xN = 0;
  function setsBlock() {
    if (setsDone || document.querySelector('.tls-sets')) return;
    var h1 = document.querySelector('h1'), ds = document.querySelector('.j-product-description') || document.querySelector('[itemprop="description"]') || document.querySelector('.product-description');
    if (!h1 || !ds || !document.querySelector('[id^="j-buy-button-widget-"]')) return;
    var am = h1.textContent.match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i), art = am ? am[1].replace(/\s+/g, ' ').trim() : '';
    if (!art) { var ak = (document.body.innerText.match(/Артикул:\s*([0-9]{2}(?: [0-9A-Z]+)+)/) || [])[1]; art = ak || ''; }
    var ids = (SIDX[art] || []).slice(); setsDone = 1;
    var old = [].slice.call(ds.querySelectorAll('.kx-note')).filter(function (e) { return /Входит в наборы|Входить у набори|Входить до наборів/i.test(e.textContent); })[0];
    if (old) [].slice.call(old.querySelectorAll('a[href]')).forEach(function (a) {
      var u = norm(a.getAttribute('href')); try { u = decodeURIComponent(u); } catch (e) {}
      var hit = 0; Object.keys(SETS).forEach(function (k) { var su = SETS[k][0]; try { su = decodeURIComponent(su); } catch (e) {} if (su === u) { hit = 1; if (ids.indexOf(+k) < 0) ids.push(+k); } });
      if (!hit && u) { var key = 'x' + (++xN); SETS[key] = [u, 99]; ids.push(key); }
    });
    if (!ids.length) return;
    var box = document.createElement('div'); box.className = 'tls-sets';
    box.innerHTML = '<div class="tls-sets-h">' + (RU ? 'Входит в наборы' : 'Входить у набори') + ' <i class="tls-sc">' + ids.length + '</i></div><div class="tls-sets-g"></div>';
    if (old) { old.parentNode.insertBefore(box, old); old.style.display = 'none'; }
    else {
      var kx = ds.querySelector('.kx'), gh = kx && [].slice.call(kx.querySelectorAll('h2')).filter(function (h) { return /Гарант/i.test(h.textContent); })[0];
      if (gh) gh.parentNode.insertBefore(box, gh); else (kx || ds.querySelector('.text') || ds).appendChild(box);
    }
    var g = box.querySelector('.tls-sets-g');
    Promise.all(ids.map(function (id) { return setCard(id, 1).then(function (x) { return x ? Object.assign({ k: SETS[id] ? SETS[id][1] : 99 }, x) : null; }); })).then(function (l) {
      l = l.filter(Boolean).sort(function (a, b) { return a.n - b.n; });
      if (!l.length) { box.remove(); if (old) old.style.display = ''; return; }
      box.querySelector('.tls-sc').textContent = l.length;
      g.innerHTML = l.map(function (x) {
        var im = (x.i || '').replace(/\/\d+x\d+[a-z0-9]*\//, '/240x240l80nn0/');
        var am2 = x.t.match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i), nm = am2 ? x.t.slice(0, am2.index).trim() : x.t;
        return '<a class="tls-set" href="' + link(x.u) + '">' + '<div class="tls-si">' + (im ? '<img src="' + esc(im) + '" alt="" loading="lazy">' : '') + '</div><div class="tls-sd"><div class="tls-sn">' + esc(nm) + '</div>' + (am2 ? '<div class="tls-sa">KNIPEX ' + esc(am2[1]) + '</div>' : '') + '<div class="tls-sp">' + fmt(x.n) + '</div></div></a>';
      }).join('');
      var cards = g.querySelectorAll('.tls-set');
      if (cards.length > 8) {
        [].slice.call(cards, 8).forEach(function (c) { c.classList.add('tls-hid'); });
        var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'tls-more';
        mb.textContent = (RU ? 'Показать все наборы' : 'Показати всі набори') + ' (' + cards.length + ') ▾';
        mb.onclick = function () { [].slice.call(g.querySelectorAll('.tls-hid')).forEach(function (c) { c.classList.remove('tls-hid'); }); mb.remove(); };
        box.appendChild(mb);
      }
    });
  }
  // шапка: усі номери магазину; 098 — також Viber і Telegram
  function phonesAdd() {
    var list = document.querySelector('.phones--header .phones__dropdown .phones__list'); if (!list || list.querySelector('.tlp-add')) return;
    var VB = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#7360f2"/><path d="M8.3 6.6c.3-.2.8-.2 1 .1l1.2 1.7c.2.3.2.8-.1 1l-.6.5c.4 1.3 1.6 2.6 2.9 3.1l.5-.6c.3-.3.7-.3 1-.1l1.7 1.2c.3.2.4.7.1 1l-.6.8c-.4.5-1.1.7-1.7.5-2.7-1-4.8-3.1-5.8-5.8-.2-.6 0-1.3.5-1.7z" fill="#fff"/></svg>';
    var TG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#29a9eb"/><path d="M5.6 11.7l10.9-4.2c.5-.2 1 .1.8.9l-1.9 8.8c-.1.6-.5.8-1 .5l-2.8-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.3-4.8c.2-.2 0-.3-.3-.1l-6.5 4.1-2.8-.9c-.6-.2-.6-.6.1-.9z" fill="#fff"/></svg>';
    var us = [].slice.call(list.querySelectorAll('use')), uf = function (n) { return us.filter(function (u) { return (u.getAttribute('xlink:href') || u.getAttribute('href')) === n; })[0]; }, ks = uf('#icon-ks'), vf = uf('#icon-vodafone');
    function icon(u) { return u ? u.closest('.phones__item-icon').outerHTML : '<div class="phones__item-icon"></div>'; }
    var em = list.querySelector('.phones__item--email');
    if (em && !em.querySelector('.tlp-mail')) { var ml = em.querySelector('a'); if (ml) ml.insertAdjacentHTML('afterbegin', '<span class="tlp-mail"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="3" fill="#e30613"/><path d="M4.5 7.5l7.5 5.5 7.5-5.5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'); }
    var add = [['+380986273673', '098 627-36-73', icon(ks), 1], ['+380503042533', '050 304-25-33', icon(vf), 0]];
    add.forEach(function (x) {
      if (list.querySelector('a[href="tel:' + encodeURIComponent(x[0]) + '"]')) return;
      var d = document.createElement('div'); d.className = 'phones__item tlp-add';
      d.innerHTML = x[2] + '<a href="tel:' + encodeURIComponent(x[0]) + '" class="phones__item-link">' + x[1] + '</a>' + (x[3] ? '<span class="tlp-m"><a href="viber://chat?number=' + encodeURIComponent(x[0]) + '" title="Viber" aria-label="Viber">' + VB + '</a><a href="https://t.me/' + x[0] + '" target="_blank" rel="noopener" title="Telegram" aria-label="Telegram">' + TG + '</a></span>' : '');
      list.insertBefore(d, em || null);
    });
  }
  var alsoDone = 0;
  function alsoRow() {
    if (document.querySelector('.tls-also')) return;
    var bb = document.querySelector('.product__section--order [id^="j-buy-button-widget-"], .product-card--main [id^="j-buy-button-widget-"]'), h1 = document.querySelector('h1');
    if (!bb || !h1) return;
    var nat = blockBy(ALSO_RE), accB = blockBy(ACC_RE), host = nat || accB; if (!host || alsoDone) return; alsoDone = 1;
    var id = bb.id.slice(20), title = h1.textContent.replace(/\s+/g, ' ').trim(), art = artOf(title), here = norm(location.pathname).replace(/\/\d+\/$/, '/');
    var cr = crumbs(document), leaf = cr[cr.length - 1] || '', par = cr[cr.length - 2] || '';
    var box = document.createElement('div'); box.className = 'j-product-block tls-also' + (host.classList.contains('product__block') ? ' product__block' : '');
    box.innerHTML = '<div class="product-heading"><div class="product-heading__title">' + (RU ? 'Смотрите также' : 'Дивіться також') + '</div></div><div class="tls-sg"></div>';
    host.parentNode.insertBefore(box, host);
    var sg = box.querySelector('.tls-sg'), ex = {}; ex[id] = 1;
    (accB ? parseCards(accB) : []).forEach(function (x) { ex[x.d] = 1; });
    var f0 = fam(title), key = cr.join(' ') + ' ' + here, dirs = [], hitR = [], j;
    DIR.forEach(function (r) { if (r[0].test(key)) hitR.push(r[1].filter(function (u) { return cr.indexOf(u) < 0; })); });
    for (j = 0; j < 5; j++) hitR.forEach(function (l) { if (l[j] && dirs.indexOf(l[j]) < 0) dirs.push(l[j]); });
    if (!dirs.length) dirs = DEF_DIR.filter(function (u) { return cr.indexOf(u) < 0; });
    Promise.all([
      leaf ? listing(leaf) : [],
      par ? subcats(par).then(function (l) { return Promise.all(l.filter(function (h) { return h !== leaf; }).slice(0, 4).map(listing)); }) : [],
      Promise.all(bestSets(art ? [art] : [], ex).map(setCard)).then(function (l) { return l.filter(Boolean); }),
      Promise.all(dirs.slice(0, 4).map(function (u) { return listing(link(u)); })),
      hitsNew()
    ]).then(function (g) {
      var out = [], used = {};
      function take(x) { if (x && !ex[x.d] && !used[x.d] && !SPARE.test(x.t) && norm(x.u) !== here) { used[x.d] = 1; out.push(x); return 1; } return 0; }
      var n = 0; (g[0] || []).forEach(function (x) { if (n < 5 && take(x)) n++; });              // схожі з того ж розділу
      var m; for (m = 0; m < 2; m++) (g[1] || []).forEach(function (l) { take(l[m]); });       // сусідні розділи — по 1–2
      (g[2] || []).slice(0, 2).forEach(take);                                                  // набори з цим товаром
      var k = 0; for (m = 0; m < 3; m++) (g[3] || []).forEach(function (l) { var x = l[m]; if (x && k < 4 && fam(x.t) !== f0 && take(x)) k++; }); // інший напрям
      var h = 0; (g[4] || []).forEach(function (x) { if (h < 4 && fam(x.t) !== f0 && take(x)) h++; }); // хіти та новинки
      if (out.length < 3) { box.remove(); return; }
      if (nat) nat.style.display = 'none';
      drawRow(sg, '', out.slice(0, 18)); var sh = sg.querySelector('.tls-sh'); if (sh) sh.remove();
    }).catch(function () { box.remove(); });
  }
  function recBox(parent, before) {
    var b = parent.querySelector(':scope > .tls-rec');
    if (!b) { b = document.createElement('div'); b.className = 'tls-sg tls-rec'; parent.insertBefore(b, before || null); }
    return b;
  }
  function recFill(box, scope) {
    var seeds = [].slice.call(scope.querySelectorAll('a[href^="/"]')).map(function (a) { return norm(a.getAttribute('href')); }).filter(function (h, i, arr) { return h && !/checkout/.test(h) && arr.indexOf(h) === i; });
    var cp = []; try { cp = Object.values(cartObj().products).filter(function (e) { return !e.related_to; }); } catch (e) {}
    var sum = cartSum(), mode = sum >= FREE ? 'F' : sum >= FIT_FROM ? 'G' + Math.round((FREE - sum) / 250) : 'L';
    var key = cp.map(function (e) { return e.id; }).join(',') + '|' + seeds.length + '|' + mode;
    if (!cp.length || !seeds.length) return;
    if (box.dataset.key === key) return; box.dataset.key = key;
    recommend(seeds, cp, box, sum);
  }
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
      if (sg) sg.remove();
    });
  }
  // «Замовити швидко»: та сама смуга безкоштовної доставки по ціні товару + кнопка «у кошик і підібрати ще»
  function quickBar() {
    var f = document.querySelector('#quick-container'); if (!f || f.offsetHeight < 50) return 0;
    var body = f.parentNode; if (!body || body.querySelector('.tls-qk')) return 1;
    var pm = document.querySelector('meta[itemprop=price]'), pr = pm ? Math.round(+pm.content) : 0; if (!pr) return 1;
    var w = document.createElement('div'); w.innerHTML = shipBar(pr); var nb = w.firstChild; nb.classList.add('tls-qk');
    body.insertBefore(nb, f);
    var buy = document.querySelector('.product__section--order .j-buy-button-add, .product-card--main .j-buy-button-add, .product-card__buy-button .j-buy-button-add') || document.querySelector('.j-buy-button-add');
    if (pr < FREE && buy) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tls-qkb';
      b.textContent = RU ? 'Добавить в корзину и подобрать товары до бесплатной доставки' : 'Додати в кошик і підібрати товари до безкоштовної доставки';
      b.onclick = function () { try { Modal.close(); } catch (e) {} setTimeout(function () { buy.click(); }, 150); };
      nb.after(b);
    }
    return 1;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a, button'); if (!a || !/Замовити швидко|Заказать быстро|Купить в 1 клик|Купити в 1 клік/i.test(a.textContent)) return;
    var n = 0, t = setInterval(function () { if (quickBar() || ++n > 20) clearInterval(t); }, 150);
  }, true);
  // термін відправки: пн–пт до 17:00 (Київ) — сьогодні; після 17:00 — завтра; пт після 17:00, сб, нд — у понеділок
  function shipWhen() {
    var p = {}; try { new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); } catch (e) { return ''; }
    var d = p.weekday, h = +p.hour;
    if (/Sat|Sun/.test(d) || (d === 'Fri' && h >= 17)) return RU ? 'в понедельник' : 'у понеділок';
    return h < 17 ? (RU ? 'сегодня' : 'сьогодні') : (RU ? 'завтра' : 'завтра');
  }
  function shipLine() {
    if (document.querySelector('.tls-when')) return;
    var b = document.querySelector('.product__section--order .j-buy-button-add, .product-card__buy-button .j-buy-button-add'); if (!b) return;
    var mb = b.closest('.product-card__buy-button'), host = b.closest('.product__section--order') || (mb && mb.parentElement); if (!host) return;
    var w = shipWhen(); if (!w) return;
    var el = document.createElement('div'); el.className = 'tls-when';
    el.innerHTML = '<span>📦 ' + (RU ? 'Отправим <b>' + w + '</b>' : 'Відправимо <b>' + w + '</b>') + '</span><span class="tls-wr">↩ <a href="' + (RU ? '/ru' : '') + '/obmin-ta-povernennya/">' + (RU ? 'Возврат 14 дней' : 'Повернення 14 днів') + '</a> · ' + (RU ? 'гарантия 12 мес.' : 'гарантія 12 міс.') + '</span>';
    host.parentNode.insertBefore(el, host.nextSibling);
  }
  // оформлення замовлення: смуга під «Доставка» і замість «уточнюється»
  function checkoutSuggest(sum) {
    if (!/\/checkout\//.test(location.pathname)) return;
    var host = document.querySelector('section.order') || document.querySelector('.order-details'); if (!host) return;
    var after = host.matches('section.order') ? null : host, par = after ? host.parentNode : host;
    var sg = document.querySelector('.tls-sg.tls-co');
    if (sum) { var rb = document.querySelector('.tls-rec.tls-co2'); if (!rb) { rb = document.createElement('div'); rb.className = 'tls-sg tls-rec tls-co2'; if (after) par.insertBefore(rb, after.nextSibling); else par.appendChild(rb); } recFill(rb, host); }
    if (sg) sg.remove();
    if (!sum) { var rb0 = document.querySelector('.tls-rec.tls-co2'); if (rb0) rb0.remove(); }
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
        if (cN && sel.length) h += '<div class="tlf-warn">' + T.alsoIn + ': ' + cN + ' · ' + fmt(cS) + '</div>';
        h += '<button class="tlf-ord" type="button"' + (sel.length || cN ? '' : ' disabled') + '>' + T.ord + (sel.length ? ' (' + (sel.length + cN) + ') · ' + fmt(after) : cN ? ' (' + cN + ') · ' + fmt(cS) : '') + (after >= FREE ? '<small>🚚 ' + T.freeSub + '</small>' : '') + '</button>';
        h += '<button class="tlf-all" type="button"' + (sel.length ? '' : ' disabled') + '>' + T.buySel + (sel.length ? ' (' + sel.length + ') · ' + fmt(selSum) : '') + '</button>';
        if (all.length > sel.length) h += '<button class="tlf-all2" type="button">' + T.buyAll + ' (' + all.length + ') · ' + fmt(allSum) + (cS + allSum >= FREE ? '<small>🚚 ' + T.freeSub + '</small>' : '') + '</button>';
        if (cN) {
          var cp = []; try { cp = Object.values(cartObj().products).filter(function (e) { return !e.related_to; }); } catch (e) {}
          h += '<div class="tlf-cb"><div class="tlf-cbh"><span>🛒 ' + T.inCartNow + ' (' + cN + ')</span><b>' + fmt(cS) + '</b></div><ul>' + cp.slice(0, 3).map(function (e) { return '<li><span>' + esc(e.title) + '</span><i>' + (e.quantity > 1 ? e.quantity + ' × ' : '') + fmt(+e.price || 0) + '</i></li>'; }).join('') + (cp.length > 3 ? '<li class="tlf-cbm">+ ' + T.more + ' ' + (cp.length - 3) + '</li>' : '') + '</ul>' +
            '<button class="tlf-go" type="button">🛒 ' + T.toCart + '</button></div>';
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
    var go = pn.querySelector('.tlf-go'); if (go) go.onclick = function () { close(); openCart(); };
    var od = pn.querySelector('.tlf-ord'); if (od) od.onclick = function () { od.disabled = true; od.innerHTML = '…'; buy(sel, function () { location.href = (RU ? '/ru' : '') + '/checkout/'; }); };
    var cl = pn.querySelector('.tlf-cl'); if (cl) cl.onclick = function () { put([]); };
    var sg = pn.querySelector('.tls-sg'); if (sg) {
      var wl = a.filter(function (x) { return x.d && x.d !== '-' && x.s !== false; }); if (!wl.length) wl = a.filter(function (x) { return x.d && x.d !== '-'; });
      var wcp = wl.map(function (x) { return { id: x.d, title: x.t, article: artOf(x.t) }; }), ccp = [];
      try { ccp = Object.values(cartObj().products).filter(function (e) { return !e.related_to; }); } catch (e) {}
      recommend(wl.map(function (x) { return norm(x.u); }), wcp.concat(ccp), sg, after);
    }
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
  function all() { freeBadges(); head(); product(); cards(); sync(); cartInject(); accClean(); alsoRow(); setsBlock(); shipLine(); phonesAdd(); setTimeout(accClean, 1500);
    try { AjaxCart.getInstance().attachEventHandler('onChange', function () { setTimeout(function () { if (needReload) { needReload = false; try { AjaxCart.getInstance().reloadHtml(); } catch (e) {} } cartInject(); headFree(); checkoutInject(); if (pn && pn.classList.contains('tlf-o')) render(); }, 50); }); } catch (e) {}
  }
  document.addEventListener('kxspare', accClean);
  var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  var tmr; new MutationObserver(function () { clearTimeout(tmr); tmr = setTimeout(function () { cards(); sync(true); cartInject(); freeBadges(); checkoutInject(); accClean(); alsoRow(); setsBlock(); shipLine(); }, 250); }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('storage', function (e) { if (e.key === KEY) sync(); });
})();
