// Drop BT (30 Dec 2026): from the Hono call.
// 1. Today: "Today so far" with what went out (emails, profile visits, invites, messages, replies), each opens the list;
//    and what waits for the rep (drafts to approve), each opens where to act.
// 2. Your SAMpaigns: "2 tasks" and "1 to fix" open the tasks right there, with their buttons.
// 3. Meetings: a date tile, the time, who, and every action as a real button.
// 4. SAM-TAM finds 10 companies by default.
(function () {
  'use strict';
  if (window._btLoaded) return; window._btLoaded = true;
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function edge(a, b) { return window._sampEdge(a, b || {}); }
  var CSS =
    '.bt-day{margin:0 0 14px;padding:16px 16px 14px}.bt-day .bt-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.bt-day .bt-h small{color:var(--text2,#777);font-size:12px}' +
    '.bt-stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:10px}' +
    '.bt-st{all:unset;box-sizing:border-box;cursor:pointer;border:1px solid var(--border,#e8e2d6);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px;min-width:0}' +
    '.bt-st b{font-size:20px;line-height:1.1}.bt-st span{font-size:12px;color:var(--text2,#777);line-height:1.3}.bt-st:hover,.bt-st:focus-visible{border-color:#c8961e;box-shadow:0 0 0 3px rgba(232,184,75,.18)}.bt-st.zero b{color:var(--text3,#aaa)}' +
    '.bt-need{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.bt-need .l{font-size:12px;font-weight:700;color:var(--text2,#666);text-transform:uppercase;letter-spacing:.06em;margin-right:2px}' +
    '.bt-pill{all:unset;box-sizing:border-box;cursor:pointer;font-size:12.5px;font-weight:600;padding:6px 11px;border-radius:999px;background:rgba(232,184,75,.16);color:var(--text,#222)}.bt-pill:hover,.bt-pill:focus-visible{background:rgba(232,184,75,.3)}.bt-pill.clear{background:rgba(52,168,83,.12);cursor:default}' +
    '.bt-list{list-style:none;margin:6px 0 0;padding:0;max-height:min(60vh,calc(100dvh - 260px));overflow:auto}.bt-list li{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--border,#eee);font-size:13px}.bt-list li:first-child{border-top:0}.bt-list small{display:block;color:var(--text2,#777);font-size:12px}.bt-list time{color:var(--text2,#777);font-size:12px;white-space:nowrap}' +
    '.ac-rc.bt-chip{cursor:pointer;border-radius:999px;padding:3px 10px;font-weight:700}.ac-rc.bt-chip:hover,.ac-rc.bt-chip:focus-visible{background:rgba(232,184,75,.22)}.ac-rc.bt-chip.risk{color:#9b2c2c;background:rgba(155,44,44,.08)}.ac-rc.bt-chip.do{color:#7a5a12;background:rgba(232,184,75,.14)}' +
    '.bt-open{list-style:none;margin:0 0 6px;padding:4px 0 6px 18px;border-left:2px solid rgba(232,184,75,.5)}.bt-open .tds-t{padding:7px 0}' +
    '.bt-meet .br-row{align-items:center;padding:12px 0}.bt-meet .bt-tile{flex:0 0 auto;width:54px;text-align:center;border:1px solid var(--border,#e8e2d6);border-radius:12px;padding:6px 0;margin-right:12px;line-height:1.1}' +
    '.bt-meet .bt-tile i{display:block;font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.08em;color:#b8860b;text-transform:uppercase}.bt-meet .bt-tile b{display:block;font-size:19px}.bt-meet .bt-tile small{display:block;font-size:10.5px;color:var(--text2,#777);text-transform:uppercase}' +
    '.bt-meet .bt-mt{display:flex;align-items:center;min-width:0;flex:1}.bt-meet .bt-mt .bt-tx{min-width:0}.bt-meet .bt-tm{font-size:12.5px;color:var(--text2,#666);font-weight:600}' +
    '.bt-meet .bd-btn.q{border:1px solid var(--border,#ddd);padding:7px 12px;color:var(--text,#222)}.bt-meet .bd-btn.q:hover{border-color:#c8961e}.bt-meet .br-a{gap:8px}' +
    '@media (max-width:720px){.bt-stats{grid-template-columns:repeat(3,minmax(0,1fr))}.bt-meet .br-row{flex-direction:column;align-items:stretch}.bt-meet .br-a{justify-content:flex-start}}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();
  function drawer(id, title, html) {
    if (typeof window._bnDialog === 'function') return window._bnDialog('<h3>' + e(title) + '</h3>' + html + (window._bnBtns ? window._bnBtns([['cancel', 'Close', 'q']]) : ''), { wide: false, label: title });
    var d = document.createElement('div'); d.className = 'bn-ov'; d.innerHTML = '<div class="bn-md"><h3>' + e(title) + '</h3>' + html + '<div class="act"><button class="bd-btn" type="button">Close</button></div></div>';
    d.onclick = function (ev) { if (ev.target === d || ev.target.tagName === 'BUTTON') d.remove(); }; document.body.appendChild(d); return Promise.resolve(null);
  }
  function hhmm(iso) { try { return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch (_e) { return ''; } }

  // ── 1. Today so far ──
  var D = { at: 0, data: null, busy: false };
  var KINDS = [['emails', 'email sent', 'emails sent'], ['visits', 'profile visit', 'profile visits'], ['invites', 'invite sent', 'invites sent'], ['messages', 'message sent', 'messages sent'], ['replies', 'reply', 'replies']];
  function host() {
    var el = document.getElementById('todayBt'); if (el) return el;
    var ref = document.getElementById('todayBr') || document.getElementById('todaySamp');
    if (!ref || !ref.parentNode) return null;
    el = document.createElement('div'); el.id = 'todayBt'; ref.parentNode.insertBefore(el, ref);
    return el;
  }
  function draw() {
    var el = host(), d = D.data; if (!el || !d || !d.ok) return;
    var c = d.counts || {};
    var stats = KINDS.map(function (k) { var n = c[k[0]] || 0, w = n === 1 ? k[1] : k[2]; return '<button type="button" class="bt-st' + (n ? '' : ' zero') + '" data-btk="' + k[0] + '" aria-label="' + e(n + ' ' + w + ' today: show them') + '"><b>' + n + '</b><span>' + e(w) + '</span></button>'; }).join('');
    var need = (d.drafts || []).length
      ? '<span class="l">Waiting for you</span>' + d.drafts.slice(0, 4).map(function (x) { return '<button type="button" class="bt-pill" data-btr="' + e(x.campaign_id) + '">' + e(pl(x.n, 'draft')) + ' to approve · ' + e(x.campaign || 'SAMpaign') + '</button>'; }).join('') + (d.drafts.length > 4 ? '<button type="button" class="bt-pill" data-btall="1">' + (d.drafts.length - 4) + ' more</button>' : '')
      : '<span class="l">Waiting for you</span><span class="bt-pill clear">No drafts to approve</span>';
    el.innerHTML = '<section class="g-card bt-day" aria-labelledby="btDayT"><div class="bt-h"><div class="sp-lbl" id="btDayT">Today so far</div><small>' + e(d.zone ? 'Since midnight, ' + d.zone : 'Since midnight') + '</small></div><div class="bt-stats">' + stats + '</div><div class="bt-need">' + need + '</div></section>';
  }
  function openKind(k) {
    var d = D.data; if (!d) return;
    var meta = KINDS.filter(function (x) { return x[0] === k; })[0] || [k, k, k];
    var its = (d.items && d.items[k]) || [];
    var html = its.length ? '<ul class="bt-list">' + its.map(function (x) {
      return '<li><div><b>' + e(x.name || 'Someone') + '</b>' + (x.company ? ' · ' + e(x.company) : '') + '<small>' + e([x.what, x.subject ? '"' + x.subject + '"' : '', x.campaign].filter(Boolean).join(' · ')) + '</small></div><time>' + e(hhmm(x.at)) + '</time></li>';
    }).join('') + '</ul>' : '<div class="sub">Nothing yet today.' + (k === 'visits' || k === 'invites' || k === 'messages' ? ' LinkedIn steps go while Chrome is open with Samora.' : '') + '</div>';
    drawer('btKind', 'Today: ' + its.length + ' ' + (its.length === 1 ? meta[1] : meta[2]), html);
  }
  function review(cid) {
    try { if (typeof tdsGo === 'function') tdsGo('sampaign', cid, 'overview'); } catch (_e) {}
    setTimeout(function () { try { if (typeof sampReviewWave === 'function') sampReviewWave(cid, 1); } catch (_e) {} }, 500);
  }
  function openDrafts() {
    var d = D.data; if (!d) return;
    var html = '<ul class="bt-list">' + (d.drafts || []).map(function (x) { return '<li><div><b>' + e(x.campaign || 'SAMpaign') + '</b><small>' + e(pl(x.n, 'draft')) + ' waiting for your approval</small></div><button type="button" class="bd-btn" data-btr="' + e(x.campaign_id) + '">Review</button></li>'; }).join('') + '</ul>';
    drawer('btDrafts', 'Waiting for you', html);
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest && ev.target.closest('[data-btk],[data-btr],[data-btall]'); if (!t) return;
    if (t.hasAttribute('data-btk')) openKind(t.getAttribute('data-btk'));
    else if (t.hasAttribute('data-btall')) openDrafts();
    else { var ov = t.closest('.bn-ov'); if (ov) ov.remove(); review(t.getAttribute('data-btr')); }
  });
  async function load(force) {
    if (D.busy || typeof window._sampEdge !== 'function') return;
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.token) return;
    if (!force && D.data && Date.now() - D.at < 120000) { draw(); return; }
    D.busy = true;
    var r = await edge('bt_today', {}).catch(function () { return null; });
    D.busy = false;
    if (r && r.ok) { D.data = r; D.at = Date.now(); }
    draw();
  }
  window._btLoad = load;

  // ── 2. Your SAMpaigns: the count opens its tasks ──
  function decorateRail() {
    var el = document.getElementById('todaySamp'), d = window._tds && window._tds.data; if (!el || !d) return;
    var byId = {}; (d.campaigns || []).forEach(function (c) { byId[c.id] = c; });
    Array.prototype.forEach.call(el.querySelectorAll('.ac-rr'), function (b) {
      var m = String(b.getAttribute('onclick') || '').match(/tdsGo\('sampaign','([^']+)'/); if (!m) return;
      var c = byId[m[1]], rc = b.querySelector('.ac-rc'); if (!c || !rc || rc.classList.contains('bt-chip')) return;
      if (!(c.risk || c.todo) || !(c.tasks || []).length) return;
      rc.classList.add('bt-chip', c.risk ? 'risk' : 'do'); rc.setAttribute('role', 'button'); rc.setAttribute('tabindex', '0');
      rc.setAttribute('aria-label', rc.textContent + ': show them'); rc.setAttribute('data-btc', c.id);
    });
  }
  function toggleTasks(cid, chip) {
    var li = chip.closest('li'); if (!li) return;
    var nx = li.nextElementSibling;
    if (nx && nx.classList.contains('bt-open')) { nx.remove(); chip.setAttribute('aria-expanded', 'false'); return; }
    var c = ((window._tds && window._tds.data && window._tds.data.campaigns) || []).filter(function (x) { return x.id === cid; })[0]; if (!c) return;
    var ul = document.createElement('li'); ul.className = 'bt-open';
    ul.innerHTML = '<ul style="list-style:none;margin:0;padding:0">' + (c.tasks || []).map(function (t) { try { return typeof _tdsTask === 'function' ? _tdsTask(t, c) : '<li>' + e(t.text) + '</li>'; } catch (_e) { return '<li>' + e(t.text) + '</li>'; } }).join('') + '</ul>';
    li.parentNode.insertBefore(ul, li.nextSibling); chip.setAttribute('aria-expanded', 'true');
  }
  function chipEv(ev) {
    var chip = ev.target.closest && ev.target.closest('[data-btc]'); if (!chip) return;
    if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return;
    ev.preventDefault(); ev.stopPropagation(); toggleTasks(chip.getAttribute('data-btc'), chip);
  }
  document.addEventListener('click', chipEv, true); document.addEventListener('keydown', chipEv, true);

  // ── 3. Meetings: a date tile and real buttons ──
  var MON = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\w*\s+(\d{1,2})\s+([A-Za-z]{3})\w*,\s*(.+)$/;
  function decorateMeet() {
    var el = document.getElementById('todayBr'); if (!el) return;
    var sec = el.querySelector('section'); if (!sec || sec.classList.contains('bt-meet')) return;
    sec.classList.add('bt-meet');
    Array.prototype.forEach.call(sec.querySelectorAll('.br-row'), function (row) {
      var tx = row.firstElementChild, b = tx && tx.querySelector('b'); if (!b || tx.classList.contains('bt-mt')) return;
      var m = (b.textContent || '').trim().match(MON); if (!m) return;
      var wh = tx.querySelector('small'), whoT = wh ? wh.textContent : '';
      var titleT = (tx.textContent || '').replace(b.textContent || '', '').replace(whoT, '').trim();
      tx.classList.add('bt-mt');
      tx.innerHTML = '<span class="bt-tile" aria-hidden="true"><i>' + e(m[1]) + '</i><b>' + e(m[2]) + '</b><small>' + e(m[3]) + '</small></span><span class="bt-tx"><span class="bt-tm">' + e(m[4]) + '</span><div><b>' + e(titleT) + '</b></div>' + (whoT ? '<small>' + e(whoT) + '</small>' : '') + '</span>';
    });
  }

  // ── 4. SAM-TAM: 10 by default ──
  function tamTen() {
    if (typeof window.sampOpenTam !== 'function' || window.sampOpenTam._bt) return;
    var base = window.sampOpenTam;
    var w = function (opts) { var o = opts || {}; if (!o.keep && o.n == null) o = Object.assign({}, o, { n: 10 }); return base.call(this, o); };
    w._bt = true; window.sampOpenTam = w; try { sampOpenTam = w; } catch (_e) {}
  }

  // Watch Today: draw the day card, mark the rail chips, dress the meetings.
  var mo = null;
  function watch() {
    if (mo || !document.body) return;
    mo = new MutationObserver(function () { decorateRail(); decorateMeet(); if (document.getElementById('todaySamp') && !document.getElementById('todayBt') && D.data) draw(); });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  function start() { tamTen(); watch(); load(false); }
  if (document.readyState === 'complete') setTimeout(start, 0); else window.addEventListener('load', function () { setTimeout(start, 0); });
  setInterval(function () { if (document.visibilityState === 'visible' && document.getElementById('todaySamp')) load(false); }, 120000);
  window._btTest = { load: load, draw: draw, decorateRail: decorateRail, decorateMeet: decorateMeet, D: D };
})();
