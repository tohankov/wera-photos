/* techlight-shop: значки KNIPEX (як на knipex.com) + блок «Запасні частини» на сторінці товару.
   Дані — window.TLKX = { ic: {id: [png dataURI, UA, RU]}, m: {hash(alias): ['ids.via.dots', 'spIdx.via.dots']}, sp: [[alias, UA, RU, thumb]], legend: '/blog/...' } */
(function () {
  function isProduct() { return !!document.querySelector('.product__section--header, .product-card--main, h1.product-title, [itemtype*="schema.org/Product"]'); }
  function boot() {
    if (window.TLKX) return main();
    if (!isProduct()) return;
    var K = 'tlkx_v1', c = null;
    try { c = JSON.parse(sessionStorage.getItem(K) || 'null'); } catch (e) {}
    if (c && Date.now() - c.t < 6 * 3600e3) { window.TLKX = c.d; return main(); }
    fetch('/znachky-knipex/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/<script type="application\/json" id="tlkx-data">([\s\S]*?)<\/script>/); if (!m) return;
      window.TLKX = JSON.parse(m[1]); try { sessionStorage.setItem(K, JSON.stringify({ t: Date.now(), d: window.TLKX })); } catch (e) {}
      main();
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  function main() {
  var D = window.TLKX; if (!D) return;
  var RU = /^\/ru(\/|$)/.test(location.pathname);
  var path = location.pathname; try { path = decodeURIComponent(path); } catch (e) {}
  var alias = path.replace(/^\/ru\//, '/').replace(/^\/|\/$/g, '');
  function hh(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  if (!D.m[hh(alias)] && !(D.cr && D.cr.m[alias]) && /\/\d+$/.test(alias)) alias = alias.replace(/\/\d+$/, '');
  var r0 = D.m[hh(alias)] || ['', ''], cr = D.cr && D.cr.m[alias]; if (!D.m[hh(alias)] && !cr) return;
  function sp2(x) { return x === '' ? [] : String(x).split('.'); }
  var rec = [sp2(r0[0]), sp2(r0[1]).map(function (i) { return D.sp[+i]; }).filter(Boolean)];
  window.__kxSpare = rec[1].map(function (x) { return x[0]; });
  try { document.dispatchEvent(new Event('kxspare')); } catch (e) {}
  var css = '.kxi-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:8px 0 4px}' +
    '.kxi-row a{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:#5b6770;font-size:12px;line-height:1.2;border:1px solid #e3e7ea;border-radius:6px;padding:4px 8px;background:#fff}' +
    '.kxi-row a:hover{border-color:#e30613;color:#e30613}.kxi-row img{height:16px;width:auto;image-rendering:auto;display:block}' +
    '.kxs{margin:18px 0 6px;border:1px solid #e3e7ea;border-radius:10px;padding:14px 14px 6px;background:#fff}.kxs h3{margin:0 0 10px;font-size:17px;font-weight:700;color:#222}' +
    '.kxs ul{list-style:none;margin:0;padding:0}.kxs li{display:flex;gap:12px;align-items:center;padding:8px 0;border-top:1px solid #f0f2f3}.kxs li:first-child{border-top:0}' +
    '.kxs li img{width:56px;height:56px;object-fit:contain;flex:0 0 56px;background:#fff}.kxs li a{color:#1f5fa8;text-decoration:none;font-size:14px;line-height:1.3}.kxs li a:hover{text-decoration:underline}' +
    '.kxc{margin:0 0 22px;border:1px solid #e3e7ea;border-radius:10px;overflow:hidden;background:#fff}.kxc h3{margin:0;padding:12px 14px;font-size:17px;font-weight:700;background:#f6f8f9;border-bottom:1px solid #e3e7ea}.kxc h3 small{font-weight:400;color:#6b7780;font-size:13px;margin-left:6px}' +
    '.kxc-r{display:flex;gap:14px;align-items:flex-start;padding:12px 14px;border-top:1px solid #f0f2f3}.kxc-r:first-of-type{border-top:0}.kxc-r img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}.kxc-r .kxc-n{font-weight:600;font-size:14.5px;color:#222;margin:2px 0 6px}' +
    '.kxc-ch{display:flex;flex-wrap:wrap;gap:6px}.kxc-ch a{font-size:12.5px;padding:3px 9px;border:1px solid #d5dde2;border-radius:14px;color:#1f5fa8;text-decoration:none;white-space:nowrap}.kxc-ch a:hover{border-color:#e30613;color:#e30613}.kxc-ph{width:64px;height:64px;flex:0 0 64px;border-radius:8px;background:#f1f4f6;display:flex;align-items:center;justify-content:center;font-size:26px}' +
    'nav.product-heading__nav{flex-wrap:wrap;row-gap:6px}.kxs-n{display:inline-block;min-width:18px;height:18px;line-height:18px;border-radius:9px;background:#e30613;color:#fff;font-size:11px;text-align:center;padding:0 5px;vertical-align:2px;font-weight:700}.kxs.kxs-in{margin:0;border:0;padding:4px 0 0;border-radius:0}' +
    '.kxs li b{display:block;font-size:14px;color:#e30613;margin-top:3px;white-space:nowrap}';
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function link(a) { return (RU ? '/ru/' : '/') + a + '/'; }
  function price(a, el) {
    var k = 'kxp_' + a;
    try { var c = sessionStorage.getItem(k); if (c) { el.textContent = c; return; } } catch (e) {}
    fetch(link(a), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/itemprop="price"[^>]*content="([\d.]+)"/) || t.match(/content="([\d.]+)"[^>]*itemprop="price"/);
      if (!m) return; var v = Math.round(+m[1]).toLocaleString('uk-UA') + ' грн'; el.textContent = v;
      try { sessionStorage.setItem(k, v); } catch (e) {}
    }).catch(function () {});
  }
  function run() {
    var h1 = document.querySelector('h1.product-title, h1[itemprop="name"], .product-header h1, h1');
    if (!h1 || document.querySelector('.kxi-row, .kxs')) return !!h1;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var ic = (rec[0] || []).filter(function (i) { return D.ic[i]; });
    if (ic.length) {
      var row = document.createElement('div'); row.className = 'kxi-row';
      row.innerHTML = ic.map(function (i) {
        var x = D.ic[i], t = RU ? x[2] : x[1];
        return '<a href="' + (RU ? '/ru' : '') + D.legend + '#kx-' + i + '" title="' + esc(t) + '"><img src="' + x[0] + '" alt="' + esc(t) + '"><span>' + esc(t) + '</span></a>';
      }).join('');
      h1.parentNode.insertBefore(row, h1.nextSibling);
    }
    var sp = rec[1];
    if (sp.length) {
      var lab = (RU ? 'Запчасти' : 'Запчастини'), list = '<ul>' + sp.map(function (x) {
        var a = x[0];
        return '<li>' + (x[3] ? '<img src="' + x[3] + '" alt="" loading="lazy">' : '') + '<div><a href="' + link(a) + '">' + esc(RU ? x[2] : x[1]) + '</a><b data-kxp="' + esc(a) + '"></b></div></li>';
      }).join('') + '</ul>';
      var nav = document.querySelector('nav.product-heading__nav'), g = nav && nav.closest('.product__group--tabs'), b;
      if (g && g.querySelector(':scope > .j-product-block__tab')) {
        // вкладка «Запчастини (N)» першою, перед «Доставка», відкрита за замовчуванням
        var tab = document.createElement('a'); tab.className = 'product-heading__tab kxs-tab'; tab.href = '#zapchastyny';
        tab.innerHTML = '<div class="product-heading__title">' + lab + ' <span class="kxs-n">' + sp.length + '</span></div>';
        nav.insertBefore(tab, nav.firstChild);
        b = document.createElement('div'); b.className = 'j-product-block__tab kxs kxs-in'; b.setAttribute('data-content-id', 'zapchastyny');
        b.innerHTML = '<div class="product__section">' + list + '</div>';
        g.querySelector(':scope > .j-product-block__tab').before(b);
        var panels = function () { return [].slice.call(g.querySelectorAll(':scope > .j-product-block__tab')); };
        var show = function (t) { var id = t.getAttribute('href').slice(1); [].slice.call(nav.children).forEach(function (x) { x.classList.toggle('is-active', x === t); }); panels().forEach(function (p) { p.style.display = p.getAttribute('data-content-id') === id ? '' : 'none'; }); };
        tab.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); show(tab); }, true);
        nav.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('a.product-heading__tab'); if (t && t !== tab) show(t); }, true);
        show(tab);
      } else {
        b = document.createElement('div'); b.className = 'kxs';
        b.innerHTML = '<h3>🔧 ' + lab + ' (' + sp.length + ')</h3>' + list;
        var anchor = document.querySelector('.product-card--main') || document.querySelector('.product__section--order') || document.querySelector('.product-order') || h1.closest('.product__section, .product-header') || h1;
        anchor.parentNode.insertBefore(b, anchor.nextSibling);
      }
      [].slice.call(b.querySelectorAll('[data-kxp]')).forEach(function (el) { price(el.getAttribute('data-kxp'), el); });
    }
    if (cr && !document.querySelector('.kxc')) {
      var T = D.cr.t, c = document.createElement('div'); c.className = 'kxc';
      function nums(x) { return (String(x).match(/\d+(?:,\d+)?/g) || []).map(function (n) { return parseFloat(n.replace(',', '.')); }); }
      var rg = nums(cr[1]), lo = rg.length ? Math.min.apply(0, rg) : 0, hi = rg.length ? Math.max.apply(0, rg) : 1e9;
      function inR(lab) { var m = String(lab).split('мм²')[0]; if (m === String(lab)) return true; var n = nums(m); if (!n.length) return true; return Math.max.apply(0, n) >= lo - 1e-6 && Math.min.apply(0, n) <= hi + 1e-6; }
      c.innerHTML = '<h3>' + (RU ? 'Что обжимает этот инструмент' : 'Що обтискає цей інструмент') + (cr[1] ? '<small>' + esc(cr[1]) + ' мм²</small>' : '') + '</h3>' + cr[0].map(function (k) {
        var t = T[k]; if (!t) return '';
        return '<div class="kxc-r">' + (t[3] ? '<img src="' + t[3] + '" alt="" loading="lazy">' : '<span class="kxc-ph">🔌</span>') + '<div><div class="kxc-n">' + esc(RU ? t[1] : t[0]) + '</div>' +
          (t[2].filter(function (x) { return inR(x[1]); }).length ? '<div class="kxc-ch">' + t[2].filter(function (x) { return inR(x[1]); }).map(function (x) { return '<a href="' + (/^https?:/.test(x[0]) ? x[0] + '" target="_blank" rel="noopener' : link(x[0])) + '">' + esc(x[1]) + '</a>'; }).join('') + '</div>' : '') + '</div></div>';
      }).join('');
      var dsc = document.querySelector('.j-product-description, .product-description');
      if (dsc) dsc.insertBefore(c, dsc.firstChild); else { var a2 = document.querySelector('.kxs') || h1; a2.parentNode.insertBefore(c, a2.nextSibling); }
    }
    return true;
  }
  run();
  }
})();
