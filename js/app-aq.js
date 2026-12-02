// Drop AQ (2 Dec 2026): hand a hot lead to the customer's own team in one
// click (a card with the person, why now, both channels, the conversation and
// when to call), or ask that team a question and keep going. SAM answers the
// common replies from the customer's playbook.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  var I = function (d) { return '<svg class="aq-i" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    hand: I('<path d="M4 13.5l4.5 4.5c1 1 2.4 1.5 3.8 1.5H16a4 4 0 004-4v-4.5a1.5 1.5 0 00-3 0V9a1.5 1.5 0 00-3 0V7.5a1.5 1.5 0 00-3 0V12L8.6 9.6a1.6 1.6 0 00-2.3 2.2z"/>'),
    ask: I('<path d="M4.5 19.5l1.2-3.6A8 8 0 1112 20a8 8 0 01-4-1.1z"/><path d="M10 9.5a2 2 0 113 1.7c-.6.4-1 .8-1 1.5M12 15.5v.2"/>'),
    chat: I('<path d="M4.5 19.5l1.2-3.6A8 8 0 1112 20a8 8 0 01-4-1.1z"/>'), tick: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), book: I('<path d="M5 4.5h11a3 3 0 013 3v12H8a3 3 0 01-3-3z"/><path d="M5 16.5a3 3 0 013-3h11"/>')
  };
  (function css() {
    if (document.getElementById('aqCss')) return;
    var st = document.createElement('style'); st.id = 'aqCss';
    st.textContent = [
      '.aq-i{flex:none}',
      '.aq-chip{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:650;padding:2px 8px;border-radius:99px;background:rgba(122,36,84,.12);color:#7A2454}',
      '.aq-dw{position:fixed;inset:0;z-index:9750;background:rgba(20,12,8,.45);display:flex;align-items:center;justify-content:center;padding:16px}',
      '.aq-sh{width:min(640px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:var(--surface);color:var(--text);border-radius:18px;border:1px solid var(--border);box-shadow:0 24px 60px rgba(0,0,0,.28)}',
      '.aq-sh header{padding:16px 18px 12px;border-bottom:1px solid var(--border);background:linear-gradient(150deg,rgba(184,134,11,.10),rgba(122,36,84,.06))}',
      '.aq-sh h3{margin:0;font-size:16px}.aq-sh header p{margin:4px 0 0;font-size:12.5px;color:var(--text3)}',
      '.aq-sb{padding:14px 18px;overflow:auto;display:grid;gap:12px}',
      '.aq-why{display:flex;flex-wrap:wrap;gap:6px}.aq-why span{font-size:12px;padding:3px 10px;border-radius:99px;background:rgba(184,134,11,.12);color:var(--c-accent-text,#8A6408);font-weight:600}',
      '.aq-to{font-size:12.5px;color:var(--text2)}.aq-to b{color:var(--text)}',
      '.aq-card{border-radius:14px;border:1px solid var(--border);background:#FFFDF8;color:#2A1B12;max-height:340px;overflow:auto;padding:10px}',
      '.aq-f label{display:block;font-size:12px;font-weight:650;color:var(--text2);margin-bottom:4px}',
      '.aq-f textarea{width:100%;box-sizing:border-box;min-height:58px;resize:vertical;font:inherit;font-size:14px;line-height:1.5;padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg,var(--surface2));color:var(--text)}',
      '.aq-f textarea:focus{outline:2px solid var(--c-accent,#B8860B);outline-offset:1px}',
      '.aq-sf{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:12px 18px 16px;border-top:1px solid var(--border)}.aq-sf .sp{flex:1}',
      '.aq-wa{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:650;color:var(--c-accent-text,#8A6408);text-decoration:none}',
      '.aq-done{display:grid;gap:10px;text-align:center;padding:10px 0}.aq-done b{font-size:15px}',
      '.aq-hint{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 0;padding:10px 12px;border-radius:12px;background:rgba(122,36,84,.07);font-size:12.5px;color:var(--text2)}',
      '.aq-hint b{color:var(--text)}.aq-hint .sp{flex:1}',
      '.aq-hint button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-weight:650;color:var(--c-accent-text,#8A6408);padding:4px 8px;border-radius:8px}.aq-hint button:hover{background:rgba(184,134,11,.12)}',
      '.aq-pb{display:inline-flex;align-items:center;gap:4px;margin-left:6px}',
      '.aq-rule{margin-top:8px;font-size:12.5px;color:#7A2454}',
      '@media (max-width:640px){.aq-dw{align-items:flex-end;padding:0}.aq-sh{border-radius:18px 18px 0 0;max-height:94vh}}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  var INFO = {};
  async function info(cid) {
    if (INFO[cid] && INFO[cid].ok) return INFO[cid];
    var d = await call('handover_info', { campaign_id: cid });
    if (d && d.ok) { INFO[cid] = d; return d; }
    return null;
  }
  window.aqInfo = info;

  // ── Replies: a button to hand over, or when it was ────────────────────────
  if (typeof window._spPersonRow === 'function' && !window._spPersonRow._aq) {
    var origRow = window._spPersonRow;
    window._spPersonRow = function (id, o, p) {
      var h = origRow.apply(this, arguments);
      try {
        var inf = INFO[id];
        if (!inf) { if (!INFO['_l' + id]) { INFO['_l' + id] = 1; info(id).then(function (d) { if (d && d.configured) { try { setSampTab(id, window._sampTab); } catch (_e) {} } }); } return h; }
        if (!inf.configured || !o || !o.campaign || !o.campaign.is_owner || !p) return h;
        var add = '';
        if (p.handed && p.handed.mode === 'handover') add = '<span class="aq-chip">' + IC.hand + ' Handed to ' + e(inf.label) + (p.handed.at ? ' ' + e(new Date(p.handed.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })) : '') + (p.handed.auto ? ' by SAM' : '') + '</span>';
        else if (p.status === 'replied' && p.reply_type !== 'not_interested' && p.reply_type !== 'bounce') add = '<button class="g-btn sp-sm' + (p.reply_type === 'interested' ? ' sp-gold' : '') + '" type="button" onclick="aqOpen(\'' + e(id) + '\',\'' + e(p.contact_id) + '\')">Hand to ' + e(inf.label) + '</button>';
        if (!add) return h;
        var i = h.indexOf('<div class="sp-pa">');
        return i >= 0 ? h.slice(0, i + 19) + add + h.slice(i + 19) : h.replace(/<\/div><\/div>$/, '<div class="sp-pa">' + add + '</div></div></div>');
      } catch (_e) { return h; }
    };
    window._spPersonRow._aq = true;
  }

  // ── The handover sheet ────────────────────────────────────────────────────
  function close() { var d = document.getElementById('aqDw'); if (d) d.remove(); document.removeEventListener('keydown', esc); }
  function esc(ev) { if (ev.key === 'Escape') close(); }
  window.aqClose = close;
  function sheet(inner) {
    close();
    var dw = document.createElement('div'); dw.className = 'aq-dw'; dw.id = 'aqDw';
    dw.innerHTML = '<div class="aq-sh" role="dialog" aria-modal="true" aria-labelledby="aqT">' + inner + '</div>';
    dw.addEventListener('click', function (ev) { if (ev.target === dw) close(); });
    document.body.appendChild(dw); document.addEventListener('keydown', esc);
    return dw;
  }
  var S = null;
  window.aqOpen = async function (campId, contactId, opts) {
    opts = opts || {};
    S = { camp: campId, contact: contactId, ping: !!opts.ping };
    sheet('<header><h3 id="aqT">Hand over</h3><p>Getting the card ready…</p></header><div class="aq-sb"><div class="aq-to">SAM is putting together who they are, why now, the conversation and when to call.</div></div>');
    var d = await call('handover_preview', { contact_id: contactId });
    if (!S || S.contact !== contactId) return;
    if (!d.ok) { sheet('<header><h3 id="aqT">Hand over</h3><p>' + e(d.error || 'Could not prepare it.') + '</p></header><div class="aq-sf"><span class="sp"></span><button class="g-btn" type="button" onclick="aqClose()">Close</button></div>'); return; }
    S.d = d;
    var lab = e(d.label);
    sheet('<header><h3 id="aqT">' + (S.ping ? 'Ask ' + lab + ' about this' : 'Hand to ' + lab) + '</h3><p>' + (S.ping ? 'The card goes to ' + lab + '\'s team with your question. Outreach carries on.' : 'The card goes to ' + lab + '\'s team now, and SAM stops all outreach to this person.') + '</p></header>' +
      '<div class="aq-sb">' +
      '<div class="aq-why">' + (d.reasons || []).map(function (r) { return '<span>' + e(r) + '</span>'; }).join('') + '</div>' +
      '<div class="aq-to">To <b>' + e((d.to || []).join(', ')) + '</b>, a copy to you. Their answer comes back to you.</div>' +
      '<div class="aq-f"><label for="aqNote">' + (S.ping ? 'Your question' : 'A note for ' + lab + ' (optional)') + '</label><textarea id="aqNote" placeholder="' + (S.ping ? 'For example: do we support their carrier feed?' : 'For example: she runs integrations for 40 employers') + '"></textarea></div>' +
      '<div><div class="aq-f"><label>The card</label></div><div class="aq-card" id="aqCard"></div></div>' +
      '</div><div class="aq-sf">' + (d.wa ? '<a class="aq-wa" href="' + e(d.wa) + '" target="_blank" rel="noopener">' + IC.chat + ' Also on WhatsApp</a>' : '') + '<span class="sp"></span>' +
      '<button class="g-btn" type="button" onclick="aqClose()">Cancel</button>' +
      (S.ping ? '' : '<button class="g-btn" type="button" id="aqPing" onclick="aqSend(true)" title="Send the card as a question; outreach carries on">' + IC.ask + ' Ask only</button>') +
      '<button class="g-btn sp-gold" type="button" id="aqGo" onclick="aqSend(' + (S.ping ? 'true' : 'false') + ')">' + (S.ping ? IC.ask + ' Send the question' : IC.hand + ' Send to ' + lab) + '</button></div>');
    var c = document.getElementById('aqCard'); if (c) c.innerHTML = d.html || '';
    var n = document.getElementById('aqNote'); if (n) n.focus();
  };
  window.aqSend = async function (ping) {
    if (!S || !S.d) return;
    var note = (document.getElementById('aqNote') || {}).value || '';
    if (ping && !note.trim()) { toast('Write the question for ' + S.d.label + '.', true); return; }
    ['aqGo', 'aqPing'].forEach(function (k) { var b = document.getElementById(k); if (b) b.disabled = true; });
    var d = await call('handover_lead', { contact_id: S.contact, send: true, note: note, mode: ping ? 'ping' : 'handover' });
    if (!d.ok) { ['aqGo', 'aqPing'].forEach(function (k) { var b = document.getElementById(k); if (b) b.disabled = false; }); toast(d.error || 'It did not go.', true); return; }
    var wa = d.wa;
    sheet('<header><h3 id="aqT">' + (ping ? 'Asked' : 'Handed over') + '</h3><p>' + e(d.note || '') + '</p></header><div class="aq-sb"><div class="aq-done">' + IC.tick + '<b>' + (ping ? 'The question is with ' : 'The card is with ') + e(S.d.label) + '.</b><span class="aq-to">Sent to ' + e((d.sent_to || []).join(', ')) + '.</span>' +
      (wa ? '<a class="aq-wa" style="justify-content:center" href="' + e(wa) + '" target="_blank" rel="noopener">' + IC.chat + ' Send it on WhatsApp too</a>' : '') + '</div></div><div class="aq-sf"><span class="sp"></span><button class="g-btn sp-gold" type="button" onclick="aqClose()">Done</button></div>');
    try { if (INFO[S.camp]) INFO[S.camp].ok = false; } catch (_e) {}
    try { _sampRefreshOpen(); } catch (_e) {}
  };

  // ── The reply sheet: the playbook SAM used, and a handover when it is hot ─
  if (typeof window._g27Render === 'function' && !window._g27Render._aq) {
    var origR = window._g27Render;
    window._g27Render = function () {
      var r = origR.apply(this, arguments);
      try {
        var R = window._g27, d = R && R.d; if (!d) return r;
        var lbl = document.querySelector('#g27B .g27-lbl');
        if (lbl && d.playbook && d.playbook.used && !lbl.querySelector('.aq-pb')) lbl.insertAdjacentHTML('beforeend', '<span class="g27-kind aq-pb" title="SAM followed the playbook for this kind of reply">' + IC.book + ' Playbook: ' + e(String(d.playbook.label || '').toLowerCase()) + '</span>');
        var ed = document.getElementById('g27Ed');
        if (ed && d.rule_hits && d.rule_hits.length && !document.getElementById('aqRule')) ed.insertAdjacentHTML('afterend', '<div class="aq-rule" id="aqRule">' + e(d.rule_hits[0].replace(/^breaks/, 'This breaks')) + '. Change it before you send.</div>');
        var p = typeof _g27Who === 'function' ? _g27Who() : null;
        if (ed && p && d.handover && R.campaign && R.campaign.id && !document.getElementById('aqHint')) {
          var h = d.handover, lab = e(h.label);
          ed.parentNode.insertAdjacentHTML('beforeend', '<div class="aq-hint" id="aqHint"><span><b>' + (h.level === 'handover' ? 'Hot lead.' : 'Worth a look.') + '</b> ' + e((h.reasons || []).join('. ')) + '</span><span class="sp"></span>' +
            (h.ping ? '<button type="button" onclick="aqOpen(\'' + e(R.campaign.id) + '\',\'' + e(p.id) + '\',{ping:true})">' + IC.ask + ' Ask ' + lab + '</button>' : '') +
            '<button type="button" onclick="aqOpen(\'' + e(R.campaign.id) + '\',\'' + e(p.id) + '\')">' + IC.hand + ' Hand to ' + lab + '</button></div>');
        }
      } catch (_e) {}
      return r;
    };
    window._g27Render._aq = true;
  }
})();
