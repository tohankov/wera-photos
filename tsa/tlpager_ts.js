/* tl-shop: лічильник, нумерована пагінація, «Показати ще», вибір 20/40/60 (tl-shop, 03.12.2026) */
(function () {
  'use strict';
  if (window.__tlPager) return; window.__tlPager = 1;
  var STEP = 20, OPTS = [20, 40, 60], KEY = 'tl_perpage';
  var RU = /^\/ru(\/|$)/.test(location.pathname);
  var T = RU
    ? { shown: 'Показано', of: 'из', more: 'Показать ещё', goods: 'товаров', per: 'Показывать по:', prev: 'Назад', next: 'Вперёд', load: 'Загрузка…' }
    : { shown: 'Показано', of: 'з', more: 'Показати ще', goods: 'товарів', per: 'Показувати по:', prev: 'Назад', next: 'Вперед', load: 'Завантаження…' };
  var CSS = '.tlp-hide>*:not(.tlp){display:none!important}' +
    '.tlp{font-family:inherit;margin:16px 0 8px;text-align:center}' +
    '.tlp-more{display:flex;width:100%;max-width:420px;margin:0 auto 14px;justify-content:center;align-items:center;gap:8px;height:50px;border:2px solid #00a984;border-radius:100px;background:transparent;color:#00a984;font-family:inherit;font-weight:700;font-size:16px;line-height:1;cursor:pointer;transition:background .15s,color .15s}' +
    '.tlp-more:hover,.tlp-more:active{background:#00a984;color:#fff}.tlp-more[disabled]{opacity:.6;cursor:wait}' +
    '.tlp-cnt{color:#a9a9a6;font-size:14px;margin:0 0 12px}.tlp-cnt b{color:#ededed}' +
    '.tlp-pages{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;margin:0 0 12px}' +
    '.tlp-pages a,.tlp-pages span{min-width:38px;height:38px;padding:0 8px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:1px solid #3a3a37;border-radius:8px;color:#ededed;text-decoration:none;font-size:15px;background:transparent}' +
    '.tlp-pages a:hover{border-color:#00a984;color:#00a984}' +
    '.tlp-pages .is-act{background:#00a984;border-color:#00a984;color:#fff;font-weight:700}' +
    '.tlp-pages .tlp-dots{border:0;min-width:20px;padding:0;color:#888;background:none}' +
    '.tlp-pages .tlp-off{opacity:.35}' +
    '.tlp-per{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#a9a9a6;white-space:nowrap}' +
    '.tlp-per button{min-width:40px;height:32px;border:1px solid #3a3a37;border-radius:8px;background:transparent;color:#ededed;font:inherit;font-size:14px;cursor:pointer;padding:0 8px}' +
    '.tlp-per button.is-act{background:#00a984;border-color:#00a984;color:#fff;font-weight:700}' +
    '.tlp-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 10px}' +
    '.tlp-top .tlp-cnt{margin:0}' +
    '@media (max-width:767px){.tlp-pages a,.tlp-pages span{min-width:34px;height:36px;font-size:14px;padding:0 6px}}';

  function getPer() { try { var v = +localStorage.getItem(KEY); return OPTS.indexOf(v) >= 0 ? v : STEP; } catch (e) { return STEP; } }
  function setPer(v) { try { localStorage.setItem(KEY, String(v)); } catch (e) {} }
  function q(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function parts() {
    var m = location.pathname.match(/^(.*?\/)filter\/(.*?)\/?$/);
    if (!m) return { base: location.pathname, params: [] };
    return { base: m[1], params: m[2].split(';').filter(function (x) { return x && !/^page=/.test(x); }) };
  }
  function search() {
    var s = location.search.replace(/^\?/, '').split('&').filter(function (x) { return x && !/^v=/.test(x); }).join('&');
    return s ? '?' + s : '';
  }
  function pageUrl(n) {
    var p = parts(), ps = (n > 1 ? ['page=' + n] : []).concat(p.params);
    return p.base + (ps.length ? 'filter/' + ps.join(';') + '/' : '') + search();
  }
  function curPage() { var m = location.pathname.match(/page=(\d+)/); return m ? +m[1] : 1; }

  var st = null;

  function ajax(url) {
    return new Promise(function (res, rej) {
      try {
        window.sendAjax(url, { catalogBuilder: 1 }, function (s, o) { s === 'OK' && o && o.html ? res(o) : rej(s); }, 'POST');
      } catch (e) { rej(e); }
    });
  }
  function grid() { return q("[data-catalog-view-block='products']"); }
  function items() { var g = grid(); return g ? g.children.length : 0; }
  function initCards() {
    var C = window.CatalogBuilder; if (!C || !C.trigger) return;
    ['onAdditionalDataLoaded', 'onLoadMore'].forEach(function (ev) {
      if (C.events && C.events[ev] && C.events[ev].length) { try { C.trigger(ev); } catch (e) {} }
    });
    try { C.initAdditionalDataLoading && C.initAdditionalDataLoading(); } catch (e) {}
  }
  function append(o) {
    var w = el('div'); w.innerHTML = o.html.products || '';
    var src = q("[data-catalog-view-block='products']", w) || w.firstElementChild;
    var g = grid(); if (!src || !g) return 0;
    var n = 0; while (src.firstElementChild) { g.appendChild(src.firstElementChild); n++; }
    initCards();
    return n;
  }

  function loadPages(from, to) {
    var chain = Promise.resolve();
    for (var p = from; p <= to; p++) (function (p) {
      chain = chain.then(function () {
        return ajax(pageUrl(p)).then(function (o) {
          if (o.products_count != null) st.count = +o.products_count;
          if (append(o)) st.end = p;
        });
      });
    })(p);
    return chain;
  }

  function cacheKey() { var p = parts(); return 'tlp_cnt:' + p.base + p.params.join(';') + search(); }
  function getCount() {
    try { var c = JSON.parse(sessionStorage.getItem(cacheKey()) || 'null'); if (c && Date.now() - c.t < 6e5) return Promise.resolve(c.n); } catch (e) {}
    return ajax(location.pathname + search()).then(function (o) {
      var n = +o.products_count; try { sessionStorage.setItem(cacheKey(), JSON.stringify({ n: n, t: Date.now() })); } catch (e) {} return n;
    });
  }

  function pagesModel(cur, total) {
    if (total <= 7) { var a = []; for (var i = 1; i <= total; i++) a.push(i); return a; }
    if (cur <= 4) return [1, 2, 3, 4, 5, 0, total];
    if (cur >= total - 3) return [1, 0, total - 4, total - 3, total - 2, total - 1, total];
    return [1, 0, cur - 1, cur, cur + 1, 0, total];
  }

  function render() {
    if (!st) return;
    var m = st.per / STEP, N = Math.max(1, Math.ceil(st.count / STEP)), shownFrom = (st.start - 1) * STEP + 1, shown = items();
    var to = Math.min(st.count, shownFrom - 1 + shown);
    var cnt = st.count ? T.shown + ' <b>' + (shownFrom === 1 ? to : shownFrom + '–' + to) + '</b> ' + T.of + ' <b>' + st.count + '</b> ' + T.goods : '';
    var VN = Math.ceil(N / m), vcur = Math.ceil(st.end / m), vfirst = Math.ceil(st.start / m);
    // нижній блок
    var b = st.bottom; b.innerHTML = '';
    if (st.end < N) {
      var left = st.count - to, k = Math.min(st.per, left);
      var btn = el('button', 'tlp-more', T.more + ' ' + k + ' ' + T.goods + ' ↓'); btn.type = 'button';
      btn.onclick = function () {
        btn.disabled = true; btn.textContent = T.load;
        loadPages(st.end + 1, Math.min(N, st.end + m)).then(render, render);
      };
      b.appendChild(btn);
    }
    if (cnt) b.appendChild(el('div', 'tlp-cnt', cnt));
    if (VN > 1) {
      var pg = el('nav', 'tlp-pages'); pg.setAttribute('aria-label', 'pagination');
      var link = function (v, txt, cls) {
        var a = el('a', cls || '', txt); a.href = pageUrl((v - 1) * m + 1); return a;
      };
      pg.appendChild(vfirst > 1 ? link(vfirst - 1, '‹', '') : el('span', 'tlp-off', '‹'));
      pagesModel(vcur, VN).forEach(function (v) {
        if (!v) { pg.appendChild(el('span', 'tlp-dots', '…')); return; }
        pg.appendChild(v >= vfirst && v <= vcur ? el('span', 'is-act', String(v)) : link(v, String(v)));
      });
      pg.appendChild(vcur < VN ? link(vcur + 1, '›', '') : el('span', 'tlp-off', '›'));
      b.appendChild(pg);
    }
    // верхній рядок
    var t = st.top; t.innerHTML = '';
    if (cnt) t.appendChild(el('div', 'tlp-cnt', cnt));
    if (st.count > STEP) {
      var per = el('div', 'tlp-per', '<span>' + T.per + '</span>');
      OPTS.forEach(function (v) {
        var x = el('button', v === st.per ? 'is-act' : '', String(v)); x.type = 'button';
        x.onclick = function () { choosePer(v); };
        per.appendChild(x);
      });
      t.appendChild(per);
    }
  }

  function choosePer(v) {
    if (v === st.per) return;
    setPer(v);
    var m = v / STEP, start = Math.floor((st.start - 1) / m) * m + 1;
    if (start !== st.start) { location.href = pageUrl(start); return; }
    var N = Math.ceil(st.count / STEP), need = Math.min(N, start + m - 1);
    st.per = v;
    if (need > st.end) { render(); loadPages(st.end + 1, need).then(render, render); }
    else if (need < st.end) {
      var g = grid(), keep = v; while (g.children.length > keep) g.removeChild(g.lastElementChild);
      st.end = need; render();
    } else render();
  }

  function setup(count) {
    var pc = q("[data-catalog-view-block='pagination']") || q('.pagination-container'), g = grid();
    if (!g || g.getAttribute('data-tlp')) return;
    if (/page=all/.test(location.pathname)) return;
    g.setAttribute('data-tlp', '1');
    var top = el('div', 'tlp-top'), bottom = el('div', 'tlp');
    g.parentNode.insertBefore(top, g);
    if (pc) { pc.classList.add('tlp-hide'); pc.appendChild(bottom); } else g.parentNode.insertBefore(bottom, g.nextSibling);
    var P = curPage();
    st = { per: getPer(), start: P, end: P, count: count, top: top, bottom: bottom };
    render();
    var m = st.per / STEP, N = Math.ceil(count / STEP), need = Math.min(N, P + m - 1);
    if (need > P) loadPages(P + 1, need).then(render, render);
  }

  function boot(count) {
    if (!grid() || !window.sendAjax) return;
    (count != null ? Promise.resolve(+count) : getCount()).then(setup, function () {});
  }

  function start() {
    var s = el('style'); s.textContent = CSS; document.head.appendChild(s);
    var C = window.CatalogBuilder;
    if (C && C.events) {
      (C.events.onChange = C.events.onChange || []).push(function (o) {
        // фільтр / сортування замінили блоки — будуємо заново (крім рідного «показати ще», який ми ховаємо)
        setTimeout(function () {
          if (grid() && !grid().getAttribute('data-tlp')) {
            document.querySelectorAll('.tlp-top').forEach(function (e) { e.remove(); });
            boot(o && o.products_count);
          }
        }, 0);
      });
    }
    boot();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
