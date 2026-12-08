// Drop AZ (9 Dec 2026): signals first.
// One Signals screen per SAMpaign, open to the rep: each account's signals,
// newest first, with type, date, grade, why it matters and the source. Three
// actions per signal (Genuine, Not genuine, Use this one first), the rep's own
// signals, where SAM looks, a sheet to download, and refresh on demand. Every
// first email and invite note opens from a signal the rep marked, and says
// what it was built on. Cancelled and replaced items stay out of sight.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function day(iso) { var t = Date.parse(iso || ''); return isNaN(t) ? '' : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
  var IC = {
    ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    no: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/></svg>',
    radar: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l5-5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 10-2.3 5.7M20 5v6h-6"/></svg>',
    sheet: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 9h16M4 14.5h16M10 9v11.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    eye: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>'
  };
  (function css() {
    if (document.getElementById('azCss')) return;
    var st = document.createElement('style'); st.id = 'azCss';
    st.textContent =
      '.az-top{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;justify-content:space-between;margin-bottom:12px}.az-top h3{margin:2px 0 6px;font-size:20px}' +
      '.az-prog{height:6px;border-radius:99px;background:var(--border);overflow:hidden;width:min(320px,100%)}.az-prog i{display:block;height:100%;background:linear-gradient(90deg,#B8860B,#E8B84B)}' +
      '.az-tools{display:flex;gap:8px;flex-wrap:wrap}.az-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;padding:7px 11px;border-radius:10px;border:1px solid var(--border);color:var(--text)}' +
      '.az-btn.go{border-color:transparent;background:linear-gradient(135deg,#B8860B,#E8B84B);color:#2A1B12}.az-btn.sm{font-size:12px;padding:5px 9px;border-radius:9px}.az-btn[disabled]{opacity:.5;pointer-events:none}.az-btn:focus-visible{outline:2px solid #B8860B;outline-offset:2px}' +
      '.az-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 14px;border-radius:14px;border:1px solid rgba(200,150,30,.35);background:rgba(200,150,30,.07);margin-bottom:12px}.az-bar span{flex:1;min-width:220px;font-size:13px;line-height:1.45}' +
      '.az-bar.mul{border-color:rgba(122,36,84,.28);background:rgba(122,36,84,.05)}' +
      '.az-tabs{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}.az-tabs button{all:unset;cursor:pointer;font-size:12.5px;font-weight:650;padding:6px 12px;border-radius:99px;border:1px solid var(--border);color:var(--text2)}.az-tabs button.on{background:var(--text);color:var(--bg);border-color:var(--text)}' +
      '.az-acc{border:1px solid var(--border);border-radius:16px;padding:14px;margin-bottom:12px}.az-ah{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.az-ah h4{margin:0;font-size:15px}.az-ah small{color:var(--text2);font-size:12px}' +
      '.az-st{margin-left:auto;font-size:11px;font-weight:750;padding:3px 9px;border-radius:99px;background:rgba(127,127,127,.12);color:var(--text2)}.az-st.ok{background:rgba(46,125,79,.12);color:#2E7D4F}.az-st.do{background:rgba(200,150,30,.16);color:#8A6408}.az-st.none{background:rgba(122,36,84,.08);color:#7A2454}' +
      '.az-sig{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;padding:11px 0;border-top:1px solid var(--border)}.az-sig.not{opacity:.55}.az-sig.stale{opacity:.7}' +
      '.az-meta{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11.5px;color:var(--text2)}' +
      '.az-type{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:#2A1B12;background:rgba(200,150,30,.22);padding:2px 7px;border-radius:6px}' +
      '.az-g{display:inline-flex;align-items:center;gap:5px;font-weight:700}.az-g i{width:8px;height:8px;border-radius:50%;background:var(--border)}.az-g.strong i{background:#2E7D4F}.az-g.medium i{background:#D9A21B}.az-g.weak i{background:#B8B0A8}' +
      '.az-fact{grid-column:1/-1;font-size:13.5px;line-height:1.45;color:var(--text);font-weight:560}.az-why{grid-column:1/-1;font-size:12.5px;line-height:1.45;color:var(--text2)}.az-why b{color:var(--text);font-weight:650}' +
      '.az-src{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px}.az-src a{display:inline-flex;align-items:center;gap:4px;color:#7A2454;font-weight:650;text-decoration:none}.az-src a:hover{text-decoration:underline}.az-src small{color:var(--text2)}' +
      '.az-act{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:4px}.az-act button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:5px 10px;border-radius:9px;border:1px solid var(--border);color:var(--text)}' +
      '.az-act button.g{border-color:rgba(46,125,79,.45);color:#2E7D4F}.az-act button.n{color:#A33A3A}.az-act button.f{border-color:rgba(200,150,30,.5);color:#8A6408}.az-act button:focus-visible{outline:2px solid #B8860B;outline-offset:2px}' +
      '.az-v{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:750;padding:3px 9px;border-radius:99px}.az-v.genuine{background:rgba(46,125,79,.12);color:#2E7D4F}.az-v.first{background:rgba(200,150,30,.2);color:#8A6408}.az-v.not{background:rgba(192,80,77,.12);color:#A33A3A}.az-v.rep{background:rgba(122,36,84,.1);color:#7A2454}' +
      '.az-in{font:inherit;font-size:12.5px;padding:7px 9px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text);box-sizing:border-box}' +
      '.az-none{font-size:13px;color:var(--text2);padding:6px 0 2px}.az-wait{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(122,36,84,.05);border:1px dashed rgba(122,36,84,.3);font-size:12.5px}.az-wait span{flex:1;min-width:200px}' +
      '.az-add{display:grid;grid-template-columns:140px 1fr;gap:8px;margin-top:10px}.az-add .w{grid-column:1/-1}.az-add .row{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap}' +
      '.az-bg summary,.az-where summary{cursor:pointer;font-size:12.5px;color:var(--text2);margin-top:8px}.az-bgl{font-size:12px;color:var(--text2);padding:6px 0;border-top:1px solid var(--border)}.az-bgl b{color:var(--text);font-weight:650}' +
      '.az-where ul{margin:8px 0;padding-left:18px;font-size:12.5px;line-height:1.55}.az-where p{font-size:12.5px;margin:6px 0;color:var(--text2)}' +
      '.az-bo{display:flex;flex-wrap:wrap;gap:6px;align-items:baseline;font-size:11.5px;color:var(--text2);margin:4px 0 2px;line-height:1.4}.az-bo b{color:#8A6408;font-weight:750}.az-bo a{color:#7A2454;text-decoration:none;font-weight:650}.az-bo.role b{color:#7A2454}' +
      '.az-ps{display:flex;gap:6px;font-size:11.5px;line-height:1.4;color:var(--text2)}.az-ps b{color:#7A2454;font-weight:700}' +
      '.az-showc{all:unset;cursor:pointer;font-size:11px;font-weight:650;color:var(--text3,var(--text2));margin-left:6px;text-decoration:underline}' +
      '@media (max-width:760px){.az-add{grid-template-columns:1fr}.az-top{align-items:flex-start}}';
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
  var SG = {}, PR = {}, BUILT = {}, VIEW = { filter: 'all' };
  var TYPES = [['hiring', 'Hiring'], ['money', 'Money'], ['growth', 'Growth'], ['systems', 'Systems'], ['leadership', 'Leadership'], ['other', 'Other']];
  var GL = { strong: 'Strong', medium: 'Medium', weak: 'Weak' };

  // ── The Signals screen ───────────────────────────────────────────────────
  function sigHtml(a, s, can) {
    var cls = s.verdict === 'not' ? ' not' : s.stale ? ' stale' : '';
    var v = s.by === 'rep' ? '<span class="az-v rep">' + IC.ok + ' Yours' + (s.first ? ', used first' : '') + '</span>'
      : s.verdict === 'genuine' ? (s.first ? '<span class="az-v first">' + IC.star + ' Genuine, used first</span>' : '<span class="az-v genuine">' + IC.ok + ' Genuine</span>')
      : s.verdict === 'not' ? '<span class="az-v not">Not genuine' + (s.reason ? ': ' + e(s.reason) : '') + '</span>' : '';
    var acts = '';
    if (can) {
      if (s.by === 'rep') acts = (s.first ? '' : '<button type="button" class="f" data-v="first">' + IC.star + ' Use this one first</button>') + '<button type="button" data-v="remove">Remove</button>';
      else if (!s.verdict) acts = '<button type="button" class="g" data-v="genuine">' + IC.ok + ' Genuine</button><button type="button" class="n" data-v="not">' + IC.no + ' Not genuine</button><button type="button" class="f" data-v="first">' + IC.star + ' Use this one first</button>';
      else acts = (s.verdict === 'genuine' && !s.first ? '<button type="button" class="f" data-v="first">' + IC.star + ' Use this one first</button>' : '') + '<button type="button" data-v="clear">Undo</button>';
    }
    var src = s.url ? '<a href="' + e(s.url) + '" target="_blank" rel="noopener">' + e(s.host || 'source') + ' ' + IC.link + '</a>' : '<small>No link</small>';
    var chk = s.checked === 'found' ? '<small>' + IC.eye + ' SAM opened this page and found it</small>' : s.checked === 'blocked' ? '<small style="color:#A33A3A">SAM could not open this page: check it yourself</small>' : '';
    return '<div class="az-sig' + cls + '" data-sig="' + e(s.id) + '" data-acc="' + e(a.account_id) + '">' +
      '<div class="az-meta"><span class="az-type">' + e(s.label || s.type) + '</span>' + (s.date_label ? '<span>' + e(s.date_label) + '</span>' : '') + (s.by === 'rep' ? '' : '<span class="az-g ' + e(s.grade) + '" title="' + e(s.grade_why || '') + '"><i></i>' + e(GL[s.grade] || s.grade) + '</span>') + (s.stale ? '<span>not found again on the last refresh</span>' : '') + (v ? '<span style="margin-left:auto">' + v + '</span>' : '') + '</div>' +
      '<div class="az-fact">' + e(s.fact) + '</div>' +
      (s.why ? '<div class="az-why"><b>Why it matters:</b> ' + e(s.why) + '</div>' : '') +
      '<div class="az-src">' + src + chk + '</div>' +
      (acts ? '<div class="az-act">' + acts + '</div>' : '') + '</div>';
  }
  function accState(a) { return a.usable ? 'ok' : !a.at ? 'new' : a.signals.some(function (s) { return !s.verdict && s.by !== 'rep' && !s.stale; }) ? 'do' : 'none'; }
  function accHtml(a, d) {
    var st = accState(a);
    var pill = st === 'ok' ? '<span class="az-st ok">' + IC.ok + ' Writes from: ' + e(a.usable.label) + '</span>' : st === 'do' ? '<span class="az-st do">To check</span>' : st === 'new' ? '<span class="az-st">Not researched yet</span>' : '<span class="az-st none">No strong signal yet</span>';
    var live = a.signals.filter(function (s) { return true; });
    var body = live.length ? live.map(function (s) { return sigHtml(a, s, d.can_edit); }).join('') : '<div class="az-none">' + (a.at ? 'No strong signal yet. SAM never pads this with a weak line: add your own, or refresh next week.' : 'SAM has not looked yet. Research it to find its signals.') + '</div>';
    var bg = (a.background || []).length ? '<details class="az-bg"><summary>Older background (' + a.background.length + '), not used as signals</summary>' + a.background.map(function (s) { return '<div class="az-bgl"><b>' + e(s.year) + ', ' + e(s.label) + ':</b> ' + e(s.fact) + (s.url ? ' <a href="' + e(s.url) + '" target="_blank" rel="noopener">' + e(s.host || 'source') + '</a>' : '') + '</div>'; }).join('') + '</details>' : '';
    var wait = (a.waiting || []).length ? '<div class="az-wait"><span><b>No signal yet: your call.</b> ' + e(a.waiting.map(function (p) { return p.name; }).slice(0, 4).join(', ')) + (a.waiting.length > 4 ? ' and ' + (a.waiting.length - 4) + ' more' : '') + (a.waiting.length === 1 ? ' waits' : ' wait') + ' for a signal here.</span>' +
      (d.can_edit ? '<button class="az-btn sm" type="button" data-find>' + IC.refresh + ' Find a signal</button><button class="az-btn sm" type="button" data-addfocus>' + IC.plus + ' Add my own</button><button class="az-btn sm" type="button" data-role>Write the role-based version anyway</button>' : '') + '</div>' : '';
    var role = (a.role_ok || []).length ? '<div class="az-why" style="margin-top:6px">Role-based by your call: ' + e(a.role_ok.map(function (p) { return p.name; }).join(', ')) + '. <button class="az-showc" type="button" data-unrole>Undo</button></div>' : '';
    var add = d.can_edit ? '<details class="az-addd"><summary style="cursor:pointer;font-size:12.5px;font-weight:650;margin-top:10px">' + IC.plus + ' Add my own signal</summary><div class="az-add"><select class="az-in" data-t aria-label="Type">' + TYPES.map(function (t) { return '<option value="' + t[0] + '">' + t[1] + '</option>'; }).join('') + '</select><input class="az-in" data-f placeholder="What happened, in a sentence: Hiring an EDI Manager in Dallas" aria-label="What happened"><input class="az-in w" data-u placeholder="Link to the page, https://…" aria-label="Link"><div class="row"><input class="az-in" data-d type="date" aria-label="Date" style="width:170px"><input class="az-in" data-y placeholder="Why it matters (optional)" style="flex:1;min-width:200px" aria-label="Why it matters"><button class="az-btn go sm" type="button" data-add>Add, and use it first</button></div></div></details>' : '';
    return '<div class="az-acc" data-acc="' + e(a.account_id) + '"><div class="az-ah"><h4>' + e(a.account) + '</h4><small>' + e(a.domain || '') + (a.at ? ' · researched ' + e(day(a.at)) : '') + (a.dropped ? ' · ' + pl(a.dropped, 'link', 'links') + ' dropped: not the page itself' : '') + '</small>' +
      (d.can_edit ? '<button class="az-btn sm" type="button" data-refresh title="Search this account again">' + IC.refresh + (a.at ? ' Refresh' : ' Research') + '</button>' : '') + pill + '</div>' +
      body + bg + wait + role + add + '</div>';
  }
  function tabOf(a) { var s = accState(a); return s === 'ok' ? 'genuine' : s === 'do' ? 'check' : 'none'; }
  function paint(id) {
    var d = SG[id], dw = document.getElementById('azDw'); if (!d || !dw) return;
    var list = d.accounts.filter(function (a) { return VIEW.filter === 'all' || tabOf(a) === VIEW.filter; });
    var cnt = function (f) { return d.accounts.filter(function (a) { return tabOf(a) === f; }).length; };
    var unres = d.accounts.filter(function (a) { return !a.at; }).length;
    var pct = d.total ? Math.round(d.checked / d.total * 100) : 0;
    var gate = d.gate || {};
    var gateBar = !gate.open ? '<div class="az-bar"><span><b>SAM writes once 3 accounts have a Genuine signal.</b> ' + gate.have + ' of 3 so far. Mark what is real below; SAM writes only for accounts with one, and opens every email and note from it.</span></div>'
      : d.waiting ? '<div class="az-bar mul"><span><b>' + pl(d.waiting, 'person waits', 'people wait') + ' for a signal.</b> No signal means no generic draft. Find one, add your own, or write the role-based version for anyone you choose.</span></div>' : '';
    dw.querySelector('.az-body').innerHTML =
      '<div class="az-top"><div><div class="sp-lbl">Signals first</div><h3>' + e(d.headline) + '</h3><div class="az-prog" role="progressbar" aria-label="Accounts checked" aria-valuemin="0" aria-valuemax="' + d.total + '" aria-valuenow="' + d.checked + '"><i style="width:' + pct + '%"></i></div>' +
        '<div style="font-size:12px;color:var(--text2);margin-top:6px">' + d.researched + ' researched · ' + d.genuine + ' with a Genuine signal</div></div>' +
      '<div class="az-tools">' + (d.can_edit && unres ? '<button class="az-btn go" type="button" data-research>' + IC.radar + ' Research ' + pl(unres, 'account') + '</button>' : '') + '<button class="az-btn" type="button" data-export>' + IC.sheet + ' Export to a sheet</button><button class="az-btn" type="button" data-where>Where SAM looks</button></div></div>' +
      '<div id="azMsg" class="aw-note" aria-live="polite"></div>' + gateBar +
      '<div class="az-tabs" role="tablist">' + [['all', 'All ' + d.total], ['check', 'To check ' + cnt('check')], ['genuine', 'Genuine ' + cnt('genuine')], ['none', 'No signal ' + cnt('none')]].map(function (t) { return '<button type="button" role="tab" aria-selected="' + (VIEW.filter === t[0]) + '" class="' + (VIEW.filter === t[0] ? 'on' : '') + '" data-f="' + t[0] + '">' + e(t[1]) + '</button>'; }).join('') + '</div>' +
      (list.length ? list.map(function (a) { return accHtml(a, d); }).join('') : '<div class="aw-note">Nothing in this view.</div>') +
      whereHtml(d);
    wire(id, dw);
  }
  function whereHtml(d) {
    var w = d.where || {};
    return '<details class="az-where" id="azWhere"><summary><b>Where SAM looks</b> for ' + e(d.name || 'this SAMpaign') + (w.set_by ? ', set by ' + e(String(w.set_by).split(' ')[0]) : '') + '</summary>' +
      '<ul>' + (w.types || []).map(function (t) { return '<li><b>' + e(t.label) + ':</b> ' + e(t.look) + (t.terms && t.terms.length && t.key === 'hiring' ? ' (' + e(t.terms.slice(0, 8).join(', ')) + ')' : '') + '. In ' + e((t.places || []).join(', ')) + '.</li>'; }).join('') + '</ul>' +
      (w.places && w.places.length ? '<p>Also: ' + e(w.places.join(', ')) + '.</p>' : '') + (w.competitors && w.competitors.length ? '<p>Competitors: ' + e(w.competitors.join(', ')) + '.</p>' : '') +
      (w.person_topics ? '<p>Their own posts count only on these topics: ' + e((w.topics || []).join(', ')) + '. Never causes, health, family, beliefs, open to work or congratulations.</p>' : '<p>Their own posts are not used.</p>') +
      '<p>Nothing older than 12 months counts as a signal. Every link is opened and checked; a search link, an image or a page that does not say it is dropped.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><input class="az-in" data-sug placeholder="Suggest a place to look, for example: TPA trade press" style="flex:1;min-width:220px" aria-label="Suggest a place to look"><button class="az-btn sm" type="button" data-suggest>Suggest</button></div></details>';
  }
  async function refresh(id) { var d = await call('az_get', { campaign_id: id }); if (d && d.ok && Array.isArray(d.accounts)) { SG[id] = d; PR[id] = { active: true, total: d.total, checked: d.checked, genuine: d.genuine, researched: d.researched, done: d.gate.open, line: d.headline }; paint(id); repaintHeader(id); } return d; }
  function repaintHeader(id) { try { _spRenderHeader(id); } catch (_e) {} try { _spGuideRender(id); } catch (_e) {} }
  function msg(t) { var m = document.getElementById('azMsg'); if (m) m.textContent = t; }
  async function research(id, ids, btn) {
    var p = await call('az_research', ids ? { campaign_id: id, account_ids: ids } : { campaign_id: id });
    if (!p || !p.ok) { toast((p && p.error) || 'Not now.', true); return; }
    if (!p.accounts) { msg(p.note); return; }
    if (btn && !btn._sure && !ids) { btn._sure = true; btn.innerHTML = 'Yes, research ' + pl(p.accounts, 'account'); btn.title = p.note; msg(p.note); setTimeout(function () { if (btn.isConnected && btn._sure) { btn._sure = false; btn.innerHTML = IC.radar + ' Research ' + pl(p.accounts, 'account'); } }, 7000); return; }
    if (btn) btn.disabled = true;
    var todo = ids || null, done = 0, total = p.accounts, last = null;
    while (true) {
      if (btn) btn.innerHTML = 'SAM is researching ' + Math.min(total, done + 1) + ' of ' + total + '…';
      msg('SAM searches each account for hiring, money, growth, systems and leadership news, and opens every source to check it.');
      var x = await call('az_research', Object.assign({ campaign_id: id, confirm: true }, todo ? { account_ids: todo } : {}));
      if (!x || !x.ok) { toast((x && x.error) || 'SAM stopped. Try again shortly.', true); break; }
      last = x; done += (x.done || []).length;
      await refresh(id);
      if (!x.remaining || !(x.done || []).length) break;
      todo = x.next;
    }
    if (last) toast(done + ' of ' + pl(total, 'account') + ' researched. Mark what is Genuine.');
  }
  function wire(id, dw) {
    dw.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { VIEW.filter = b.getAttribute('data-f'); paint(id); }; });
    var rs = dw.querySelector('[data-research]'); if (rs) rs.onclick = function () { research(id, null, rs); };
    var ex = dw.querySelector('[data-export]'); if (ex) ex.onclick = async function () {
      var x = await call('az_export', { campaign_id: id }); if (!x || !x.ok) { toast((x && x.error) || 'Could not make the sheet.', true); return; }
      try { var blob = new Blob([x.csv], { type: 'text/csv;charset=utf-8' }); var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = x.filename; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); } catch (_e) {}
      toast('Downloaded ' + pl(x.rows, 'row') + '. Opens in Excel or Google Sheets.');
    };
    var wh = dw.querySelector('[data-where]'); if (wh) wh.onclick = function () { var w = document.getElementById('azWhere'); if (w) { w.open = true; w.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
    var sg = dw.querySelector('[data-suggest]'); if (sg) sg.onclick = async function () { var t = dw.querySelector('[data-sug]').value.trim(); if (!t) { toast('Say where SAM should look.', true); return; } var x = await call('az_suggest', { campaign_id: id, text: t }); toast(x && x.ok ? x.note : 'Could not send it.', !(x && x.ok)); if (x && x.ok) dw.querySelector('[data-sug]').value = ''; };
    dw.querySelectorAll('.az-acc').forEach(function (box) {
      var aid = box.getAttribute('data-acc');
      var a = (SG[id].accounts || []).find(function (x) { return x.account_id === aid; }) || {};
      var rf = box.querySelector('[data-refresh]'); if (rf) rf.onclick = function () { rf.disabled = true; rf.innerHTML = 'Searching…'; research(id, [aid], null); };
      var fd = box.querySelector('[data-find]'); if (fd) fd.onclick = function () { fd.disabled = true; fd.innerHTML = 'Searching…'; research(id, [aid], null); };
      var af = box.querySelector('[data-addfocus]'); if (af) af.onclick = function () { var dd = box.querySelector('.az-addd'); if (dd) { dd.open = true; var f = dd.querySelector('[data-f]'); if (f) f.focus(); } };
      var ro = box.querySelector('[data-role]'); if (ro) ro.onclick = async function () { ro.disabled = true; var x = await call('az_role_ok', { campaign_id: id, contact_ids: (a.waiting || []).map(function (p) { return p.id; }) }); toast(x && x.ok ? x.note : (x && x.error) || 'Could not save.', !(x && x.ok)); refresh(id); };
      var ur = box.querySelector('[data-unrole]'); if (ur) ur.onclick = async function () { var x = await call('az_role_ok', { campaign_id: id, on: false, contact_ids: (a.role_ok || []).map(function (p) { return p.id; }) }); toast(x && x.ok ? x.note : 'Could not save.', !(x && x.ok)); refresh(id); };
      var ad = box.querySelector('[data-add]'); if (ad) ad.onclick = async function () {
        var body = { campaign_id: id, account_id: aid, type: box.querySelector('[data-t]').value, fact: box.querySelector('[data-f]').value, url: box.querySelector('[data-u]').value, date: box.querySelector('[data-d]').value, why: box.querySelector('[data-y]').value, first: true };
        ad.disabled = true; var x = await call('az_add', body);
        if (!x || !x.ok) { ad.disabled = false; toast((x && x.error) || 'Could not add it.', true); return; }
        toast(x.note + (x.released ? ' ' + pl(x.released, 'invite note', 'invite notes') + ' can be written now.' : '')); refresh(id);
      };
      var mark = async function () {
        var btn = this, row = btn.closest('.az-sig'); if (!row) return;
        var v = btn.getAttribute('data-v'), body = { campaign_id: id, account_id: aid, signal_id: row.getAttribute('data-sig'), verdict: v };
        if (v === 'not') {
          var inp = row.querySelector('[data-why]');
          if (!inp) {
            var act = row.querySelector('.az-act');
            act.innerHTML = '<input class="az-in" data-why placeholder="Not genuine, because… (for example: a different company, or old news)" style="flex:1;min-width:220px" aria-label="Why it is not genuine"><button type="button" class="n" data-v="not">Save</button><button type="button" data-cancel>Cancel</button>';
            act.querySelector('[data-cancel]').onclick = function () { paint(id); };
            act.querySelector('[data-v="not"]').onclick = mark;
            act.querySelector('[data-why]').onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); act.querySelector('[data-v="not"]').click(); } };
            act.querySelector('[data-why]').focus(); return;
          }
          if (!inp.value.trim()) { toast('Say why, in a few words.', true); inp.focus(); return; }
          body.reason = inp.value.trim();
        }
        btn.disabled = true;
        var x = await call('az_mark', body);
        if (!x || !x.ok) { btn.disabled = false; toast((x && x.error) || 'Could not save it.', true); return; }
        var wasOpen = !!(SG[id].gate || {}).open;
        toast(x.note + (x.gate_open && !wasOpen ? ' 3 accounts have a Genuine signal: SAM can write now.' : ''));
        refresh(id);
      };
      box.querySelectorAll('.az-sig [data-v]').forEach(function (b) { b.onclick = mark; });
    });
  }
  window.azSignals = async function (id, account) {
    var dw = drawer('azDw', 'Signals', '<div class="az-body"><div class="aw-note">Loading the signals…</div></div>');
    void dw; VIEW.filter = 'all';
    var d = await refresh(id);
    if (!d || !d.ok) { var b = document.querySelector('#azDw .az-body'); if (b) b.innerHTML = '<div class="aw-note">' + e((d && d.error) || 'Could not load the signals just now.') + '</div>'; return; }
    if (account) { var el = document.querySelector('#azDw .az-acc[data-acc="' + account + '"]'); if (el) el.scrollIntoView({ block: 'start' }); }
  };

  // ── Header chip, launch plan step, Today, Ready to go live ───────────────
  function loadPr(id) { if (PR['_l' + id]) return; PR['_l' + id] = 1; call('az_progress', { campaign_id: id }).then(function (d) { if (d && d.ok && d.active) { PR[id] = d; repaintHeader(id); } }).catch(function () {}); }
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._az) {
    var origH = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = origH.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var o = (window._sampOv || {})[id]; if (!(o && o.ok && o.campaign) || o.campaign.archived) return r;
        loadPr(id);
        var p = PR[id]; if (!p || !p.active) return r;
        var old = el.querySelector('.az-chip'); if (old) old.remove();
        var b = document.createElement('button'); b.type = 'button'; b.className = 'aw-go az-chip ' + (p.done ? 'green' : 'amber');
        b.textContent = p.line + (p.done ? '' : ', ' + p.genuine + ' of 3 to start');
        b.onclick = function () { azSignals(id); };
        var line = el.querySelector('.ay-line') || el.querySelector('.aw-line');
        if (line) line.insertBefore(b, line.firstChild); else el.appendChild(b);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._az = true;
  }
  if (typeof window._spGuideSteps === 'function' && !window._spGuideSteps._az) {
    var origS = window._spGuideSteps;
    window._spGuideSteps = function (id, o) {
      var st = origS.apply(this, arguments);
      try {
        var p = PR[id]; if (!p || !p.active) { loadPr(id); return st; }
        var step = { key: 'signals', title: 'Check the signals', done: !!p.done,
          text: p.line + '. SAM researches each account, you mark what is Genuine, then SAM writes from it. ' + (p.done ? p.genuine + ' with a Genuine signal.' : p.genuine + ' of 3 needed to start.'),
          acts: [[p.done ? 'ghost' : 'gold', p.done ? 'Open signals' : 'Check the signals', 'azSignals(\'' + id + '\')']] };
        var i = st.findIndex(function (s) { return s.key === 'calibrate'; });
        if (i < 0) i = st.findIndex(function (s) { return s.key === 'write'; });
        st.splice(i >= 0 ? i : st.length, 0, step);
        // While no signal is checked, writing waits for this step.
        if (!p.done) st.forEach(function (s) { if (s.key === 'write' || s.key === 'calibrate') { s.text = 'Waits for the signals: SAM writes the first 5 from signals you mark Genuine.'; s.acts = []; } });
      } catch (_e) {}
      return st;
    };
    window._spGuideSteps._az = true;
  }
  if (typeof window._tdsAct === 'function' && !window._tdsAct._az) {
    var baseAct = window._tdsAct;
    window._tdsAct = _tdsAct = function (t, c) {
      var a = (t && t.act) || {};
      if (a.type === 'sampaign' && a.az === 'signals') return '<button class="tds-a" type="button" onclick="azSignals(\'' + e(c.id) + '\')">Check the signals</button>';
      return baseAct(t, c);
    };
    window._tdsAct._az = true;
  }
  // Ready to go live: the Signals check opens the Signals screen.
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest('#awReadyDw [data-fix="signals"]'); if (!b) return;
    ev.stopPropagation(); ev.preventDefault();
    var id = READY_ID;
    var dw = document.getElementById('awReadyDw'); if (dw) dw.remove();
    if (id) azSignals(id);
  }, true);
  var READY_ID = null;
  if (typeof window.awReady === 'function' && !window.awReady._az) {
    var origR = window.awReady;
    window.awReady = function (id) { READY_ID = id; return origR.apply(this, arguments); };
    window.awReady._az = true;
  }
  // Writing the first emails waits for the signals; the reason is said, not hidden.
  if (typeof window.sampWriteDrafts === 'function' && !window.sampWriteDrafts._az) {
    var origW = window.sampWriteDrafts;
    window.sampWriteDrafts = async function (id, launch) {
      if (Number(launch) === 1) {
        var p = PR[id] || await call('az_progress', { campaign_id: id }).catch(function () { return null; });
        if (p && p.active && !p.done) { PR[id] = p; toast('SAM writes from signals you mark Genuine: ' + p.genuine + ' of 3 so far.'); return azSignals(id); }
      }
      var r = await origW.apply(this, arguments);
      BUILT[id] = null;
      return r;
    };
    window.sampWriteDrafts._az = true;
  }

  // ── "Built on: …" under every draft and note ─────────────────────────────
  function builtLine(b) {
    if (!b) return '';
    if (b.kind === 'role') return '<div class="az-bo role"><b>Built on:</b> <span>its role only, by your call (no signal yet)</span></div>';
    return '<div class="az-bo"><b>Built on:</b> <span>' + e((b.label ? b.label + (b.date_label ? ', ' + b.date_label : '') + ': ' : '') + b.fact) + '</span>' + (b.url ? ' <a href="' + e(b.url) + '" target="_blank" rel="noopener">' + e(b.host || 'source') + '</a>' : '') + '</div>';
  }
  async function builtFor(id) { if (BUILT[id]) return BUILT[id]; var d = await call('az_built_get', { campaign_id: id }).catch(function () { return null; }); BUILT[id] = d && d.ok ? d : { email: {}, invite: {} }; return BUILT[id]; }
  if (typeof window._renderSampaignDrafts === 'function' && !window._renderSampaignDrafts._az) {
    var origD = window._renderSampaignDrafts;
    window._renderSampaignDrafts = _renderSampaignDrafts = function (campaignId, drafts) {
      var h = origD.apply(this, arguments);
      try {
        var b = BUILT[campaignId];
        if (!b) { builtFor(campaignId).then(function () { try { if (typeof loadSampaignSendQueue === 'function') loadSampaignSendQueue(campaignId); } catch (_e) {} }); return h; }
        (drafts || []).forEach(function (x) { var bo = (b.email || {})[x.contact_id]; if (!bo || Number(x.launch || 1) !== 1) return; var k = '<div id="draft_' + e(x.id) + '"'; var i = h.indexOf(k); if (i >= 0) h = h.slice(0, i) + builtLine(bo) + h.slice(i); });
      } catch (_e) {}
      return h;
    };
    window._renderSampaignDrafts._az = true;
  }
  if (typeof window.axCal === 'function' && !window.axCal._az) {
    var origC = window.axCal;
    window.axCal = async function (id) {
      var p = PR[id] || await call('az_progress', { campaign_id: id }).catch(function () { return null; });
      if (p && p.active && !p.done) { PR[id] = p; toast('SAM writes the first 5 from signals you mark Genuine: ' + p.genuine + ' of 3 so far.'); return azSignals(id); }
      var r = await origC.apply(this, arguments);
      try {
        BUILT[id] = null; var b = await builtFor(id);
        document.querySelectorAll('#axCalDw .ax-d[data-c]').forEach(function (box) { var bo = (b.email || {})[box.getAttribute('data-c')]; var hd = box.querySelector('.ax-p'); if (bo && hd && !box.querySelector('.az-bo')) hd.insertAdjacentHTML('afterend', builtLine(bo)); });
      } catch (_e) {}
      return r;
    };
    window.axCal._az = true;
  }
  var origL = window.xLiEn;
  window.xLiEn = function (id, p, kind) {
    var h = typeof origL === 'function' ? origL.apply(this, arguments) : '';
    try { var b = BUILT[id]; if (!b) { builtFor(id); return h; } if (kind === 'invite' && p && (b.invite || {})[p.id]) h += builtLine(b.invite[p.id]); } catch (_e) {}
    return h;
  };

  // ── AZ3: what each person posted on our topics, under them in the committee
  var PS = {};
  function decorateSeats() {
    var dw = document.getElementById('ayDw'); if (!dw) return;
    var id = dw._azId; if (!id || !PS[id] || !PS[id].on) return;
    dw.querySelectorAll('.ay-seat[data-a]').forEach(function (box) {
      if (box.querySelector('.az-ps')) return;
      var nm = (box.querySelector('.ay-who b') || {}).textContent; if (!nm) return;
      var aid = box.getAttribute('data-a');
      var hit = Object.keys(PS[id].people || {}).map(function (k) { return PS[id].people[k]; }).find(function (x) { return x.name === nm && String(x.account_id) === aid; });
      if (!hit || !hit.signals.length) return;
      var s = hit.signals[0];
      var w = box.querySelector('.ay-why');
      var div = document.createElement('div'); div.className = 'az-ps';
      div.innerHTML = '<span><b>Posted on ' + e(s.topic) + '</b>, ' + e(s.when) + ': ' + e(String(s.what).slice(0, 120)) + (s.url ? ' <a href="' + e(s.url) + '" target="_blank" rel="noopener" style="color:#7A2454">see</a>' : '') + '</span>';
      if (w) w.parentNode.insertBefore(div, w.nextSibling);
    });
  }
  if (typeof window.ayCommittees === 'function' && !window.ayCommittees._az) {
    var origY = window.ayCommittees;
    window.ayCommittees = async function (id) {
      var r = await origY.apply(this, arguments);
      try {
        var dw = document.getElementById('ayDw'); if (dw) dw._azId = id;
        if (!PS[id]) PS[id] = await call('az_person', { campaign_id: id }).catch(function () { return { on: false }; });
        decorateSeats();
        if (dw && !dw._azObs) { dw._azObs = new MutationObserver(function () { decorateSeats(); }); dw._azObs.observe(dw, { childList: true, subtree: true }); }
      } catch (_e) {}
      return r;
    };
    window.ayCommittees._az = true;
  }

  // ── AZ6: cancelled and replaced emails out of sight, with a toggle ───────
  var SHOWC = {}, HIDC = {};
  if (!window.fetch._az) {
    var origF = window.fetch;
    window.fetch = async function (input, init) {
      var body = init && typeof init.body === 'string' ? init.body : '';
      var res = await origF.apply(this, arguments);
      if (!body || body.indexOf('"list_sampaign_scheduled_sends"') < 0 || body.indexOf('"name_hint"') < 0) return res;
      try {
        var req = JSON.parse(body), cid = req.campaign_id;
        var j = await res.clone().json();
        if (!j || !j.ok || !Array.isArray(j.sends)) return res;
        var live = {}; j.sends.forEach(function (x) { if (x.status !== 'cancelled') live[x.contact_id + ':' + (x.launch || 1)] = 1; });
        var cancelled = j.sends.filter(function (x) { return x.status === 'cancelled'; });
        HIDC[cid] = cancelled.length;
        if (SHOWC[cid]) j.sends.forEach(function (x) {
          if (x.status !== 'cancelled') return;
          var why = live[x.contact_id + ':' + (x.launch || 1)] ? 'replaced by a newer version' : String(x.error || '').replace(/^Cancell?ed( by reply sweep)?[:,]?\s*/i, '').replace(/\s*\([^)]*@[^)]*\)\s*$/, '') || 'stopped';
          x.error = 'Cancelled' + (x.updated_at ? ' ' + day(x.updated_at) : '') + ': ' + why.charAt(0).toLowerCase() + why.slice(1);
        });
        else j.sends = j.sends.filter(function (x) { return x.status !== 'cancelled'; });
        return new Response(JSON.stringify(j), { status: res.status, headers: { 'Content-Type': 'application/json' } });
      } catch (_e) { return res; }
    };
    window.fetch._az = true;
  }
  if (typeof window.loadSampaignSendQueue === 'function' && !window.loadSampaignSendQueue._az) {
    var origQ = window.loadSampaignSendQueue;
    window.loadSampaignSendQueue = loadSampaignSendQueue = async function (campaignId) {
      var r = await origQ.apply(this, arguments);
      try {
        var box = document.getElementById('sampSendQueue'); var n = HIDC[campaignId] || 0;
        if (box && n && !box.querySelector('.az-showc')) {
          var lab = [].slice.call(box.querySelectorAll('span')).find(function (s) { return s.textContent === 'Queue'; });
          var t = document.createElement('button'); t.type = 'button'; t.className = 'az-showc';
          t.textContent = SHOWC[campaignId] ? 'Hide cancelled' : 'Show cancelled (' + n + ')';
          t.onclick = function () { SHOWC[campaignId] = !SHOWC[campaignId]; loadSampaignSendQueue(campaignId); };
          if (lab) lab.parentNode.insertBefore(t, lab.nextSibling); else box.insertBefore(t, box.firstChild);
        }
      } catch (_e) {}
      return r;
    };
    window.loadSampaignSendQueue._az = true;
  }
})();
