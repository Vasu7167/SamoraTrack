// Drop BN (23 Dec 2026): the rep runs the rollout herself.
// One Outbox (Waiting for you, Scheduled, Gone) with the From of every email and why
// each time; the plan shown before anything is approved; move, hold, pause; LinkedIn
// hours, tonight as well, the note limit asked once, and invites by hand; results
// where every number opens its list; Find people asks first and keeps non-buyers in
// "Others we found"; WhatsApp opens her own WhatsApp; Practice; the rep's time zone;
// "things before you start"; a manager's read-only team view.
(function () {
  'use strict';
  if (window._bnLoaded) return; window._bnLoaded = true;
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ORG = null; try { ORG = new URLSearchParams(location.search).get('org'); } catch (_e) { ORG = null; }
  var RAW = null; // the edge call without BN's gates (set below)
  function edge(action, body) { var b = Object.assign({}, body || {}); if (ORG) b.org_id = ORG; return (RAW || window._sampEdge)(action, b); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }

  (function css() {
    if (document.getElementById('bnCss')) return;
    var st = document.createElement('style'); st.id = 'bnCss';
    st.textContent =
      '.bn-ov{position:fixed;inset:0;z-index:10050;background:rgba(15,10,5,.45);display:flex;align-items:flex-start;justify-content:center;padding:6vh 12px;overflow:auto}' +
      '.bn-md{background:var(--card,#fff);color:var(--text);border:1px solid var(--border);border-radius:16px;box-shadow:0 18px 60px rgba(0,0,0,.25);width:min(720px,100%);padding:18px 18px 14px;max-height:none}' +
      '.bn-md.wide{width:min(1040px,100%)}.bn-md h3{margin:0 0 6px;font-size:17px}.bn-md .sub{font-size:13px;color:var(--text2);line-height:1.5;margin-bottom:10px}' +
      '.bn-md .act{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:14px}' +
      '.bn-opt{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--border);border-radius:12px;margin-bottom:6px;cursor:pointer;font-size:13.5px;line-height:1.45}.bn-opt.on{border-color:#B8860B;background:rgba(184,134,11,.08)}.bn-opt input{margin-top:3px}' +
      '.bn-tbl{width:100%;border-collapse:collapse;font-size:12.5px}.bn-tbl th{text-align:left;font-weight:650;color:var(--text2);padding:5px 6px;border-bottom:1px solid var(--border);white-space:nowrap}.bn-tbl td{padding:6px;border-bottom:1px solid var(--border);vertical-align:top}' +
      '.bn-scroll{max-height:46vh;overflow:auto;border:1px solid var(--border);border-radius:10px}' +
      '.bn-warn{font-size:12.5px;padding:8px 10px;border-radius:10px;background:rgba(200,150,30,.14);color:var(--text);margin:6px 0;line-height:1.45}.bn-bad{background:rgba(192,80,77,.12)}.bn-ok{background:rgba(46,125,50,.1)}' +
      '.bn-strip{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px}.bn-strip button{all:unset;cursor:pointer;border:1px solid var(--border);border-radius:12px;padding:7px 11px;font-size:12.5px;color:var(--text2);line-height:1.25}.bn-strip button b{display:block;font-size:17px;color:var(--text)}.bn-strip button:hover,.bn-strip button:focus-visible{border-color:#B8860B;outline:none}' +
      '.bn-tabs{display:flex;gap:4px;border-bottom:1px solid var(--border);margin:6px 0 10px;flex-wrap:wrap}.bn-tabs button{all:unset;cursor:pointer;font-size:13.5px;font-weight:700;padding:9px 12px;color:var(--text2);border-bottom:2px solid transparent}.bn-tabs button.on{color:var(--text);border-bottom-color:#B8860B}.bn-tabs small{margin-left:6px;font-weight:650;opacity:.8}' +
      '.bn-row{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:4px 10px;padding:10px 12px;border:1px solid var(--border);border-radius:12px;margin-bottom:6px;align-items:start}.bn-row.nosel{grid-template-columns:minmax(0,1fr) auto}' +
      '.bn-row .n b{font-size:14px}.bn-row .n small{color:var(--text2);margin-left:6px;font-size:12.5px}.bn-row .m{font-size:12.5px;color:var(--text2);margin-top:3px;line-height:1.45}.bn-row .m b{color:var(--text);font-weight:650}' +
      '.bn-row .r{display:flex;flex-direction:column;align-items:flex-end;gap:5px;font-size:12px;text-align:right}.bn-row .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}' +
      '.bn-st{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;white-space:nowrap;background:rgba(127,127,127,.12)}.bn-st.w{background:rgba(200,150,30,.16);color:#8a5d00}.bn-st.s{background:rgba(46,125,50,.12);color:#2E7D32}.bn-st.f{background:rgba(192,80,77,.12);color:#C0504D}' +
      '.bn-body{font-size:13px;line-height:1.55;border-left:3px solid var(--border);padding:6px 10px;margin-top:6px;max-height:260px;overflow:auto}' +
      '.bn-bar{position:sticky;bottom:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--border);box-shadow:0 6px 24px rgba(0,0,0,.12);margin-top:10px;z-index:2}.bn-bar .t{flex:1 1 160px;font-size:13px;font-weight:650}' +
      '.bn-pane{border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:13px;line-height:1.5}.bn-pane h4{margin:0 0 4px;font-size:12px;letter-spacing:.03em;text-transform:uppercase;color:var(--text2)}.bn-pane .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}' +
      '.bn-ready{border:1px solid #B8860B;border-radius:14px;padding:12px 14px;margin:0 0 12px;font-size:13px}.bn-ready h4{margin:0 0 6px;font-size:14px}.bn-ready .i{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--border)}.bn-ready .i span{flex:1 1 220px}' +
      '.bn-in{font:inherit;font-size:13px;padding:7px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg,#fff);color:var(--text);min-width:0}' +
      '.bn-row .m a,.bn-pane a{color:#B8860B;text-decoration:underline;text-underline-offset:2px}' +
      '.bn-lnk{all:unset;cursor:pointer;color:#B8860B;font-weight:650;font-size:12.5px}.bn-lnk:hover{text-decoration:underline}' +
      '.bn-chk{display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px solid var(--border);font-size:13px}.bn-chk:first-child{border-top:0}.bn-chk i{width:18px;height:18px;border-radius:99px;border:2px solid var(--border);flex:0 0 18px}.bn-chk.on i{background:#2E7D32;border-color:#2E7D32}' +
      '@media (max-width:640px){.bn-row{grid-template-columns:22px minmax(0,1fr)}.bn-row.nosel{grid-template-columns:minmax(0,1fr)}.bn-row .r{grid-column:2;align-items:flex-start;text-align:left;flex-direction:row;flex-wrap:wrap}.bn-row.nosel .r{grid-column:1}.bn-md{padding:14px}.bn-tbl .hm{display:none}}';
    document.head.appendChild(st);
  })();

  // ── A dialog that answers a question. Resolves with the pressed key, or null. ──
  function dialog(html, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var ov = document.createElement('div'); ov.className = 'bn-ov';
      ov.innerHTML = '<div class="bn-md' + (opts.wide ? ' wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + e(opts.label || 'SAM') + '">' + html + '</div>';
      var prev = document.activeElement;
      function done(k) { document.removeEventListener('keydown', key, true); ov.remove(); try { if (prev && prev.focus) prev.focus(); } catch (_e) {} resolve(k); }
      function key(ev) { if (ev.key === 'Escape') { ev.preventDefault(); done(null); } }
      document.addEventListener('keydown', key, true);
      ov.addEventListener('click', async function (ev) {
        if (ev.target === ov && !opts.sticky) { done(null); return; }
        var b = ev.target.closest('[data-bnk]'); if (!b) { if (opts.onClick) opts.onClick(ev, ov, done); return; }
        var k = b.getAttribute('data-bnk');
        if (opts.before) { var ok = await opts.before(k, ov, b); if (ok === false) return; }
        done(k === 'cancel' ? null : k);
      });
      ov.addEventListener('change', function (ev) { if (opts.onChange) opts.onChange(ev, ov); });
      document.body.appendChild(ov);
      var f = ov.querySelector('[data-bnfocus]') || ov.querySelector('[data-bnk]'); if (f) setTimeout(function () { try { f.focus(); } catch (_e) {} }, 30);
      if (opts.mounted) opts.mounted(ov, done);
    });
  }
  window._bnDialog = function (h, o) { return dialog(h, o); }; window._bnBtns = function (l) { return btns(l); };
  function btns(list) { return '<div class="act">' + list.map(function (b) { return '<button type="button" class="bd-btn ' + (b[2] || '') + '" data-bnk="' + b[0] + '"' + (b[3] ? ' data-bnfocus' : '') + '>' + e(b[1]) + '</button>'; }).join('') + '</div>'; }

  // ── BN11: the plan, before anything is approved ──
  async function planGate(cid, ids, launch) {
    var q = { campaign_id: cid }; if (ids && ids.length) q.ids = ids; else if (launch) q.launch = launch;
    var p = await edge('bn_plan', q).catch(function () { return null; });
    if (!p || !p.ok) { if (p && p.error) toast(p.error, true); return p && /Nothing is waiting/.test(String(p.line || '')) ? 'fastest' : null; }
    if (!p.count && !(p.held || []).length) return 'fastest';
    var mode = 'fastest';
    var mb = p.by_mailbox ? Object.keys(p.by_mailbox).map(function (k) { return e(k) + ' ' + p.by_mailbox[k]; }).join(', ') : '';
    var rows = (p.rows || []).slice(0, 60).map(function (r) { return '<tr><td><b>' + e(r.name) + '</b><div style="color:var(--text2)">' + e(r.account) + '</div></td><td class="hm">' + e(r.step) + '</td><td>' + e(r.from) + '</td><td>' + e(r.when) + '<div style="color:var(--text2)">' + e(r.why || '') + '</div></td></tr>'; }).join('');
    var held = (p.held || []).length ? '<div class="bn-warn bn-bad"><b>Held, not sent:</b> ' + p.held.map(function (h) { return e(h.name) + ' (' + e(h.why) + ')'; }).join(', ') + '</div>' : '';
    var html = '<h3>Here is the plan</h3><div class="sub">' + e(p.split || '') + '</div>' +
      '<label class="bn-opt on" data-bnmode="fastest"><input type="radio" name="bnmode" value="fastest" checked><span><b>Fastest</b> (recommended)<br>' + e(p.line) + '</span></label>' +
      (p.other && p.other.line ? '<label class="bn-opt" data-bnmode="spread"><input type="radio" name="bnmode" value="spread"><span><b>Spread over more days</b><br>' + e(p.other.line) + '</span></label>' : '') +
      held + (mb ? '<div class="sub" style="margin:8px 0 4px">From: ' + mb + '</div>' : '') +
      (rows ? '<div class="bn-scroll"><table class="bn-tbl"><thead><tr><th>To</th><th class="hm">Step</th><th>From</th><th>When, and why</th></tr></thead><tbody>' + rows + '</tbody></table></div>' + ((p.rows || []).length > 60 ? '<div class="sub" style="margin-top:4px">And ' + ((p.rows || []).length - 60) + ' more.</div>' : '') : '') +
      ((p.rules || []).filter(Boolean).length ? '<div class="sub" style="margin-top:8px">' + p.rules.filter(Boolean).map(e).join('<br>') + '</div>' : '') +
      btns([['cancel', 'Not yet', 'q'], ['go', 'Approve ' + pl(p.count || 0, 'email'), 'go', true]]);
    var k = await dialog(html, { wide: true, label: 'The plan', onChange: function (ev, ov) { if (ev.target.name === 'bnmode') { mode = ev.target.value; ov.querySelectorAll('.bn-opt').forEach(function (o) { o.classList.toggle('on', o.getAttribute('data-bnmode') === mode); }); } } });
    return k === 'go' ? mode : null;
  }
  function draftIdsFor(cid, aid) {
    try { var s = (window._bdS || {})[cid]; var a = s && s.acct; if (!a || (aid && String(a.account_id || s.aid) !== String(aid))) return null; return (a.people || []).filter(function (p) { return p.ticked !== false && p.wave !== 'later' && p.email && p.email.status === 'draft' && p.email.id; }).map(function (p) { return p.email.id; }); } catch (_e) { return null; }
  }

  // ── BN20: who to hunt, confirmed before any search ──
  async function targetsGate(cid) {
    var t = await edge('bn_targets', { campaign_id: cid }).catch(function () { return null; });
    if (!t || !t.ok) { toast((t && t.error) || 'Could not load who SAM will hunt.', true); return false; }
    if (t.confirmed) return true;
    var J = function (a) { return e((a || []).join(', ')); };
    var html = '<h3>Who should SAM find?</h3><div class="sub">Check this once for this SAMpaign. SAM searches only for these. ' + e(t.source) + '.</div>' +
      (t.warning ? '<div class="bn-warn bn-bad">' + e(t.warning) + '</div>' : '') +
      '<label style="display:block;font-size:12.5px;font-weight:650;margin:8px 0 3px">Titles</label><textarea class="bn-in" style="width:100%;min-height:54px" data-bnt="titles">' + J(t.titles) + '</textarea>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:6px">' +
      '<label style="font-size:12.5px;font-weight:650">Seniority<input class="bn-in" style="width:100%" data-bnt="seniorities" value="' + J(t.seniorities) + '"></label>' +
      '<label style="font-size:12.5px;font-weight:650">Departments<input class="bn-in" style="width:100%" data-bnt="departments" value="' + J(t.departments) + '"></label>' +
      '<label style="font-size:12.5px;font-weight:650">Location<input class="bn-in" style="width:100%" data-bnt="locations" value="' + J(t.locations) + '" placeholder="Leave empty for anywhere"></label>' +
      '<label style="font-size:12.5px;font-weight:650">People per company<input class="bn-in" style="width:100%" type="number" min="1" max="25" data-bnt="per_company" value="' + e(t.per_company || 15) + '"></label></div>' +
      '<div class="sub" style="margin-top:8px">People who match but are not buyers go to "Others we found", so you can still add them. People with no email are LinkedIn only.</div>' +
      btns([['cancel', 'Not now', 'q'], ['go', 'These are right, find people', 'go', true]]);
    var res = null;
    var k = await dialog(html, { label: 'Who to find', sticky: true, before: async function (key, ov, b) {
      if (key !== 'go') return true;
      var g = function (n) { var el = ov.querySelector('[data-bnt="' + n + '"]'); return el ? el.value : ''; };
      var L = function (v) { return String(v || '').split(/,|\n/).map(function (x) { return x.trim(); }).filter(Boolean); };
      if (!L(g('titles')).length && !L(g('departments')).length) { toast('Add at least one title or department.', true); return false; }
      b.disabled = true;
      res = await edge('bn_targets_confirm', { campaign_id: cid, targets: { titles: L(g('titles')), seniorities: L(g('seniorities')), departments: L(g('departments')), locations: L(g('locations')), per_company: parseInt(g('per_company'), 10) || 15 } }).catch(function () { return null; });
      b.disabled = false;
      if (!res || !res.ok) { toast((res && res.error) || 'Could not save. Try again.', true); return false; }
      return true;
    } });
    if (k === 'go' && res && res.note) toast(res.note);
    return k === 'go';
  }

  // ── The gates sit around every call, so every screen gets them ──
  (function wrap() {
    if (typeof window._sampEdge !== 'function' || window._sampEdge._bn) return;
    var orig = window._sampEdge; RAW = orig;
    var w = async function (action, body) {
      var b = Object.assign({}, body || {});
      var skip = b._bnSkip; delete b._bnSkip; delete b._bnRetry;
      if (!skip) {
        if (action === 'bd_decide' && b.decision === 'approve' && b.campaign_id) {
          var ids = draftIdsFor(b.campaign_id, b.account_id);
          if (ids && ids.length) { var m = await planGate(b.campaign_id, ids); if (!m) return { ok: false, error: 'Not approved yet. Nothing was sent.', bn_cancel: true }; b.mode = m; }
        }
        if (action === 'schedule_sampaign_drafts' && b.campaign_id && !b.dry_run && !b.legacy && !b.per_day && !b.assign && !b.start_at) {
          var m2 = await planGate(b.campaign_id, Array.isArray(b.ids) ? b.ids : null, b.launch);
          if (!m2) return { ok: false, error: 'Not approved yet. Nothing was sent.', bn_cancel: true };
          b.mode = m2;
        }
      }
      var r = await orig.call(this, action, b);
      if (action === 'set_sampaign_sequence' && r && r.ok && r.bn_note) setTimeout(function () { toast(r.bn_note); }, 1200);
      if (r && r.needs_confirm && /hunt/i.test(String(r.error || '')) && b.campaign_id && !(body && body._bnRetry)) {
        var ok = await targetsGate(b.campaign_id);
        if (!ok) return { ok: false, error: 'Nothing searched. Check who SAM will hunt first.', bn_cancel: true };
        return w.call(this, action, Object.assign({}, body, { _bnRetry: true, _bnSkip: true }));
      }
      return r;
    };
    w._bn = true; w._bm = orig._bm; w._bmClear = orig._bmClear;
    window._sampEdge = w; try { _sampEdge = w; } catch (_e) {}
    // The old "Pull more profiles" goes straight to the server: ask first there too.
    if (typeof window.scoutSampaignContacts === 'function' && !window.scoutSampaignContacts._bn) {
      var os = window.scoutSampaignContacts;
      var ns = async function (cid) { var t = await edge('bn_targets', { campaign_id: cid }).catch(function () { return null; }); if (t && t.ok && !t.confirmed) { var ok = await targetsGate(cid); if (!ok) return; } return os.apply(this, arguments); };
      ns._bn = true; window.scoutSampaignContacts = ns; try { scoutSampaignContacts = ns; } catch (_e) {}
    }
  })();

  // ── BN39: the rep's own clock ──
  var ZONES = ['Asia/Kolkata', 'Asia/Dubai', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney', 'Europe/London', 'Europe/Berlin', 'Europe/Paris', 'Africa/Johannesburg', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Sao_Paulo', 'America/Mexico_City'];
  async function tzDialog() {
    var cur = await edge('bn_rep_tz', {}).catch(function () { return null; });
    var mine = ''; try { mine = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_e) {}
    var list = ZONES.slice(); if (mine && list.indexOf(mine) < 0) list.unshift(mine); if (cur && cur.tz && list.indexOf(cur.tz) < 0) list.unshift(cur.tz);
    var html = '<h3>Your time zone</h3><div class="sub">Every time SAM shows you is in this zone. ' + (cur && cur.ok ? 'Now ' + e(cur.now) + '.' : '') + '</div>' +
      '<select class="bn-in" style="width:100%" data-bnz>' + list.map(function (z) { return '<option value="' + e(z) + '"' + ((cur && cur.tz === z) || (!(cur && cur.tz) && z === mine) ? ' selected' : '') + '>' + e(z.replace(/_/g, ' ')) + (z === mine ? ' (this device)' : '') + '</option>'; }).join('') + '</select>' +
      btns([['cancel', 'Cancel', 'q'], ['go', 'Save', 'go', true]]);
    var val = null;
    var k = await dialog(html, { label: 'Time zone', before: function (key, ov) { val = ov.querySelector('[data-bnz]').value; return true; } });
    if (k !== 'go') return false;
    var r = await edge('bn_rep_tz', { tz: val }).catch(function () { return null; });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not save.', true); return false; }
    toast('Saved. Times now show in ' + r.label + '.'); return true;
  }

  // ── BN21: the Outbox ──
  var OB = {};
  function qOf(st) { return st.cid ? { campaign_id: st.cid } : st.rep ? { rep_id: st.rep } : {}; }
  function obLoad(st, done) {
    st.busy = true;
    var q = qOf(st);
    Promise.all([
      edge('bn_outbox', q).catch(function () { return null; }),
      edge('bn_results', Object.assign({ range: st.range || 'all' }, q)).catch(function () { return null; }),
      edge('bn_li_state', st.rep ? { user_id: st.rep } : {}).catch(function () { return null; })
    ]).then(function (a) { st.busy = false; st.d = a[0] || { ok: false }; st.r = a[1]; st.li = a[2]; st.at = Date.now(); done(); });
  }
  function stCls(s) { return /^Waiting/.test(s) ? 'w' : /^(Sent|Scheduled|Approved|Accepted|Replied)/.test(s) ? 's' : /^(Failed|Bounced|Held)/.test(s) ? 'f' : ''; }
  function obStrip(st) {
    var r = st.r; if (!r || !r.ok || !r.strip) return '';
    var S = r.strip, em = S.email || {}, li = S.linkedin || {}, wa = S.whatsapp || {};
    var cell = function (k, n, label, sub) { return '<button type="button" data-bnlist="' + k + '" title="Open the list"><b>' + e(n) + '</b>' + e(label) + (sub ? '<br><small>' + e(sub) + '</small>' : '') + '</button>'; };
    return '<div class="bn-strip" role="group" aria-label="Results">' +
      cell('sent', em.sent || 0, 'Emails sent') + cell('replied', em.replied || 0, 'Replied', em.reply_line) + cell('bounced', em.bounced || 0, 'Bounced', em.bounce_line) +
      cell('li_invites', li.invites || 0, 'Invites sent') + cell('li_accepted', li.accepted || 0, 'Accepted', 'checked ' + (li.accepted_checked || '')) + (li.failed ? cell('li_failed', li.failed, 'Invites failed') : '') +
      (wa.sent || wa.not_on ? cell('wa_sent', wa.sent || 0, 'WhatsApp sent') : '') + (S.meetings ? cell('meetings', S.meetings, 'Meetings') : '') +
      '<span style="align-self:center;display:flex;gap:6px;flex-wrap:wrap"><select class="bn-in" data-bnrange aria-label="Period"><option value="all"' + (st.range === 'all' || !st.range ? ' selected' : '') + '>All time</option><option value="7d"' + (st.range === '7d' ? ' selected' : '') + '>Last 7 days</option><option value="today"' + (st.range === 'today' ? ' selected' : '') + '>Today</option></select>' +
      '<button type="button" class="bn-lnk" data-bnob="csv">Download CSV</button></span></div>';
  }
  function liPane(st) {
    var L = st.li; if (!L || !L.ok) return '';
    var w = L.window || {};
    var mis = L.mismatch ? '<div class="bn-warn">' + e(L.mismatch.line) + '<div class="acts" style="margin-top:6px"><button class="bd-btn" type="button" data-bnob="plan_ok" data-plan="detected">Use what the plugin sees</button><button class="bd-btn q" type="button" data-bnob="plan_ok" data-plan="mine">Keep ' + e(L.mismatch.yours) + '</button></div></div>' : '';
    var nl = L.note_limit && L.note_limit.reached && !L.note_limit.decided ? '<div class="bn-warn">LinkedIn says you have used this month\'s invites with a note. Send the rest without a note? SAM sends the note as the first message once they accept.<div class="acts" style="margin-top:6px"><button class="bd-btn go" type="button" data-bnob="note" data-v="no_note">Send without a note</button><button class="bd-btn q" type="button" data-bnob="note" data-v="wait">Wait until the limit resets</button></div></div>' : '';
    return '<div class="bn-pane"><h4>LinkedIn</h4><div>Your hours: <b>' + e(w.label || '') + '</b>. ' + e(w.open ? 'Open now' + (w.until ? ', until ' + w.until : '') + '.' : (w.why || '')) + '</div>' +
      '<div style="color:var(--text2)">' + e(L.allowance || '') + (L.plan ? ' Plan: ' + e(L.plan) + '.' : '') + '</div>' + (L.stopped ? '<div class="bn-warn bn-bad">' + e(L.stopped) + (st.rep ? '' : '<div class="acts" style="margin-top:6px"><button class="bd-btn go" type="button" data-bnob="li_retry">Try again</button></div>') + '</div>' : '') + mis + nl +
      (st.rep ? '' : '<div class="acts"><button class="bd-btn" type="button" data-bnob="hours">Change hours</button><button class="bd-btn" type="button" data-bnob="tonight">Send tonight as well</button></div>') + '</div>';
  }
  function rowWaiting(x, st) {
    var sel = st.sel[x.id] ? ' checked' : '';
    var open = st.open[x.id];
    var sig = x.signal ? '<div class="m">Opens with: ' + (x.signal.url ? '<a href="' + e(x.signal.url) + '" target="_blank" rel="noopener">' + e(x.signal.fact) + '</a>' : e(x.signal.fact)) + ' <span style="opacity:.8">(' + e(x.signal.grade) + ' signal' + (x.signal.applies && x.signal.applies !== 'everyone' ? ', applies to ' + e(x.signal.applies) : '') + ')</span></div>' : x.kind === 'email' && x.launch === 1 && x.industry ? '<div class="m">An industry email: no news about the company.</div>' : '';
    var warn = x.warning ? '<div class="bn-warn">' + e(x.warning) + '<div class="acts" style="margin-top:6px">' + (x.kind === 'email' ? '<button class="bd-btn" type="button" data-bnob="industry" data-cid="' + e(x.contact_id) + '" data-camp="' + e(x.campaign_id) + '">Make it an industry email</button>' : '') + (x.signal ? '<button class="bd-btn q" type="button" data-bnob="notright" data-aid="' + e(x.account_id) + '" data-sid="' + e(x.signal.id) + '" data-camp="' + e(x.campaign_id) + '">This news is not right</button>' : '') + '</div></div>' : '';
    var acts = '';
    if (x.kind === 'email') acts = '<button class="bn-lnk" type="button" data-bnob="toggle" data-id="' + e(x.id) + '">' + (open ? 'Hide the email' : 'Read the email') + '</button>' + (x.account_id && st.cid ? ' · <button class="bn-lnk" type="button" data-bnob="acct" data-aid="' + e(x.account_id) + '">Open the account to change it</button>' : '');
    if (x.kind === 'whatsapp') acts = st.rep ? '' : '<div class="acts"><button class="bd-btn go" type="button" data-bnob="wa" data-key="' + e(x.id) + '" data-camp="' + e(x.campaign_id) + '">Open in WhatsApp</button><button class="bd-btn q" type="button" data-bnob="wa_done" data-v="not_on_whatsapp" data-key="' + e(x.id) + '" data-camp="' + e(x.campaign_id) + '">Not on WhatsApp</button><button class="bd-btn q" type="button" data-bnob="wa_done" data-v="skip" data-key="' + e(x.id) + '" data-camp="' + e(x.campaign_id) + '">Skip</button></div>';
    if (x.kind === 'linkedin') acts = '<div class="m">' + (x.note ? 'Note: ' + e(x.note) : 'No note.') + '</div>' + (x.account_id && st.cid ? '<button class="bn-lnk" type="button" data-bnob="acct" data-aid="' + e(x.account_id) + '">Approve it in the account</button>' : '');
    var can = x.kind === 'email' && !st.rep;
    return '<div class="bn-row' + (can ? '' : ' nosel') + '">' + (can ? '<input type="checkbox" data-bnsel="' + e(x.id) + '"' + sel + ' aria-label="Pick ' + e(x.name) + '">' : '') +
      '<div><div class="n"><b>' + e(x.name) + '</b><small>' + e([x.title, x.account].filter(Boolean).join(' · ')) + '</small></div>' +
      '<div class="m"><b>' + e(x.step) + '</b>' + (x.subject ? ': ' + e(x.subject) : '') + (st.cid ? '' : ' <span style="opacity:.8">in ' + e(x.campaign) + '</span>') + '</div>' +
      (x.kind === 'email' ? '<div class="m">From: <b>' + e(x.from_line) + '</b></div>' : '') + sig + warn + (x.edited ? '<div class="m">Changed by a person. SAM does not rewrite it.</div>' : '') +
      (open && x.body ? '<div class="bn-body">' + String(x.body).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+=/gi, ' data-x=') + '</div>' : '') + acts + '</div>' +
      '<div class="r"><span class="bn-st w">' + e(x.state) + '</span></div></div>';
  }
  // Drop BO (BO7, BO8): a held invite says why, with Fix and Send without a note; a lined-up invite can go now.
  function boLiActs(x, st) {
    if (x.kind !== 'linkedin' || x.li_kind !== 'invite' || st.rep || !x.contact_id) return '';
    var ds = ' data-camp="' + e(x.campaign_id) + '" data-cid="' + e(x.contact_id) + '"';
    if (x.held) return '<div class="acts">' + (x.account_id ? '<button class="bd-btn" type="button" data-bnob="li_fix" data-aid="' + e(x.account_id) + '"' + ds + '>Fix</button>' : '') + '<button class="bd-btn" type="button" data-bnob="li_plain"' + ds + '>Send without a note</button></div>';
    if (x.linkedin_url && /^(Scheduled|Waiting|Lined up|Approved)/.test(String(x.state || ''))) return '<div class="acts"><button class="bd-btn q" type="button" data-bnob="li_now"' + ds + '>Send this invite now</button></div>';
    return '';
  }
  function rowSched(x, st) {
    var sel = st.sel[x.id] ? ' checked' : '';
    var open = st.open[x.id];
    var can = !st.rep && x.kind !== 'whatsapp' && !x.virtual;
    return '<div class="bn-row' + (can ? '' : ' nosel') + '">' + (can ? '<input type="checkbox" data-bnsel="' + e(x.id) + '"' + sel + ' aria-label="Pick ' + e(x.name) + '">' : '') +
      '<div><div class="n"><b>' + e(x.name) + '</b><small>' + e([x.title, x.account].filter(Boolean).join(' · ')) + '</small></div>' +
      '<div class="m"><b>' + e(x.step) + '</b>' + (x.subject ? ': ' + e(x.subject) : '') + ' · From <b>' + e(x.from_line) + '</b>' + (st.cid ? '' : ' <span style="opacity:.8">in ' + e(x.campaign) + '</span>') + '</div>' +
      '<div class="m">' + (x.when ? '<b>' + e(x.when) + '</b>. ' : '') + e(x.why || '') + '</div>' +
      (x.kind === 'email' && x.invite ? '<div class="m">LinkedIn: <b>' + e(x.invite) + '</b></div>' : '') +
      boLiActs(x, st) +
      (x.kind === 'email' ? '<button class="bn-lnk" type="button" data-bnob="toggle" data-id="' + e(x.id) + '">' + (open ? 'Hide the email' : 'Read the email') + '</button>' : x.note ? '<div class="m">Note: ' + e(x.note) + '</div>' : '') +
      (open && x.body ? '<div class="bn-body">' + String(x.body).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+=/gi, ' data-x=') + '</div>' : '') + '</div>' +
      '<div class="r"><span class="bn-st ' + stCls(x.state) + '">' + e(x.state) + '</span></div></div>';
  }
  // Drop BP (BP7): work kept by a paused SAMpaign, apart from what is queued.
  function rowPaused(x, st) {
    return '<div class="bn-row nosel"><div><div class="n"><b>' + e(x.name) + '</b><small>' + e([x.title, x.account].filter(Boolean).join(' · ')) + '</small></div>' +
      '<div class="m"><b>' + e(x.step) + '</b>' + (x.subject ? ': ' + e(x.subject) : '') + (st.cid ? '' : ' <span style="opacity:.8">in ' + e(x.campaign) + '</span>') + '</div>' +
      '<div class="m">' + e(x.why || '') + '</div></div><div class="r"><span class="bn-st">Paused</span></div></div>';
  }
  function rowGone(x, st) {
    var bh = x.by_hand && !st.rep ? '<div class="acts"><button class="bd-btn" type="button" data-bnob="copy" data-t="' + e(x.by_hand.note) + '">Copy note</button>' + (x.by_hand.profile ? '<a class="bd-btn" href="' + e(x.by_hand.profile) + '" target="_blank" rel="noopener">Open profile</a>' : '') + '<button class="bd-btn go" type="button" data-bnob="marksent" data-id="' + e(x.id) + '">Mark as sent</button></div>' : '';
    return '<div class="bn-row nosel"><div><div class="n"><b>' + e(x.name) + '</b><small>' + e([x.title, x.account].filter(Boolean).join(' · ')) + '</small></div>' +
      '<div class="m"><b>' + e(x.step) + '</b>' + (x.subject ? ': ' + e(x.subject) : '') + ' · ' + e(x.when || '') + (x.kind === 'email' ? ' · From <b>' + e(x.from_line) + '</b>' : '') + (st.cid ? '' : ' <span style="opacity:.8">in ' + e(x.campaign) + '</span>') + '</div>' +
      (x.moved ? '<div class="m">' + e(x.moved) + '</div>' : '') + '<div class="m">' + e(x.result || '') + '</div>' + bh + '</div>' +
      '<div class="r"><span class="bn-st ' + stCls(x.result || x.state) + '">' + e(x.state) + '</span></div></div>';
  }
  function obHtml(st) {
    var d = st.d;
    if (!d) return '<div class="bd-skel"></div><div class="bd-skel"></div><div class="bd-skel"></div>';
    if (!d.ok) return '<div class="bd-none">' + e(d.error || 'Could not load the Outbox. Try again in a minute.') + '</div>';
    var tab = st.tab || 'waiting', c = d.counts || {};
    var list = tab === 'waiting' ? (d.waiting || []) : tab === 'scheduled' ? (d.scheduled || []) : tab === 'paused' ? (d.paused || []) : (d.gone || []);
    if (st.filter) { var f = st.filter.toLowerCase(); list = list.filter(function (x) { return (x.name + ' ' + x.account + ' ' + (x.subject || '')).toLowerCase().indexOf(f) >= 0; }); }
    var shown = list.slice(0, st.more || 150);
    var rowF = tab === 'waiting' ? rowWaiting : tab === 'scheduled' ? rowSched : tab === 'paused' ? rowPaused : rowGone;
    var picked = Object.keys(st.sel).filter(function (k) { return st.sel[k]; });
    var pickedRows = (tab === 'waiting' ? d.waiting : d.scheduled || []).filter(function (x) { return st.sel[x.id]; });
    var bar = '';
    if (!st.rep && tab === 'waiting') {
      var clean = (d.waiting || []).filter(function (x) { return x.kind === 'email' && !x.warning; });
      bar = '<div class="bn-bar"><span class="t">' + (picked.length ? pl(picked.length, 'email') + ' picked' : clean.length ? pl(clean.length, 'email') + ' without warnings' : 'Nothing to approve without a look first') + '</span>' +
        (picked.length ? '<button class="bd-btn go" type="button" data-bnob="approve_sel">Approve picked</button><button class="bd-btn q" type="button" data-bnob="clear">Clear</button>' : clean.length ? '<button class="bd-btn go" type="button" data-bnob="approve_clean">Approve all without warnings</button>' : '') + '</div>';
    }
    if (!st.rep && tab === 'scheduled' && picked.length) {
      bar = '<div class="bn-bar"><span class="t">' + pl(picked.length, 'step') + ' picked</span><button class="bd-btn" type="button" data-bnob="move" data-do="asap">Send as soon as possible</button><button class="bd-btn" type="button" data-bnob="move" data-do="date">Move to a date</button>' +
        (pickedRows.some(function (x) { return x.state === 'Held'; }) ? '<button class="bd-btn" type="button" data-bnob="move" data-do="release">Release</button>' : '<button class="bd-btn" type="button" data-bnob="move" data-do="hold">Hold</button>') +
        (st.cid && pickedRows.some(function (x) { return x.kind === 'email'; }) && (d.mailboxes || []).length > 1 ? '<button class="bd-btn" type="button" data-bnob="mbmove">Send from another mailbox</button>' : '') +
        '<button class="bd-btn no" type="button" data-bnob="move" data-do="cancel">Cancel them</button><button class="bd-btn q" type="button" data-bnob="clear">Clear</button></div>';
    }
    var tabs = '<div class="bn-tabs" role="tablist">' + [['waiting', 'Waiting for you', c.waiting], ['scheduled', 'Scheduled', c.scheduled], ['gone', 'Gone', c.gone]].concat(c.paused ? [['paused', 'Paused with the SAMpaign', c.paused]] : []).map(function (t) { return '<button type="button" role="tab" aria-selected="' + (tab === t[0]) + '" class="' + (tab === t[0] ? 'on' : '') + '" data-bntab="' + t[0] + '">' + t[1] + '<small>' + (t[2] || 0) + '</small></button>'; }).join('') + '</div>';
    var split = (d.split || []).length ? '<div class="bn-pane"><h4>Mailboxes</h4>' + d.split.map(function (l) { return '<div>' + e(l) + '</div>'; }).join('') + '</div>' : '';
    var head = '<div class="bd-line" style="font-size:14px">' + e(d.line) + ' <span style="color:var(--text2);font-size:12.5px">Times in ' + e(d.tz || '') + '. </span>' + (st.rep ? '' : '<button class="bn-lnk" type="button" data-bnob="tz">Change</button>') + '</div>';
    var tools = '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px"><input class="bn-in" style="flex:1 1 200px" placeholder="Find a person or company" data-bnfilter value="' + e(st.filter || '') + '">' +
      (!st.rep && st.cid ? '<button class="bd-btn" type="button" data-bnob="pause">Pause dates</button>' : '') + (!st.rep && tab === 'scheduled' && st.cid && (d.scheduled || []).length ? '<button class="bd-btn q" type="button" data-bnob="pickall">Pick all ' + list.length + '</button>' : '') + '</div>';
    var empty = tab === 'waiting' ? 'Nothing is waiting for you.' : tab === 'scheduled' ? 'Nothing is scheduled.' : tab === 'paused' ? 'Nothing is paused.' : 'Nothing has gone yet.';
    return '<div data-bnob-root>' + head + obStrip(st) + split + (d.li_window ? '' : '') + liPane(st) + tabs + tools +
      (shown.length ? shown.map(function (x) { return rowF(x, st); }).join('') : '<div class="bd-none">' + e(empty) + '</div>') +
      (list.length > shown.length ? '<button class="bd-btn q" type="button" data-bnob="more">Show ' + Math.min(150, list.length - shown.length) + ' more</button>' : '') + bar + '</div>';
  }
  function listDialog(st, key) {
    var r = st.r, L = (r && r.lists && r.lists[key]) || [];
    var title = { sent: 'Emails sent', replied: 'Replied', bounced: 'Bounced', li_invites: 'Invites sent', li_accepted: 'Accepted on LinkedIn', li_failed: 'Invites that failed', wa_sent: 'WhatsApp sent', meetings: 'Meetings' }[key] || 'People';
    var rows = L.slice(0, 400).map(function (x) { var ex = x.when || x.reason || x.at || ''; return '<tr><td><b>' + e(x.name) + '</b><div style="color:var(--text2)">' + e(x.title || '') + '</div></td><td>' + e(x.account || '') + '</td><td>' + e(typeof ex === 'string' && /^\d{4}-/.test(ex) ? new Date(ex).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ex) + '</td></tr>'; }).join('');
    return dialog('<h3>' + e(title) + ' (' + L.length + ')</h3>' + (rows ? '<div class="bn-scroll"><table class="bn-tbl"><thead><tr><th>Person</th><th>Company</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '<div class="sub">Nobody yet.</div>') +
      btns([['csv', 'Download CSV', 'q'], ['cancel', 'Close', '', true]]), { wide: true, label: title, before: async function (k) { if (k === 'csv') { await csv(st, 'list', key); return false; } return true; } });
  }
  async function csv(st, table, key) {
    var d = await edge('bn_results', Object.assign({ format: 'csv', table: table || 'accounts', key: key, range: st.range || 'all' }, qOf(st))).catch(function () { return null; });
    if (!d || !d.ok) { toast((d && d.error) || 'Could not make the file.', true); return; }
    var b = new Blob([d.csv || ''], { type: 'text/csv' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = d.filename || 'samora.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 600);
  }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  async function obClick(st, b, redraw, reload) {
    var t = b.getAttribute('data-bntab'); if (t) { st.tab = t; st.sel = {}; redraw(); return; }
    var sl = b.getAttribute('data-bnsel'); if (sl) { st.sel[sl] = !!b.checked; redraw(); return; }
    var li = b.getAttribute('data-bnlist'); if (li) { listDialog(st, li); return; }
    var k = b.getAttribute('data-bnob'); if (!k) return;
    var d = st.d || {};
    if (k === 'toggle') { var id = b.getAttribute('data-id'); st.open[id] = !st.open[id]; redraw(); return; }
    // Drop BO: Try again after the daily stop; one invite now; send it without a note; fix it in the account.
    if (k === 'li_retry') { b.disabled = true; var rt = await edge('bo_li_retry', {}).catch(function () { return null; }); b.disabled = false; if (!rt || !rt.ok) { toast((rt && rt.error) || 'That did not work. Try again.', true); return; } toast(rt.note); reload(); return; }
    if (k === 'li_now' || k === 'li_plain') { b.disabled = true; var rn = await edge(k === 'li_now' ? 'bo_li_now' : 'bo_li_plain', { campaign_id: b.getAttribute('data-camp'), contact_id: b.getAttribute('data-cid') }).catch(function () { return null; }); b.disabled = false; if (!rn || !rn.ok) { toast((rn && rn.error) || 'That did not work. Nothing changed.', true); return; } toast(rn.note); reload(); return; }
    if (k === 'li_fix') { var fa = b.getAttribute('data-aid'), fc = b.getAttribute('data-camp'); if (fa && typeof window.bdOpenAccount === 'function') { closeOverlay(); window.bdOpenAccount(fc, fa); } else toast('Open the account in the SAMpaign to fix the note.'); return; }
    if (k === 'clear') { st.sel = {}; redraw(); return; }
    if (k === 'more') { st.more = (st.more || 150) + 150; redraw(); return; }
    if (k === 'pickall') { (d.scheduled || []).forEach(function (x) { if (x.kind !== 'whatsapp' && !x.virtual) st.sel[x.id] = true; }); redraw(); return; }
    if (k === 'csv') { csv(st, 'accounts'); return; }
    if (k === 'tz') { if (await tzDialog()) reload(); return; }
    if (k === 'acct') { var aid = b.getAttribute('data-aid'); if (st.cid && typeof window.bdOpenAccount === 'function') { closeOverlay(); window.bdOpenAccount(st.cid, aid); } return; }
    if (k === 'approve_clean' || k === 'approve_sel') {
      var rows = (d.waiting || []).filter(function (x) { return x.kind === 'email' && (k === 'approve_sel' ? st.sel[x.id] : !x.warning); });
      var byC = {}; rows.forEach(function (x) { (byC[x.campaign_id] = byC[x.campaign_id] || []).push(x.id); });
      var total = 0, notes = [];
      for (var c in byC) {
        var m = await planGate(c, byC[c]); if (!m) { if (total) break; return; }
        var r = await edge('bn_approve', { campaign_id: c, ids: byC[c], mode: m, confirm: true }).catch(function () { return null; });
        if (!r || !r.ok) { toast((r && r.error) || 'Approval did not go through. Nothing was sent.', true); break; }
        total += r.approved || 0; if (r.note) notes.push(r.note);
      }
      if (notes.length) toast(notes.join(' '));
      st.sel = {}; reload(); return;
    }
    if (k === 'industry') {
      b.disabled = true; var ri = await edge('bn_industry', { campaign_id: b.getAttribute('data-camp'), contact_ids: [b.getAttribute('data-cid')] }).catch(function () { return null; }); b.disabled = false;
      if (!ri || !ri.ok) { toast((ri && ri.error) || 'That did not work.', true); return; } toast(ri.note); reload(); return;
    }
    if (k === 'notright') {
      var why = await askText('What is wrong with this news?', 'For example: it is about a different company with the same name', 'Not right, remove it');
      if (why == null) return;
      var rn = await edge('bn_signal_not', { campaign_id: b.getAttribute('data-camp'), account_id: b.getAttribute('data-aid'), signal_id: b.getAttribute('data-sid'), reason: why }).catch(function () { return null; });
      if (!rn || !rn.ok) { toast((rn && rn.error) || 'That did not work.', true); return; } toast(rn.note); reload(); return;
    }
    if (k === 'move') {
      var dm = b.getAttribute('data-do'), ids = Object.keys(st.sel).filter(function (x) { return st.sel[x]; });
      var body = { do: dm, ids: ids }; if (st.cid) body.campaign_id = st.cid;
      if (dm === 'date') { var dt = await askDate('Move to which day?', 'Each step keeps its order and goes in their working hours that day.'); if (!dt) return; body.date = dt; }
      if (dm === 'cancel') { var ok = await dialog('<h3>Cancel ' + pl(ids.length, 'step') + '?</h3><div class="sub">They will not go. Emails go back to nothing queued; you can write again later.</div>' + btns([['cancel', 'Keep them', 'q', true], ['go', 'Cancel them', 'no']]), { label: 'Cancel' }); if (ok !== 'go') return; }
      // Moves in a list across SAMpaigns go one SAMpaign at a time.
      var groups = {}; (d.scheduled || []).filter(function (x) { return st.sel[x.id]; }).forEach(function (x) { (groups[x.campaign_id] = groups[x.campaign_id] || []).push(x.id); });
      var msgs = [];
      for (var g in groups) { var rm = await edge('bn_move', Object.assign({}, body, { campaign_id: g, ids: groups[g] })).catch(function () { return null; }); if (!rm || !rm.ok) { toast((rm && rm.error) || 'That did not work.', true); break; } if (rm.note) msgs.push(rm.note); }
      if (msgs.length) toast(msgs.join(' ')); st.sel = {}; reload(); return;
    }
    if (k === 'mbmove') {
      var mbs = d.mailboxes || [];
      var pick = await dialog('<h3>Send from which mailbox?</h3><div class="sub">The picked emails go from this mailbox instead, with its own signature. People already in a conversation stay with their mailbox.</div>' + mbs.map(function (m, i) { return '<label class="bn-opt' + (i ? '' : ' on') + '"><input type="radio" name="bnmb" value="' + e(m.id) + '"' + (i ? '' : ' checked') + '><span><b>' + e(m.name) + '</b><br>' + e(m.email) + '</span></label>'; }).join('') + btns([['cancel', 'Cancel', 'q'], ['go', 'Move them', 'go', true]]), { label: 'Mailbox', before: function (kk, ov) { if (kk === 'go') st._mb = (ov.querySelector('input[name="bnmb"]:checked') || {}).value; return true; } });
      if (pick !== 'go' || !st._mb) return;
      var rmb = await edge('bn_mailbox_move', { campaign_id: st.cid, mailbox_id: st._mb, send_ids: Object.keys(st.sel).filter(function (x) { return st.sel[x]; }) }).catch(function () { return null; });
      if (!rmb || !rmb.ok) { toast((rmb && rmb.error) || 'That did not work.', true); return; } toast(rmb.note + (rmb.stuck ? ' ' + rmb.stuck : '')); st.sel = {}; reload(); return;
    }
    if (k === 'pause') { await pauseDialog(st.cid); reload(); return; }
    if (k === 'hours') {
      var L = (st.li && st.li.window) || {};
      var two = function (n) { return String(n % 24).padStart(2, '0') + ':00'; };
      var startOpts = function (sel) { var o = ''; for (var i = 0; i < 24; i++) o += '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + two(i) + '</option>'; return o; };
      // The end list starts just after the start and runs into the next day, so 18:00 to 02:00 is one pick.
      var endOpts = function (s0, sel) { var o = ''; for (var k2 = 1; k2 <= 16; k2++) { var v = s0 + k2, val = v === 24 ? 24 : v % 24; o += '<option value="' + val + '"' + (val === sel ? ' selected' : '') + '>' + two(v) + (v === 24 ? ' (midnight)' : v > 24 ? ' (next day)' : '') + '</option>'; } return o; };
      var line = function (s0, e0) { var n = e0 > s0 ? e0 - s0 : e0 + 24 - s0; return 'LinkedIn steps go from ' + two(s0) + ' to ' + two(e0) + (e0 <= s0 && e0 !== 24 ? ' the next day' : '') + ', ' + n + ' hours.'; };
      var s0 = Number(L.start != null ? L.start : 9), e0 = Number(L.end != null ? L.end : 18); if (e0 === 0) e0 = 24;
      var sv = { s: s0, e: e0 };
      var kh = await dialog('<h3>Your LinkedIn hours</h3><div class="sub">SAM sends LinkedIn steps only in these hours, in your time zone. Hours can run past midnight.</div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label>From <select class="bn-in" data-h="s">' + startOpts(s0) + '</select></label><label>to <select class="bn-in" data-h="e">' + endOpts(s0, e0) + '</select></label></div><div class="sub" style="margin-top:8px" data-h="l">' + e(line(s0, e0)) + '</div>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Save hours', 'go', true]]), { label: 'LinkedIn hours',
        onChange: function (ev, ov) {
          var es = ov.querySelector('[data-h="e"]');
          if (ev.target.getAttribute('data-h') === 's') { var ns = parseInt(ev.target.value, 10), len = sv.e > sv.s ? sv.e - sv.s : sv.e + 24 - sv.s; sv.s = ns; var ne = (ns + len) % 24; sv.e = ne === 0 ? 24 : ne; es.innerHTML = endOpts(ns, sv.e); }
          else sv.e = parseInt(es.value, 10);
          ov.querySelector('[data-h="l"]').textContent = line(sv.s, sv.e);
        } });
      if (kh !== 'go') return;
      var rh = await edge('set_linkedin_settings', { window_start_hour: sv.s, window_end_hour: sv.e }).catch(function () { return null; });
      if (!rh || rh.ok === false) { toast((rh && rh.error) || 'Could not save.', true); return; } toast('Saved. ' + line(sv.s, sv.e)); reload(); return;
    }
    if (k === 'tonight') {
      var opts = ['23:00', '23:30', '00:00', '00:30', '01:00', '02:00'];
      var un = null;
      var kt = await dialog('<h3>Send tonight as well</h3><div class="sub">LinkedIn steps keep going tonight until the time you pick. They count against today\'s allowance. Tomorrow your hours are as usual.</div><label>Until <select class="bn-in" data-u>' + opts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></label>' + btns([['cancel', 'Cancel', 'q'], ['off', 'Back to my usual hours', 'q'], ['go', 'Send tonight', 'go', true]]), { label: 'Tonight', before: function (kk, ov) { un = ov.querySelector('[data-u]').value; return true; } });
      if (!kt) return;
      var rt = await edge('bn_li_tonight', kt === 'off' ? { clear: true } : { until: un }).catch(function () { return null; });
      if (!rt || !rt.ok) { toast((rt && rt.error) || 'That did not work.', true); return; } toast(rt.note); reload(); return;
    }
    if (k === 'note') { var rnd = await edge('bn_li_note_decide', { decide: b.getAttribute('data-v') }).catch(function () { return null; }); if (!rnd || !rnd.ok) { toast((rnd && rnd.error) || 'That did not work.', true); return; } toast(rnd.note); reload(); return; }
    if (k === 'plan_ok') {
      var mm = (st.li || {}).mismatch || {}; var want = b.getAttribute('data-plan') === 'detected' ? 'detected' : 'mine';
      var rp = await edge('bn_li_plan_confirm', { plan: want === 'detected' ? (st.li.plan_detected_key || '') : (st.li.plan_key || ''), which: want }).catch(function () { return null; });
      if (!rp || !rp.ok) { toast((rp && rp.error) || 'That did not work.', true); return; } toast(rp.note); reload(); return;
    }
    if (k === 'copy') { var tx = b.getAttribute('data-t') || ''; try { await navigator.clipboard.writeText(tx); toast('Note copied. Paste it in LinkedIn\'s invite box.'); } catch (_e) { await dialog('<h3>The note</h3><textarea class="bn-in" style="width:100%;min-height:90px" readonly data-bnfocus>' + e(tx) + '</textarea>' + btns([['cancel', 'Close', '']]), { label: 'Note' }); } return; }
    if (k === 'marksent') { var rs = await edge('bn_li_mark_sent', { action_id: b.getAttribute('data-id') }).catch(function () { return null; }); if (!rs || !rs.ok) { toast((rs && rs.error) || 'That did not work.', true); return; } toast(rs.note); reload(); return; }
    if (k === 'wa' || k === 'wa_done') { await waStep(b, k, reload); return; }
  }
  async function waStep(b, k, reload) {
    var key = b.getAttribute('data-key'), camp = b.getAttribute('data-camp');
    if (k === 'wa_done') { var r0 = await edge('bn_wa_step', { campaign_id: camp, key: key, done: b.getAttribute('data-v') }).catch(function () { return null; }); if (!r0 || !r0.ok) { toast((r0 && r0.error) || 'That did not work.', true); return; } toast(r0.note); reload(); return; }
    var body = { campaign_id: camp, key: key };
    var r = await edge('bn_wa_step', body).catch(function () { return null; });
    if (r && !r.ok && r.code === 'confirm_first') { var ok = await dialog('<h3>A first message on WhatsApp</h3><div class="sub">' + e(r.error) + '</div>' + btns([['cancel', 'Not now', 'q', true], ['go', 'Yes, open WhatsApp', 'go']]), { label: 'WhatsApp' }); if (ok !== 'go') return; body.confirm_first = true; r = await edge('bn_wa_step', body).catch(function () { return null; }); }
    if (r && !r.ok && r.code === 'hours') { var ok2 = await dialog('<h3>Outside working hours</h3><div class="sub">' + e(r.error) + '</div>' + btns([['cancel', 'Wait', 'q', true], ['go', 'Open anyway', 'go']]), { label: 'WhatsApp' }); if (ok2 !== 'go') return; body.outside_hours = true; r = await edge('bn_wa_step', body).catch(function () { return null; }); }
    if (!r || !r.ok) { toast((r && r.error) || 'That did not work.', true); return; }
    try { window.open(r.url, '_blank', 'noopener'); } catch (_e) {}
    var k2 = await dialog('<h3>Did it go?</h3><div class="sub">WhatsApp opened with ' + e(r.number) + ' and the text filled in. Press Send there, then tell SAM.</div><div class="bn-body">' + e(r.text) + '</div><div class="act"><a class="bd-btn q" href="' + e(r.url) + '" target="_blank" rel="noopener">Open WhatsApp again</a><button class="bd-btn q" type="button" data-bnk="not_on_whatsapp">Not on WhatsApp</button><button class="bd-btn go" type="button" data-bnk="sent" data-bnfocus>Sent</button></div>', { label: 'WhatsApp', sticky: true });
    if (!k2) return;
    var r2 = await edge('bn_wa_step', { campaign_id: camp, key: key, done: k2 }).catch(function () { return null; });
    if (!r2 || !r2.ok) { toast((r2 && r2.error) || 'That did not work.', true); return; } toast(r2.note); reload();
  }
  async function askText(title, ph, go) {
    var v = null;
    var k = await dialog('<h3>' + e(title) + '</h3><input class="bn-in" style="width:100%" placeholder="' + e(ph) + '" data-bnfocus data-bnv>' + btns([['cancel', 'Cancel', 'q'], ['go', go, 'go']]), { label: title, before: function (kk, ov) { v = ov.querySelector('[data-bnv]').value.trim(); if (kk === 'go' && v.length < 3) { toast('Say why, in a few words.', true); return false; } return true; } });
    return k === 'go' ? v : null;
  }
  async function askDate(title, sub) {
    var v = null, t = new Date(); t.setDate(t.getDate() + 1);
    var k = await dialog('<h3>' + e(title) + '</h3><div class="sub">' + e(sub) + '</div><input type="date" class="bn-in" min="' + ymd(new Date()) + '" value="' + ymd(t) + '" data-bnfocus data-bnv>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Move', 'go']]), { label: title, before: function (kk, ov) { v = ov.querySelector('[data-bnv]').value; return true; } });
    return k === 'go' && /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? v : null;
  }
  // ── BN13: a pause with dates, shown before it is set ──
  async function pauseDialog(cid) {
    var cur = await edge('bn_pause_get', { campaign_id: cid }).catch(function () { return null; });
    var ps = (cur && cur.pauses) || [];
    var t1 = new Date(), t2 = new Date(); t2.setDate(t2.getDate() + 7);
    var v = {};
    var k = await dialog('<h3>Pause dates</h3><div class="sub">Nothing goes between these dates. What is scheduled inside them moves to after the pause, in order.</div>' +
      (ps.length ? '<div class="bn-warn">Already paused: ' + ps.map(function (p) { return e(p.from + ' to ' + p.to + (p.scope ? ' (' + p.scope + ')' : '')); }).join(', ') + '</div>' : '') +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><label>From <input type="date" class="bn-in" data-p="f" value="' + ymd(t1) + '" min="' + ymd(t1) + '"></label><label>to <input type="date" class="bn-in" data-p="t" value="' + ymd(t2) + '" min="' + ymd(t1) + '"></label></div>' +
      '<input class="bn-in" style="width:100%;margin-top:8px" placeholder="Why (optional), for example: year-end holidays" data-p="r">' +
      btns([['cancel', 'Cancel', 'q']].concat(ps.length ? [['clear', 'Clear the pause', 'q']] : []).concat([['go', 'Show what moves', 'go', true]])), { label: 'Pause', before: function (kk, ov) { v.f = ov.querySelector('[data-p="f"]').value; v.t = ov.querySelector('[data-p="t"]').value; v.r = ov.querySelector('[data-p="r"]').value; if (kk === 'go' && (!v.f || !v.t || v.t < v.f)) { toast('Pick a start and an end after it.', true); return false; } return true; } });
    if (!k) return;
    if (k === 'clear') { var rc = await edge('bn_pause', { campaign_id: cid, clear: true }).catch(function () { return null; }); toast((rc && (rc.note || rc.error)) || 'That did not work.', !(rc && rc.ok)); return; }
    var pv = await edge('bn_pause', { campaign_id: cid, from: v.f, to: v.t, reason: v.r }).catch(function () { return null; });
    if (!pv || !pv.ok) { toast((pv && pv.error) || 'That did not work.', true); return; }
    var k2 = await dialog('<h3>Pause ' + e(v.f) + ' to ' + e(v.t) + '?</h3><div class="sub">' + e(pv.note) + '</div>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Pause', 'go', true]]), { label: 'Pause' });
    if (k2 !== 'go') return;
    var r = await edge('bn_pause', { campaign_id: cid, from: v.f, to: v.t, reason: v.r, confirm: true }).catch(function () { return null; });
    toast((r && (r.note || r.error)) || 'That did not work.', !(r && r.ok));
  }

  function mountOutbox(el, st) {
    function redraw() { var y = window.scrollY; el.innerHTML = obHtml(st); window.scrollTo(0, y); }
    function reload() { try { if (window._sampEdge._bmClear) window._sampEdge._bmClear(); } catch (_e) {} obLoad(st, redraw); }
    if (!el._bn) {
      el._bn = true;
      el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-bntab],[data-bnsel],[data-bnlist],[data-bnob]'); if (!b || !el.contains(b)) return; if (b.tagName === 'A') return; obClick(st, b, redraw, reload); });
      el.addEventListener('change', function (ev) { if (ev.target.matches('[data-bnrange]')) { st.range = ev.target.value; reload(); } if (ev.target.matches('[data-bnsel]')) { st.sel[ev.target.getAttribute('data-bnsel')] = ev.target.checked; redraw(); } });
      var tm = null; el.addEventListener('input', function (ev) { if (!ev.target.matches('[data-bnfilter]')) return; clearTimeout(tm); var v = ev.target.value; tm = setTimeout(function () { st.filter = v; st.more = 150; redraw(); var f = el.querySelector('[data-bnfilter]'); if (f) { f.focus(); f.setSelectionRange(v.length, v.length); } }, 250); });
    }
    if (!st.d || Date.now() - (st.at || 0) > 20000) { redraw(); reload(); } else redraw();
  }
  function stateFor(key, extra) { return OB[key] = OB[key] || Object.assign({ tab: 'waiting', sel: {}, open: {}, range: 'all' }, extra || {}); }
  // Inside a SAMpaign (app-bd calls these for the Outbox tab).
  window._bnOutboxHtml = function (id) { return '<div data-bnbox="' + e(id) + '"></div>'; };
  window._bnOutboxMount = function (id, root) { var el = root.querySelector('[data-bnbox]'); if (!el) return; mountOutbox(el, stateFor(id, { cid: id })); };
  // Everything of the rep's (from Today), or one rep's for a manager: a full-height sheet.
  var OV = null;
  function closeOverlay() { if (OV) { OV.remove(); OV = null; } }
  window.bnOpenOutbox = function (rep, name) {
    closeOverlay();
    OV = document.createElement('div'); OV.className = 'bn-ov';
    OV.innerHTML = '<div class="bn-md wide" role="dialog" aria-modal="true" aria-label="Outbox"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><h3 style="flex:1;margin:0">' + e(rep ? 'Outbox of ' + (name || 'your rep') + ' (read only)' : 'Your Outbox') + '</h3><button class="bd-btn q" type="button" data-bnclose>Close</button></div><div data-bnall></div></div>';
    OV.addEventListener('click', function (ev) { if (ev.target === OV || ev.target.closest('[data-bnclose]')) closeOverlay(); });
    document.addEventListener('keydown', function esc(ev) { if (ev.key === 'Escape' && OV && !document.querySelector('.bn-ov + .bn-ov')) { closeOverlay(); document.removeEventListener('keydown', esc); } });
    document.body.appendChild(OV);
    mountOutbox(OV.querySelector('[data-bnall]'), stateFor(rep ? 'rep:' + rep : 'all', rep ? { rep: rep } : {}));
  };

  // The Outbox page under SAMpaigns shows the same Outbox.
  window.bnOutboxInto = function (pg, shell) { pg.innerHTML = shell('<div data-bnahbox></div>'); mountOutbox(pg.querySelector('[data-bnahbox]'), stateFor('all', {})); };

  // ── BN36, BN20, BN35: at the top of a SAMpaign, what comes before starting ──
  var RD = {};
  async function readyLoad(id) {
    var c = RD[id] = RD[id] || {};
    if (c.busy || (c.at && Date.now() - c.at < 60000)) return c;
    c.busy = true;
    var a = await Promise.all([edge('bn_ready', { campaign_id: id }).catch(function () { return null; }), edge('bn_others', { campaign_id: id }).catch(function () { return null; }), edge('bn_practice', {}).catch(function () { return null; }), edge('bn_cfg', {}).catch(function () { return null; }), edge('bn_li_check', { campaign_id: id }).catch(function () { return null; })]);
    c.busy = false; c.at = Date.now(); c.ready = a[0]; c.others = a[1]; c.practice = a[2] && a[2].practice; c.cfg = a[3] && a[3].cfg; c.check = a[4];
    return c;
  }
  function readyHtml(id, c) {
    var out = '';
    var o = c.others;
    if (o && o.ok && o.needs_ok && !o.list_ok) out += '<div class="bn-ready"><h4>Check the people SAM found</h4><div>Look through People. Nothing goes to anyone until you press "These are right".' + ((o.people || []).length ? ' ' + pl(o.people.length, 'person matched', 'people matched') + ' but are not buyers: they are in "Others we found".' : '') + '</div><div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="bd-btn go" type="button" data-bnrd="listok">These are right</button>' + ((o.people || []).length ? '<button class="bd-btn" type="button" data-bnrd="others">Others we found (' + o.people.length + ')</button>' : '') + '<button class="bd-btn q" type="button" data-bnrd="people">Open People</button></div></div>';
    else if (o && o.ok && (o.people || []).length) out += '<div style="margin:0 0 10px"><button class="bn-lnk" type="button" data-bnrd="others">Others we found (' + o.people.length + ')</button></div>';
    var r = c.ready;
    if (r && r.ok && !r.ready && (r.items || []).length) {
      out += '<div class="bn-ready"><h4>' + e(r.line) + '</h4>' + r.items.map(function (it) {
        var fix = it.key === 'tz' ? '<button class="bd-btn" type="button" data-bnrd="tz">Set your time zone</button>' :
          it.key === 'sequence' && c.cfg && c.cfg.default_seq ? '<button class="bd-btn" type="button" data-bnrd="seq">Use the company\'s sequence</button>' :
          it.key === 'linkedin' ? '<button class="bd-btn" type="button" data-bnrd="findli">Find LinkedIn profiles</button>' :
          it.key === 'phone' ? '<button class="bd-btn" type="button" data-bnrd="phones">Clean phone numbers</button>' :
          it.fix ? '<span style="color:var(--text2);font-size:12.5px">' + e(it.fix) + '</span>' : '';
        return '<div class="i"><span>' + e(it.text) + '</span>' + fix + '</div>';
      }).join('') + '</div>';
    }
    var ck = c.check && c.check.ok ? (c.check.people || []) : [];
    if (ck.length) out += '<div class="bn-ready"><h4>Check ' + pl(ck.length, 'LinkedIn profile') + '</h4><div>Your plugin found more than one possible profile for ' + pl(ck.length, 'person', 'people') + '. Pick the right one, and SAM uses it.</div><div style="margin-top:8px"><button class="bd-btn" type="button" data-bnrd="check">Check them</button></div></div>';
    if (r && r.ok && r.start_small) out += '<div class="bn-ready"><h4>Start with the first 10?</h4><div>This SAMpaign has ' + e(r.accounts) + ' companies. Start with the 10 most ready: research, writing and sending run on those first, and the rest wait in this SAMpaign.</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="bd-btn go" type="button" data-bnrd="small">Start with the first 10</button></div></div>';
    var p = c.practice;
    if (p && p.cid === id && !p.done) {
      var st = p.steps || {};
      var L = [['signin', 'Sign in'], ['mailbox', 'Connect your mailbox'], ['plugin', 'Install the plugin'], ['sequence', 'Set the sequence'], ['approve', 'Approve the two emails'], ['send', 'See them go'], ['result', 'Find them in your inbox']];
      out += '<div class="bn-ready"><h4>Practice: the whole flow, reaching only you</h4>' + L.map(function (x) { return '<div class="bn-chk' + (st[x[0]] ? ' on' : '') + '"><i></i><span style="flex:1">' + e(x[1]) + '</span>' + (st[x[0]] ? '' : '<button class="bn-lnk" type="button" data-bnrd="pstep" data-step="' + x[0] + '">Done</button>') + '</div>'; }).join('') + '</div>';
    }
    return out;
  }
  async function readyClick(id, b, rerender) {
    var k = b.getAttribute('data-bnrd'), c = RD[id] || {};
    if (k === 'people') { if (typeof window.bdOpenPeople === 'function') window.bdOpenPeople(id); return; }
    if (k === 'tz') { if (await tzDialog()) { c.at = 0; rerender(); } return; }
    if (k === 'listok') {
      var ok = await dialog('<h3>These are right?</h3><div class="sub">SAM starts on these people now: profile reads, invites and emails follow your sequence. Every email still waits for your approval.</div>' + btns([['cancel', 'Not yet', 'q'], ['go', 'These are right', 'go', true]]), { label: 'These are right' });
      if (ok !== 'go') return;
      var r = await edge('bn_list_ok', { campaign_id: id }).catch(function () { return null; });
      if (!r || !r.ok) { toast((r && r.error) || 'That did not work.', true); return; } toast(r.note); c.at = 0; rerender(); return;
    }
    if (k === 'others') {
      var o = c.others || {}, P = o.people || [];
      var pick = {};
      var k2 = await dialog('<h3>Others we found (' + P.length + ')</h3><div class="sub">They match the companies but not who you are hunting, or have no email and no LinkedIn. Tick anyone you want in the SAMpaign.</div><div class="bn-scroll"><table class="bn-tbl"><tbody>' + P.map(function (x, i) { return '<tr><td style="width:24px"><input type="checkbox" data-o="' + e(x.key || x.id || i) + '"></td><td><b>' + e(x.name) + '</b><div style="color:var(--text2)">' + e(x.title || '') + '</div></td><td>' + e(x.company || x.account || '') + '</td><td style="color:var(--text2)">' + e(x.why || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' + btns([['cancel', 'Close', 'q'], ['go', 'Add the ticked people', 'go']]), { wide: true, label: 'Others we found', before: function (kk, ov) { ov.querySelectorAll('[data-o]').forEach(function (i) { if (i.checked) pick[i.getAttribute('data-o')] = true; }); if (kk === 'go' && !Object.keys(pick).length) { toast('Tick someone first.', true); return false; } return true; } });
      if (k2 !== 'go') return;
      var ra = await edge('bn_others', { campaign_id: id, add: Object.keys(pick) }).catch(function () { return null; });
      if (!ra || !ra.ok) { toast((ra && ra.error) || 'That did not work.', true); return; } toast(ra.note); c.at = 0; rerender(); return;
    }
    if (k === 'seq') {
      var seq = c.cfg && c.cfg.default_seq; if (!seq) return;
      var desc = (seq.steps || []).map(function (s) { var n = { email: 'Email', visit: 'Profile read', invite: 'Invite', message: 'Message', call: 'Call', whatsapp: 'WhatsApp' }[s.kind] || s.kind; return s.kind === 'message' ? n + ' ' + (s.after || 0) + ' days after they accept' : n + ' on day ' + (s.day || 1); }).join(', ');
      var ks = await dialog('<h3>Use the company\'s sequence?</h3><div class="sub">' + e(desc) + '. It starts today. You can change it in Sequence.</div>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Use it', 'go', true]]), { label: 'Sequence' });
      if (ks !== 'go') return;
      var rs = await edge('set_sampaign_sequence', { campaign_id: id, start_date: ymd(new Date()), steps: seq.steps }).catch(function () { return null; });
      if (rs && rs.needs_confirm) rs = await edge('set_sampaign_sequence', { campaign_id: id, start_date: ymd(new Date()), steps: seq.steps, confirm_no_visit: true }).catch(function () { return null; });
      if (!rs || !rs.ok) { toast((rs && rs.error) || 'That did not work.', true); return; } toast('Sequence set.' + (rs.bn_note ? ' ' + rs.bn_note : '')); c.at = 0; rerender(); return;
    }
    if (k === 'findli') {
      var route = await dialog('<h3>Find LinkedIn profiles</h3><div class="sub">For the people with no LinkedIn profile.</div><label class="bn-opt on"><input type="radio" name="bnr" value="plugin" checked><span><b>With your plugin</b> (free)<br>It searches LinkedIn by name and company during your hours, inside your daily profile reads.</span></label><label class="bn-opt"><input type="radio" name="bnr" value="provider"><span><b>From the data provider</b><br>Costs credits. SAM shows the cost first.</span></label>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Next', 'go', true]]), { label: 'Find profiles', before: function (kk, ov) { c._route = (ov.querySelector('input[name="bnr"]:checked') || {}).value || 'plugin'; return true; } });
      if (route !== 'go') return;
      var pv = await edge('bn_find_li', { campaign_id: id, route: c._route }).catch(function () { return null; });
      if (!pv || !pv.ok) { toast((pv && pv.error) || 'That did not work.', true); return; }
      if (!pv.preview) { toast(pv.note); return; }
      var k3 = await dialog('<h3>' + e(c._route === 'plugin' ? 'Search with your plugin?' : 'Spend credits?') + '</h3><div class="sub">' + e(pv.note) + '</div>' + btns([['cancel', 'Cancel', 'q'], ['go', c._route === 'plugin' ? 'Search' : 'Yes, spend them', 'go', true]]), { label: 'Find profiles' });
      if (k3 !== 'go') return;
      var rf = await edge('bn_find_li', { campaign_id: id, route: c._route, confirm: true }).catch(function () { return null; });
      toast((rf && (rf.note || rf.error)) || 'That did not work.', !(rf && rf.ok)); c.at = 0; rerender(); return;
    }
    if (k === 'phones') {
      var pp = await edge('bn_phones_clean', { campaign_id: id }).catch(function () { return null; });
      if (!pp || !pp.ok) { toast((pp && pp.error) || 'That did not work.', true); return; }
      var k4 = await dialog('<h3>Clean ' + pl(pp.will_change || 0, 'number') + '?</h3><div class="sub">' + pl(pp.unusable || 0, 'number') + ' cannot be used and will be marked "No usable number".</div><div class="bn-scroll"><table class="bn-tbl"><tbody>' + (pp.examples || []).map(function (x) { return '<tr><td>' + e(x.from) + '</td><td>' + e(x.to) + '</td></tr>'; }).join('') + '</tbody></table></div>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Clean them', 'go', true]]), { label: 'Phones' });
      if (k4 !== 'go') return;
      var rp = await edge('bn_phones_clean', { campaign_id: id, confirm: true }).catch(function () { return null; });
      toast((rp && (rp.note || rp.error)) || 'That did not work.', !(rp && rp.ok)); c.at = 0; rerender(); return;
    }
    if (k === 'check') {
      var CK = (c.check && c.check.people) || [];
      var picks = {};
      var k6 = await dialog('<h3>Which profile is it?</h3><div class="sub">Open a profile to look. Pick one for each person, or leave them.</div>' + CK.map(function (pp) { return '<div class="bn-pane"><b>' + e(pp.name) + '</b> <span style="color:var(--text2)">' + e([pp.title, pp.company].filter(Boolean).join(' · ')) + '</span>' + (pp.candidates || []).map(function (cd, i) { return '<label class="bn-opt" style="margin-top:6px"><input type="radio" name="ck_' + e(pp.contact_id) + '" value="' + e(cd.url) + '"><span><b>' + e(cd.name) + '</b><br>' + e(cd.headline || '') + '<br><a href="' + e(cd.url) + '" target="_blank" rel="noopener">Open profile</a></span></label>'; }).join('') + '</div>'; }).join('') + btns([['cancel', 'Close', 'q'], ['go', 'Save picks', 'go']]), { wide: true, label: 'Check profiles', before: function (kk, ov) { CK.forEach(function (pp) { var r = ov.querySelector('input[name="ck_' + pp.contact_id + '"]:checked'); if (r) picks[pp.contact_id] = r.value; }); return true; } });
      if (k6 !== 'go') return;
      var n6 = 0; for (var cidK in picks) { var r6 = await edge('bn_li_check', { campaign_id: id, contact_id: cidK, pick: picks[cidK] }).catch(function () { return null; }); if (r6 && r6.ok) n6++; }
      toast(n6 ? pl(n6, 'profile') + ' saved.' : 'Nothing picked.'); c.at = 0; rerender(); return;
    }
    if (k === 'small') {
      var pv0 = await edge('bd_split', { campaign_id: id, first_n: 10 }).catch(function () { return null; });
      if (!pv0 || !pv0.ok) { toast((pv0 && pv0.error) || 'That did not work.', true); return; }
      var k0 = await dialog('<h3>Start with the first 10</h3><div class="sub">' + e(pv0.note) + '</div>' + btns([['cancel', 'Not now', 'q'], ['go', 'Start with these 10', 'go', true]]), { label: 'Start small' });
      if (k0 !== 'go') return;
      var r0 = await edge('bd_split', { campaign_id: id, first_n: 10, confirm: true }).catch(function () { return null; });
      if (!r0 || !r0.ok) { toast((r0 && r0.error) || 'That did not work.', true); return; }
      toast(r0.note); c.at = 0;
      if (r0.campaign_id && typeof window.bdOpen === 'function') { try { window.bdOpen(r0.campaign_id, null); } catch (_e) { rerender(); } } else rerender();
      return;
    }
    if (k === 'pstep') { var r5 = await edge('bn_practice', { step: b.getAttribute('data-step') }).catch(function () { return null; }); if (r5 && r5.ok) { c.practice = r5.practice; rerender(); } return; }
  }
  // app-bd calls this after it draws a SAMpaign.
  window._bnAfterRender = function (id, s, pg) {
    if (!pg || s.aid) return;
    var host = pg.querySelector('[data-bnready]');
    if (!host) { var tabs = pg.querySelector('.bd-tabs'); if (!tabs) return; host = document.createElement('div'); host.setAttribute('data-bnready', id); tabs.parentNode.insertBefore(host, tabs); }
    var c = RD[id];
    if (c && c.at) host.innerHTML = readyHtml(id, c);
    readyLoad(id).then(function (c2) { if (document.body.contains(host)) host.innerHTML = readyHtml(id, c2); });
    if (!host._bn) { host._bn = true; host.addEventListener('click', function (ev) { var b = ev.target.closest('[data-bnrd]'); if (!b) return; readyClick(id, b, function () { readyLoad(id).then(function (c3) { if (document.body.contains(host)) host.innerHTML = readyHtml(id, c3); }); }); }); }
  };

  // ── Today: the Outbox in one line, and the team for a manager (BN21, BN41) ──
  var TD = { at: 0, busy: false };
  function tHost() {
    var el = document.getElementById('todayBn'); if (el) return el;
    var ref = document.getElementById('todayBl') || document.getElementById('g24Brief') || document.getElementById('todaySamp');
    if (!ref || !ref.parentNode) return null;
    el = document.createElement('div'); el.id = 'todayBn'; el.style.margin = '0 0 14px';
    ref.parentNode.insertBefore(el, ref.id === 'todaySamp' ? ref : ref.nextSibling);
    return el;
  }
  function tDraw() {
    var el = tHost(); if (!el) return;
    var o = TD.o, t = TD.t, h = '';
    var stop = ''; // Drop BO: the LinkedIn stop has its own card on Today, with counts and Try again.
    if (o && o.ok && (o.counts.waiting || o.counts.scheduled || o.counts.gone || stop)) h += '<section class="g-card blt" aria-label="Outbox"><h4>Outbox</h4><div class="blt-i"><span>' + e(o.line) + '</span><button class="bd-btn go" type="button" data-bntd="open">Open Outbox</button></div>' + stop + '</section>';
    if (t && t.ok && (t.reps || []).length) h += '<section class="g-card blt" aria-label="Your team"><h4>Your team</h4>' + t.reps.map(function (r) { return '<div class="blt-i"><span><b>' + e(r.name) + '</b>: ' + pl(r.sampaigns, 'SAMpaign') + ', ' + r.waiting + ' waiting for approval, ' + r.scheduled + ' scheduled, ' + (r.sent7 || 0) + ' sent this week.</span>' + (r.my_note ? '<div style="flex-basis:100%;color:var(--text2);font-size:12.5px">Your note: ' + e(r.my_note) + '</div>' : '') + '<button class="bd-btn q" type="button" data-bntd="rep" data-id="' + e(r.user_id) + '" data-name="' + e(r.name) + '">Open their Outbox</button><button class="bd-btn q" type="button" data-bntd="note" data-id="' + e(r.user_id) + '" data-name="' + e(r.name) + '">Note</button></div>'; }).join('') + '</section>';
    el.innerHTML = h;
  }
  async function tLoad(force) {
    if (TD.busy || typeof window._sampEdge !== 'function') return;
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.token) return;
    if (!force && Date.now() - TD.at < 2 * 60000) { tDraw(); return; }
    TD.busy = true;
    var a = await Promise.all([edge('bn_outbox', {}).catch(function () { return null; }), edge('bn_team', {}).catch(function () { return null; }), edge('bn_li_state', {}).catch(function () { return null; })]);
    TD.busy = false; TD.at = Date.now(); TD.o = a[0]; TD.t = a[1]; TD.l = a[2]; tDraw();
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-bntd]'); if (!b) return;
    if (b.getAttribute('data-bntd') === 'note') { (async function () { var rid = b.getAttribute('data-id'), cur = ((TD.t && TD.t.reps) || []).find(function (x) { return x.user_id === rid; }) || {}; var v = null; var k = await dialog('<h3>Your note on ' + e(b.getAttribute('data-name')) + '</h3><div class="sub">Only you see it.</div><textarea class="bn-in" style="width:100%;min-height:90px" data-bnv data-bnfocus>' + e(cur.my_note || '') + '</textarea>' + btns([['cancel', 'Cancel', 'q'], ['go', 'Save', 'go']]), { label: 'Note', before: function (kk, ov) { v = ov.querySelector('[data-bnv]').value; return true; } }); if (k !== 'go') return; var r = await edge('bn_team_note', { rep_id: rid, text: v }).catch(function () { return null; }); toast((r && (r.note || r.error)) || 'That did not work.', !(r && r.ok)); if (r && r.ok) { cur.my_note = v; tDraw(); } })(); return; }
    if (b.getAttribute('data-bntd') === 'open') window.bnOpenOutbox(null);
    else window.bnOpenOutbox(b.getAttribute('data-id'), b.getAttribute('data-name'));
  });
  (function wrapToday() {
    if (typeof renderToday !== 'function' || renderToday._bn) return;
    var orig = renderToday;
    renderToday = function () { var r = orig.apply(this, arguments); try { tLoad(false); } catch (_e) {} return r; };
    renderToday._bn = true;
    setTimeout(function () { try { tLoad(true); } catch (_e) {} }, 3000);
  })();

  // ── BN-P1: Edit sequence follows what really happened ──
  // Day 1 is the day the first email really went (or today, if nothing has gone). Steps that went or are
  // scheduled show that and cannot be changed here. Steps still to come keep their gap after the step before,
  // counted from its real date, and never land in the past. A new step starts from today at the earliest.
  (function seqDates() {
    if (typeof window._spSeqFromCampaign !== 'function' || window._spSeqFromCampaign._bn) return;
    var ymdL = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    var dOf = function (iso) { return iso ? ymdL(new Date(iso)) : ''; };
    var todayWd = function () { var d = new Date(); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1); return ymdL(d); };
    var wdBetween = function (a, b) { return typeof _spWorkdaysBetween === 'function' ? _spWorkdaysBetween(a, b) : 0; };
    var addWd = function (a, n) { return _spAddWorkdays(a, n); };
    var when = function (iso) { try { return _spDate(iso); } catch (_e) { return iso; } };
    function rebase(o, S) {
      if (!S || !o || !o.ok || !Array.isArray(S.steps)) return S;
      var waves = (o.waves || []), W = function (n) { return waves.find(function (w) { return Number(w.launch) === n; }) || null; };
      var t0 = todayWd();
      var started = waves.some(function (w) { return (w.sent || 0) > 0 || (w.pending || 0) > 0; });
      S._note = o.campaign && o.campaign.paused_at ? 'This SAMpaign is paused. Steps still to come keep these gaps and count from when you resume.' : '';
      if (!started) {
        if (!S.start || S.start < t0) { S.start = t0; S._note = (S._note ? S._note + ' ' : '') + 'Nothing has gone yet, so day 1 is today.'; }
        S._floor = 1; S._fresh = true; return S;
      }
      var emails = S.steps.filter(function (x) { return x.kind === 'email'; }).sort(function (a, b) { return (Number(a.day) || 1) - (Number(b.day) || 1); });
      var w1 = W(1), anchor = dOf(w1 && (w1.first_sent || w1.next_send)) || S.start || t0;
      var firstOld = emails.length ? Number(emails[0].day) || 1 : 1, prevDate = anchor, prevOld = firstOld;
      emails.forEach(function (x, k) {
        var w = W(k + 1), oldDay = Number(x.day) || 1, date, lock = '';
        if (w && (w.sent || 0) > 0) { date = dOf(w.first_sent); lock = ((w.pending || 0) || (w.draft || 0) ? 'Going out since ' : 'Sent ') + when(date); }
        else if (w && (w.pending || 0) > 0) { date = dOf(w.next_send); lock = 'Scheduled from ' + when(date) + '. Change it in the Outbox'; }
        else { date = addWd(prevDate, k ? Math.max(1, oldDay - prevOld) : 0); if (date < t0) date = t0; }
        x._lock = lock; x._date = date; prevDate = date; prevOld = oldDay;
      });
      S.steps.forEach(function (x) { if (x.kind !== 'email' && x.kind !== 'message') x.day = Math.max(1, (Number(x.day) || 1) - firstOld + 1); });
      S.start = anchor;
      emails.forEach(function (x) { x.day = Math.max(1, Math.min(60, wdBetween(anchor, x._date) + 1)); });
      S._started = true; S._floor = Math.min(60, wdBetween(anchor, t0) + 1);
      return S;
    }
    window._bnSeqRebase = rebase;
    var oFrom = window._spSeqFromCampaign;
    window._spSeqFromCampaign = function (o, d) { return rebase(o, oFrom.apply(this, arguments)); };
    window._spSeqFromCampaign._bn = true;
    var oRow = window._spSeqRow;
    window._spSeqRow = function (S, x) {
      var h = oRow.apply(this, arguments);
      if (S && S._started && x._lock) {
        h = h.replace(/<label class="sp-dayin sp-seqday">[\s\S]*?<\/label>/, '<span class="sp-small sp-seqday" style="font-weight:650;color:var(--text)">' + e(x._lock) + '</span>')
          .replace(/<span class="sp-small sp-date">[\s\S]*?<\/span>/, '<span class="sp-small sp-date"></span>')
          .replace(/<button class="sp-x"[\s\S]*?<\/button>/, '<span></span>')
          .replace('<select class="sp-kind"', '<select class="sp-kind" disabled');
      } else if (S && (S._started || S._fresh) && x.kind !== 'message' && _spSeqDateOf(S, x.day) < todayWd()) {
        h = h.replace(/<span class="sp-small sp-date">[\s\S]*?<\/span>/, '<span class="sp-small sp-date">Due now</span>');
      }
      return h;
    };
    var oHtml = window._spSeqHtml;
    window._spSeqHtml = function (S) {
      var h = oHtml.apply(this, arguments);
      var ctx = window._spSeqCtx || {};
      if (ctx.ctx !== 'edit' || !S) return h;
      if (S._started) {
        h = h.replace(/<div class="sp-tpls">[\s\S]*?<\/div>/, '')
          .replace(/<label class="sp-fld" style="max-width:240px">Starts on<input[^>]*><\/label>/, '<div class="sp-small" style="margin:4px 0 10px;line-height:1.5"><b style="color:var(--text)">Started ' + e(when(S.start)) + '.</b> Dates follow what really went out. Steps still to come keep their gap after the step before, from today at the earliest.</div>');
      } else h = h.replace('id="spSeqStart" type="date"', 'id="spSeqStart" type="date" min="' + todayWd() + '"');
      if (S._note) h = '<div class="sp-small" style="margin:0 0 8px;padding:8px 10px;border-radius:10px;background:rgba(200,150,30,.12);line-height:1.45">' + e(S._note) + '</div>' + h;
      return h;
    };
    var oSet = window._spSeqSet;
    window._spSeqSet = function (i, field, val) {
      var S = _spSeqState();
      var ctxE = (window._spSeqCtx || {}).ctx === 'edit';
      if (S && ctxE && i >= 0 && S.steps[i] && S.steps[i]._lock) { _spSeqRender(); return; }
      if (S && ctxE && i < 0 && field === 'start' && val && val < todayWd()) { val = todayWd(); toast('Day 1 can be today at the earliest.'); }
      oSet.apply(this, [i, field, val]);
      if (S && ctxE && S._started && i >= 0 && field === 'day') {
        var x = S.steps[i];
        if (x && x.kind === 'email' && Number(x.day) < S._floor) { x.day = S._floor; toast('An email that has not gone yet can go today at the earliest.'); _spSeqRender(); }
      }
    };
    var oAdd = window._spSeqAdd;
    window._spSeqAdd = function (kind) {
      var S = _spSeqState(), n0 = S && S.steps ? S.steps.length : 0;
      oAdd.apply(this, arguments);
      S = _spSeqState();
      if (S && (window._spSeqCtx || {}).ctx === 'edit' && S.steps.length > n0) {
        var x = S.steps[S.steps.length - 1];
        if (x && x.kind !== 'message' && S._floor && Number(x.day) < S._floor) { x.day = S._floor; _spSeqRender(); }
      }
    };
    // The Sequence tab shows the same real dates.
    var oTab = window._spSeqOrderTab;
    if (typeof oTab === 'function') {
      window._spSeqOrderTab = function (id) {
        var d = (window._spLiCache || {})[id], o = (window._sampOv || {})[id];
        if (d && d.ok && d.sequence && d.sequence.start_date && Array.isArray(d.sequence.steps) && o && o.ok) {
          var keep = d.sequence;
          var S = rebase(o, { start: keep.start_date, steps: keep.steps.map(function (x) { return Object.assign({}, x); }) });
          d.sequence = Object.assign({}, keep, { start_date: S.start, steps: S.steps });
          try { return oTab.apply(this, arguments); } finally { d.sequence = keep; }
        }
        return oTab.apply(this, arguments);
      };
    }
  })();

  window._bnTest = { planGate: planGate, targetsGate: targetsGate, obHtml: obHtml, OB: OB, RD: RD, tLoad: tLoad };
})();
