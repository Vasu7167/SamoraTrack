// Drop AX (8 Dec 2026): SAM produces customer-grade output by itself.
// Who SAM writes to (2 or 3 per account by role tier, with coverage and the
// account angle), calibration on the first 5 drafts as a named, visible step,
// and who can change who to hunt, and where.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function plain(h) { var d = document.createElement('div'); d.innerHTML = String(h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n'); return (d.textContent || '').replace(/\n{3,}/g, '\n\n').trim(); }
  function html(t) { return e(t).replace(/\n/g, '<br>'); }
  (function css() {
    if (document.getElementById('axCss')) return;
    var st = document.createElement('style'); st.id = 'axCss';
    st.textContent =
      '.ax-acc{border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:grid;gap:8px}.ax-acc h4{margin:0;font-size:14px}.ax-cov{font-size:12px;color:var(--text2)}' +
      '.ax-p{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px}.ax-p>span:first-child{flex:1;min-width:160px}.ax-t{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(200,150,30,.16);color:#8A6408;white-space:nowrap}' +
      '.ax-t.evaluator{background:rgba(122,36,84,.1);color:#7A2454}.ax-t.economic{background:rgba(46,125,79,.12);color:#2E7D4F}.ax-t.blocker,.ax-t.disqualified{background:rgba(127,127,127,.14);color:var(--text2)}' +
      '.ax-ang{font-size:12.5px;line-height:1.45;padding:8px 10px;border-radius:10px;background:rgba(200,150,30,.08)}.ax-ang a{color:inherit;font-size:11.5px}' +
      '.ax-d{border:1px solid var(--border);border-radius:14px;padding:12px 14px;display:grid;gap:8px}.ax-d textarea,.ax-d input{width:100%;box-sizing:border-box;font:inherit;font-size:13px;padding:8px 10px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text)}' +
      '.ax-d .ax-body{font-size:13px;line-height:1.5;white-space:normal}.ax-v{font-size:11.5px;font-weight:700;color:#2E7D4F}.ax-v.not{color:#A33A3A}' +
      '.ax-step{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ax-rules li{font-size:13px;margin:4px 0;display:flex;gap:8px;align-items:center}.ax-rules li span{flex:1}' +
      '.ax-ro{font-size:12px;color:var(--text2);margin:8px 0 12px;padding:8px 10px;border-radius:10px;border:1px dashed var(--border2,var(--border))}';
    document.head.appendChild(st);
  })();
  var CAL = {};
  function drawer(id, label, inner, width) {
    var old = document.getElementById(id); if (old) old.remove();
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = id;
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="' + e(label) + '" style="width:min(' + (width || 760) + 'px,100%)"><button class="at-x" type="button" aria-label="Close">&times;</button>' + inner + '</div>';
    document.body.appendChild(dw);
    var close = function () { dw.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (ev) { if (ev.key === 'Escape') close(); };
    dw.querySelector('.at-x').onclick = close; dw.addEventListener('click', function (ev) { if (ev.target === dw) close(); });
    document.addEventListener('keydown', esc);
    return dw;
  }
  async function loadCal(id) { var d = await call('ax_cal_get', { campaign_id: id }); CAL[id] = d && d.ok ? d : { active: false }; try { _spRenderHeader(id); } catch (_e) {} try { _spGuideRender(id); } catch (_e) {} }

  // ── The header: who SAM writes to, and calibration ───────────────────────
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._ax) {
    var origH = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = origH.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var o = (window._sampOv || {})[id];
        if (!(o && o.ok && o.campaign) || o.campaign.archived) return r;
        if (!CAL['_l' + id]) { CAL['_l' + id] = 1; loadCal(id); }
        var c = CAL[id];
        var x = document.createElement('div'); x.className = 'aw-line ax-line';
        x.innerHTML = '<button class="aw-chip d" type="button" style="cursor:pointer" onclick="axPicks(\'' + e(id) + '\')">Who SAM writes to</button>' +
          (c && c.active ? (c.done ? '<span>' + e(c.line) + '.</span><button class="aw-chip" type="button" style="cursor:pointer" onclick="axRules(\'' + e(id) + '\')">See rules</button>'
            : '<button class="aw-go amber" type="button" onclick="axCal(\'' + e(id) + '\')">Calibrate: ' + e(c.progress) + '. Review now</button>') : '');
        var after = el.querySelector('.aw-line') || el.querySelector('.sp-sub');
        if (after) after.parentNode.insertBefore(x, after.nextSibling); else el.appendChild(x);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._ax = true;
  }
  // ── AX5: calibration is a named step in the launch plan ──────────────────
  if (typeof window._spGuideSteps === 'function' && !window._spGuideSteps._ax) {
    var origS = window._spGuideSteps;
    window._spGuideSteps = function (id, o) {
      var st = origS.apply(this, arguments);
      try {
        var c = CAL[id];
        if (!c) { if (!CAL['_l' + id]) { CAL['_l' + id] = 1; loadCal(id); } return st; }
        if (!c.active) return st;
        var i = st.findIndex(function (s) { return s.key === 'write'; });
        // While calibrating, the first drafts are the writing: the step is done and review is next.
        if (i >= 0 && !c.done && c.written > 0) { st[i].done = true; st[i].text = 'SAM wrote ' + pl(c.written, 'first draft') + ' for your review. The rest follow your edits.'; st[i].acts = []; }
        var step = { key: 'calibrate', title: 'Calibrate: review SAM\'s first 5', done: !!c.done,
          text: c.done ? c.line + '. Writing carries on by itself.' : c.text + ' ' + c.progress + '.',
          acts: c.done ? [['ghost', 'See rules', 'axRules(\'' + id + '\')']] : [['gold', 'Review now', 'axCal(\'' + id + '\')']] };
        st.splice(i >= 0 ? i + 1 : st.length, 0, step);
      } catch (_e) {}
      return st;
    };
    window._spGuideSteps._ax = true;
  }

  // ── AX4: review the first 5 ──────────────────────────────────────────────
  window.axCal = async function (id) {
    var d = await call('ax_cal_get', { campaign_id: id });
    if (!d || !d.ok || !d.active) { toast('Nothing to review here.'); return; }
    CAL[id] = d;
    var card = function (x) {
      var rv = x.review;
      return '<div class="ax-d" data-c="' + e(x.contact_id) + '"><div class="ax-p"><span><b>' + e(x.name) + '</b><br><small>' + e([x.title, x.company].filter(Boolean).join(', ')) + '</small></span>' + (rv ? '<span class="ax-v' + (rv.verdict === 'not' ? ' not' : '') + '">' + (rv.verdict === 'approve' ? 'Approved' : rv.verdict === 'edit' ? 'Edited and approved' : 'Not like this') + '</span>' : '') + '</div>' +
        (x.written ? '<div class="sp-lbl">' + e(x.subject || '') + '</div><div class="ax-body" data-view>' + html(plain(x.body)) + '</div>' +
          (rv ? '' : '<textarea rows="8" data-edit hidden>' + e(plain(x.body)) + '</textarea><input data-why placeholder="Not like this, because… (SAM turns it into a rule)" hidden>' +
            '<div class="ax-step"><button class="aw-btn" type="button" data-v="approve">Approve</button><button class="aw-btn g" type="button" data-v="edit">Edit</button><button class="aw-btn g" type="button" data-v="not">Not like this, because…</button></div>')
          : '<div class="aw-note">SAM writes this one next. Press Write in the launch plan, or wait for SAM.</div>') + '</div>';
    };
    var inner = '<div class="sp-lbl">Calibrate</div><h3 style="margin:4px 0 2px">Review SAM\'s first 5</h3><div class="aw-note">' + e(d.text) + ' <b>' + e(d.progress) + '.</b> ' + (d.waiting ? e(pl(d.waiting, 'more person waits', 'more people wait')) + ' for this.' : '') + '</div>' +
      '<div style="display:grid;gap:10px">' + d.drafts.map(card).join('') + '</div>' +
      (d.rules && d.rules.length ? '<div class="sp-lbl" style="margin-top:12px">What SAM learned from your edits</div><ul class="ax-rules">' + d.rules.map(function (r) { return '<li><span>' + e(r.text || r) + '</span></li>'; }).join('') + '</ul>' : '');
    var dw = drawer('axCalDw', 'Review SAM\'s first 5', inner);
    dw.querySelectorAll('.ax-d[data-c]').forEach(function (box) {
      var cid = box.getAttribute('data-c'), ta = box.querySelector('[data-edit]'), why = box.querySelector('[data-why]'), view = box.querySelector('[data-view]');
      box.querySelectorAll('[data-v]').forEach(function (b) {
        b.onclick = async function () {
          var v = b.getAttribute('data-v'), body = { campaign_id: id, contact_id: cid, verdict: v };
          if (v === 'edit' && ta.hidden) { ta.hidden = false; why.hidden = false; why.placeholder = 'What was wrong, in a few words (optional)'; if (view) view.hidden = true; b.textContent = 'Save my edit'; return; }
          if (v === 'not' && why.hidden) { why.hidden = false; why.focus(); b.textContent = 'Send the reason'; return; }
          if (v === 'edit') { body.body = ta.value.replace(/\n/g, '<br>'); body.reason = why.value; }
          if (v === 'not') { if (!why.value.trim()) { toast('Say why, in a few words.', true); return; } body.reason = why.value; }
          b.disabled = true;
          var r = await call('ax_cal_review', body);
          if (!r || !r.ok) { b.disabled = false; toast((r && r.error) || 'Could not save it.', true); return; }
          CAL[id] = r;
          if (r.done) { toast(r.line + '. SAM writes the rest now.'); dw.remove(); try { await _sampLoadOverview(id); } catch (_e) {} if (typeof sampWriteDrafts === 'function') sampWriteDrafts(id, 1); return; }
          axCal(id); try { _spRenderHeader(id); } catch (_e) {}
        };
      });
    });
  };
  window.axRules = async function (id) {
    var d = await call('ax_cal_rules', { campaign_id: id });
    if (!d || !d.ok) return;
    var inner = '<div class="sp-lbl">What SAM learned from your edits</div><h3 style="margin:4px 0 8px">' + pl(d.rules.length, 'rule') + ' for this programme</h3>' +
      '<ul class="ax-rules">' + d.rules.map(function (r, i) { return '<li><span>' + e(r.text || r) + '</span><button class="aw-btn g" type="button" data-rm="' + i + '">Remove</button></li>'; }).join('') + '</ul>' +
      '<div class="ax-step"><input id="axRuleAdd" placeholder="Add a rule in your words" style="flex:1;min-width:200px;font:inherit;font-size:13px;padding:7px 10px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text)"><button class="aw-btn" type="button" data-add>Add</button></div>';
    var dw = drawer('axRulesDw', 'Writing rules', inner, 620);
    dw.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = async function () { await call('ax_cal_rules', { campaign_id: id, remove: +b.getAttribute('data-rm') }); axRules(id); }; });
    dw.querySelector('[data-add]').onclick = async function () { var v = document.getElementById('axRuleAdd').value.trim(); if (!v) return; await call('ax_cal_rules', { campaign_id: id, add: v }); axRules(id); };
  };

  // ── AX1 and AX2: who SAM writes to, with coverage and the account angle ──
  window.axPicks = async function (id) {
    var r = await Promise.all([call('ax_pick', { campaign_id: id }), call('ax_angle_get', { campaign_id: id })]);
    var d = r[0], an = r[1] || {};
    if (!d || !d.ok) { toast((d && d.error) || 'Could not load the people.', true); return; }
    var ang = {}; (an.accounts || []).forEach(function (a) { ang[a.account_id] = a.angle; });
    var person = function (p, inSeq) { return '<div class="ax-p"><span><b>' + e(p.name) + '</b>, ' + e(p.title) + '</span>' + (p.tier ? '<span class="ax-t ' + e(p.tier) + '" title="' + e(p.why) + '">' + e(p.tier_label) + '</span>' : '') + '<button class="aw-btn g" type="button" data-' + (inSeq ? 'out' : 'in') + '="' + e(p.id) + '">' + (inSeq ? 'Leave out' : 'Add') + '</button></div>'; };
    var inner = '<div class="sp-lbl">Who SAM writes to</div><h3 style="margin:4px 0 2px">' + pl(d.picked, 'person', 'people') + ' across ' + pl(d.accounts.length, 'account') + '</h3><div class="aw-note">' + e(d.note) + '</div>' +
      '<div class="ax-step" style="margin-bottom:10px"><button class="aw-btn" type="button" data-use>Use these picks</button>' + (an.can_edit ? '<button class="aw-btn g" type="button" data-research>Research the accounts' + (an.missing ? ' (' + an.missing + ' without an angle)' : '') + '</button>' : '') + '<button class="aw-btn g" type="button" data-check>Check the first emails</button></div><div id="axPickMsg" class="aw-note"></div>' +
      '<div style="display:grid;gap:10px">' + d.accounts.map(function (a) {
        var g = ang[a.account_id];
        return '<div class="ax-acc"><h4>' + e(a.account) + (a.staff ? ' <small style="font-weight:500;color:var(--text2)">' + e(a.staff) + ' staff</small>' : '') + '</h4><div class="ax-cov">' + e(a.line) + '</div>' +
          '<div class="ax-ang" data-acc="' + e(a.account_id) + '"><b>Why now:</b> <span data-line>' + (g && g.line ? e(g.line) : '<i>Not researched yet</i>') + '</span>' + (g && g.facts && g.facts.length ? ' ' + g.facts.slice(0, 2).map(function (f) { return '<a href="' + e(f.url) + '" target="_blank" rel="noopener">source</a>'; }).join(' ') : '') + (an.can_edit ? ' <button class="aw-btn g" type="button" data-edit-angle style="padding:2px 8px;font-size:11px">Edit</button>' : '') + '</div>' +
          a.picked.map(function (p) { return person(p, true); }).join('') +
          (a.also.length ? '<details><summary style="cursor:pointer;font-size:12.5px;color:var(--text2)">Also at the account (' + a.also.length + ')</summary>' + a.also.map(function (p) { return person(p, false); }).join('') + '</details>' : '') + '</div>';
      }).join('') + '</div>';
    var dw = drawer('axPickDw', 'Who SAM writes to', inner, 820);
    var msg = dw.querySelector('#axPickMsg');
    dw.querySelector('[data-use]').onclick = async function () { var x = await call('ax_pick', { campaign_id: id, confirm: true }); toast(x && x.ok ? x.note : (x && x.error) || 'Could not save.', !(x && x.ok)); if (x && x.ok) { dw.remove(); try { await _sampLoadOverview(id); } catch (_e) {} } };
    dw.querySelectorAll('[data-in],[data-out]').forEach(function (b) { b.onclick = async function () { var inn = b.getAttribute('data-in'); b.disabled = true; await call('ax_pick', inn ? { campaign_id: id, include: [inn], confirm: true } : { campaign_id: id, exclude: [b.getAttribute('data-out')], confirm: true }); axPicks(id); }; });
    var rs = dw.querySelector('[data-research]'); if (rs) rs.onclick = async function () {
      var p = await call('ax_angle', { campaign_id: id });
      if (!p || !p.ok) { msg.textContent = (p && p.error) || 'Not now.'; return; }
      if (!p.accounts) { msg.textContent = 'Every account has its angle. Edit any of them below.'; return; }
      msg.innerHTML = e(p.note) + ' <button class="aw-btn" type="button" id="axResGo" style="margin-left:6px">Go ahead</button>';
      document.getElementById('axResGo').onclick = async function () { msg.textContent = 'SAM is researching…'; var x = await call('ax_angle', { campaign_id: id, confirm: true }); msg.textContent = x && x.ok ? x.note : (x && x.error) || 'Could not research them.'; if (x && x.ok) setTimeout(function () { axPicks(id); }, 600); };
    };
    dw.querySelectorAll('[data-edit-angle]').forEach(function (b) { b.onclick = function () {
      var box = b.closest('[data-acc]'), sp = box.querySelector('[data-line]'), cur = sp.textContent === 'Not researched yet' ? '' : sp.textContent;
      box.innerHTML = '<b>Why now:</b> <input data-new value="' + e(cur) + '" style="width:100%;margin:6px 0;font:inherit;font-size:13px;padding:6px 9px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--text)"><button class="aw-btn" type="button" data-save-angle>Save</button>';
      box.querySelector('[data-save-angle]').onclick = async function () { var x = await call('ax_angle_set', { account_id: box.getAttribute('data-acc'), line: box.querySelector('[data-new]').value }); toast(x && x.ok ? x.note : (x && x.error) || 'Could not save.', !(x && x.ok)); axPicks(id); };
    }; });
    dw.querySelector('[data-check]').onclick = async function () {
      var x = await call('ax_check', { campaign_id: id }); if (!x || !x.ok) return;
      msg.innerHTML = '<b>' + e(x.note) + '</b>' + (x.flags || []).map(function (f) { return '<br>' + e(f.name) + ': ' + e(f.why.join('; ')); }).join('');
    };
  };

  // ── AX6: who can change who to hunt, and where ───────────────────────────
  function formProfile() {
    var g = function (q) { return [].slice.call(document.querySelectorAll('#samp-scout-profile-modal input[data-group="' + q + '"]:checked')).map(function (x) { return x.value; }); };
    var split = function (v) { return String(v || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
    return { jobTitles: split((document.getElementById('samp-scout-titles') || {}).value), departments: g('dept'), seniorities: g('sen'), locations: split((document.getElementById('samp-scout-locs') || {}).value) };
  }
  if (typeof window.openSampaignScoutProfile === 'function' && !window.openSampaignScoutProfile._ax) {
    var origT = window.openSampaignScoutProfile;
    window.openSampaignScoutProfile = async function (campaignId) {
      var r = await origT.apply(this, arguments);
      try {
        var m = document.getElementById('samp-scout-profile-modal'); if (!m) return r;
        var who = await call('ax_who', { campaign_id: campaignId }); if (!who || !who.ok) return r;
        var tog = document.getElementById('samp-scout-toggle'), lab = tog && tog.closest('label');
        if (tog) tog.checked = true;
        if (lab) lab.style.display = 'none';
        var saveBtn = m.querySelector('button[onclick="saveSampaignScoutProfile()"]');
        var note = document.createElement('div'); note.className = 'ax-ro';
        note.innerHTML = who.is_admin ? 'Save for this SAMpaign, or as the company default for ' + pl(who.using_default, 'SAMpaign') + ' that use it.' : e(who.read_only_note) + (who.programme ? ' This programme SAMpaign can be narrowed, never widened to excluded functions.' : '');
        if (lab) lab.parentNode.insertBefore(note, lab.nextSibling);
        var box = document.createElement('div'); box.style.cssText = 'display:grid;gap:8px';
        box.innerHTML = '<button type="button" class="aw-btn" data-s="sampaign" style="text-align:center;padding:11px">Save for this SAMpaign</button>' +
          (who.is_admin ? '<button type="button" class="aw-btn g" data-s="company" style="text-align:center;padding:11px">Save as company default</button>' : '<button type="button" class="aw-btn g" data-s="suggest" style="text-align:center;padding:11px">Suggest this as the company default</button>') + '<div id="axTgMsg" class="aw-note"></div>';
        if (saveBtn) { saveBtn.style.display = 'none'; saveBtn.parentNode.insertBefore(box, saveBtn); }
        box.querySelectorAll('[data-s]').forEach(function (b) {
          b.onclick = async function () {
            var s = b.getAttribute('data-s'), prof = formProfile(), msg = document.getElementById('axTgMsg');
            if (s === 'suggest') { var x = await call('ax_suggest_default', { campaign_id: campaignId, profile: prof }); msg.textContent = x && x.ok ? x.note : (x && x.error) || 'Could not send it.'; return; }
            if (s === 'company' && !b._ok) {
              var p = await call('ax_targeting_save', { campaign_id: campaignId, scope: 'company', profile: prof });
              if (!p || !p.ok) { msg.textContent = (p && p.error) || 'Could not save.'; return; }
              msg.textContent = p.note + ' Press again to save.'; b._ok = true; b.textContent = 'Yes, save as company default'; return;
            }
            var y = await call('ax_targeting_save', { campaign_id: campaignId, scope: s, profile: prof, confirm: true });
            if (!y || !y.ok) { msg.textContent = (y && y.error) || 'Could not save.'; return; }
            toast(y.note); m.remove();
            try { window.awRefresh && awRefresh(campaignId); } catch (_e) {}
          };
        });
      } catch (_e) {}
      return r;
    };
    window.openSampaignScoutProfile._ax = true;
  }
})();
