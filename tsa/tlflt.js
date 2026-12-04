/* techlight-shop: візуальні фільтри каталогу (фото рукояток / поверхні, кнопки розмірів, значки особливостей) */
(function () {
  var IM = '/content/images/';
  // параметр -> вигляд
  var KIND = { rukojatki: 'ph', poverkhnia: 'ph', dovzhyna: 'chip', rizhe_drit: 'chip', osoblyvosti: 'ic' };
  var FID = { 6598: 'rukojatki', 6600: 'poverkhnia', 6599: 'dovzhyna', 6601: 'rizhe_drit', 6602: 'osoblyvosti' };
  // фото: [файл 240×240, background-size, background-position]
  var H = '240x240l80nn0/', HS = '165%', HP = '100% 52%', SS = '280%', SP = '0% 48%';
  var PH = {
    'пластикові': [IM + '28/' + H + '16407952893977.webp', HS, HP],
    'багатокомпонентні': [IM + '32/' + H + '66866322647928.webp', HS, HP],
    'діелектричні vde': [IM + '5/' + H + '99246719421986.webp', HS, HP],
    'діелектричні vde, занурювальні': [IM + '9/' + H + '95330167890957.webp', HS, HP],
    'чорна атраментована': [IM + '28/' + H + '16407952893977.webp', SS, SP],
    'хромована': [IM + '36/' + H + '27176387112339.webp', SS, SP]
  };
  var RU2UA = { 'пластиковые': 'пластикові', 'многокомпонентные': 'багатокомпонентні', 'двухкомпонентные': 'двокомпонентні', 'диэлектрические vde': 'діелектричні vde', 'диэлектрические vde, окунанием': 'діелектричні vde, занурювальні', 'черная атраментированная': 'чорна атраментована', 'хромированная': 'хромована', 'vde 1000 в': 'vde 1000 в', 'крепление страховки': 'кріплення страховки', 'для мягкой проволоки': "для м'якого дроту", 'с возвратной пружиной': 'з пружиною розкриття' };
  function sv(p) { return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + p + '</svg>'; }
  var IC = {
    'vde 1000 в': sv('<rect x="2" y="2" width="20" height="20" rx="4" fill="#ffd500"/><path d="M13.5 3.5 7 13h4.5l-1.5 7.5L17 10.5h-4.6z" fill="#e30613"/>'),
    'кріплення страховки': sv('<path d="M8 3.5a4.5 4.5 0 0 1 9 0v8.5a5 5 0 0 1-10 0V9" fill="none" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/><path d="M7 9h4" stroke="#e30613" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="19.5" r="2.2" fill="#e30613"/>'),
    "для м'якого дроту": sv('<path d="M2 16c3-6 6 2 9-3s5-4 7-1 3 2 4 1" fill="none" stroke="#c87533" stroke-width="2.4" stroke-linecap="round"/><path d="M15 4l5 5M20 4l-5 5" stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round"/>'),
    'з пружиною розкриття': sv('<path d="M4 12h2l1.5-5 3 10 3-10 3 10 1.5-5h2" fill="none" stroke="#2b2b2b" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>')
  };
  var css = '' +
    '.kxf-ph .filter-lv1{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;max-height:none!important;overflow:visible!important}' +
    '.kxf-ph .filter-lv1-i{margin:0!important;padding:0!important;list-style:none}' +
    '.kxf-ph .filter-check{display:flex!important;flex-direction:column;align-items:stretch;height:100%;box-sizing:border-box;border:1px solid #e2e2e2!important;border-radius:6px;padding:4px 4px 5px!important;background:#fff;text-decoration:none;transition:border-color .15s,box-shadow .15s}' +
    '.kxf-ph .filter-check:hover{border-color:#bbb!important;box-shadow:0 1px 4px rgba(0,0,0,.08)}' +
    '.kxf-ph .filter-check.__active{border-color:#e30613!important;box-shadow:0 0 0 1px #e30613 inset}' +
    '.kxf-ph .filter-check .checkbox{display:none!important}' +
    '.kxf-ph .kxf-img{display:block;height:52px;border-radius:4px;background-color:#fff;background-repeat:no-repeat;margin-bottom:4px}' +
    '.kxf-ph .label,.kxf-ph .filter-title{word-break:normal!important;overflow-wrap:normal!important;hyphens:manual!important}' +
    '.kxf-ph .label{display:block!important;padding:0!important;font-size:12px;letter-spacing:-.1px;line-height:1.2;text-align:center;color:#222}' +
    '.kxf-ph .filter-count{display:block;margin:1px 0 0!important;top:0!important;font-size:11px;line-height:1.1;color:#999}' +
    '.kxf-ph .filter-check.__active .label{color:#e30613}' +
    '.kxf-chip .filter-lv1{display:flex!important;flex-wrap:wrap;gap:5px;max-height:none!important;overflow:visible!important}' +
    '.kxf-chip .filter-lv1-i{margin:0!important;padding:0!important;list-style:none}' +
    '.kxf-chip .filter-check{display:inline-flex!important;align-items:center;border:1px solid #d6d6d6!important;border-radius:15px;padding:3px 9px!important;background:#fff;text-decoration:none;white-space:nowrap;transition:border-color .15s,background .15s}' +
    '.kxf-chip .filter-check:hover{border-color:#e30613!important}' +
    '.kxf-chip .filter-check .checkbox{display:none!important}' +
    '.kxf-chip .label{padding:0!important;font-size:13.5px;color:#222}' +
    '.kxf-chip .filter-check.__active{background:#e30613;border-color:#e30613!important}' +
    '.kxf-chip .filter-check.__active .label,.kxf-chip .filter-check.__active .filter-count{color:#fff}' +
    '.kxf-ic .kxf-i{display:inline-flex;vertical-align:middle;margin:-3px 6px 0 0}' +
    '.kxf .filter-check.__disabled{opacity:.4}' +
    '.kxf .filter-check.__disabled .kxf-img{filter:grayscale(1)}';
  function key(t) { t = String(t || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[’ʼ`]/g, "'"); return RU2UA[t] || t; }
  function param(sec) {
    var id = sec.getAttribute('data-filter-id'); if (FID[id]) return FID[id];
    var a = sec.querySelectorAll('a.filter-check:not(.__active)');
    for (var i = 0; i < a.length; i++) { var m = (a[i].getAttribute('href') || '').match(/\/filter\/(.*?)\/?$/); if (!m) continue; var ps = m[1].split(';'); for (var j = 0; j < ps.length; j++) { var n = ps[j].split('=')[0]; if (KIND[n]) return n; } }
    return null;
  }
  function apply() {
    var secs = document.querySelectorAll('.filter-section.j-filter-section:not(.kxf)');
    if (!secs.length) return;
    if (!document.getElementById('kxf-css')) { var st = document.createElement('style'); st.id = 'kxf-css'; st.textContent = css; document.head.appendChild(st); }
    [].forEach.call(secs, function (sec) {
      var p = param(sec); if (!p) return;
      var k = KIND[p]; sec.classList.add('kxf', 'kxf-' + k);
      [].forEach.call(sec.querySelectorAll('.filter-check'), function (a) {
        var t = a.querySelector('.filter-title'); if (!t) return;
        var v = key(t.textContent);
        if (k === 'ph') {
          var ph = PH[v];
          var im = document.createElement('span'); im.className = 'kxf-img';
          if (ph) { im.style.backgroundImage = 'url(' + ph[0] + ')'; im.style.backgroundSize = ph[1]; im.style.backgroundPosition = ph[2]; }
          else im.style.display = 'none';
          a.insertBefore(im, a.firstChild);
        } else if (k === 'ic' && IC[v]) {
          var s = document.createElement('span'); s.className = 'kxf-i'; s.innerHTML = IC[v]; t.parentNode.insertBefore(s, t);
        }
        if (!a.title) a.title = t.textContent.trim();
      });
    });
  }
  function go() {
    apply();
    if (!window.MutationObserver) return;
    var sb = document.querySelector('.catalog__sidebar, .j-catalog-sidebar') || document.body, tm;
    new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(apply, 50); }).observe(sb === document.body ? document.body : sb.parentNode, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
