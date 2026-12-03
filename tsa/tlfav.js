/* techlight-shop: обране (сердечко) без реєстрації — зберігається в браузері покупця (03.12.2026) */
(function () {
  'use strict';
  if (window.__tlFav) return; window.__tlFav = 1;
  var RU = /^\/ru(\/|$)/.test(location.pathname), KEY = 'tl_fav_v1';
  var T = RU ? { add: 'В желания', added: 'В желаниях', list: 'Желания', empty: 'Пока пусто. Нажмите ♡ на товаре, чтобы сохранить его здесь.', del: 'Убрать', clear: 'Очистить список' }
             : { add: 'В бажання', added: 'У бажаннях', list: 'Бажання', empty: 'Поки порожньо. Натисніть ♡ на товарі, щоб зберегти його тут.', del: 'Прибрати', clear: 'Очистити список' };
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
  var CSS = '.tlf-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;transition:fill .15s,stroke .15s,transform .15s}' +
    '.tlf-on .tlf-ic svg,.tlf-card.tlf-on svg{fill:#e30613;stroke:#e30613}' +
    '.tlf-btn{display:inline-flex;align-items:center;gap:10px;background:none;border:0;padding:0;cursor:pointer;font:inherit;color:#1a1a1a}' +
    '.tlf-btn .tlf-ic{width:46px;height:46px;border:1.5px solid #cfd6d9;border-radius:50%;display:grid;place-items:center;transition:border-color .15s}' +
    '.tlf-btn:hover .tlf-ic{border-color:#e30613}.tlf-btn:hover svg{transform:scale(1.08)}' +
    '.tlf-btn span.tlf-t{border-bottom:1px solid #b8c0c4;line-height:1.2;font-size:15px}' +
    '.tlf-card{position:absolute;top:8px;right:8px;z-index:3;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(0,0,0,.12);display:grid;place-items:center;cursor:pointer;color:#5b6670;padding:0;transition:transform .15s}' +
    '.tlf-card svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round}.tlf-card:hover{transform:scale(1.08);color:#e30613}' +
    '.tlf-head{position:relative;display:inline-flex;align-items:center;gap:6px;background:none;border:0;cursor:pointer;color:inherit;font:inherit;padding:0 10px}' +
    '.tlf-head svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9}.tlf-head.tlf-has svg{fill:#e30613;stroke:#e30613}' +
    '.tlf-n{position:absolute;top:-6px;left:22px;min-width:17px;height:17px;border-radius:9px;background:#e30613;color:#fff;font-size:11px;line-height:17px;text-align:center;padding:0 4px;font-weight:700}' +
    '.tlf-n:empty{display:none}' +
    '.tlf-ov{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:9998;opacity:0;pointer-events:none;transition:opacity .2s}.tlf-ov.tlf-o{opacity:1;pointer-events:auto}' +
    '.tlf-pn{position:fixed;top:0;right:0;bottom:0;width:400px;max-width:92vw;background:#fff;z-index:9999;transform:translateX(100%);transition:transform .25s;display:flex;flex-direction:column;box-shadow:-6px 0 24px rgba(0,0,0,.15)}.tlf-pn.tlf-o{transform:none}' +
    '.tlf-ph{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid #eee;font:700 20px/1 "Roboto Condensed",Arial,sans-serif}' +
    '.tlf-x{background:none;border:0;font-size:28px;line-height:1;cursor:pointer;color:#555}' +
    '.tlf-ls{overflow:auto;flex:1;padding:8px 20px}' +
    '.tlf-it{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #f0f0f0}' +
    '.tlf-it img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}' +
    '.tlf-it a{color:#1a1a1a;text-decoration:none;font-size:14px;line-height:1.3;display:block}.tlf-it a:hover{color:#004f9f}' +
    '.tlf-it b{display:block;margin-top:4px;font-size:15px;color:#e30613}' +
    '.tlf-rm{margin-left:auto;background:none;border:0;color:#999;cursor:pointer;font-size:20px;padding:4px}.tlf-rm:hover{color:#e30613}' +
    '.tlf-em{color:#777;padding:30px 0;text-align:center;font-size:15px;line-height:1.4}' +
    '.tlf-cl{margin:0 20px 18px;padding:10px;border:1px solid #ddd;border-radius:8px;background:#fff;cursor:pointer;color:#666}';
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
  function render() {
    var a = get(), h = '<div class="tlf-ph"><span>♡ ' + T.list + (a.length ? ' (' + a.length + ')' : '') + '</span><button class="tlf-x" type="button" aria-label="×">×</button></div><div class="tlf-ls">';
    if (!a.length) h += '<div class="tlf-em">' + T.empty + '</div>';
    a.forEach(function (x, k) {
      h += '<div class="tlf-it">' + (x.i ? '<img src="' + x.i + '" alt="" loading="lazy">' : '') + '<div><a href="' + link(x.u) + '">' + esc(x.t) + '</a>' + (x.p ? '<b>' + esc(x.p) + '</b>' : '') + '</div><button class="tlf-rm" type="button" data-k="' + k + '" title="' + T.del + '">×</button></div>';
    });
    h += '</div>' + (a.length ? '<button class="tlf-cl" type="button">' + T.clear + '</button>' : '');
    pn.innerHTML = h;
    pn.querySelector('.tlf-x').onclick = close;
    [].slice.call(pn.querySelectorAll('.tlf-rm')).forEach(function (b) { b.onclick = function () { var a2 = get(); a2.splice(+b.getAttribute('data-k'), 1); put(a2); }; });
    var cl = pn.querySelector('.tlf-cl'); if (cl) cl.onclick = function () { put([]); };
  }
  function open() { panel(); render(); pn.classList.add('tlf-o'); ov.classList.add('tlf-o'); }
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
    var it = { u: u, t: h1.textContent.trim().replace(/\s+/g, ' '), i: og ? og.content.replace(/\/\d+x\d+l\d+\w+\//, '/480x480l85nn0/') : '', p: m ? Math.round(+m.content).toLocaleString('uk-UA') + ' грн' : '' };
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
      var it = { u: a.getAttribute('href'), t: (a.getAttribute('aria-label') || (img && img.alt) || '').replace(/\s*фото$/, ''), i: img ? img.getAttribute('src') : '', p: pr ? pr.textContent.replace(/\s+/g, ' ').trim().split(' грн')[0] + ' грн' : '' };
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tlf-card'; b.setAttribute('data-tlf', norm(it.u)); b.setAttribute('aria-label', T.add); b.title = T.add;
      b.innerHTML = HEART; b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); toggle(it); };
      if (getComputedStyle(v).position === 'static') v.style.position = 'relative';
      v.appendChild(b);
    });
  }
  function all() { head(); product(); cards(); sync(); }
  var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  var tmr; new MutationObserver(function () { clearTimeout(tmr); tmr = setTimeout(function () { cards(); sync(true); }, 250); }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('storage', function (e) { if (e.key === KEY) sync(); });
})();
