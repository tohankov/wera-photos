/* techlight-shop: візуальні фільтри каталогу (фото рукояток / поверхні, кнопки розмірів, значки особливостей) */
(function () {
  var IM = '/content/images/';
  // параметр -> вигляд
  var KIND = { rukojatki: 'ph', poverkhnia: 'ph', dovzhyna: 'chip', rizhe_drit: 'chip', osoblyvosti: 'ic', zakhvat_trub: 'chip', obtyskaie: 'ic', pereriz: 'chip', rizhe_kabel: 'chip', profil: 'chip', rozmir_kliucha: 'chip', kvadrat: 'chip', typ_kilets: 'ic', d_kiltsia: 'chip', kinchyky_kilets: 'chip', forma_pintseta: 'chip', kinchyky_pintseta: 'chip', material: 'chip' };
  var FID = { 6598: 'rukojatki', 6599: 'dovzhyna', 6600: 'poverkhnia', 6601: 'rizhe_drit', 6602: 'osoblyvosti', 6603: 'zakhvat_trub', 6604: 'obtyskaie', 6605: 'pereriz', 6606: 'rizhe_kabel', 6607: 'profil', 6608: 'rozmir_kliucha', 6609: 'kvadrat', 6610: 'typ_kilets', 6611: 'd_kiltsia', 6612: 'kinchyky_kilets', 6613: 'forma_pintseta', 6614: 'kinchyky_pintseta', 6615: 'material' };
  // фото: [файл 240×240, background-size, background-position]
  var H = '240x240l80nn0/', HS = '165%', HP = '100% 52%', SS = '280%', SP = '0% 48%';
  var PH = {
    'однокомпонентні': [IM + '28/' + H + '16407952893977.webp', HS, HP],
    'пластикові': [IM + '28/' + H + '16407952893977.webp', HS, HP],
    'діелектричні багатокомпонентні': [IM + '5/' + H + '99246719421986.webp', HS, HP],
    'діелектричні однокомпонентні': [IM + '9/' + H + '95330167890957.webp', HS, HP],
    'чорна (фосфатована)': [IM + '28/' + H + '16407952893977.webp', SS, SP],
    'багатокомпонентні': [IM + '32/' + H + '66866322647928.webp', HS, HP],
    'діелектричні vde': [IM + '5/' + H + '99246719421986.webp', HS, HP],
    'діелектричні vde, занурювальні': [IM + '9/' + H + '95330167890957.webp', HS, HP],
    'чорна атраментована': [IM + '28/' + H + '16407952893977.webp', SS, SP],
    'хромована': [IM + '36/' + H + '27176387112339.webp', SS, SP]
  };
  var RU2UA = { 'однокомпонентные': 'однокомпонентні', 'диэлектрические многокомпонентные': 'діелектричні багатокомпонентні', 'диэлектрические однокомпонентные': 'діелектричні однокомпонентні', 'чёрная (фосфатированная)': 'чорна (фосфатована)', 'черная (фосфатированная)': 'чорна (фосфатована)', 'пластиковые': 'пластикові', 'многокомпонентные': 'багатокомпонентні', 'двухкомпонентные': 'двокомпонентні', 'диэлектрические vde': 'діелектричні vde', 'диэлектрические vde, окунанием': 'діелектричні vde, занурювальні', 'черная атраментированная': 'чорна атраментована', 'хромированная': 'хромована', 'vde 1000 в': 'vde 1000 в', 'крепление страховки': 'кріплення страховки', 'для мягкой проволоки': "для м'якого дроту", 'с возвратной пружиной': 'з пружиною розкриття' };
  function sv(p) { return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + p + '</svg>'; }
  var IC = {
    'vde 1000 в': sv('<rect x="2" y="2" width="20" height="20" rx="4" fill="#ffd500"/><path d="M13.5 3.5 7 13h4.5l-1.5 7.5L17 10.5h-4.6z" fill="#e30613"/>'),
    'кріплення страховки': sv('<path d="M8 3.5a4.5 4.5 0 0 1 9 0v8.5a5 5 0 0 1-10 0V9" fill="none" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/><path d="M7 9h4" stroke="#e30613" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="19.5" r="2.2" fill="#e30613"/>'),
    "для м'якого дроту": sv('<path d="M2 16c3-6 6 2 9-3s5-4 7-1 3 2 4 1" fill="none" stroke="#c87533" stroke-width="2.4" stroke-linecap="round"/><path d="M15 4l5 5M20 4l-5 5" stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round"/>'),
    'з пружиною розкриття': sv('<path d="M4 12h2l1.5-5 3 10 3-10 3 10 1.5-5h2" fill="none" stroke="#2b2b2b" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>')
  };
  var L = '.kxf-l', A = '.kxf-a';
  var css = '' +
    '.kxf .kxf-l{max-height:none!important;overflow:visible!important}' +
    '.kxf .kxf-l>*{margin:0!important;padding:0!important;list-style:none;border:0!important}' +
    '.filter-group.kxf .kxf-l{padding:2px 16px 14px!important;box-sizing:border-box;width:100%!important}' +
    '.filter-group.kxf-ph .kxf-l{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}' +
    '.filter-group.kxf-ph .kxf-img{height:60px}' +
    '.filter-group.kxf-ph .kxf-a .filter-item__title,.filter-group.kxf-ph .kxf-a .filter-item__text{font-size:13px!important}' +
    '.kxf-ph .kxf-l{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}' +
    '.kxf-ph .kxf-a{display:flex!important;flex-direction:column;align-items:stretch;height:100%;box-sizing:border-box;border:1px solid #e2e2e2!important;border-radius:6px;padding:4px 4px 5px!important;background:#fff;text-decoration:none;transition:border-color .15s,box-shadow .15s}' +
    '.kxf-ph .kxf-a:hover{border-color:#bbb!important;box-shadow:0 1px 4px rgba(0,0,0,.08)}' +
    '.kxf-ph .kxf-a.kxf-on{border-color:#e30613!important;box-shadow:0 0 0 1px #e30613 inset}' +
    '.kxf-ph .kxf-a .checkbox,.kxf-ph .filter-item__checkbox,.kxf-chip .kxf-a .checkbox,.kxf-chip .filter-item__checkbox,.kxf-ic .kxf-a .checkbox,.kxf-ic .filter-item__checkbox{display:none!important}' +
    '.kxf-ph .kxf-img{display:block;height:52px;border-radius:4px;background-color:#fff;background-repeat:no-repeat;margin-bottom:4px}' +
    '.kxf-ph .kxf-a .label,.kxf-ph .filter-item__text{display:block!important;padding:0!important;margin:0!important;font-size:12px;line-height:1.2;text-align:center;color:#222;word-break:normal!important;overflow-wrap:break-word!important;hyphens:manual!important;min-width:0;max-width:100%}' +
    '.kxf-ph .filter-title,.kxf-ph .filter-item__title{display:inline;word-break:normal!important;overflow-wrap:break-word!important;hyphens:manual!important;font-size:12px!important}' +
    '.kxf-ph .kxf-a{min-width:0;overflow:hidden}' +
    '.kxf-ph .filter-count,.kxf-ph .filter-item__quantity{display:block;margin:1px 0 0!important;top:0!important;font-size:11px!important;line-height:1.1;color:#999}' +
    '.kxf-ph .kxf-a.kxf-on .label,.kxf-ph .kxf-a.kxf-on .filter-item__text,.kxf-ph .kxf-a.kxf-on .filter-item__title{color:#e30613}' +
    '.kxf-chip .kxf-l,.kxf-ic .kxf-l{display:flex!important;flex-wrap:wrap;gap:5px}' +
    '.kxf-chip .kxf-a{display:inline-flex!important;align-items:center;border:1px solid #d6d6d6!important;border-radius:15px;padding:3px 9px!important;background:#fff;text-decoration:none;white-space:nowrap;transition:border-color .15s,background .15s}' +
    '.kxf-chip .kxf-a:hover{border-color:#e30613!important}' +
    '.kxf-chip .kxf-a .label,.kxf-chip .filter-item__text{padding:0!important;margin:0!important;font-size:13.5px;color:#222}' +
    '.kxf-chip .kxf-a.kxf-on{background:#e30613;border-color:#e30613!important}' +
    '.kxf-chip .kxf-a.kxf-on *{color:#fff!important}' +
    '.kxf-ic .kxf-a{display:inline-flex!important;align-items:center;gap:6px;max-width:100%;box-sizing:border-box;border:1px solid #d6d6d6!important;border-radius:8px;padding:4px 10px 4px 5px!important;background:#fff;text-decoration:none;transition:border-color .15s,background .15s}' +
    '.kxf-ic .kxf-a:hover{border-color:#e30613!important}' +
    '.kxf-ic .kxf-a.kxf-on{border-color:#e30613!important;box-shadow:0 0 0 1px #e30613 inset}' +
    '.kxf-ic .kxf-a.kxf-on .filter-title,.kxf-ic .kxf-a.kxf-on .filter-item__title{color:#e30613}' +
    '.kxf-ic .kxf-a .label,.kxf-ic .filter-item__text{display:inline-flex!important;align-items:center;gap:6px;padding:0!important;margin:0!important;font-size:13.5px;line-height:1.2;color:#222}' +
    '.kxf-ic .kxf-a .label:before,.kxf-ic .kxf-a .label:after{display:none!important}' +
    '.kxf-ic .kxf-i{display:inline-flex;flex:0 0 22px;width:22px;height:22px;margin:0}' +
    '.kxf-ic .filter-count,.kxf-ic .filter-item__quantity{top:0!important;margin-left:-3px}' +
    '.kxf .kxf-a.kxf-off{opacity:.4}' +
    '.kxf .kxf-a.kxf-off .kxf-img{filter:grayscale(1)}';
  function key(t) { t = String(t || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[’ʼ`]/g, "'"); return RU2UA[t] || t; }
  function param(sec) {
    var id = sec.getAttribute('data-filter-id'); if (FID[id]) return FID[id];
    var dn = sec.querySelector('[data-name]'); if (dn && KIND[dn.getAttribute('data-name')]) return dn.getAttribute('data-name');
    var a = sec.querySelectorAll('a[href*="/filter/"]');
    for (var i = 0; i < a.length; i++) { var m = (a[i].getAttribute('href') || '').match(/\/filter\/(.*?)\/?$/); if (!m) continue; var ps = m[1].split(';'); for (var j = 0; j < ps.length; j++) { var n = ps[j].split('=')[0]; if (KIND[n]) return n; } }
    return null;
  }
  function state(a) {
    var li = a.parentElement, cnt = a.querySelector('.filter-count, .filter-item__quantity');
    a.classList.toggle('kxf-on', a.classList.contains('__active') || (li && li.classList.contains('is-active')) || !!a.querySelector('.checkbox.__checked, .checkbox.is-checked'));
    a.classList.toggle('kxf-off', a.classList.contains('__disabled') || (li && /is-disabled|__disabled/.test(li.className)) || (cnt && cnt.textContent.trim() === '0'));
  }
  // фільтр з одним значенням, яке є у всіх товарів розділу, нічого не відбирає — ховаємо
  function total() {
    var m = (document.body.innerText.match(/(?:\s[зи]з?|из)\s+(\d+)\s+товар/) || [])[1];
    return m ? +m : 0;
  }
  function useless() {
    var N = total(); if (!N) return;
    [].forEach.call(document.querySelectorAll('.kxf'), function (sec) {
      var a = sec.querySelectorAll('.kxf-a'); if (a.length !== 1 || a[0].classList.contains('kxf-on')) { sec.style.display = ''; return; }
      var c = a[0].querySelector('.filter-count, .filter-item__quantity');
      sec.style.display = c && +c.textContent.trim() >= N ? 'none' : '';
    });
  }
  function apply() {
    var secs = document.querySelectorAll('.filter-section.j-filter-section, .filter-group[data-filter-id]');
    [].forEach.call(secs, function (sec) {
      if (sec.classList.contains('kxf')) { [].forEach.call(sec.querySelectorAll(A), state); return; }
      var p = param(sec); if (!p) return;
      if (!document.getElementById('kxf-css')) { var st = document.createElement('style'); st.id = 'kxf-css'; st.textContent = css; document.head.appendChild(st); }
      var k = KIND[p]; sec.classList.add('kxf', 'kxf-' + k);
      var ul = sec.querySelector('.filter-lv1, .filter-group__content'); if (ul) ul.classList.add('kxf-l');
      [].forEach.call(sec.querySelectorAll('a.filter-check, a.filter-item__link'), function (a) {
        a.classList.add('kxf-a'); state(a);
        var t = a.querySelector('.filter-title, .filter-item__title'); if (!t) return;
        var v = key(t.textContent);
        // м'який перенос у довгих словах (Багато-компонентні, Много-компонентные)
        if (k === 'ph' && t.firstChild && t.firstChild.nodeType === 3) t.firstChild.nodeValue = t.firstChild.nodeValue.replace(/([А-Яа-яІіЇїЄє]{3,})(компонентн)/g, '$1\u00AD$2').replace(/([А-Яа-яІіЇїЄє]{3,})(фосфат)/g, '$1\u00AD$2');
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
    useless();
  }
  // сторінка товару: накопичувальні значення («від 0,5, від 1,0 … від 3,0») показуємо стисло — «до 3,0 мм»
  var CUM = /^(Ріже дріт|Режет проволоку|Захват труб|Ріже мідний кабель|Режет медный кабель)/, RNG = /^(Діаметр кільця|Диаметр кольца|Переріз проводу|Сечение провода)/;
  function feats() {
    [].forEach.call(document.querySelectorAll('.product-features__row:not(.kxf-done), .product-feature:not(.kxf-done), tr:not(.kxf-done)'), function (r) {
      var c = r.children; if (c.length < 2) return;
      var k = c[0].textContent.trim(), vc = c[c.length - 1], v = vc.textContent.trim(), parts = v.split(/\s*,\s*(?=(?:від|от|Ø|\d))/);
      if (CUM.test(k) && parts.length > 1) { var last = parts[parts.length - 1].replace(/^(від|от)\s*/, ''); vc.textContent = 'до ' + last; }
      else if (CUM.test(k) && parts.length == 1) vc.textContent = v.replace(/^(від|от)\s*/, 'до ');
      else if (RNG.test(k) && parts.length > 2) { var a = parts[0].replace(/\s*мм²?$/, ''), b = parts[parts.length - 1]; vc.textContent = a + '–' + b.replace(/^Ø\s*/, ''); }
      else return;
      r.classList.add('kxf-done');
    });
  }
  function go() {
    feats(); apply();
    if (!window.MutationObserver) return;
    var tm; new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { clearTimeout(tm); tm = setTimeout(function () { apply(); feats(); }, 60); return; } }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
