/* techlight-shop: значки KNIPEX (як на knipex.com) + блок «Запасні частини» на сторінці товару.
   Дані — window.TLKX = { ic: {id: [png dataURI, UA, RU]}, m: {hash(alias): ['ids.via.dots', 'spIdx.via.dots']}, sp: [[alias, UA, RU, thumb]], legend: '/blog/...' } */
(function () {
  function isProduct() { return !!document.querySelector('.product__section--header, .product-card--main, h1.product-title, [itemtype*="schema.org/Product"]'); }
  function boot() {
    if (window.TLKX) return main();
    if (!isProduct()) return;
    var K = 'tlkx_v4', c = null;
    try { c = JSON.parse(sessionStorage.getItem(K) || 'null'); } catch (e) {}
    if (c && Date.now() - c.t < 6 * 3600e3) { window.TLKX = c.d; return main(); }
    fetch('/znachky-knipex/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/<script type="application\/json" id="tlkx-data">([\s\S]*?)<\/script>/); if (!m) return;
      window.TLKX = JSON.parse(m[1]); var mv = t.match(/<script type="application\/json" id="tlkx-vt">([\s\S]*?)<\/script>/); if (mv) try { window.TLKX.vt = JSON.parse(mv[1]); } catch (e) {} try { sessionStorage.setItem(K, JSON.stringify({ t: Date.now(), d: window.TLKX })); } catch (e) {}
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
    '.kx .kx-row>dl{display:flex!important;flex:1 1 100%;width:100%;align-items:baseline;justify-content:space-between;gap:4px 12px;margin:0;flex-wrap:wrap}.kx .kx-row>dl>dt{flex:0 1 auto;margin:0}.kx .kx-row>dl>dd{flex:1 1 auto;margin:0!important;text-align:right!important;padding:0!important}' +
    '@media (max-width:767px){.kx .kx-row{display:flex!important;flex-wrap:nowrap!important;align-items:baseline;justify-content:space-between;gap:12px}.kx .kx-row dt{flex:0 1 auto!important;max-width:48%}.kx .kx-row dd{text-align:right!important;flex:1 1 auto!important;width:auto!important;min-width:0;margin-left:0!important;overflow-wrap:anywhere}.kx .kx-row>dl>dd{flex:1 1 auto!important;width:auto!important;text-align:right!important}}' +
    '.kxv .kxv-i{white-space:nowrap}.kxv .kxv-i a{border:0!important;display:inline-block;margin:0 2px}.kxv .kxv-i img{height:15px!important;width:auto!important;max-width:none!important;vertical-align:middle;display:inline-block}.kxv th.kxv-h a{display:inline-flex;align-items:center;gap:4px;color:inherit;text-decoration:none;border:0!important}.kxv th.kxv-h svg{width:13px;height:13px}.kxv .kxv-p b{color:#e30613;font-weight:700;white-space:nowrap}.kxv-n{font-size:12.5px;color:#6b7780;margin:8px 2px 0}.kxv-n a{color:#1f5fa8}.kxv a.kxv-app{color:#1f5fa8;text-decoration:none;border-bottom:1px dashed #9db8d8!important;line-height:1.35}.kxv a.kxv-app:hover{color:#e30613}' +
    '.kxs h4{margin:4px 0 6px;font:700 13px/1.2 Arial,sans-serif;color:#6b7780;text-transform:uppercase;letter-spacing:.03em;display:none}.kxs.kxs-two h4{display:block}.kxs .kxs-g+.kxs-g h4{margin-top:12px}' +
    '.kxs li b{display:block;font-size:14px;color:#e30613;margin-top:3px;white-space:nowrap}' +
    '.kxs-fold>h3{cursor:pointer;margin:0!important;display:flex;align-items:center;gap:6px}.kxs-fold>h3:after{content:"";margin-left:auto;width:9px;height:9px;border-right:2px solid #555;border-bottom:2px solid #555;transform:rotate(45deg) translateY(-3px);transition:transform .2s}.kxs-fold.kxs-open>h3:after{transform:rotate(-135deg) translateY(-2px)}.kxs-fold{padding-bottom:14px!important}.kxs-fold:not(.kxs-open)>.kxs-g{display:none}.kxs-fold.kxs-open>h3{margin-bottom:10px!important}' +
    '.kxs-cut li:nth-child(n+' + (innerWidth < 768 ? 4 : 6) + '){display:none!important}.kxs-more{display:block;width:100%;margin:6px 0 10px;padding:9px 12px;border:1px solid #d5dde2;border-radius:8px;background:#f6f8f9;color:#1f5fa8;font:600 14px/1.2 inherit;cursor:pointer;text-align:center}.kxs-more:hover{border-color:#e30613;color:#e30613}';
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function link(a) { return (RU ? '/ru/' : '/') + a + '/'; }
  // ціна і актуальне головне фото — зі сторінки товару (фото після заміни галерей змінюються)
  function price(a, el) {
    var k = 'kxp4_' + (RU ? 'r_' : '') + a, im = el.closest('li, tr') && el.closest('li, tr').querySelector('li > img, img[data-kxi]');
    var ta = el.hasAttribute('data-kxt') && el.closest('li') && el.closest('li').querySelector('a');
    function put(v) { if (v.p) el.textContent = v.p; if (im && v.i) { im.style.visibility = ''; im.src = v.i; } if (ta && v.t) ta.textContent = v.t; }
    try { var c = JSON.parse(sessionStorage.getItem(k) || 'null'); if (c) { put(c); return; } } catch (e) {}
    fetch(link(a), { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/itemprop="price"[^>]*content="([\d.]+)"/) || t.match(/content="([\d.]+)"[^>]*itemprop="price"/);
      var g = t.match(/property="og:image"[^>]*content="([^"]+)"/) || t.match(/content="([^"]+)"[^>]*property="og:image"/);
      var h = t.match(/<h1[^>]*>([\s\S]*?)<\/h1>/), v = { t: h ? h[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '', p: m ? Math.round(+m[1]).toLocaleString('uk-UA') + ' грн' : '', i: g ? g[1].replace(/^https?:\/\/[^/]+/, '').replace(/\/\d+x\d+[a-z0-9]*\//, '/240x240l80nn0/') : '' };
      put(v); try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }).catch(function () {});
  }
  // вкладка «Запчастини та аксесуари»: запчастини KNIPEX + товари рідного блоку «Аксесуари» (сам блок ховаємо)
  var PAN = null, MAXV = innerWidth < 768 ? 3 : 5, OPEN = {}, LST = { ft: [], mx: [], cp: [], sp: [], ac: [] }, HD = {}, SEEN = {};
  function nu(u) { u = String(u || '').replace(/^https?:\/\/[^/]+/, '').replace(/^\/ru\//, '/').replace(/[?#].*$/, ''); try { u = decodeURIComponent(u); } catch (e) {} return u; }
  function label() { var ks = Object.keys(LST).filter(function (k) { return LST[k].length; }); if (ks.length > 1) return RU ? 'Запчасти и аксессуары' : 'Запчастини та аксесуари'; var k = ks[0]; return k === 'sp' ? (RU ? 'Запчасти' : 'Запчастини') : k === 'ac' ? (RU ? 'Аксессуары' : 'Аксесуари') : HD[k] || ''; }
  function panel() {
    if (PAN) return PAN;
    var h1 = document.querySelector('h1'), nav = document.querySelector('nav.product-heading__nav'), g = nav && nav.closest('.product__group--tabs'), b, tab = null;
    if (g && g.querySelector(':scope > .j-product-block__tab')) {
      tab = document.createElement('a'); tab.className = 'product-heading__tab kxs-tab'; tab.href = '#zapchastyny';
      tab.innerHTML = '<div class="product-heading__title"><span class="kxs-l"></span> <span class="kxs-n"></span></div>';
      nav.insertBefore(tab, nav.firstChild);
      b = document.createElement('div'); b.className = 'j-product-block__tab kxs kxs-in'; b.setAttribute('data-content-id', 'zapchastyny');
      b.innerHTML = '<div class="product__section"><div class="kxs-g" data-k="ft"></div><div class="kxs-g" data-k="cp"></div><div class="kxs-g" data-k="mx"></div><div class="kxs-g" data-k="ac"></div><div class="kxs-g" data-k="sp"></div></div>';
      g.querySelector(':scope > .j-product-block__tab').before(b);
      var panels = function () { return [].slice.call(g.querySelectorAll(':scope > .j-product-block__tab')); };
      var show = function (t) { var id = t.getAttribute('href').slice(1); [].slice.call(nav.children).forEach(function (x) { x.classList.toggle('is-active', x === t); }); panels().forEach(function (p) { p.style.display = p.getAttribute('data-content-id') === id ? '' : 'none'; }); };
      tab.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); show(tab); }, true);
      nav.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('a.product-heading__tab'); if (t && t !== tab) show(t); }, true);
      show(tab);
    } else {
      b = document.createElement('div'); b.className = 'kxs';
      b.innerHTML = '<h3>🔧 <span class="kxs-l"></span> (<span class="kxs-n"></span>)</h3><div class="kxs-g" data-k="ft"></div><div class="kxs-g" data-k="cp"></div><div class="kxs-g" data-k="mx"></div><div class="kxs-g" data-k="ac"></div><div class="kxs-g" data-k="sp"></div>';
      var anchor = document.querySelector('.product-card--main') || document.querySelector('.product__section--order') || document.querySelector('.product-order') || (h1 && h1.closest('.product__section, .product-header')) || h1;
      if (!anchor) return null;
      anchor.parentNode.insertBefore(b, anchor.nextSibling);
      // телефон: блок згорнутий в один рядок, щоб не відсувати опис і характеристики; відкривається дотиком
    }
    PAN = b; return b;
  }
  function addItems(k, arr) {
    arr = arr.filter(function (x) { var u = nu(x.u); if (!u || SEEN[u]) return false; SEEN[u] = 1; return true; });
    if (!arr.length) return;
    var b = panel(); if (!b) return;
    LST[k] = LST[k].concat(arr);
    var box = b.querySelector('.kxs-g[data-k="' + k + '"]');
    box.innerHTML = '<h4>' + (k === 'sp' ? (RU ? 'Запасные части' : 'Запасні частини') : k === 'ac' ? (RU ? 'Аксессуары' : 'Аксесуари') : HD[k]) + '</h4><ul>' + LST[k].map(function (x) {
      return '<li><img src="' + esc(x.i) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"><div><a href="' + esc(x.u) + '">' + esc(x.t) + '</a><b' + (x.kxp ? ' data-kxp="' + esc(x.kxp) + '"' : '') + (x.kt ? ' data-kxt="1"' : '') + '>' + esc(x.p || '') + '</b></div></li>';
    }).join('') + '</ul>' + (LST[k].length > MAXV ? '<button type="button" class="kxs-more">' + (RU ? 'Показать все' : 'Показати всі') + ' (' + LST[k].length + ')</button>' : '');
    box.classList.toggle('kxs-cut', LST[k].length > MAXV && !OPEN[k]);
    var mb = box.querySelector('.kxs-more');
    if (mb) { if (OPEN[k]) mb.textContent = RU ? 'Свернуть' : 'Згорнути'; mb.onclick = function () { OPEN[k] = !OPEN[k]; box.classList.toggle('kxs-cut', !OPEN[k]); mb.textContent = OPEN[k] ? (RU ? 'Свернуть' : 'Згорнути') : (RU ? 'Показать все' : 'Показати всі') + ' (' + LST[k].length + ')'; if (!OPEN[k]) box.scrollIntoView({ block: 'nearest' }); }; }
    b.classList.toggle('kxs-two', Object.keys(LST).filter(function (q) { return LST[q].length; }).length > 1);
    [].slice.call(b.querySelectorAll('.kxs-l')).forEach(function (e) { e.textContent = label(); });
    [].slice.call(document.querySelectorAll('.kxs-n')).forEach(function (e) { e.textContent = LST.ft.length + LST.mx.length + LST.cp.length + LST.sp.length + LST.ac.length; });
    var tl = document.querySelector('.kxs-tab .kxs-l'); if (tl) tl.textContent = label();
    [].slice.call(box.querySelectorAll('[data-kxp]')).forEach(function (el) { price(el.getAttribute('data-kxp'), el); });
  }
  // сторінка запчастини: до яких інструментів вона підходить (зворотний зв'язок до «Запасні частини»)
  function fits() {
    var VT = D.vt; if (!VT || !D.sp) return;
    var si = -1; D.sp.forEach(function (x, i) { if (si < 0 && String(x[0]).replace(/^\/|\/$/g, '') === alias) si = i; });
    if (si < 0) return;
    var list = Object.keys(VT.a).filter(function (a) { var r = D.m[hh(VT.a[a][1])]; return r && sp2(r[1]).indexOf(String(si)) >= 0; })
      ;
    // «86/87 … 180 мм» у назві запчастини: KNIPEX — для кліщів-ключів 86 і Cobra® 87 цієї довжини (крім 87 2X)
    var ml = String(D.sp[si][1]).match(/86\/87[^0-9]*(\d{3})/);
    if (ml) Object.keys(VT.a).forEach(function (a) { var m = a.match(/^(86|87) (\d\d) (\d{3})( |$)/); if (m && m[3] === ml[1] && m[2] !== '09' && !(m[1] === '87' && m[2][0] === '2') && list.indexOf(a) < 0) list.push(a); });
    list.sort(function (a, b) { return a.localeCompare(b, 'uk', { numeric: true }); });
    if (!list.length) return;
    HD.ft = RU ? 'Подходит к инструментам' : 'Підходить до інструментів';
    addItems('ft', list.map(function (a) { return { u: link(VT.a[a][1]), t: 'KNIPEX ' + a, i: '', kxp: VT.a[a][1], kt: 1 }; }));
  }
  // змінні плашки / позиціонери / сумісні кліщі (системні кліщі KNIPEX)
  function compat() {
    var VT = D.vt, h1 = document.querySelector('h1'); if (!VT || !h1) return;
    var am = h1.textContent.match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i), art = am ? am[1].replace(/\s+/g, ' ').trim() : ''; if (!art) return;
    var all = Object.keys(VT.a), PL = /^97 43 (200( A)?|05|06)$/, DIE = /^97 49 ([0-8]\d|66 [46])$/, MC = /^97 33 0\d$/, MD = /^97 39 \d\d$/;
    var R = [
      [PL, 'mx', DIE, ['Змінні плашки обпресування', 'Сменные плашки опрессовки']],
      [MC, 'mx', MD, ['Змінні плашки для магазину', 'Сменные плашки для магазина']],
      [/^97 52 63/, 'mx', /^97 59 63 /, ['Позиціонери', 'Позиционеры']],
      [/^97 52 65/, 'mx', /^97 59 65 /, ['Позиціонери', 'Позиционеры']],
      [DIE, 'cp', PL, ['Сумісні кліщі', 'Совместимые клещи']],
      [MD, 'cp', MC, ['Сумісні кліщі', 'Совместимые клещи']],
      [/^97 59 63 /, 'cp', /^97 52 63/, ['Сумісні кліщі', 'Совместимые клещи']],
      [/^97 59 65 /, 'cp', /^97 52 65/, ['Сумісні кліщі', 'Совместимые клещи']],
      [/^97 49 \d\d \d$/, 'cp', PL, ['Сумісні кліщі', 'Совместимые клещи']]
    ];
    function item(a) { return { u: link(VT.a[a][1]), t: 'KNIPEX ' + a, i: '', kxp: VT.a[a][1], kt: 1 }; }
    R.forEach(function (r) {
      if (!r[0].test(art)) return;
      var list = all.filter(function (a) { return a !== art && r[2].test(a); }).sort(function (a, b) { return a.localeCompare(b, 'uk', { numeric: true }); });
      if (!list.length) return; HD[r[1]] = r[3][RU ? 1 : 0];
      addItems(r[1], list.map(item));
    });
    var pos = DIE.test(art) ? all.filter(function (a) { return a.indexOf(art + ' ') === 0 && !DIE.test(a); }) : /^97 49 \d\d \d$/.test(art) ? [art.slice(0, 8)].filter(function (a) { return VT.a[a]; }) : [];
    if (pos.length) addItems('ac', pos.map(item));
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
  function hard(t) { var f = { soft: '<circle cx="8" cy="8" r="6" fill="none" stroke="#333" stroke-width="1.6"/>', med: '<circle cx="8" cy="8" r="6" fill="none" stroke="#333" stroke-width="1.6"/><path d="M8 2a6 6 0 0 1 0 12z" fill="#333"/>', hard: '<circle cx="8" cy="8" r="6.8" fill="#333"/>' }[t]; return f ? '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">' + f + '</svg>' : ''; }
  function variants() {
    var VT = D.vt; if (!VT || document.querySelector('.kxv')) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    var am = h1.textContent.match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i), art = am ? am[1].replace(/\s+/g, ' ').trim() : '';
    var me = VT.a[art]; if (!me) return;
    var L = RU ? 1 : 0, arts = [];
    if (me[0] >= 0) Object.keys(VT.a).forEach(function (a) { if (VT.a[a][0] === me[0]) arts.push(a); });
    var oldT = document.querySelector('table.kx-var');
    if (oldT) [].slice.call(oldT.querySelectorAll('tbody tr')).forEach(function (tr) { var a0 = tr.cells[0].textContent.trim(); if (VT.a[a0] && arts.indexOf(a0) < 0) arts.push(a0); });
    if (arts.length < 2) return;
    arts.sort(function (a, b) { return a.localeCompare(b, 'uk', { numeric: true }); });
    function val(a, ci) { var r = VT.a[a][2], vi = r[ci]; if (vi === undefined) return ''; var v = VT.v[vi]; return Array.isArray(v) ? v[L] : v; }
    var cis = []; VT.c.forEach(function (c, ci) {
      var vs = arts.map(function (a) { return val(a, ci); }), filled = vs.filter(Boolean);
      if (!filled.length) return;
      var same = filled.length === vs.length && filled.every(function (x) { return x === filled[0]; });
      if (same && !/^(Довжина|Вага)$/.test(c[0])) return;
      cis.push(ci);
    });
    cis.sort(function (a, b) { return VT.c[a][3] - VT.c[b][3]; });
    var AP = (RU ? '/ru' : '') + '/zastosuvannia-instrumentiv-knipex/', LG = (RU ? '/ru' : '') + D.legend, hasDim = cis.some(function (ci) { return VT.c[ci][2] === 'dim'; });
    var th = '<tr><th>Артикул</th><th>Значки</th>' + cis.map(function (ci) {
      var c = VT.c[ci], k = c[2];
      if (/^(soft|med|hard|piano)$/.test(k)) return '<th class="kxv-h"><a href="' + LG + '#kx-' + (k === 'piano' ? 'hard' : k) + '" title="' + esc(c[L]) + '">' + hard(k === 'piano' ? 'hard' : k) + '<span>' + esc(c[L]) + '</span></a></th>';
      return '<th>' + esc(c[L]) + (k === 'dim' ? ', мм' : '') + '</th>';
    }).join('') + '<th>' + (RU ? 'Цена' : 'Ціна') + '</th></tr>';
    var ORD = ['34', '35', '49', '43', '54', '46', '1', '33', '36', '4', '10', '37', '48', '0', '5', '12'];
    var body = arts.map(function (a) {
      var x = VT.a[a], cur = a === art, rec = D.m[hh(x[1])];
      var ics = rec ? sp2(rec[0]).filter(function (i) { return SV[i] && ORD.indexOf(i) >= 0; }).filter(function (i, k, l) { return l.indexOf(i) === k; }).sort(function (p, q) { return ORD.indexOf(p) - ORD.indexOf(q); }) : [];
      return '<tr' + (cur ? ' class="kx-cur"' : '') + '><td>' + (cur ? esc(a) : '<a href="' + link(x[1]) + '">' + esc(a) + '</a>') + '</td><td class="kxv-i">' +
        ics.map(function (i) { var t = D.ic[i] ? D.ic[i][1 + L] : ''; return '<a href="' + LG + '#kx-' + i + '" title="' + esc(t) + '"><img src="' + svu(i) + '" alt="' + esc(t) + '"></a>'; }).join('') + '</td>' +
        cis.map(function (ci) { var v = val(a, ci), k = VT.c[ci][2], t = k === 't' || k === 'app'; if (v && k === 'app') return '<td style="white-space:normal;min-width:200px"><a class="kxv-app" href="' + AP + '#a-' + a.replace(/\s+/g, '') + '" title="' + esc(v) + '">' + esc(v.length > 70 ? v.slice(0, 68) + '…' : v) + ' →</a></td>'; return '<td' + (t ? ' style="white-space:normal;min-width:140px"' : '') + '>' + (v ? esc(v.replace(/ мм$/, k === 'dim' ? '' : ' мм')) : '—') + '</td>'; }).join('') +
        '<td class="kxv-p"><b data-kxp="' + esc(x[1]) + '"></b></td></tr>';
    }).join('');
    var box = document.createElement('div'); box.className = 'kx-tw kxv';
    box.innerHTML = '<table class="kx-var"><thead>' + th + '</thead><tbody>' + body + '</tbody></table>' +
      (cis.some(function (ci) { return /^(soft|med|hard|piano)$/.test(VT.c[ci][2]); }) ? '<p class="kxv-n">' + (RU ? 'Ø — наибольший диаметр проволоки, которую режет инструмент (' : 'Ø — найбільший діаметр дроту, який ріже інструмент (') + '<a href="' + LG + '#kx-soft">' + (RU ? 'что значит мягкая, средняя и твёрдая проволока' : "що означає м'який, середній і твердий дріт") + '</a>).' + (hasDim ? (RU ? ' Размеры головки и губок — по схеме KNIPEX, мм.' : ' Розміри головки й губок — за схемою KNIPEX, мм.') : '') + '</p>' : '') +
      '<p class="kxv-n"><a href="' + AP + '#dani">' + (RU ? 'Технические данные — официальный сайт KNIPEX, декабрь 2026' : 'Технічні дані — офіційний сайт KNIPEX, грудень 2026') + '</a>' + (cis.some(function (ci) { return VT.c[ci][2] === 'app'; }) ? ' · <a href="' + AP + '">' + (RU ? 'что обжимают инструменты KNIPEX' : 'що обтискають інструменти KNIPEX') + '</a>' : '') + '</p>';
    var tw = oldT && (oldT.closest('.kx-tw') || oldT);
    if (tw) { tw.parentNode.insertBefore(box, tw); tw.style.display = 'none'; }
    else {
      var ds = document.querySelector('.j-product-description, [itemprop="description"]'), kx = ds && ds.querySelector('.kx'); if (!kx) return;
      var gh = [].slice.call(kx.querySelectorAll('h2')).filter(function (h) { return /Гарант/i.test(h.textContent); })[0];
      var h2 = document.createElement('h2'); h2.innerHTML = '<span class="kx-b"></span>' + (RU ? 'Разновидности' : 'Різновиди');
      var ld = document.createElement('p'); ld.className = 'lead'; ld.textContent = RU ? 'Текущая модель выделена. Остальные — на страницах нашего магазина.' : 'Поточна модель виділена. Інші — на сторінках нашого магазину.';
      var at = gh || null; [h2, ld, box].forEach(function (e) { if (at) at.parentNode.insertBefore(e, at); else kx.appendChild(e); });
    }
    [].slice.call(box.querySelectorAll('[data-kxp]')).forEach(function (el) { price(el.getAttribute('data-kxp'), el); });
  }

  // офіційні відео KNIPEX (YouTube-канал KNIPEXWerk): прев'ю, плеєр вантажиться лише по кліку
  var VID = {"87 06 180":"mskYbgeJcMw","87 00 100":"isWzI_Uf4QI","87 01 250":"GIyprp3TyoE","86 04 100":"VivoTlPqm4w","87 21 300":"quvN5Cya6j8","87 51 180":"DD95lAwM0rI","97 33 01":"9O30ZlOOtSM","97 33 03":"6duEWqDsZ4Q","97 91 04 V03":"LliT77E7f84","97 43 200":"MdrKoag3DHo","97 68 145":"Z9Lxks4HAgM","97 52 36":"_b7kP6QfGS8","97 52 38":"cOk5d668q00","97 52 65 DG":"WYrCTyw6Q0o","97 43 66 EVO":"-WshqEsqnww","97 52 42":"3Ab2--RQKRE","97 52 67 DT":"DYx1xzd2dPc","97 53 04":"Ai3XDoUvDn4","97 53 14":"qsOOM0kgevQ","97 49 05":"Rl6N2yAZukM","97 53 18":"bH6hU4t-0iM","97 53 19":"_idf0ebG4lo","81 13 25":"mBNAw39RC7Q","97 52 63 A":"fjI2uqdZEYU","16 95 03 SB":"vOo5OGY9uYk","16 95 01 SB":"7w4TAl0fUiE","16 95 03 S":"GJAlmbfDsac","16 95 02 SB":"n4e77TXW6kE","16 95 11":"EGZwuCDeBmo","13 46 165":"iVk9I3S4-e4","82 01 150":"Dh-fjFNwj2c","16 50 145 SB":"HQLu_w0Go_o","12 52 195":"_1XY9jO6e1Y","36 12 130":"xfsHN8V18Dw","86 01 300":"cASSvLGEcx0","86 09 300 V01":"cASSvLGEcx0","86 03 400":"sp__0nnQqrA","86 01 180":"iu3fx_zi0Vk","86 05 150 S02":"m9ozjwsrOc0","86 03 180":"UpwcMGi3S-Q","00 19 55 S4":"8uuLFQud7Yc","00 19 72 V01":"oUROIGUWdHQ","90 61 16":"58WstcRgYbk","90 61 20":"58WstcRgYbk","86 02 180":"dx-jk19uqgk","86 03 250":"HCX2ncUvoNg","82 02 200":"3cG_RaAEYAs","00 20 72 V04":"q-0QgSS4Hu4","82 01 250":"O7ITkENIo18","70 02 140":"WKTNvEKXd78","74 02 200":"6KdhYAJVE5w","74 06 200":"WI1gKt_46lU","08 26 185":"lxQ_uYHAgdc","71 01 250":"-OnwvFInAp4","08 22 145":"XpMrqJ-7O1E","70 06 180":"VjpkjZUjOB8","71 01 160":"9lqeNMNFPZ4","71 31 200":"qFzorQMZnCc","71 31 250":"MTPjIdJ0t18","71 31 160":"xQ-CTcv_2qw","71 02 200":"1GttaQL9q3M","88 01 25":"H6K-k1cWzf8","88 01 180":"M8MuuTpgcZA","82 02 250":"20SB4s5R9Ww","00 21 37":"DwAyt9iG4Hw","90 23 02":"07hvYgktv2c","68 01 200":"BiQgB0-NYvg","95 16 160":"DkZOaijObqM","90 22 10 BK":"O1Wx50NeEPM","70 06 160":"fPyBPBPsoyQ","26 16 200":"9yWHkIaBn8U","90 31 01":"VnBQaAjEji4","90 31 02 BK":"2xM9iUG8ujo","70 05 160":"Jy-7kU9yrbg","95 41 165":"9cJ7CTbVrLM","14 26 160":"_ZAFcfujfLM","95 11 225":"MlNLUUXSfPE","95 12 225":"L3IGNQDfosk","95 16 200":"DUbPxaabZyk","78 61 140":"ev5mDYyLqe4","12 72 190":"izCvfuCWC7Y","16 50 145":"GoIr_wymKEA","90 22 10":"TBwTUUQS4ww","90 25 20":"EkJERS0GbkE","90 25 40":"_QUg3ZjNVdc","90 23 01 BK":"wjPuDNvu3Pg","90 22 10 V01":"5oNXPlMC-Vc","90 25 25":"1tlq4gCaHmM","90 25 185":"JggzJGaHh_c","90 22 02 SB":"QpVgpjeSeBo","90 22 01 SB":"g0laiHRT7_s","82 00 100":"ezMwxUE3Sqo","82 01 200":"3IvcWtxsALw","00 19 61 V01":"oYTobsomTn0","00 11 01":"pw8GVcAazZQ","97 49 66":"FBZaNr1N_go","90 10 165":"SYn-seiyySc","90 10 165 BK":"EFubHmLZJhw","78 03 150":"lytB1tEjvTI","90 22 01":"yIM8vyKGhxs","90 22 02":"QtGuquLaaoM","78 03 140":"RyTGdijVM5o","00 62 10 TR":"1hhPdFRG6ec","00 50 12 T":"1hhPdFRG6ec","70 02 160 S8":"xh_2mnP0Pv0","00 21 50 E":"gQZSIv_Sia0","97 91 04 V01":"nLqmp8Lf-Gc","12 40 200":"8TDISzmBOBA","78 06 125":"VA8Pk-j1hu8","97 78 180":"dRMyiku2itU","13 66 180":"JvS666hQPTY","00 21 19 LB":"3IXldCscgig","00 61 10":"3IXldCscgig","00 20 01 V":"KWwC_f-epeU","08 22 185":"5-ew0KnRbMU","86 06 250":"1yLQOMHqw54","97 53 09":"zidewfpKxu8","12 62 180":"F47mEM_oLQg","16 45 220":"LX4Fd-cbH1k","95 16 165":"KK8DnloyMFs","95 36 320":"I81s6H2R3hQ","95 36 250":"0Bu4zJ8HrGE","95 62 190":"dfCusZZG4as","95 36 280":"COSQhQPc29k","78 13 125":"dk4Lgt7sq0w","78 41 125":"xZPuaPZJx68","26 25 200":"nuv3w9GlnS8","85 01 250":"Ex68MulDjqY","87 21 250":"LRDMhVsz9CY","87 51 250":"Qc4AG5LmgKk","85 51 250 A":"EX5pDJ5P2pM","87 41 250":"SrelS3xonzM","86 09 250 V01":"bFEzQqXKUw0","12 12 02":"Caqd3uLkAcM","90 31 03 BK":"TjRb8Tkro3U","95 62 160":"T1uNjsSQ-rg","10 12 42":"7XCkOcCIgqU","85 51 180 A":"cYQskHdiyhg","12 42 195":"BJRZSIzV7zw","13 71 200 ME":"dOUqhVZQ8v8","00 64 01F":"fa2v8_ZHPso","03 06 18":"44-9FgWo7eU","85 51 250 C":"OQ2lShP1N-A","90 70 220":"AKcJfmuJ5LA","00 20 72 V06":"n5sn7PYHuPk","00 21 05 LE":"1B68wZgIpo4","00 21 42":"4wSQDqD6yiw","00 21 05 EV":"1DFso6AFllQ","00 21 41":"fZhUSwNo8dM","00 21 06 HK":"3jtuKd-QxFk","00 21 06 HL":"8AFdl-ssBqc","00 21 36":"dTdyhViVWHU","00 21 35":"kisEiRnmSFo","00 21 05":"ZZ45MmJVbEw","00 21 06":"ZZ45MmJVbEw","00 21 50 S":"wKkV2eTYxLc","00 61 10 C":"xlCsmGCuyLw","00 19 61":"obWXp2pKoMU","95 05 155 SB":"5ebgWgBhEhk","00 21 50":"ZDDVj_SQysE","92 22 35":"97_ZaBUY1t0"};
  function video() {
    var h1 = document.querySelector('h1'); if (!h1 || document.querySelector('.kxvid')) return;
    var am = h1.textContent.match(/KNIPEX\s+(\d{2}(?:\s+[0-9A-Z-]+)+)\s*$/i), art = am ? am[1].replace(/\s+/g, ' ').trim() : ''; if (!art) return;
    var id = VID[art], k = art;
    while (!id && / (SB|BK|BKA|S|T)$/.test(k)) { k = k.replace(/ \S+$/, ''); id = VID[k]; }
    if (!id) return;
    var kx = document.querySelector('.kx'), at = kx && kx.querySelector('.kx-cta');
    var dsc = kx || document.querySelector('.j-product-description, .product-description'); if (!dsc) return;
    var st = document.createElement('style'); st.textContent = '.kxvid{position:relative;max-width:720px;aspect-ratio:16/9;margin:6px 0 18px;border-radius:10px;overflow:hidden;background:#000;cursor:pointer}.kxvid img{width:100%;height:100%;object-fit:cover;display:block;opacity:.92}.kxvid:hover img{opacity:1}.kxvid i{position:absolute;left:50%;top:50%;width:68px;height:48px;margin:-24px 0 0 -34px;border-radius:12px;background:#e30613}.kxvid i:after{content:"";position:absolute;left:27px;top:14px;border-style:solid;border-width:10px 0 10px 17px;border-color:transparent transparent transparent #fff}.kxvid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}';
    document.head.appendChild(st);
    var h2 = document.createElement('h2'); h2.innerHTML = '<span class="kx-b"></span>' + (RU ? 'Видео' : 'Відео');
    var b = document.createElement('div'); b.className = 'kxvid'; b.setAttribute('role', 'button'); b.setAttribute('aria-label', (RU ? 'Смотреть видео KNIPEX ' : 'Дивитися відео KNIPEX ') + art);
    b.innerHTML = '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="' + (RU ? 'Видео KNIPEX ' : 'Відео KNIPEX ') + esc(art) + '" loading="lazy"><i></i>';
    b.addEventListener('click', function () { if (b.querySelector('iframe')) return; b.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="KNIPEX ' + esc(art) + '"></iframe>'; });
    if (at) { at.parentNode.insertBefore(h2, at); at.parentNode.insertBefore(b, at); } else { dsc.appendChild(h2); dsc.appendChild(b); }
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
    // спершу змінні плашки / сумісні (щоб плашки не потрапили в «Запасні частини»), потім запчастини
    try { fits(); } catch (e) {}
    try { compat(); } catch (e) {}
    try { video(); } catch (e) {}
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
