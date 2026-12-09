// Drop BB (11 Dec 2026): one review, and signals worth approving.
// Drop BC (12 Dec 2026): the card says who checked a page SAM could not open,
// how old the signal is past full strength, and when SAM first found it.
// Review is the single queue. One card per account: the signal with its date
// and source, the one or two people SAM writes to first with their own signal
// and why SAM picked them, and the email for each with what it was built on.
// Three decisions per card: Approve, Fix one thing, or Not this one, because.
// SAM does the rest by itself; every wait says what it waits for.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  var IC = {
    ok: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    fix: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 00-3-3L5 17v3z"/><path d="M13.5 6.5l3 3"/></svg>',
    no: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    undo: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    review: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>',
    person: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>'
  };
  (function css() {
    if (document.getElementById('bbCss')) return;
    var st = document.createElement('style'); st.id = 'bbCss';
    st.textContent =
      '.bb-top{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:flex-end;justify-content:space-between;margin-bottom:14px;padding-right:40px}.bb-top h3{margin:0 0 4px;font-size:21px;letter-spacing:-.01em}.bb-hl{font-size:13.5px;color:var(--text2);line-height:1.45}' +
      '.bb-cnt{display:flex;gap:6px;flex-wrap:wrap}.bb-cnt span{font-size:11.5px;font-weight:750;padding:4px 10px;border-radius:99px;background:rgba(127,127,127,.1);color:var(--text2)}.bb-cnt span.r{background:linear-gradient(135deg,#B8860B,#E8B84B);color:#2A1B12}.bb-cnt span.a{background:rgba(46,125,79,.12);color:#2E7D4F}' +
      '.bb-sec{margin:18px 0 8px;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#7A2454}' +
      '.bb-card{border:1px solid var(--border);border-radius:18px;padding:16px;margin-bottom:14px;background:var(--bg)}.bb-card.ready{border-color:rgba(184,134,11,.55);box-shadow:0 1px 0 rgba(184,134,11,.25)}.bb-card.approved{border-color:rgba(46,125,79,.45)}' +
      '.bb-ch{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.bb-ch h4{margin:0;font-size:16px}.bb-ch small{font-size:12px;color:var(--text2)}' +
      '.bb-st{margin-left:auto;font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px}.bb-st.ready{background:rgba(200,150,30,.18);color:#8A6408}.bb-st.approved,.bb-st.sent{background:rgba(46,125,79,.12);color:#2E7D4F}.bb-st.waiting,.bb-st.checking{background:rgba(122,36,84,.08);color:#7A2454}' +
      '.bb-sig{padding:11px 13px;border-radius:14px;background:rgba(200,150,30,.07);border:1px solid rgba(200,150,30,.28)}' +
      '.bb-meta{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;font-size:11.5px;color:var(--text2)}.bb-k{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:#2A1B12;background:rgba(200,150,30,.26);padding:2px 7px;border-radius:6px}.bb-k.p{color:#fff;background:#7A2454}' +
      '.bb-g{display:inline-flex;align-items:center;gap:5px;font-weight:700}.bb-g i{width:8px;height:8px;border-radius:50%;background:#B8B0A8}.bb-g.strong i{background:#2E7D4F}.bb-g.medium i{background:#D9A21B}' +
      '.bb-fact{font-size:14px;line-height:1.45;font-weight:600;margin:6px 0 3px;color:var(--text)}.bb-why{font-size:12.5px;line-height:1.45;color:var(--text2)}.bb-why b{color:var(--text);font-weight:650}' +
      '.bb-src{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;margin-top:5px}.bb-src a{display:inline-flex;align-items:center;gap:4px;color:#7A2454;font-weight:650;text-decoration:none}.bb-src a:hover{text-decoration:underline}.bb-chk{font-size:11px;font-weight:750;color:#8A6408;background:rgba(200,150,30,.14);padding:2px 8px;border-radius:99px}' +
      '.bb-also{font-size:11.5px;color:var(--text2);margin-top:4px}.bb-ok{font-size:11px;font-weight:750;color:#2E7D4F;background:rgba(46,125,79,.12);padding:2px 8px;border-radius:99px}' +
      '.bb-pp{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;margin-top:12px}' +
      '.bb-p{border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:7px;min-width:0}.bb-ph{display:flex;flex-wrap:wrap;gap:2px 8px;align-items:baseline}.bb-ph b{font-size:14px}.bb-ph small{font-size:12px;color:var(--text2)}' +
      '.bb-pick{font-size:12.5px;line-height:1.4;color:var(--text)}.bb-pick span{color:var(--text2)}.bb-from{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--text2)}' +
      '.bb-em{border-radius:11px;background:rgba(127,127,127,.06);padding:10px 11px;font-size:13px;line-height:1.5;color:var(--text);overflow-wrap:anywhere}.bb-em .s{font-weight:700;margin-bottom:5px;font-size:12.5px}.bb-em .s span{font-weight:500;color:var(--text2)}' +
      '.bb-built{font-size:11.5px;line-height:1.45;color:var(--text2)}.bb-built b{color:#7A2454;font-weight:700}.bb-note{font-size:12px;color:var(--text2);border-left:2px solid rgba(122,36,84,.35);padding-left:8px}' +
      '.bb-hold{font-size:12.5px;line-height:1.4;color:#8A6408;background:rgba(200,150,30,.1);padding:7px 10px;border-radius:10px}' +
      '.bb-order{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:var(--text2);margin-top:10px}.bb-order b{color:var(--text);font-weight:650}' +
      '.bb-act{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}.bb-act button,.bb-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:750;padding:9px 14px;border-radius:11px;border:1px solid var(--border);color:var(--text)}' +
      '.bb-act button.go{border-color:transparent;background:linear-gradient(135deg,#B8860B,#E8B84B);color:#2A1B12}.bb-act button.n{color:#A33A3A}.bb-act button.sm{font-size:12px;padding:6px 10px}.bb-act button[disabled]{opacity:.5;pointer-events:none}.bb-act button:focus-visible,.bb-btn:focus-visible{outline:2px solid #B8860B;outline-offset:2px}' +
      '.bb-done{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;color:#2E7D4F;font-weight:650}' +
      '.bb-wait{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.45;color:var(--text2);padding:9px 11px;border-radius:12px;border:1px dashed rgba(122,36,84,.3);background:rgba(122,36,84,.04)}.bb-wait svg{flex:none;margin-top:2px;color:#7A2454}' +
      '.bb-row{border:1px solid var(--border);border-radius:14px;padding:11px 13px;margin-bottom:8px;display:grid;gap:6px}.bb-row .t{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.bb-row .t b{font-size:14px}' +
      '.bb-fx{margin-top:10px;padding:12px;border-radius:14px;border:1px solid rgba(122,36,84,.3);background:rgba(122,36,84,.03);display:grid;gap:8px}.bb-fx h5{margin:0;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#7A2454}' +
      '.bb-tabs{display:flex;gap:6px;flex-wrap:wrap}.bb-tabs button{all:unset;cursor:pointer;font-size:12.5px;font-weight:650;padding:6px 12px;border-radius:99px;border:1px solid var(--border);color:var(--text2)}.bb-tabs button.on{background:var(--text);color:var(--bg);border-color:var(--text)}' +
      '.bb-opt{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.4;padding:7px 9px;border-radius:10px;border:1px solid var(--border);cursor:pointer}.bb-opt input{margin-top:3px;accent-color:#7A2454}.bb-opt small{display:block;color:var(--text2);font-size:11.5px}' +
      '.bb-in{font:inherit;font-size:13px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:transparent;color:var(--text);box-sizing:border-box;width:100%}textarea.bb-in{min-height:150px;line-height:1.5;resize:vertical}' +
      '.bb-wc{font-size:11.5px;color:var(--text2)}.bb-wc.bad{color:#A33A3A;font-weight:700}' +
      '.bb-empty{padding:26px 16px;text-align:center;color:var(--text2);font-size:13.5px;border:1px dashed var(--border);border-radius:16px}' +
      '.bb-chip{display:inline-flex;align-items:center;gap:6px}' +
      '@media (max-width:520px){.bb-card{padding:13px}.bb-act button{flex:1;justify-content:center}.bb-top h3{font-size:19px}}';
    document.head.appendChild(st);
  })();
  function drawer(id, label, inner, width) {
    var old = document.getElementById(id); if (old) old.remove();
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = id;
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="' + e(label) + '" style="width:min(' + (width || 980) + 'px,100%)"><button class="at-x" type="button" aria-label="Close">&times;</button>' + inner + '</div>';
    document.body.appendChild(dw);
    var close = function () { dw.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (ev) { if (ev.key === 'Escape') close(); };
    dw.querySelector('.at-x').onclick = close; dw.addEventListener('click', function (ev) { if (ev.target === dw) close(); });
    document.addEventListener('keydown', esc);
    return dw;
  }

  var RV = {}, VIEW = {}, ST = {};
  var GL = { strong: 'Strong', medium: 'Medium', weak: 'Weak' };
  function words(body) {
    var t = String(body || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
    var ls = t.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), i0 = 0, i1 = ls.length;
    if (ls.length > 1 && /^(hi|hello|dear|hey)\b[^.!?]{0,40}[,!]?$/i.test(ls[0])) i0 = 1;
    for (var i = i0 + 1; i < ls.length; i++) if (/^(best|thanks|thank you|regards|cheers|warm(ly| regards)?|kind regards|best regards|sincerely)\b[^.!?]{0,30}$/i.test(ls[i])) { i1 = i; break; }
    return ls.slice(i0, i1).join(' ').split(/\s+/).filter(function (w) { return /[A-Za-z0-9]/.test(w); }).length;
  }
  // The editable part of an email: everything before the sign-off. The sign-off and signature stay as they are.
  var SIGN = /(<br\s*\/?>\s*){1,2}(best|thanks|thank you|regards|cheers|warm regards|kind regards|best regards|sincerely)\b[^<]{0,30}(<br|$)/i;
  function splitBody(html) {
    var h = String(html || ''), m = h.match(SIGN);
    var at = m ? h.indexOf(m[0]) : h.length;
    var head = h.slice(0, at).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
    return { text: head.trim(), tail: h.slice(at) };
  }
  function joinBody(text, tail) { return e(String(text || '').trim()).replace(/\n/g, '<br>') + (tail || ''); }
  function until(iso) {
    var s = Math.max(0, Math.round((Date.parse(iso) - Date.now()) / 1000));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  async function load(id, kick) {
    var d = await call('bb_review', { campaign_id: id, kick: kick === undefined ? true : kick }).catch(function () { return null; });
    if (d && d.ok) RV[id] = d;
    return d;
  }

  // ── One card ─────────────────────────────────────────────────────────────
  function sigHtml(s) {
    if (!s) return '';
    var check = s.check_yourself || (!s.check_line && (s.listing || s.checked === 'blocked'));
    return '<div class="bb-sig"><div class="bb-meta"><span class="bb-k">' + e(s.label || 'Signal') + '</span>' + (s.date_label ? '<span>' + e(s.date_label) + '</span>' : '') +
      (s.grade ? '<span class="bb-g ' + e(s.grade) + '"><i></i>' + e(GL[s.grade] || s.grade) + '</span>' : '') + (s.by === 'rep' ? '<span>Yours</span>' : '') + (s.age_line ? '<span>' + e(s.age_line) + '</span>' : '') + (s.carried_line ? '<span>' + e(s.carried_line) + '</span>' : '') + '</div>' +
      '<div class="bb-fact">' + e(s.fact) + '</div>' + (s.why ? '<div class="bb-why"><b>Why it matters:</b> ' + e(s.why) + '</div>' : '') +
      '<div class="bb-src">' + (s.url ? '<a href="' + e(s.url) + '" target="_blank" rel="noopener">' + e(s.host || 'Source') + ' ' + IC.link + '</a>' : '') +
      (s.board === 'own' && s.type === 'hiring' ? '<small class="bb-from">Their own job board</small>' : '') + (check ? '<span class="bb-chk" title="' + e(s.check_line || '') + '">Check it yourself</span>' : s.check_line ? '<span class="bb-ok">' + e(s.check_line) + '</span>' : '') + '</div>' +
      (s.also && s.also.length ? '<div class="bb-also">Also hiring: ' + s.also.map(function (x) { return '<a href="' + e(x.url) + '" target="_blank" rel="noopener" style="color:inherit">' + e(String(x.fact || '').replace(/^.*? is hiring (an? )?/i, '')) + '</a>' + (x.board === 'listing' ? ' (listing site)' : ''); }).join(', ') + '</div>' : '') + '</div>';
  }
  function personHtml(card, p, can) {
    var em = p.email, b = p.built || {};
    var emH = em && em.status !== 'cancelled' ? '<div class="bb-em"><div class="s">' + e(em.subject) + (em.status === 'pending' && em.send_at ? ' <span>· sends ' + e(new Date(em.send_at).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' })) + '</span>' : em.status === 'sent' ? ' <span>· sent</span>' : '') + '</div>' + String(em.body || '').replace(/<(?!\/?(br|b|i|em|strong|p)\b)[^>]*>/gi, '') + '</div>' : '';
    var builtH = em && b && (b.fact || b.person) ? '<div class="bb-built"><b>Built on</b> ' + [b.fact ? e(b.label || 'Signal') + ': ' + e(b.fact) : '', b.person ? e(b.person.label) + ': ' + e(b.person.fact) : ''].filter(Boolean).join(' <b>+</b> ') +
      (b.because ? '<br><b>Mentioning this because</b> ' + e(b.because) : '') + '</div>' : '';
    var noteH = p.note && p.note.text ? '<div class="bb-note"><b>Invite note:</b> ' + e(p.note.text) + '</div>' : '';
    var holdH = p.hold ? '<div class="bb-hold">' + e(p.hold.why) + '</div>' : !em && card.status === 'waiting' ? '' : '';
    return '<div class="bb-p" data-bbp="' + e(p.contact_id) + '"><div class="bb-ph"><b>' + e(p.name) + '</b><small>' + e(p.title) + '</small></div>' +
      '<div class="bb-pick">' + (p.signal ? '<span class="bb-k p">' + e(p.signal.label) + '</span> ' + e(String(p.why || '').replace(/^[^:]{3,40}:\s*/, '')) : e(p.why)) + '</div>' +
      (p.source_line ? '<div class="bb-from">' + IC.person + ' ' + e(p.source_line) + '</div>' : '') + holdH + emH + builtH + noteH + '</div>';
  }
  function cardHtml(id, c, can) {
    var st = { ready: 'Ready for you', checking: 'Being checked', approved: 'Approved', waiting: 'Waiting', sent: 'Sent' }[c.status] || c.status;
    var acts = '';
    if (can && c.status === 'ready') acts = '<div class="bb-act"><button type="button" class="go" data-bbd="approve">' + IC.ok + ' Approve</button><button type="button" data-bbd="fix">' + IC.fix + ' Fix</button><button type="button" class="n" data-bbd="not">' + IC.no + ' Not this one</button></div>';
    else if (can && c.status === 'approved' && c.undo_until) acts = '<div class="bb-act"><span class="bb-done">' + IC.ok + ' Approved. The emails are queued.</span><button type="button" class="sm" data-bbd="undo">' + IC.undo + ' Undo <span data-bbu="' + e(c.undo_until) + '">' + until(c.undo_until) + '</span></button></div>';
    var waitH = c.wait ? '<div class="bb-wait" style="margin-top:10px">' + IC.clock + '<span>' + e(c.wait) + '</span>' + (c.wait_kind === 'signal' && can ? '<button type="button" class="bb-btn" style="padding:4px 9px;font-size:12px" data-bbsig>Add my own signal</button>' : '') + '</div>' : '';
    var order = (c.first_line || c.next) ? '<div class="bb-order">' + (c.first_line ? '<span><b>' + e(c.first_line) + '</b></span>' : '') + (c.next ? '<span>' + e(c.next.line) + '</span>' : '') + '</div>' : '';
    return '<div class="bb-card ' + e(c.status) + '" data-bba="' + e(c.account_id) + '" data-bbi="' + e(id) + '"><div class="bb-ch"><h4>' + e(c.account) + '</h4>' + (c.domain ? '<small>' + e(c.domain) + '</small>' : '') + '<span class="bb-st ' + e(c.status) + '">' + e(st) + '</span></div>' +
      sigHtml(c.signal) + (c.people.length ? '<div class="bb-pp">' + c.people.map(function (p) { return personHtml(c, p, can); }).join('') + '</div>' : '') + order + waitH + acts + '<div data-bbfx></div></div>';
  }
  // A waiting card is one line: what it waits for.
  function rowHtml(id, c, can) {
    return '<div class="bb-row" data-bba="' + e(c.account_id) + '" data-bbi="' + e(id) + '"><div class="t"><b>' + e(c.account) + '</b>' + (c.signal ? '<span class="bb-k">' + e(c.signal.label) + '</span>' : '') + '<span class="bb-st ' + e(c.status) + '">' + e(c.status === 'sent' ? 'Sent' : c.status === 'checking' ? 'Being checked' : 'Waiting') + '</span></div>' +
      (c.wait ? '<div class="bb-wait">' + IC.clock + '<span>' + e(c.wait) + '</span>' + (c.wait_kind === 'signal' && can ? '<button type="button" class="bb-btn" style="padding:4px 9px;font-size:12px" data-bbsig>Add my own signal</button>' : '') + '</div>' : c.first_line ? '<div class="bb-order"><span>' + e(c.first_line) + '</span></div>' : '') + '</div>';
  }
  function render(id) {
    var d = RV[id], dw = document.getElementById('bbDw'); if (!dw) return;
    var body = dw.querySelector('.bb-body'); if (!body) return;
    if (!d || !d.ok) { body.innerHTML = '<div class="bb-empty">' + e((d && d.error) || 'Could not load Review just now.') + '</div>'; return; }
    if (!d.on) { body.innerHTML = '<div class="bb-empty">' + e(d.note || 'Review is not switched on for this SAMpaign yet.') + '</div>'; return; }
    var can = d.can_edit !== false, cs = d.cards || [], k = d.counts || {};
    var grp = function (s) { return cs.filter(function (c) { return c.status === s; }); };
    var ready = grp('ready'), appr = grp('approved'), chk = grp('checking'), wait = grp('waiting'), sent = grp('sent');
    var top = '<div class="bb-top"><div><h3>Review</h3><div class="bb-hl" data-bbh>' + e(d.header) + '</div></div><div class="bb-cnt">' +
      (k.ready ? '<span class="r">' + k.ready + ' ready</span>' : '') + (k.approved ? '<span class="a">' + k.approved + ' approved</span>' : '') + (k.waiting ? '<span>' + k.waiting + ' waiting</span>' : '') + (k.sent ? '<span>' + k.sent + ' sent</span>' : '') + '</div></div>';
    var html = top;
    if (!ready.length && !appr.length) html += '<div class="bb-empty">' + (chk.length ? 'Samora checks your first cards before you see them. You will find them here once they pass.' : 'Nothing to approve right now. SAM keeps working and brings each account here when it is ready.') + '</div>';
    if (ready.length) html += '<div class="bb-sec">Ready for you (' + ready.length + ')</div>' + ready.map(function (c) { return cardHtml(id, c, can); }).join('');
    if (appr.length) html += '<div class="bb-sec">Approved (' + appr.length + ')</div>' + appr.map(function (c) { return c.undo_until ? cardHtml(id, c, can) : rowHtml(id, Object.assign({}, c, { wait: c.first_line ? c.first_line + '. Queued in your send times.' : 'Queued in your send times.' }), can); }).join('');
    if (chk.length && ready.length) html += '<div class="bb-sec">Being checked (' + chk.length + ')</div>' + chk.map(function (c) { return rowHtml(id, c, can); }).join('');
    if (wait.length) html += '<div class="bb-sec">Waiting (' + wait.length + ')</div>' + wait.map(function (c) { return rowHtml(id, c, can); }).join('');
    if (sent.length) html += '<div class="bb-sec">Sent (' + sent.length + ')</div>' + sent.map(function (c) { return rowHtml(id, c, can); }).join('');
    body.innerHTML = html;
  }
  // The Undo clock ticks; when it runs out the card settles.
  setInterval(function () {
    var els = document.querySelectorAll('[data-bbu]'); if (!els.length) return;
    var gone = false;
    els.forEach(function (x) { var t = x.getAttribute('data-bbu'); if (Date.parse(t) <= Date.now()) gone = true; else x.textContent = until(t); });
    if (gone) { var dw = document.getElementById('bbDw'); var id = dw && dw._bbId; if (id) load(id, false).then(function () { render(id); }); }
  }, 1000);

  window.bbReview = async function (id) {
    var dw = drawer('bbDw', 'Review', '<div class="bb-body"><div class="bb-empty">Loading Review…</div></div>');
    dw._bbId = id;
    await load(id, true);
    render(id);
    // SAM keeps working while Review is open: look again every 20 seconds.
    clearInterval(ST[id]); ST[id] = setInterval(function () {
      if (!document.getElementById('bbDw')) { clearInterval(ST[id]); return; }
      if (document.querySelector('#bbDw [data-bbfx] .bb-fx')) return;
      load(id, false).then(function () { render(id); repaint(id); });
    }, 20000);
  };

  // ── Fix one thing ────────────────────────────────────────────────────────
  function fixHtml(c, kind) {
    var tabs = '<div class="bb-tabs">' + [['person', 'Another person'], ['signal', 'Another signal'], ['words', 'The words']].map(function (t) { return '<button type="button" data-bbk="' + t[0] + '"' + (t[0] === kind ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>';
    var inner = '';
    if (kind === 'person') {
      inner = c.also.length ? '<div class="bb-wc">Swap</div><select class="bb-in" data-bbout>' + c.people.map(function (p) { return '<option value="' + e(p.contact_id) + '">' + e(p.name) + '</option>'; }).join('') + '</select><div class="bb-wc">for</div>' +
        c.also.map(function (p, i) { return '<label class="bb-opt"><input type="radio" name="bbin" value="' + e(p.contact_id) + '"' + (i ? '' : ' checked') + '><span>' + e(p.name) + '<small>' + e(p.title) + '</small></span></label>'; }).join('') +
        '<div class="bb-act"><button type="button" class="go" data-bbsave="person">Use this person</button><button type="button" class="sm" data-bbclose>Cancel</button></div>' : '<div class="bb-wc">Nobody else at ' + e(c.account) + ' yet. SAM is finding more people.</div>';
    } else if (kind === 'signal') {
      inner = c.other_signals.length ? c.other_signals.map(function (s, i) { return '<label class="bb-opt"><input type="radio" name="bbsig" value="' + e(s.id) + '"' + (i ? '' : ' checked') + '><span>' + e(s.fact) + '<small>' + e(s.label) + (s.date_label ? ', ' + e(s.date_label) : '') + (s.grade ? ', ' + e(GL[s.grade] || s.grade) : '') + '</small></span></label>'; }).join('') +
        '<div class="bb-act"><button type="button" class="go" data-bbsave="signal">Write from this one</button><button type="button" class="sm" data-bbclose>Cancel</button></div>' : '<div class="bb-wc">No other signal at ' + e(c.account) + ' yet. <button type="button" class="bb-btn" style="padding:4px 9px;font-size:12px" data-bbsig>Add my own signal</button></div>';
    } else {
      var p0 = c.people.filter(function (p) { return p.email; });
      inner = p0.length ? '<select class="bb-in" data-bbwho>' + p0.map(function (p) { return '<option value="' + e(p.contact_id) + '">' + e(p.name) + '</option>'; }).join('') + '</select><div data-bbed></div>' +
        '<input class="bb-in" data-bbwhy placeholder="Why the change, so SAM learns it (optional)" aria-label="Why the change">' +
        '<div class="bb-act"><button type="button" class="go" data-bbsave="words">Save the words</button><button type="button" class="sm" data-bbclose>Cancel</button></div>' : '<div class="bb-wc">No email to change yet.</div>';
    }
    return '<div class="bb-fx"><h5>Fix one thing. SAM redoes the rest.</h5>' + tabs + inner + '</div>';
  }
  function editor(box, c) {
    var sel = box.querySelector('[data-bbwho]'), ed = box.querySelector('[data-bbed]'); if (!sel || !ed) return;
    var p = c.people.find(function (x) { return x.contact_id === sel.value; }); if (!p || !p.email) return;
    var sp = splitBody(p.email.body); ed._tail = sp.tail;
    ed.innerHTML = '<input class="bb-in" data-bbsub value="' + e(p.email.subject) + '" aria-label="Subject" style="margin-bottom:8px"><textarea class="bb-in" data-bbbody aria-label="Email">' + e(sp.text) + '</textarea><div class="bb-wc" data-bbwc></div>';
    var ta = ed.querySelector('[data-bbbody]'), wc = ed.querySelector('[data-bbwc]');
    var upd = function () { var n = words(joinBody(ta.value, ed._tail)); wc.textContent = n + ' words, 50 to 80 is the aim'; wc.className = 'bb-wc' + (n < 50 || n > 80 ? ' bad' : ''); };
    ta.oninput = upd; upd();
  }
  function cardOf(id, aid) { return ((RV[id] || {}).cards || []).find(function (c) { return c.account_id === aid; }); }
  function repaint(id) { try { if (typeof window._spRenderHeader === 'function') window._spRenderHeader(id); } catch (_e) {} }

  async function decide(id, aid, body, btn) {
    if (btn) btn.disabled = true;
    var x = await call('bb_decide', Object.assign({ campaign_id: id, account_id: aid }, body)).catch(function () { return null; });
    if (!x || !x.ok) { if (btn) btn.disabled = false; toast((x && x.error) || 'Could not save it.', true); return null; }
    toast(x.note || 'Saved.');
    await load(id, body.decision === 'fix' || body.decision === 'not' ? true : false); render(id); repaint(id);
    return x;
  }

  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('#bbDw [data-bbd],#bbDw [data-bbk],#bbDw [data-bbsave],#bbDw [data-bbclose],#bbDw [data-bbsig]');
    if (!b) return;
    var box = b.closest('[data-bba]'); if (!box) return;
    var id = box.getAttribute('data-bbi'), aid = box.getAttribute('data-bba'), c = cardOf(id, aid); if (!c) return;
    var fx = box.querySelector('[data-bbfx]');
    if (b.hasAttribute('data-bbsig')) { var dw = document.getElementById('bbDw'); if (dw) dw.remove(); if (window.azSignals) azSignals(id, aid); return; }
    if (b.hasAttribute('data-bbclose')) { if (fx) fx.innerHTML = ''; box.querySelector('.bb-act').style.display = ''; return; }
    if (b.hasAttribute('data-bbk')) { fx.innerHTML = fixHtml(c, b.getAttribute('data-bbk')); bindFix(fx, c); return; }
    if (b.hasAttribute('data-bbsave')) {
      var k = b.getAttribute('data-bbsave'), fix = { kind: k };
      if (k === 'person') { fix.out = (fx.querySelector('[data-bbout]') || {}).value; fix.in = ((fx.querySelector('input[name="bbin"]:checked') || {}).value) || ''; if (!fix.in) { toast('Pick who to write to instead.', true); return; } }
      if (k === 'signal') { fix.signal_id = ((fx.querySelector('input[name="bbsig"]:checked') || {}).value) || ''; if (!fix.signal_id) { toast('Pick a signal.', true); return; } }
      if (k === 'words') {
        var ed = fx.querySelector('[data-bbed]'), ta = fx.querySelector('[data-bbbody]');
        fix.contact_id = (fx.querySelector('[data-bbwho]') || {}).value; fix.subject = (fx.querySelector('[data-bbsub]') || {}).value || '';
        if (!ta || ta.value.trim().length < 20) { toast('Write the email first.', true); return; }
        fix.body = joinBody(ta.value, ed._tail); fix.reason = ((fx.querySelector('[data-bbwhy]') || {}).value || '').trim();
      }
      await decide(id, aid, { decision: 'fix', fix: fix }, b); return;
    }
    var v = b.getAttribute('data-bbd');
    if (v === 'approve' || v === 'undo') { await decide(id, aid, { decision: v }, b); return; }
    if (v === 'fix') { box.querySelector('.bb-act').style.display = 'none'; fx.innerHTML = fixHtml(c, 'words'); bindFix(fx, c); return; }
    if (v === 'not') {
      box.querySelector('.bb-act').style.display = 'none';
      fx.innerHTML = '<div class="bb-fx"><h5>Not this one, because…</h5><input class="bb-in" data-bbnot placeholder="For example: they are a customer already, or never open from a leadership change" aria-label="Why not"><div class="bb-wc">SAM turns your reason into a rule it keeps.</div>' +
        '<div class="bb-act"><button type="button" class="n" data-bbd="not2">' + IC.no + ' Not this one</button><button type="button" class="sm" data-bbclose>Cancel</button></div></div>';
      var inp = fx.querySelector('[data-bbnot]'); inp.focus(); inp.onkeydown = function (k2) { if (k2.key === 'Enter') { k2.preventDefault(); fx.querySelector('[data-bbd="not2"]').click(); } };
      return;
    }
    if (v === 'not2') {
      var r = (fx.querySelector('[data-bbnot]') || {}).value || '';
      if (r.trim().length < 3) { toast('Say why, in a few words.', true); return; }
      await decide(id, aid, { decision: 'not', reason: r.trim() }, b);
    }
  });
  function bindFix(fx, c) { editor(fx, c); var s = fx.querySelector('[data-bbwho]'); if (s) s.onchange = function () { editor(fx, c); }; }

  // From the Chrome panel: /?review=<SAMpaign> opens Review once the app is signed in.
  (function deepLink() {
    var id = null; try { id = new URLSearchParams(location.search).get('review'); } catch (_e) { id = null; }
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return;
    var n = 0, t = setInterval(function () {
      n++;
      var signed = false; try { signed = typeof currentUser !== 'undefined' && !!currentUser && typeof _sampEdge === 'function'; } catch (_e) { signed = false; }
      if (signed) { clearInterval(t); try { history.replaceState(null, '', location.pathname); } catch (_e) {} window.bbReview(id); }
      else if (n > 60) clearInterval(t);
    }, 500);
  })();

  // ── Header chip and the launch plan step ─────────────────────────────────
  var HL = {};
  function loadHl(id) { if (HL['_l' + id]) return; HL['_l' + id] = 1; load(id, true).then(function (d) { if (d && d.ok && d.on) { HL[id] = d; repaint(id); } }).catch(function () {}); }
  if (typeof window._spRenderHeader === 'function' && !window._spRenderHeader._bb) {
    var origH = window._spRenderHeader;
    window._spRenderHeader = function (id) {
      var r = origH.apply(this, arguments);
      try {
        var el = document.getElementById('sampHeader_' + id); if (!el) return r;
        var o = (window._sampOv || {})[id]; if (!(o && o.ok && o.campaign) || o.campaign.archived) return r;
        loadHl(id);
        var d = RV[id] || HL[id]; if (!d || !d.on) return r;
        // One review replaces the signals chip.
        var az = el.querySelector('.az-chip'); if (az) az.remove();
        var old = el.querySelector('.bb-chip'); if (old) old.remove();
        var b = document.createElement('button'); b.type = 'button'; b.className = 'aw-go bb-chip ' + ((d.counts || {}).ready ? 'amber' : 'green');
        b.innerHTML = IC.review + ' ' + e(d.header);
        b.onclick = function () { bbReview(id); };
        var line = el.querySelector('.ay-line') || el.querySelector('.aw-line');
        if (line) line.insertBefore(b, line.firstChild); else el.appendChild(b);
      } catch (_e) {}
      return r;
    };
    window._spRenderHeader._bb = true;
  }
  if (typeof window._spGuideSteps === 'function' && !window._spGuideSteps._bb) {
    var origS = window._spGuideSteps;
    window._spGuideSteps = function (id, o) {
      var st = origS.apply(this, arguments);
      try {
        var d = RV[id] || HL[id]; if (!d || !d.on) { loadHl(id); return st; }
        var k = d.counts || {};
        var step = { key: 'review', title: 'Review', done: !k.ready && !!(k.approved || k.sent),
          text: d.header + '. SAM researches, picks who goes first and writes; you approve each account in one step.',
          acts: [[k.ready ? 'gold' : 'ghost', k.ready ? 'Open Review' : 'See Review', 'bbReview(\'' + id + '\')']] };
        // Review takes the place of the signals and first-five steps.
        st = st.filter(function (s) { return s.key !== 'signals' && s.key !== 'calibrate'; });
        var i = st.findIndex(function (s) { return s.key === 'write'; });
        st.splice(i >= 0 ? i : st.length, 0, step);
        st.forEach(function (s) { if (s.key === 'write') { s.text = 'SAM writes each account\'s first emails by itself. They go out once you approve them in Review.'; s.acts = []; } });
      } catch (_e) {}
      return st;
    };
    window._spGuideSteps._bb = true;
  }
  if (typeof window._tdsAct === 'function' && !window._tdsAct._bb) {
    var baseAct = window._tdsAct;
    window._tdsAct = _tdsAct = function (t, c) {
      var a = (t && t.act) || {};
      if (a.type === 'sampaign' && (a.bb === 'review' || (a.az === 'signals' && (RV[c.id] || HL[c.id] || {}).on))) return '<button class="tds-a" type="button" onclick="bbReview(\'' + e(c.id) + '\')">Open Review</button>';
      return baseAct(t, c);
    };
    window._tdsAct._bb = true;
  }
})();
