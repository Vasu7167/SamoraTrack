// Drop BL (18 Dec 2026): People in a SAMpaign, and a Today reminder.
// People: everyone in the SAMpaign in one list, one state each, in the rep's
// words. Tick, approve, set aside or bring back many at once; opening a
// person goes to their account. Today: one line per SAMpaign when people are
// waiting for the rep's decision, at most twice a week, with Review, Remind me
// in 3 days, and Discard these (which says what it does first).
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ORG = null; try { ORG = new URLSearchParams(location.search).get('org'); } catch (_e) { ORG = null; }
  function edge(action, body) { var b = Object.assign({}, body || {}); if (ORG) b.org_id = ORG; return _sampEdge(action, b); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }

  (function css() {
    if (document.getElementById('blCss')) return;
    var st = document.createElement('style'); st.id = 'blCss';
    st.textContent =
      '.bd-gone{font-size:12px;color:var(--text2);margin-top:2px}' +
      '.blp-f{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}.blp-f button{all:unset;cursor:pointer;font-size:12.5px;font-weight:650;padding:5px 11px;border-radius:99px;border:1px solid var(--border);color:var(--text2)}.blp-f button.on{background:var(--text);color:var(--bg,#fff);border-color:var(--text)}.blp-f button span{opacity:.7;margin-left:4px}' +
      '.blp-r{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:4px 12px;align-items:start;padding:11px 12px;border:1px solid var(--border);border-radius:12px;margin-bottom:6px}.blp-r input{margin-top:3px}' +
      '.blp-r .n b{font-size:14px}.blp-r .n small{color:var(--text2);margin-left:6px;font-size:12.5px}.blp-r .y{font-size:12.5px;color:var(--text2);margin-top:2px}' +
      '.blp-st{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;white-space:nowrap;background:rgba(127,127,127,.12)}.blp-st.waiting{background:rgba(200,150,30,.16);color:#8a5d00}.blp-st.approved,.blp-st.sent{background:rgba(46,125,50,.12);color:#2E7D32}.blp-st.replied{background:rgba(122,36,84,.12);color:#7A2454}.blp-st.discarded{opacity:.6}' +
      '.blp-o{all:unset;cursor:pointer;font-size:12px;font-weight:650;color:var(--text2);margin-top:4px;display:inline-block}.blp-o:hover{color:var(--text)}' +
      '.blp-bar{position:sticky;bottom:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--border);box-shadow:0 6px 24px rgba(0,0,0,.12);margin-top:10px}.blp-bar .t{flex:1 1 160px;font-size:13px;font-weight:650}' +
      '.blt{padding:14px 16px}.blt h4{margin:0 0 6px;font-size:13px;letter-spacing:.02em;text-transform:uppercase;color:var(--text2)}.blt-i{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--border)}.blt-i:first-of-type{border-top:0}.blt-i span{flex:1 1 220px;font-size:14px;font-weight:600}.blt-i button{font-size:12.5px}';
    document.head.appendChild(st);
  })();

  // ── People ────────────────────────────────────────────────────────────────
  var F = [['all', 'All'], ['waiting', 'Waiting for you'], ['not_picked', 'Not picked'], ['preparing', 'Being prepared'], ['approved', 'Approved'], ['sent', 'Sent'], ['replied', 'Replied'], ['held', 'Held'], ['discarded', 'Not for this SAMpaign']];
  window._blPeopleLoad = function (id, s, call, done) {
    call('bd_people', { campaign_id: id }).then(function (x) { s.people = x || { ok: false }; done(); }).catch(function () { s.people = { ok: false }; done(); });
  };
  window._blPeopleHtml = function (id, s) {
    var x = s.people;
    if (!x) return '<div class="bd-skel"></div><div class="bd-skel"></div>';
    if (!x.ok) return '<div class="bd-none">' + e(x.error || 'Could not load the people. Try again in a minute.') + '</div>';
    var f = s.blF || 'all', sel = s.blSel = s.blSel || {}, all = x.people || [];
    var shown = f === 'all' ? all.filter(function (p) { return p.state !== 'discarded'; }) : all.filter(function (p) { return p.state === f; });
    var cnt = x.counts || {};
    var chips = F.filter(function (t) { return t[0] === 'all' || cnt[t[0]]; }).map(function (t) {
      var n = t[0] === 'all' ? all.filter(function (p) { return p.state !== 'discarded'; }).length : cnt[t[0]];
      return '<button type="button" data-blf="' + t[0] + '" class="' + (f === t[0] ? 'on' : '') + '">' + e(t[1]) + '<span>' + n + '</span></button>';
    }).join('');
    var rows = shown.map(function (p) {
      return '<div class="blp-r"><input type="checkbox" data-blsel="' + e(p.contact_id) + '"' + (sel[p.contact_id] ? ' checked' : '') + ' aria-label="Pick ' + e(p.name) + '">' +
        '<div><div class="n"><b>' + e(p.name) + '</b><small>' + e([p.title, p.account].filter(Boolean).join(' · ')) + '</small></div>' +
        (p.why ? '<div class="y">' + e(p.why) + '</div>' : '') +
        (p.gone_line && p.gone_line !== p.why ? '<div class="bd-gone">' + e(p.gone_line) + '</div>' : '') +
        (p.account_id ? '<button type="button" class="blp-o" data-blopen="' + e(p.account_id) + '">Open ' + e(p.account || 'the account') + '</button>' : '') + '</div>' +
        '<span class="blp-st ' + e(p.state) + '">' + e(p.label) + '</span></div>';
    }).join('');
    var picked = Object.keys(sel).filter(function (k) { return sel[k]; });
    var pickedP = all.filter(function (p) { return sel[p.contact_id]; });
    var anyDisc = pickedP.some(function (p) { return p.state === 'discarded'; }), anyLive = pickedP.some(function (p) { return p.state !== 'discarded'; });
    var bar = picked.length ? '<div class="blp-bar"><span class="t">' + (picked.length === 1 ? '1 person picked' : picked.length + ' people picked') + '</span>' +
      (anyLive ? '<button class="bd-btn" type="button" data-bldo="tick">Tick</button>' : '') +
      (anyLive && x.can_approve ? '<button class="bd-btn go" type="button" data-bldo="approve">Approve their accounts</button>' : '') +
      (anyLive ? '<button class="bd-btn q" type="button" data-bldo="untick">Untick</button><button class="bd-btn no" type="button" data-bldo="discard">Not for this SAMpaign</button>' : '') +
      (anyDisc ? '<button class="bd-btn" type="button" data-bldo="restore">Bring back</button>' : '') +
      '<button class="bd-btn q" type="button" data-blclear>Clear</button></div>' : '';
    var pickAll = shown.length ? '<div class="bd-mini" style="margin:0 0 8px"><button class="bd-btn q" type="button" data-blall>Pick all ' + shown.length + ' shown</button></div>' : '';
    return '<div data-blp><div class="bd-line" style="font-size:14px">' + e(x.line) + '</div><div class="blp-f">' + chips + '</div>' + pickAll +
      (rows || '<div class="bd-none">Nobody here.</div>') + bar + '</div>';
  };
  var W = { tick: 'Tick', untick: 'Untick', approve: 'Approve', discard: 'Set aside', restore: 'Bring back' };
  window._blPeopleClick = async function (id, s, b, h) {
    var x = s.people || {}, sel = s.blSel = s.blSel || {};
    var f = b.getAttribute('data-blf'); if (f) { s.blF = f; h.render(); return; }
    var c = b.getAttribute('data-blsel'); if (c) { sel[c] = !!b.checked; h.render(); return; }
    if (b.hasAttribute('data-blclear')) { s.blSel = {}; h.render(); return; }
    if (b.hasAttribute('data-blall')) {
      var fl = s.blF || 'all';
      (x.people || []).filter(function (p) { return fl === 'all' ? p.state !== 'discarded' : p.state === fl; }).forEach(function (p) { sel[p.contact_id] = true; });
      h.render(); return;
    }
    var aid = b.getAttribute('data-blopen'); if (aid) { b.disabled = true; await h.open(aid); return; }
    var d = b.getAttribute('data-bldo');
    if (d) {
      var ids = Object.keys(sel).filter(function (k) { return sel[k]; });
      var pick = (x.people || []).filter(function (p) { return sel[p.contact_id]; });
      ids = pick.filter(function (p) { return d === 'restore' ? p.state === 'discarded' : p.state !== 'discarded'; }).map(function (p) { return p.contact_id; });
      if (!ids.length) return;
      b.disabled = true;
      var r = await h.call('bd_people_do', { campaign_id: id, do: d, contact_ids: ids }).catch(function () { return null; });
      b.disabled = false;
      if (!r || !r.ok) { h.toast((r && r.error) || (W[d] || 'That') + ' did not work. Try again.', true); return; }
      if (r.note) h.toast(r.note);
      s.people = r; s.blSel = {}; h.render();
    }
  };

  // ── Today: who is waiting for the rep's decision ────────────────────────────
  var T = { data: null, at: 0, busy: false, confirm: {} };
  function host() {
    var el = document.getElementById('todayBl'); if (el) return el;
    // At the top of Today, under the brief, so it is seen first on a phone too.
    var top = document.getElementById('g24Brief'), ref = document.getElementById('todaySamp');
    el = document.createElement('div'); el.id = 'todayBl'; el.style.margin = '0 0 14px';
    if (top && top.parentNode) top.parentNode.insertBefore(el, top.nextSibling);
    else if (ref && ref.parentNode) ref.parentNode.insertBefore(el, ref);
    else return null;
    return el;
  }
  function draw() {
    var el = host(); if (!el) return;
    var items = (T.data && T.data.items) || [];
    if (!items.length) { el.innerHTML = ''; return; }
    el.innerHTML = '<section class="g-card blt" aria-label="Waiting for your decision"><h4>Waiting for your decision</h4>' + items.map(function (it) {
      var c = T.confirm[it.campaign_id];
      return '<div class="blt-i" data-bltid="' + e(it.campaign_id) + '"><span>' + e(c ? c : it.line) + '</span>' +
        (c ? '<button class="bd-btn no" type="button" data-blt="discard2">Yes, set them aside</button><button class="bd-btn q" type="button" data-blt="keep">Keep them</button>'
          : '<button class="bd-btn go" type="button" data-blt="review">Review</button><button class="bd-btn q" type="button" data-blt="remind">Remind me in 3 days</button><button class="bd-btn q" type="button" data-blt="discard">Discard these</button>') + '</div>';
    }).join('') + '</section>';
  }
  async function loadToday(force) {
    if (typeof _sampEdge !== 'function' || T.busy) return;
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.token) return;
    try { if (typeof viewDate !== 'undefined' && viewDate && typeof todayKey === 'function' && viewDate !== todayKey()) { var h0 = host(); if (h0) h0.innerHTML = ''; return; } } catch (_e) {}
    if (!force && Date.now() - T.at < 5 * 60000) { draw(); return; }
    T.busy = true;
    try { var d = await edge('bd_today', {}); if (d && d.ok) { T.data = d; T.at = Date.now(); } } catch (_e) {}
    T.busy = false;
    draw();
  }
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-blt]'); if (!b) return;
    var row = b.closest('[data-bltid]'); if (!row) return;
    var cid = row.getAttribute('data-bltid'), k = b.getAttribute('data-blt');
    if (k === 'review') {
      try { if (typeof switchTab === 'function') switchTab('sampaign'); } catch (_e) {}
      if (typeof window.bdOpenPeople === 'function') { window.bdOpenPeople(cid); return; }
      try { if (typeof openSampaignDetail === 'function') openSampaignDetail(cid); } catch (_e) {}
      return;
    }
    if (k === 'keep') { delete T.confirm[cid]; draw(); return; }
    b.disabled = true;
    var body = { campaign_id: cid, do: k === 'remind' ? 'remind' : 'discard' };
    if (k === 'discard2') body.confirm = true;
    var r = await edge('bd_today_do', body).catch(function () { return null; });
    b.disabled = false;
    if (!r || !r.ok) { toast((r && r.error) || 'That did not work. Try again.', true); return; }
    if (k === 'discard' && r.preview) { T.confirm[cid] = r.note; draw(); return; }
    delete T.confirm[cid];
    if (r.note) toast(r.note);
    if (T.data) T.data.items = (T.data.items || []).filter(function (it) { return it.campaign_id !== cid; });
    draw();
  });

  // ── Drop BL P1: one tab bar on both pages of a one-review SAMpaign ──────────────
  (function tabs() {
    if (typeof _renderSampTabs !== 'function' || _renderSampTabs._bl) return;
    var orig = _renderSampTabs;
    _renderSampTabs = function (id) {
      var on = typeof window.bdIsOn === 'function' && window.bdIsOn(id);
      if (!on) return orig.apply(this, arguments);
      var el = document.getElementById('sampTabs_' + id); if (!el) return;
      var o = (window._sampOv || {})[id];
      var nDraft = o && o.ok ? (o.waves || []).reduce(function (a, w) { return a + (w.draft || 0); }, 0) : 0;
      var nRep = o && o.ok ? (o.replies || []).filter(function (r) { return r.status === 'replied' || r.status === 'opted_out'; }).length : 0;
      el.innerHTML = (window._bdTabs || []).map(function (t) {
        var cur = window._sampTab === t[0];
        var badge = t[0] === 'sequence' && nDraft ? '<small class="hot">' + nDraft + ' to review</small>' : t[0] === 'replies' && nRep ? '<small>' + nRep + '</small>' : '';
        var act = t[0] === 'accounts' || t[0] === 'people' || t[0] === 'outbox' ? 'bdOpenTab(\'' + e(id) + '\',\'' + t[0] + '\')' : 'setSampTab(\'' + e(id) + '\',\'' + t[0] + '\')';
        return '<button type="button" role="tab" aria-selected="' + cur + '" class="' + (cur ? 'on' : '') + '" onclick="' + act + '">' + e(t[1]) + badge + '</button>';
      }).join('');
    };
    _renderSampTabs._bl = true;
  })();
  (function wrap() {
    if (typeof renderToday !== 'function' || renderToday._bl) return;
    var orig = renderToday;
    renderToday = function () { var r = orig.apply(this, arguments); try { loadToday(false); } catch (_e) {} return r; };
    renderToday._bl = true;
    setTimeout(function () { try { loadToday(true); } catch (_e) {} }, 2500);
  })();
})();
