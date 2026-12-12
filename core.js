/* Gourdes² — fonctions pures partagées entre l'application et les tests Node.
   Aucune dépendance, aucun accès au DOM : ce fichier peut être chargé tel quel
   dans le navigateur (avant app.js) ou via require() dans les tests. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  else for (const k of Object.keys(api)) root[k] = api[k];
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DENOMS = [1000, 500, 250, 100, 50, 25, 10, 5];

  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
  const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
  const shiftMonth = (m, n) => { const [y, mo] = m.split('-').map(Number); const d = new Date(y, mo - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const monthShort = k => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('fr-FR', { month: 'short' }).replace('.', ''); };
  const monthLong = k => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); };
  const dim = k => { const [y, m] = k.split('-').map(Number); return new Date(y, m, 0).getDate(); };

  /* Valide une vraie date calendaire (et pas seulement le format AAAA-MM-JJ). */
  const okDate = d => {
    if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return '';
    const [y, m, day] = d.split('-').map(Number);
    const dt = new Date(0); dt.setFullYear(y, m - 1, day);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === day ? d : '';
  };

  const median = a => { const s = a.slice().sort((x, y) => x - y); const h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  const breakdown = n => {
    const out = []; let r = n;
    for (const d of DENOMS) { const c = Math.floor(r / d); if (c) { out.push(c + '×' + d); r -= c * d; } }
    return { parts: out, rest: r };
  };

  /* Sérialisation stable : deux appareils avec le même contenu produisent la même chaîne. */
  const canon = p => {
    const sortObj = o => Object.fromEntries(Object.entries(o || {}).sort((a, b) => a[0].localeCompare(b[0])));
    return JSON.stringify({
      tx: p.tx.slice().sort((a, b) => a.id.localeCompare(b.id)),
      deleted: sortObj(p.deleted), goal: p.goal || 0, cap: p.cap || 0,
      budgets: sortObj(p.budgets), settingsAt: p.settingsAt || 0
    });
  };

  return { DENOMS, pad, esc, iso, addDays, daysBetween, shiftMonth, monthShort, monthLong, dim, okDate, median, uid, breakdown, canon };
});
