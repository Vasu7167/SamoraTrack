// Drop AS (3 Dec 2026): a SAMpaign that recruits partners (dealers,
// distributors, integrators) says so in its header, and its owner can switch
// it. SAM writes to a partner's business, never pitches them as buyers.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  (function css() {
    if (document.getElementById('asCss')) return;
    var st = document.createElement('style'); st.id = 'asCss';
    st.textContent = '.as-line{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:6px;font-size:12.5px;color:var(--text2)}' +
      '.as-chip{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:650;padding:2px 9px;border-radius:99px;background:rgba(122,36,84,.12);color:#7A2454}' +
      '.as-line button{all:unset;cursor:pointer;font-weight:650;color:var(--c-accent-text,#8A6408);padding:2px 4px;border-radius:6px}.as-line button:focus-visible{outline:2px solid var(--c-accent,#B8860B)}';
    document.head.appendChild(st);
  })();
  var P = {};
  async function load(id) { var d = await call('sampaign_partner_get', { campaign_id: id }); if (d && d.ok) { P[id] = d; try { _spRenderHeader(id); } catch (_e) {} } }
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._as) {
    var orig = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = orig.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var d = P[id];
        if (!d) { if (!P['_l' + id]) { P['_l' + id] = 1; load(id); } return r; }
        if (!d.partner && !d.product) return r;
        var o = (window._sampOv || {})[id], owner = !!(o && o.ok && o.campaign && o.campaign.is_owner);
        var x = document.createElement('div'); x.className = 'as-line';
        x.innerHTML = d.partner
          ? '<span class="as-chip">Recruits partners</span><span>' + (d.set === 'goal' ? 'From its goal. ' : '') + 'SAM writes to their business: margin, territory, training, the brands they carry.</span>' + (owner ? '<button type="button" onclick="asSet(\'' + e(id) + '\',false)">Write to customers instead</button>' : '')
          : (owner ? '<span>Writes to customers.</span><button type="button" onclick="asSet(\'' + e(id) + '\',true)">Recruit partners instead</button>' : '');
        if (!x.innerHTML) return r;
        var sub = el.querySelector('.sp-sub'); if (sub) sub.parentNode.insertBefore(x, sub.nextSibling);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._as = true;
  }
  window.asSet = async function (id, on) {
    var d = await call('sampaign_partner_set', { campaign_id: id, on: on });
    if (!d.ok) { toast(d.error || 'Could not change it.', true); return; }
    toast(d.note || 'Saved.'); delete P['_l' + id]; delete P[id]; load(id);
  };
})();
