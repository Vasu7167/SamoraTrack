// Drop BA (10 Dec 2026): person signals that are real.
// What each person posted on the company's topics, with the profile read
// reported honestly. Shown in Signals under each account and in Committees
// under each person, with the same three actions as account signals:
// Genuine, Not genuine (with a reason) and Add my own. Committees also show
// what SAM read and, when SAM doubts someone, why.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  var IC = {
    ok: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    no: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/></svg>',
    read: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h6a2 2 0 012 2V19a1.5 1.5 0 00-1.5-1.5H4zM20 5.5h-6a2 2 0 00-2 2V19a1.5 1.5 0 011.5-1.5H20z"/></svg>',
    doubt: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.1M12 16.8v.2"/></svg>',
    tie: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7H6a4 4 0 000 8h3M15 7h3a4 4 0 010 8h-3M8.5 11h7"/></svg>'
  };
  (function css() {
    if (document.getElementById('baCss')) return;
    var st = document.createElement('style'); st.id = 'baCss';
    st.textContent =
      '.ba-ppl{margin-top:12px;padding-top:10px;border-top:1px dashed rgba(122,36,84,.3)}.ba-ppl>h5{margin:0 0 4px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#7A2454}' +
      '.ba-off{font-size:12px;color:var(--text2);margin:2px 0 8px}' +
      '.ba-pp{padding:8px 0;border-top:1px solid var(--border)}.ba-pp:first-of-type{border-top:0}.ba-ph{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;font-size:13px}.ba-ph b{font-weight:700}.ba-ph small{color:var(--text2);font-size:12px}' +
      '.ba-rl{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--text2)}.ba-rl.thin{color:#8A6408}' +
      '.ba-ps{display:grid;grid-template-columns:1fr;gap:4px;margin:7px 0 0 0;padding:9px 11px;border-radius:12px;border:1px solid var(--border);background:rgba(122,36,84,.025)}.ba-ps.not{opacity:.55}' +
      '.ba-pm{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11.5px;color:var(--text2)}.ba-k{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:#fff;background:#7A2454;padding:2px 7px;border-radius:6px}' +
      '.ba-t{font-size:13px;line-height:1.45;color:var(--text)}.ba-l{display:inline-flex;align-items:center;gap:4px;color:#7A2454;font-weight:650;text-decoration:none;font-size:12px}.ba-l:hover{text-decoration:underline}' +
      '.ba-same{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:#8A6408;background:rgba(200,150,30,.12);padding:2px 8px;border-radius:99px}' +
      '.ba-v{margin-left:auto;display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:750;padding:2px 8px;border-radius:99px}.ba-v.genuine{background:rgba(46,125,79,.12);color:#2E7D4F}.ba-v.not{background:rgba(192,80,77,.12);color:#A33A3A}.ba-v.rep{background:rgba(122,36,84,.1);color:#7A2454}' +
      '.ba-act{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:2px}.ba-act button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:4px 9px;border-radius:9px;border:1px solid var(--border);color:var(--text)}' +
      '.ba-act button.g{border-color:rgba(46,125,79,.45);color:#2E7D4F}.ba-act button.n{color:#A33A3A}.ba-act button:focus-visible{outline:2px solid #B8860B;outline-offset:2px}.ba-act button[disabled]{opacity:.5;pointer-events:none}' +
      '.ba-in{font:inherit;font-size:12.5px;padding:6px 9px;border-radius:9px;border:1px solid var(--border);background:transparent;color:var(--text);box-sizing:border-box;flex:1;min-width:200px}' +
      '.ba-add summary{cursor:pointer;font-size:12px;font-weight:650;color:#7A2454;margin-top:6px}.ba-add .ba-act{margin-top:6px}' +
      '.ba-seat{display:grid;gap:4px;margin:6px 0 2px}.ba-dbt{display:flex;gap:6px;align-items:flex-start;font-size:12px;line-height:1.4;color:#8A6408;background:rgba(200,150,30,.1);padding:6px 9px;border-radius:10px}.ba-dbt svg{flex:none;margin-top:2px}' +
      '.ba-more{all:unset;cursor:pointer;font-size:11.5px;font-weight:650;color:#7A2454;text-decoration:underline}';
    document.head.appendChild(st);
  })();

  var BP = {};
  async function load(id, fresh) {
    if (BP[id] && !fresh) return BP[id];
    var d = await call('ba_people', { campaign_id: id }).catch(function () { return null; });
    BP[id] = d && d.ok ? d : { ok: false, people: [], on: false };
    return BP[id];
  }
  var KIND = { post: 'Their post', comment: 'Their comment', repost: 'Their repost', new_role: 'New in role', from_customer: 'Came from a customer' };
  function first(n) { return String(n || '').split(' ')[0] || 'them'; }

  // One person signal, with its actions.
  function psHtml(id, p, s, can) {
    var mine = s.by === 'rep';
    var v = mine ? '<span class="ba-v rep">' + IC.ok + ' Yours</span>' : s.verdict === 'genuine' ? '<span class="ba-v genuine">' + IC.ok + ' Genuine</span>' : s.verdict === 'not' ? '<span class="ba-v not">Not genuine' + (s.reason ? ': ' + e(s.reason) : '') + '</span>' : '';
    var acts = '';
    if (can) {
      if (mine) acts = '<button type="button" data-bav="remove">Remove</button>';
      else if (!s.verdict) acts = '<button type="button" class="g" data-bav="genuine">' + IC.ok + ' Genuine</button><button type="button" class="n" data-bav="not">' + IC.no + ' Not genuine</button>';
      else acts = '<button type="button" data-bav="clear">Undo</button>';
    }
    var same = s.same_as ? '<span class="ba-same" title="' + e(s.same_as.fact) + '">' + IC.tie + ' Same event as the account signal' + (s.same_as.label ? ' (' + e(s.same_as.label) + ')' : '') + '</span>' : '';
    return '<div class="ba-ps' + (s.verdict === 'not' ? ' not' : '') + '" data-bac="' + e(p.contact_id) + '" data-bas="' + e(s.id) + '" data-bai="' + e(id) + '">' +
      '<div class="ba-pm"><span class="ba-k">' + e(mine ? 'Yours' : (KIND[s.kind] || 'Their post')) + '</span>' + (s.when ? '<span>' + e(s.when) + '</span>' : '') + (s.topic && !mine && s.kind !== 'new_role' && s.kind !== 'from_customer' ? '<span>on ' + e(s.topic) + '</span>' : '') + same + v + '</div>' +
      '<div class="ba-t">' + e(s.text) + '</div>' +
      (s.link ? '<div><a class="ba-l" href="' + e(s.link) + '" target="_blank" rel="noopener">See it on LinkedIn ' + IC.link + '</a></div>' : '') +
      (acts ? '<div class="ba-act">' + acts + '</div>' : '') + '</div>';
  }
  function readHtml(p) {
    var thin = /^Only the headline|not read yet|Not visited/i.test(p.read_line || '');
    // Drop BB: where the facts came from, the data provider first.
    if (p.source_line && /^Work history from /.test(p.source_line)) return '<span class="ba-rl">' + IC.read + ' ' + e(p.source_line) + '</span>';
    return '<span class="ba-rl' + (thin ? ' thin' : '') + '">' + IC.read + ' ' + e(p.read_line || '') + (p.retry ? ', reading again on the next visit' : '') + '</span>';
  }
  function addHtml(id, p) {
    return '<details class="ba-add" data-bac="' + e(p.contact_id) + '" data-bai="' + e(id) + '"><summary>Add my own for ' + e(first(p.name)) + '</summary>' +
      '<div class="ba-act"><input class="ba-in" data-bat placeholder="What they posted or did, in a sentence" aria-label="What they posted or did"><input class="ba-in" data-bau placeholder="Link to the post, https://…" aria-label="Link to the post"><button type="button" class="g" data-baadd>Add</button></div></details>';
  }

  // ── Signals: the people under each account ───────────────────────────────
  function decorateSignals(id) {
    var dw = document.getElementById('azDw'); var d = BP[id]; if (!dw || !d || !d.ok) return;
    dw.querySelectorAll('.az-acc[data-acc]').forEach(function (box) {
      if (box.querySelector('.ba-ppl')) return;
      var aid = box.getAttribute('data-acc');
      var ps = d.people.filter(function (p) { return String(p.account_id) === aid; });
      if (!ps.length) return;
      var withS = ps.filter(function (p) { return p.signals.length; });
      var html = '<div class="ba-ppl"><h5>What their people posted (' + withS.length + ' of ' + ps.length + ')</h5>' + (d.on ? '' : '<div class="ba-off">' + e(d.note) + '</div>') +
        withS.map(function (p) {
          return '<div class="ba-pp"><div class="ba-ph"><b>' + e(p.name) + '</b><small>' + e(p.title) + '</small>' + readHtml(p) + '</div>' + p.signals.map(function (s) { return psHtml(id, p, s, d.can_edit); }).join('') + (d.can_edit ? addHtml(id, p) : '') + '</div>';
        }).join('') +
        (withS.length < ps.length ? '<details class="ba-add"><summary>' + (ps.length - withS.length) + ' with nothing on your topics</summary>' + ps.filter(function (p) { return !p.signals.length; }).map(function (p) {
          return '<div class="ba-pp"><div class="ba-ph"><b>' + e(p.name) + '</b><small>' + e(p.title) + '</small>' + readHtml(p) + '</div>' + (d.can_edit ? addHtml(id, p) : '') + '</div>';
        }).join('') + '</details>' : '') + '</div>';
      var wait = box.querySelector('.az-wait'), add = box.querySelector('.az-addd');
      var anchor = wait || add;
      if (anchor) anchor.insertAdjacentHTML('beforebegin', html); else box.insertAdjacentHTML('beforeend', html);
    });
  }
  // ── Committees: what SAM read, why it doubts, and their signals ──────────
  function decorateSeats(id) {
    var dw = document.getElementById('ayDw'); var d = BP[id]; if (!dw || !d || !d.ok) return;
    dw.querySelectorAll('.ay-seat[data-a]').forEach(function (box) {
      if (box.querySelector('.ba-seat')) return;
      var nm = (box.querySelector('.ay-who b') || {}).textContent; if (!nm) return;
      var aid = box.getAttribute('data-a');
      var p = d.people.find(function (x) { return x.name === nm && String(x.account_id) === aid; });
      if (!p) return;
      var dbt = p.buyer && p.buyer.verdict !== 'yes' ? '<div class="ba-dbt">' + IC.doubt + '<span><b>SAM doubts ' + e(first(p.name)) + ':</b> ' + e(p.buyer.why || 'their title fits none of your Roles') + '</span></div>' : '';
      var sig = p.signals.slice(0, 2).map(function (s) { return psHtml(id, p, s, d.can_edit); }).join('');
      var more = p.signals.length > 2 ? '<button type="button" class="ba-more" data-bamore="' + e(p.account_id) + '">' + (p.signals.length - 2) + ' more in Signals</button>' : '';
      var div = document.createElement('div'); div.className = 'ba-seat';
      div.innerHTML = '<div>' + readHtml(p) + '</div>' + dbt + sig + more + (d.can_edit ? addHtml(id, p) : '');
      var w = box.querySelector('.ay-why'); if (w) w.parentNode.insertBefore(div, w.nextSibling); else box.appendChild(div);
    });
  }
  function redraw(id) {
    document.querySelectorAll('#azDw .ba-ppl, #ayDw .ba-seat').forEach(function (x) { x.remove(); });
    decorateSignals(id); decorateSeats(id);
  }

  // ── Actions, one handler for both screens ────────────────────────────────
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-bav],[data-baadd],[data-bacancel],[data-bamore]');
    if (!b) return;
    if (b.hasAttribute('data-bamore')) { var cid0 = (document.getElementById('ayDw') || {})._baId; if (cid0 && window.azSignals) azSignals(cid0, b.getAttribute('data-bamore')); return; }
    var row = b.closest('[data-bac]'); if (!row) return;
    var id = row.getAttribute('data-bai'), cid = row.getAttribute('data-bac');
    if (b.hasAttribute('data-bacancel')) { redraw(id); return; }
    var body = { campaign_id: id, contact_id: cid }, action = 'ba_person_mark';
    if (b.hasAttribute('data-baadd')) {
      action = 'ba_person_add';
      body.text = (row.querySelector('[data-bat]') || {}).value || ''; body.url = (row.querySelector('[data-bau]') || {}).value || '';
      if (body.text.trim().length < 8) { toast('Say what they posted or did, in a sentence.', true); return; }
    } else {
      var v = b.getAttribute('data-bav'); body.signal_id = row.getAttribute('data-bas'); body.verdict = v;
      if (v === 'not') {
        var inp = row.querySelector('[data-bawhy]');
        if (!inp) {
          var act = row.querySelector('.ba-act');
          act.innerHTML = '<input class="ba-in" data-bawhy placeholder="Not genuine, because… (for example: personal, or someone else\'s news)" aria-label="Why it is not genuine"><button type="button" class="n" data-bav="not">Save</button><button type="button" data-bacancel>Cancel</button>';
          var i2 = act.querySelector('[data-bawhy]'); i2.onkeydown = function (k) { if (k.key === 'Enter') { k.preventDefault(); act.querySelector('[data-bav="not"]').click(); } }; i2.focus(); return;
        }
        if (!inp.value.trim()) { toast('Say why, in a few words.', true); inp.focus(); return; }
        body.reason = inp.value.trim();
      }
    }
    b.disabled = true;
    var x = await call(action, body).catch(function () { return null; });
    if (!x || !x.ok) { b.disabled = false; toast((x && x.error) || 'Could not save it.', true); return; }
    toast(x.note); await load(id, true); redraw(id);
  });

  // ── Hooks into the two screens ───────────────────────────────────────────
  function watch(dw, id, fn) {
    if (!dw || dw._baObs) return;
    dw._baObs = new MutationObserver(function () { fn(id); }); dw._baObs.observe(dw, { childList: true, subtree: true });
  }
  if (typeof window.azSignals === 'function' && !window.azSignals._ba) {
    var origS = window.azSignals;
    window.azSignals = async function (id) {
      var r = await origS.apply(this, arguments);
      try { await load(id, true); decorateSignals(id); var dw = document.getElementById('azDw'); if (dw) dw._baId = id; watch(dw, id, decorateSignals); } catch (_e) {}
      return r;
    };
    window.azSignals._ba = true;
  }
  if (typeof window.ayCommittees === 'function' && !window.ayCommittees._ba) {
    var origY = window.ayCommittees;
    window.ayCommittees = async function (id) {
      var r = await origY.apply(this, arguments);
      try { await load(id, true); decorateSeats(id); var dw = document.getElementById('ayDw'); if (dw) dw._baId = id; watch(dw, id, decorateSeats); } catch (_e) {}
      return r;
    };
    window.ayCommittees._ba = true;
  }
})();
