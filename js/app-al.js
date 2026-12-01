// Drop AL (1 Dec 2026): a LinkedIn note SAM wrote but held for your check is
// shown as held in the SAMpaign, with the reason and one tap to send it as
// written, edit it or skip it. Today says what happened and opens that list.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function first(n) { return String(n || '').split(' ')[0] || 'them'; }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  var I = function (d) { return '<svg class="al-i" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    shield: I('<path d="M12 3.5l7 3v5.2c0 4.2-3 7.6-7 8.8-4-1.2-7-4.6-7-8.8V6.5z"/><path d="M9 12l2.2 2.2L15.5 10"/>'),
    send: I('<path d="M4 12l16-7-6 16-3-7z"/>'), skip: I('<path d="M6 6l12 12M18 6L6 18"/>'), keep: I('<path d="M4.5 12.5l5 5L19.5 7"/>')
  };
  (function css() {
    if (document.getElementById('alCss')) return;
    var st = document.createElement('style'); st.id = 'alCss';
    st.textContent = [
      '.al-i{flex:none;vertical-align:-2px}',
      '.al-bn{display:flex;gap:12px;align-items:flex-start;margin:10px 0 12px;padding:12px 14px;border-radius:12px;border:1px solid rgba(184,134,11,.38);background:linear-gradient(135deg,rgba(122,46,74,.10),rgba(184,134,11,.08));color:var(--text1)}',
      '.al-bn{scroll-margin-top:16px}#g23Li{scroll-margin-top:16px}',
      '.al-bn .al-bi{color:#B8860B;margin-top:2px}.al-bn b{font-weight:700}.al-bn .al-bs{color:var(--text2);font-size:13px;margin-top:3px;line-height:1.45}',
      '.al-bn .al-ba{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
      '.al-why{margin-top:6px;padding:7px 10px;border-left:3px solid #8E3B5E;border-radius:0 8px 8px 0;background:rgba(142,59,94,.08);font-size:12.5px;color:var(--text2);line-height:1.45}',
      '.al-why b{color:var(--text1);font-weight:600}',
      '.g23-lr.al-held{box-shadow:inset 3px 0 0 #B8860B}',
      '.g23-lk.al-go{color:#B8860B;font-weight:700}',
      '.al-left{margin-top:8px;font-size:12.5px;color:var(--text2)}.al-left li{margin:2px 0}',
      '@media (max-width:600px){.al-bn,#g23Li{scroll-margin-top:76px}.al-bn{padding:11px 12px}.al-bn .al-ba .g-btn{flex:1 1 auto;min-height:40px}#g23Li .g23-la .g23-lk{min-height:36px;display:inline-flex;align-items:center;gap:4px}}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  // SAM's check, in plain words.
  function why(t) {
    var s = String(t || '').trim();
    s = s.replace(/^reads like a tool \((\d) of 5\):\s*/i, 'Reads like a template ($1 of 5): ');
    s = s.replace(/;\s*/g, '. ');
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return s.replace(/[.\s]+$/, '') + '.';
  }
  function heldOf(p, kind) { return kind === 'invite' ? (p.held_fit ? { fit: true, why: p.held_fit.why } : p.held_note) : p.held_message; }
  function countHeld(d, kind) { return d.people.filter(function (p) { var st = kind === 'invite' ? p.invite : p.message_step; return !(st && st.status === 'removed') && !!heldOf(p, kind); }).length; }

  // The step chip: held is said as held, never "Ready".
  var baseStep = window._g23StepTxt;
  window._g23StepTxt = _g23StepTxt = function (p, kind) {
    var h = heldOf(p, kind);
    if (h && !(p.stopped && p.stage === 'replied')) return h.fit ? ['May not be a buyer', 'risk'] : ['Held for your check', 'risk'];
    return baseStep(p, kind);
  };

  // The list, with the held ones first and what to do about each.
  window.g23RenderLi = g23RenderLi = async function (id) {
    var host = document.getElementById('g23Li'); if (!host) return;
    var kind = window._sampLaunch === 'li_message' ? 'message' : 'invite';
    var L = window._g23Li[id] = window._g23Li[id] || { filter: 'all', editing: null };
    if (!L.data) { host.innerHTML = '<div class="sp-small">Loading…</div>'; await _g23LiLoad(id, true); }
    var d = L.data; if (!d) { host.innerHTML = '<div class="sp-small">Could not load the LinkedIn steps.</div>'; return; }
    var lim = kind === 'invite' ? d.note_chars : 1900;
    var nHeld = countHeld(d, kind);
    if (L.filter === 'held' && !nHeld) L.filter = 'all';
    var match = function (p, f) {
      var st = kind === 'invite' ? p.invite : p.message_step, removed = st && st.status === 'removed';
      if (f === 'removed') return removed;
      if (removed) return false;
      if (f === 'held') return !!heldOf(p, kind);
      if (f === 'todo') return kind === 'invite' ? (!p.note && p.can_edit_note && !p.held_note) : (!p.message && p.can_edit_message && p.stage === 'connected' && !p.held_message);
      if (f === 'sent') return _g23StepTxt(p, kind)[1] === 'live';
      return kind === 'invite' ? true : (!!p.message || !!p.held_message || p.stage === 'connected' || p.stage === 'messaged');
    };
    var ppl = d.people.filter(function (p) { return match(p, L.filter); });
    ppl = ppl.filter(function (p) { return heldOf(p, kind); }).concat(ppl.filter(function (p) { return !heldOf(p, kind); }));
    var cntOf = function (f) { return d.people.filter(function (p) { return match(p, f); }).length; };
    var chip = function (f, label) { return '<button type="button" class="' + (L.filter === f ? 'on' : '') + '" onclick="window._g23Li[\'' + e(id) + '\'].filter=\'' + f + '\';g23RenderLi(\'' + e(id) + '\')">' + label + ' <b>' + cntOf(f) + '</b></button>'; };
    var needs = kind === 'invite' ? d.counts.needs_note : 0;
    var noteW = kind === 'invite' ? ['note', 'notes'] : ['message', 'messages'];
    var nWrite = d.people.filter(function (p) { var h = kind === 'invite' ? p.held_note : p.held_message; var st = kind === 'invite' ? p.invite : p.message_step; return h && !(st && st.status === 'removed'); }).length;
    var nFit = kind === 'invite' ? d.people.filter(function (p) { return p.held_fit && !(p.invite && p.invite.status === 'removed'); }).length : 0;
    var banner = '';
    if (d.is_owner && nHeld) {
      var parts = [];
      if (nWrite) parts.push('SAM wrote ' + pl(nWrite, noteW[0], noteW[1]) + ' but held ' + (nWrite === 1 ? 'it' : 'them') + ' for your check');
      if (nFit) parts.push(pl(nFit, 'person', 'people') + ' may not be ' + (nFit === 1 ? 'a buyer' : 'buyers'));
      banner = '<div class="al-bn" role="status" id="alBn"><span class="al-bi">' + IC.shield + '</span><div><b>' + e(parts.join('. ')) + '.</b>' +
        '<div class="al-bs">Nothing went to ' + (nHeld === 1 ? 'this person' : 'them') + ' yet. ' + (nWrite ? 'Read each one and send it as written, edit it, or skip it.' : 'Keep them in, or skip them on LinkedIn.') + '</div>' +
        '<div class="al-ba">' + (nWrite > 1 ? '<button class="g-btn sp-gold sp-sm" type="button" id="alAll" onclick="alSendAll(\'' + e(id) + '\',\'' + kind + '\',this,' + nWrite + ')">' + IC.send + ' Send all ' + nWrite + ' as written</button>' : '') +
        (L.filter !== 'held' ? '<button class="g-btn sp-sm" type="button" onclick="window._g23Li[\'' + e(id) + '\'].filter=\'held\';g23RenderLi(\'' + e(id) + '\')">Show ' + (nHeld === 1 ? 'it' : 'them') + '</button>' : '') + '</div>' +
        '<div id="alLeft"></div></div></div>';
    }
    var head = '<div class="g23-lh"><div><b>' + (kind === 'invite' ? 'LinkedIn invite notes' : 'Messages after they accept') + '</b><div class="sp-small">' +
      (kind === 'invite' ? 'One per person, under ' + lim + ' characters, the limit on your LinkedIn plan. They go out from the Samora plugin on the days in your sequence.' : 'Sent from the plugin once someone accepts. A reply on email or LinkedIn stops the rest.') + '</div></div>' +
      (d.is_owner && needs ? '<button class="g-btn sp-gold sp-sm" type="button" onclick="g23LiWriteAll(\'' + e(id) + '\',\'' + kind + '\')">' + SP_ICON.spark + ' Write ' + _spPlural(needs, 'note') + ' with SAM</button>' : '') +
      (d.is_owner && d.people.some(function (p) { return kind === 'invite' ? (p.note && p.can_edit_note) : (p.message && p.can_edit_message); }) ? ' <button class="g-btn sp-sm" type="button" onclick="g34LiRewriteAll(\'' + e(id) + '\',\'' + kind + '\')">' + SP_ICON.spark + ' Rewrite all with SAM</button>' : '') + '</div>' +
      banner +
      '<div class="g19-seg g23-lf">' + chip('all', 'All') + (nHeld ? chip('held', 'Held') : '') + chip('todo', 'To write') + chip('sent', 'Sent') + chip('removed', 'Taken out') + '</div>';
    var rows = ppl.map(function (p) {
      var h = heldOf(p, kind);
      var txt = (kind === 'invite' ? p.note : p.message) || (h && h.draft) || '';
      var st = _g23StepTxt(p, kind);
      var can = kind === 'invite' ? p.can_edit_note : p.can_edit_message;
      var step = kind === 'invite' ? p.invite : p.message_step, removed = step && step.status === 'removed';
      var editing = L.editing === p.id + ':' + kind;
      var body = editing
        ? '<textarea class="g23-ta" id="g23Ta_' + e(p.id) + '" rows="' + (kind === 'invite' ? 3 : 5) + '" oninput="var n=this.value.length,c=document.getElementById(\'g23Cc_' + e(p.id) + '\');c.textContent=n+\' / ' + lim + '\';c.classList.toggle(\'over\',n>' + lim + ')">' + e(txt) + '</textarea>' +
          '<div class="g23-ea"><span class="g23-cc' + (txt.length > lim ? ' over' : '') + '" id="g23Cc_' + e(p.id) + '">' + txt.length + ' / ' + lim + '</span><span class="g23-sp"></span><button class="g-btn sp-sm" type="button" onclick="window._g23Li[\'' + e(id) + '\'].editing=null;g23RenderLi(\'' + e(id) + '\')">Cancel</button><button class="g-btn sp-sm sp-gold" type="button" onclick="g23LiSave(\'' + e(id) + '\',\'' + e(p.id) + '\',\'' + kind + '\',this)">' + (h && !h.fit ? 'Save and send' : 'Save') + '</button></div>'
        : txt ? '<div class="g23-tx">' + e(txt) + '</div><div class="g23-meta">' + txt.length + ' / ' + lim + (kind === 'invite' && p.note_by ? ' · ' + (p.note_by === 'rep' ? 'edited by you' : p.note_by === 'sam_ok' ? 'written by SAM, sent with your OK' : 'written by SAM') : '') + (p.lang_name && p.lang !== 'en' ? ' · in ' + e(p.lang_name) : '') + '</div>' + (window.xLiEn ? window.xLiEn(id, p, kind) : '')
        : '<div class="g23-tx none">' + (kind === 'invite' ? 'No note yet.' : p.stage === 'connected' ? 'No message yet.' : 'SAM writes it when they accept.') + '</div>';
      if (h && !editing) body += '<div class="al-why"><b>' + (h.fit ? 'SAM read their profile:' : 'SAM\'s check:') + '</b> ' + e(why(h.why || (h.fit ? 'They may not be a buyer' : 'It was not sure about this one'))) + '</div>';
      var acts = '';
      if (d.is_owner && !editing) {
        if (removed) acts += '<button class="g23-lk" type="button" onclick="g23LiRemove(\'' + e(id) + '\',\'' + e(p.id) + '\',\'' + kind + '\',true)">Put back</button>';
        else if (h && h.fit) {
          acts += '<button class="g23-lk al-go" type="button" onclick="alFit(\'' + e(id) + '\',\'' + e(p.id) + '\',\'keep\',this)">' + IC.keep + ' Keep ' + e(first(p.name)) + ' in</button>';
          acts += '<button class="g23-lk dim" type="button" onclick="alFit(\'' + e(id) + '\',\'' + e(p.id) + '\',\'skip\',this)">' + IC.skip + ' Skip on LinkedIn</button>';
        } else if (can) {
          if (h && txt) acts += '<button class="g23-lk al-go" type="button" onclick="alSend(\'' + e(id) + '\',\'' + e(p.id) + '\',\'' + kind + '\',this)">' + IC.send + ' Send as written</button>';
          acts += '<button class="g23-lk" type="button" onclick="window._g23Li[\'' + e(id) + '\'].editing=\'' + e(p.id) + ':' + kind + '\';g23RenderLi(\'' + e(id) + '\');setTimeout(function(){var t=document.getElementById(\'g23Ta_' + e(p.id) + '\');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}},30)">' + G23_ICON.pen + (txt ? 'Edit' : 'Write') + '</button>';
          if (kind === 'invite' || p.stage === 'connected') acts += '<button class="g23-lk" type="button" onclick="g23LiRewrite(\'' + e(id) + '\',\'' + e(p.id) + '\',\'' + kind + '\')">' + SP_ICON.spark + (txt ? 'Rewrite with SAM' : 'Write with SAM') + '</button>';
          if (h) acts += '<button class="g23-lk dim" type="button" onclick="alSkip(\'' + e(id) + '\',\'' + e(p.id) + '\',\'' + kind + '\',this)">' + IC.skip + ' Skip</button>';
          else acts += '<button class="g23-lk dim" type="button" onclick="g23LiRemove(\'' + e(id) + '\',\'' + e(p.id) + '\',\'' + kind + '\',false)">Take out of LinkedIn</button>';
        }
      }
      return '<li class="g23-lr' + (removed ? ' removed' : '') + (h ? ' al-held' : '') + '" data-cid="' + e(p.id) + '"><span class="sp-av">' + e(_spIni(p.name)) + '</span><div class="g23-lm">' +
        '<div class="g23-lt1"><b>' + e(p.name || 'Unnamed') + '</b><span class="sp-small">' + e([p.title, p.company].filter(Boolean).join(' · ')) + '</span>' +
        '<a class="sd-li" href="' + e(p.linkedin_url) + '" target="_blank" rel="noopener" aria-label="Open LinkedIn profile">in</a><span class="sp-chip ' + st[1] + ' g23-st">' + e(st[0]) + '</span></div>' +
        body + (acts ? '<div class="g23-la">' + acts + '</div>' : '') + '</div></li>';
    }).join('');
    if (window.xSettleLi) window.xSettleLi(id, d);
    host.innerHTML = head + (rows ? '<ul class="g23-ll">' + rows + '</ul>' : '<div class="sp-empty" style="padding:22px 8px">' + (L.filter === 'removed' ? 'Nobody taken out.' : L.filter === 'todo' ? 'Nothing to write.' : kind === 'message' ? 'No messages yet. SAM writes them as people accept your invites.' : 'Nobody with a LinkedIn profile yet.') + '</div>');
  };

  // Saving an edit of a held note releases it: say so.
  var baseSave = window.g23LiSave;
  window.g23LiSave = g23LiSave = async function (id, cid, kind, btn) {
    var L = window._g23Li[id] || {}, p = L.data ? L.data.people.find(function (x) { return x.id === cid; }) : null;
    var wasHeld = p && (kind === 'invite' ? p.held_note : p.held_message);
    await baseSave(id, cid, kind, btn);
    if (wasHeld && !(window._g23Li[id] || {}).editing) { toast((kind === 'invite' ? 'Note' : 'Message') + ' saved with your words. It goes from the plugin on the next run.'); refreshAround(id); }
  };

  function refreshAround(id) {
    try { _sampLoadOverview(id); } catch (_e) {}
    try { if (typeof tdSampLoad === 'function' && document.getElementById('todaySamp')) tdSampLoad(true); } catch (_e) {}
  }
  async function reload(id) { await _g23LiLoad(id, true); g23RenderLi(id); refreshAround(id); }

  window.alSend = async function (id, cid, kind, btn) {
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    var r = await _sampEdge('write_hold_resolve', { contact_id: cid, step: kind, decision: 'send' });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not send it.', true); if (btn) { btn.disabled = false; btn.textContent = 'Send as written'; } return; }
    toast((r.note || 'In the queue as SAM wrote it.') + ' It goes from the plugin on the next run.');
    await reload(id);
  };
  window.alSkip = async function (id, cid, kind, btn) {
    if (btn) btn.disabled = true;
    var r = await _sampEdge('write_hold_resolve', { contact_id: cid, step: kind, decision: 'skip' });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not skip it.', true); if (btn) btn.disabled = false; return; }
    toast('Skipped. No ' + (kind === 'invite' ? 'invite' : 'message') + ' goes to them on LinkedIn; emails follow the SAMpaign.');
    await reload(id);
  };
  window.alFit = async function (id, cid, decision, btn) {
    if (btn) btn.disabled = true;
    var r = await _sampEdge('fit_decide', { contact_id: cid, decision: decision });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not save that.', true); if (btn) btn.disabled = false; return; }
    toast(r.note || 'Done.');
    await reload(id);
  };
  // Bulk: a second tap confirms, so twelve invites never go on a slip.
  window.alSendAll = async function (id, kind, btn, n) {
    if (!btn) return;
    if (!btn.dataset.armed) {
      btn.dataset.armed = '1'; btn.innerHTML = IC.send + ' Tap again to send ' + n;
      setTimeout(function () { if (btn.isConnected && btn.dataset.armed === '1') { delete btn.dataset.armed; btn.innerHTML = IC.send + ' Send all ' + n + ' as written'; } }, 5000);
      return;
    }
    btn.dataset.armed = '2'; btn.disabled = true; btn.textContent = 'Sending…';
    var r = await _sampEdge('write_hold_send_all', { campaign_id: id, step: kind });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not send them.', true); btn.disabled = false; delete btn.dataset.armed; btn.innerHTML = IC.send + ' Send all ' + n + ' as written'; return; }
    toast((r.note || 'Done.') + (r.sent ? ' They go from the plugin on the days in your sequence.' : ''), !r.sent);
    await reload(id);
    if (r.left && r.left.length) {
      var box = document.getElementById('alLeft');
      if (box) box.innerHTML = '<ul class="al-left">' + r.left.map(function (x) { return '<li><b>' + e(x.name || 'Someone') + '</b>: ' + e(x.why) + '</li>'; }).join('') + '</ul>';
    }
  };

  // Today: open the SAMpaign straight at the held notes.
  window.alOpenLi = function (id, li, filter) {
    window._sampLaunch = li || 'li_invite';
    window._g23Li = window._g23Li || {};
    window._g23Li[id] = Object.assign(window._g23Li[id] || { editing: null }, { filter: filter || 'all', data: null, at: 0 });
    tdsGo('sampaign', id, 'sequence');
    // Land on the list itself, not the top of the SAMpaign.
    var tries = 0, t = setInterval(function () {
      var el = document.getElementById('g23Li');
      if ((el && el.querySelector('.g23-ll, .al-bn')) || ++tries > 40) { clearInterval(t); if (el) { var h = document.getElementById('alBn') || el; h.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
    }, 150);
  };
  var baseAct = window._tdsAct;
  window._tdsAct = _tdsAct = function (t, c) {
    var a = (t && t.act) || {};
    if (a.type === 'sampaign' && a.li) return '<button class="tds-a" type="button" onclick="alOpenLi(\'' + e(c.id) + '\',\'' + e(a.li) + '\',\'' + e(a.filter || '') + '\')">' + (a.filter === 'held' ? 'Check them' : 'Open') + '</button>';
    return baseAct(t, c);
  };
})();
