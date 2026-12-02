// Drop AP (2 Dec 2026): several mailboxes for one person, each sending as
// its own persona (sender name, signature, compliance footer, caps). A
// SAMpaign picks the mailboxes it sends from; each person's whole sequence
// goes from the one that wrote to them first, and their reply is answered
// from it too.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  var I = function (d) { return '<svg class="ap-i" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    mail: I('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>'),
    plus: I('<path d="M12 5v14M5 12h14"/>'),
    pen: I('<path d="M4 20h4L19.5 8.5a2.1 2.1 0 00-3-3L5 17v3z"/>'),
    pause: I('<path d="M9 5v14M15 5v14"/>'), play: I('<path d="M7 5l12 7-12 7z"/>'),
    x: I('<path d="M6 6l12 12M18 6L6 18"/>'), tick: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), redo: I('<path d="M19 8a8 8 0 10.9 6.5M19 3.5V8h-4.5"/>')
  };
  (function css() {
    if (document.getElementById('apCss')) return;
    var st = document.createElement('style'); st.id = 'apCss';
    st.textContent = [
      '.ap-i{flex:none}',
      '.ap-box{margin-top:16px;padding-top:14px;border-top:1px solid var(--border)}',
      '.ap-box h4{margin:0;font-size:13px;font-weight:700;color:var(--text)}.ap-box>p{margin:3px 0 10px;font-size:12px;color:var(--text3);line-height:1.5}',
      '.ap-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}',
      '.ap-mb{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 12px;border-radius:14px;border:1px solid var(--border);background:var(--surface)}',
      '.ap-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;color:#FDF6E3;background:linear-gradient(140deg,#5A3A22,#7A2454)}',
      '.ap-av.own{background:linear-gradient(140deg,#B8860B,#C8961E)}',
      '.ap-nm{font-size:13.5px;font-weight:650;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ap-em{font-size:12px;color:var(--text3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.ap-meta{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:4px;font-size:11.5px;color:var(--text3)}.ap-meta b{color:var(--text2);font-weight:650}',
      '.ap-chip{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:650;padding:2px 8px;border-radius:99px;background:rgba(184,134,11,.14);color:var(--c-accent-text,#8A6408)}',
      '.ap-chip.bad{background:rgba(122,36,84,.12);color:#7A2454}.ap-chip.rest{background:rgba(90,58,34,.12);color:var(--text2)}',
      '.ap-acts{display:flex;gap:4px}.ap-acts button{all:unset;cursor:pointer;width:32px;height:32px;display:grid;place-items:center;border-radius:10px;color:var(--text2)}.ap-acts button:hover{background:var(--surface2)}.ap-acts button:focus-visible{outline:2px solid var(--c-accent,#B8860B)}',
      '.ap-add{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
      '.ap-add button{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:10px;border:1px dashed var(--border2,var(--border));background:none;color:var(--text2);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer}',
      '.ap-add button:hover{border-color:var(--c-accent,#B8860B);color:var(--c-accent-text,#8A6408)}',
      '.ap-note{font-size:11.5px;color:var(--text3);margin-top:8px;line-height:1.5}',
      '.ap-dw{position:fixed;inset:0;z-index:9700;background:rgba(20,12,8,.45);display:flex;align-items:center;justify-content:center;padding:16px}',
      '.ap-sh{width:min(540px,100%);max-height:calc(100vh - 32px);overflow:auto;background:var(--surface);color:var(--text);border-radius:18px;border:1px solid var(--border);box-shadow:0 24px 60px rgba(0,0,0,.28)}',
      '.ap-sh header{padding:16px 18px 12px;border-bottom:1px solid var(--border);background:linear-gradient(150deg,rgba(184,134,11,.10),rgba(122,36,84,.05))}',
      '.ap-sh h3{margin:0;font-size:16px}.ap-sh header p{margin:4px 0 0;font-size:12.5px;color:var(--text3)}',
      '.ap-sb{padding:14px 18px;display:grid;gap:12px}',
      '.ap-f label{display:block;font-size:12px;font-weight:650;color:var(--text2);margin-bottom:4px}.ap-f small{display:block;font-size:11.5px;color:var(--text3);margin-top:4px;line-height:1.45}',
      '.ap-f input,.ap-f textarea{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg,var(--surface2));color:var(--text)}',
      '.ap-f textarea{min-height:64px;resize:vertical;line-height:1.5}',
      '.ap-f input:focus,.ap-f textarea:focus{outline:2px solid var(--c-accent,#B8860B);outline-offset:1px}',
      '.ap-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.ap-pv{padding:12px 14px;border-radius:12px;background:var(--surface2);font-size:13px;line-height:1.55;color:var(--text2)}.ap-pv .ft{display:block;margin-top:10px;font-size:11px;color:var(--text3)}',
      '.ap-sf{display:flex;gap:8px;justify-content:flex-end;padding:12px 18px 16px;border-top:1px solid var(--border)}',
      '.ap-pick{list-style:none;margin:0;padding:0;display:grid;gap:8px}',
      '.ap-pick label{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;border:1px solid var(--border);cursor:pointer}',
      '.ap-pick input{width:18px;height:18px;accent-color:#B8860B}.ap-pick label:has(input:checked){border-color:var(--c-accent,#B8860B);background:rgba(184,134,11,.06)}',
      '.ap-from{display:flex;align-items:flex-start;gap:6px;margin-top:6px;font-size:12.5px;line-height:1.45;color:var(--text2)}.ap-from>.ap-i{margin-top:1px}.ap-from>span{flex:1;min-width:0;overflow-wrap:anywhere}',
      '.ap-from button{all:unset;cursor:pointer;font-weight:650;color:var(--c-accent-text,#8A6408);padding:2px 4px;border-radius:6px}.ap-from button:focus-visible{outline:2px solid var(--c-accent,#B8860B)}',
      '.ap-inbox{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:var(--text3)}',
      '@media (max-width:640px){.ap-mb{grid-template-columns:30px minmax(0,1fr)}.ap-acts{grid-column:1/-1;justify-content:flex-end}.ap-two{grid-template-columns:1fr}.ap-dw{align-items:flex-end;padding:0}.ap-sh{border-radius:18px 18px 0 0;max-height:92vh}}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  var S = { list: null, loading: false };
  function ini(n) { var p = String(n || '?').trim().split(/\s+/); return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }

  // ── You, Email: the mailboxes you send from ───────────────────────────────
  function host() {
    var card = document.querySelector('#youAcc-email .admin-card');
    if (!card) return null;
    var el = document.getElementById('apBox');
    if (!el) { el = document.createElement('div'); el.id = 'apBox'; el.className = 'ap-box'; card.appendChild(el); }
    return el;
  }
  function chipOf(m) {
    if (m.status === 'reconnect') return '<span class="ap-chip bad">Connect again</span>';
    if (m.status === 'paused') return '<span class="ap-chip rest">Paused</span>';
    if (m.resting) return '<span class="ap-chip rest" title="' + e(m.resting) + '">Resting</span>';
    return '<span class="ap-chip">' + IC.tick + ' Sending</span>';
  }
  function rowHtml(m) {
    var meta = [];
    if (m.today) meta.push('<span>Today <b>' + m.today.sent + ' of ' + m.today.cap + '</b></span>');
    if (m.week && m.week.sent) meta.push('<span>7 days <b>' + m.week.sent + ' sent</b>' + (m.week.bounced ? ', ' + m.week.bounced + ' bounced' : '') + '</span>');
    if (m.campaigns && m.campaigns.length) meta.push('<span>For ' + e(m.campaigns.map(function (c) { return c.name; }).join(', ')) + '</span>');
    if (m.resting) meta.push('<span>' + e(m.resting) + '</span>');
    if (m.status === 'reconnect' && m.error) meta.push('<span>' + e(m.error) + '</span>');
    var acts = '<button type="button" title="Sender name, signature, footer and caps" aria-label="Edit ' + e(m.email) + '" onclick="apEdit(\'' + e(m.id) + '\')">' + IC.pen + '</button>' +
      (m.status === 'reconnect' ? '<button type="button" title="Connect again" aria-label="Connect ' + e(m.email) + ' again" onclick="apAdd(\'' + e(m.provider) + '\')">' + IC.redo + '</button>'
        : '<button type="button" title="' + (m.status === 'paused' ? 'Resume' : 'Pause') + '" aria-label="' + (m.status === 'paused' ? 'Resume ' : 'Pause ') + e(m.email) + '" onclick="apPause(\'' + e(m.id) + '\',' + (m.status !== 'paused') + ')">' + (m.status === 'paused' ? IC.play : IC.pause) + '</button>') +
      '<button type="button" title="Remove" aria-label="Remove ' + e(m.email) + '" onclick="apRemove(\'' + e(m.id) + '\')">' + IC.x + '</button>';
    return '<li class="ap-mb"><span class="ap-av">' + e(ini(m.persona_name || m.email)) + '</span><div style="min-width:0"><div class="ap-nm">' + e(m.persona_name || m.email) + ' ' + chipOf(m) + '</div><div class="ap-em">' + e(m.email) + (m.provider === 'microsoft' ? ' · Outlook' : ' · Gmail') + '</div>' +
      (meta.length ? '<div class="ap-meta">' + meta.join('') + '</div>' : '') + '</div><div class="ap-acts">' + acts + '</div></li>';
  }
  function paint() {
    var el = host(); if (!el) return;
    var d = S.list;
    if (!d) { el.innerHTML = ''; return; }
    if (!d.own && !(d.mailboxes || []).length) { el.innerHTML = ''; return; }
    var own = d.own ? '<li class="ap-mb"><span class="ap-av own">' + e(ini(d.own.persona_name || d.own.email)) + '</span><div style="min-width:0"><div class="ap-nm">' + e(d.own.persona_name || 'Your own mailbox') + '</div><div class="ap-em">' + e(d.own.email) + '</div>' +
      (d.own.footer ? '<div class="ap-meta"><span>Footer on every email</span></div>' : '') + '</div><div class="ap-acts">' + (d.ready ? '<button type="button" title="Footer for your own mailbox" aria-label="Edit your own mailbox" onclick="apEdit(\'primary\')">' + IC.pen + '</button>' : '') + '</div></li>' : '';
    el.innerHTML = '<h4>Mailboxes you send from</h4><p>Add inboxes that send SAMpaign email under their own name, signature and daily cap. Each person hears from one inbox only.</p>' +
      '<ul class="ap-list">' + own + (d.mailboxes || []).map(rowHtml).join('') + '</ul>' +
      (d.ready ? '<div class="ap-add"><button type="button" onclick="apAdd(\'google\')">' + IC.plus + ' Add a Gmail inbox</button><button type="button" onclick="apAdd(\'microsoft\')">' + IC.plus + ' Add an Outlook inbox</button></div><div class="ap-note">' + e(d.note || '') + '</div>'
        : '<div class="ap-note">' + e(d.note || '') + '</div>');
  }
  async function load() {
    if (S.loading) return; S.loading = true;
    try { var d = await call('mailboxes_list'); if (d && d.ok) { S.list = d; paint(); } } catch (_e) {} finally { S.loading = false; }
  }
  window.apLoad = load;
  if (typeof window.refreshYouTabConnections === 'function' && !window.refreshYouTabConnections._ap) {
    var origRefresh = window.refreshYouTabConnections;
    window.refreshYouTabConnections = function () { var r = origRefresh.apply(this, arguments); try { load(); } catch (_e) {} return r; };
    window.refreshYouTabConnections._ap = true;
  }

  // ── Adding one ────────────────────────────────────────────────────────────
  window.apAdd = function (provider) {
    if (provider === 'microsoft') {
      if (typeof MICROSOFT_CLIENT_ID_SAM === 'undefined' || !MICROSOFT_CLIENT_ID_SAM) { toast('Outlook is not set up for SamoraOS yet.', true); return; }
      try { sessionStorage.setItem('ap_add_mailbox', '1'); } catch (_e) {}
      window.location.href = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=' + encodeURIComponent(MICROSOFT_CLIENT_ID_SAM) +
        '&response_type=code&redirect_uri=' + encodeURIComponent(window.location.origin) + '&scope=' + encodeURIComponent('Mail.Read Mail.Send Calendars.ReadWrite offline_access User.Read') +
        '&state=' + encodeURIComponent('mbx_' + (currentUser && currentUser.id || '')) + '&response_mode=query&prompt=select_account';
      return;
    }
    var redirectUri = window.location.origin + '/gmail-callback.html';
    var scope = 'openid profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/calendar.readonly';
    var url = 'https://accounts.google.com/o/oauth2/v2/auth?client_id=' + encodeURIComponent(GOOGLE_CLIENT_ID_SAM) + '&redirect_uri=' + encodeURIComponent(redirectUri) + '&response_type=code&scope=' + encodeURIComponent(scope) + '&access_type=offline&prompt=' + encodeURIComponent('consent select_account');
    var popup = window.open(url, 'ap_oauth', 'width=500,height=640,left=200,top=80');
    var handler = async function (ev) {
      if (ev.origin !== window.location.origin || !ev.data || !ev.data.code) return;
      window.removeEventListener('message', handler);
      try { if (popup) popup.close(); } catch (_e) {}
      toast('Connecting the inbox…');
      var d = await call('mailbox_add', { provider: 'google', code: ev.data.code, redirect_uri: redirectUri });
      if (!d.ok) { toast(d.error || 'Could not connect it.', true); return; }
      toast(d.note || 'Connected.');
      await load();
      if (d.id) apEdit(d.id);
    };
    window.addEventListener('message', handler);
  };
  // Outlook comes back to the app with ?code=; the app keeps it until signed in.
  if (typeof window.handleMicrosoftCallback === 'function' && !window.handleMicrosoftCallback._ap) {
    var origMs = window.handleMicrosoftCallback;
    window.handleMicrosoftCallback = async function (code) {
      var add = false; try { add = sessionStorage.getItem('ap_add_mailbox') === '1'; sessionStorage.removeItem('ap_add_mailbox'); } catch (_e) {}
      if (!add) return origMs.apply(this, arguments);
      var d = await call('mailbox_add', { provider: 'microsoft', code: code, redirect_uri: window.location.origin });
      if (!d.ok) { toast(d.error || 'Could not connect it.', true); return; }
      toast(d.note || 'Connected.');
      await load();
      if (d.id) apEdit(d.id);
    };
    window.handleMicrosoftCallback._ap = true;
  }

  // ── The persona sheet ────────────────────────────────────────────────────
  function sheet(html) {
    close();
    var dw = document.createElement('div'); dw.className = 'ap-dw'; dw.id = 'apDw';
    dw.innerHTML = '<div class="ap-sh" role="dialog" aria-modal="true" aria-labelledby="apT">' + html + '</div>';
    dw.addEventListener('click', function (ev) { if (ev.target === dw) close(); });
    document.body.appendChild(dw);
    var f = dw.querySelector('input,textarea,button'); if (f) f.focus();
    document.addEventListener('keydown', esc);
  }
  function esc(ev) { if (ev.key === 'Escape') close(); }
  function close() { var d = document.getElementById('apDw'); if (d) d.remove(); document.removeEventListener('keydown', esc); }
  window.apClose = close;
  function find(id) { var d = S.list || {}; if (id === 'primary') return d.own ? Object.assign({ id: 'primary', primary: true }, d.own) : null; return (d.mailboxes || []).find(function (m) { return m.id === id; }) || null; }
  function orgName() { try { return (window._orgConfig && (window._orgConfig.orgName || window._orgConfig.org_name)) || ''; } catch (_e) { return ''; } }
  function preview() {
    var g = function (id) { var x = document.getElementById(id); return x ? x.value : ''; };
    var sig = g('apSig').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    if (!sig.length && g('apName').trim()) sig = [g('apName').trim(), orgName()].filter(Boolean);
    var ft = g('apFoot').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var pv = document.getElementById('apPv');
    if (pv) pv.innerHTML = 'Best,<br>' + sig.map(function (l, i) { return i === 0 ? '<b>' + e(l) + '</b>' : e(l); }).join('<br>') + (ft.length ? '<span class="ft">' + ft.map(e).join('<br>') + '</span>' : '');
  }
  window.apPreview = preview;
  window.apEdit = function (id) {
    var m = find(id); if (!m) return;
    var own = !!m.primary;
    var sigDefault = m.signature || (m.persona_name ? m.persona_name + (orgName() ? '\n' + orgName() : '') : '');
    sheet('<header><h3 id="apT">' + (own ? 'Your own mailbox' : e(m.persona_name || m.email)) + '</h3><p>' + e(m.email) + (own ? '. Your signature is under You, Email signature.' : '. How this inbox signs, and how much it sends.') + '</p></header>' +
      '<div class="ap-sb">' +
      (own ? '' : '<div class="ap-f"><label for="apName">Sender name</label><input id="apName" maxlength="80" value="' + e(m.persona_name) + '" oninput="apPreview()" autocomplete="off"><small>Shown as who the email is from, and how SAM signs.</small></div>' +
        '<div class="ap-f"><label for="apSig">Signature</label><textarea id="apSig" rows="2" oninput="apPreview()">' + e(sigDefault) + '</textarea><small>Up to 4 lines. The first is shown in bold.</small></div>') +
      '<div class="ap-f"><label for="apFoot">Footer (optional)</label><textarea id="apFoot" rows="2" oninput="apPreview()" placeholder="Company, postal address\nReply stop and we will not write again.">' + e(m.footer) + '</textarea><small>Added in small grey text under every email from this inbox when it is sent.</small></div>' +
      (own ? '' : '<div class="ap-two"><div class="ap-f"><label for="apW1">First week, per day</label><input id="apW1" type="number" min="1" max="50" inputmode="numeric" value="' + (m.week1_cap || '') + '" placeholder="Same as daily"><small>For its first 7 days of sending.</small></div>' +
        '<div class="ap-f"><label for="apCap">Then, per day</label><input id="apCap" type="number" min="1" max="50" inputmode="numeric" value="' + (m.daily_cap || 20) + '"><small>Up to 50.</small></div></div>') +
      '<div class="ap-f"><label>How it ends</label><div class="ap-pv" id="apPv"></div></div>' +
      '</div><div class="ap-sf"><button type="button" class="g-btn" onclick="apClose()">Cancel</button><button type="button" class="g-btn sp-gold" id="apSave" onclick="apSave(\'' + e(m.id) + '\')">Save</button></div>');
    if (own) { var sigs = document.createElement('textarea'); sigs.id = 'apSig'; sigs.hidden = true; document.getElementById('apDw').appendChild(sigs); }
    preview();
  };
  window.apSave = async function (id) {
    var g = function (k) { var x = document.getElementById(k); return x ? x.value : undefined; };
    var body = { id: id, footer: g('apFoot') || '' };
    if (id !== 'primary') {
      body.persona_name = g('apName') || '';
      body.signature = g('apSig') || '';
      body.daily_cap = Number(g('apCap')) || 20;
      body.week1_cap = g('apW1') ? Number(g('apW1')) : null;
      if (!body.persona_name.trim()) { toast('Give this inbox a sender name.', true); return; }
    }
    var b = document.getElementById('apSave'); if (b) b.disabled = true;
    var d = await call('mailbox_update', body);
    if (b) b.disabled = false;
    if (!d.ok) { toast(d.error || 'Could not save.', true); return; }
    close(); toast('Saved.'); load();
  };
  window.apPause = async function (id, pause) {
    var d = await call('mailbox_update', { id: id, status: pause ? 'paused' : 'ok' });
    if (!d.ok) { toast(d.error || 'Could not change it.', true); return; }
    toast(pause ? 'Paused. Its people wait; new people go from your other inboxes.' : 'Sending again.'); load();
  };
  window.apRemove = async function (id) {
    var m = find(id); if (!m) return;
    var p = await call('mailbox_remove', { id: id, preview: true });
    if (!p.ok) { toast(p.error || 'Could not check.', true); return; }
    sheet('<header><h3 id="apT">Remove ' + e(m.persona_name || m.email) + '?</h3><p>' + e(m.email) + '</p></header><div class="ap-sb"><div class="ap-pv">' +
      (p.cancels ? '<b>' + p.cancels + (p.cancels === 1 ? ' queued email' : ' queued emails') + '</b> from this inbox will be cancelled: ' + (p.people ? 'its people\'s follow-ups cannot come from another inbox' : '') + (p.only_mailbox_of ? (p.people ? ', and ' : '') + 'it is the only inbox on ' + (p.only_mailbox_of === 1 ? 'one SAMpaign' : p.only_mailbox_of + ' SAMpaigns') : '') + '.' : 'Nothing queued goes from this inbox.') +
      ' SamoraOS stops using it straight away.</div></div><div class="ap-sf"><button type="button" class="g-btn" onclick="apClose()">Keep it</button><button type="button" class="g-btn sp-gold" onclick="apRemoveGo(\'' + e(id) + '\')">Remove</button></div>');
  };
  window.apRemoveGo = async function (id) {
    var d = await call('mailbox_remove', { id: id });
    close();
    if (!d.ok) { toast(d.error || 'Could not remove it.', true); return; }
    toast(d.removed + ' removed' + (d.cancelled ? ', ' + d.cancelled + (d.cancelled === 1 ? ' email' : ' emails') + ' cancelled' : '') + '.'); load();
  };

  // ── A SAMpaign: which inboxes it sends from ───────────────────────────────
  var C = {};
  async function campLoad(id) {
    var d = await call('sampaign_mailboxes_get', { campaign_id: id });
    if (d && d.ok) { C[id] = d; try { _spRenderHeader(id); } catch (_e) {} }
  }
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._ap) {
    var origHead = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = origHead.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var d = C[id];
        if (!d) { if (!C['_l' + id]) { C['_l' + id] = 1; campLoad(id); } return r; }
        if (!d.ready || (!d.is_owner && d.label === 'the owner\'s own mailbox')) return r;
        var sub = el.querySelector('.sp-sub'); if (!sub) return r;
        var x = document.createElement('div'); x.className = 'ap-from';
        x.innerHTML = IC.mail + '<span>Sends from <b>' + e(d.label) + '</b></span>' + (d.is_owner && (d.choices || []).length ? '<button type="button" onclick="apCampPick(\'' + e(id) + '\')">Change</button>' : '');
        sub.parentNode.insertBefore(x, sub.nextSibling);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._ap = true;
  }
  window.apCampPick = function (id) {
    var d = C[id]; if (!d) return;
    var on = {}; (d.sends_from || []).forEach(function (x) { on[x] = 1; });
    var opt = function (val, title, sub, right) { return '<li><label><input type="checkbox" value="' + e(val) + '"' + (on[val] ? ' checked' : '') + '><span style="min-width:0"><span class="ap-nm">' + e(title) + '</span><span class="ap-em">' + e(sub) + '</span></span>' + (right || '') + '</label></li>'; };
    var own = d.own ? opt('primary', d.own.persona_name || 'Your own mailbox', d.own.email || '', '') : '';
    var rows = (d.choices || []).map(function (m) { return opt(m.id, m.persona_name || m.email, m.email, m.status !== 'ok' || m.resting ? chipOf(m) : (m.today ? '<span class="ap-chip">' + m.today.cap + ' a day</span>' : '')); }).join('');
    sheet('<header><h3 id="apT">Where this SAMpaign sends from</h3><p>Each person\'s first email goes from the inbox with the most room that day. Their follow-ups and SAM\'s answers come from the same inbox.</p></header>' +
      '<div class="ap-sb"><ul class="ap-pick" id="apPick">' + own + rows + '</ul><div class="ap-note">People already written to keep their inbox, whatever you pick here.</div></div>' +
      '<div class="ap-sf"><button type="button" class="g-btn" onclick="apClose()">Cancel</button><button type="button" class="g-btn sp-gold" onclick="apCampSave(\'' + e(id) + '\')">Save</button></div>');
  };
  window.apCampSave = async function (id) {
    var ids = Array.prototype.slice.call(document.querySelectorAll('#apPick input:checked')).map(function (x) { return x.value; });
    if (!ids.length) { toast('Pick at least one inbox.', true); return; }
    var d = await call('sampaign_mailboxes_set', { campaign_id: id, mailbox_ids: ids });
    if (!d.ok) { toast(d.error || 'Could not save.', true); return; }
    close(); toast(d.note || 'Saved.'); delete C['_l' + id]; delete C[id]; campLoad(id);
  };

  // ── Replies: the inbox each came to ───────────────────────────────────────
  if (typeof window._spPersonRow === 'function' && !window._spPersonRow._ap) {
    var origRow = window._spPersonRow;
    window._spPersonRow = function (id, o, p) {
      var h = origRow.apply(this, arguments);
      try {
        if (!p || !p.inbox || p.inbox.own) return h;
        h = h.split('https://mail.google.com/mail/u/0/').join('https://mail.google.com/mail/u/' + encodeURIComponent(p.inbox.email) + '/');
        var tag = '<small class="ap-inbox">' + IC.mail + ' To ' + e(p.inbox.name || p.inbox.email) + (p.inbox.name ? ' · ' + e(p.inbox.email) : '') + '</small>';
        var i = h.indexOf('<div class="sp-pa">');
        h = i >= 0 ? h.slice(0, i) + tag + h.slice(i) : h.replace(/<\/div><\/div>$/, tag + '</div></div>');
      } catch (_e) {}
      return h;
    };
    window._spPersonRow._ap = true;
  }
})();
