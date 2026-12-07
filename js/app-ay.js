// Drop AY (8 Dec 2026): the buying committee of each account.
// One screen per SAMpaign: every account's seats (Champion, Evaluator, Buyer),
// the person in each, one line of why, and one action per seat. The roles are
// set once as seats; a SAMpaign only narrows them. Finding people, finding
// more, rerunning and revealing emails become things SAM does to keep each
// committee full and true, with one allowance shown before any spend.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function ini(n) { return String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join('') || '?'; }
  var IC = {
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    swap: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>',
    refill: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 10-2.3 5.7M20 5v6h-6"/></svg>',
    why: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>'
  };
  (function css() {
    if (document.getElementById('ayCss')) return;
    var st = document.createElement('style'); st.id = 'ayCss';
    st.textContent =
      '.ay-top{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;justify-content:space-between;margin-bottom:14px}.ay-top h3{margin:2px 0 6px;font-size:20px}' +
      '.ay-prog{height:6px;border-radius:99px;background:var(--border);overflow:hidden;width:min(320px,100%)}.ay-prog i{display:block;height:100%;background:linear-gradient(90deg,#B8860B,#E8B84B)}' +
      '.ay-al{font-size:12px;color:var(--text2)}.ay-al b{color:var(--text)}' +
      '.ay-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 14px;border-radius:14px;border:1px solid rgba(200,150,30,.35);background:rgba(200,150,30,.07);margin-bottom:14px}.ay-bar span{flex:1;min-width:220px;font-size:13px;line-height:1.45}' +
      '.ay-tabs{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}.ay-tabs button{all:unset;cursor:pointer;font-size:12.5px;font-weight:650;padding:6px 12px;border-radius:99px;border:1px solid var(--border);color:var(--text2)}.ay-tabs button.on{background:var(--text);color:var(--bg);border-color:var(--text)}' +
      '.ay-acc{border:1px solid var(--border);border-radius:16px;padding:14px;margin-bottom:12px}.ay-ah{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;margin-bottom:10px}.ay-ah h4{margin:0;font-size:15px}.ay-ah small{color:var(--text2)}' +
      '.ay-dots{margin-left:auto;display:flex;gap:4px}.ay-dots i{width:9px;height:9px;border-radius:50%;background:var(--border)}.ay-dots i.ok{background:#2E7D4F}.ay-dots i.p{background:#D9A21B}.ay-dots i.w{background:#C0504D}' +
      '.ay-seats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}' +
      '.ay-seat{border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:7px;min-height:150px;background:var(--surface,transparent)}' +
      '.ay-seat.empty{border-style:dashed}.ay-seat.weak{border-color:rgba(192,80,77,.45)}.ay-seat.approved{border-color:rgba(46,125,79,.4)}' +
      '.ay-sl{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--text2)}.ay-sl em{font-style:normal;font-weight:600;letter-spacing:0;text-transform:none;opacity:.75}' +
      '.ay-pill{margin-left:auto;font-size:10.5px;font-weight:750;letter-spacing:0;text-transform:none;padding:2px 8px;border-radius:99px;background:rgba(200,150,30,.16);color:#8A6408}.ay-pill.approved{background:rgba(46,125,79,.12);color:#2E7D4F}.ay-pill.weak{background:rgba(192,80,77,.12);color:#A33A3A}.ay-pill.empty{background:rgba(127,127,127,.12);color:var(--text2)}' +
      '.ay-who{display:flex;gap:10px;align-items:center}.ay-av{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-weight:700;font-size:13px;background:#2A1B12;color:#E8B84B}' +
      '.ay-who b{display:block;font-size:13.5px}.ay-who small{display:block;font-size:12px;color:var(--text2)}' +
      '.ay-why{display:flex;gap:6px;font-size:12px;line-height:1.4;color:var(--text2)}.ay-why svg{flex:none;margin-top:1px}.ay-mail{display:flex;gap:6px;align-items:center;font-size:11.5px;color:var(--text2)}' +
      '.ay-act{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}.ay-act button,.ay-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:6px 10px;border-radius:9px;border:1px solid var(--border);color:var(--text)}' +
      '.ay-act button.go,.ay-btn.go{border-color:transparent;background:linear-gradient(135deg,#B8860B,#E8B84B);color:#2A1B12}.ay-act button[disabled],.ay-btn[disabled]{opacity:.5;pointer-events:none}' +
      '.ay-act select{font:inherit;font-size:12px;padding:5px 8px;border-radius:9px;border:1px solid var(--border);background:var(--bg);color:var(--text);max-width:100%}' +
      '.ay-also{margin-top:10px}.ay-also summary{cursor:pointer;font-size:12.5px;color:var(--text2)}.ay-ar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12.5px;padding:7px 0;border-top:1px solid var(--border)}.ay-ar span{flex:1;min-width:180px}.ay-ar i{font-style:normal;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(127,127,127,.12);color:var(--text2)}' +
      '.ay-roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ay-rc{border:1px solid var(--border);border-radius:14px;padding:12px}.ay-rc h4{margin:0;font-size:14px}.ay-rc p{margin:2px 0 10px;font-size:12px;color:var(--text2)}' +
      '.ay-chip{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;padding:5px 9px;border-radius:10px;border:1px solid var(--border);margin:0 6px 6px 0}.ay-chip small{font-size:10.5px;font-weight:750;padding:1px 6px;border-radius:99px;background:rgba(127,127,127,.12);color:var(--text2)}' +
      '.ay-chip small.wins{background:rgba(200,150,30,.18);color:#8A6408}.ay-chip small.yours{background:rgba(122,36,84,.1);color:#7A2454}.ay-chip.off{opacity:.45;text-decoration:line-through}.ay-chip button{all:unset;cursor:pointer;opacity:.6}.ay-chip input{margin:0}' +
      '.ay-rc input[type=text],.ay-in{width:100%;box-sizing:border-box;font:inherit;font-size:12.5px;padding:7px 9px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text)}' +
      '@media (max-width:760px){.ay-seats,.ay-roles{grid-template-columns:1fr}.ay-seat{min-height:0}}';
    document.head.appendChild(st);
  })();
  function drawer(id, label, inner, width) {
    var old = document.getElementById(id); if (old) old.remove();
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = id;
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="' + e(label) + '" style="width:min(' + (width || 1080) + 'px,100%)"><button class="at-x" type="button" aria-label="Close">&times;</button>' + inner + '</div>';
    document.body.appendChild(dw);
    var close = function () { dw.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (ev) { if (ev.key === 'Escape') close(); };
    dw.querySelector('.at-x').onclick = close; dw.addEventListener('click', function (ev) { if (ev.target === dw) close(); });
    document.addEventListener('keydown', esc);
    return dw;
  }
  var CM = {}, VIEW = { filter: 'all' };

  // ── The committee screen ──────────────────────────────────────────────────
  function seatHtml(a, s, also) {
    var st = s.status, pillT = st === 'approved' ? IC.check + ' Approved' : st === 'proposed' ? 'SAM\'s pick' : st === 'weak' ? 'Weak: ' + e(s.weak) : 'Empty';
    var head = '<div class="ay-sl">' + e(s.label) + ' <em>' + e(s.what) + '</em><span class="ay-pill ' + st + '">' + pillT + '</span></div>';
    var swap = also.length ? '<select data-swap aria-label="Swap the ' + e(s.label) + '"><option value="">' + (s.person ? 'Swap for…' : 'Put someone here…') + '</option>' + also.map(function (p) { return '<option value="' + e(p.id) + '">' + e(p.name + (p.title ? ', ' + p.title : '')) + '</option>'; }).join('') + '</select>' : '';
    if (!s.person) return '<div class="ay-seat empty" data-a="' + e(a.account_id) + '" data-s="' + e(s.seat) + '">' + head + '<div class="ay-why">' + IC.why + '<span>' + e(s.why) + '</span></div>' +
      '<div class="ay-act"><button class="go" type="button" data-fill>' + IC.refill + ' Fill this seat</button>' + swap + '</div></div>';
    return '<div class="ay-seat ' + st + '" data-a="' + e(a.account_id) + '" data-s="' + e(s.seat) + '">' + head +
      '<div class="ay-who"><span class="ay-av" aria-hidden="true">' + e(ini(s.person.name)) + '</span><div><b>' + e(s.person.name) + '</b><small>' + e(s.person.title) + '</small></div></div>' +
      '<div class="ay-why">' + IC.why + '<span>' + e(s.why) + '</span></div>' +
      '<div class="ay-mail">' + IC.mail + '<span>' + (s.person.email === 'ready' ? 'Email ready' : 'Email revealed when SAM writes') + '</span></div>' +
      '<div class="ay-act">' + (st === 'proposed' ? '<button class="go" type="button" data-do="approve">' + IC.check + ' Approve</button>' : '') + (st === 'weak' || st === 'proposed' ? '<button type="button" data-do="refill">' + IC.refill + ' Refill</button>' : '') + swap + '</div></div>';
  }
  function accHtml(a) {
    var also = a.also || [];
    var dots = a.seats.map(function (s) { return '<i class="' + (s.status === 'approved' ? 'ok' : s.status === 'proposed' ? 'p' : s.status === 'weak' ? 'w' : '') + '" title="' + e(s.label + ': ' + s.status) + '"></i>'; }).join('');
    return '<div class="ay-acc" data-acc="' + e(a.account_id) + '"><div class="ay-ah"><h4>' + e(a.account) + '</h4><small>' + (a.staff ? e(a.staff) + ' staff · ' : '') + (a.full ? 'Full committee' : a.empty ? pl(a.empty, 'empty seat') : a.weak ? pl(a.weak, 'seat needs', 'seats need') + ' you' : '') + '</small><span class="ay-dots" aria-hidden="true">' + dots + '</span></div>' +
      '<div class="ay-seats">' + a.seats.map(function (s) { return seatHtml(a, s, also); }).join('') + '</div>' +
      (also.length ? '<details class="ay-also"><summary>Also at the account (' + also.length + ')</summary>' + also.map(function (p) { return '<div class="ay-ar"><span><b>' + e(p.name) + '</b>, ' + e(p.title) + '</span><i>' + e(p.why) + '</i></div>'; }).join('') + '</details>' : '') + '</div>';
  }
  function needsYou(a) { return a.seats.some(function (s) { return s.status !== 'approved'; }); }
  function paint(id) {
    var d = CM[id], dw = document.getElementById('ayDw'); if (!d || !dw) return;
    var list = d.accounts.filter(function (a) { return VIEW.filter === 'all' ? true : VIEW.filter === 'needs' ? needsYou(a) : a.full; });
    var pct = d.total ? Math.round(d.full / d.total * 100) : 0;
    var proposed = d.accounts.reduce(function (n, a) { return n + a.seats.filter(function (s) { return s.status === 'proposed'; }).length; }, 0);
    dw.querySelector('.ay-body').innerHTML =
      '<div class="ay-top"><div><div class="sp-lbl">Buying committees</div><h3>' + e(d.headline) + '</h3><div class="ay-prog" role="progressbar" aria-label="Accounts with a full committee" aria-valuemin="0" aria-valuemax="' + d.total + '" aria-valuenow="' + d.full + '"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="ay-al"><b>' + d.allowance.left + '</b> of ' + d.allowance.cap + ' left this month <button class="ay-btn" type="button" data-roles style="margin-left:8px">Roles</button></div></div>' +
      (d.fill_line ? '<div class="ay-bar"><span>' + e(d.fill_line) + ' Names and titles first; emails only when SAM writes.</span><button class="ay-btn go" type="button" data-fillall>Fill ' + pl(d.empty_seats, 'seat') + '</button></div>' : '') +
      (proposed ? '<div class="ay-bar" style="border-color:var(--border);background:transparent"><span>SAM picked ' + pl(proposed, 'person', 'people') + '. Approve them all, or change any seat below.</span><button class="ay-btn" type="button" data-approveall>Approve all ' + proposed + '</button></div>' : '') +
      '<div class="ay-tabs" role="tablist">' + [['all', 'All ' + d.total], ['needs', 'Needs you ' + d.accounts.filter(needsYou).length], ['full', 'Full ' + d.full]].map(function (t) { return '<button type="button" role="tab" aria-selected="' + (VIEW.filter === t[0]) + '" class="' + (VIEW.filter === t[0] ? 'on' : '') + '" data-f="' + t[0] + '">' + e(t[1]) + '</button>'; }).join('') + '</div>' +
      (list.length ? list.map(accHtml).join('') : '<div class="aw-note">Nothing here. Every committee in this view is done.</div>') +
      (d.reveal_line ? '<div class="aw-note">' + e(d.reveal_line) + '</div>' : '');
    wire(id, dw);
  }
  async function refresh(id) { var d = await call('ay_committees', { campaign_id: id }); if (d && d.ok && Array.isArray(d.accounts)) { CM[id] = d; paint(id); try { _spRenderHeader(id); } catch (_e) {} } }
  function wire(id, dw) {
    dw.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { VIEW.filter = b.getAttribute('data-f'); paint(id); }; });
    var r = dw.querySelector('[data-roles]'); if (r) r.onclick = function () { ayRoles(id); };
    var fa = dw.querySelector('[data-fillall]'); if (fa) fa.onclick = function () { fill(id, null, fa); };
    var ap = dw.querySelector('[data-approveall]'); if (ap) ap.onclick = async function () {
      ap.disabled = true;
      for (var i = 0; i < CM[id].accounts.length; i++) { var a = CM[id].accounts[i]; for (var j = 0; j < a.seats.length; j++) if (a.seats[j].status === 'proposed') await call('ay_seat', { campaign_id: id, account_id: a.account_id, seat: a.seats[j].seat, do: 'approve' }); }
      toast('Approved. SAM writes to them next.'); refresh(id);
    };
    dw.querySelectorAll('.ay-seat').forEach(function (box) {
      var aid = box.getAttribute('data-a'), sk = box.getAttribute('data-s');
      box.querySelectorAll('[data-do]').forEach(function (b) { b.onclick = async function () {
        b.disabled = true; var x = await call('ay_seat', { campaign_id: id, account_id: aid, seat: sk, do: b.getAttribute('data-do') });
        if (!x || !x.ok) { b.disabled = false; toast((x && x.error) || 'Could not change it.', true); return; }
        toast(x.note); patchAccount(id, x.account);
        if (x.needs_search) { var nb = document.querySelector('.ay-seat[data-a="' + aid + '"][data-s="' + sk + '"] [data-fill]'); if (nb) nb.focus(); }
      }; });
      var sw = box.querySelector('[data-swap]'); if (sw) sw.onchange = async function () {
        if (!sw.value) return; sw.disabled = true;
        var x = await call('ay_seat', { campaign_id: id, account_id: aid, seat: sk, do: 'swap', contact_id: sw.value });
        if (!x || !x.ok) { sw.disabled = false; toast((x && x.error) || 'Could not swap.', true); return; }
        toast(x.note); patchAccount(id, x.account);
      };
      var fb = box.querySelector('[data-fill]'); if (fb) fb.onclick = function () { fill(id, [aid], fb); };
    });
  }
  function patchAccount(id, acc) {
    var d = CM[id]; if (!d || !acc) return refresh(id);
    d.accounts = d.accounts.map(function (a) { return a.account_id === acc.account_id ? acc : a; });
    d.full = d.accounts.filter(function (a) { return a.full; }).length;
    d.headline = d.full + ' of ' + pl(d.total, 'account') + ' ' + (d.total === 1 ? 'has' : 'have') + ' a full committee';
    paint(id); try { _spRenderHeader(id); } catch (_e) {}
  }
  async function fill(id, accountIds, btn) {
    var body = { campaign_id: id }; if (accountIds) body.account_ids = accountIds;
    var p = await call('ay_fill', body);
    if (!p || !p.ok) { toast((p && p.error) || 'Not now.', true); return; }
    if (!p.seats) { toast(p.note); return; }
    // The cost is on the button: one press to confirm, no dialog.
    if (!btn._sure) { btn._sure = true; btn.innerHTML = 'Yes, fill ' + pl(p.seats, 'seat') + ' · ' + p.seats + ' of ' + p.allowance.left + ' left'; btn.title = p.note; setTimeout(function () { if (btn.isConnected && btn._sure) { btn._sure = false; btn.innerHTML = IC.refill + ' Fill'; } }, 6000); return; }
    btn.disabled = true; btn.innerHTML = 'SAM is searching…';
    var x = await call('ay_fill', Object.assign({ confirm: true }, body));
    toast(x && x.ok ? x.note : (x && x.error) || 'Could not fill them.', !(x && x.ok));
    refresh(id);
  }
  window.ayCommittees = async function (id) {
    var dw = drawer('ayDw', 'Buying committees', '<div class="ay-body"><div class="aw-note">Loading the committees…</div></div>');
    void dw; VIEW.filter = 'all';
    await refresh(id);
    if (!CM[id]) document.querySelector('#ayDw .ay-body').innerHTML = '<div class="aw-note">Could not load the committees just now.</div>';
  };

  // ── Roles: set once by an admin, narrowed by a SAMpaign ───────────────────
  window.ayRoles = async function (id) {
    var d = await call('ay_roles_get', { campaign_id: id });
    if (!d || !d.ok) { toast((d && d.error) || 'Could not load the roles.', true); return; }
    var narrow = d.narrow || { drop_seats: [], drop_titles: [] };
    var src = function (x) { return x.from === 'wins' ? '<small class="wins">' + (x.wins || 1) + ' of ' + (d.wins_total || x.wins || 1) + ' wins</small>' : x.from === 'customer' ? '<small class="yours">yours</small>' : '<small>SAM</small>'; };
    var col = function (s) {
      var off = narrow.drop_seats.indexOf(s.key) >= 0;
      return '<div class="ay-rc" data-seat="' + e(s.key) + '"><h4>' + (d.can_edit ? '' : '<label style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" data-seaton ' + (off ? '' : 'checked') + '> ') + e(s.label) + (d.can_edit ? '' : '</label>') + '</h4><p>The one who ' + e(s.what) + '.</p>' +
        s.titles.map(function (x) { var dropped = narrow.drop_titles.indexOf(x.t.toLowerCase()) >= 0; return '<span class="ay-chip' + (dropped || off ? ' off' : '') + '" data-t="' + e(x.t) + '">' + (d.can_edit ? '' : '<input type="checkbox" data-ton ' + (dropped ? '' : 'checked') + ' aria-label="Use ' + e(x.t) + '">') + e(x.t) + ' ' + src(x) + (d.can_edit ? '<button type="button" data-rm aria-label="Remove ' + e(x.t) + '">&times;</button>' : '') + '</span>'; }).join('') +
        (d.can_edit ? '<input type="text" data-add placeholder="Add a title, then Enter">' : '') + '</div>';
    };
    var inner = '<div class="sp-lbl">Roles</div><h3 style="margin:4px 0 4px">Who buys, as seats</h3><div class="aw-note">' + e(d.note) + ' No seniority boxes: titles decide, best from your wins.</div>' +
      (d.suggestion ? '<div class="ay-bar"><span><b>' + e(String(d.suggestion.by).split(' ')[0]) + ' suggests:</b> ' + e(d.suggestion.text) + '</span></div>' : '') +
      '<div class="ay-roles">' + d.seats.map(col).join('') + '</div>' +
      (d.can_edit ? '<details style="margin-top:12px"><summary style="cursor:pointer;font-size:13px;font-weight:650">Learn from your wins</summary><div class="aw-note">Paste the job titles from your closed-won deals, one per line (a HubSpot or CRM export works). SAM puts each in its seat and ranks by how often it won.</div><textarea class="ay-in" rows="5" data-wins placeholder="Implementation Manager\nDirector of EDI\nVP Operations"></textarea><div style="margin-top:6px"><button class="ay-btn" type="button" data-learn>Learn from these</button></div></details>' +
        '<div style="display:flex;gap:8px;margin-top:14px"><button class="ay-btn go" type="button" data-save>Save the roles</button><span class="aw-note" data-msg></span></div>'
        : '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;align-items:center"><button class="ay-btn go" type="button" data-narrow>Save for this SAMpaign</button><input class="ay-in" data-sug placeholder="Suggest a change to your admin, for example: add Eligibility Manager" style="flex:1;min-width:220px"><button class="ay-btn" type="button" data-suggest>Suggest</button><span class="aw-note" data-msg></span></div>');
    var dw = drawer('ayRolesDw', 'Roles', inner, 980);
    var msg = dw.querySelector('[data-msg]');
    var current = function () { return d.seats.map(function (s) { var box = dw.querySelector('[data-seat="' + s.key + '"]'); return { key: s.key, titles: [].slice.call(box.querySelectorAll('.ay-chip')).map(function (c) { var t = c.getAttribute('data-t'); var o = s.titles.find(function (x) { return x.t === t; }); return o || { t: t, from: 'customer' }; }) }; }); };
    dw.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { b.closest('.ay-chip').remove(); }; });
    dw.querySelectorAll('[data-add]').forEach(function (inp) { inp.onkeydown = function (ev) { if (ev.key !== 'Enter' || !inp.value.trim()) return; ev.preventDefault(); var c = document.createElement('span'); c.className = 'ay-chip'; c.setAttribute('data-t', inp.value.trim()); c.innerHTML = e(inp.value.trim()) + ' <small class="yours">yours</small><button type="button" data-rm aria-label="Remove">&times;</button>'; c.querySelector('[data-rm]').onclick = function () { c.remove(); }; inp.parentNode.insertBefore(c, inp); inp.value = ''; }; });
    dw.querySelectorAll('[data-ton],[data-seaton]').forEach(function (cb) { cb.onchange = function () { var chip = cb.closest('.ay-chip'); if (chip) chip.classList.toggle('off', !cb.checked); else cb.closest('.ay-rc').querySelectorAll('.ay-chip').forEach(function (c) { c.classList.toggle('off', !cb.checked); }); }; });
    var sv = dw.querySelector('[data-save]'); if (sv) sv.onclick = async function () { var x = await call('ay_roles_set', { seats: current() }); msg.textContent = x && x.ok ? x.note : (x && x.error) || 'Could not save.'; if (x && x.ok) { toast('Roles saved.'); if (CM[id]) refresh(id); } };
    var ln = dw.querySelector('[data-learn]'); if (ln) ln.onclick = async function () { var x = await call('ay_wins_import', { text: dw.querySelector('[data-wins]').value }); if (x && x.ok) { toast(x.note); ayRoles(id); } else msg.textContent = (x && x.error) || 'Could not read them.'; };
    var nw = dw.querySelector('[data-narrow]'); if (nw) nw.onclick = async function () {
      var ds = [].slice.call(dw.querySelectorAll('[data-seaton]')).filter(function (cb) { return !cb.checked; }).map(function (cb) { return cb.closest('.ay-rc').getAttribute('data-seat'); });
      var dt = [].slice.call(dw.querySelectorAll('[data-ton]')).filter(function (cb) { return !cb.checked; }).map(function (cb) { return cb.closest('.ay-chip').getAttribute('data-t'); });
      var x = await call('ay_narrow', { campaign_id: id, drop_seats: ds, drop_titles: dt }); msg.textContent = x && x.ok ? x.note : (x && x.error) || 'Could not save.'; if (x && x.ok) { toast(x.note); if (CM[id]) refresh(id); }
    };
    var sg = dw.querySelector('[data-suggest]'); if (sg) sg.onclick = async function () { var t = dw.querySelector('[data-sug]').value.trim(); if (!t) { msg.textContent = 'Say what to change.'; return; } var x = await call('ay_suggest', { campaign_id: id, text: t }); msg.textContent = x && x.ok ? x.note : 'Could not send it.'; };
  };

  // ── One flow: the old buttons lead here ──────────────────────────────────
  function swapFn(name, fn) { if (typeof window[name] === 'function' && !window[name]._ay) { var o = window[name]; window[name] = function () { return fn.apply(this, [o].concat([].slice.call(arguments))); }; window[name]._ay = true; } }
  // Once a SAMpaign's committees are loaded, every older door opens the one flow.
  function on(id) { return !!(CM[id] && Array.isArray(CM[id].accounts)); }
  swapFn('openSampaignScoutProfile', function (o, id) { return on(id) ? ayRoles(id) : o.call(this, id); });
  swapFn('awTargeting', function (o, id) { return on(id) ? ayRoles(id) : o.call(this, id); });
  swapFn('axPicks', function (o, id) { return on(id) ? ayCommittees(id) : o.call(this, id); });
  swapFn('g18FindPeople', function (o, id) { var ov = (window._sampOv || {})[id]; if (on(id) && ov && ov.campaign && ov.campaign.scope === 'list') return ayCommittees(id); return o.call(this, id); });
  // Reveal at write time: the cost is said before anything is spent.
  swapFn('sampWriteDrafts', async function (o, id, launch) {
    if (Number(launch) !== 1 || !on(id)) return o.call(this, id, launch);
    var p = await call('ay_reveal', { campaign_id: id }).catch(function () { return null; });
    if (!p || !p.ok || !p.count) return o.call(this, id, launch);
    var self = this;
    var dw = drawer('ayRevealDw', 'Reveal emails', '<div class="sp-lbl">Before SAM writes</div><h3 style="margin:4px 0 6px">' + e(pl(p.count, 'person', 'people')) + ' in a seat need an email</h3><div class="aw-note">' + e(p.note) + '</div>' +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="ay-btn go" type="button" data-yes>Reveal and write</button><button class="ay-btn" type="button" data-no>Write for the rest now</button></div>', 560);
    dw.querySelector('[data-yes]').onclick = async function () { this.disabled = true; this.textContent = 'Revealing…'; var x = await call('ay_reveal', { campaign_id: id, confirm: true }); toast(x && x.ok ? x.note : (x && x.error) || 'Could not reveal them.', !(x && x.ok)); dw.remove(); return o.call(self, id, launch); };
    dw.querySelector('[data-no]').onclick = function () { dw.remove(); return o.call(self, id, launch); };
  });

  // ── The header and the launch plan ───────────────────────────────────────
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._ay) {
    var origH = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = origH.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var o = (window._sampOv || {})[id]; if (!(o && o.ok && o.campaign) || o.campaign.archived) return r;
        // One object replaces the older chips: who to hunt and who SAM writes to.
        if (!CM['_l' + id]) { CM['_l' + id] = 1; call('ay_committees', { campaign_id: id }).then(function (d) { if (d && d.ok && Array.isArray(d.accounts)) { CM[id] = d; try { _spRenderHeader(id); } catch (_e) {} try { _spGuideRender(id); } catch (_e) {} } }); }
        var d = CM[id]; if (!d) return r;
        el.querySelectorAll('.aw-line .aw-chip').forEach(function (c) { if (/Who to hunt|Who SAM writes to/.test(c.textContent)) c.remove(); });
        var x = document.createElement('div'); x.className = 'aw-line ay-line';
        x.innerHTML = '<button class="aw-go ' + (d.full === d.total && d.total ? 'green' : d.empty_seats || d.weak ? 'amber' : 'green') + '" type="button" onclick="ayCommittees(\'' + e(id) + '\')">Committees: ' + d.full + ' of ' + d.total + ' full</button><button class="aw-chip d" type="button" style="cursor:pointer" onclick="ayRoles(\'' + e(id) + '\')">Roles</button>';
        var first = el.querySelector('.aw-line');
        if (first) first.parentNode.insertBefore(x, first); else el.appendChild(x);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._ay = true;
  }
  if (typeof window._spGuideSteps === 'function' && !window._spGuideSteps._ay) {
    var origS = window._spGuideSteps;
    window._spGuideSteps = function (id, o) {
      var st = origS.apply(this, arguments);
      try {
        var d = CM[id]; if (!d || !o || !o.campaign || o.campaign.scope !== 'list') return st;
        var pp = st.find(function (s) { return s.key === 'people'; });
        if (pp) { pp.title = 'Fill the committees'; pp.done = d.total > 0 && d.full === d.total; pp.text = d.headline + '. Each account gets a Champion, an Evaluator and a Buyer, with why.'; pp.acts = [['gold', d.empty_seats ? 'Fill ' + pl(d.empty_seats, 'seat') : 'Open committees', 'ayCommittees(\'' + id + '\')']]; }
        // Emails are revealed when SAM writes: no separate step.
        st = st.filter(function (s) { return s.key !== 'emails'; });
      } catch (_e) {}
      return st;
    };
    window._spGuideSteps._ay = true;
  }
  // ── One allowance in You, Usage ──────────────────────────────────────────
  if (typeof window.aeUsageLoad === 'function' && !window.aeUsageLoad._ay) {
    var origU = window.aeUsageLoad;
    window.aeUsageLoad = async function () {
      var d = await origU.apply(this, arguments);
      try { if (d && d.ok && Array.isArray(d.kinds)) d.kinds = d.kinds.filter(function (k) { return ['scout', 'reveal', 'enrich'].indexOf(k.kind || k.key) < 0 && !/reveal|enrich|compan(y|ies) searched|finding people/i.test(k.label || ''); }); } catch (_e) {}
      return d;
    };
    window.aeUsageLoad._ay = true;
  }
  if (typeof window.g19RenderYouUsage === 'function' && !window.g19RenderYouUsage._ay) {
    var origY = window.g19RenderYouUsage;
    window.g19RenderYouUsage = async function () {
      var r = await origY.apply(this, arguments);
      try {
        var al = await call('ay_allowance', {});
        var box = document.querySelector('.ae-us'); if (!box || !al || !al.ok || box.querySelector('.ay-m')) return r;
        var pct = Math.min(100, Math.round(al.used / Math.max(1, al.cap) * 100));
        var h = [].slice.call(box.querySelectorAll('h4')).find(function (x) { return /This month/.test(x.textContent); });
        var m = document.createElement('div'); m.className = 'ae-m ay-m' + (pct >= 100 ? ' full' : pct >= 80 ? ' near' : '');
        m.innerHTML = '<div class="ae-mh"><span>Finding people and revealing emails</span><b>' + al.used + ' <small>of ' + al.cap + '</small></b></div><div class="ae-mb" role="progressbar" aria-label="Finding people and revealing emails" aria-valuemin="0" aria-valuemax="' + al.cap + '" aria-valuenow="' + al.used + '"><i style="width:' + pct + '%"></i></div><div class="ae-ms">One allowance for the month. Shown before anything is spent.</div>';
        if (h) h.parentNode.insertBefore(m, h.nextSibling); else box.appendChild(m);
      } catch (_e) {}
      return r;
    };
    window.g19RenderYouUsage._ay = true;
  }
})();
