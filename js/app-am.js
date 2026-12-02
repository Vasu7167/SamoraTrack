// Drop AM (1 Dec 2026): reach each warm person the way that fits now, call
// or WhatsApp, in one box, in their own time. SAM writes the WhatsApp; the
// rep opens it in their own WhatsApp and presses send. Limits stay low on
// purpose: a ban costs the rep their number.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function first(n) { return String(n || '').split(' ')[0] || 'them'; }
  function ini(n) { var p = String(n || '?').trim().split(/\s+/); return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function hm(min) { var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? 'pm' : 'am', h12 = h % 12 || 12; return h12 + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap; }
  function whenLocal(iso) { var t = new Date(iso); if (isNaN(t)) return ''; var d = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000); var tm = t.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); return d === 0 ? 'today ' + tm : d === 1 ? 'tomorrow ' + tm : t.toLocaleDateString('en-GB', { weekday: 'short' }) + ' ' + tm; }
  var AI = function () { return window._ai || {}; };
  var A = function () { return window._ahApi || {}; };
  var I = function (d) { return '<svg class="am-i" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    call: I('<path d="M5 4h3.5l1.8 4.3-2.3 1.5a11 11 0 005.2 5.2l1.5-2.3L19 14.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>'),
    chat: I('<path d="M4.5 19.5l1.2-3.6A8 8 0 1112 20a8 8 0 01-4-1.1z"/><path d="M9 10.5h6M9 13.5h4"/>'),
    ext: I('<path d="M14 4.5h5.5V10M19.5 4.5L11 13M17 14v5.5H4.5V7H10"/>'),
    spark: I('<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/>'),
    shield: I('<path d="M12 3.5l7 3v5.2c0 4.2-3 7.6-7 8.8-4-1.2-7-4.6-7-8.8V6.5z"/>'), tick: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>')
  };
  (function css() {
    if (document.getElementById('amCss')) return;
    var st = document.createElement('style'); st.id = 'amCss';
    st.textContent = [
      '.am-i{flex:none}',
      '.am-reach .ai-ch{align-items:flex-start}.am-reach .ai-ch>.am-i{margin-top:3px}',
      '.am-meter{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px;font-size:11.5px;color:var(--text3)}.am-meter b{color:var(--text2);font-weight:650}',
      '.am-bar{display:inline-block;width:64px;height:5px;border-radius:99px;background:var(--surface2);vertical-align:middle;margin-left:6px;overflow:hidden}.am-bar i{display:block;height:100%;background:linear-gradient(90deg,#B8860B,#E8B84B)}.am-bar.full i{background:rgb(var(--ah-mul))}',
      '.am-reach .ai-cl li{grid-template-columns:32px minmax(0,1fr) auto}',
      '.am-ways{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center}',
      '.am-reach .ai-cl .t.wa{background:rgba(184,134,11,.14);color:var(--c-accent-text,#8A6408)}',
      '.am-wa.off{opacity:.6}',
      '.am-why{font-size:11.5px;color:var(--text3);margin-top:2px}',
      // the WhatsApp sheet
      '.am-dw{position:fixed;inset:0;z-index:9700;background:rgba(20,12,8,.45);display:flex;align-items:center;justify-content:center;padding:16px}',
      '.am-sh{width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;background:var(--surface);color:var(--text);border-radius:18px;border:1px solid var(--border);box-shadow:0 24px 60px rgba(0,0,0,.28)}',
      '.am-sh header{padding:16px 18px 12px;border-bottom:1px solid var(--border);background:linear-gradient(150deg,rgba(var(--c-accent-rgb,184,134,11),.10),rgba(var(--ah-mul,122,36,84),.05))}',
      '.am-sh h3{margin:0;font-size:16px}.am-sh header p{margin:4px 0 0;font-size:12.5px;color:var(--text3)}',
      '.am-sb{padding:14px 18px}.am-ta{width:100%;box-sizing:border-box;min-height:120px;resize:vertical;font:inherit;font-size:14px;line-height:1.5;padding:12px;border-radius:12px;border:1px solid var(--border);background:var(--bg,var(--surface));color:var(--text)}',
      '.am-ta:focus{outline:2px solid var(--c-accent,#B8860B);outline-offset:1px}',
      '.am-meta{display:flex;justify-content:space-between;gap:8px;margin-top:6px;font-size:12px;color:var(--text3)}.am-meta button{all:unset;cursor:pointer;color:var(--c-accent-text,#8A6408);font-weight:650;display:inline-flex;gap:4px;align-items:center}',
      '.am-ck{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}.am-ck li{font-size:12.5px;line-height:1.45;padding:8px 10px;border-radius:10px;background:rgba(184,134,11,.10);color:var(--text2)}.am-ck li.stop{background:rgba(var(--ah-mul,122,36,84),.10);color:var(--ah-mul-t,#9C2F6B)}',
      '.am-blk{padding:12px 14px;border-radius:12px;background:rgba(var(--ah-mul,122,36,84),.08);color:var(--text2);font-size:13px;line-height:1.5}',
      '.am-rules{margin:12px 0 0;font-size:11.5px;color:var(--text3);line-height:1.5}',
      '.am-sf{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:12px 18px 16px;border-top:1px solid var(--border)}',
      '.am-sf .am-cnt{font-size:12px;color:var(--text3)}.am-sf .am-acts{display:flex;gap:8px;margin-left:auto}',
      '.am-go[aria-disabled="true"]{opacity:.5;pointer-events:none}',
      '.am-did{display:grid;gap:10px;text-align:center;padding:8px 0}.am-did b{font-size:15px}.am-did .am-acts{justify-content:center;display:flex;gap:8px;flex-wrap:wrap}',
      '.am-out h4{margin:12px 0 6px;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--text3)}',
      '@media (max-width:640px){.am-reach .ai-cl li{grid-template-columns:28px minmax(0,1fr)}.am-ways{grid-column:1/-1;justify-content:flex-start}.am-ways .t{order:-1;flex-basis:100%;background:none!important;padding:0 2px}.am-dw{align-items:flex-end;padding:0}.am-sh{border-radius:18px 18px 0 0;max-height:92vh}.am-sf .am-acts{width:100%}.am-sf .am-acts>*{flex:1;justify-content:center}.ah-btn.sm{min-height:34px}}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  function itemOf(cid) { return (((AI().calls || {}).items) || []).find(function (y) { return y.contact_id === cid; }) || null; }
  function waNow(x) { return waOk(x) && !!x.wa.ok && !!x.wa.now; }
  function waOk(x) { return x.wa && x.wa.why && ['not_warm', 'stopped', 'no_number', 'unanswered'].indexOf(String(x.wa.block)) < 0; }

  // ══ 1. One box: call or WhatsApp, when it suits them ═══════════════════
  window.amReachHtml = function (d) {
    if (!d || !d.ok) return '';
    var list = (d.items || []).filter(function (x) { return (x.phone && !x.dnc && x.kind !== 'wa') || waOk(x); });
    if (!list.length) return '';
    var nowL = list.filter(function (x) { return (x.now && x.phone && !x.dnc && x.kind !== 'wa') || waNow(x); });
    var later = list.filter(function (x) { return nowL.indexOf(x) < 0; });
    var show = nowL.slice(0, 6).concat(later.slice(0, Math.max(0, 4 - Math.min(nowL.length, 6))));
    var nCall = nowL.filter(function (x) { return x.now && x.phone && !x.dnc && x.kind !== 'wa'; }).length, nWa = nowL.filter(waNow).length;
    var st = d.wa || null;
    var row = function (x) {
      var canCall = x.phone && !x.dnc && x.kind !== 'wa', callNow = canCall && x.now, wa = x.wa || {}, showWa = waOk(x), wNow = showWa && !!wa.ok && !!wa.now;
      var clock = (x.local && x.local.clock) || '';
      var tag;
      if (callNow && (wNow || !showWa)) tag = '<span class="t">' + e(clock) + ' there · good now</span>';
      else if (callNow) tag = '<span class="t">' + e(clock) + ' there · good to call</span>';
      else if (wNow) tag = '<span class="t wa">' + e(clock) + ' there · good to message</span>';
      else {
        var nx = [canCall ? x.next_at : null, showWa && wa.ok ? wa.next_at : null].filter(Boolean).sort()[0] || (showWa ? wa.next_at : null);
        tag = '<span class="t later">' + (nx ? 'Best ' + e(whenLocal(nx)) + ' your time' : 'Time zone unknown') + '</span>';
      }
      var waLine = showWa ? (wa.ok ? (wa.first ? (String(x.why || '').indexOf(String(wa.why || '').split(' · ')[0]) >= 0 ? '' : 'WhatsApp: ' + e(wa.why)) : 'WhatsApp follow-up: no reply in ' + (wa.last_at ? Math.max(1, Math.round((Date.now() - Date.parse(wa.last_at)) / 86400000)) + ' days' : 'a while')) : wa.block === 'country_code' ? 'WhatsApp needs the country code on their number' : wa.block === 'wait' ? 'WhatsApp: follow-up ' + e(whenLocal(wa.next_at)) : (wa.block === 'cap_new' || wa.block === 'cap_all') ? 'WhatsApp: tomorrow, today\'s safe number is used' : /paused/.test(wa.block) ? 'WhatsApp paused to protect your number' : '') : '';
      var ways = '';
      if (canCall) ways += '<a class="ah-btn sm' + (callNow || !wNow ? ' gold' : '') + '" href="tel:' + e(String(x.phone).replace(/[^+\d]/g, '')) + '" data-ai-dial="' + e(x.contact_id) + '">' + IC.call + 'Call</a>';
      if (showWa) ways += '<button class="ah-btn sm am-wa' + (wNow && !callNow ? ' gold' : '') + (wa.ok ? '' : ' off') + '" type="button" data-am-wa="' + e(x.contact_id) + '">' + IC.chat + 'WhatsApp</button>';
      ways += '<button class="ah-btn sm" type="button" data-am-log="' + e(x.contact_id) + '">Log</button>';
      return '<li data-am-row="' + e(x.contact_id) + '"><span class="ah-av" aria-hidden="true">' + e(ini(x.name)) + '</span><div class="m"><b>' + e(x.name) + '</b><small>' + e([x.title, x.company].filter(Boolean).join(' · ')) + '</small><small>' + e(x.why) + (x.local ? ' · ' + e(x.local.label) : '') + (x.last ? ' · last call: ' + e(String(x.last.outcome).replace(/_/g, ' ')) : '') + '</small>' + (waLine ? '<small class="am-why">' + waLine + '</small>' : '') + '</div>' +
        '<div class="am-ways">' + tag + ways + '</div></li>';
    };
    var anyWa = list.some(waOk);
    var head = nowL.length ? [nCall ? pl(nCall, 'call') : '', nWa ? pl(nWa, 'WhatsApp', 'WhatsApps') : ''].filter(Boolean).join(' and ') + ' to make now' : anyWa ? 'Calls and WhatsApps coming up' : 'Calls coming up';
    var meter = '';
    if (st) {
      var bar = function (n, cap) { return '<span class="am-bar' + (n >= cap ? ' full' : '') + '"><i style="width:' + Math.min(100, Math.round(n / Math.max(1, cap) * 100)) + '%"></i></span>'; };
      meter = '<div class="am-meter"><span>New WhatsApp chats today <b>' + st.new_today + ' of ' + st.cap_new + '</b>' + bar(st.new_today, st.cap_new) + '</span><span>All WhatsApps <b>' + st.all_today + ' of ' + st.cap_all + '</b>' + bar(st.all_today, st.cap_all) + '</span>' +
        (st.paused_until ? '<span style="color:var(--ah-mul-t)"><b>Paused</b> until ' + e(whenLocal(st.paused_until)) + ': ' + e(st.pause_reason || '') + '</span>' : st.new_paused_until ? '<span style="color:var(--ah-mul-t)">New chats paused until ' + e(whenLocal(st.new_paused_until)) + '</span>' : '') + '</div>';
    }
    return '<section class="ai-calls am-reach" aria-label="Calls and WhatsApp"><div class="ai-ch">' + IC.call + '<div><b>' + e(head) + '</b><br><small>Calls 10 am to noon or 4 to 5:30 pm, WhatsApp 9:30 am to 6:30 pm, in their time. WhatsApp only for people who know you.' + (d.need_number ? ' ' + d.need_number + ' warm ' + (d.need_number === 1 ? 'person needs' : 'people need') + ' a number.' : '') + '</small>' + meter + '</div></div><ul class="ai-cl">' + show.map(row).join('') + '</ul></section>';
  };

  // ══ 2. The WhatsApp sheet: SAM's words, the checks, open in WhatsApp ═══
  var S = null, tick = null;
  function close() { if (tick) { clearInterval(tick); tick = null; } var w = document.getElementById('amDw'); if (w) w.remove(); document.removeEventListener('keydown', onKey); S = null; }
  function onKey(ev) { if (ev.key === 'Escape') close(); }
  function linkOf(t) { return S && S.d && S.d.number ? 'https://wa.me/' + S.d.number + '?text=' + encodeURIComponent(t) : '#'; }
  function localChecks(t) {
    var out = [];
    if (!t.trim()) out.push({ code: 'empty', text: 'Write the message first.', stop: true });
    if (/https?:\/\/|www\./i.test(t)) out.push({ code: 'link', text: S.d.first ? 'No links in a first message: WhatsApp treats them as a spam signal. Send the link once they reply.' : 'A link: fine now they know you, but keep it to one.', stop: !!S.d.first });
    var max = S.d.first ? 320 : 700; if (t.length > max) out.push({ code: 'long', text: 'Keep it short: ' + t.length + ' characters, ' + (S.d.first ? 'a first message' : 'a message') + ' reads best under ' + max + '.', stop: false });
    (S.d.checks || []).forEach(function (c) { if (c.code === 'alike' && t === S.orig) out.push(c); });
    return out;
  }
  function paint() {
    if (!S) return;
    var w = document.getElementById('amDw'); if (!w) return;
    var d = S.d, x = S.x || {}, st = d.state || {};
    var sub = [d.why, x.local ? x.local.label + ' · ' + x.local.clock + ' there' : null, d.lang_name && d.lang !== 'en' ? 'in ' + d.lang_name : null].filter(Boolean).map(e).join(' · ');
    var body, foot;
    if (S.phase === 'did') {
      body = '<div class="am-did">' + IC.chat + '<b>Did it go to ' + e(first(d.name)) + '?</b><span style="font-size:12.5px;color:var(--text3)">WhatsApp opened with the message. SAM counts it only if you sent it.</span><div class="am-acts"><button class="ah-btn gold" type="button" data-am-did="sent">' + IC.tick + 'Yes, sent</button><button class="ah-btn" type="button" data-am-did="not_sent">No, I did not send it</button></div></div>';
      foot = '';
    } else if (d.block && ['cap_new', 'cap_all'].indexOf(d.block) < 0) {
      body = '<div class="am-blk">' + e(d.block_text || 'Not now.') + '</div>';
      foot = '<div class="am-acts"><button class="ah-btn" type="button" data-am-close="1">Close</button></div>';
    } else {
      var t = S.text;
      body = '<label for="amTa" style="position:absolute;left:-9999px">Message</label><textarea id="amTa" class="am-ta" rows="5">' + e(t) + '</textarea>' +
        '<div class="am-meta"><span id="amLen"></span><button type="button" data-am-fresh="1">' + IC.spark + 'Write another</button></div>' +
        (d.note ? '<ul class="am-ck"><li>' + e(d.note) + '</li></ul>' : '') + '<ul class="am-ck" id="amCk"></ul>' +
        '<p class="am-rules">You send it from your own WhatsApp: SAM never sends for you. ' + (d.first ? 'First message: who you are, one line about them, one easy question.' : 'Follow-up: short and easy to answer. After this, SAM stops unless they reply.') + '</p>';
      foot = '<span class="am-cnt">New chats today ' + st.new_today + ' of ' + st.cap_new + ' · all ' + st.all_today + ' of ' + st.cap_all + '</span><div class="am-acts"><button class="ah-btn" type="button" data-am-close="1">Cancel</button><a class="ah-btn gold am-go" id="amGo" href="#" target="_blank" rel="noopener" aria-disabled="true">' + IC.ext + 'Open in WhatsApp</a></div>';
    }
    w.querySelector('.am-sh').innerHTML = '<header><h3>WhatsApp to ' + e(d.name) + '</h3><p>' + sub + '</p></header><div class="am-sb">' + body + '</div>' + (foot ? '<div class="am-sf">' + foot + '</div>' : '');
    var ta = document.getElementById('amTa');
    if (ta) { ta.addEventListener('input', function () { S.text = ta.value; refresh(); }); refresh(); }
  }
  // What changes as they type or wait: the count, the checks, the button.
  function refresh() {
    if (!S || S.phase !== 'edit') return;
    var d = S.d, x = S.x || {}, t = S.text, ck = localChecks(t), stop = ck.some(function (c) { return c.stop; });
    var outside = x.wa && !x.wa.now && x.local && x.wa.next_at;
    var wait = Math.max(0, Math.round((S.waitUntil - Date.now()) / 1000));
    var capped = d.block === 'cap_new' || d.block === 'cap_all';
    var why = capped ? d.block_text : outside ? 'It is ' + x.local.clock + ' for ' + first(d.name) + '. Best ' + whenLocal(x.wa.next_at) + ' your time.' : wait ? 'Next one in ' + Math.floor(wait / 60) + ':' + String(wait % 60).padStart(2, '0') + ': a person does not send WhatsApps seconds apart.' : '';
    var len = document.getElementById('amLen'); if (len) len.textContent = t.length + ' characters · ' + (t === S.orig ? (d.by === 'sam' ? 'written by SAM' : 'a short message to make your own') : 'edited by you');
    var box = document.getElementById('amCk'); if (box) box.innerHTML = ck.concat(why ? [{ text: why, stop: true }] : []).map(function (c) { return '<li class="' + (c.stop ? 'stop' : '') + '">' + e(c.text) + '</li>'; }).join('');
    var go = document.getElementById('amGo'); if (go) { go.href = linkOf(t); go.setAttribute('aria-disabled', stop || why ? 'true' : 'false'); }
    if (wait && !tick) tick = setInterval(function () { if (!S || S.phase !== 'edit') return; if (Date.now() >= S.waitUntil) { clearInterval(tick); tick = null; } refresh(); }, 1000);
  }
  async function openWa(cid, fresh) {
    var x = itemOf(cid);
    if (!document.getElementById('amDw')) {
      var w = document.createElement('div'); w.className = 'am-dw'; w.id = 'amDw';
      w.innerHTML = '<div class="am-sh" role="dialog" aria-modal="true" aria-label="WhatsApp"><div class="am-sb"><div class="ah-sk" style="width:40%"></div><div class="ah-sk"></div><div class="ah-sk" style="width:70%"></div><p style="font-size:12.5px;color:var(--text3)">SAM is writing it…</p></div></div>';
      w.addEventListener('click', onSheetClick); document.body.appendChild(w); document.addEventListener('keydown', onKey);
    }
    var d = await call('wa_draft', { contact_id: cid, fresh: !!fresh });
    if (!document.getElementById('amDw')) return;
    if (!d || !d.ok) { close(); toast((d && d.error) || 'Could not open this one.', true); return; }
    S = { cid: cid, x: x, d: d, text: d.text || '', orig: d.text || '', phase: 'edit', waitUntil: Date.now() + ((d.state && d.state.wait_s) || 0) * 1000 };
    paint();
    var ta = document.getElementById('amTa'); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  }
  async function onSheetClick(ev) {
    var w = document.getElementById('amDw');
    if (ev.target === w) { if (!S || S.phase !== 'did') close(); return; }
    var b = ev.target.closest && ev.target.closest('[data-am-close],[data-am-fresh],[data-am-did],#amGo'); if (!b || !S) return;
    if (b.hasAttribute('data-am-close')) { close(); return; }
    if (b.hasAttribute('data-am-fresh')) { var cid0 = S.cid; S.d.text = ''; openWa(cid0, true); return; }
    if (b.id === 'amGo') {
      ev.preventDefault();
      if (b.getAttribute('aria-disabled') === 'true') return;
      // Open the tab now (a click is needed for that), point it at WhatsApp once SAM has counted it.
      var win = null; try { win = window.open('about:blank', '_blank'); } catch (_e) { win = null; }
      var r = await call('wa_open', { contact_id: S.cid, text: S.text });
      if (!r || !r.ok) { try { if (win) win.close(); } catch (_e) {} toast((r && r.error) || 'Could not open WhatsApp.', true); if (r && r.wait_s) { S.waitUntil = Date.now() + r.wait_s * 1000; refresh(); } return; }
      S.sendId = r.send_id; S.d.state = r.state;
      try { if (win) { win.opener = null; win.location.href = r.url; } else window.location.href = r.url; } catch (_e) { window.location.href = r.url; }
      S.phase = 'did'; paint(); return;
    }
    if (b.hasAttribute('data-am-did')) {
      var out = b.getAttribute('data-am-did'), cid = S.cid;
      b.disabled = true;
      var r2 = await call('wa_log', { contact_id: cid, outcome: out, send_id: S.sendId });
      close();
      toast(r2 && r2.ok ? r2.note : ((r2 && r2.error) || 'Could not log it.'), !(r2 && r2.ok));
      reload();
    }
  }
  function reload() { try { if (AI().callsLoad) AI().callsLoad(); } catch (_e) {} }

  // ══ 3. Log: the call or the WhatsApp, in one place ═════════════════════
  var CALL_OUT = [['connected', 'Spoke to them'], ['meeting', 'Booked a meeting'], ['no_answer', 'No answer'], ['voicemail', 'Left a voicemail'], ['call_back', 'Call back later'], ['not_interested', 'Not interested'], ['wrong_number', 'Wrong number'], ['busy', 'Line busy']];
  var WA_OUT = [['interested', 'Replied: interested'], ['not_now', 'Replied: not now'], ['not_interested', 'Not interested'], ['stop', 'Asked me to stop'], ['ok', 'Said WhatsApp is fine'], ['wrong_number', 'Wrong number'], ['blocked', 'Blocked me'], ['warning', 'WhatsApp warned my account']];
  async function logBoth(cid) {
    var x = itemOf(cid) || { name: 'them' }, D = A().dlg; if (!D) return;
    var grp = function (title, arr, pre) { return '<h4>' + title + '</h4><div class="ai-out">' + arr.map(function (o) { return '<button type="button" data-v="' + pre + o[0] + '">' + e(o[1]) + '</button>'; }).join('') + '</div>'; };
    var both = waOk(x), callable = x.phone && x.kind !== 'wa';
    var v = await D('<div class="ai-dlg am-out"><h3>' + (both ? 'What happened with ' + e(first(x.name)) + '?' : 'How did the call with ' + e(first(x.name)) + ' go?') + '</h3>' + (callable ? (both ? grp('Call', CALL_OUT, '') : '<div class="ai-out">' + CALL_OUT.map(function (o) { return '<button type="button" data-v="' + o[0] + '">' + e(o[1]) + '</button>'; }).join('') + '</div>') : '') + (both ? grp('WhatsApp', WA_OUT, 'w:') : '') +
      '<p style="font-size:12.5px;color:var(--text3)">' + (both ? 'A reply stops the rest of their sequence. "Blocked me" twice in a week, or a warning from WhatsApp, pauses WhatsApp to protect your number.' : 'No answer, voicemail or call back: SAM brings ' + e(first(x.name)) + ' back in their next good hours.') + '</p><div class="ah-da"><button class="ah-btn ghost" type="button" data-v="">Cancel</button></div></div>');
    if (!v) return;
    var r = v.indexOf('w:') === 0 ? await call('wa_log', { contact_id: cid, outcome: v.slice(2) }) : await call('log_call', { contact_id: cid, outcome: v });
    toast(r && r.ok ? r.note : ((r && r.error) || 'Could not log it.'), !(r && r.ok));
    if (r && r.ok) reload();
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest && ev.target.closest('[data-am-wa],[data-am-log]'); if (!t) return;
    if (t.hasAttribute('data-am-wa')) openWa(t.getAttribute('data-am-wa'), false);
    else logBoth(t.getAttribute('data-am-log'));
  });
  try { if (AI().paintCalls) AI().paintCalls(); } catch (_e) {}

  // ══ 4. A WhatsApp step in the sequence ═════════════════════════════════
  try { if (typeof SP_SEQ_KIND === 'object') SP_SEQ_KIND.whatsapp = 'WhatsApp'; } catch (_e) {}
  if (typeof window._spSeqAdd === 'function' && !window._spSeqAdd._am) {
    var baseAdd = window._spSeqAdd;
    _spSeqAdd = window._spSeqAdd = function (kind) {
      if (kind !== 'whatsapp') return baseAdd.apply(this, arguments);
      var Sq = _spSeqState(); if (!Sq) return;
      var last = 0; Sq.steps.forEach(function (s) { if (s.kind !== 'message') last = Math.max(last, Number(s.day) || 1); });
      Sq.steps.push({ kind: 'whatsapp', day: Math.min(60, (last || 0) + 2) }); Sq.tpl = null; _spSeqRender();
    };
    window._spSeqAdd._am = true;
  }
  if (typeof window._spSeqRow === 'function' && !window._spSeqRow._am) {
    var baseRow = window._spSeqRow;
    _spSeqRow = window._spSeqRow = function (Sq, s, i, pos) {
      if (s.kind !== 'whatsapp') return baseRow.apply(this, arguments);
      var date = typeof _spDate === 'function' && typeof _spSeqDateOf === 'function' ? _spDate(_spSeqDateOf(Sq, s.day)) : '';
      return '<div class="sp-sq sp-sqb"><span class="sp-sn" style="width:40px;height:40px;color:var(--c-accent-text)">' + IC.chat + '</span>' +
        '<div><b style="font-size:13.5px">WhatsApp</b><div class="sp-sm2">For people who know you (replied, accepted on LinkedIn, spoke). SAM writes it; you send it from your WhatsApp, 9:30 am to 6:30 pm their time</div></div>' +
        '<label class="sp-dayin sp-seqday"><span class="sp-small">Day</span><input type="number" min="1" max="60" value="' + (Number(s.day) || 1) + '" onchange="_spSeqSet(' + i + ',\'day\',this.value)" aria-label="Working day of the WhatsApp"></label><span class="sp-small sp-date">' + e(date) + '</span>' +
        '<button class="sp-x" type="button" aria-label="Remove step ' + (pos + 1) + '" onclick="_spSeqDel(' + i + ')">' + (typeof SP_ICON === 'object' && SP_ICON.x ? SP_ICON.x : '×') + '</button></div>';
    };
    window._spSeqRow._am = true;
  }
  if (typeof window._spSeqHtml === 'function' && !window._spSeqHtml._am) {
    var baseHtml = window._spSeqHtml;
    _spSeqHtml = window._spSeqHtml = function (Sq) {
      var h = baseHtml.apply(this, arguments);
      // Drop AN: only the channels this company has.
      var oc = (window._orgConfig && window._orgConfig.outreach) || {};
      if (oc.email === false) h = h.replace(/<button class="g-btn sp-sm" type="button" onclick="_spSeqAdd\('email'\)">[\s\S]*?<\/button>/, '');
      if (oc.whatsapp === false) return h;
      var n = (Sq.steps || []).filter(function (s) { return s.kind === 'whatsapp'; }).length;
      if (n >= 2) return h;
      var tag = '<div class="sp-acts" style="margin-top:12px">', k = h.indexOf(tag);
      var btn = '<button class="g-btn sp-sm" type="button" onclick="_spSeqAdd(\'whatsapp\')">' + (typeof SP_ICON === 'object' && SP_ICON.plus ? SP_ICON.plus : '+') + ' WhatsApp</button>';
      return k < 0 ? h : h.slice(0, k + tag.length) + btn + h.slice(k + tag.length);
    };
    window._spSeqHtml._am = true;
  }
})();
