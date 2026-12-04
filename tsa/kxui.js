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
  // чіткі SVG-значки (оригінали KNIPEX — 28×14 px, розмиті)
  var SV = {"6": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">45°</text></svg>", "7": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">35°</text></svg>", "8": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">30°</text></svg>", "9": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">90°</text></svg>", "11": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">25°</text></svg>", "13": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">60°</text></svg>", "14": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">40°</text></svg>", "39": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">70°</text></svg>", "41": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">85°</text></svg>", "42": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">15°</text></svg>", "44": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">27°</text></svg>", "45": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">65°</text></svg>", "47": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 34.6 16\" width=\"69.2\" height=\"32\"><g fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 14.2H11.5M1.5 14.2L9.5 2\"/><path d=\"M6.6 14.2A5.2 5.2 0 0 0 4.6 9.6\"/></g><text x=\"13\" y=\"13.6\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#2b2b2b\">20°</text></svg>", "5": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 58 16\" width=\"116\" height=\"32\"><path d=\"M7 1.5L13 14.5H1Z\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M7 6.5L10 13H4Z\" fill=\"#2b2b2b\"/><text x=\"16\" y=\"13.8\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13.5\" fill=\"#2b2b2b\">1000 V</text></svg>", "12": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 20 16\" width=\"40\" height=\"32\"><path d=\"M1 15A9 9 0 0 1 19 15Z\" fill=\"#ffcc00\" stroke=\"#5a4a00\" stroke-width=\".8\"/><path d=\"M10 5L15.5 14.3H4.5Z\" fill=\"#1a1a1a\"/><path d=\"M7.2 13.6L12.6 8.4\" stroke=\"#ffcc00\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>", "0": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1.5 14.5L5 2 8.5 14.5 12 2 15.5 14.5 19 2 22.5 14.5 26 2 28.5 14.5\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/></svg>", "1": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 36 16\" width=\"72\" height=\"32\"><rect x=\"1\" y=\"2\" width=\"34\" height=\"12\" rx=\"1\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.5\"/><path d=\"M1 8H35\" stroke=\"#2b2b2b\" stroke-width=\"1.5\"/></svg>", "38": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 22 16\" width=\"44\" height=\"32\"><rect x=\"1\" y=\"2\" width=\"20\" height=\"12\" rx=\"1\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.5\"/><path d=\"M1 8H21\" stroke=\"#2b2b2b\" stroke-width=\"1.5\"/></svg>", "4": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27 16\" width=\"54\" height=\"32\"><path d=\"M1.5 4.5H6L10 3H20L23.5 1.8H25.5V14.2H23.5L20 13H10L6 11.5H1.5Z\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/></svg>", "10": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27 16\" width=\"54\" height=\"32\"><path d=\"M1.5 4.5H6L10 3H20L23.5 1.8H25.5V14.2H23.5L20 13H10L6 11.5H1.5Z\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M4 4.2V11.8\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/><path d=\"M7 4.2V11.8\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/><path d=\"M10 3.4V12.6\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/><path d=\"M13 3.4V12.6\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/><path d=\"M16 3.4V12.6\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/><path d=\"M19 3.4V12.6\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/><path d=\"M22 3.4V12.6\" stroke=\"#2b2b2b\" stroke-width=\"1.1\"/></svg>", "37": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27 16\" width=\"54\" height=\"32\"><path d=\"M1.5 4.5H6L10 3H20L23.5 1.8H25.5V14.2H23.5L20 13H10L6 11.5H1.5Z\" fill=\"#2b2b2b\" stroke=\"#2b2b2b\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"4\" cy=\"8\" r=\".9\" fill=\"#fff\"/><circle cx=\"8\" cy=\"6\" r=\".9\" fill=\"#fff\"/><circle cx=\"8\" cy=\"10\" r=\".9\" fill=\"#fff\"/><circle cx=\"12\" cy=\"8\" r=\".9\" fill=\"#fff\"/><circle cx=\"16\" cy=\"6\" r=\".9\" fill=\"#fff\"/><circle cx=\"16\" cy=\"10\" r=\".9\" fill=\"#fff\"/><circle cx=\"20\" cy=\"8\" r=\".9\" fill=\"#fff\"/><circle cx=\"23\" cy=\"5.5\" r=\".9\" fill=\"#fff\"/><circle cx=\"23\" cy=\"10.5\" r=\".9\" fill=\"#fff\"/></svg>", "33": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"32\" height=\"32\"><circle cx=\"8\" cy=\"8\" r=\"6.3\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.5\"/><path d=\"M1.7 8H14.3\" stroke=\"#2b2b2b\" stroke-width=\"1.5\"/></svg>", "36": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 9 16\" width=\"18\" height=\"32\"><rect x=\"1\" y=\"1\" width=\"7\" height=\"14\" rx=\"1.5\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.4\"/><path d=\"M2.4 7A2.1 2.1 0 0 1 6.6 7Z M2.4 13.6A2.1 2.1 0 0 1 6.6 13.6Z\" fill=\"#2b2b2b\"/></svg>", "48": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 16\" width=\"48\" height=\"32\"><path d=\"M1.5 2L11 6.2H16L22.5 7.2V8.8L16 9.8H11L1.5 14\" fill=\"none\" stroke=\"#2b2b2b\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 6.4L15.5 8 12 9.6Z\" fill=\"#2b2b2b\"/></svg>", "54": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1 1.5H29V14.5H23L15 1.5 7 14.5H1Z\" fill=\"#7b2a8e\"/></svg>", "43": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1 1.5H14.99L15 1.01L15.01 1.5H29V14.5H25.5L15 2.21L4.5 14.5H1Z\" fill=\"#e30613\"/></svg>", "49": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1 1.5H13.74L15 2.40L16.26 1.5H29V14.5H25.5L15 3.60L4.5 14.5H1Z\" fill=\"#00a9e8\"/></svg>", "35": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1 1.5H12.30L15 4.00L17.70 1.5H29V14.5H25.5L15 5.20L4.5 14.5H1Z\" fill=\"#ffc400\"/></svg>", "34": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1 1.5H11L15 6.5 19 1.5H29V14.5H25L15 8.5 5 14.5H1Z\" fill=\"#00a650\"/></svg>", "46": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 30 16\" width=\"60\" height=\"32\"><path d=\"M1 1.5H10L15 8 10 14.5H1Z M29 1.5H20L15 8 20 14.5H29Z\" fill=\"#2b2b2b\"/></svg>"};
  function svu(i) { return SV[i] ? 'data:image/svg+xml,' + encodeURIComponent(SV[i]) : ''; }
  function legend() { [].slice.call(document.querySelectorAll('tr[id^="kx-"] img')).forEach(function (im) { var u = svu(im.closest('tr').id.slice(3)); if (u) { im.src = u; im.style.height = '22px'; } }); }
  function boot0() { legend(); boot(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot0); else boot0();
  function main() {
  var D = window.TLKX; if (!D) return;
  var RU = /^\/ru(\/|$)/.test(location.pathname);
  var path = location.pathname; try { path = decodeURIComponent(path); } catch (e) {}
  var alias = path.replace(/^\/ru\//, '/').replace(/^\/|\/$/g, '');
  function hh(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  // багатофункціональні інструменти з обтиском гільз (DIN 46228 ч. 1 + 4, 0,25–4 мм², 2 × 2,5 мм²)
  var CR_ADD = { 'bahatofunktsionalnyi-instrument-dlia-zniattia-izoliatsii-003-10-mm-ta-obtysku-nakonechnykiv-025-4-mm-nexstrip-knipex-12-72-190': [['fi', 'fb', 'ft'], '0,25–4'] };
  if (!D.m[hh(alias)] && !(D.cr && D.cr.m[alias]) && !CR_ADD[alias.replace(/\/\d+$/, '')] && /\/\d+$/.test(alias)) alias = alias.replace(/\/\d+$/, '');
  var r0 = D.m[hh(alias)] || ['', ''], cr = (D.cr && D.cr.m[alias]) || CR_ADD[alias.replace(/\/\d+$/, '')]; 
  function sp2(x) { return x === '' ? [] : String(x).split('.'); }
  var rec = [sp2(r0[0]), sp2(r0[1]).map(function (i) { return D.sp[+i]; }).filter(Boolean)];
  window.__kxSpare = rec[1].map(function (x) { return x[0]; });
  try { document.dispatchEvent(new Event('kxspare')); } catch (e) {}
  var css = '.kxi-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:8px 0 4px}' +
    '.kxi-row a{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:#5b6770;font-size:12px;line-height:1.2;border:1px solid #e3e7ea;border-radius:6px;padding:4px 8px;background:#fff}' +
    '.kxi-row a:hover{border-color:#e30613;color:#e30613}.kxi-row img{height:18px;width:auto;image-rendering:auto;display:block}' +
    '.kxs{margin:18px 0 6px;border:1px solid #e3e7ea;border-radius:10px;padding:14px 14px 6px;background:#fff}.kxs h3{margin:0 0 10px;font-size:17px;font-weight:700;color:#222}' +
    '.kxs ul{list-style:none;margin:0;padding:0}.kxs li{display:flex;gap:12px;align-items:center;padding:8px 0;border-top:1px solid #f0f2f3}.kxs li:first-child{border-top:0}' +
    '.kxs li img{width:56px;height:56px;object-fit:contain;flex:0 0 56px;background:#fff}.kxs li a{color:#1f5fa8;text-decoration:none;font-size:14px;line-height:1.3}.kxs li a:hover{text-decoration:underline}' +
    '.kxc{margin:0 0 22px;border:1px solid #e3e7ea;border-radius:10px;overflow:hidden;background:#fff}.kxc h3{margin:0;padding:12px 14px;font-size:17px;font-weight:700;background:#f6f8f9;border-bottom:1px solid #e3e7ea}.kxc h3 small{font-weight:400;color:#6b7780;font-size:13px;margin-left:6px}' +
    '.kxc-r{display:flex;gap:14px;align-items:flex-start;padding:12px 14px;border-top:1px solid #f0f2f3}.kxc-r:first-of-type{border-top:0}.kxc-r img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}.kxc-r .kxc-n{font-weight:600;font-size:14.5px;color:#222;margin:2px 0 6px}' +
    '.kxc-ch{display:flex;flex-wrap:wrap;gap:6px}.kxc-ch a{font-size:12.5px;padding:3px 9px;border:1px solid #d5dde2;border-radius:14px;color:#1f5fa8;text-decoration:none;white-space:nowrap}.kxc-ch a:hover{border-color:#e30613;color:#e30613}.kxc-ph{width:64px;height:64px;flex:0 0 64px;border-radius:8px;background:#f1f4f6;display:flex;align-items:center;justify-content:center;font-size:26px}' +
    'nav.product-heading__nav{flex-wrap:wrap;row-gap:6px}.kxs-n{display:inline-block;min-width:18px;height:18px;line-height:18px;border-radius:9px;background:#e30613;color:#fff;font-size:11px;text-align:center;padding:0 5px;vertical-align:2px;font-weight:700}.kxs.kxs-in{margin:0;border:0;padding:4px 0 0;border-radius:0}' +
    '.kxv{margin:6px 0 18px}.kxv-s{overflow-x:auto;border:1px solid #e3e7ea;border-radius:10px;-webkit-overflow-scrolling:touch}.kxv table{border-collapse:collapse;width:100%;min-width:760px;font-size:13px;line-height:1.3;margin:0}.kxv th{background:#f3f5f6;color:#3a4a50;font-weight:600;padding:8px 8px;text-align:center;border-bottom:1px solid #e3e7ea;vertical-align:bottom;white-space:nowrap}.kxv th small{display:block;font-weight:400;color:#7a868d;font-size:11px}.kxv th svg{display:block;margin:0 auto 2px}.kxv th.kxv-g{border-bottom:1px solid #d5dde2;padding-bottom:4px}.kxv td{padding:7px 8px;border-top:1px solid #eef1f3;text-align:center;white-space:nowrap;color:#222}.kxv tbody tr:nth-child(even) td{background:#fafbfc}' +
    '.kxv .kxv-a{text-align:left;position:sticky;left:0;background:#fff!important;z-index:2;min-width:170px;box-shadow:1px 0 0 #e3e7ea}.kxv thead .kxv-a{background:#f3f5f6}.kxv tbody tr:nth-child(even) td.kxv-a{background:#fafbfc!important}.kxv thead th.kxv-a{background:#f3f5f6!important}.kxv .kxv-w{display:flex;align-items:center;gap:8px;text-decoration:none}.kxv a.kxv-w{color:#1f5fa8}.kxv td.kxv-a a:hover b{text-decoration:underline}.kxv td.kxv-a img{width:40px;height:40px;object-fit:contain;flex:0 0 40px;background:#fff;border-radius:4px}.kxv td.kxv-a img:not([src]){visibility:hidden}.kxv td.kxv-a b{font-weight:700;white-space:nowrap}.kxv td.kxv-a em{font-style:normal;font-size:11px;color:#fff;background:#e30613;border-radius:8px;padding:1px 6px;margin-left:2px}' +
    '.kxv tbody tr.kxv-cur td,.kxv tbody tr.kxv-cur td.kxv-a{background:#fff4f4!important;font-weight:600}.kxv td:nth-child(4),.kxv td:nth-child(5){white-space:normal;min-width:120px;text-align:left}.kxv .kxv-i{min-width:84px}.kxv .kxv-i img{height:14px!important;width:auto!important;max-width:none!important;margin:0 2px!important;vertical-align:middle;display:inline-block}.kxv a{border:0!important;box-shadow:none!important}.kxv .kxv-p b{color:#e30613;font-weight:700;white-space:nowrap}.kxv-n{font-size:12px;color:#6b7780;margin:6px 2px 0}' +
    '.kxs h4{margin:4px 0 6px;font:700 13px/1.2 Arial,sans-serif;color:#6b7780;text-transform:uppercase;letter-spacing:.03em;display:none}.kxs.kxs-two h4{display:block}.kxs .kxs-g+.kxs-g h4{margin-top:12px}' +
    '.kxs li b{display:block;font-size:14px;color:#e30613;margin-top:3px;white-space:nowrap}';
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function link(a) { return (RU ? '/ru/' : '/') + a + '/'; }
  // ціна і актуальне головне фото — зі сторінки товару (фото після заміни галерей змінюються)
  function price(a, el) {
    var k = 'kxp2_' + a, im = el.closest('li, tr') && el.closest('li, tr').querySelector('li > img, img[data-kxi]');
    function put(v) { if (v.p) el.textContent = v.p; if (im && v.i) { im.style.visibility = ''; im.src = v.i; } }
    try { var c = JSON.parse(sessionStorage.getItem(k) || 'null'); if (c) { put(c); return; } } catch (e) {}
    fetch(link(a), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/itemprop="price"[^>]*content="([\d.]+)"/) || t.match(/content="([\d.]+)"[^>]*itemprop="price"/);
      var g = t.match(/property="og:image"[^>]*content="([^"]+)"/) || t.match(/content="([^"]+)"[^>]*property="og:image"/);
      var v = { p: m ? Math.round(+m[1]).toLocaleString('uk-UA') + ' грн' : '', i: g ? g[1].replace(/^https?:\/\/[^/]+/, '').replace(/\/\d+x\d+[a-z0-9]*\//, '/240x240l80nn0/') : '' };
      put(v); try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }).catch(function () {});
  }
  // вкладка «Запчастини та аксесуари»: запчастини KNIPEX + товари рідного блоку «Аксесуари» (сам блок ховаємо)
  var PAN = null, LST = { sp: [], ac: [] }, SEEN = {};
  function nu(u) { u = String(u || '').replace(/^https?:\/\/[^/]+/, '').replace(/^\/ru\//, '/').replace(/[?#].*$/, ''); try { u = decodeURIComponent(u); } catch (e) {} return u; }
  function label() { var a = LST.sp.length, b = LST.ac.length; return a && b ? (RU ? 'Запчасти и аксессуары' : 'Запчастини та аксесуари') : a ? (RU ? 'Запчасти' : 'Запчастини') : (RU ? 'Аксессуары' : 'Аксесуари'); }
  function panel() {
    if (PAN) return PAN;
    var h1 = document.querySelector('h1'), nav = document.querySelector('nav.product-heading__nav'), g = nav && nav.closest('.product__group--tabs'), b, tab = null;
    if (g && g.querySelector(':scope > .j-product-block__tab')) {
      tab = document.createElement('a'); tab.className = 'product-heading__tab kxs-tab'; tab.href = '#zapchastyny';
      tab.innerHTML = '<div class="product-heading__title"><span class="kxs-l"></span> <span class="kxs-n"></span></div>';
      nav.insertBefore(tab, nav.firstChild);
      b = document.createElement('div'); b.className = 'j-product-block__tab kxs kxs-in'; b.setAttribute('data-content-id', 'zapchastyny');
      b.innerHTML = '<div class="product__section"><div class="kxs-g" data-k="sp"></div><div class="kxs-g" data-k="ac"></div></div>';
      g.querySelector(':scope > .j-product-block__tab').before(b);
      var panels = function () { return [].slice.call(g.querySelectorAll(':scope > .j-product-block__tab')); };
      var show = function (t) { var id = t.getAttribute('href').slice(1); [].slice.call(nav.children).forEach(function (x) { x.classList.toggle('is-active', x === t); }); panels().forEach(function (p) { p.style.display = p.getAttribute('data-content-id') === id ? '' : 'none'; }); };
      tab.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); show(tab); }, true);
      nav.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('a.product-heading__tab'); if (t && t !== tab) show(t); }, true);
      show(tab);
    } else {
      b = document.createElement('div'); b.className = 'kxs';
      b.innerHTML = '<h3>🔧 <span class="kxs-l"></span> (<span class="kxs-n"></span>)</h3><div class="kxs-g" data-k="sp"></div><div class="kxs-g" data-k="ac"></div>';
      var anchor = document.querySelector('.product-card--main') || document.querySelector('.product__section--order') || document.querySelector('.product-order') || (h1 && h1.closest('.product__section, .product-header')) || h1;
      if (!anchor) return null;
      anchor.parentNode.insertBefore(b, anchor.nextSibling);
    }
    PAN = b; return b;
  }
  function addItems(k, arr) {
    arr = arr.filter(function (x) { var u = nu(x.u); if (!u || SEEN[u]) return false; SEEN[u] = 1; return true; });
    if (!arr.length) return;
    var b = panel(); if (!b) return;
    LST[k] = LST[k].concat(arr);
    var box = b.querySelector('.kxs-g[data-k="' + k + '"]');
    box.innerHTML = '<h4>' + (k === 'sp' ? (RU ? 'Запасные части' : 'Запасні частини') : (RU ? 'Аксессуары' : 'Аксесуари')) + '</h4><ul>' + LST[k].map(function (x) {
      return '<li><img src="' + esc(x.i) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"><div><a href="' + esc(x.u) + '">' + esc(x.t) + '</a><b' + (x.kxp ? ' data-kxp="' + esc(x.kxp) + '"' : '') + '>' + esc(x.p || '') + '</b></div></li>';
    }).join('') + '</ul>';
    b.classList.toggle('kxs-two', !!(LST.sp.length && LST.ac.length));
    [].slice.call(b.querySelectorAll('.kxs-l')).forEach(function (e) { e.textContent = label(); });
    [].slice.call(document.querySelectorAll('.kxs-n')).forEach(function (e) { e.textContent = LST.sp.length + LST.ac.length; });
    var tl = document.querySelector('.kxs-tab .kxs-l'); if (tl) tl.textContent = label();
    [].slice.call(box.querySelectorAll('[data-kxp]')).forEach(function (el) { price(el.getAttribute('data-kxp'), el); });
  }
  function accMerge() {
    [].slice.call(document.querySelectorAll('.j-product-block')).forEach(function (bl) {
      var tt = bl.querySelector('.j-product-block-title'); if (!tt || !/Аксесуари|Аксессуары/i.test(tt.textContent) || bl.getAttribute('data-kxm')) return;
      var cs = [].slice.call(bl.querySelectorAll('.productsSlider-i, .catalog-card, .catalogCard')); if (!cs.length) return;
      bl.setAttribute('data-kxm', '1');
      var here = nu(location.pathname), arr = [];
      cs.forEach(function (c) {
        var a = c.querySelector('a[href]'); if (!a) return;
        var img = c.querySelector('img'), src = img ? (img.getAttribute('data-src') || img.getAttribute('src') || '') : '';
        var t = (c.querySelector('.productsSlider-title, .catalog-card__title, .catalogCard-title') || a).textContent.replace(/\s+/g, ' ').trim() || (img && img.alt) || '';
        var pe = c.querySelector('.productsSlider-price, [class*="price"]'), p = pe ? pe.textContent.replace(/\s+/g, ' ').trim() : '';
        var u = a.getAttribute('href'); if (nu(u) === here) return;
        arr.push({ u: u.replace(/^https?:\/\/[^/]+/, ''), t: t, i: src.replace(/\/\d+x\d+[a-z0-9]*\//, '/240x240l80nn0/'), p: p });
      });
      addItems('ac', arr);
      bl.style.display = 'none';
    });
  }
  // «Різновиди» як у каталозі KNIPEX: фото, артикул, значки, головка, рукоятки, різання Ø, розміри, вага, ціна
  var VT = {"k77":{"c":[[["Довжина","Длина"],"мм"],[["Головка","Головка"],""],[["Рукоятки","Рукоятки"],""],[["М'який дріт","Мягкая проволока"],"Ø мм","soft","cut"],[["Середній дріт","Средняя проволока"],"Ø мм","med","cut"],[["Твердий дріт","Твёрдая проволока"],"Ø мм","hard","cut"],[["B","B"],"мм","","dim"],[["A","A"],"мм","","dim"],[["D","D"],"мм","","dim"],[["Вага","Вес"],"г"]],"r":[["77 01 115","kusachky-bokovi-dlia-elektroniky-knipex-77-01-115","115",["кругла, з фаскою","круглая, с фаской"],["пластмасові","пластмассовые"],"0,3–1,6","1,2","0,6","14,0","11,0","7,5","67"],["77 02 115","kusachky-bichni-dlia-elektroniky-knipex-77-02-115","115",["кругла, з малою фаскою","круглая, с малой фаской"],["багатокомпонентні","многокомпонентные"],"0,3–1,6","1,2","0,6","14,0","11,0","7,5","80"],["77 02 130","kusachky-bokovi-dlia-elektroniky-knipex-77-02-130","130",["кругла, з фаскою","круглая, с фаской"],["багатокомпонентні","многокомпонентные"],"0,3–2,0","1,5","0,8","18,0","15,0","9,5","124"],["77 11 115","kusachky-bokovi-dlia-elektroniky-knipex-77-11-115","115",["кругла, з фаскою, затискач дроту","круглая, с фаской, зажим проволоки"],["пластмасові","пластмассовые"],"0,3–1,6","1,2","0,6","14,0","11,0","7,5","70"],["77 12 115","kusachky-bokovi-dlia-elektroniky-knipex-77-12-115","115",["кругла, з фаскою, затискач дроту","круглая, с фаской, зажим проволоки"],["багатокомпонентні","многокомпонентные"],"0,3–1,6","1,2","0,6","14,0","11,0","7,5","80"],["77 22 115","kusachky-bokovi-dlia-elektroniky-knipex-77-22-115","115",["кругла, без фаски","круглая, без фаски"],["багатокомпонентні","многокомпонентные"],"0,3–1,3","1,0","","14,0","11,0","7,0","80"],["77 32 115","kusachky-bokovi-dlia-elektroniky-knipex-77-32-115","115",["гостра, з малою фаскою","острая, с малой фаской"],["багатокомпонентні","многокомпонентные"],"0,3–1,3","1,0","0,5","14,0","11,0","7,5","80"],["77 42 115","kusachky-bokovi-dlia-elektroniky-knipex-77-42-115","115",["гостра, без фаски","острая, без фаски"],["багатокомпонентні","многокомпонентные"],"0,3–1,3","0,8","","14,0","11,0","7,5","80"],["77 42 130","kusachky-bokovi-dlia-elektroniky-knipex-77-42-130","130",["гостра, без фаски","острая, без фаски"],["багатокомпонентні","многокомпонентные"],"0,3–1,6","1,3","","18,0","15,0","9,5","122"],["77 52 115","kusachky-bokovi-dlia-elektroniky-knipex-77-52-115","115",["гостра плоска, з малою фаскою","острая плоская, с малой фаской"],["багатокомпонентні","многокомпонентные"],"0,3–1,0","0,8","0,5","14,0","11,0","7,5","77"],["77 72 115","kusachky-bokovi-dlia-elektroniky-knipex-77-72-115","115",["гостра плоска «міні», з малою фаскою","острая плоская «мини», с малой фаской"],["багатокомпонентні","многокомпонентные"],"0,3–0,8","","","10,5","9,5","6,0","69"],["77 02 115 ESD","kusachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-02-115-esd","115",["кругла, з малою фаскою","круглая, с малой фаской"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–1,6","1,2","0,6","14,0","11,0","7,5","82"],["77 12 115 ESD","kusachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-12-115-esd","115",["кругла, з фаскою, затискач дроту","круглая, с фаской, зажим проволоки"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–1,6","1,2","0,6","14,0","11,0","7,5","80"],["77 22 115 ESD","kusachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-22-115-esd","115",["кругла, без фаски","круглая, без фаски"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–1,3","1,0","","14,0","11,0","7,5","80"],["77 32 115 ESD","kusachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-32-115-esd","115",["гостра, з малою фаскою","острая, с малой фаской"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–1,3","1,0","0,5","14,0","11,0","7,0","79"],["77 42 115 ESD","kusachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-42-115-esd","115",["гостра, без фаски","острая, без фаски"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–1,3","0,8","","14,0","11,0","7,0","78"],["77 52 115 ESD","sachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-52-115-esd","115",["гостра плоска, з малою фаскою","острая плоская, с малой фаской"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–1,0","0,8","0,5","14,0","11,0","7,5","79"],["77 72 115 ESD","kusachky-bokovi-dlia-elektroniky-antystatychni-knipex-77-72-115-esd","115",["гостра плоска «міні», з малою фаскою","острая плоская «мини», с малой фаской"],["багатокомпонентні ESD","многокомпонентные ESD"],"0,3–0,8","","","10,5","9,5","6,0","69"]]}};
  function hard(t) { var f = { soft: '<circle cx="8" cy="8" r="6" fill="none" stroke="#333" stroke-width="1.6"/>', med: '<circle cx="8" cy="8" r="6" fill="none" stroke="#333" stroke-width="1.6"/><path d="M8 2a6 6 0 0 1 0 12z" fill="#333"/>', hard: '<circle cx="8" cy="8" r="6.8" fill="#333"/>' }[t]; return f ? '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' + f + '</svg>' : ''; }
  function variants() {
    if (document.querySelector('.kxv')) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    var am = h1.textContent.match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i), art = am ? am[1].replace(/\s+/g, ' ').trim() : '';
    var G = null; Object.keys(VT).forEach(function (k) { if (VT[k].r.some(function (r) { return r[0] === art; })) G = VT[k]; });
    if (!G) return;
    var L = RU ? 1 : 0, cols = G.c, hasCut = cols.some(function (c) { return c[3] === 'cut'; }), hasDim = cols.some(function (c) { return c[3] === 'dim'; });
    var th1 = '<tr><th rowspan="2" class="kxv-a">' + (RU ? 'Артикул' : 'Артикул') + '</th><th rowspan="2">' + (RU ? 'Значки' : 'Значки') + '</th>', th2 = '<tr>', grp = '';
    cols.forEach(function (c) {
      if (c[3] === 'cut' || c[3] === 'dim') {
        if (grp !== c[3]) { grp = c[3]; var n = cols.filter(function (x) { return x[3] === grp; }).length; th1 += '<th colspan="' + n + '" class="kxv-g">' + (grp === 'cut' ? (RU ? 'Резка, Ø мм' : 'Різання, Ø мм') : (RU ? 'Размеры, мм' : 'Розміри, мм')) + '</th>'; }
        th2 += '<th title="' + esc(c[0][L]) + '">' + (c[2] ? hard(c[2]) + '<small>' + esc(c[0][L].split(' ')[0]) + '</small>' : esc(c[0][L])) + '</th>';
      } else { th1 += '<th rowspan="2">' + esc(c[0][L]) + (c[1] ? '<small>' + esc(c[1]) + '</small>' : '') + '</th>'; }
    });
    th1 += '<th rowspan="2">' + (RU ? 'Цена' : 'Ціна') + '</th></tr>'; th2 += '</tr>';
    // рядки старої таблиці, яких немає в каталозі KNIPEX: не губимо (артикул, особливості, вага)
    var rowsAll = G.r.slice(), have = {}; rowsAll.forEach(function (r) { have[r[0]] = 1; });
    var oldT = document.querySelector('table.kx-var');
    if (oldT) {
      var hd = [].slice.call(oldT.querySelectorAll('thead th')).map(function (x) { return x.textContent.trim(); }), iF = hd.findIndex(function (x) { return /Особлив|Особенн/.test(x); }), iW = hd.findIndex(function (x) { return /Вага|Вес/.test(x); });
      [].slice.call(oldT.querySelectorAll('tbody tr')).forEach(function (tr) {
        var a0 = tr.cells[0].textContent.trim(); if (!a0 || have[a0] || a0.slice(0, 2) !== art.slice(0, 2)) return;
        var lk = tr.cells[0].querySelector('a'), al = lk ? decodeURIComponent(lk.getAttribute('href').replace(/^https?:\/\/[^/]+/, '').replace(/^\/ru\//, '/').replace(/^\/|\/$/g, '')) : alias;
        var f = iF >= 0 ? tr.cells[iF].textContent.trim() : '', ln = (f.match(/(\d+)\s*мм/) || [])[1] || '';
        var row = [a0, al]; cols.forEach(function (c, ci) { row.push(ci === 0 ? ln : ci === 1 ? f.replace(/^(ESD\s*)?\d+\s*мм,?\s*/, '') : (/Вага|Вес/.test(c[0][0]) && iW >= 0 ? (tr.cells[iW].textContent.match(/\d+/) || [''])[0] : '')); });
        have[a0] = 1; rowsAll.push(row);
      });
    }
    var body = rowsAll.map(function (r) {
      var cur = r[0] === art, rec = D.m[hh(r[1])], ORD = ['34','35','49','43','54','46','1','33','36','4','10','37','48','0','5','12'], ics = rec ? sp2(rec[0]).filter(function (i) { return SV[i] && ORD.indexOf(i) >= 0; }).filter(function (i, k, l) { return l.indexOf(i) === k; }).sort(function (a, b) { return ORD.indexOf(a) - ORD.indexOf(b); }) : [];
      var cells = r.slice(2).map(function (v) { return '<td>' + esc(Array.isArray(v) ? v[L] : (v || '—')) + '</td>'; }).join('');
      return '<tr' + (cur ? ' class="kxv-cur"' : '') + '><td class="kxv-a">' + (cur ? '<span class="kxv-w">' : '<a class="kxv-w" href="' + link(r[1]) + '">') + '<img alt="" loading="lazy" data-kxi="1"><b>' + esc(r[0]) + '</b>' + (cur ? '<em>' + (RU ? 'этот товар' : 'цей товар') + '</em></span>' : '</a>') + '</td><td class="kxv-i">' + ics.map(function (i) { return '<img src="' + svu(i) + '" alt="" title="' + esc(D.ic[i] ? D.ic[i][1 + L] : '') + '">'; }).join('') + '</td>' + cells + '<td class="kxv-p"><b data-kxp="' + esc(r[1]) + '"></b></td></tr>';
    }).join('');
    var box = document.createElement('div'); box.className = 'kxv';
    box.innerHTML = '<div class="kxv-s"><table><thead>' + th1 + (hasCut || hasDim ? th2 : '') + '</thead><tbody>' + body + '</tbody></table></div>' +
      (hasDim ? '<p class="kxv-n">' + (RU ? 'A — ширина головки, B — длина губок, D — толщина губок у шарнира.' : 'A — ширина головки, B — довжина губок, D — товщина губок біля шарніра.') + '</p>' : '');
    var old = document.querySelector('table.kx-var'), tw = old && (old.closest('.kx-tw') || old);
    if (tw) { tw.parentNode.insertBefore(box, tw); tw.style.display = 'none'; }
    else {
      var ds = document.querySelector('.j-product-description, [itemprop="description"]'), kx = ds && ds.querySelector('.kx'); if (!kx) return;
      var gh = [].slice.call(kx.querySelectorAll('h2')).filter(function (h) { return /Гарант/i.test(h.textContent); })[0];
      var h2 = document.createElement('h2'); h2.innerHTML = '<span class="kx-b"></span>' + (RU ? 'Разновидности' : 'Різновиди');
      if (gh) { gh.parentNode.insertBefore(h2, gh); gh.parentNode.insertBefore(box, gh); } else { kx.appendChild(h2); kx.appendChild(box); }
    }
    [].slice.call(box.querySelectorAll('[data-kxp]')).forEach(function (el) { price(el.getAttribute('data-kxp'), el); });
  }
  function run() {
    var h1 = document.querySelector('h1.product-title, h1[itemprop="name"], .product-header h1, h1');
    if (!h1 || document.querySelector('.kxi-row, .kxs')) return !!h1;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var ic = (rec[0] || []).filter(function (i) { return D.ic[i]; });
    if (ic.length) {
      var row = document.createElement('div'); row.className = 'kxi-row';
      row.innerHTML = ic.map(function (i) {
        var x = D.ic[i], t = RU ? x[2] : x[1], src = svu(i) || x[0];
        return '<a href="' + (RU ? '/ru' : '') + D.legend + '#kx-' + i + '" title="' + esc(t) + '"><img src="' + src + '" alt="' + esc(t) + '"><span>' + esc(t) + '</span></a>';
      }).join('');
      h1.parentNode.insertBefore(row, h1.nextSibling);
    }
    try { variants(); } catch (e) {}
    var sp = rec[1];
    if (sp.length) addItems('sp', sp.map(function (x) { return { u: link(x[0]), t: RU ? x[2] : x[1], i: x[3] || '', kxp: x[0] }; }));
    accMerge();
    if (!window.MutationObserver) return true;
    var mo = new MutationObserver(function () { accMerge(); }); mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 20000);
    if (cr && !document.querySelector('.kxc')) {
      var T = D.cr.t, c = document.createElement('div'); c.className = 'kxc';
      function nums(x) { return (String(x).match(/\d+(?:,\d+)?/g) || []).map(function (n) { return parseFloat(n.replace(',', '.')); }); }
      var rg = nums(cr[1]), lo = rg.length ? Math.min.apply(0, rg) : 0, hi = rg.length ? Math.max.apply(0, rg) : 1e9;
      function inR(lab) { var m = String(lab).split('мм²')[0]; if (m === String(lab)) return true; var n = nums(m); if (!n.length) return true; return Math.max.apply(0, n) >= lo - 1e-6 && Math.min.apply(0, n) <= hi + 1e-6; }
      c.innerHTML = '<h3>' + (RU ? 'Что обжимает этот инструмент' : 'Що обтискає цей інструмент') + (cr[1] ? '<small>' + esc(cr[1]) + ' мм²</small>' : '') + '</h3>' + cr[0].map(function (k) {
        var t = T[k]; if (!t) return '';
        return '<div class="kxc-r">' + (t[3] ? '<img src="' + t[3] + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '<span class="kxc-ph">🔌</span>') + '<div><div class="kxc-n">' + esc(RU ? t[1] : t[0]) + '</div>' +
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
