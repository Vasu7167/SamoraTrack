// Drop AU (3 Dec 2026): named-account programmes. The guided setup with its
// Ready to send check (S1 to S10), and the accounts as a living list with
// status, coverage and Not now (L1 to L4). Org admins set it up here, the
// same as Samora does in admin; owners see and mark their own accounts.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function isAdmin() { try { return !!(profile && (profile.is_org_admin || ['admin', 'super_admin'].indexOf(profile.role) !== -1)); } catch (_e) { return false; } }
  var I = function (d) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    ok: I('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>'),
    block: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.8v5M12 16v.2"/>'),
    todo: I('<circle cx="12" cy="12" r="8.5"/>'),
    x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    list: I('<path d="M8 6.5h11M8 12h11M8 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>'),
    gear: I('<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M6 18l1.6-1.6M16.4 7.6L18 6"/>'),
    copy: I('<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 00-1.5-1.5H6A1.5 1.5 0 004.5 6v8A1.5 1.5 0 006 15.5h2.5"/>'),
    spark: I('<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/>')
  };
  (function css() {
    if (document.getElementById('auCss')) return;
    var st = document.createElement('style'); st.id = 'auCss';
    st.textContent = [
      '.au-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 14px;border-radius:14px;margin:-4px 0 12px;border:1px solid var(--border);background:var(--surface)}',
      '.au-row .au-t{flex:1;min-width:180px;font-size:13px;color:var(--text2)}.au-row .au-t b{color:var(--text)}',
      '.au-steps{display:grid;gap:8px;margin:0;padding:0;list-style:none}',
      '.au-step{border:1px solid var(--border);border-radius:14px;background:var(--surface);overflow:hidden}',
      '.au-sh{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:10px;align-items:flex-start;width:100%;padding:12px 14px}',
      '.au-sh:focus-visible{outline:2px solid var(--c-accent,#B8860B);outline-offset:-2px}',
      '.au-ic{flex:none;margin-top:1px}.au-ic.ok{color:#2E7D4F}.au-ic.block{color:#7A2454}.au-ic.todo{color:var(--text3)}',
      '.au-st{flex:1;min-width:0}.au-st b{font-size:14px}.au-st div{font-size:12.5px;color:var(--text2);margin-top:2px}',
      '.au-n{font-size:11px;font-weight:700;color:var(--text3);letter-spacing:.06em;margin-right:4px}',
      '.au-bl{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:3px}.au-bl li{font-size:12.5px}.au-bl .b{color:#7A2454;font-weight:600}.au-bl .w{color:var(--c-accent-text,#8A6408)}',
      '.au-body{padding:0 14px 14px 40px;display:grid;gap:10px}',
      '.au-ready{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 16px;border-radius:16px;border:1px solid rgba(184,134,11,.35);background:linear-gradient(120deg,rgba(184,134,11,.12),rgba(122,36,84,.06))}',
      '.au-ready.ok{border-color:rgba(46,125,79,.4);background:linear-gradient(120deg,rgba(46,125,79,.12),rgba(184,134,11,.06))}',
      '.au-ready .au-rt{flex:1;min-width:200px}.au-ready .au-rt b{font-size:15px}.au-ready .au-rt div{font-size:12.5px;color:var(--text2);margin-top:2px}',
      '.au-in,.au-ta,.au-sel{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:9px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text)}',
      '.au-ta{min-height:96px;resize:vertical;line-height:1.5}',
      '.au-in:focus,.au-ta:focus,.au-sel:focus{outline:2px solid var(--c-accent,#B8860B);outline-offset:1px}',
      '.au-lbl{font-size:12px;font-weight:650;color:var(--text2);display:grid;gap:4px}',
      '.au-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.au-acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
      '.au-note{font-size:12.5px;color:var(--text2)}',
      '.au-draft{border:1px dashed var(--border);border-radius:12px;padding:10px 12px;display:grid;gap:6px;font-size:13px}',
      '.au-draft label{display:flex;gap:8px;align-items:flex-start}.au-draft small{color:var(--text3)}',
      '.au-chk{margin:0;padding-left:18px;font-size:12.5px;color:var(--text2);display:grid;gap:3px}',
      '.au-cov{font-size:12px;font-weight:650}.au-cov.full{color:#2E7D4F}.au-cov.part{color:var(--c-accent-text,#8A6408)}',
      '.au-why{display:block;font-size:11.5px;color:var(--text3);margin-top:2px}',
      '.au-st2{display:inline-block;font-size:11.5px;font-weight:650;padding:2px 9px;border-radius:99px;white-space:nowrap}',
      '.au-st2.target{background:var(--surface2,rgba(127,127,127,.1));color:var(--text2)}.au-st2.engaged{background:rgba(184,134,11,.12);color:var(--c-accent-text,#8A6408)}',
      '.au-st2.in_conversation{background:rgba(184,134,11,.2);color:var(--c-accent-text,#8A6408)}.au-st2.opportunity{background:rgba(122,36,84,.14);color:#7A2454}',
      '.au-st2.customer{background:rgba(46,125,79,.14);color:#2E7D4F}.au-st2.not_now{background:transparent;border:1px dashed var(--border);color:var(--text3)}.au-st2.excluded{background:transparent;color:var(--text3);text-decoration:line-through}',
      '.au-mini{all:unset;cursor:pointer;font-size:12px;font-weight:650;color:var(--c-accent-text,#8A6408);padding:3px 6px;border-radius:7px}.au-mini:hover{background:rgba(184,134,11,.1)}.au-mini:focus-visible{outline:2px solid var(--c-accent,#B8860B)}',
      '.au-pop{display:grid;gap:8px;padding:10px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-top:6px}',
      '.au-flags{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.au-flag{font-size:11px;font-weight:650;padding:2px 8px;border-radius:99px;background:rgba(46,125,79,.12);color:#2E7D4F;text-decoration:none}.au-flag:hover{text-decoration:underline}.au-rc{color:var(--c-accent-text,#8A6408);font-weight:600}',
      '.au-log{margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:12px;color:var(--text2)}.au-log b{color:var(--text);font-weight:600}',
      '.au-acts-td{white-space:nowrap}',
      '@media (max-width:720px){.au-g2{grid-template-columns:1fr}.au-body{padding-left:14px}',
      '.au-tbl thead{display:none}.au-tbl,.au-tbl tbody{display:block}.au-tbl tr{display:grid;grid-template-columns:1fr auto;gap:4px 10px;padding:10px 0;border-bottom:1px solid var(--border)}.au-tbl tr:last-child{border-bottom:0}',
      '.au-tbl td{display:block;padding:0;border:0;text-align:left!important}.au-tbl td:nth-child(2){text-align:right!important}.au-tbl td:nth-child(3){grid-column:1/-1}.au-tbl td.au-acts-td{grid-column:1/-1;white-space:normal;margin-left:-6px}.au-tbl .at-hide-sm{display:none}}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  var S = { setup: null, list: null, filter: 'all', open: {}, edit: null, importOpen: false };

  function sheet(id, title, inner) {
    var old = document.getElementById(id); if (old) old.remove();
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = id;
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="' + e(title) + '"><button class="at-x" type="button" aria-label="Close">' + IC.x + '</button><div class="au-host">' + inner + '</div></div>';
    var close = function () { dw.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (ev) { if (ev.key === 'Escape') close(); };
    dw.addEventListener('click', function (ev) { if (ev.target === dw || ev.target.closest('.at-x')) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(dw);
    return dw.querySelector('.au-host');
  }
  function head(kick, title, line) { return '<header class="at-hd"><div class="at-k">' + e(kick) + '</div><h2 class="at-t">' + e(title) + '</h2>' + (line ? '<div class="at-v" style="font-size:14px">' + e(line) + '</div>' : '') + '</header>'; }

  // ── Accounts: the living list ─────────────────────────────────────────────
  window.auOpenAccounts = async function () {
    var host = sheet('auAccDw', 'Accounts', '<div class="at-c" style="padding:30px;text-align:center;color:var(--text3)">Reading the accounts…</div>');
    var d = await call('au_accounts_list', {});
    if (!d || !d.ok) { host.innerHTML = '<div class="at-c">' + e((d && d.error) || 'Could not load the accounts.') + '</div>'; return; }
    S.list = d; S.filter = 'all'; paintAccounts(host);
  };
  function paintAccounts(host) {
    var d = S.list; host = host || document.querySelector('#auAccDw .au-host'); if (!host || !d) return;
    var L = d.status_labels || {};
    var chips = [['all', 'All', d.total]].concat(Object.keys(L).filter(function (k) { return d.counts[k]; }).map(function (k) { return [k, L[k], d.counts[k]]; }));
    var rows = d.accounts.filter(function (a) { return S.filter === 'all' || a.status === S.filter; });
    var cov = d.coverage ? d.coverage.full + ' of ' + d.coverage.of + ' fully covered (' + d.coverage.roles.join(', ') + ')' : '';
    var line = d.total ? d.total + (d.total === 1 ? ' account' : ' accounts') + (d.mine ? ', yours' : '') + (cov ? '. ' + cov : '') + '.' : 'No accounts yet.';
    var tbl = rows.map(function (a) {
      var c = a.coverage ? '<span class="au-cov ' + (a.coverage.covered === a.coverage.of ? 'full' : 'part') + '">' + e(a.coverage.label) + '</span>' + ((a.nearest && a.nearest.length) ? '<span class="au-why">' + e(a.nearest[0].note) + '</span>' : a.nudge ? '<span class="au-why">' + e(a.nudge) + '</span>' : '') : '<span class="au-why">Set the roles to see coverage</span>';
      var fl = (a.flags || []).map(function (f) { return '<a class="au-flag" href="' + e(f.url) + '" target="_blank" rel="noopener" title="' + e(f.evidence + (f.date ? ', ' + f.date : '')) + '">' + e(f.label) + '</a>'; }).join('');
      var rc = a.back ? '<span class="au-why au-rc">Back from Not now: ready to re-engage</span>' : a.recycle ? '<span class="au-why' + (a.recycle.ready ? ' au-rc' : '') + '">' + e(a.recycle.label) + '</span>' : '';
      var acts = '<button class="au-mini" type="button" data-au="nn" data-d="' + e(a.domain) + '">' + (a.status === 'not_now' ? 'Change date' : 'Not now') + '</button>' +
        (a.hand ? '<button class="au-mini" type="button" data-au="clear" data-d="' + e(a.domain) + '">Back to evidence</button>' : '<button class="au-mini" type="button" data-au="ex" data-d="' + e(a.domain) + '">Exclude</button>') +
        (d.can_admin ? '<button class="au-mini" type="button" data-au="rm" data-d="' + e(a.domain) + '">Remove</button>' : '');
      var pop = S.edit === a.domain ? '<div class="au-pop"><label class="au-lbl">Come back to it on<input class="au-in" type="date" id="auRv" value="' + e(a.revisit || '') + '"></label><div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="nnsave" data-d="' + e(a.domain) + '">Set Not now</button><button class="g-btn sp-sm" type="button" data-au="cancel">Cancel</button></div></div>' : '';
      return '<tr><td><b>' + e(a.name) + '</b><small>' + e([a.domain, a.segment, a.group_label].filter(Boolean).join(' · ')) + '</small>' + (fl ? '<div class="au-flags">' + fl + '</div>' : '') + pop + '</td><td style="text-align:left"><span class="au-st2 ' + a.status + '">' + e(a.status_label) + '</span><span class="au-why">' + e(a.why) + '</span>' + rc + '</td><td style="text-align:left">' + c + '</td><td class="at-hide-sm">' + a.reached + ' of ' + a.people + '</td>' + (d.mine ? '' : '<td class="at-hide-sm">' + e(a.owner) + '</td>') + '<td class="au-acts-td">' + acts + '</td></tr>';
    }).join('');
    var imp = d.can_admin ? '<section class="at-c" style="display:grid;gap:10px"><div class="au-acts"><b style="flex:1">Add or update accounts</b><button class="au-mini" type="button" data-au="imp">' + (S.importOpen ? 'Hide' : 'Paste a list') + '</button></div>' +
      (S.importOpen ? '<div class="au-note">One account per line: company, domain, owner email, segment. A domain already on the list is updated, never added twice; an owner change keeps the account\'s history.</div><textarea class="au-ta" id="auImp" placeholder="Acme Health, acmehealth.com, sam@yourcompany.com, TPA"></textarea><div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="impgo">Add to the list</button><span class="au-note" id="auImpMsg" role="status"></span></div>' : '') + '</section>' : '';
    var more = d.can_admin && (d.recycle_ready || ((d.programme || {}).signals || []).length) ? '<section class="at-c au-acts">' + (d.recycle_ready ? '<span class="au-note" style="flex:1"><b>' + d.recycle_ready + '</b> ready to re-engage with a new angle</span><button class="g-btn sp-sm" type="button" data-au="recycle">Re-engage</button>' : '<span style="flex:1"></span>') +
      (((d.programme || {}).signals || []).length ? '<button class="g-btn sp-sm" type="button" data-au="signals">Check buying signals</button>' : '') + '<span class="au-note" id="auMoreMsg" role="status"></span></section>' : '';
    host.innerHTML = '<div class="at-wrap">' + head('Named accounts', d.mine ? 'Your accounts' : 'Accounts', line + (d.flagged ? ' ' + d.flagged + ' with a buying signal, shown first.' : '')) + imp + more +
      '<section class="at-c" style="display:grid;gap:10px"><div class="at-f" role="group" aria-label="Filter by status">' + chips.map(function (c) { return '<button type="button" data-auf="' + c[0] + '" class="' + (S.filter === c[0] ? 'on' : '') + '" aria-pressed="' + (S.filter === c[0]) + '">' + e(c[1]) + ' ' + c[2] + '</button>'; }).join('') + '</div>' +
      (rows.length ? '<div class="at-scroll"><table class="at-tbl au-tbl"><thead><tr><th>Account</th><th style="text-align:left">Status</th><th style="text-align:left">Coverage</th><th class="at-hide-sm">Reached</th>' + (d.mine ? '' : '<th class="at-hide-sm">Owner</th>') + '<th></th></tr></thead><tbody>' + tbl + '</tbody></table></div>' : '<div class="au-note">No accounts here.</div>') + '</section>' +
      '<p class="at-note">Status moves from evidence: replies, meetings and deals. Not now and Excluded are set by hand; Not now comes back on its date.</p></div>';
    host.onclick = async function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.auf) { S.filter = b.dataset.auf; paintAccounts(host); return; }
      var k = b.dataset.au, dom = b.dataset.d;
      if (k === 'imp') { S.importOpen = !S.importOpen; paintAccounts(host); return; }
      if (k === 'recycle' || k === 'signals' || k === 'recyclego' || k === 'signalsgo') {
        var go = /go$/.test(k), act = /^recycle/.test(k) ? 'av_recycle' : 'av_signals_scan';
        b.disabled = true; if (go) b.textContent = act === 'av_recycle' ? 'Making them…' : 'Searching…';
        var rr = await call(act, go ? { confirm: true } : {});
        var mm = document.getElementById('auMoreMsg');
        if (!rr || !rr.ok) { b.disabled = false; toast((rr && rr.error) || 'That did not work.', true); return; }
        if (!go) { if (mm) mm.innerHTML = e(rr.note) + ' <button class="g-btn sp-sm sp-gold" type="button" data-au="' + k + 'go">' + (k === 'recycle' ? 'Make them' : 'Search') + '</button>'; b.disabled = false; return; }
        toast(rr.note); var d4 = await call('au_accounts_list', {}); if (d4 && d4.ok) { S.list = d4; paintAccounts(host); }
        return;
      }
      if (k === 'cancel') { S.edit = null; paintAccounts(host); return; }
      if (k === 'nn') { S.edit = dom; paintAccounts(host); var rv = document.getElementById('auRv'); if (rv) rv.focus(); return; }
      if (k === 'impgo') {
        var rows2 = parseRows(document.getElementById('auImp').value);
        if (!rows2.length) { toast('Paste at least one line.', true); return; }
        b.disabled = true;
        var r = await call('au_accounts_import', { rows: rows2 });
        b.disabled = false;
        var msg = document.getElementById('auImpMsg'); if (msg) msg.textContent = r && r.ok ? r.note : ((r && r.error) || 'Could not add them.');
        if (r && r.ok) { var d2 = await call('au_accounts_list', {}); if (d2 && d2.ok) { S.list = d2; paintAccounts(host); var m2 = document.getElementById('auImpMsg'); if (m2) m2.textContent = r.note; } }
        return;
      }
      var body = { domain: dom };
      if (k === 'nnsave') { var v = (document.getElementById('auRv') || {}).value; if (!v) { toast('Pick a date to come back to it.', true); return; } body.hand = 'not_now'; body.revisit = v; }
      else if (k === 'ex') body.hand = 'excluded';
      else if (k === 'clear') body.hand = null;
      else if (k === 'rm') body.remove = true;
      else return;
      b.disabled = true;
      var r3 = await call('au_account_set', body);
      if (!r3 || !r3.ok) { b.disabled = false; toast((r3 && r3.error) || 'Could not change it.', true); return; }
      toast(r3.note); S.edit = null;
      var d3 = await call('au_accounts_list', {}); if (d3 && d3.ok) { S.list = d3; paintAccounts(host); }
    };
  }
  function parseRows(t) {
    return String(t || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var p = l.split(/\t|;|,/).map(function (x) { return x.trim(); });
      var dom = p.find(function (x) { return /\.[a-z]{2,}/i.test(x) && !/@/.test(x); }) || '';
      var em = p.find(function (x) { return /@/.test(x); }) || '';
      var rest = p.filter(function (x) { return x && x !== dom && x !== em; });
      return { company: rest[0] || '', domain: dom, owner_email: em, segment: rest[1] || '' };
    });
  }
  window.auParseRows = parseRows;

  // ── The guided setup and Ready to send ────────────────────────────────────
  window.auOpenSetup = async function () {
    var host = sheet('auSetDw', 'Programme setup', '<div class="at-c" style="padding:30px;text-align:center;color:var(--text3)">Checking every step…</div>');
    await loadSetup(host);
  };
  async function loadSetup(host) {
    var d = await call('au_setup_get', {});
    if (!d || !d.ok) { host.innerHTML = '<div class="at-c">' + e((d && d.error) || 'Only an organisation admin sets up the programme.') + '</div>'; return; }
    S.setup = d; paintSetup(host);
  }
  function stepBody(s, d) {
    var P = d.programme || {};
    if (s.key === 's2') {
      var dr = P.profile_draft && P.profile_draft.draft;
      return '<div class="au-note">Paste the text of their onboarding sheet or sales package. SAM drafts the products, competitors, ideal customer and proof for you to check. Nothing is used until you apply it.</div>' +
        (dr ? draftProfile(dr) : '<textarea class="au-ta" id="auPkg" placeholder="Paste the package text here"></textarea><div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="pkg">' + IC.spark + ' Draft the profile</button></div>');
    }
    if (s.key === 's3') return '<div class="au-acts"><button class="g-btn sp-sm" type="button" data-au="accounts">' + IC.list + ' Open the accounts</button><label class="au-lbl" style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="checkbox" id="auSplit" ' + (P.split && P.split.on ? 'checked' : '') + '> Split into matched groups by channel (email only, LinkedIn only, both) for a clean benchmark</label></div>' +
      '<div class="au-g2"><label class="au-lbl">Required roles per account, one per line: name: words in the title<textarea class="au-ta" id="auRoles" style="min-height:70px" placeholder="Champion: benefits, hr&#10;Technical: cto, engineering, it">' + e((P.roles || []).map(function (r) { return r.label + ': ' + r.terms.join(', '); }).join('\n')) + '</textarea></label>' +
      '<label class="au-lbl">Programme goal (each SAMpaign\'s goal)<textarea class="au-ta" id="auGoal" style="min-height:70px">' + e(P.goal || '') + '</textarea></label></div>' +
      '<label class="au-lbl">Buying signals to flag, one per line: name: what to look for<textarea class="au-ta" id="auSig" style="min-height:70px" placeholder="Hiring integration engineers: a job post for an HRIS integration engineer in the last 90 days">' + e((P.signals || []).map(function (x) { return x.label + (x.look ? ': ' + x.look : ''); }).join('\n')) + '</textarea></label>' +
      '<div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="prog">Save</button></div>';
    if (s.key === 's5') {
      var rd = P.rules_draft && P.rules_draft.draft;
      return '<div class="au-note">Paste their guardrails file: what never to say, who never to contact, and leads already in other tools. SAM proposes rules and lists for you to approve.</div>' +
        (rd ? draftRules(rd) : '<textarea class="au-ta" id="auGuard" placeholder="Paste the guardrails here"></textarea><div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="guard">' + IC.spark + ' Propose rules</button></div>');
    }
    if (s.key === 's6') return '<div class="au-note">Send this link to each person who sends. They sign in with Google or Microsoft and connect their own inboxes; you never handle a password.</div><div class="au-acts"><button class="g-btn sp-sm" type="button" data-au="copy" data-v="' + e(s.link) + '">' + IC.copy + ' Copy the inbox link</button></div>';
    if (s.key === 's7') return '<div class="au-acts"><button class="g-btn sp-sm" type="button" data-au="copy" data-v="' + e(s.link) + '">' + IC.copy + ' Copy the LinkedIn link</button></div>' + (s.checklist ? '<ol class="au-chk">' + s.checklist.map(function (c) { return '<li>' + e(c) + '</li>'; }).join('') + '</ol>' : '');
    if (s.key === 's9') return '<div class="au-g2"><label class="au-lbl">At most this many touches per account a week (email and LinkedIn)<input class="au-in" type="number" min="0" max="50" id="auCap" value="' + e(P.touch_cap_week || '') + '" placeholder="No cap"></label>' +
      '<label class="au-lbl">Days an account rests after no reply, before a new angle<input class="au-in" type="number" min="1" max="730" id="auCool" value="' + e(P.cooldown_days || 90) + '"></label>' +
      '<label class="au-lbl">Pause windows, one per line: from, to, why<textarea class="au-ta" id="auPause" style="min-height:70px" placeholder="2026-12-24, 2027-01-02, Holidays">' + e((P.pause || []).map(function (p) { return p.from + ', ' + p.to + (p.label ? ', ' + p.label : ''); }).join('\n')) + '</textarea></label></div><div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="sched">Save</button><span class="au-note">In a pause window no email or LinkedIn step goes; they carry on after.</span></div>';
    if (s.key === 's10') return '<div class="au-acts"><button class="g-btn sp-sm" type="button" data-au="score">Open the scorecard</button><span class="au-note">Set the measure in Samora admin or ask Samora; the scorecard and weekly email follow it.</span></div>';
    return '';
  }
  function draftProfile(dr) {
    var ck = function (id, label, sub) { return '<label><input type="checkbox" checked data-pk="' + id + '"><span>' + e(label) + (sub ? ' <small>' + e(sub) + '</small>' : '') + '</span></label>'; };
    var h = '<div class="au-draft" id="auPDraft"><b>SAM\'s draft</b>';
    (dr.products || []).forEach(function (p, i) { h += ck('p' + i, 'Product: ' + p.name, p.description); });
    (dr.competitors || []).forEach(function (c, i) { h += ck('c' + i, 'Competitor: ' + c.name, c.notes); });
    var icp = dr.icp || {};
    if (icp.ideal_use_case || (icp.target_industries || []).length || (icp.target_stakeholders || []).length) h += ck('icp', 'Ideal customer: ' + [icp.ideal_use_case, (icp.target_industries || []).join(', '), (icp.target_stakeholders || []).join(', ')].filter(Boolean).join('; '));
    (dr.proof || []).forEach(function (p, i) { h += ck('r' + i, 'Proof: ' + p.title, p.headline || p.metric); });
    return h + '<div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="pkgapply">Apply what is ticked</button><button class="g-btn sp-sm" type="button" data-au="pkgagain">Draft again</button></div></div>';
  }
  function draftRules(rd) {
    var line = function (label, arr) { return arr && arr.length ? '<div><b>' + e(label) + ':</b> ' + e(arr.join(', ')) + '</div>' : ''; };
    return '<div class="au-draft" id="auRDraft"><b>SAM\'s proposal</b>' + line('Never say', rd.forbid_phrases) + line('Never name', rd.forbid_names) + line('Competitors that may be named', rd.allow_competitors) + line('Facts to keep to', rd.required_facts) +
      (rd.no_pricing ? '<div><b>No pricing in writing</b></div>' : '') + line('Do not contact', (rd.do_not_contact || []).map(function (x) { return x.value; })) + line('Already in another tool', rd.suppress) +
      '<div class="au-acts"><button class="g-btn sp-sm sp-gold" type="button" data-au="guardapply">Approve and apply</button><button class="g-btn sp-sm" type="button" data-au="guardagain">Propose again</button></div></div>';
  }
  function paintSetup(host) {
    var d = S.setup; host = host || document.querySelector('#auSetDw .au-host'); if (!host || !d) return;
    var R = d.ready;
    var ready = '<section class="au-ready' + (R.ok ? ' ok' : '') + '" aria-live="polite"><span class="au-ic ' + (R.ok ? 'ok' : 'block') + '">' + (R.ok ? IC.ok : IC.block) + '</span><div class="au-rt"><b>' + e(R.label) + '</b><div>' + (R.ok ? (R.created ? R.created + ' SAMpaigns made so far. A second press adds only accounts not in one yet.' : 'One press makes a SAMpaign per owner' + (d.programme && d.programme.split && d.programme.split.on ? ' and channel group' : '') + ' over their accounts. Nothing is written or sent until each owner launches theirs.') : e('Fix ' + (R.blockers.length === 1 ? 'it' : 'them') + ' in ' + R.blockers.map(function (b) { return 'S' + b.step.slice(1) + ', ' + b.title; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join('; ') + ', below.')) + '</div></div>' +
      '<button class="g-btn sp-gold" type="button" data-au="create" ' + (R.ok ? '' : 'disabled aria-disabled="true"') + '>Create the SAMpaigns</button></section>';
    var steps = '<ol class="au-steps">' + d.steps.map(function (s, i) {
      var st = s.done ? 'ok' : s.blocking.length ? 'block' : 'todo';
      var open = !!S.open[s.key];
      var bl = s.blocking.map(function (b) { return '<li class="b">' + e(b) + '</li>'; }).join('') + s.warn.map(function (w) { return '<li class="w">' + e(w) + '</li>'; }).join('');
      var body = stepBody(s, d);
      return '<li class="au-step"><button class="au-sh" type="button" data-step="' + s.key + '" aria-expanded="' + open + '"' + (body ? '' : ' disabled') + '><span class="au-ic ' + st + '">' + IC[st] + '</span><span class="au-st"><b><span class="au-n">S' + (i + 1) + '</span>' + e(s.title) + '</b><div>' + e(s.detail) + '</div>' + (bl ? '<ul class="au-bl">' + bl + '</ul>' : '') + '</span></button>' + (open && body ? '<div class="au-body">' + body + '</div>' : '') + '</li>';
    }).join('') + '</ol>';
    var log = (d.log || []).length ? '<section class="at-c"><div class="at-lbl" style="margin-bottom:6px">Changes</div><ul class="au-log">' + d.log.slice(0, 6).map(function (l) { return '<li><b>' + e(String(l.at).slice(0, 10)) + '</b> ' + e(l.what) + ' <span style="color:var(--text3)">' + e(l.by) + '</span></li>'; }).join('') + '</ul></section>' : '';
    var sm = S.summary, sum = '<section class="at-c" style="display:grid;gap:8px" id="auSum"><div class="au-acts"><b style="flex:1">Programme summary</b>' + (sm ? '' : '<button class="g-btn sp-sm" type="button" data-au="sum">Show</button>') + '</div>' +
      (sm ? (sm.confirmed ? '<div class="au-note">' + (sm.confirmed.current ? 'Confirmed by ' + e(sm.confirmed.by) + ' on ' + e(String(sm.confirmed.at).slice(0, 10)) + '.' : '<b style="color:#7A2454">Changed since ' + e(sm.confirmed.by) + ' confirmed it on ' + e(String(sm.confirmed.at).slice(0, 10)) + ':</b> ' + e(sm.changes_since.map(function (l) { return l.what; }).join('; '))) + '</div>' : '<div class="au-note">Not confirmed yet.</div>') +
        sm.sections.map(function (x) { return '<div><div class="at-lbl">' + e(x.title) + '</div><ul class="au-chk" style="margin-top:4px">' + x.lines.map(function (l) { return '<li>' + e(l) + '</li>'; }).join('') + '</ul></div>'; }).join('') +
        '<div class="au-acts">' + (sm.confirmed && sm.confirmed.current ? '' : '<button class="g-btn sp-sm sp-gold" type="button" data-au="sumok">Confirm this summary</button>') + '<button class="g-btn sp-sm" type="button" data-au="print">Print</button></div>' : '') + '</section>';
    var tpl = '<section class="at-c" style="display:grid;gap:8px"><div class="au-acts"><b style="flex:1">Templates</b><button class="g-btn sp-sm" type="button" data-au="tsave">Save as a template</button><button class="g-btn sp-sm" type="button" data-au="tlist">Start from one</button></div><div id="auTpl"></div></section>';
    host.innerHTML = '<div class="at-wrap">' + head('Named-account programme', 'Setup', d.accounts ? d.accounts + ' accounts. Every step below, then Ready to send.' : 'Every step below, then Ready to send.') + ready + steps + sum + tpl + log + '</div>';
    host.onclick = function (ev) { onSetup(ev, host); };
  }
  async function onSetup(ev, host) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.step) { S.open[b.dataset.step] = !S.open[b.dataset.step]; paintSetup(host); return; }
    var k = b.dataset.au; if (!k) return;
    var busy = function (on) { b.disabled = on; };
    var after = async function (r, okMsg) { if (!r || !r.ok) { busy(false); toast((r && r.error) || 'That did not work.', true); return false; } toast(okMsg || r.note || 'Saved.'); await loadSetup(host); return true; };
    if (k === 'accounts') { window.auOpenAccounts(); return; }
    if (k === 'score') { try { window.atOpenScorecard(); } catch (_e) {} return; }
    if (k === 'copy') { try { await navigator.clipboard.writeText(b.dataset.v); toast('Link copied. Send it to them.'); } catch (_e) { toast(b.dataset.v); } return; }
    if (k === 'pkg' || k === 'guard') {
      var t = (document.getElementById(k === 'pkg' ? 'auPkg' : 'auGuard') || {}).value || '';
      if (t.trim().length < 40) { toast('Paste the text of the file: at least a few lines.', true); return; }
      busy(true); b.textContent = 'SAM is reading…';
      await after(await call(k === 'pkg' ? 'au_profile_draft' : 'au_rules_propose', { text: t }), 'SAM\'s draft is ready to check.');
      return;
    }
    if (k === 'pkgagain' || k === 'guardagain') { var P0 = S.setup.programme; if (k === 'pkgagain') P0.profile_draft = null; else P0.rules_draft = null; paintSetup(host); return; }
    if (k === 'pkgapply') {
      var dr = S.setup.programme.profile_draft.draft, on = function (id) { var x = document.querySelector('[data-pk="' + id + '"]'); return !x || x.checked; };
      var pick = { products: (dr.products || []).filter(function (_p, i) { return on('p' + i); }), competitors: (dr.competitors || []).filter(function (_c, i) { return on('c' + i); }), icp: on('icp') ? dr.icp : {}, proof: (dr.proof || []).filter(function (_p, i) { return on('r' + i); }) };
      busy(true); await after(await call('au_profile_apply', { draft: pick })); return;
    }
    if (k === 'guardapply') { busy(true); await after(await call('au_rules_apply', { rules: S.setup.programme.rules_draft.draft })); return; }
    if (k === 'prog') {
      var roles = String(document.getElementById('auRoles').value || '').split(/\r?\n/).map(function (l) { var m = l.split(':'); return m.length > 1 ? { label: m[0].trim(), terms: m.slice(1).join(':').split(',').map(function (x) { return x.trim(); }).filter(Boolean) } : null; }).filter(Boolean);
      busy(true); await after(await call('au_programme_set', { roles: roles, goal: document.getElementById('auGoal').value, split: { on: document.getElementById('auSplit').checked }, signals: document.getElementById('auSig').value })); return;
    }
    if (k === 'sched') {
      var pause = String(document.getElementById('auPause').value || '').split(/\r?\n/).map(function (l) { var p = l.split(',').map(function (x) { return x.trim(); }); return p[0] ? { from: p[0], to: p[1] || p[0], label: p.slice(2).join(', ') } : null; }).filter(Boolean);
      busy(true); await after(await call('au_programme_set', { pause: pause, touch_cap_week: Number(document.getElementById('auCap').value) || null, cooldown_days: Number(document.getElementById('auCool').value) || 90 })); return;
    }
    if (k === 'create') {
      busy(true);
      var pv = await call('au_create_sampaigns', {});
      if (!pv || !pv.ok) { busy(false); toast((pv && pv.error) || 'Not ready yet.', true); return; }
      b.outerHTML = '<span class="au-acts"><span class="au-note">' + e(pv.note.replace(/ Press again with confirm to make them\.$/, '')) + '</span><button class="g-btn sp-gold" type="button" data-au="creatego">Make them</button><button class="g-btn" type="button" data-au="createno">Cancel</button></span>';
      return;
    }
    if (k === 'createno') { paintSetup(host); return; }
    if (k === 'sum') { busy(true); var sm0 = await call('av_summary_get', {}); if (!sm0 || !sm0.ok) { busy(false); toast((sm0 && sm0.error) || 'Could not build it.', true); return; } S.summary = sm0; paintSetup(host); var se = document.getElementById('auSum'); if (se && se.scrollIntoView) se.scrollIntoView({ block: 'start' }); return; }
    if (k === 'sumok') { busy(true); var c0 = await call('av_summary_confirm', { hash: S.summary.hash }); if (!c0 || !c0.ok) { busy(false); toast((c0 && c0.error) || 'Could not confirm.', true); return; } toast(c0.note); S.summary = await call('av_summary_get', {}); await loadSetup(host); return; }
    if (k === 'print') { var w = window.open('', '_blank'); if (w) { w.document.write('<title>Programme summary</title><pre style="font:14px/1.6 Georgia,serif;white-space:pre-wrap;padding:24px">' + e(S.summary.org + '\n\n' + S.summary.text) + '</pre>'); w.document.close(); w.print(); } return; }
    if (k === 'tsave') { var tb = document.getElementById('auTpl'); tb.innerHTML = '<div class="au-acts"><input class="au-in" id="auTplName" placeholder="A name, like Bindbee-style pilot" style="flex:1;min-width:180px"><button class="g-btn sp-sm sp-gold" type="button" data-au="tsavego">Save</button></div>'; document.getElementById('auTplName').focus(); return; }
    if (k === 'tsavego') { var nm = document.getElementById('auTplName').value.trim(); if (!nm) { toast('Name the template.', true); return; } busy(true); var t0 = await call('av_template_save', { name: nm }); if (!t0 || !t0.ok) { busy(false); toast((t0 && t0.error) || 'Could not save.', true); return; } toast(t0.note); document.getElementById('auTpl').innerHTML = ''; return; }
    if (k === 'tlist') { busy(true); var tl = await call('av_template_list', {}); busy(false); var tb2 = document.getElementById('auTpl'); if (!tl || !tl.ok) { toast((tl && tl.error) || 'Could not load them.', true); return; }
      tb2.innerHTML = tl.templates.length ? tl.templates.map(function (t) { return '<div class="au-acts"><span style="flex:1"><b>' + e(t.name) + '</b> <span class="au-note">' + e(String(t.at).slice(0, 10)) + '</span></span><button class="g-btn sp-sm" type="button" data-au="tapply" data-n="' + e(t.name) + '">Start from it</button></div>'; }).join('') + '<div class="au-note">It sets roles, pacing, the split, the playbook, handover mentions and the measure (from today). Accounts, addresses and inboxes stay as they are.</div>' : '<div class="au-note">No templates yet. Save this programme as one.</div>'; return; }
    if (k === 'tapply') { busy(true); await after(await call('av_template_apply', { name: b.dataset.n })); return; }
    if (k === 'creatego') {
      busy(true); b.textContent = 'Making them…';
      var r = await call('au_create_sampaigns', { confirm: true });
      if (!r || !r.ok) { busy(false); toast((r && r.error) || 'Could not make them.', true); return; }
      toast(r.note); await loadSetup(host);
      try { if (typeof loadSampaignCampaigns === 'function') loadSampaignCampaigns(); } catch (_e) {}
    }
  }

  // ── On the SAMpaign home: the way in ─────────────────────────────────────
  async function row() {
    var host = document.getElementById('sampaignManualSection'); if (!host || document.getElementById('auRow')) return;
    var adm = isAdmin();
    var d = await call('au_accounts_list', adm ? {} : { owner: 'me' });
    if (!document.getElementById('sampaignManualSection') || document.getElementById('auRow')) return;
    if (!d || !d.ok || (!d.total && !adm)) return;
    var r = document.createElement('div'); r.id = 'auRow'; r.className = 'au-row';
    var c = d.counts || {}, bits = [];
    ['opportunity', 'in_conversation', 'engaged', 'target'].forEach(function (k) { if (c[k]) bits.push(c[k] + ' ' + (d.status_labels[k] || k).toLowerCase()); });
    r.innerHTML = '<span style="color:var(--c-accent-text,#8A6408)">' + IC.list + '</span><div class="au-t"><b>' + (d.total ? (d.mine ? 'Your ' : '') + d.total + ' named accounts' : 'Named accounts') + '</b>' + (bits.length ? ': ' + e(bits.join(', ')) : d.total ? '' : ': set up a programme over a known list of accounts') + '</div>' +
      '<button class="g-btn sp-sm" type="button" data-au="acc">Accounts</button>' + (adm ? '<button class="g-btn sp-sm" type="button" data-au="setup">' + IC.gear + ' Setup</button>' : '');
    var ban = document.getElementById('atBan');
    if (ban && ban.parentNode === host) host.insertBefore(r, ban.nextSibling); else host.insertBefore(r, host.firstChild);
    r.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; if (b.dataset.au === 'acc') window.auOpenAccounts(); if (b.dataset.au === 'setup') window.auOpenSetup(); };
  }
  if (typeof window.loadSampaignWorkspace === 'function' && !window.loadSampaignWorkspace._au) {
    var origWs = window.loadSampaignWorkspace;
    window.loadSampaignWorkspace = function () { var r = origWs.apply(this, arguments); try { setTimeout(row, 0); } catch (_e) {} return r; };
    window.loadSampaignWorkspace._au = true;
  }

  // ── Links the customer gets: connect your inboxes, connect LinkedIn ─────
  function connect(kind) {
    if (kind === 'inboxes') {
      try { switchTab('you'); } catch (_e) {}
      setTimeout(function () {
        try { var a = document.getElementById('youAcc-email'); if (a && !a.classList.contains('open')) toggleYouAcc('email'); } catch (_e) {}
        var host = sheet('auConDw', 'Connect your inboxes', head('Your company asked you to', 'Connect your inboxes', 'Sign in with Google or Microsoft. Samora never sees your password.') +
          '<div class="at-c" style="display:grid;gap:10px;margin-top:12px"><div class="au-acts"><button class="g-btn sp-gold" type="button" data-p="google">Connect a Google inbox</button><button class="g-btn" type="button" data-p="microsoft">Connect an Outlook inbox</button></div><div class="au-note">Connect each inbox you send from. Each one gets its own sender name, signature and footer in You, Email.</div></div>');
        host.onclick = function (ev) { var b = ev.target.closest('button[data-p]'); if (!b) return; try { window.apAdd(b.dataset.p); } catch (_e) { toast('Open You, Email to add an inbox.'); } };
      }, 600);
    } else if (kind === 'linkedin') {
      var host2 = sheet('auConDw', 'Connect LinkedIn', head('Your company asked you to', 'Connect LinkedIn', 'Add Samora to Chrome, then sign in to Samora in it.') +
        '<div class="at-c" style="display:grid;gap:10px;margin-top:12px"><div class="au-acts"><button class="g-btn sp-gold" type="button" data-l="add">Add Samora to Chrome</button></div><ol class="au-chk"><li>Keep LinkedIn open in Chrome on work days.</li><li>Start at 10 to 15 invites a day; Samora holds back when LinkedIn slows down.</li><li>Approve notes in one batch each morning.</li><li>Never run two LinkedIn tools on one account.</li></ol></div>');
      host2.onclick = function (ev) { var b = ev.target.closest('button[data-l]'); if (!b) return; try { window.aeAddPlugin(); } catch (_e) { toast('Open You, LinkedIn to add the plugin.'); } };
    }
  }
  window.auConnect = connect;
  if (typeof window.launchApp === 'function' && !window.launchApp._au) {
    var origLaunch = window.launchApp;
    window.launchApp = function () {
      var r = origLaunch.apply(this, arguments);
      try { var m = /[?&]connect=(inboxes|linkedin)/.exec(location.search); if (m && !(typeof profile !== 'undefined' && profile && profile.role === 'viewer')) setTimeout(function () { connect(m[1]); }, 900); } catch (_e) {}
      return r;
    };
    window.launchApp._au = true;
  }
})();
