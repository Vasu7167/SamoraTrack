// Drop AV (3 Dec 2026): addresses for people found without one, mostly in
// Latin America (C8). The owner fills them with guesses learned from the
// addresses that worked, each marked as a guess for the send check.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  (function css() {
    if (document.getElementById('avCss')) return;
    var st = document.createElement('style'); st.id = 'avCss';
    st.textContent = '.av-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;font-size:12.5px;color:var(--text2)}.av-line button{all:unset;cursor:pointer;font-weight:650;color:var(--c-accent-text,#8A6408);padding:3px 8px;border-radius:8px}.av-line button:hover{background:rgba(184,134,11,.1)}.av-line button:focus-visible{outline:2px solid var(--c-accent,#B8860B)}' +
      '.av-g{display:grid;gap:6px;margin:10px 0}.av-g div{display:flex;gap:10px;flex-wrap:wrap;font-size:13px;padding:8px 10px;border-radius:10px;border:1px solid var(--border)}.av-g b{min-width:160px}.av-g code{font-size:12.5px}.av-g small{flex-basis:100%;color:var(--text3)}';
    document.head.appendChild(st);
  })();
  var G = {};
  async function load(id) { var d = await call('av_email_guess', { campaign_id: id }); G[id] = d && d.ok ? d : { count: 0 }; try { _spRenderHeader(id); } catch (_e) {} }
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._av) {
    var orig = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = orig.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var o = (window._sampOv || {})[id];
        if (!(o && o.ok && o.campaign && o.campaign.is_owner)) return r;
        var d = G[id];
        if (!d) { if (!G['_l' + id]) { G['_l' + id] = 1; load(id); } return r; }
        if (!d.count) return r;
        var x = document.createElement('div'); x.className = 'av-line';
        x.innerHTML = '<span>' + e(d.count + (d.count === 1 ? ' person has' : ' people have') + ' no email address.') + '</span><button type="button" onclick="avGuess(\'' + e(id) + '\')">Fill them with marked guesses</button>';
        var sub = el.querySelector('.sp-sub'); if (sub) sub.parentNode.insertBefore(x, sub.nextSibling); else el.appendChild(x);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._av = true;
  }
  window.avGuess = function (id) {
    var d = G[id]; if (!d || !d.guesses) return;
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = 'avDw';
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="Missing addresses" style="width:min(680px,100%)"><button class="at-x" type="button" aria-label="Close">&times;</button>' +
      '<header class="at-hd"><div class="at-k">Addresses</div><h2 class="at-t">Fill the missing addresses</h2><div class="at-v" style="font-size:14px">' + e(d.note) + '</div></header>' +
      '<div class="av-g">' + d.guesses.map(function (g) { return '<div><b>' + e(g.name) + '</b>' + (g.email ? '<code>' + e(g.email) + '</code>' : '<span>No guess</span>') + '<small>' + e(g.why) + '</small></div>'; }).join('') + '</div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end"><button class="g-btn" type="button" data-x>Cancel</button><button class="g-btn sp-gold" type="button" id="avGo"' + (d.count ? '' : ' disabled') + '>Fill ' + d.count + '</button></div></div>';
    document.body.appendChild(dw);
    dw.addEventListener('click', function (ev) { if (ev.target === dw || ev.target.closest('[data-x]') || ev.target.closest('.at-x')) dw.remove(); });
    document.getElementById('avGo').onclick = async function () {
      this.disabled = true;
      var r = await call('av_email_guess', { campaign_id: id, confirm: true });
      if (!r || !r.ok) { this.disabled = false; toast((r && r.error) || 'Could not fill them.', true); return; }
      dw.remove(); toast(r.note); delete G[id]; delete G['_l' + id];
      try { openSampaignDetail(id, 'people'); } catch (_e) {}
    };
  };
})();
