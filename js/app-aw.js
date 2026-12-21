// Drop AW (8 Dec 2026): intuitive by default, safe by construction.
// Ready to go live (nine checks, each with its fix), who to hunt with where it
// comes from, Will send as, park and restore, Find people that says what it
// will do and its limits, research-first writing, Why is this SAMpaign doing
// that, and change notes with Undo.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  (function css() {
    if (document.getElementById('awCss')) return;
    var st = document.createElement('style'); st.id = 'awCss';
    st.textContent =
      '.aw-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;font-size:12.5px;color:var(--text2)}' +
      '.aw-chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:650;padding:3px 9px;border-radius:99px;border:1px solid var(--border);background:var(--surface,transparent);color:var(--text)}' +
      '.aw-chip.c{border-color:rgba(122,36,84,.35);color:#7A2454}.aw-chip.d{border-color:rgba(200,150,30,.45);color:#8A6408}' +
      '.aw-go{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px}' +
      '.aw-go.red{background:rgba(180,60,60,.12);color:#A33A3A}.aw-go.amber{background:rgba(200,150,30,.16);color:#8A6408}.aw-go.green{background:rgba(46,125,79,.12);color:#2E7D4F}' +
      '.aw-ck{display:grid;gap:8px;margin:12px 0}.aw-ck li{list-style:none;display:grid;grid-template-columns:14px 1fr auto;gap:10px;align-items:start;padding:10px 12px;border:1px solid var(--border);border-radius:12px}' +
      '.aw-dot{width:10px;height:10px;border-radius:50%;margin-top:5px}.aw-dot.red{background:#C0504D}.aw-dot.amber{background:#D9A21B}.aw-dot.green{background:#2E7D4F}' +
      '.aw-ck b{font-size:13.5px}.aw-ck p{margin:2px 0 0;font-size:12.5px;color:var(--text2);line-height:1.45}' +
      '.aw-ck button,.aw-btn{all:unset;cursor:pointer;font-size:12px;font-weight:700;padding:6px 11px;border-radius:9px;background:linear-gradient(135deg,#B8860B,#E8B84B);color:#2A1B12;white-space:nowrap}' +
      '.aw-btn.g{background:transparent;border:1px solid var(--border);color:var(--text)}.aw-btn[disabled]{opacity:.5;pointer-events:none}' +
      '.aw-tb{width:100%;border-collapse:collapse;font-size:12.5px}.aw-tb td,.aw-tb th{padding:7px 8px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}.aw-tb th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--text2)}' +
      '.aw-why{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(122,36,84,.1);color:#7A2454;white-space:nowrap}' +
      '.aw-seg{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}.aw-seg label{display:inline-flex;gap:6px;align-items:center;font-size:12.5px;padding:6px 10px;border:1px solid var(--border);border-radius:10px;cursor:pointer}' +
      '.aw-note{font-size:12.5px;color:var(--text2);line-height:1.5;margin:6px 0}.aw-ch{display:grid;gap:6px;margin:0 0 12px}.aw-ch div{display:flex;gap:10px;align-items:center;font-size:12.5px;padding:8px 12px;border-radius:12px;border:1px solid var(--border)}.aw-ch span{flex:1}' +
      '.aw-sm{display:none;font-size:11px;color:var(--text2);margin-top:3px}.aw-sc{max-height:46vh;overflow:auto;border:1px solid var(--border);border-radius:12px}' +
      '@media (max-width:600px){.aw-ck li{grid-template-columns:14px 1fr}.aw-ck li>button{grid-column:2;justify-self:start}.aw-tb .hm{display:none}.aw-sm{display:block}}';
    document.head.appendChild(st);
  })();
  var R = {}, T = {}, S = {}, RS = {};
  function drawer(id, label, html, width) {
    var old = document.getElementById(id); if (old) old.remove();
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = id;
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="' + e(label) + '" style="width:min(' + (width || 720) + 'px,100%)"><button class="at-x" type="button" aria-label="Close">&times;</button>' + html + '</div>';
    document.body.appendChild(dw);
    var close = function () { dw.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (ev) { if (ev.key === 'Escape') close(); };
    dw.querySelector('.at-x').onclick = close; dw.addEventListener('click', function (ev) { if (ev.target === dw) close(); });
    document.addEventListener('keydown', esc);
    return dw;
  }
  async function loadAll(id) {
    var r = await Promise.all([call('aw_ready', { campaign_id: id }), call('aw_targeting', { campaign_id: id }), call('aw_send_as', { campaign_id: id })]);
    R[id] = r[0] && r[0].ok ? r[0] : null; T[id] = r[1] && r[1].ok ? r[1] : null; S[id] = r[2] && r[2].ok ? r[2] : null;
    try { _spRenderHeader(id); } catch (_e) {}
  }
  window.awRefresh = function (id) { R[id] = null; T[id] = null; loadAll(id); };

  // ── The header: Ready to go live, who to hunt, will send as ──────────────
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._aw) {
    var origH = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = origH.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var o = (window._sampOv || {})[id];
        if (!(o && o.ok && o.campaign) || o.campaign.archived) return r;
        if (!R['_l' + id]) { R['_l' + id] = 1; loadAll(id); return r; }
        var d = R[id], t = T[id], s = S[id]; if (!d) return r;
        var bad = d.checks.filter(function (c) { return c.status === 'red'; }).length, amb = d.checks.filter(function (c) { return c.status === 'amber'; }).length;
        var x = document.createElement('div'); x.className = 'aw-line';
        x.innerHTML = '<button class="aw-go ' + (bad ? 'red' : amb ? 'amber' : 'green') + '" type="button" onclick="awReady(\'' + e(id) + '\')">' + (bad ? 'Ready to go live: ' + bad + ' to fix' : amb ? 'Ready to go live, ' + pl(amb, 'thing') + ' to check' : 'Ready to go live') + '</button>' +
          (t ? '<button class="aw-chip ' + (t.custom ? 'c' : 'd') + '" type="button" onclick="awTargeting(\'' + e(id) + '\')" style="cursor:pointer" title="Who to hunt">Who to hunt: ' + e(t.chip) + '</button>' : '') +
          (s && !s.own ? '<span>' + e(s.inboxes.map(function (m) { return m.persona || m.email; }).join(', ')) + ' / ' + e((s.inboxes[0] || {}).org || '') + ' (signature swapped at send)</span>' : '');
        var sub = el.querySelector('.sp-sub'); if (sub) sub.parentNode.insertBefore(x, sub.nextSibling); else el.appendChild(x);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._aw = true;
  }

  // ── AW18: Ready to go live ────────────────────────────────────────────────
  window.awReady = async function (id, msg) {
    var d = R[id] && !msg ? R[id] : await call('aw_ready', { campaign_id: id });
    if (!d || !d.ok) { toast((d && d.error) || 'Could not check this SAMpaign.', true); return; }
    R[id] = d;
    var dm = await call('aw_domain_suggest', { campaign_id: id }).catch(function () { return null; });
    var html = '<div class="sp-lbl">Ready to go live</div><h3 style="margin:4px 0 2px">' + e(d.name) + '</h3>' +
      '<div class="aw-note">' + (msg ? '<b style="color:#A33A3A">' + e(msg) + '</b><br>' : '') + (d.ready ? (d.red ? 'Nothing blocks going live. ' : 'Every check is green. ') : 'Fix the red checks to go live. Each has its own fix.') + '</div>' +
      '<ul class="aw-ck">' + d.checks.map(function (c) {
        return '<li><span class="aw-dot ' + c.status + '" aria-label="' + c.status + '"></span><div><b>' + e(c.title) + '</b><p>' + e(c.text) + '</p></div>' + (c.fix && d.can_fix !== false ? '<button type="button" data-fix="' + e(c.fix) + '">' + e(c.fix_label) + '</button>' : '<span></span>') + '</li>';
      }).join('') + '</ul>' +
      ((dm && dm.ok && dm.offers && dm.offers.length) ? '<div class="sp-lbl">Also</div><div class="aw-ch">' + dm.offers.map(function (o, i) { return '<div><span>' + e(o.text) + '</span><button class="aw-btn g" type="button" data-dom="' + i + '">Add ' + e(o.domain) + '</button></div>'; }).join('') + '</div>' : '') +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px"><button class="aw-btn g" type="button" data-why>Why is this SAMpaign doing that?</button>' +
      (d.paused && d.ready ? '<button class="aw-btn" type="button" data-resume>Resume</button>' : '') +
      (d.paused && !d.ready && d.can_override ? '<input id="awWhyR" placeholder="Reason to resume anyway (kept in the setup log)" style="flex:1;min-width:220px;font-size:12.5px;padding:6px 10px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text)"><button class="aw-btn g" type="button" data-anyway>Resume anyway</button>' : '') + '</div>';
    var dw = drawer('awReadyDw', 'Ready to go live', html);
    dw.querySelectorAll('[data-fix]').forEach(function (b) { b.onclick = function () { fix(id, b.getAttribute('data-fix'), b); }; });
    dw.querySelectorAll('[data-dom]').forEach(function (b) { b.onclick = async function () { var o = dm.offers[+b.getAttribute('data-dom')]; b.disabled = true; var r = await call('aw_domain_add', { account_id: o.account_id, domain: o.domain }); toast(r && r.ok ? r.note : (r && r.error) || 'Could not add it.', !(r && r.ok)); b.textContent = r && r.ok ? 'Added' : b.textContent; }; });
    var w = dw.querySelector('[data-why]'); if (w) w.onclick = function () { awWhy(id); };
    var rs = dw.querySelector('[data-resume]'); if (rs) rs.onclick = function () { dw.remove(); sampPause(id, false); };
    var an = dw.querySelector('[data-anyway]'); if (an) an.onclick = async function () {
      var why = (document.getElementById('awWhyR') || {}).value || '';
      if (why.trim().length < 5) { toast('Say why, in a few words.', true); return; }
      var r = await call('pause_sampaign', { campaign_id: id, paused: false, anyway: true, reason: why.trim() });
      if (r && r.ok) { dw.remove(); toast('Resumed. The reason is in the setup log.'); try { await _sampLoadOverview(id); } catch (_e) {} awRefresh(id); } else toast((r && r.error) || 'Could not resume.', true);
    };
  };
  async function fix(id, f, btn) {
    if (f === 'find') { document.getElementById('awReadyDw').remove(); g18FindPeople(id); return; }
    if (f === 'targeting') { awTargeting(id); return; }
    if (f === 'park_out') { awPark(id, 'out_of_targeting'); return; }
    if (f === 'rewrite') { var c = (R[id].checks || []).find(function (x) { return x.key === 'researched'; }); await rewrite(id, (c && c.ids) || [], btn); return; }
    btn.disabled = true; btn.textContent = 'Fixing…';
    var d = await call('aw_fix', { campaign_id: id, fix: f });
    if (!d || !d.ok) { btn.disabled = false; toast((d && d.error) || 'Could not fix it.', true); return; }
    toast(d.note); R[id] = d; T[id] = null; R['_l' + id] = 0;
    try { await _sampLoadOverview(id); } catch (_e) {}
    awReady(id);
  }
  async function rewrite(id, ids, btn) {
    if (!ids.length) return;
    if (!confirm('SAM rewrites ' + pl(ids.length, 'draft') + ' from each person\'s profile once it is read. Drafts you edited stay as they are. Go ahead?')) return;
    btn.disabled = true; var done = 0;
    for (var i = 0; i < ids.length; i += 6) {
      btn.textContent = 'Rewriting ' + Math.min(ids.length, i + 6) + ' of ' + ids.length + '…';
      var d = await call('write_sampaign_drafts', { campaign_id: id, launch: 1, replace: true, which: 'both', contact_ids: ids.slice(i, i + 6), batch: 6 });
      if (!d || !d.ok) { toast((d && d.error) || 'SAM stopped. Try again shortly.', true); break; }
      done += d.written || 0;
    }
    toast('SAM rewrote ' + pl(done, 'draft') + '.'); awRefresh(id); awReady(id, null);
  }

  // ── AW1 and AW4: who to hunt, with where each part comes from ────────────
  window.awTargeting = async function (id) {
    var t = await call('aw_targeting', { campaign_id: id });
    if (!t || !t.ok) { toast((t && t.error) || 'Could not load the targeting.', true); return; }
    T[id] = t;
    var src = t.source_label || {};
    var row = function (k, label, v) { return '<tr><th>' + e(label) + '</th><td>' + e(v || 'Not set') + '<small class="aw-sm">' + e(src[k] || 'Not set') + '</small></td><td class="hm"><span class="aw-chip ' + (src[k] === 'Custom for this SAMpaign' ? 'c' : 'd') + '">' + e(src[k] || 'Not set') + '</span></td></tr>'; };
    var html = '<div class="sp-lbl">Who to hunt</div><h3 style="margin:4px 0 8px">' + e(t.chip) + '</h3>' +
      '<table class="aw-tb"><tbody>' + row('titles', 'Titles', (t.titles || []).join(', ')) + row('departments', 'Departments', (t.departments || []).join(', ') || (t.titles.length ? 'Only a fallback: titles come first' : '')) +
      row('seniorities', 'Seniority', (t.seniorities || []).join(', ')) + row('locations', 'Where', (t.locations || []).join(', ')) + row('excludeFunctions', 'Never', (t.excludeFunctions || []).join(', ')) + '</tbody></table>' +
      '<div class="aw-note">Senior individual contributors (engineers, analysts, developers, specialists) are never found unless a title names them.</div>' +
      (t.can_edit ? '<div class="sp-lbl" style="margin-top:10px">Seniority</div><div class="aw-seg">' + [['any', 'Any seniority'], ['leadership', 'Leadership only'], ['cxo', 'Founders and C-level only']].map(function (x) { return '<label><input type="radio" name="awL" value="' + x[0] + '"' + (t.leadership === x[0] ? ' checked' : '') + '> ' + x[1] + '</label>'; }).join('') + '</div>' +
        '<div class="sp-lbl">Never hunt in</div><div class="aw-seg">' + (t.functions || []).map(function (f) { return '<label><input type="checkbox" name="awF" value="' + e(f) + '"' + (t.excludeFunctions.indexOf(f) >= 0 ? ' checked' : '') + '> ' + e(f) + '</label>'; }).join('') + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="aw-btn" type="button" data-save>Save</button>' + (t.custom ? '<button class="aw-btn g" type="button" data-def>Use the company default</button>' : '') + '<button class="aw-btn g" type="button" data-stale>Found with older targeting</button></div>' : '');
    var dw = drawer('awTgDw', 'Who to hunt', html, 640);
    var sv = dw.querySelector('[data-save]'); if (sv) sv.onclick = async function () {
      var L = (dw.querySelector('input[name=awL]:checked') || {}).value || 'any';
      var F = [].slice.call(dw.querySelectorAll('input[name=awF]:checked')).map(function (x) { return x.value; });
      var r = await call('aw_targeting', { campaign_id: id, leadership: L, exclude_functions: F });
      toast(r && r.ok ? r.note : (r && r.error) || 'Could not save.', !(r && r.ok)); if (r && r.ok) { dw.remove(); awRefresh(id); }
    };
    var df = dw.querySelector('[data-def]'); if (df) df.onclick = async function () { var r = await call('aw_targeting', { campaign_id: id, use_default: true }); toast(r && r.ok ? 'Uses the company default now.' : 'Could not change it.', !(r && r.ok)); if (r && r.ok) { dw.remove(); awRefresh(id); } };
    var sl = dw.querySelector('[data-stale]'); if (sl) sl.onclick = function () { awPark(id, 'stale'); };
  };

  // ── AW5: found with older targeting; park and restore ────────────────────
  window.awPark = async function (id, mode) {
    var d = mode === 'stale' ? await call('aw_stale', { campaign_id: id }) : await call('aw_park', { campaign_id: id, rule: mode });
    if (!d || !d.ok) { toast((d && d.error) || 'Could not load them.', true); return; }
    var ppl = d.people || [];
    var html = '<div class="sp-lbl">Park people</div><h3 style="margin:4px 0 6px">' + e(ppl.length ? pl(ppl.length, 'person', 'people') + ' to park' : 'Nobody to park') + '</h3><div class="aw-note">' + e(d.note || '') + '</div>' +
      (ppl.length ? '<div class="aw-sc"><table class="aw-tb"><thead><tr><th></th><th>Name</th><th>Title</th><th class="hm">Company</th></tr></thead><tbody>' + ppl.map(function (p) { return '<tr><td><input type="checkbox" checked data-id="' + e(p.id) + '" aria-label="Park ' + e(p.name) + '"></td><td>' + e(p.name) + (p.why ? ' <span class="aw-why">' + e(p.why) + '</span>' : '') + '</td><td>' + e(p.title || '') + '</td><td class="hm">' + e(p.company || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div style="display:flex;gap:8px;margin-top:10px"><button class="aw-btn" type="button" data-go>Park the ticked ones</button></div>' : '');
    var dw = drawer('awParkDw', 'Park people', html);
    var go = dw.querySelector('[data-go]'); if (go) go.onclick = async function () {
      var ids = [].slice.call(dw.querySelectorAll('input[data-id]:checked')).map(function (x) { return x.getAttribute('data-id'); });
      if (!ids.length) return; go.disabled = true;
      var r = await call('aw_park', { campaign_id: id, contact_ids: ids, confirm: true });
      toast(r && r.ok ? r.note : (r && r.error) || 'Could not park them.', !(r && r.ok)); if (r && r.ok) { dw.remove(); try { await _sampLoadOverview(id); } catch (_e) {} awRefresh(id); }
    };
  };

  // ── AW21: why is this SAMpaign doing that? ────────────────────────────────
  window.awWhy = async function (id) {
    var d = await call('aw_why', { campaign_id: id });
    if (!d || !d.ok) { toast((d && d.error) || 'Could not load it.', true); return; }
    var html = '<div class="sp-lbl">Why is this SAMpaign doing that?</div><h3 style="margin:4px 0 8px">' + e(d.name) + (d.paused ? ' (paused)' : '') + '</h3>' +
      '<div class="aw-sc"><table class="aw-tb"><thead><tr><th>Person</th><th>Email</th><th>LinkedIn</th><th class="hm">Targeting</th></tr></thead><tbody>' + d.rows.map(function (r) { return '<tr><td><b>' + e(r.name) + '</b><br><small>' + e(r.title) + (r.company ? ', ' + e(r.company) : '') + '</small><small class="aw-sm">' + e(r.targeting) + '</small></td><td>' + e(r.email) + '</td><td>' + e(r.linkedin) + '</td><td class="hm">' + (r.targeting === 'Matches' ? 'Matches' : '<span class="aw-why">' + e(r.targeting) + '</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div style="margin-top:10px"><button class="aw-btn g" type="button" data-csv>Download CSV</button></div>';
    var dw = drawer('awWhyDw', 'Why is this SAMpaign doing that', html, 860);
    dw.querySelector('[data-csv]').onclick = async function () {
      var c = await call('aw_why', { campaign_id: id, csv: true }); if (!c || !c.ok) return;
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c.csv], { type: 'text/csv' })); a.download = c.filename; document.body.appendChild(a); a.click(); a.remove();
    };
  };

  // ── AW18: Resume checks Ready to go live first ───────────────────────────
  if (typeof window.sampPause === 'function' && !window.sampPause._aw) {
    var origP = window.sampPause;
    window.sampPause = async function (id, pause) {
      if (pause) return origP.apply(this, arguments);
      var d = await call('pause_sampaign', { campaign_id: id, paused: false });
      if (d && d.blocked) { R[id] = Object.assign({}, d.ready, { can_override: d.can_override }); awReady(id, d.error); return; }
      if (!d || !d.ok) { toast((d && d.error) || 'Could not resume.', true); return; }
      toast(d.drafts ? 'Resumed. Schedule the ' + pl(d.drafts, 'draft') + ' when ready.' : 'Resumed.' + (d.li_back ? ' ' + pl(d.li_back, 'LinkedIn step') + ' carry on where they stopped.' : ''));
      try { await _sampLoadOverview(id); setSampTab(id, d.drafts ? 'sequence' : window._sampTab); } catch (_e) {}
      awRefresh(id);
    };
    window.sampPause._aw = true;
  }

  // ── AW11: research-first writing in the launch plan ──────────────────────
  if (typeof window._spGuideSteps === 'function' && !window._spGuideSteps._aw) {
    var origS = window._spGuideSteps;
    window._spGuideSteps = function (id, o) {
      var st = origS.apply(this, arguments);
      try {
        var ch = (o && o.campaign && o.campaign.channels) || {};
        if (!(ch.research && ch.research.on)) return st;
        var rs = RS[id];
        if (!rs) { if (!RS['_l' + id]) { RS['_l' + id] = 1; call('aw_research_state', { campaign_id: id }).then(function (d) { if (d && d.ok) { RS[id] = d; try { _spGuideRender(id); } catch (_e) {} } }); } return st; }
        var w = st.find(function (s) { return s.key === 'write'; });
        if (w && !w.done) {
          var n = rs.write_researched.length, m = rs.unread_waiting.length;
          w.text = rs.line + '. Each first email is written from the profile once it is read.';
          w.acts = (n ? [['gold', 'Write ' + pl(n, 'researched email'), 'sampWriteDrafts(\'' + id + '\',1)']] : []).concat(m ? [['ghost', 'Write the usual text for ' + m, 'awUsual(\'' + id + '\',' + m + ',this)']] : []);
        }
        var li = st.find(function (s) { return s.key === 'li'; });
        if (li && li.acts && li.acts.length) li.acts = [['gold', 'Write notes for profiles read', 'g18LiWrite(\'' + id + '\')'], ['ghost', 'Usual notes for the rest', 'awUsualNotes(\'' + id + '\')']];
      } catch (_e) {}
      return st;
    };
    window._spGuideSteps._aw = true;
  }
  window.awUsual = function (id, m, btn) {
    if (!confirm(pl(m, 'person has', 'people have') + ' no profile read yet. Their first email will be the usual text, from their role and company only, not from their profile. Write ' + (m === 1 ? 'it' : 'them') + ' anyway?')) return;
    RS[id] = null; RS['_l' + id] = 0;
    if (typeof window.acUsualNow === 'function') return window.acUsualNow(id, btn);
  };
  window.awUsualNotes = async function (id) {
    var l = await call('write_linkedin_notes', { campaign_id: id, kind: 'invite', list_only: true, usual: true });
    var n = l && l.ok ? l.ids.length : 0; if (!n) { toast('Every note is written.'); return; }
    if (!confirm(pl(n, 'note') + ' will be the usual text, because ' + (n === 1 ? 'that profile is' : 'those profiles are') + ' not read yet. Write them anyway?')) return;
    var done = 0;
    for (var i = 0; i < 30; i++) { var d = await call('write_linkedin_notes', { campaign_id: id, kind: 'invite', usual: true, batch: 12 }); if (!d || !d.ok || !d.written) break; done += d.written; if (!d.remaining) break; }
    toast('SAM wrote ' + pl(done, 'note') + '.'); try { await _sampLoadOverview(id); } catch (_e) {}
  };

  // ── AW16, AW17, AW30: Find people says what it will do ───────────────────
  if (typeof window.g18FindPeople === 'function' && !window.g18FindPeople._aw) {
    var origF = window.g18FindPeople;
    window.g18FindPeople = async function (id) {
      var o = (window._sampOv || {})[id];
      if (!(o && o.campaign && o.campaign.scope === 'list')) return origF.apply(this, arguments);
      var p = await call('aw_find_plan', { campaign_id: id });
      if (!p || !p.ok) return origF.apply(this, arguments);
      var html = '<div class="sp-lbl">Find people</div><h3 style="margin:4px 0 6px">' + e(p.question || (p.empty ? 'Search the ' + pl(p.empty, 'account') + ' with nobody yet?' : 'Every account has people. Search them again for more?')) + '</h3>' +
        '<div class="aw-note">' + e(p.limit_line) + '. ' + e(p.limits.reveal.left + ' of ' + p.limits.reveal.cap + ' reveals left today.') + '</div>' +
        '<div class="aw-sc"><table class="aw-tb"><tbody>' + p.per_account.map(function (a) { return '<tr><td><input type="checkbox" data-a="' + e(a.id) + '"' + (a.people ? '' : ' checked') + ' aria-label="' + e(a.name) + '"></td><td>' + e(a.name || 'Account') + '</td><td>' + (a.people ? pl(a.people, 'person', 'people') : '<span class="aw-why">Nobody yet</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' + (p.blocked ? '<div class="aw-note"><b>' + e(p.blocked) + '</b></div>' :
          (p.empty ? '<button class="aw-btn" type="button" data-run="empty">Search the ' + pl(p.empty, 'empty one', 'empty ones') + '</button>' : '') + '<button class="aw-btn g" type="button" data-run="all">Search all ' + p.accounts + '</button><button class="aw-btn g" type="button" data-run="pick">Search the ticked ones</button>') + '</div><div id="awFindMsg" class="aw-note"></div>';
      var dw = drawer('awFindDw', 'Find people', html);
      dw.querySelectorAll('[data-run]').forEach(function (b) { b.onclick = function () {
        var k = b.getAttribute('data-run');
        var ids = k === 'empty' ? p.empty_ids : k === 'all' ? p.all_ids : [].slice.call(dw.querySelectorAll('input[data-a]:checked')).map(function (x) { return x.getAttribute('data-a'); });
        if (!ids.length) return; dw.querySelectorAll('[data-run]').forEach(function (x) { x.disabled = true; }); run(id, ids, k !== 'empty');
      }; });
    };
    window.g18FindPeople._aw = true;
  }
  async function run(id, ids, again) {
    var msg = document.getElementById('awFindMsg'), found = 0, counted = 0, none = [], prov = {}, stop = '';
    var left = ids.slice();
    while (left.length) {
      if (msg) msg.textContent = 'Searching ' + (ids.length - left.length + 1) + ' of ' + ids.length + '…';
      var chunk = left.splice(0, 5);
      var d = await call('scout_list_accounts', { campaign_id: id, account_ids: chunk, include_done: again, batch: 5 });
      if (!d || !d.ok) { stop = (d && (d.limited ? d.error : d.error)) || 'Find people stopped.'; break; }
      found += d.contacts_found || 0; counted += d.counted || 0; if (d.research_line) window._bmRs = d.research_line; if (d.linkedin_line) window._bmLi = d.linkedin_line;
      (d.results || []).forEach(function (r) { if (!r.found) none.push(r.account); if (r.provider) prov[r.provider] = 1; });
      if (d.stop_reason) { stop = d.stop_reason; break; }
    }
    var provN = Object.keys(prov).map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1); }).join(', ');
    var nextL = [];
    if (msg) msg.innerHTML = '<b>Found ' + e(pl(found, 'person', 'people')) + '.</b> ' + (provN ? 'From ' + e(provN) + '. ' : '') + e(counted + ' of today\'s company searches used.') + (none.length ? '<br>Nobody matched at ' + e(none.slice(0, 8).join(', ')) + (none.length > 8 ? ' and ' + (none.length - 8) + ' more' : '') + '.' : '') + (stop ? '<br><b>' + e(stop) + '</b>' : '') + (window._bmRs || window._bmLi ? '<br>' + e([window._bmRs, window._bmLi].filter(Boolean).join(' ')) : '');
    window._bmRs = window._bmLi = null;
    try { await _sampLoadOverview(id); } catch (_e) {}
    awRefresh(id);
  }

  // ── AW22: change notes on the SAMpaign home, with Undo ───────────────────
  async function changes() {
    var host = document.getElementById('sampaignManualSection'); if (!host) return;
    var d = await call('aw_changes', {}); if (!d || !d.ok) return;
    var list = (d.changes || []).filter(function (x) { return x.by === 'Samora' || x.by === 'Your admin'; }).slice(0, 4);
    var old = document.getElementById('awChanges'); if (old) old.remove();
    if (!list.length) return;
    var b = document.createElement('div'); b.id = 'awChanges'; b.className = 'aw-ch';
    b.innerHTML = list.map(function (x) { return '<div><span><b>' + e(x.by) + '</b> ' + e(x.text) + (x.undone ? ' (undone)' : '') + '</span>' + (x.can_undo ? '<button class="aw-btn g" type="button" data-u="' + e(x.id) + '">Undo</button>' : '') + '</div>'; }).join('');
    host.parentNode.insertBefore(b, host);
    b.querySelectorAll('[data-u]').forEach(function (u) { u.onclick = async function () { u.disabled = true; var r = await call('aw_changes', { undo: u.getAttribute('data-u') }); toast(r && r.ok ? 'Undone.' : (r && r.error) || 'Could not undo it.', !(r && r.ok)); changes(); }; });
  }
  if (typeof window.loadSampaignWorkspace === 'function' && !window.loadSampaignWorkspace._aw) {
    var origW = window.loadSampaignWorkspace;
    window.loadSampaignWorkspace = function () { var r = origW.apply(this, arguments); try { setTimeout(changes, 300); } catch (_e) {} return r; };
    window.loadSampaignWorkspace._aw = true;
  }
})();
