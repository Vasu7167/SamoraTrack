// Drop BP (24 Dec 2026): phone numbers that arrive, and pause that looks paused.
// Get phone: the cost first, then "Looking up the number..." while Apollo works; the number appears on the person
// when it arrives, without a reload. Find numbers for picked people, with the cost shown first. Pausing keeps what was
// waiting and asks once: keep it for the resume, or cancel it. Today shows paused work apart, and asks to update an
// old LinkedIn plugin.
(function () {
  'use strict';
  if (window._bpLoaded) return; window._bpLoaded = true;
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ORG = null; try { ORG = new URLSearchParams(location.search).get('org'); } catch (_e) { ORG = null; }
  function edge(action, body) { var b = Object.assign({}, body || {}); if (ORG) b.org_id = ORG; return window._sampEdge(action, b); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function dialog(h, o) { return window._bnDialog ? window._bnDialog(h, o) : Promise.resolve(null); }
  function btns(l) { return window._bnBtns ? window._bnBtns(l) : ''; }

  // ── BP3: once the rep has seen the cost (the Get phone card, or "Use up to N reveals?"), lookups go ahead ──
  var costOkDay = null;
  function today() { var d = new Date(Date.now() + 330 * 60000); return d.toISOString().slice(0, 10); }
  (function wrap() {
    if (typeof window._sampEdge !== 'function' || window._sampEdge._bp) return;
    var orig = window._sampEdge;
    var w = async function (action, body) {
      var b = body;
      if (action === 'panel_reveal_contact' && body && !body.peek && costOkDay === today()) b = Object.assign({}, body, { confirm_cost: true });
      var r = await orig.call(this, action, b);
      if (action === 'panel_reveal_contact' && r && r.phone_state === 'looking' && b && b.contact_id) watch(b.contact_id, r.name || '');
      return r;
    };
    ['_bn', '_bm', '_bmClear', '_bo'].forEach(function (k) { if (orig[k]) w[k] = orig[k]; });
    w._bp = true;
    window._sampEdge = w; try { _sampEdge = w; } catch (_e) {}
  })();
  if (typeof window.g19FillPhones === 'function' && !window.g19FillPhones._bp) {
    var oF = window.g19FillPhones;
    window.g19FillPhones = async function (btn) { if (btn && btn.getAttribute('data-sure') === '1') costOkDay = today(); return oF.apply(this, arguments); };
    window.g19FillPhones._bp = true; try { g19FillPhones = window.g19FillPhones; } catch (_e) {}
  }

  // ── BP2: the Get phone card says what Apollo costs, and the result says what really happened ──
  if (typeof window._g23Reveal === 'function' && !window._g23Reveal._bp) {
    var oR = window._g23Reveal;
    window._g23Reveal = async function () { costOkDay = today(); return oR.apply(this, arguments); };
    window._g23Reveal._bp = true; try { _g23Reveal = window._g23Reveal; } catch (_e) {}
  }
  if (typeof window._g23PhoneDone === 'function' && !window._g23PhoneDone._bp) {
    var oD = window._g23PhoneDone;
    window._g23PhoneDone = function (id, cid, d, first) {
      if (d && !(d.phones || []).length && (d.phone_state || d.note)) {
        var people = ((window._spPeople || {})[id] || {}).people || [];
        var p = people.find(function (x) { return x.id === cid; });
        if (d.phone_state === 'looking') { if (p) p.phone_looking = true; watch(cid, first, id); try { _spPaintPeople(id); } catch (_e) {} }
        toast(d.note || d.phone_line);
        return;
      }
      return oD.apply(this, arguments);
    };
    window._g23PhoneDone._bp = true; try { _g23PhoneDone = window._g23PhoneDone; } catch (_e) {}
  }
  // The Get phone card: Apollo's own words about cost, when Apollo is the one asked.
  var mo = new MutationObserver(function () {
    var m = document.getElementById('g23PhM'); if (!m || m._bp) return; m._bp = true;
    var line = window._bpCostLine; if (!line) return;
    var p = m.querySelector('p.sp-muted'); if (p) p.textContent = line;
  });
  try { mo.observe(document.body, { childList: true }); } catch (_e) {}
  if (typeof window.g23GetPhone === 'function' && !window.g23GetPhone._bp) {
    var oG = window.g23GetPhone;
    window.g23GetPhone = async function (id, cid) {
      window._bpCostLine = null;
      try { var pk = await window._sampEdge('panel_reveal_contact', { contact_id: cid, peek: true }); if (pk && pk.state && pk.state.cost_line && !(pk.state.providers || {}).lusha && !(pk.state.providers || {}).zoominfo) window._bpCostLine = pk.state.cost_line;
        if (pk && pk.phone_state === 'looking') { toast(pk.phone_line); watch(cid, '', id); return; } } catch (_e) {}
      return oG.apply(this, arguments);
    };
    window.g23GetPhone._bp = true; try { g23GetPhone = window.g23GetPhone; } catch (_e) {}
  }

  // ── Numbers that arrive: a light check every 20 seconds while any lookup is open ──
  var W = { keys: {}, timer: null };
  function watch(cid, name, campId) { if (!cid) return; W.keys[cid] = { name: name || '', camp: campId || null, at: Date.now() }; if (!W.timer) W.timer = setTimeout(poll, 20000); }
  async function poll() {
    W.timer = null;
    var keys = Object.keys(W.keys).filter(function (k) { return Date.now() - W.keys[k].at < 30 * 60000; });
    if (!keys.length) { W.keys = {}; return; }
    var r = await edge('bp_phone_status', { keys: keys }).catch(function () { return null; });
    var items = (r && r.items) || {};
    keys.forEach(function (k) {
      var it = items[k]; if (!it || it.state === 'looking') return;
      var w = W.keys[k]; delete W.keys[k];
      var first = String(it.name || w.name || 'them').split(' ')[0];
      if (it.state === 'found') {
        toast('Number found for ' + (it.name || first) + ': ' + it.phone + '.');
        Object.keys(window._spPeople || {}).forEach(function (cid) { var P = ((window._spPeople[cid] || {}).people || []).find(function (x) { return x.id === k; }); if (P) { P.phone = it.phone; P.phone_looking = false; try { _spPaintPeople(cid); } catch (_e) {} } });
      } else toast(it.line);
    });
    if (Object.keys(W.keys).length) W.timer = setTimeout(poll, 20000);
  }
  window._bpWatch = watch;

  // ── BP4: Find numbers for picked people, on a SAMpaign's People tab ──
  if (typeof window._blPeopleHtml === 'function' && !window._blPeopleHtml._bp) {
    var oH = window._blPeopleHtml;
    window._blPeopleHtml = function (id, s) {
      var h = oH.apply(this, arguments);
      var n = Object.keys(s.blSel || {}).filter(function (k) { return (s.blSel || {})[k]; }).length;
      return n ? h.replace('<button class="bd-btn q" type="button" data-blclear>', '<button class="bd-btn" type="button" data-bpnum>Find numbers</button><button class="bd-btn q" type="button" data-blclear>') : h;
    };
    window._blPeopleHtml._bp = true;
  }
  if (typeof window._blPeopleClick === 'function' && !window._blPeopleClick._bp) {
    var oC = window._blPeopleClick;
    window._blPeopleClick = async function (id, s, b, h) {
      if (!b.hasAttribute('data-bpnum')) return oC.apply(this, arguments);
      var ids = Object.keys(s.blSel || {}).filter(function (k) { return (s.blSel || {})[k]; });
      b.disabled = true;
      var pv = await h.call('bp_phones_bulk', { campaign_id: id, contact_ids: ids }).catch(function () { return null; });
      b.disabled = false;
      if (!pv || !pv.ok) { h.toast((pv && pv.error) || 'Could not check. Nothing was spent.', true); return; }
      var can = (pv.counts.ask || 0) + (pv.counts.free || 0);
      var k = await dialog('<h3>Find numbers for ' + pl(ids.length, 'person', 'people') + '?</h3><div class="sub">' + e(pv.line) + '</div>' + btns([['cancel', 'Not now', 'q'], ['go', can ? 'Find them' : 'Close', can ? 'go' : '']]), { label: 'Find numbers' });
      if (k !== 'go' || !can) return;
      var r = await h.call('bp_phones_bulk', { campaign_id: id, contact_ids: ids, confirm: true }).catch(function () { return null; });
      if (!r || !r.ok) { h.toast((r && r.error) || 'Nothing was looked up. Try again.', true); return; }
      h.toast(r.note);
      ids.forEach(function (cid) { watch(cid, '', id); });
      s.blSel = {}; h.render();
    };
    window._blPeopleClick._bp = true;
  }

  // ── BP8: pausing asks one question; resuming says what got fresh times ──
  if (typeof window.sampPause === 'function' && !window.sampPause._bp) {
    var oP = window.sampPause;
    window.sampPause = async function (id, pause) {
      var orig = window._sampEdge, got = null;
      var spy = async function (a, b) { var r = await orig.apply(this, arguments); if (a === 'pause_sampaign') got = r; return r; };
      ['_bn', '_bm', '_bmClear', '_bo', '_bp'].forEach(function (k) { if (orig[k]) spy[k] = orig[k]; });
      window._sampEdge = spy; try { _sampEdge = spy; } catch (_e) {}
      try { await oP.apply(this, arguments); } finally { window._sampEdge = orig; try { _sampEdge = orig; } catch (_e) {} }
      if (got && got.ok && pause && got.kept && got.kept.question) {
        var k = await dialog('<h3>Paused</h3><div class="sub">' + e(got.kept.question) + ' Nothing goes while it is paused.</div>' + btns([['drop', 'Cancel them', 'q'], ['keep', 'Keep them', 'go', true]]), { label: 'Paused' });
        if (k === 'drop') {
          var c = await edge('bp_pause_cancel', { campaign_id: id }).catch(function () { return null; });
          toast(c && c.ok ? c.note : (c && c.error) || 'Could not cancel them. They are kept.', !(c && c.ok));
        } else toast('Kept for when you resume.');
      }
      if (got && got.ok && !pause && got.note) toast(got.note);
    };
    window.sampPause._bp = true; try { sampPause = window.sampPause; } catch (_e) {}
  }

  // ── BP7, BP11: Today: paused work apart, and an old LinkedIn plugin ──
  var T = { at: 0, busy: false, p: null, k: null };
  function host() {
    var el = document.getElementById('todayBp'); if (el) return el;
    var ref = document.getElementById('todayBo') || document.getElementById('todayBn') || document.getElementById('todayBl') || document.getElementById('todaySamp');
    if (!ref || !ref.parentNode) return null;
    el = document.createElement('div'); el.id = 'todayBp'; el.style.margin = '0 0 14px';
    ref.parentNode.insertBefore(el, ref.id === 'todaySamp' ? ref : ref.nextSibling);
    return el;
  }
  function draw() {
    var el = host(); if (!el) return;
    var h = '';
    if (T.k && T.k.ok && T.k.old) h += '<section class="g-card blt" aria-label="Update the LinkedIn plugin"><h4>Update the LinkedIn plugin</h4><div class="blt-i"><span>' + e(T.k.line) + '</span></div>' +
      '<ol style="margin:6px 0 0 18px;padding:0;font-size:13px;line-height:1.6">' + (T.k.steps || []).map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ol></section>';
    if (T.p && T.p.ok && T.p.total) h += '<section class="g-card blt" aria-label="Paused with the SAMpaign"><h4>Paused with the SAMpaign: ' + T.p.total + '</h4>' +
      (T.p.items || []).map(function (x) { return '<div class="blt-i"><span>' + e(x.line) + '</span><button class="bd-btn q" type="button" data-bpopen="' + e(x.campaign_id) + '">Open</button></div>'; }).join('') + '</section>';
    el.innerHTML = h;
  }
  async function load(force) {
    if (T.busy || typeof window._sampEdge !== 'function') return;
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.token) return;
    if (!force && Date.now() - T.at < 3 * 60000) { draw(); return; }
    T.busy = true;
    var a = await Promise.all([edge('bp_paused', {}).catch(function () { return null; }), edge('bp_plugin_check', {}).catch(function () { return null; })]);
    T.busy = false; T.at = Date.now(); T.p = a[0]; T.k = a[1]; draw();
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-bpopen]'); if (!b) return;
    try { if (typeof switchTab === 'function') switchTab('sampaign'); } catch (_e) {}
    try { if (typeof openSampaignDetail === 'function') openSampaignDetail(b.getAttribute('data-bpopen'), 'overview'); } catch (_e) {}
  });
  (function wrapToday() {
    if (typeof renderToday !== 'function' || renderToday._bp) return;
    var orig = renderToday;
    renderToday = function () { var r = orig.apply(this, arguments); try { load(false); } catch (_e) {} return r; };
    renderToday._bp = true;
    setTimeout(function () { try { load(true); } catch (_e) {} }, 3400);
  })();
})();
