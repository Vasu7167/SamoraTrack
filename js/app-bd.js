// Drop BD (13 Dec 2026): one screen a rep understands without help.
// The SAMpaign page is a list of accounts in three groups, with one top line.
// An account is one view: what is happening there, who to talk to, and what
// SAM will send, with one bar at the bottom: Approve and send, Not right
// because, Undo. Old links (Review, Signals, Committees) open the same view.
// The app updates itself when a new version is out, keeping the rep's place.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ORG = null; try { ORG = new URLSearchParams(location.search).get('org'); } catch (_e) { ORG = null; }
  var VIEW = 'samora';
  function call(action, body) { var b = Object.assign({}, body || {}); if (ORG) { b.org_id = ORG; if (VIEW === 'rep') b.view = 'rep'; } return _sampEdge(action, b); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  var I = {
    li: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    go: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    undo: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
  };
  (function css() {
    if (document.getElementById('bdCss')) return;
    var st = document.createElement('style'); st.id = 'bdCss';
    st.textContent =
      '.bd{--bd-gold:#C8961E;--bd-mul:#7A2454;--bd-brown:#2A1B12;max-width:1060px;margin:0 auto;padding-bottom:110px}' +
      '.bd-back{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-size:13px;font-weight:650;color:var(--text2);margin:2px 0 12px}.bd-back:hover{color:var(--text)}' +
      '.bd-head{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:flex-end;justify-content:space-between;margin-bottom:6px}.bd-head h2{margin:0;font-size:24px;letter-spacing:-.015em;line-height:1.2}' +
      '.bd-line{font-size:16px;line-height:1.5;color:var(--text);margin:6px 0 16px;font-weight:550}' +
      '.bd-sw{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--bd-mul);cursor:pointer;user-select:none}.bd-sw i{width:34px;height:20px;border-radius:99px;background:rgba(127,127,127,.3);position:relative;transition:background .15s}.bd-sw i:after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s}.bd-sw.on i{background:var(--bd-mul)}.bd-sw.on i:after{left:17px}' +
      '.bd-tabs{display:flex;gap:4px;border-bottom:1px solid var(--border);margin-bottom:16px}.bd-tabs button{all:unset;cursor:pointer;font-size:13.5px;font-weight:700;padding:9px 14px;color:var(--text2);border-bottom:2px solid transparent;margin-bottom:-1px}.bd-tabs button.on{color:var(--text);border-bottom-color:var(--bd-gold)}' +
      '.bd-grp{margin:18px 0 8px;display:flex;align-items:baseline;gap:8px}.bd-grp h3{margin:0;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--bd-mul)}.bd-grp span{font-size:12px;color:var(--text2)}' +
      '.bd-row{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:minmax(150px,1.1fr) minmax(0,2fr) minmax(0,1.2fr) 18px;gap:6px 16px;align-items:center;width:100%;padding:13px 14px;border:1px solid var(--border);border-radius:14px;margin-bottom:8px;background:var(--bg)}' +
      '.bd-row:hover,.bd-row:focus-visible{border-color:rgba(200,150,30,.6);box-shadow:0 1px 0 rgba(200,150,30,.3)}.bd-row.ready{border-left:4px solid var(--bd-gold)}' +
      '.bd-row b{font-size:14.5px}.bd-row .w{font-size:13px;line-height:1.4;color:var(--text)}.bd-row .p{font-size:12.5px;color:var(--text2);line-height:1.4}.bd-row .s{font-size:12.5px;line-height:1.4;color:var(--text2)}.bd-row.ready .s{color:#8A6408;font-weight:650}.bd-row svg{color:var(--text2)}' +
      '.bd-none{padding:14px;border:1px dashed var(--border);border-radius:14px;font-size:13px;color:var(--text2)}' +
      '.bd-sec{border:1px solid var(--border);border-radius:18px;padding:16px 16px 14px;margin-bottom:14px;background:var(--bg)}.bd-sec>h3{margin:0 0 2px;font-size:16px}.bd-sec>.sub{font-size:12.5px;color:var(--text2);margin-bottom:10px;line-height:1.45}' +
      '.bd-num{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:var(--bd-brown);color:#E8B84B;font-size:12px;font-weight:800;margin-right:8px;vertical-align:1px}' +
      '.bd-sig{padding:11px 0;border-top:1px solid var(--border)}.bd-sig:first-of-type{border-top:0}.bd-sig .f{font-size:14px;font-weight:650;line-height:1.45}.bd-sig .m{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;color:var(--text2);margin-top:3px}.bd-sig .y{font-size:12.5px;color:var(--text2);line-height:1.45;margin-top:4px}' +
      '.bd-chip{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:750;padding:2px 8px;border-radius:99px;background:rgba(127,127,127,.1);color:var(--text2)}.bd-chip.used{background:linear-gradient(135deg,#B8860B,#E8B84B);color:var(--bd-brown)}.bd-chip.ok{background:rgba(46,125,79,.12);color:#2E7D4F}.bd-chip.bdchk{background:rgba(200,150,30,.16);color:#8A6408}.bd-chip.tag{background:rgba(122,36,84,.1);color:var(--bd-mul)}' +
      '.bd-chip.str.strong{background:rgba(46,125,79,.14);color:#2E7D4F}.bd-chip.str.medium{background:rgba(200,150,30,.16);color:#8A6408}.bd-chip.str.weak{background:rgba(127,127,127,.12);color:var(--text3)}' +
      '.bd-lisig{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text3);margin-top:4px}.bd-lisig svg{width:13px;height:13px;flex:none}.bd-lisig.up{color:#2E7D4F;font-weight:650}' +
      '.bd-src{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12px;margin-top:5px}.bd-src a{display:inline-flex;align-items:center;gap:3px;color:var(--bd-mul);font-weight:650;text-decoration:none}.bd-src a:hover{text-decoration:underline}.bd-src code{font-size:11.5px;color:var(--text2);overflow-wrap:anywhere}' +
      '.bd-mini{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.bd-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;padding:7px 12px;border-radius:10px;border:1px solid var(--border);color:var(--text)}.bd-btn:hover{border-color:var(--text2)}.bd-btn.go{border-color:transparent;background:linear-gradient(135deg,#B8860B,#E8B84B);color:var(--bd-brown)}.bd-btn.no{color:#A33A3A}.bd-btn.q{border-color:transparent;color:var(--bd-mul);padding:7px 4px}.bd-btn[disabled]{opacity:.45;pointer-events:none}' +
      '.bd-in{font:inherit;font-size:13px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:transparent;color:var(--text);box-sizing:border-box;width:100%}textarea.bd-in{min-height:170px;line-height:1.55;resize:vertical}' +
      '.bd-form{display:grid;gap:8px;margin-top:10px;padding:12px;border-radius:12px;background:rgba(122,36,84,.04);border:1px solid rgba(122,36,84,.2)}.bd-form .r{display:flex;gap:8px;flex-wrap:wrap}' +
      '.bd-sk{margin-top:12px;font-size:12.5px;color:var(--text2)}.bd-sk summary{cursor:pointer;font-weight:700;color:var(--text)}.bd-sk li{margin:5px 0;line-height:1.4}' +
      '.bd-pp{display:grid;gap:0}.bd-p{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:4px 12px;align-items:start;padding:11px 0;border-top:1px solid var(--border)}.bd-p:first-child{border-top:0}.bd-p input{width:18px;height:18px;margin:2px 0 0;accent-color:var(--bd-mul);cursor:pointer}' +
      '.bd-p .n{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center}.bd-p .n b{font-size:14px}.bd-p .n small{font-size:12px;color:var(--text2)}.bd-p .y{font-size:12.5px;line-height:1.4;color:var(--text2);margin-top:3px}.bd-p .o{font-size:12.5px;line-height:1.4;margin-top:3px}.bd-p .wv{font-size:11.5px;color:var(--text2);text-align:right;white-space:nowrap}' +
      '.bd-pace{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;font-size:13px;line-height:1.45;padding:10px 12px;border-radius:12px;background:rgba(200,150,30,.08);border:1px solid rgba(200,150,30,.3);margin:4px 0 10px}' +
      '.bd-msg{border:1px solid var(--border);border-radius:14px;padding:13px;margin-top:10px}.bd-msg .h{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;margin-bottom:8px}.bd-msg .h b{font-size:14px}.bd-msg .h small{font-size:12px;color:var(--text2)}' +
      '.bd-em{border-radius:11px;background:rgba(127,127,127,.06);padding:11px 12px;font-size:13.5px;line-height:1.55;overflow-wrap:anywhere}.bd-em .s{font-weight:700;margin-bottom:6px}.bd-li{margin-top:8px;font-size:12.5px;line-height:1.5;border-left:2px solid rgba(122,36,84,.4);padding-left:9px;color:var(--text)}.bd-li span{color:var(--text2)}' +
      '.bd-on{font-size:12px;line-height:1.45;color:var(--text2);margin-top:8px}.bd-on b{color:var(--bd-mul);font-weight:700}.bd-on a{color:var(--bd-mul)}' +
      '.bd-wait{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;color:var(--text2);padding:10px 12px;border-radius:12px;border:1px dashed rgba(122,36,84,.35);background:rgba(122,36,84,.04);margin-top:8px}.bd-wait svg{flex:none;margin-top:3px;color:var(--bd-mul)}' +
      '.bd-bar{position:sticky;bottom:0;z-index:20;display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:12px 14px;margin:16px -2px 0;border-radius:16px;background:var(--bd-brown);color:#F3E9D6;box-shadow:0 -6px 24px rgba(42,27,18,.25)}' +
      '.bd-bar .t{font-size:13px;line-height:1.4;flex:1 1 220px}.bd-bar .bd-btn{border-color:rgba(243,233,214,.3);color:#F3E9D6}.bd-bar .bd-btn.go{color:var(--bd-brown);border-color:transparent;font-size:14px;padding:10px 16px}.bd-bar .bd-btn.no{color:#F2B8C6}' +
      '.bd-list{display:grid;gap:6px}.bd-li2{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;padding:10px 12px;border:1px solid var(--border);border-radius:12px;font-size:13px}.bd-li2 small{color:var(--text2)}' +
      '.bd-samora{margin-top:6px;font-size:12px;color:var(--bd-mul);line-height:1.45}' +
      '.bd-li{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px;padding:10px 12px;border-radius:12px;background:rgba(10,102,194,.06);border:1px solid rgba(10,102,194,.22);font-size:13px;line-height:1.45;color:var(--text)}.bd-li span{flex:1 1 260px}' +
      '.bd-prog{display:flex;gap:9px;align-items:center;font-size:13.5px;line-height:1.45;color:var(--text);margin:-6px 0 16px;padding:9px 12px;border-radius:12px;background:rgba(200,150,30,.08);border:1px solid rgba(200,150,30,.3)}.bd-prog i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--bd-gold);animation:bdPulse 1.3s ease-in-out infinite}@keyframes bdPulse{0%,100%{opacity:.35}50%{opacity:1}}@media (prefers-reduced-motion:reduce){.bd-prog i{animation:none}}' +
      '.bd-need{margin-top:12px;padding:12px;border-radius:12px;border:1px solid rgba(122,36,84,.35);background:rgba(122,36,84,.05)}.bd-need h4{margin:0 0 2px;font-size:13px;color:var(--bd-mul)}.bd-need .sub{font-size:12px;color:var(--text2);line-height:1.45}.bd-need .it{padding:9px 0;border-top:1px solid rgba(122,36,84,.18)}.bd-need .it:first-of-type{border-top:0}.bd-need .f{font-size:13.5px;font-weight:650;line-height:1.45}.bd-need .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}' +
      '.bd-skel{height:58px;border-radius:14px;background:linear-gradient(90deg,rgba(127,127,127,.08),rgba(127,127,127,.16),rgba(127,127,127,.08));background-size:200% 100%;animation:bdSk 1.2s infinite;margin-bottom:8px}@keyframes bdSk{0%{background-position:200% 0}100%{background-position:-200% 0}}' +
      '@media (max-width:720px){.bd-row{grid-template-columns:minmax(0,1fr) 18px}.bd-row .w,.bd-row .p,.bd-row .s{grid-column:1}.bd-row svg{grid-row:1;grid-column:2}.bd-bar{margin:16px -8px 0;border-radius:14px 14px 0 0}.bd-bar .bd-btn{flex:1;justify-content:center}}';
    document.head.appendChild(st);
  })();

  var S = {}; // campaign id -> { d, tab, aid, acct, sent, setup }
  // Drop BL P1: the same tabs as every SAMpaign. Sequence, Replies, Overview and Insights are the standard pages.
  var BD_TABS = [['accounts', 'Accounts'], ['people', 'People'], ['outbox', 'Outbox'], ['sequence', 'Sequence'], ['replies', 'Replies'], ['overview', 'Overview'], ['insights', 'Insights']];
  var CLASSIC = { sequence: 1, replies: 1, overview: 1, insights: 1, queue: 1, trend: 1 };
  window._bdTabs = BD_TABS;
  var OFF = {};
  function names(list) { list = (list || []).filter(Boolean); return list.length <= 2 ? list.join(' and ') : list.slice(0, 2).join(', ') + ' and ' + (list.length - 2 === 1 ? '1 other' : (list.length - 2) + ' others'); }
  // The app scrolls the body, not the window: keep the rep's place in whichever scrolls.
  function scr() { var bd = document.body; if (bd && bd.scrollHeight > bd.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(bd).overflowY)) return bd; return document.scrollingElement || document.documentElement; }
  function getY() { return scr().scrollTop || 0; }
  function setY(y) { var el = scr(); el.scrollTop = y || 0; }
  function page() { return document.getElementById('sampDetailPage'); }
  function place(id) { try { var s = S[id]; sessionStorage.setItem('bd_place', JSON.stringify({ id: id, aid: s && s.aid || null, tab: s && s.tab || 'accounts', y: getY(), org: ORG, at: Date.now() })); } catch (_e) {} }

  async function load(id, opts) {
    opts = opts || {};
    var d = await call('bd_accounts', { campaign_id: id, kick: opts.kick === undefined ? true : opts.kick, account_id: opts.aid || undefined }).catch(function () { return null; });
    if (!d || !d.ok) return d;
    var s = S[id] = S[id] || { tab: 'accounts' };
    s.d = d;
    // Drop BM: the account list is kept for this tab, so opening the SAMpaign again shows it at once.
    if (!opts.aid && d.on) { try { sessionStorage.setItem('bd_c_' + id, JSON.stringify({ at: Date.now(), org: ORG || '', d: d })); } catch (_e) {} }
    if (d.account) s.acct = d.account;
    return d;
  }

  // ── Open a SAMpaign: the account list, or the classic page when this one is not on ──
  var origOpen = window.openSampaignDetail;
  window.openSampaignDetail = function (id, tab, filter) {
    if (!id || OFF[id] || typeof origOpen !== 'function') return origOpen && origOpen.apply(this, arguments);
    if (tab && CLASSIC[tab] && tab !== 'overview') { window._bdClassicId = id; return origOpen.apply(this, arguments); }
    var args = arguments, self = this;
    return bdOpen(id, null).then(function (ok) { if (!ok) return origOpen.apply(self, args); });
  };
  async function bdOpen(id, aid, keepY) {
    var pg = page(); if (!pg) return false;
    window._sampOpenId = id;
    var s = S[id] = S[id] || { tab: 'accounts' };
    // Drop BM: shown at once from what is known, then brought up to date.
    if (!s.d && !aid) { try { var c0 = JSON.parse(sessionStorage.getItem('bd_c_' + id) || 'null'); if (c0 && c0.d && c0.d.on && (c0.org || '') === (ORG || '') && Date.now() - c0.at < 30 * 60000) s.d = c0.d; } catch (_e) {} }
    if (s.d && s.d.on && !aid && !OFF[id]) {
      s.aid = null; s.acct = null; s.tab = s.tab || 'accounts';
      try { _spShow('detail'); } catch (_e) {}
      window._sampOpenId = id;
      render(id); if (keepY) setY(keepY); else setY(0); place(id);
      load(id, { kick: true }).then(function (d2) {
        if (window._sampOpenId !== id) return;
        if (!d2 || !d2.ok || !d2.on) { if (d2 && d2.ok && !d2.on) { OFF[id] = 1; try { sessionStorage.removeItem('bd_c_' + id); } catch (_e) {} if (typeof origOpen === 'function') origOpen(id); } return; }
        if (!busy() && !S[id].aid) { var y = getY(); render(id); setY(y); }
      });
      poll(id);
      return true;
    }
    if (!s.d) { pg.innerHTML = '<div class="bd"><div class="bd-skel"></div><div class="bd-skel"></div><div class="bd-skel"></div></div>'; try { _spShow('detail'); } catch (_e) {} }
    var d = await load(id, { kick: true, aid: aid });
    if (!d || !d.ok || !d.on) { OFF[id] = 1; return false; }
    s.aid = aid && d.account ? aid : null; s.tab = s.aid ? 'accounts' : (s.tab || 'accounts');
    try { _spShow('detail'); } catch (_e) {}
    render(id);
    if (keepY) setY(keepY); else setY(0);
    place(id);
    poll(id);
    return true;
  }
  window.bdOpen = bdOpen;
  window.bdIsOn = function (id) { return !!(id && S[id] && S[id].d && S[id].d.on && !OFF[id]); };
  window._bdS = S;
  window.bdOpenAccount = function (id, aid) { var s = S[id] = S[id] || { tab: 'accounts' }; s.tab = 'accounts'; return bdOpen(id, aid); };
  window.bdOpenTab = function (id, tab) { var s = S[id] = S[id] || { tab: 'accounts' }; s.tab = tab === 'people' ? 'people' : tab === 'outbox' && window._bnOutboxHtml ? 'outbox' : 'accounts'; if (tab === 'people') s.people = null; s.aid = null; s.acct = null; return bdOpen(id, null); };
  window.bdOpenPeople = function (id) { return bdOpen(id, null).then(function (ok) { if (ok && S[id]) { S[id].tab = 'people'; S[id].people = null; render(id); place(id); } return ok; }); };
  // Old links open the same screen, at the right account.
  function route(name) {
    var orig = window[name]; if (typeof orig !== 'function' || orig._bd) return;
    var w = function (id, aid) { var a = arguments, me = this; if (!id || OFF[id]) return orig.apply(me, a); return bdOpen(id, typeof aid === 'string' ? aid : null).then(function (ok) { if (!ok) return orig.apply(me, a); }); };
    w._bd = true; window[name] = w;
  }
  ['bbReview', 'azSignals', 'ayCommittees', 'axCal', 'axPicks'].forEach(route);

  var PT = {};
  function poll(id) {
    clearInterval(PT[id]);
    var n = 0;
    PT[id] = setInterval(function () {
      var pg = page(); if (!pg || window._sampOpenId !== id || !pg.querySelector('.bd[data-bd="' + id + '"]')) { clearInterval(PT[id]); return; }
      if (document.hidden || busy()) return;
      var s = S[id];
      n++; if (!(s && s.d && s.d.progress) && n % 5) return;
      load(id, { kick: false, aid: s.aid }).then(function (d) { if (d && d.ok && d.on && !busy()) { var y = getY(); render(id); setY(y); } });
    }, 6000);
  }
  function busy() { var a = document.activeElement; return !!(a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && a.type !== 'checkbox'))) || !!document.querySelector('.bd-form'); }

  // ── Rendering ─────────────────────────────────────────────────────────────
  function classic(id, tab) { window._bdClassicId = id; try { origOpen(id, tab); } catch (_e) {} }
  function render(id) {
    var pg = page(), s = S[id]; if (!pg || !s || !s.d) return;
    if (s.tab === 'sent' || s.tab === 'setup' || CLASSIC[s.tab]) s.tab = 'accounts';
    var d = s.d;
    var sw = d.can_samora ? '<span class="bd-sw' + (d.viewer === 'samora' ? ' on' : '') + '" role="switch" tabindex="0" aria-checked="' + (d.viewer === 'samora') + '" data-bd="view"><i></i>Samora view</span>' : '';
    var head = '<button class="bd-back" type="button" data-bd="' + (s.aid ? 'list' : 'home') + '">' + I.back + (s.aid ? 'All accounts' : 'All SAMpaigns') + '</button>' +
      '<div class="bd-head"><h2>' + e(s.aid && s.acct ? s.acct.account : d.campaign.name) + '</h2>' + sw + '</div>';
    var body = s.aid && s.acct ? acctHtml(id, s.acct, d) : (
      '<div class="bd-line" data-bdline>' + e(d.line) + '</div>' +
      (d.progress ? '<div class="bd-prog" data-bdprog role="status"><i></i><span>' + e(d.progress) + '</span></div>' : '') +
      '<div class="bd-tabs" role="tablist">' + BD_TABS.map(function (t) { return '<button type="button" role="tab" aria-selected="' + (s.tab === t[0]) + '" class="' + (s.tab === t[0] ? 'on' : '') + '" data-bdtab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      (s.tab === 'outbox' && window._bnOutboxHtml ? window._bnOutboxHtml(id) : s.tab === 'people' && window._blPeopleHtml ? window._blPeopleHtml(id, s, d) : s.tab === 'sent' ? sentHtml(s) : s.tab === 'setup' ? setupHtml(s) : listHtml(id, d)));
    pg.innerHTML = '<div class="bd" data-bd="' + e(id) + '">' + head + body + '</div>';
    // Drop BN: the Outbox tab, and what comes before starting.
    if (s.tab === 'outbox' && window._bnOutboxMount && !s.aid) window._bnOutboxMount(id, pg);
    if (window._bnAfterRender) { try { window._bnAfterRender(id, s, pg); } catch (_e) {} }
    if (s.tab === 'sent' && !s.sent) call('bd_sent', { campaign_id: id }).then(function (x) { s.sent = x || { ok: false }; render(id); });
    if (s.tab === 'people' && !s.people && window._blPeopleLoad) window._blPeopleLoad(id, s, call, function () { if (S[id] === s && s.tab === 'people') { var y = getY(); render(id); setY(y); } });
    if (s.tab === 'setup' && !s.setup) call('bd_setup', { campaign_id: id }).then(function (x) { s.setup = x || { ok: false }; render(id); });
    if (s.aid) tick(id);
  }
  function listHtml(id, d) {
    var G = d.groups || {};
    var sam = {}; (d.samora || []).forEach(function (x) { sam[x.account_id] = x; });
    var row = function (r, cls) {
      var who = r.who && r.who.length ? 'Writes to ' + names(r.who) : 'Nobody ticked yet';
      var sm = sam[r.account_id] && d.viewer === 'samora' ? '<div class="bd-samora">' + (sam[r.account_id].pass ? 'Samora check: passes' : 'Samora check: ' + e(sam[r.account_id].fails.join('; '))) + '</div>' : '';
      return '<button type="button" class="bd-row ' + cls + '" data-bdacct="' + e(r.account_id) + '"><b>' + e(r.account) + '</b><span class="w">' + e(r.what || 'Nothing new to write about yet') + '</span><span class="p">' + e(who) + '<br><span class="s">' + e(r.state) + '</span>' + sm + '</span>' + I.chev + '</button>';
    };
    var grp = function (key, title, rows, cls, empty) {
      // An empty group is not shown: the top line already says it.
      return rows.length ? '<div class="bd-grp"><h3>' + title + '</h3><span>' + rows.length + '</span></div>' + rows.map(function (r) { return row(r, cls); }).join('') : '';
    };
    var rsBar = '<div class="bd-mini" style="margin:-6px 0 12px"><button class="bd-btn" type="button" data-bd="rs">Look for news at every account again</button></div><div data-bdform="rs"></div>';
    return rsBar + grp('ready', 'Ready for you', G.ready || [], 'ready', 'Nothing is waiting for you. SAM tells you here when an account is ready.') +
      grp('progress', 'In progress', G.progress || [], 'progress', 'Nothing in progress.') +
      grp('nothing', 'Nothing to do yet', G.nothing || [], 'nothing', 'Every account has something to write about.');
  }
  function sigHtml(sg, can) {
    var src = sg.sources && sg.sources.length ? '<div class="bd-src"><span>From ' + sg.sources.map(function (x) { return '<a href="' + e(x.url) + '" target="_blank" rel="noopener">' + e(x.name) + I.link + '</a>'; }).join(', ') + '</span></div>' : '';
    var chk = sg.check ? '<div class="bd-src"><span class="bd-chip bdchk">' + e(sg.check) + '</span>' + (sg.closed || []).map(function (x) { return '<code>' + e(x.url) + '</code>'; }).join(' ') + '</div>' : '';
    var meta = [sg.date_label || '', sg.age ? sg.age : '', sg.label || ''].filter(Boolean).map(e).join(' · ');
    var GLb = { strong: 'Strong', medium: 'Medium', weak: 'Weak' };
    var chips = (sg.grade && GLb[sg.grade] ? '<span class="bd-chip str ' + e(sg.grade) + '" title="How strong this signal is">' + e(GLb[sg.grade]) + '</span>' : '') + (sg.used ? '<span class="bd-chip used">SAM wrote from this</span>' : '') + (sg.confirmed ? '<span class="bd-chip ok">' + e(sg.confirmed) + '</span>' : '') + (sg.checked_by ? '<span class="bd-chip ok">' + e(sg.checked_by) + '</span>' : '') + (sg.by === 'rep' ? '<span class="bd-chip tag">Yours</span>' : '');
    var acts = can ? '<div class="bd-mini">' + (sg.check ? '<button class="bd-btn" type="button" data-bdsig="confirm" data-id="' + e(sg.id) + '">I opened it: it is real</button>' : '') +
      (!sg.used ? '<button class="bd-btn" type="button" data-bdsig="use" data-id="' + e(sg.id) + '">Use this one</button>' : '') +
      (sg.by !== 'rep' ? '<button class="bd-btn q" type="button" data-bdsig="not" data-id="' + e(sg.id) + '">Not right</button>' : '') + '</div>' : '';
    var li = sg.li_line ? '<div class="bd-lisig' + (/→/.test(sg.li_line) ? ' up' : '') + '">' + I.li + '<span>' + e(sg.li_line) + '</span></div>' : '';
    return '<div class="bd-sig"><div class="f">' + e(sg.fact) + '</div><div class="m">' + meta + ' ' + chips + '</div>' + (sg.why ? '<div class="y">Why it matters: ' + e(sg.why) + '</div>' : '') + li + src + chk + acts + '</div>';
  }
  // Drop BE (BE9): SAM could not say why a signal matters to them, twice. Samora writes it; the rep never sees the box.
  function needHtml(a, d) {
    var L = d.viewer === 'samora' ? (a.needs_reason || []) : [];
    if (!L.length) return '';
    return '<div class="bd-need" data-bdneedbox><h4>Needs a reason (' + L.length + ')</h4><div class="sub">SAM could not say why ' + (L.length === 1 ? 'this matters' : 'these matter') + ' to them, so the rep does not see ' + (L.length === 1 ? 'it' : 'them') + ' yet. Write one sentence: what it changes for them, with a word from the news.</div>' +
      L.map(function (x) { return '<div class="it"><div class="f">' + e(x.fact) + '</div><div style="font-size:12px;color:var(--text2)">' + e([x.label, x.date_label].filter(Boolean).join(' · ')) + '</div><div class="r"><input class="bd-in" style="flex:1 1 280px" placeholder="Why it matters to them" data-bdneedin="' + e(x.id) + '"><button class="bd-btn go" type="button" data-bdneed="' + e(x.id) + '">Save the reason</button></div></div>'; }).join('') + '</div>';
  }
  function acctHtml(id, a, d) {
    var can = true;
    var sigs = (a.signals || []);
    var s1 = '<div class="bd-sec"><h3><span class="bd-num">1</span>What is happening at ' + e(a.account) + '</h3><div class="sub">Every live signal, newest first. SAM writes from the newest one that matters to them.</div>' +
      (sigs.length ? sigs.map(function (sg) { return sigHtml(sg, can); }).join('') : '<div class="bd-wait">' + I.clock + '<span>' + e(a.wait || 'Nothing new yet.') + '</span></div>') +
      needHtml(a, d) +
      '<div class="bd-mini"><button class="bd-btn" type="button" data-bd="addsig">Add one I know</button><button class="bd-btn" type="button" data-bd="rs1">Look for news again</button></div><div data-bdform="sig"></div>' +
      (a.skipped && a.skipped.line ? '<details class="bd-sk"><summary>Why SAM skipped others</summary><div style="margin-top:6px">' + e(a.skipped.line) + '</div><ul>' + a.skipped.items.map(function (x) { return '<li>' + e(x.fact) + (x.date_label ? ' (' + e(x.date_label) + ')' : '') + ': <b>' + e(x.why) + '</b></li>'; }).join('') + '</ul></details>' : '') + '</div>';
    var rk = a.ranked || [];
    var pace = '<div class="bd-pace"><span>' + e(a.pace_line || '') + '</span>' + (rk.filter(function (p) { return p.ticked; }).length > 2 ? (a.pace === 'now' ? '<button class="bd-btn q" type="button" data-bdpace="paced">Change: 2 a week</button>' : '<button class="bd-btn q" type="button" data-bdpace="now">Change: write to everyone ticked now</button>') : '') + '</div>';
    var person = function (p) {
      var em = p.email && p.email.status;
      var wv = !p.ticked ? '' : em === 'sent' ? 'Sent' : em === 'pending' ? 'Queued' : p.wave === 'later' ? (a.later_from ? 'From ' + new Date(a.later_from).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Later') : 'This week';
      var own = p.signal ? '<div class="o">' + e(p.signal.label) + ': ' + e(p.signal.text || p.signal.what || '') + (p.signal.when ? ' <span style="color:var(--text2)">(' + e(p.signal.when) + ')</span>' : '') + '</div>' : '';
      var noEm = p.ticked && !p.has_email ? '<div class="bd-mini"><button class="bd-btn" type="button" data-bdreveal="' + e(p.contact_id) + '">Find their email</button></div>' : '';
      return '<label class="bd-p"><input type="checkbox" data-bdtick="' + e(p.contact_id) + '"' + (p.ticked ? ' checked' : '') + ' aria-label="Write to ' + e(p.name) + '"><div><div class="n"><b>' + e(p.name) + '</b><small>' + e(p.title) + '</small>' + (p.tag ? '<span class="bd-chip tag">' + e(p.tag) + '</span>' : '') + (p.added_by_rep ? '<span class="bd-chip">Added by you</span>' : '') + '</div>' + (p.fit && p.fit !== p.title ? '<div class="y">' + e(p.fit) + '</div>' : '') + own + (p.gone_line ? '<div class="bd-gone">' + e(p.gone_line) + '</div>' : '') + noEm + '</div><div class="wv">' + e(wv) + '</div></label>';
    };
    var s2 = '<div class="bd-sec"><h3><span class="bd-num">2</span>Who to talk to</h3><div class="sub">Everyone worth writing to, best first. SAM ticked the ones it would write to; tick or untick anyone.</div>' + pace +
      '<div class="bd-pp">' + rk.map(person).join('') + '</div>' +
      (a.linkedin && a.linkedin.line ? '<div class="bd-li" data-bdli><span>' + e(a.linkedin.line) + '</span>' + (a.linkedin.can_read && (a.linkedin.unread || []).length ? '<button class="bd-btn" type="button" data-bd="li">Have my plugin read ' + ((a.linkedin.unread || []).length === 1 ? e(a.linkedin.unread[0].name || 'them') : 'the other ' + (a.linkedin.unread || []).length) + '</button>' : '') + '</div><div data-bdform="li"></div>' : '') +
      '<div class="bd-mini"><button class="bd-btn" type="button" data-bd="addp">Add someone</button><button class="bd-btn" type="button" data-bd="more">Find more people here</button></div><div data-bdform="p"></div></div>';
    var msgs = (a.people || []).map(function (p) {
      var em = p.email;
      var b = p.built || {};
      // Drop BJ: one line says which kind of first email this is, then why.
      var built = b.kind_line ? '<div class="bd-on">' + e(b.kind_line) + (b.url && b.bj_kind !== 'industry' ? ' <a href="' + e(b.url) + '" target="_blank" rel="noopener">Read it</a>' : '') + (b.person && b.person.fact ? ' And their own: ' + e(b.person.fact) : '') + '<br><b>Why this opening:</b> ' + e(b.why || 'It is the newest thing at ' + a.account + ' that touches their work.') + '</div>'
        : b.fact ? '<div class="bd-on">Built on: ' + (b.url ? '<a href="' + e(b.url) + '" target="_blank" rel="noopener">' + e(b.fact) + '</a>' : e(b.fact)) + (b.person && b.person.fact ? '. And their own: ' + e(b.person.fact) : '') + '<br><b>Why this opening:</b> ' + e(b.why || 'It is the newest thing at ' + a.account + ' that touches their work.') + '</div>' : '';
      var edit = em && ['draft', 'pending'].indexOf(em.status) >= 0;
      var emH = em ? '<div class="bd-em" data-bdem="' + e(p.contact_id) + '"><div class="s">' + e(em.subject) + '</div>' + String(em.body || '').replace(/<script[\s\S]*?<\/script>/gi, '') + '</div>' : '<div class="bd-wait">' + I.clock + '<span>' + e(p.hold ? p.hold.why : p.has_email ? 'SAM is writing ' + p.first_name + '\'s email.' : 'Waiting for ' + p.first_name + '\'s email address.') + '</span></div>';
      var note = p.note && p.note.text ? '<div class="bd-li"><span>LinkedIn note: </span>' + e(p.note.text) + '</div>' : p.note_coming ? '<div class="bd-li bd-li-wait"><span>LinkedIn note: SAM is writing it.</span></div>' : '';
      return '<div class="bd-msg"><div class="h"><b>To ' + e(p.name) + '</b><small>' + e(p.title) + (p.wave === 'later' ? ' · goes later' : '') + (em && em.status === 'sent' ? ' · sent' : em && em.status === 'pending' ? ' · queued' : '') + '</small>' + (p.gone_line ? '<div class="bd-gone">' + e(p.gone_line) + '</div>' : '') + '</div>' + emH + note + built +
        (edit ? '<div class="bd-mini"><button class="bd-btn" type="button" data-bdedit="' + e(p.contact_id) + '">Change the words</button>' + (em.status === 'draft' ? '<button class="bd-btn" type="button" data-bdre="' + e(p.contact_id) + '">Write it again</button>' : '') + '</div><div data-bdform="m' + e(p.contact_id) + '"></div>' : '') + '</div>';
    }).join('');
    var s3 = '<div class="bd-sec"><h3><span class="bd-num">3</span>What SAM will send</h3><div class="sub">An email for every ticked person, and the LinkedIn note when there is one. Change anything in place.</div>' + (msgs || '<div class="bd-wait">' + I.clock + '<span>' + e(a.state_line || a.wait) + '</span></div>') + '</div>';
    return s1 + s2 + s3 + barHtml(a, d);
  }
  function barHtml(a, d) {
    var undo = a.undo_until && Date.parse(a.undo_until) > Date.now();
    var go = a.status === 'ready' || (a.status === 'checking' && d.viewer === 'samora');
    var when = d.send_line ? ' · ' + d.send_line : '';
    var nNow = (a.people || []).filter(function (p) { return p.wave !== 'later' && p.email; }).length, nLater = (a.people || []).filter(function (p) { return p.wave === 'later'; }).length;
    var laterDay = a.later_from ? new Date(a.later_from).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';
    var t = a.status === 'ready' ? 'Ready. Approve and SAM sends ' + (nNow === 1 ? '1 email' : nNow + ' emails') + (d.send_line ? ' from ' + d.send_line : '') + (nLater ? (nLater === 1 ? ', and 1 more' : ', and ' + nLater + ' more') + (laterDay ? ' from ' + laterDay : ' later') : '') + '.' : a.state_line || a.wait || '';
    return '<div class="bd-bar" data-bdbar><span class="t">' + e(t) + '</span>' +
      (undo ? '<button class="bd-btn" type="button" data-bddec="undo">' + I.undo + '<span>Undo <span data-bdu="' + e(a.undo_until) + '">' + left(a.undo_until) + '</span></span></button>' : '') +
      (a.status !== 'sent' && a.status !== 'approved' ? '<button class="bd-btn no" type="button" data-bddec="not">Not right because…</button>' : '') +
      (go ? '<button class="bd-btn go" type="button" data-bddec="approve">' + I.go + 'Approve and send' + e(when) + '</button>' : '') + '</div>';
  }
  function left(iso) { var ms = Math.max(0, Date.parse(iso) - Date.now()); return '(' + Math.floor(ms / 60000) + ':' + String(Math.floor(ms % 60000 / 1000)).padStart(2, '0') + ')'; }
  function sentHtml(s) {
    var x = s.sent; if (!x) return '<div class="bd-skel"></div>';
    if (!x.ok) return '<div class="bd-none">Could not load what went out. Try again in a minute.</div>';
    return '<div class="bd-line" style="font-size:14px">' + e(x.line) + '</div>' +
      (x.replies.length ? '<div class="bd-grp"><h3>Replies</h3><span>' + x.replies.length + '</span></div><div class="bd-list">' + x.replies.map(function (r) { return '<div class="bd-li2"><span><b>' + e(r.name) + '</b> <small>' + e(r.account) + '</small></span><small>' + e(r.state) + '</small></div>'; }).join('') + '</div>' : '') +
      '<div class="bd-grp"><h3>Emails</h3><span>' + x.sent.length + '</span></div>' + (x.sent.length ? '<div class="bd-list">' + x.sent.map(function (r) { return '<div class="bd-li2"><span><b>' + e(r.name) + '</b> <small>' + e(r.account) + ' · ' + e(r.wave) + '</small><br>' + e(r.subject) + '</span><small>' + e(r.state) + '</small></div>'; }).join('') + '</div>' : '<div class="bd-none">Nothing has gone out yet.</div>');
  }
  function setupHtml(s) {
    var x = s.setup; if (!x) return '<div class="bd-skel"></div>';
    if (!x.ok) return '<div class="bd-none">Could not load the setup.</div>';
    var blk = function (t, inner) { return '<div class="bd-sec"><h3>' + t + '</h3>' + inner + '</div>'; };
    return blk('The goal', '<div class="sub" style="font-size:14px;color:var(--text)">' + e(x.goal || 'No goal set.') + (x.focus ? '<br>' + e(x.focus) : '') + '</div>') +
      blk('Who sends', '<div class="sub" style="font-size:14px;color:var(--text)">' + x.who_sends.map(e).join('<br>') + '</div>') +
      blk('The rules SAM keeps', '<ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.6">' + x.rules.map(function (r) { return '<li>' + e(r) + '</li>'; }).join('') + '</ul>') +
      '<div class="bd-none">Your Samora admin changes these. Ask them in one line and they will update it.</div>';
  }
  function tick(id) {
    clearInterval(tick._t); tick._t = setInterval(function () {
      var els = document.querySelectorAll('[data-bdu]'); if (!els.length) { clearInterval(tick._t); return; }
      var gone = false;
      els.forEach(function (x) { var ms = Date.parse(x.getAttribute('data-bdu')) - Date.now(); if (ms <= 0) gone = true; else x.textContent = '(' + Math.floor(ms / 60000) + ':' + String(Math.floor(ms % 60000 / 1000)).padStart(2, '0') + ')'; });
      if (gone) { clearInterval(tick._t); var s = S[id]; load(id, { kick: false, aid: s.aid }).then(function () { render(id); }); }
    }, 1000);
  }

  // ── Actions ───────────────────────────────────────────────────────────────
  async function act(id, action, body, btn) {
    var s = S[id];
    if (btn) btn.disabled = true;
    var x = await call(action, Object.assign({ campaign_id: id, account_id: s.aid }, body || {})).catch(function () { return null; });
    if (btn) btn.disabled = false;
    if (!x || !x.ok) { toast((x && x.error) || 'That did not work. Try again.', true); return x; }
    if (x.account) { s.acct = x.account; if (s.d) { s.d.line = x.line || s.d.line; } }
    if (x.note) toast(x.note);
    var y = getY(); render(id); setY(y);
    // The list behind the account is fresh when the rep goes back to it.
    load(id, { kick: false, aid: s.aid }).then(function () { if (!busy()) { var y2 = getY(); render(id); setY(y2); } });
    return x;
  }
  function form(box, html) { box.innerHTML = '<div class="bd-form">' + html + '</div>'; var f = box.querySelector('input,textarea'); if (f) f.focus(); return box.firstChild; }
  document.addEventListener('click', async function (ev) {
    var root = ev.target.closest && ev.target.closest('.bd[data-bd]'); if (!root) return;
    var id = root.getAttribute('data-bd'), s = S[id]; if (!s) return;
    var b = ev.target.closest('button,[data-bd="view"],input[data-bdtick],input[data-blsel]'); if (!b) return;
    if (b.closest('[data-bnbox],[data-bnready]')) return;
    if (window._blPeopleClick && b.closest('[data-blp]')) { await window._blPeopleClick(id, s, b, { call: call, render: function () { var y = getY(); render(id); setY(y); }, open: function (aid) { s.tab = 'accounts'; return bdOpen(id, aid); }, toast: toast }); return; }
    var k = b.getAttribute('data-bd');
    if (k === 'home') { clearInterval(PT[id]); S[id].aid = null; try { sessionStorage.removeItem('bd_place'); } catch (_e) {} if (typeof window.sampBackToList === 'function') window.sampBackToList(); return; }
    if (k === 'list') { s.aid = null; s.acct = null; render(id); setY(0); place(id); load(id, { kick: false }).then(function () { if (!s.aid) render(id); }); return; }
    if (k === 'view') { VIEW = s.d.viewer === 'samora' ? 'rep' : 'samora'; await load(id, { kick: false, aid: s.aid }); render(id); return; }
    var t = b.getAttribute('data-bdtab'); if (t && CLASSIC[t]) { clearInterval(PT[id]); classic(id, t); return; } if (t) { s.tab = t; if (t === 'sent') s.sent = null; if (t === 'people') s.people = null; render(id); place(id); return; }
    var aid = b.getAttribute('data-bdacct'); if (aid) { b.style.opacity = '.6'; await bdOpen(id, aid); return; }
    if (b.hasAttribute('data-bdtick')) { var on = !!b.checked; b.disabled = true; var xr = await act(id, 'bd_tick', { contact_id: b.getAttribute('data-bdtick'), on: on }); if (!xr || !xr.ok) { b.checked = !on; b.disabled = false; } return; }
    var pc = b.getAttribute('data-bdpace'); if (pc) { await act(id, 'bd_pace', { pace: pc }, b); return; }
    var nd = b.getAttribute('data-bdneed');
    if (nd) {
      var inN = root.querySelector('[data-bdneedin="' + nd + '"]'), wN = inN ? inN.value.trim() : '';
      if (wN.length < 12) { toast('Write the reason in a sentence first.', true); if (inN) inN.focus(); return; }
      b.disabled = true;
      var xN = await call('be_why', { campaign_id: id, account_id: s.aid, signal_id: nd, why: wN }).catch(function () { return null; });
      b.disabled = false;
      if (!xN || !xN.ok) { toast((xN && xN.error) || 'That did not work. Try again.', true); return; }
      toast(xN.note || 'Saved.');
      await load(id, { kick: false, aid: s.aid }); var yN = getY(); render(id); setY(yN);
      return;
    }
    var sg = b.getAttribute('data-bdsig');
    if (sg === 'not') {
      var box0 = b.closest('.bd-sig').querySelector('.bd-mini');
      var f0 = form(box0, '<input class="bd-in" placeholder="Not right because… (SAM learns from it)" data-bdwhy><div class="r"><button class="bd-btn no" type="button" data-bdsig="not2" data-id="' + e(b.getAttribute('data-id')) + '">Not right</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>');
      f0.querySelector('input').onkeydown = function (k2) { if (k2.key === 'Enter') f0.querySelector('[data-bdsig="not2"]').click(); };
      return;
    }
    if (sg === 'not2') { var why = (b.closest('.bd-form').querySelector('[data-bdwhy]') || {}).value || ''; if (why.trim().length < 3) { toast('Say why, in a few words.', true); return; } await act(id, 'bd_signal', { do: 'not', signal_id: b.getAttribute('data-id'), reason: why }, b); return; }
    if (sg === 'use' || sg === 'confirm') { await act(id, 'bd_signal', { do: sg, signal_id: b.getAttribute('data-id') }, b); return; }
    if (b.hasAttribute('data-bdcancel')) { var lf = b.closest('.bd-form'); var host = lf && lf.parentNode; if (host && host.hasAttribute('data-bdform')) host.innerHTML = ''; else render(id); return; }
    if (k === 'addsig') {
      form(root.querySelector('[data-bdform="sig"]'), '<input class="bd-in" placeholder="What happened, in a sentence" data-f="fact"><div class="r"><input class="bd-in" style="flex:2 1 220px" placeholder="Link to the page (https://…)" data-f="url"><input class="bd-in" style="flex:1 1 130px" type="date" data-f="date"></div><div class="r"><button class="bd-btn go" type="button" data-bd="addsig2">Add, and write from it</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>');
      return;
    }
    if (k === 'addsig2') { var fm = b.closest('.bd-form'); var v = function (n) { return (fm.querySelector('[data-f="' + n + '"]') || {}).value || ''; }; await act(id, 'bd_signal', { do: 'add', fact: v('fact'), url: v('url'), date: v('date') }, b); return; }
    if (k === 'addp') { form(root.querySelector('[data-bdform="p"]'), '<input class="bd-in" placeholder="Their name, or paste their LinkedIn link" data-f="who"><input class="bd-in" placeholder="Their title (optional)" data-f="title"><div class="r"><button class="bd-btn go" type="button" data-bd="addp2">Add and tick</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>'); return; }
    if (k === 'addp2') { var fp = b.closest('.bd-form'); var w = fp.querySelector('[data-f="who"]').value.trim(); await act(id, 'bd_add_person', /linkedin\.com\//i.test(w) ? { linkedin_url: w, name: '', title: fp.querySelector('[data-f="title"]').value } : { name: w, title: fp.querySelector('[data-f="title"]').value }, b); return; }
    // Drop BL P2: the rep runs research herself, for every account or this one. It says what it does first.
    if (k === 'rs' || k === 'rs1') {
      var one = k === 'rs1' && s.aid;
      var rp = await call('be_research', { campaign_id: id, account_ids: one ? [s.aid] : undefined }).catch(function () { return null; });
      if (!rp || !rp.ok) { toast((rp && rp.error) || 'That did not work.', true); return; }
      var hostRs = one ? root.querySelector('[data-bdform="sig"]') : root.querySelector('[data-bdform="rs"]');
      var noteRs = one ? 'SAM looks for news at ' + (s.acct ? s.acct.account : 'this account') + ' again: its own website, job board and news. It takes a few minutes; nothing is sent.' : rp.note;
      form(hostRs, '<div style="font-size:13px;line-height:1.5">' + e(noteRs) + '</div><div class="r"><button class="bd-btn go" type="button" data-bd="' + (one ? 'rs3' : 'rs2') + '">Look for news</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>');
      return;
    }
    if (k === 'rs2' || k === 'rs3') {
      b.disabled = true;
      var rg = await call('be_research', { campaign_id: id, account_ids: k === 'rs3' && s.aid ? [s.aid] : undefined, confirm: true }).catch(function () { return null; });
      b.disabled = false;
      if (!rg || !rg.ok) { toast((rg && rg.error) || 'That did not work.', true); return; }
      toast(k === 'rs3' ? 'SAM is looking for news there now. It shows here in a few minutes.' : (rg.note || 'Research started.') + ' New news shows here as SAM finds it.');
      var fm = b.closest('.bd-form'); if (fm && fm.parentNode) fm.parentNode.innerHTML = '';
      await load(id, { kick: false, aid: s.aid }); var yR = getY(); render(id); setY(yR); poll(id);
      return;
    }
    if (k === 'more') {
      var pv = await call('bd_find_more', { campaign_id: id, account_id: s.aid }).catch(function () { return null; });
      if (!pv || !pv.ok) { toast((pv && pv.error) || 'That did not work.', true); return; }
      form(root.querySelector('[data-bdform="p"]'), '<div style="font-size:13px;line-height:1.5">' + e(pv.note) + '</div><div class="r">' + (pv.left ? '<button class="bd-btn go" type="button" data-bd="more2">Find more people</button>' : '') + '<button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>');
      return;
    }
    if (k === 'more2') { await act(id, 'bd_find_more', { confirm: true }, b); return; }
    // Drop BG: the owner's plugin reads the profiles SAM has not read here, and the company page.
    if (k === 'li') {
      var lv = await call('bd_li_read', { campaign_id: id, account_id: s.aid }).catch(function () { return null; });
      if (!lv || !lv.ok) { toast((lv && lv.error) || 'That did not work.', true); return; }
      form(root.querySelector('[data-bdform="li"]'), '<div style="font-size:13px;line-height:1.5">' + e(lv.note) + '</div><div class="r">' + (lv.n ? '<button class="bd-btn go" type="button" data-bd="li2">Read them</button>' : '') + '<button class="bd-btn" type="button" data-bdcancel>Not now</button></div>');
      return;
    }
    if (k === 'li2') { await act(id, 'bd_li_read', { confirm: true }, b); return; }
    var rv = b.getAttribute('data-bdreveal');
    if (rv) { var pr = await call('bd_reveal', { campaign_id: id, account_id: s.aid, contact_id: rv }).catch(function () { return null; }); if (!pr || !pr.ok) { toast((pr && pr.error) || 'That did not work.', true); return; } if (!pr.preview) { await act(id, 'bd_accounts', { kick: false }); return; } var hostR = b.closest('.bd-mini'); form(hostR, '<div style="font-size:13px">' + e(pr.note) + '</div><div class="r"><button class="bd-btn go" type="button" data-bdreveal2="' + e(rv) + '">Find it</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>'); return; }
    var rv2 = b.getAttribute('data-bdreveal2'); if (rv2) { await act(id, 'bd_reveal', { contact_id: rv2, confirm: true }, b); return; }
    var ed = b.getAttribute('data-bdedit');
    if (ed) {
      var p = (s.acct.people || []).find(function (x) { return x.contact_id === ed; }); if (!p || !p.email) return;
      var parts = splitBody(p.email.body);
      var fe = form(root.querySelector('[data-bdform="m' + ed + '"]'), '<input class="bd-in" data-f="subject" value="' + e(p.email.subject) + '"><textarea class="bd-in" data-f="body">' + e(parts.text) + '</textarea>' + (p.note ? '<textarea class="bd-in" style="min-height:70px" data-f="note" maxlength="300">' + e(p.note.text) + '</textarea>' : '') + '<div class="r"><button class="bd-btn go" type="button" data-bdsave="' + e(ed) + '">Save</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>');
      fe._tail = parts.tail;
      return;
    }
    var sv = b.getAttribute('data-bdsave');
    if (sv) { var fs = b.closest('.bd-form'); var body = { contact_id: sv, subject: fs.querySelector('[data-f="subject"]').value, body: joinBody(fs.querySelector('[data-f="body"]').value, fs._tail) }; var nt = fs.querySelector('[data-f="note"]'); if (nt) body.note = nt.value; await act(id, 'bd_edit', body, b); return; }
    var re = b.getAttribute('data-bdre');
    if (re) { form(root.querySelector('[data-bdform="m' + re + '"]'), '<input class="bd-in" placeholder="What should change? For example: shorter, and ask about go-live dates" data-f="ins"><div class="r"><button class="bd-btn go" type="button" data-bdre2="' + e(re) + '">Write it again</button><button class="bd-btn q" type="button" data-bdcancel>Cancel</button></div>'); return; }
    var re2 = b.getAttribute('data-bdre2'); if (re2) { await act(id, 'bd_rewrite', { contact_id: re2, instruction: b.closest('.bd-form').querySelector('[data-f="ins"]').value }, b); return; }
    var dc = b.getAttribute('data-bddec');
    if (dc === 'approve') { var x = await act(id, 'bd_decide', { decision: 'approve' }, b); return x; }
    if (dc === 'undo') { await act(id, 'bd_decide', { decision: 'undo' }, b); return; }
    if (dc === 'not') {
      var bar = b.closest('[data-bdbar]');
      bar.innerHTML = '<input class="bd-in" style="flex:1 1 260px;background:#fff;color:#2A1B12" placeholder="Not right because… (SAM turns it into a rule)" data-bdnot><button class="bd-btn no" type="button" data-bddec="not2">Not right</button><button class="bd-btn" type="button" data-bdcancel>Cancel</button>';
      var inp = bar.querySelector('input'); inp.focus(); inp.onkeydown = function (k2) { if (k2.key === 'Enter') bar.querySelector('[data-bddec="not2"]').click(); };
      return;
    }
    if (dc === 'not2') { var r0 = b.closest('[data-bdbar]').querySelector('[data-bdnot]').value; if (r0.trim().length < 3) { toast('Say why, in a few words.', true); return; } await act(id, 'bd_decide', { decision: 'not', reason: r0 }, b); return; }
  });
  document.addEventListener('keydown', function (ev) { var t = ev.target; if (t && t.matches && t.matches('.bd-sw') && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); t.click(); } });
  function splitBody(html) {
    var h = String(html || ''), i = h.search(/<br\s*\/?>\s*<br\s*\/?>\s*(Best|Thanks|Regards|Cheers|Kind regards|Best regards)[^<]{0,30}<br/i);
    var core = i > 0 ? h.slice(0, i) : h, tail = i > 0 ? h.slice(i) : '';
    var text = core.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>\s*<p[^>]*>/gi, '\n\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
    return { text: text, tail: tail };
  }
  function joinBody(text, tail) { return e(String(text || '').trim()).replace(/\n/g, '<br>') + (tail || ''); }

  // ── Links: ?sampaign=<id>&account=<id>, ?review=<id>, and the place kept across an update ──
  (function deepLink() {
    var q = null; try { q = new URLSearchParams(location.search); } catch (_e) { q = null; }
    var id = q && (q.get('sampaign') || q.get('review')), aid = q && q.get('account'), qtab = q && q.get('tab');
    var kept = null; try { kept = JSON.parse(sessionStorage.getItem('bd_place') || 'null'); } catch (_e) { kept = null; }
    if (!id && kept && kept.id && Date.now() - (kept.at || 0) < 6 * 3600000) { id = kept.id; aid = kept.aid; if (kept.org && !ORG) ORG = kept.org; }
    if (!id) return;
    var n = 0, t = setInterval(function () {
      n++;
      var signed = typeof _sampEdge === 'function' && document.getElementById('sampDetailPage') && (typeof profile !== 'undefined' && profile);
      if (signed) {
        clearInterval(t);
        try { var keepOrg = ORG ? '?org=' + encodeURIComponent(ORG) : ''; history.replaceState(null, '', location.pathname + keepOrg); } catch (_e) {}
        try { if (typeof switchTab === 'function') switchTab('sampaign'); } catch (_e) {}
        bdOpen(id, aid || null, kept && kept.id === id ? kept.y : 0).then(function (ok) { if (!ok && typeof origOpen === 'function') origOpen(id); if (qtab === 'people' && S[id] && !aid) { S[id].tab = 'people'; S[id].people = null; render(id); } else if (kept && kept.tab && S[id] && !aid) { S[id].tab = kept.tab; render(id); } });
      }
      if (n > 80) clearInterval(t);
    }, 250);
  })();

  // ── BD4: the app updates itself, keeps the rep's place, and never asks for a refresh ──
  var REL = (function () { var m = (document.querySelector('script[src*="/js/app-bd.js"]') || {}).src || ''; var r = m.match(/[?&]v=([^&]+)/); return r ? r[1] : ''; })();
  var lastInput = Date.now(), pending = false;
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (k) { window.addEventListener(k, function () { lastInput = Date.now(); }, { passive: true, capture: true }); });
  function quiet() { return Date.now() - lastInput > 20000 && !busy() && !document.querySelector('.bd-form,[data-bdnot]'); }
  function reloadSoon() {
    if (pending) return; pending = true;
    var go = function () {
      if (!quiet() && !document.hidden) { setTimeout(go, 5000); return; }
      if (window._sampOpenId && S[window._sampOpenId]) place(window._sampOpenId);
      location.reload();
    };
    setTimeout(go, 1500);
  }
  window.showUpdateBanner = function () { reloadSoon(); };
  try { showUpdateBanner = window.showUpdateBanner; } catch (_e) {}
  async function check() {
    try {
      var r = await fetch('/index.html', { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } });
      if (!r.ok) return;
      var t = await r.text();
      var m = t.match(/\/js\/app-bd\.js\?v=([^"'&]+)/);
      if (m && REL && m[1] !== REL) reloadSoon();
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) { var reg = await navigator.serviceWorker.getRegistration(); if (reg) reg.update().catch(function () {}); }
    } catch (_e) {}
  }
  setTimeout(check, 4000);
  setInterval(check, 5 * 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  window._bdCheckUpdate = check;
  // Restored place after an update: scroll back where the rep was.
  try { var kp = JSON.parse(sessionStorage.getItem('bd_place') || 'null'); if (kp && !kp.id && kp.y) setTimeout(function () { setY(kp.y); }, 800); } catch (_e) {}
})();
