// Drop BR (28 Dec 2026): meetings from SamoraOS.
// Today shows replies that ask to meet (with Send times and Book), the week's meetings with Move, People, Cancel or
// Propose a new time, and Book a meeting. Every send shows a preview first. Settings hold the rep's hours, call link,
// booking link and pick-a-time page; an admin sets the company's call link and Calendly.
(function () {
  'use strict';
  if (window._brLoaded) return; window._brLoaded = true;
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ORG = null; try { ORG = new URLSearchParams(location.search).get('org'); } catch (_e) { ORG = null; }
  function edge(action, body) { var b = Object.assign({}, body || {}); if (ORG) b.org_id = ORG; return window._sampEdge(action, b); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function dialog(h, o) { return window._bnDialog ? window._bnDialog(h, o) : Promise.resolve(null); }
  function btns(l) { return window._bnBtns ? window._bnBtns(l) : ''; }
  var T = { at: 0, busy: false, asks: null, meets: null, cfg: null };
  var ZONES = [['Asia/Kolkata', 'India (IST)'], ['Asia/Dubai', 'Dubai'], ['Asia/Singapore', 'Singapore'], ['Europe/London', 'London'], ['Europe/Berlin', 'Central Europe'], ['Africa/Lagos', 'Lagos'], ['America/New_York', 'US Eastern'], ['America/Chicago', 'US Central'], ['America/Los_Angeles', 'US Pacific'], ['Australia/Sydney', 'Sydney']];
  function zoneSel(id, cur) { var z = ZONES.slice(); if (cur && !z.some(function (x) { return x[0] === cur; })) z.unshift([cur, cur]); return '<select id="' + id + '" class="bd-in">' + z.map(function (x) { return '<option value="' + e(x[0]) + '"' + (x[0] === cur ? ' selected' : '') + '>' + e(x[1]) + '</option>'; }).join('') + '</select>'; }
  var CSS = '.br-sl{display:flex;flex-wrap:wrap;gap:6px;max-height:240px;overflow:auto;margin:6px 0}.br-sl button{border:1px solid var(--border,#ddd);background:var(--bg2,#fff);border-radius:8px;padding:6px 9px;font-size:12.5px;cursor:pointer;color:inherit}.br-sl button.on{border-color:#B8860B;background:rgba(232,184,75,.18);font-weight:600}' +
    '.br-row{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--border,#eee)}.br-row:first-of-type{border-top:0}.br-row small{color:var(--text2,#666)}.br-a{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}' +
    '.br-f label{display:block;font-size:12.5px;color:var(--text2,#666);margin:8px 0 3px}.br-f .bd-in{width:100%;box-sizing:border-box}.br-q{font-size:12.5px;color:var(--text2,#666);font-style:italic;margin-top:2px}.br-pv{background:var(--bg2,#f7f7f7);border-radius:8px;padding:10px;font-size:13px;margin:8px 0}.br-f textarea{width:100%;min-height:150px;box-sizing:border-box}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

  // ── Free times: a grid to pick from ──
  async function slotsHtml(tz, many) {
    var r = await edge('br_slots', { tz: tz }).catch(function () { return null; });
    if (!r || !r.ok) return { html: '<div class="bn-warn bn-bad">' + e((r && r.error) || 'Free times could not be read.') + '</div>', pick: [] };
    var days = {}; r.slots.forEach(function (s) { var k = s.when.split(',')[0]; (days[k] = days[k] || []).push(s); });
    var h = (r.warning ? '<div class="bn-warn">' + e(r.warning) + '</div>' : '') + Object.keys(days).slice(0, 10).map(function (k) {
      return '<div style="font-size:12px;margin-top:6px"><b>' + e(k) + '</b></div><div class="br-sl">' + days[k].map(function (s) { return '<button type="button" data-brs="' + e(s.start) + '">' + e(s.when.split(', ')[1]) + '</button>'; }).join('') + '</div>';
    }).join('');
    return { html: h || '<div class="bn-warn">No free time in your hours over the next days. Change your hours in Settings.</div>', pick: r.pick || [], many: many };
  }
  function bindSlots(ov, many, pre) {
    var on = (pre || []).slice();
    function paint() { ov.querySelectorAll('[data-brs]').forEach(function (b) { b.classList.toggle('on', on.indexOf(b.getAttribute('data-brs')) >= 0); }); }
    ov.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('[data-brs]'); if (!b) return;
      var s = b.getAttribute('data-brs'), i = on.indexOf(s);
      if (many) { if (i >= 0) on.splice(i, 1); else if (on.length < 5) on.push(s); } else on = [s];
      paint();
    });
    paint();
    return function () { return on.slice().sort(); };
  }
  async function confirmStep(title, line, extra) {
    return await dialog('<h3>' + e(title) + '</h3><div class="br-pv">' + e(line) + '</div>' + (extra || '') + btns([['go', 'Yes, go ahead', 'go', 1], ['cancel', 'Back', 'q']]), { label: title });
  }

  // ── Book a meeting ──
  async function book(pre) {
    pre = pre || {};
    var cfg = T.cfg || await edge('br_settings', {}).catch(function () { return null; }); T.cfg = cfg;
    var st = (cfg && cfg.settings) || {}, tz = pre.tz || st.tz || 'Asia/Kolkata';
    var S = await slotsHtml(tz, false), pick = null;
    var lm = st.link_mode || 'own';
    var lopts = [['own', 'My meeting link' + (st.own_link ? '' : ' (not saved yet)')], ['company', 'Company meeting link' + ((cfg && cfg.company && cfg.company.call_link) ? '' : ' (not set)')], ['paste', 'Paste a link for this meeting'], ['teams', 'Teams (Outlook only)'], ['none', 'No link (phone or in person)']];
    var h = '<h3>Book a meeting</h3><div class="sub">' + (pre.name ? 'With ' + e(pre.name) + (pre.company ? ', ' + e(pre.company) : '') : 'Pick the people and a free time.') + '</div><div class="br-f">' +
      (pre.contact_id ? '' : '<label>Who (emails, comma between)</label><input id="brWho" class="bd-in" placeholder="name@company.com" value="' + e(pre.email || '') + '">') +
      '<label>Also invite (optional)</label><input id="brAlso" class="bd-in" placeholder="colleague@yourcompany.com, their-colleague@company.com">' +
      '<label>Length</label><select id="brDur" class="bd-in">' + [15, 30, 45, 60].map(function (m) { return '<option value="' + m + '"' + (m === (st.dur || 30) ? ' selected' : '') + '>' + m + ' min</option>'; }).join('') + '</select>' +
      '<label>Times shown in</label>' + zoneSel('brTz', tz) +
      '<label>Pick a time</label><div id="brSl">' + S.html + '</div>' +
      '<label>Title (optional)</label><input id="brTitle" class="bd-in" placeholder="SAM names it for you">' +
      '<label>Call link</label><select id="brLm" class="bd-in">' + lopts.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === lm ? ' selected' : '') + '>' + e(x[1]) + '</option>'; }).join('') + '</select>' +
      '<input id="brLink" class="bd-in" placeholder="https://" style="margin-top:6px;display:' + (lm === 'paste' ? 'block' : 'none') + '">' +
      '<label>Note in the invite (optional)</label><input id="brNote" class="bd-in" placeholder="What we will cover"></div>' +
      btns([['next', 'Preview', 'go', 1], ['cancel', 'Cancel', 'q']]);
    var get = null, body = null;
    var k = await dialog(h, { wide: true, label: 'Book a meeting',
      mounted: function (ov) { get = bindSlots(ov, false, []); },
      onChange: async function (ev, ov) {
        if (ev.target.id === 'brLm') ov.querySelector('#brLink').style.display = ev.target.value === 'paste' ? 'block' : 'none';
        if (ev.target.id === 'brTz') { var s2 = await slotsHtml(ev.target.value, false); ov.querySelector('#brSl').innerHTML = s2.html; get = bindSlots(ov, false, []); }
      },
      before: function (key, ov) {
        if (key !== 'next') return true;
        var sel = get ? get() : []; if (!sel.length) { toast('Pick a time first.', true); return false; }
        var who = pre.contact_id ? [] : String((ov.querySelector('#brWho') || {}).value || '').split(/[,;\s]+/).filter(Boolean);
        var also = String(ov.querySelector('#brAlso').value || '').split(/[,;\s]+/).filter(Boolean);
        body = { contact_id: pre.contact_id || undefined, attendees: who.concat(also), start: sel[0], dur: Number(ov.querySelector('#brDur').value), tz: ov.querySelector('#brTz').value, title: ov.querySelector('#brTitle').value, link_mode: ov.querySelector('#brLm').value, link: ov.querySelector('#brLink').value, note: ov.querySelector('#brNote').value };
        return true;
      } });
    if (k !== 'next' || !body) return;
    var p = await edge('br_book', body).catch(function () { return null; });
    if (!p || !p.ok) { if (p && p.overlap) { if (await confirmStep('Already busy then', p.error) !== 'go') return; body.overlap_ok = true; p = await edge('br_book', body).catch(function () { return null; }); } if (!p || !p.ok) { toast((p && p.error) || 'Could not book.', true); return; } }
    if (await confirmStep('Book it?', p.line) !== 'go') return;
    body.confirm = true; if (p.overlap) body.overlap_ok = true;
    var r = await edge('br_book', body).catch(function () { return null; });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not book.', true); return; }
    toast(r.note || 'Booked.');
    if (r.meeting && r.meeting.add_link) addToCal(r.meeting);
    load(true);
  }
  async function addToCal(m) {
    var k = await dialog('<h3>Booked</h3><div class="br-pv">' + e(m.title) + '<br>' + e(m.when) + '</div><div class="sub">The invite went from your Gmail. Put it on your own calendar too:</div>' + btns([['add', 'Add to my Google Calendar', 'go', 1], ['cancel', 'Later', 'q']]), { label: 'Booked' });
    if (k === 'add') window.open(m.add_link, '_blank', 'noopener');
  }

  // ── Send these times (a reply in the thread) ──
  async function times(a) {
    var cfg = T.cfg || await edge('br_settings', {}).catch(function () { return null; }); T.cfg = cfg;
    var st = (cfg && cfg.settings) || {}, tz = st.tz || 'Asia/Kolkata';
    var S = await slotsHtml(tz, true), get = null, sel = null, bm = st.book_mode || 'samora';
    var k = await dialog('<h3>Send times to ' + e(String(a.name || '').split(' ')[0] || 'them') + '</h3>' + (a.quote ? '<div class="br-q">"' + e(a.quote) + '"</div>' : '') +
      '<div class="br-f"><label>Times shown in their time zone</label>' + zoneSel('brTz', tz) + '<label>Pick up to 5 (three are picked for you)</label><div id="brSl">' + S.html + '</div>' +
      '<label>Booking link in the email</label><select id="brBm" class="bd-in"><option value="samora"' + (bm === 'samora' ? ' selected' : '') + '>My pick-a-time page' + (st.page && st.page.on ? '' : ' (turn it on in Settings)') + '</option><option value="calendly"' + (bm === 'calendly' ? ' selected' : '') + '>Calendly</option><option value="none"' + (bm === 'none' ? ' selected' : '') + '>No link</option></select></div>' +
      btns([['next', 'Preview the email', 'go', 1], ['cancel', 'Cancel', 'q']]), { wide: true, label: 'Send times',
      mounted: function (ov) { get = bindSlots(ov, true, (S.pick || []).map(function (x) { return x.start; })); },
      onChange: async function (ev, ov) { if (ev.target.id === 'brTz') { var s2 = await slotsHtml(ev.target.value, true); ov.querySelector('#brSl').innerHTML = s2.html; get = bindSlots(ov, true, (s2.pick || []).map(function (x) { return x.start; })); } },
      before: function (key, ov) { if (key !== 'next') return true; sel = { slots: get ? get() : [], tz: ov.querySelector('#brTz').value, book_mode: ov.querySelector('#brBm').value }; if (!sel.slots.length) { toast('Pick at least one time.', true); return false; } return true; } });
    if (k !== 'next' || !sel) return;
    var body = Object.assign({ contact_id: a.contact_id }, sel);
    var p = await edge('br_times', body).catch(function () { return null; });
    if (!p || !p.ok) { toast((p && p.error) || 'Could not write it.', true); return; }
    var txt = null;
    var k2 = await dialog('<h3>Your reply</h3><div class="sub">To ' + e(p.to) + ' · ' + e(p.subject) + '</div><div class="br-f"><textarea id="brBody" class="bd-in">' + e(p.body) + '</textarea></div><div class="sub">' + e(p.line || '') + '</div>' + btns([['send', 'Send', 'go', 1], ['cancel', 'Back', 'q']]),
      { wide: true, label: 'Your reply', before: function (key, ov) { txt = ov.querySelector('#brBody').value; return true; } });
    if (k2 !== 'send') return;
    var r = await edge('br_times', Object.assign(body, { body: txt, confirm: true })).catch(function () { return null; });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not send.', true); return; }
    toast(r.note || 'Sent.'); load(true);
  }

  // ── Move, people, cancel, propose ──
  async function move(m) {
    var tz = (T.cfg && T.cfg.settings && T.cfg.settings.tz) || 'Asia/Kolkata';
    var S = await slotsHtml(tz, false), get = null, sel = null;
    var k = await dialog('<h3>Move "' + e(m.title) + '"</h3><div class="sub">Now: ' + e(m.when) + '</div><div class="br-f"><label>New time</label><div id="brSl">' + S.html + '</div></div>' + btns([['next', 'Preview', 'go', 1], ['cancel', 'Cancel', 'q']]),
      { wide: true, label: 'Move', mounted: function (ov) { get = bindSlots(ov, false, []); }, before: function (key) { if (key !== 'next') return true; sel = get ? get() : []; if (!sel.length) { toast('Pick a time.', true); return false; } return true; } });
    if (k !== 'next') return;
    if (m.propose) return propose(m, sel);
    await change(m, { start: sel[0] });
  }
  async function people(m) {
    var cur = (m.attendees || []);
    var k = null, add = [], rem = [];
    k = await dialog('<h3>People on "' + e(m.title) + '"</h3><div class="br-f">' + cur.map(function (a) { return '<label style="display:flex;gap:8px;align-items:center;color:inherit"><input type="checkbox" data-brrm="' + e(a.email) + '"> Remove ' + e(a.name ? a.name + ' (' + a.email + ')' : a.email) + '</label>'; }).join('') +
      '<label>Add people (emails, comma between)</label><input id="brAdd" class="bd-in" placeholder="name@company.com"></div>' + btns([['next', 'Preview', 'go', 1], ['cancel', 'Cancel', 'q']]),
      { label: 'People', before: function (key, ov) { if (key !== 'next') return true; add = String(ov.querySelector('#brAdd').value || '').split(/[,;\s]+/).filter(Boolean); rem = Array.prototype.map.call(ov.querySelectorAll('[data-brrm]:checked'), function (x) { return x.getAttribute('data-brrm'); }); if (!add.length && !rem.length) { toast('Add or remove someone.', true); return false; } return true; } });
    if (k !== 'next') return;
    await change(m, { add: add, remove: rem });
  }
  async function cancelM(m) {
    var note = '';
    var k = await dialog('<h3>Cancel "' + e(m.title) + '"?</h3><div class="sub">' + e(m.when) + '. Everyone on it is told.</div><div class="br-f"><label>A line for them (optional)</label><input id="brCn" class="bd-in" placeholder="Something came up, sorry for the change."></div>' + btns([['next', 'Preview', 'go', 1], ['cancel', 'Keep it', 'q']]),
      { label: 'Cancel', before: function (key, ov) { note = ov.querySelector('#brCn').value; return true; } });
    if (k !== 'next') return;
    await change(m, { cancel: true, note: note });
  }
  async function change(m, ch) {
    var body = Object.assign({ meeting_id: m.id }, ch);
    var p = await edge('br_change', body).catch(function () { return null; });
    if (!p || !p.ok) { toast((p && p.error) || 'Could not change it.', true); return; }
    if (await confirmStep('Go ahead?', p.line) !== 'go') return;
    var r = await edge('br_change', Object.assign(body, { confirm: true })).catch(function () { return null; });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not change it.', true); return; }
    toast(r.note || 'Done.');
    if (r.meeting && r.meeting.add_link && ch.start) addToCal(r.meeting);
    load(true);
  }
  async function propose(m, sel) {
    var body = { to: m.organizer, title: m.title, slots: sel };
    var p = await edge('br_propose', body).catch(function () { return null; });
    if (!p || !p.ok) { toast((p && p.error) || 'Could not write it.', true); return; }
    var txt = null;
    var k = await dialog('<h3>Propose a new time</h3><div class="sub">To ' + e(p.to) + ' · ' + e(p.subject) + '</div><div class="br-f"><textarea id="brBody" class="bd-in">' + e(p.body) + '</textarea></div>' + btns([['send', 'Send', 'go', 1], ['cancel', 'Back', 'q']]),
      { wide: true, label: 'Propose', before: function (key, ov) { txt = ov.querySelector('#brBody').value; return true; } });
    if (k !== 'send') return;
    var r = await edge('br_propose', Object.assign(body, { body: txt, confirm: true })).catch(function () { return null; });
    toast(r && r.ok ? r.note : (r && r.error) || 'Could not send.', !(r && r.ok));
  }

  // ── Settings ──
  async function settings() {
    var c = await edge('br_settings', {}).catch(function () { return null; }); if (!c || !c.ok) { toast((c && c.error) || 'Could not open settings.', true); return; }
    T.cfg = c; var s = c.settings, D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var url = c.page_path ? location.origin + c.page_path : '';
    var set = null;
    var h = '<h3>Meetings settings</h3>' + (c.google_note ? '<div class="bn-warn">' + e(c.google_note) + '</div>' : '') + '<div class="br-f">' +
      '<label>My time zone</label>' + zoneSel('brTz', s.tz) +
      '<label>Hours I take meetings</label><div style="display:flex;gap:8px"><input id="brSt" type="number" min="0" max="23" class="bd-in" value="' + s.start + '"><input id="brEn" type="number" min="1" max="24" class="bd-in" value="' + s.end + '"></div>' +
      '<label>Days</label><div>' + D.map(function (d, i) { return '<label style="display:inline-flex;gap:4px;margin-right:8px;color:inherit"><input type="checkbox" data-brday="' + i + '"' + (s.days.indexOf(i) >= 0 ? ' checked' : '') + '>' + d + '</label>'; }).join('') + '</div>' +
      '<label>Usual length and gap between meetings (minutes)</label><div style="display:flex;gap:8px"><input id="brDu" type="number" min="15" max="180" class="bd-in" value="' + s.dur + '"><input id="brBu" type="number" min="0" max="60" class="bd-in" value="' + s.buffer + '"></div>' +
      '<label>My meeting link (Zoom room, a Meet link I reuse)</label><input id="brOwn" class="bd-in" placeholder="https://" value="' + e(s.own_link) + '">' +
      '<label>Usual call link on invites</label><select id="brLm" class="bd-in">' + [['own', 'My meeting link'], ['company', 'Company meeting link'], ['teams', 'Teams (Outlook only)'], ['paste', 'Paste one each time'], ['none', 'No link']].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === s.link_mode ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>' +
      '<label>My Calendly (optional)</label><input id="brCal" class="bd-in" placeholder="https://calendly.com/..." value="' + e(s.calendly) + '">' +
      '<label>Booking link in emails with times</label><select id="brBm" class="bd-in">' + [['samora', 'My pick-a-time page'], ['calendly', 'Calendly'], ['none', 'No link']].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === s.book_mode ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>' +
      '<label style="display:flex;gap:8px;align-items:center;color:inherit;margin-top:12px"><input type="checkbox" id="brPg"' + (s.page.on ? ' checked' : '') + '> My pick-a-time page is on</label>' +
      (url ? '<div class="br-pv" style="word-break:break-all">' + e(url) + ' <button type="button" class="bd-btn q" data-brcopy="' + e(url) + '">Copy</button> <button type="button" class="bd-btn q" data-brnew="1">New link</button></div>' : '') +
      (c.is_admin ? '<div style="margin-top:14px;font-weight:600">For the whole company (admin)</div><label>Company meeting link</label><input id="brCo" class="bd-in" placeholder="https://" value="' + e(c.company.call_link) + '"><label>Company Calendly</label><input id="brCoC" class="bd-in" placeholder="https://calendly.com/..." value="' + e(c.company.calendly) + '">' : '') +
      '</div>' + btns([['save', 'Save', 'go', 1], ['cancel', 'Close', 'q']]);
    var k = await dialog(h, { wide: true, label: 'Meetings settings',
      onClick: async function (ev, ov) {
        var cp = ev.target.closest('[data-brcopy]'); if (cp) { try { await navigator.clipboard.writeText(cp.getAttribute('data-brcopy')); toast('Link copied.'); } catch (_e) { toast('Copy it from the box.'); } }
        var nw = ev.target.closest('[data-brnew]'); if (nw) { var r = await edge('br_settings', { set: { page_new: true } }).catch(function () { return null; }); if (r && r.ok) { toast('New link made. The old one stops working now.'); var u = location.origin + r.page_path; var box = nw.parentNode; box.firstChild.nodeValue = u + ' '; box.querySelector('[data-brcopy]').setAttribute('data-brcopy', u); } }
      },
      before: function (key, ov) {
        if (key !== 'save') return true;
        set = { tz: ov.querySelector('#brTz').value, start: Number(ov.querySelector('#brSt').value), end: Number(ov.querySelector('#brEn').value), dur: Number(ov.querySelector('#brDu').value), buffer: Number(ov.querySelector('#brBu').value),
          days: Array.prototype.map.call(ov.querySelectorAll('[data-brday]:checked'), function (x) { return Number(x.getAttribute('data-brday')); }), own_link: ov.querySelector('#brOwn').value.trim(), link_mode: ov.querySelector('#brLm').value,
          calendly: ov.querySelector('#brCal').value.trim(), book_mode: ov.querySelector('#brBm').value, page_on: ov.querySelector('#brPg').checked };
        if (c.is_admin) set.company = { call_link: ov.querySelector('#brCo').value.trim(), calendly: ov.querySelector('#brCoC').value.trim() };
        return true;
      } });
    if (k !== 'save' || !set) return;
    var r = await edge('br_settings', { set: set }).catch(function () { return null; });
    if (!r || !r.ok) { toast((r && r.error) || 'Could not save.', true); return; }
    T.cfg = r; toast('Saved.'); load(true);
  }

  // ── The Today card ──
  function host() {
    var el = document.getElementById('todayBr'); if (el) return el;
    var ref = document.getElementById('todayBp') || document.getElementById('todayBo') || document.getElementById('todayBn') || document.getElementById('todaySamp');
    if (!ref || !ref.parentNode) return null;
    el = document.createElement('div'); el.id = 'todayBr'; el.style.margin = '0 0 14px';
    ref.parentNode.insertBefore(el, ref.id === 'todaySamp' ? ref : ref.nextSibling);
    return el;
  }
  var IDX = { a: [], m: [] };
  function draw() {
    var el = host(); if (!el) return;
    var asks = (T.asks && T.asks.items) || [], ms = ((T.meets && T.meets.meetings) || []).filter(function (m) { return Date.parse(m.start) < Date.now() + 7 * 86400000; }).slice(0, 8);
    IDX.a = asks; IDX.m = ms;
    var h = '<section class="g-card blt" aria-label="Meetings"><div style="display:flex;justify-content:space-between;align-items:center"><h4 style="margin:0">Meetings</h4><div class="br-a"><button type="button" class="bd-btn" data-brgo="book">Book a meeting</button><button type="button" class="bd-btn q" data-brgo="settings">Settings</button></div></div>';
    if (asks.length) h += '<div style="margin-top:8px;font-size:12px;font-weight:600">Asked to meet</div>' + asks.map(function (a, i) {
      return '<div class="br-row"><div><b>' + e(a.name) + '</b>' + (a.company ? ' <small>' + e(a.company) + '</small>' : '') + '<div>' + e(a.line) + '</div>' + (a.quote ? '<div class="br-q">"' + e(a.quote.slice(0, 140)) + '"</div>' : '') + '</div><div class="br-a">' +
        (a.kind === 'their_link' ? '<a class="bd-btn q" href="' + e(a.link) + '" target="_blank" rel="noopener">Open their link</a>' : '<button type="button" class="bd-btn" data-bra="times" data-i="' + i + '">Send times</button>') +
        '<button type="button" class="bd-btn q" data-bra="book" data-i="' + i + '">Book</button><button type="button" class="bd-btn q" data-bra="done" data-i="' + i + '" title="Not a meeting ask">Dismiss</button></div></div>';
    }).join('');
    if (ms.length) h += '<div style="margin-top:8px;font-size:12px;font-weight:600">This week</div>' + ms.map(function (m, i) {
      var who = (m.attendees || []).map(function (a) { return a.name || a.email; }).slice(0, 3).join(', ');
      var acts = m.can_change ? '<button type="button" class="bd-btn q" data-brm="move" data-i="' + i + '">Move</button><button type="button" class="bd-btn q" data-brm="people" data-i="' + i + '">People</button><button type="button" class="bd-btn q" data-brm="cancel" data-i="' + i + '">Cancel</button>'
        : m.propose && m.organizer ? '<button type="button" class="bd-btn q" data-brm="move" data-i="' + i + '">Propose a new time</button>' : '';
      return '<div class="br-row"><div><b>' + e(m.when) + '</b> ' + e(m.title) + (who ? '<div><small>' + e(who) + '</small></div>' : '') + '</div><div class="br-a">' + (m.link ? '<a class="bd-btn" href="' + e(m.link) + '" target="_blank" rel="noopener">Join</a>' : '') + acts +
        (m.add_link ? '<a class="bd-btn q" href="' + e(m.add_link) + '" target="_blank" rel="noopener">Add to my calendar</a>' : '') + (!m.can_change && !m.propose && m.web ? '<a class="bd-btn q" href="' + e(m.web) + '" target="_blank" rel="noopener">Open</a>' : '') + '</div></div>';
    }).join('');
    if (!asks.length && !ms.length) h += '<div class="blt-i"><span>No meetings this week yet. When someone asks to meet, SAM shows it here with your free times.</span></div>';
    el.innerHTML = h + '</section>';
  }
  async function load(force) {
    if (T.busy || typeof window._sampEdge !== 'function') return;
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.token) return;
    if (!force && Date.now() - T.at < 3 * 60000) { draw(); return; }
    T.busy = true;
    var a = await Promise.all([edge('br_asks', {}).catch(function () { return null; }), edge('br_meetings', { days: 7 }).catch(function () { return null; })]);
    T.busy = false; T.at = Date.now(); T.asks = a[0]; T.meets = a[1]; draw();
  }
  document.addEventListener('click', async function (ev) {
    var g = ev.target.closest && ev.target.closest('[data-brgo]'); if (g) { if (g.getAttribute('data-brgo') === 'book') book({}); else settings(); return; }
    var a = ev.target.closest && ev.target.closest('[data-bra]');
    if (a) { var x = IDX.a[Number(a.getAttribute('data-i'))]; if (!x) return; var k = a.getAttribute('data-bra');
      if (k === 'times') times(x); else if (k === 'book') book({ contact_id: x.contact_id, name: x.name, company: x.company }); else { await edge('br_asks', { done: x.contact_id }).catch(function () { return null; }); load(true); } return; }
    var m = ev.target.closest && ev.target.closest('[data-brm]');
    if (m) { var y = IDX.m[Number(m.getAttribute('data-i'))]; if (!y) return; var k2 = m.getAttribute('data-brm'); if (k2 === 'move') move(y); else if (k2 === 'people') people(y); else cancelM(y); }
  });
  window._brBook = book; window._brLoad = load;
  (function wrapToday() {
    if (typeof renderToday !== 'function' || renderToday._br) return;
    var orig = renderToday;
    renderToday = function () { var r = orig.apply(this, arguments); try { load(false); } catch (_e) {} return r; };
    renderToday._br = true;
    setTimeout(function () { try { load(true); } catch (_e) {} }, 3800);
  })();
})();
