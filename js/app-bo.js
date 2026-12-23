// Drop BO (24 Dec 2026): no repeat of 23 Dec.
// Today: when LinkedIn stopped for the day, why, how many went and wait, and Try again; a plan that does
// not match is asked once (Switch or Keep). People: "55 picked. 42 written. 13 not written." with the
// reasons and one button to write them; a tick that did not save says so. A setting that did not save is
// named. Inbox test from the People tab. Heavy screens the app re-asks on its own answer from their last copy.
(function () {
  'use strict';
  if (window._boLoaded) return; window._boLoaded = true;
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ORG = null; try { ORG = new URLSearchParams(location.search).get('org'); } catch (_e) { ORG = null; }
  function edge(action, body) { var b = Object.assign({}, body || {}); if (ORG) b.org_id = ORG; return window._sampEdge(action, b); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function dialog(h, o) { return window._bnDialog ? window._bnDialog(h, o) : Promise.resolve(null); }
  function btns(l) { return window._bnBtns ? window._bnBtns(l) : ''; }

  (function css() {
    if (document.getElementById('boCss')) return;
    var st = document.createElement('style'); st.id = 'boCss';
    st.textContent =
      '.bo-hd{border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:13px;line-height:1.5}' +
      '.bo-hd .l{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}.bo-hd .l b{font-size:14px}' +
      '.bo-hd ul{margin:8px 0 0;padding:0 0 0 18px;max-height:220px;overflow:auto}.bo-hd li{margin:2px 0;color:var(--text2)}.bo-hd li b{color:var(--text);font-weight:650}' +
      '.bo-in{font:inherit;font-size:13px;padding:7px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg,#fff);color:var(--text);width:100%;box-sizing:border-box;margin:3px 0}' +
      '.bo-res{width:100%;border-collapse:collapse;font-size:12.5px}.bo-res td,.bo-res th{padding:6px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}' +
      '.bo-res .mk{display:flex;flex-wrap:wrap;gap:4px}.bo-res .mk button{all:unset;cursor:pointer;font-size:11.5px;font-weight:650;padding:3px 8px;border-radius:99px;border:1px solid var(--border);color:var(--text2)}' +
      '.bo-res .mk button.on{background:#B8860B;border-color:#B8860B;color:#fff}' +
      '@media (max-width:640px){.bo-hd .l{flex-direction:column;align-items:flex-start}}';
    document.head.appendChild(st);
  })();

  // ── BO16: the app's own refreshes may be answered from the server's last copy; a click never is ──
  // ── BO5, BO17: a setting that did not save is named ──
  var lastUser = 0;
  ['pointerdown', 'keydown'].forEach(function (t) { document.addEventListener(t, function () { lastUser = Date.now(); }, true); });
  var HEAVY = { bd_panel: 1, bb_panel: 1, panel_my_day: 1, get_sampaign_tasks: 1 };
  (function wrap() {
    if (typeof window._sampEdge !== 'function' || window._sampEdge._bo) return;
    var orig = window._sampEdge;
    var w = async function (action, body) {
      var b = body;
      if (HEAVY[action] && Date.now() - lastUser > 1500 && !(body && (body.set || body.confirm || body.do || body.force))) b = Object.assign({}, body || {}, { cache_ok: true });
      var r = await orig.call(this, action, b);
      if (action === 'set_linkedin_settings' && r && Array.isArray(r.failed) && r.failed.length) setTimeout(function () { toast(r.note || ('Not saved: ' + r.failed.map(function (x) { return x.label; }).join(', ')), true); }, 300);
      return r;
    };
    ['_bn', '_bm', '_bmClear'].forEach(function (k) { if (orig[k]) w[k] = orig[k]; });
    w._bo = true;
    window._sampEdge = w; try { _sampEdge = w; } catch (_e) {}
  })();

  // ── BO4, BO6: Today's LinkedIn card ──
  var TL = { at: 0, busy: false, d: null };
  function host() {
    var el = document.getElementById('todayBo'); if (el) return el;
    var ref = document.getElementById('todayBn') || document.getElementById('todayBl') || document.getElementById('g24Brief') || document.getElementById('todaySamp');
    if (!ref || !ref.parentNode) return null;
    el = document.createElement('div'); el.id = 'todayBo'; el.style.margin = '0 0 14px';
    ref.parentNode.insertBefore(el, ref.id === 'todaySamp' ? ref : ref.nextSibling);
    return el;
  }
  function draw() {
    var el = host(); if (!el) return;
    var d = TL.d, h = '';
    if (d && d.ok && d.stopped) h += '<div class="blt-i"><span><b>' + e(d.stopped) + '</b> ' + e(String(d.line || '').replace(d.stopped, '').trim()) + '</span><button class="bd-btn go" type="button" data-bo="retry">Try again</button></div>';
    if (d && d.ok && d.plan) h += '<div class="blt-i"><span>' + e(d.plan.line) + '</span><button class="bd-btn go" type="button" data-bo="switch">Switch to ' + e(d.plan.detected_label) + '</button><button class="bd-btn q" type="button" data-bo="keep">Keep ' + e(d.plan.current_label) + '</button></div>';
    el.innerHTML = h ? '<section class="g-card blt" aria-label="LinkedIn"><h4>LinkedIn</h4>' + h + '</section>' : '';
  }
  async function load(force) {
    if (TL.busy || typeof window._sampEdge !== 'function') return;
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.token) return;
    if (!force && Date.now() - TL.at < 2 * 60000) { draw(); return; }
    TL.busy = true;
    var d = await edge('bo_li_today', {}).catch(function () { return null; });
    TL.busy = false; TL.at = Date.now(); if (d && d.ok) TL.d = d; draw();
  }
  window._boTodayLoad = load;
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-bo]'); if (!b || !b.closest('#todayBo')) return;
    var k = b.getAttribute('data-bo'), d = TL.d || {}, r = null;
    b.disabled = true;
    if (k === 'retry') r = await edge('bo_li_retry', {}).catch(function () { return null; });
    if (k === 'keep') r = await edge('bo_plan_keep', {}).catch(function () { return null; });
    if (k === 'switch' && d.plan) r = await edge('bn_li_plan_confirm', { plan: d.plan.detected, which: 'detected' }).catch(function () { return null; });
    b.disabled = false;
    if (!r || !r.ok) { toast((r && r.error) || 'That did not work. Nothing changed.', true); return; }
    toast(r.note || 'Done.');
    load(true);
  });
  (function wrapToday() {
    if (typeof renderToday !== 'function' || renderToday._bo) return;
    var orig = renderToday;
    renderToday = function () { var r = orig.apply(this, arguments); try { load(false); } catch (_e) {} return r; };
    renderToday._bo = true;
    setTimeout(function () { try { load(true); } catch (_e) {} }, 3200);
  })();

  // ── BO14, BO15: People: picked, written, not written, and the button to write them ──
  function uwHtml(s) {
    var u = s.boUw;
    if (!u || !u.ok || !u.picked) return '';
    var n = u.not_written || 0, open = s.boUwOpen;
    var canN = (u.people || []).filter(function (p) { return p.can_write; }).length;
    return '<div class="bo-hd" data-bohd><div class="l"><span><b>' + e(u.line) + '</b></span><span style="display:flex;gap:6px;flex-wrap:wrap">' +
      (n ? '<button class="bn-lnk" type="button" data-boh="why">' + (open ? 'Hide why' : 'Why') + '</button>' : '') +
      (canN ? '<button class="bd-btn go" type="button" data-boh="write">Write the ' + canN + '</button>' : '') +
      '<button class="bd-btn q" type="button" data-boh="inbox">Inbox test</button></span></div>' +
      (n && open ? '<ul>' + (u.people || []).slice(0, 200).map(function (p) { return '<li><b>' + e(p.name) + '</b>' + (p.account ? ' at ' + e(p.account) : '') + ': ' + e(p.reason) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
  }
  function loadUw(id, s, then) { edge('bo_unwritten', { campaign_id: id }).then(function (u) { s.boUw = u; then && then(); }).catch(function () { then && then(); }); }
  if (typeof window._blPeopleLoad === 'function' && !window._blPeopleLoad._bo) {
    var oL = window._blPeopleLoad;
    // People draws as soon as its list arrives; the picked and written line joins it when it is ready.
    window._blPeopleLoad = function (id, s, call, done) { loadUw(id, s, function () { if (s.people) done(); }); return oL.call(this, id, s, call, done); };
    window._blPeopleLoad._bo = true;
  }
  if (typeof window._blPeopleHtml === 'function' && !window._blPeopleHtml._bo) {
    var oH = window._blPeopleHtml;
    window._blPeopleHtml = function (id, s) { var h = oH.apply(this, arguments); var top = uwHtml(s); return top ? h.replace('<div data-blp>', '<div data-blp>' + top) : h; };
    window._blPeopleHtml._bo = true;
  }
  if (typeof window._blPeopleClick === 'function' && !window._blPeopleClick._bo) {
    var oC = window._blPeopleClick;
    window._blPeopleClick = async function (id, s, b, h) {
      var k = b.getAttribute('data-boh');
      if (k === 'why') { s.boUwOpen = !s.boUwOpen; h.render(); return; }
      if (k === 'inbox') { inboxTest(id); return; }
      if (k === 'write') {
        b.disabled = true;
        var r = await h.call('bo_write_unwritten', { campaign_id: id }).catch(function () { return null; });
        b.disabled = false;
        if (!r || !r.ok) { h.toast((r && r.error) || 'Writing did not start. Nothing changed. Try again.', true); return; }
        h.toast(r.note); loadUw(id, s, h.render); return;
      }
      var d = b.getAttribute('data-bldo');
      var before = d === 'tick' ? Object.keys(s.blSel || {}).filter(function (x) { return (s.blSel || {})[x]; }).length : 0;
      await oC.apply(this, arguments);
      if (d) loadUw(id, s, function () {
        h.render();
        // A tick that saved but did not start writing: offer it, with the number.
        var u = s.boUw;
        if (d === 'tick' && before && u && u.ok) {
          var canN = (u.people || []).filter(function (p) { return p.can_write; }).length;
          if (canN) setTimeout(function () { toast('Added ' + pl(before, 'person', 'people') + '. Press "Write the ' + canN + '" above to have SAM write their emails.'); }, 900);
        }
      });
    };
    window._blPeopleClick._bo = true;
  }

  // ── BO18: inbox test, from the SAMpaign's People tab ──
  async function inboxTest(cid) {
    var cfg = await edge('bo_inbox_cfg', {}).catch(function () { return null; });
    if (!cfg || !cfg.ok) { toast((cfg && cfg.error) || 'Could not open the inbox test.', true); return; }
    var addr = (cfg.addresses || []).slice();
    var k = await dialog('<h3>Inbox test</h3><div class="sub">SAM sends this SAMpaign\'s first email, as written, from every mailbox it uses to two or three addresses you can check (Gmail, Outlook, a colleague). Then you mark where each one landed.</div>' +
      [0, 1, 2].map(function (i) { return '<input class="bo-in" type="email" data-boa="' + i + '" placeholder="Test address ' + (i + 1) + '" value="' + e(addr[i] || '') + '"' + (i === 0 ? ' data-bnfocus' : '') + '>'; }).join('') +
      btns([['cancel', 'Close', 'q'], ['results', 'Earlier results', 'q'], ['preview', 'Next', 'go']]), { label: 'Inbox test', before: function (key, ov) {
        if (key === 'preview') { addr = Array.prototype.map.call(ov.querySelectorAll('[data-boa]'), function (x) { return x.value.trim(); }).filter(Boolean); if (!addr.length) { toast('Add at least one test address.', true); return false; } }
        return true;
      } });
    if (k === 'results') { results(cfg.results || [], null); return; }
    if (k !== 'preview') return;
    var sv = await edge('bo_inbox_cfg', { addresses: addr }).catch(function () { return null; });
    if (!sv || !sv.ok) { toast((sv && sv.error) || 'Could not save the test addresses. Nothing changed.', true); return; }
    var pv = await edge('bo_inbox_run', { campaign_id: cid }).catch(function () { return null; });
    if (!pv || !pv.ok) { toast((pv && pv.error) || 'The test could not start.', true); return; }
    var go = await dialog('<h3>Send the test?</h3><div class="sub">' + e(pv.note) + '</div>' + btns([['cancel', 'Not now', 'q'], ['send', 'Send the test', 'go']]), { label: 'Send the test' });
    if (go !== 'send') return;
    var run = await edge('bo_inbox_run', { campaign_id: cid, confirm: true }).catch(function () { return null; });
    if (!run || !run.ok) { toast((run && run.error) || 'The test did not send.', true); return; }
    toast(run.note);
    results(run.results || [], run.run);
  }
  function results(list, runId) {
    var L = runId ? list.filter(function (r) { return r.run === runId; }) : list.slice(0, 60);
    var W = [['inbox', 'Inbox'], ['promotions', 'Promotions'], ['spam', 'Spam'], ['missing', 'Not there']];
    var rows = L.map(function (r, i) {
      return '<tr><td><b>' + e(r.mailbox) + '</b><div style="color:var(--text2)">to ' + e(r.to) + '</div></td><td>' + (r.sent ? 'Sent' : 'Did not send: ' + e(r.error || '')) + '</td><td>' + (r.sent ? '<div class="mk" data-bor="' + i + '">' + W.map(function (w) { return '<button type="button" data-bom="' + w[0] + '" class="' + (r.landed === w[0] ? 'on' : '') + '">' + w[1] + '</button>'; }).join('') + '</div>' : '') + '</td></tr>';
    }).join('');
    dialog('<h3>Where it landed</h3><div class="sub">Open each test address and mark where the email arrived. Spam or Promotions from one mailbox means that mailbox needs care before it sends more.</div>' +
      (rows ? '<div class="bn-scroll"><table class="bo-res"><tbody>' + rows + '</tbody></table></div>' : '<div class="sub">No tests yet.</div>') + btns([['cancel', 'Close', '', true]]),
    { wide: true, label: 'Where it landed', onClick: async function (ev, ov) {
      var b = ev.target.closest('[data-bom]'); if (!b) return;
      var r = L[Number(b.parentNode.getAttribute('data-bor'))]; if (!r) return;
      var m = await edge('bo_inbox_mark', { run: r.run, mailbox: r.mailbox, to: r.to, landed: b.getAttribute('data-bom') }).catch(function () { return null; });
      if (!m || !m.ok) { toast((m && m.error) || 'Could not save. Try again.', true); return; }
      r.landed = b.getAttribute('data-bom');
      Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); });
    } });
  }
})();
