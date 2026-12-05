/* заповнення характеристик товарів: фон у вкладці адмінки */
window.__job = { done: 0, total: 0, err: [], diff: [], skip: [], run: true };
(async function () {
  const D = await (await fetch(window.__planUrl)).json();
  const PR = D.params, ids = Object.keys(D.plan); __job.total = ids.length;
  const RX = new RegExp('^names\\[(' + PR.join('|') + ')\\]');
  async function ser(id) {
    const t = await (await fetch('/adminLegacy/edit.php?id=' + id + '&handler=457&checkcode=yamete_kudasai')).text();
    const d = new DOMParser().parseFromString(t, 'text/html'); const f = d.forms.editDoc;
    if (!f) return [null, []];
    return [f, [...new FormData(f).entries()].filter(([k, v]) => typeof v == 'string').map(([k, v]) => k + '=' + v)];
  }
  for (let i = (window.__from || 0); i < ids.length; i++) {
    if (!__job.run) break;
    const id = ids[i], vals = D.plan[id];
    try {
      const [f, before] = await ser(id);
      if (!f) { __job.err.push(id + ':noform'); continue; }
      const names = new Set([...f.elements].map(e => e.name));
      const miss = PR.filter(p => !names.has('names[' + p + '][]'));
      if (miss.length) { __job.err.push(id + ':miss ' + miss.join(',')); continue; }
      const fd = new FormData(f);
      for (const [k, v] of [...fd.entries()]) if (v instanceof File && !v.size) fd.delete(k);
      for (const p of PR) { fd.delete('names[' + p + '][]'); fd.append('names[' + p + '][]', '0'); for (const x of (vals[p] || [])) fd.append('names[' + p + '][]', String(x)); }
      const r = await fetch('/adminLegacy/save.php', { method: 'POST', body: fd });
      if (r.status != 200) { __job.err.push(id + ':st' + r.status); continue; }
      const [f2, after] = await ser(id);
      const b = before.filter(s => !RX.test(s)), c = after.filter(s => !RX.test(s));
      const df = [...b.filter(x => !c.includes(x)).map(x => '-' + x.slice(0, 80)), ...c.filter(x => !b.includes(x)).map(x => '+' + x.slice(0, 80))];
      if (df.length) __job.diff.push([id, df.slice(0, 6)]);
      const got = after.filter(s => RX.test(s) && !s.endsWith('=0')).length, want = PR.reduce((n, p) => n + (vals[p] || []).length, 0);
      if (got != want) __job.err.push(id + ':count ' + got + '/' + want);
    } catch (e) { __job.err.push(id + ':' + e.message); }
    __job.done = i + 1;
  }
  __job.finished = true;
})();
