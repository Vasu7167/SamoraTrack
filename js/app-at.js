// Drop AT (3 Dec 2026): the scorecard. Email against LinkedIn against the
// success line, every mailbox and person, and every account (B5, S10, L6).
// A view-only login opens straight onto it and can change nothing.
(function () {
  'use strict';
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function call(action, body) { return _sampEdge(action, body || {}); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function pct(x) { return x === null || x === undefined ? '' : x + '%'; }
  function dShort(s) { try { return new Date(s + 'T12:00:00Z').toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); } catch (_e) { return s; } }
  var I = function (d) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    mail: I('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>'),
    li: I('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.5v.2M11.5 16.5v-3.5a2.5 2.5 0 015 0v3.5M11.5 10.5v6"/>'),
    chart: I('<path d="M4.5 19.5h15"/><path d="M7.5 16v-5M12 16V7.5M16.5 16v-3"/>'),
    send: I('<path d="M20 4L9.5 14.5M20 4l-6.5 16-4-7.5L2 9z"/>'),
    out: I('<path d="M14.5 4.5h3a2 2 0 012 2v11a2 2 0 01-2 2h-3M10 16.5L5.5 12 10 7.5M5.5 12h10"/>'),
    x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    eye: I('<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'),
    refresh: I('<path d="M19.5 12a7.5 7.5 0 11-2.2-5.3M19.5 4.5v4h-4"/>')
  };
  (function css() {
    if (document.getElementById('atCss')) return;
    var st = document.createElement('style'); st.id = 'atCss';
    st.textContent = [
      '.at-wrap{display:grid;gap:14px;color:var(--text)}',
      '.at-hd{padding:18px 18px 16px;border-radius:18px;background:linear-gradient(150deg,#2A1B12,#3A2418 60%,#4A2236);color:#F7E7C1;position:relative;overflow:hidden}',
      '.at-hd:after{content:"";position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(232,184,75,.28),transparent 70%)}',
      '.at-k{font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#C8A86A;font-weight:700}',
      '.at-t{font-family:Georgia,"Times New Roman",serif;font-size:22px;margin:4px 0 0;color:#F7E7C1}',
      '.at-v{margin-top:10px;font-size:15px;font-weight:650;color:#FFF5DC}',
      '.at-ls{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:3px;font-size:13px;color:#E8D3A8}',
      '.at-prog{margin-top:12px;height:6px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}.at-prog span{display:block;height:100%;background:linear-gradient(90deg,#B8860B,#E8B84B,#C8961E)}',
      '.at-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px;position:relative;z-index:1}',
      '.at-seg{display:inline-flex;border-radius:10px;padding:2px;background:rgba(255,255,255,.1)}.at-seg button{all:unset;cursor:pointer;font-size:12.5px;font-weight:650;padding:5px 12px;border-radius:8px;color:#E8D3A8}.at-seg button.on{background:#E8B84B;color:#2A1B12}',
      '.at-tb{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:650;padding:6px 12px;border-radius:10px;background:rgba(232,184,75,.16);color:#F7E7C1}.at-tb:hover{background:rgba(232,184,75,.28)}',
      '.at-tb:focus-visible,.at-seg button:focus-visible,.at-f button:focus-visible{outline:2px solid #E8B84B;outline-offset:2px}',
      '.at-ch{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
      '.at-c{border:1px solid var(--border);border-radius:16px;padding:14px 16px;background:var(--surface)}',
      '.at-ch .at-c .at-n{font-size:34px;font-weight:750;letter-spacing:-.02em;line-height:1.1;margin-top:6px;font-variant-numeric:tabular-nums}',
      '.at-lbl{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text3)}',
      '.at-sub{font-size:13px;color:var(--text2);margin-top:2px}',
      '.at-tone{display:inline-flex;align-items:center;gap:5px;margin-top:8px;font-size:12px;font-weight:650;padding:3px 10px;border-radius:99px}',
      '.at-tone.ideal,.at-tone.on{background:rgba(46,125,79,.12);color:#2E7D4F}.at-tone.below{background:rgba(122,36,84,.12);color:#7A2454}.at-tone.early{background:rgba(184,134,11,.12);color:var(--c-accent-text,#8A6408)}',
      '.at-m{position:relative;margin:14px 0 18px;height:10px;border-radius:99px;background:var(--surface2,rgba(127,127,127,.12))}',
      '.at-m>span{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#B8860B,#E8B84B)}',
      '.at-m.li>span{background:linear-gradient(90deg,#7A2454,#B0477F)}',
      '.at-m i{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--text2);border-radius:2px}',
      '.at-m i b{position:absolute;top:16px;left:50%;transform:translateX(-50%);font-size:10.5px;font-style:normal;font-weight:650;color:var(--text3);white-space:nowrap}',
      '.at-kv{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--text2)}.at-kv b{color:var(--text);font-variant-numeric:tabular-nums}',
      '.at-tiles{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}',
      '.at-tile{border:1px solid var(--border);border-radius:14px;padding:10px 12px;background:var(--surface)}.at-tile .at-n{font-size:22px;font-weight:750;margin-top:2px;font-variant-numeric:tabular-nums}.at-tile small{font-size:12px;color:var(--text3);font-weight:500}',
      '.at-h2{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;margin:4px 0 0}',
      '.at-note{font-size:12px;color:var(--text3)}',
      '.at-tbl{width:100%;border-collapse:collapse;font-size:13px}.at-tbl th{font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--text3);font-weight:700;text-align:right;padding:6px 8px;border-bottom:1px solid var(--border)}',
      '.at-tbl th:first-child,.at-tbl td:first-child{text-align:left}.at-tbl td{padding:8px;text-align:right;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}.at-tbl tr:last-child td{border-bottom:0}',
      '.at-tbl td small{display:block;color:var(--text3);font-size:11.5px}',
      '.at-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}',
      '.at-hl{display:inline-block;font-size:11.5px;font-weight:650;padding:2px 8px;border-radius:99px}.at-hl.good{background:rgba(46,125,79,.12);color:#2E7D4F}.at-hl.warn,.at-hl.bad{background:rgba(122,36,84,.12);color:#7A2454}',
      '.at-st{display:inline-block;font-size:11.5px;font-weight:650;padding:2px 9px;border-radius:99px;white-space:nowrap}',
      '.at-st.meeting{background:rgba(46,125,79,.14);color:#2E7D4F}.at-st.handed{background:rgba(122,36,84,.12);color:#7A2454}.at-st.engaged{background:rgba(184,134,11,.16);color:var(--c-accent-text,#8A6408)}',
      '.at-st.replied{background:rgba(184,134,11,.08);color:var(--text2)}.at-st.reached{background:var(--surface2,rgba(127,127,127,.1));color:var(--text2)}.at-st.not_reached{background:transparent;color:var(--text3);border:1px dashed var(--border)}',
      '.at-f{display:flex;flex-wrap:wrap;gap:6px}.at-f button{all:unset;cursor:pointer;font-size:12px;font-weight:650;padding:4px 10px;border-radius:99px;border:1px solid var(--border);color:var(--text2)}.at-f button.on{background:var(--text);color:var(--surface);border-color:var(--text)}',
      '.at-chart{width:100%;height:auto;max-height:230px;display:block}',
      '.at-leg{display:flex;gap:14px;font-size:12px;color:var(--text2)}.at-leg span{display:inline-flex;align-items:center;gap:6px}.at-leg i{width:10px;height:10px;border-radius:3px;display:inline-block}',
      '.at-dw{position:fixed;inset:0;z-index:9700;background:rgba(20,12,8,.5);display:flex;justify-content:center;align-items:flex-start;padding:24px 16px;overflow:auto}',
      '.at-sh{width:min(980px,100%);background:var(--bg,var(--surface));border-radius:22px;padding:16px;box-shadow:0 30px 80px rgba(0,0,0,.35);position:relative}',
      '.at-x{all:unset;cursor:pointer;position:absolute;right:26px;top:26px;z-index:2;width:34px;height:34px;display:grid;place-items:center;border-radius:10px;color:#F7E7C1;background:rgba(255,255,255,.1)}',
      '.at-x:focus-visible{outline:2px solid #E8B84B}',
      '.at-ban{display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:12px 14px;border-radius:16px;margin-bottom:12px;background:linear-gradient(120deg,rgba(184,134,11,.12),rgba(122,36,84,.08));border:1px solid rgba(184,134,11,.25)}',
      '.at-ban .at-bt{flex:1;min-width:200px}.at-ban .at-bt b{font-size:14px}.at-ban .at-bt div{font-size:12.5px;color:var(--text2);margin-top:2px}',
      '.at-vs{min-height:100vh;background:var(--bg,var(--surface))}.at-vs.active{display:block}',
      'body.at-viewer #z2Bell,body.at-viewer .z2-bell{display:none!important}',
      '.at-vbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:10px 16px;background:#2A1B12;color:#F7E7C1}',
      '.at-vbar .at-tb,.at-vbar .at-hl{white-space:nowrap}.at-vbar .at-logo{font-family:Georgia,serif;font-size:18px;color:#E8B84B}.at-vbar .sp{flex:1}.at-vbar small{font-size:12px;color:#C8A86A}',
      '.at-vmain{max-width:1000px;margin:0 auto;padding:16px}',
      '.at-mail{width:100%;height:420px;border:1px solid var(--border);border-radius:12px;background:#fff}',
      '.at-in{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:9px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text)}',
      '@media (max-width:720px){.at-vbar small{display:none}.at-ch{grid-template-columns:1fr}.at-tiles{grid-template-columns:repeat(2,1fr)}.at-dw{padding:0}.at-sh{border-radius:0;min-height:100vh;padding:12px}.at-x{right:18px;top:18px}.at-t{font-size:19px;padding-right:40px}.at-hide-sm{display:none}}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  var ST = { scope: 'org', data: null, filter: 'all', group: 'owner', all: false };
  var STAGE = { meeting: 'Meeting', handed: 'Handed over', engaged: 'Interested', replied: 'Replied', reached: 'Reached', not_reached: 'Not reached' };

  function meter(x, m, li) {
    var t = m ? m.target_rate : 2.5, i = m ? m.ideal_rate : 4;
    var max = Math.max(i * 1.6, (x.rate || 0) * 1.15, 1);
    var w = Math.min(100, ((x.rate || 0) / max) * 100);
    return '<div class="at-m' + (li ? ' li' : '') + '" role="img" aria-label="' + e((x.rate === null ? 'No rate yet' : x.rate + '% reply rate') + ', line at ' + t + '%, ideal ' + i + '%') + '"><span style="width:' + w + '%"></span>' +
      '<i style="left:' + (t / max * 100) + '%"><b>' + t + '%</b></i><i style="left:' + (i / max * 100) + '%"><b>' + i + '%</b></i></div>';
  }
  function chTile(label, icon, x, m, li, label2) {
    var kv = li
      ? '<span><b>' + x.accepted + '</b> accepted' + (x.accept_rate !== null ? ' (' + x.accept_rate + '%)' : '') + '</span><span><b>' + x.positive + '</b> positive</span><span><b>' + x.meetings + '</b> ' + (x.meetings === 1 ? 'meeting' : 'meetings') + '</span><span><b>' + x.handovers + '</b> handed to ' + e(label2) + '</span>'
      : '<span><b>' + x.sends + '</b> emails sent</span><span><b>' + x.bounces + '</b> bounced' + (x.bounce_rate !== null ? ' (' + x.bounce_rate + '%)' : '') + '</span><span><b>' + x.positive + '</b> positive</span><span><b>' + x.meetings + '</b> ' + (x.meetings === 1 ? 'meeting' : 'meetings') + '</span><span><b>' + x.handovers + '</b> handed to ' + e(label2) + '</span>';
    return '<section class="at-c" aria-label="' + label + '"><div class="at-lbl">' + icon + label + '</div><div class="at-n">' + (x.rate === null ? '<span style="color:var(--text3)">0%</span>' : x.rate + '%') + '</div>' +
      '<div class="at-sub">' + pl(x.replies, 'reply', 'replies') + ' from ' + pl(x.reached, 'person', 'people') + '</div>' +
      '<div class="at-tone ' + x.line.tone + '">' + e(x.line.label) + '</div>' + meter(x, m, li) + '<div class="at-kv">' + kv + '</div></section>';
  }
  function trend(weeks, m) {
    if (!weeks || weeks.length < 2) return '';
    var W = 640, H = 170, P = 26, bw = (W - P * 2) / weeks.length;
    var mx = Math.max(m ? m.ideal_rate * 1.4 : 6, 1);
    weeks.forEach(function (w) { mx = Math.max(mx, w.email_rate || 0, w.linkedin_rate || 0); });
    var y = function (v) { return H - P - (v / mx) * (H - P * 2); };
    var bars = weeks.map(function (w, k) {
      var x0 = P + k * bw + bw * 0.18, bW = bw * 0.3;
      var a = w.email_rate || 0, b = w.linkedin_rate || 0;
      return '<g><title>Week of ' + e(dShort(w.week)) + ': email ' + (w.email_rate === null ? 'none' : a + '% of ' + w.email_reached) + ', LinkedIn ' + (w.linkedin_rate === null ? 'none' : b + '% of ' + w.linkedin_reached) + '</title>' +
        '<rect x="' + x0 + '" y="' + y(a) + '" width="' + bW + '" height="' + Math.max(0, H - P - y(a)) + '" rx="3" fill="#C8961E"' + (w.email_reached ? '' : ' opacity=".25"') + '/>' +
        '<rect x="' + (x0 + bW + 3) + '" y="' + y(b) + '" width="' + bW + '" height="' + Math.max(0, H - P - y(b)) + '" rx="3" fill="#9B3B6E"' + (w.linkedin_reached ? '' : ' opacity=".25"') + '/>' +
        '<text x="' + (P + k * bw + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="9.5" fill="currentColor" opacity=".6">' + e(dShort(w.week)) + '</text></g>';
    }).join('');
    var t = m ? m.target_rate : 2.5;
    return '<section class="at-c"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div class="at-lbl">' + IC.chart + 'Reply rate, week by week</div><div class="at-leg"><span><i style="background:#C8961E"></i>Email</span><span><i style="background:#9B3B6E"></i>LinkedIn</span></div></div>' +
      '<svg class="at-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Reply rate by week for email and LinkedIn, with the ' + t + '% line">' +
      '<line x1="' + P + '" x2="' + (W - P) + '" y1="' + y(t) + '" y2="' + y(t) + '" stroke="#2E7D4F" stroke-dasharray="4 4" stroke-width="1.5"/><text x="' + (W - P) + '" y="' + (y(t) - 5) + '" text-anchor="end" font-size="11" fill="#2E7D4F">' + t + '% line</text>' + bars + '</svg>' +
      '<div class="at-note">By the week each person was first reached.</div></section>';
  }
  function accounts(A, label2) {
    if (!A || !A.totals.accounts) return '';
    var T = A.totals;
    var tile = function (l, n, s) { return '<div class="at-tile"><div class="at-lbl">' + l + '</div><div class="at-n">' + n + (s ? ' <small>' + s + '</small>' : '') + '</div></div>'; };
    var groups = { owner: A.by_owner, segment: A.by_segment, channel: A.by_channel };
    var gBtns = [['owner', 'By owner'], ['segment', 'By segment'], ['channel', 'By channel']].filter(function (g) { return (groups[g[0]] || []).length; });
    if (!groups[ST.group] || !groups[ST.group].length) ST.group = 'owner';
    var G = groups[ST.group] || [];
    var gt = '<div class="at-scroll"><table class="at-tbl"><thead><tr><th>' + (ST.group === 'owner' ? 'Owner' : ST.group === 'segment' ? 'Segment' : 'Channel') + '</th><th>Accounts</th><th>Reached</th><th>Engaged</th><th>Meetings</th><th>Handovers</th><th class="at-hide-sm">Coverage</th></tr></thead><tbody>' +
      G.map(function (g) { return '<tr><td>' + e(g.label) + '</td><td>' + g.accounts + '</td><td>' + g.reached + '</td><td>' + g.engaged + '</td><td>' + g.meetings + '</td><td>' + g.handovers + '</td><td class="at-hide-sm">' + g.coverage + '%</td></tr>'; }).join('') + '</tbody></table></div>';
    var counts = {}; A.rows.forEach(function (a) { counts[a.stage] = (counts[a.stage] || 0) + 1; });
    var fl = [['all', 'All', A.rows.length]].concat(Object.keys(STAGE).filter(function (k) { return counts[k]; }).map(function (k) { return [k, STAGE[k], counts[k]]; }));
    var rows = A.rows.filter(function (a) { return ST.filter === 'all' || a.stage === ST.filter; });
    var shown = ST.all ? rows : rows.slice(0, 25);
    var list = '<div class="at-scroll"><table class="at-tbl"><thead><tr><th>Account</th><th>Stage</th><th>People reached</th><th class="at-hide-sm">Channels</th><th class="at-hide-sm">Owner</th></tr></thead><tbody>' +
      shown.map(function (a) { return '<tr><td><b>' + e(a.name) + '</b>' + (a.domain || a.segment ? '<small>' + e([a.domain, a.segment].filter(Boolean).join(' · ')) + '</small>' : '') + '</td><td><span class="at-st ' + a.stage + '">' + (a.stage === 'handed' ? 'Handed to ' + e(label2) : STAGE[a.stage]) + '</span></td><td>' + a.reached + ' of ' + a.people + '</td><td class="at-hide-sm">' + [a.email ? 'Email' : '', a.linkedin ? 'LinkedIn' : ''].filter(Boolean).join(', ') + '</td><td class="at-hide-sm">' + e(a.owner || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      (rows.length > shown.length ? '<button class="g-btn sp-sm" type="button" data-at="all">Show all ' + rows.length + '</button>' : '') + (A.more ? '<div class="at-note">' + A.more + ' more not shown.</div>' : '');
    return '<h3 class="at-h2">Accounts</h3><div class="at-tiles">' + tile('Accounts', T.accounts) + tile('Reached', T.reached, T.accounts ? Math.round(T.reached / T.accounts * 100) + '%' : '') + tile('Engaged', T.engaged) + tile('With a meeting', T.meetings) + tile('Coverage', T.coverage + '%', 'people reached') + '</div>' +
      '<section class="at-c" style="display:grid;gap:10px"><div class="at-f" role="group" aria-label="Group accounts">' + gBtns.map(function (g) { return '<button type="button" data-atg="' + g[0] + '" class="' + (ST.group === g[0] ? 'on' : '') + '" aria-pressed="' + (ST.group === g[0]) + '">' + g[1] + '</button>'; }).join('') + '</div>' + gt + '</section>' +
      '<section class="at-c" style="display:grid;gap:10px"><div class="at-f" role="group" aria-label="Filter accounts">' + fl.map(function (f) { return '<button type="button" data-atf="' + f[0] + '" class="' + (ST.filter === f[0] ? 'on' : '') + '" aria-pressed="' + (ST.filter === f[0]) + '">' + f[1] + ' ' + f[2] + '</button>'; }).join('') + '</div>' + list + '</section>';
  }
  function mailboxes(L) {
    L = (L || []).filter(function (x) { return x.people || x.sends; });
    if (!L.length) return '';
    return '<h3 class="at-h2">Mailboxes</h3><section class="at-c at-scroll"><table class="at-tbl"><thead><tr><th>Mailbox</th><th>Sent</th><th>Replies</th><th>Bounced</th><th>Health</th></tr></thead><tbody>' +
      L.map(function (x) { return '<tr><td><b>' + e(x.main ? 'Main inbox' : (x.persona || x.email)) + '</b><small>' + e(x.main ? x.owner + (x.email ? ', ' + x.email : '') : x.email + (x.owner ? ', ' + x.owner : '')) + '</small></td><td>' + x.sends + '<small>' + pl(x.people, 'person', 'people') + '</small></td><td>' + x.replies + (x.rate !== null && x.rate !== undefined ? '<small>' + x.rate + '%</small>' : '') + '</td><td>' + x.bounces + (x.bounce_rate !== null && x.bounce_rate !== undefined ? '<small>' + x.bounce_rate + '%</small>' : '') + '</td><td><span class="at-hl ' + x.health.tone + '" title="' + e(x.health.label) + '">' + e(x.health.tone === 'good' ? 'Healthy' : x.health.label.split(':')[0]) + '</span></td></tr>'; }).join('') + '</tbody></table></section>';
  }
  function people(L, label2) {
    if (!L || !L.length) return '';
    var r = function (x) { return x.reached ? x.rate + '%<small>' + x.replies + ' of ' + x.reached + '</small>' : '<span style="color:var(--text3)">none</span>'; };
    return '<h3 class="at-h2">People</h3><section class="at-c at-scroll"><table class="at-tbl"><thead><tr><th>Owner</th><th>Email</th><th>LinkedIn</th><th>Positive</th><th>Meetings</th><th class="at-hide-sm">Handed to ' + e(label2) + '</th></tr></thead><tbody>' +
      L.map(function (u) { return '<tr><td><b>' + e(u.name) + '</b></td><td>' + r(u.email) + '</td><td>' + r(u.linkedin) + '</td><td>' + u.positive + '</td><td>' + u.meetings + '</td><td class="at-hide-sm">' + u.handovers + '</td></tr>'; }).join('') + '</tbody></table></section>';
  }
  function html(d, o) {
    var m = d.measure, H = d.headline, label2 = d.handover_label || 'your team';
    var kick = m ? (m.kind === 'pilot' ? 'Pilot' + (H.day && H.of ? ' · Day ' + Math.min(H.day, H.of) + ' of ' + H.of : '') + (H.ended ? ' · Ended' : '') : 'Live programme · since ' + dShort(m.start)) : 'Last 30 days';
    var title = (m && m.name) || (d.scope === 'me' ? 'Your scorecard' : 'Scorecard');
    var prog = m && m.kind === 'pilot' && H.of ? '<div class="at-prog" role="progressbar" aria-label="Pilot days gone" aria-valuemin="0" aria-valuemax="' + H.of + '" aria-valuenow="' + Math.min(H.day, H.of) + '"><span style="width:' + Math.min(100, Math.round(Math.min(H.day, H.of) / H.of * 100)) + '%"></span></div>' : '';
    var tools = '<div class="at-tools">' + (d.can_team && !d.viewer ? '<div class="at-seg" role="group" aria-label="Whose numbers"><button type="button" data-ats="org" class="' + (d.scope === 'org' ? 'on' : '') + '" aria-pressed="' + (d.scope === 'org') + '">Company</button><button type="button" data-ats="me" class="' + (d.scope === 'me' ? 'on' : '') + '" aria-pressed="' + (d.scope === 'me') + '">Mine</button></div>' : '') +
      '<span style="font-size:12px;color:#C8A86A">' + e(dShort(d.from)) + ' to ' + e(dShort(d.to)) + '</span><span style="flex:1"></span>' +
      '<button class="at-tb" type="button" data-at="refresh" aria-label="Refresh">' + IC.refresh + '</button>' + (d.can_set ? '<button class="at-tb" type="button" data-at="mail">' + IC.send + 'Weekly email</button>' : '') + '</div>';
    var T = d.totals;
    var tiles = '<div class="at-tiles">' +
      [['People reached', T.reached, T.both ? T.both + ' on both' : ''], ['Replies', T.replies, T.rate !== null ? T.rate + '%' : ''], ['Positive', T.positive, ''], ['Meetings', T.meetings, m && m.meetings_target ? 'of ' + m.meetings_target : ''], ['Handed to ' + label2, T.handovers, '']]
        .map(function (t) { return '<div class="at-tile"><div class="at-lbl">' + e(t[0]) + '</div><div class="at-n">' + t[1] + (t[2] ? ' <small>' + e(t[2]) + '</small>' : '') + '</div></div>'; }).join('') + '</div>';
    return '<div class="at-wrap"><header class="at-hd"><div class="at-k">' + e(kick) + '</div><h2 class="at-t" id="atTitle">' + e(title) + '</h2><div class="at-v">' + e(H.verdict) + '</div><ul class="at-ls">' + H.lines.map(function (l) { return '<li>' + e(l) + '</li>'; }).join('') + '</ul>' + prog + tools + '</header>' +
      '<div class="at-ch">' + chTile('Email', IC.mail, d.channels.email, m, false, label2) + chTile('LinkedIn', IC.li, d.channels.linkedin, m, true, label2) + '</div>' + tiles + trend(d.weeks, m) +
      accounts(d.accounts, label2) + mailboxes(d.mailboxes) + people(d.users, label2) +
      '<p class="at-note">Reply rate: of the people first reached in this window on a channel, how many answered on it. Out of office and bounces are not replies.' + (d.viewer ? ' This login is view only.' : '') + '</p></div>';
  }
  function wire(host) {
    host.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b || !host.contains(b)) return;
      if (b.dataset.ats) { ST.scope = b.dataset.ats; load(host); return; }
      if (b.dataset.atf) { ST.filter = b.dataset.atf; ST.all = false; paint(host); return; }
      if (b.dataset.atg) { ST.group = b.dataset.atg; paint(host); return; }
      if (b.dataset.at === 'all') { ST.all = true; paint(host); return; }
      if (b.dataset.at === 'refresh') { load(host); return; }
      if (b.dataset.at === 'mail') { mailSheet(); return; }
    };
  }
  function paint(host) { if (ST.data) { host.innerHTML = html(ST.data); } }
  async function load(host) {
    host.setAttribute('aria-busy', 'true');
    if (!ST.data) host.innerHTML = '<div class="at-c" style="padding:30px;text-align:center;color:var(--text3)">Counting…</div>';
    var d = await call('at_scorecard', { scope: ST.scope });
    host.removeAttribute('aria-busy');
    if (!d || !d.ok) { host.innerHTML = '<div class="at-c">' + e((d && d.error) || 'Could not load the scorecard.') + '</div>'; return null; }
    ST.data = d; ST.scope = d.scope; paint(host); wire(host);
    return d;
  }
  window.atRender = function (host, d) { ST.data = d; ST.scope = d.scope; paint(host); wire(host); };

  // The scorecard as a full sheet, from the SAMpaign home or the email link.
  window.atOpenScorecard = function () {
    var old = document.getElementById('atDw'); if (old) old.remove();
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = 'atDw';
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-labelledby="atTitle"><button class="at-x" type="button" aria-label="Close">' + IC.x + '</button><div id="atHost"></div></div>';
    var close = function () { dw.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (ev) { if (ev.key === 'Escape') close(); };
    dw.addEventListener('click', function (ev) { if (ev.target === dw || ev.target.closest('.at-x')) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(dw);
    ST.data = null;
    load(document.getElementById('atHost')).then(function () { var x = dw.querySelector('.at-x'); if (x) x.focus(); });
  };

  // The weekly email: see it, then send it.
  async function mailSheet() {
    var p = await call('at_weekly_preview', {});
    if (!p || !p.ok) { toast((p && p.error) || 'Could not build the email.', true); return; }
    var dw = document.createElement('div'); dw.className = 'at-dw'; dw.id = 'atMailDw'; dw.style.zIndex = 9800;
    dw.innerHTML = '<div class="at-sh" role="dialog" aria-modal="true" aria-label="Weekly email" style="width:min(680px,100%);display:grid;gap:10px">' +
      '<h3 style="margin:0">Weekly email</h3><div class="at-note">It goes every Monday from 9, their time, to the people set in the measure. Send this week\'s now if you like.</div>' +
      '<label class="at-note" for="atMailTo">To</label><input class="at-in" id="atMailTo" value="' + e((p.to || []).join(', ')) + '" placeholder="name@company.com, another@company.com">' +
      '<div style="font-size:13px"><b>' + e(p.subject) + '</b></div><iframe class="at-mail" sandbox="" title="Email preview"></iframe>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end"><button class="g-btn" type="button" data-x>Close</button><button class="g-btn sp-gold" type="button" id="atMailGo">Send now</button></div></div>';
    document.body.appendChild(dw);
    dw.querySelector('iframe').srcdoc = p.html;
    dw.addEventListener('click', function (ev) { if (ev.target === dw || ev.target.closest('[data-x]')) dw.remove(); });
    document.getElementById('atMailGo').onclick = async function () {
      var to = document.getElementById('atMailTo').value.split(/[,;\s]+/).filter(Boolean);
      if (!to.length) { toast('Add at least one address.', true); return; }
      this.disabled = true; this.textContent = 'Sending…';
      var r = await call('at_weekly_send', { send: true, to: to });
      if (!r || !r.ok) { this.disabled = false; this.textContent = 'Send now'; toast((r && r.error) || 'Did not send', true); return; }
      dw.remove(); toast('Sent to ' + r.sent_to.length + (r.sent_to.length === 1 ? ' person' : ' people'));
    };
  }

  // The SAMpaign home: a line on the programme, and the way in.
  async function banner() {
    var host = document.getElementById('sampaignManualSection'); if (!host || document.getElementById('atBan')) return;
    var b = document.createElement('div'); b.id = 'atBan'; b.className = 'at-ban';
    b.innerHTML = '<span style="color:var(--c-accent-text,#8A6408)">' + IC.chart + '</span><div class="at-bt"><b>Scorecard</b><div>Email against LinkedIn, by mailbox, person and account.</div></div><button class="g-btn sp-sm sp-gold" type="button">Open scorecard</button>';
    host.insertBefore(b, host.firstChild);
    b.querySelector('button').onclick = function () { window.atOpenScorecard(); };
    var mg = await call('at_measure_get', {});
    if (!mg || !mg.ok || !mg.measure) return;
    var d = await call('at_scorecard', {});
    if (!d || !d.ok || !document.getElementById('atBan')) return;
    var H = d.headline, m = d.measure, E = d.channels.email, L = d.channels.linkedin;
    var kick = (m.name || (m.kind === 'pilot' ? 'Pilot' : 'Programme')) + (H.day && H.of ? ' · Day ' + Math.min(H.day, H.of) + ' of ' + H.of : '');
    b.querySelector('.at-bt').innerHTML = '<b>' + e(kick) + '</b><div>' + e(H.verdict) + ' Email ' + (E.reached ? E.rate + '%' : 'not started') + ', LinkedIn ' + (L.reached ? L.rate + '%' : 'not started') + ', ' + e(pl(d.totals.meetings, 'meeting') + (m.meetings_target ? ' of ' + m.meetings_target : '')) + '.</div>';
  }
  if (typeof window.loadSampaignWorkspace === 'function' && !window.loadSampaignWorkspace._at) {
    var origWs = window.loadSampaignWorkspace;
    window.loadSampaignWorkspace = function () { var r = origWs.apply(this, arguments); try { banner(); } catch (_e) {} return r; };
    window.loadSampaignWorkspace._at = true;
  }

  // A view-only login opens straight onto the scorecard and nothing else.
  // A viewer's app stays quiet: background checks that a viewer may not make
  // are answered here instead of asking the server.
  var VIEW_OK = { at_scorecard: 1, at_measure_get: 1, get_org_config: 1, get_email_provider: 1, get_user_connections: 1 };
  function quietViewer() {
    if (window.fetch._at) return;
    var of = window.fetch;
    window.fetch = function (input, init) {
      try {
        var u = typeof input === 'string' ? input : (input && input.url) || '';
        if (/\/functions\/v1\/sam-gmail-signals/.test(u) && typeof profile !== 'undefined' && profile && profile.role === 'viewer') {
          var a = ''; try { a = JSON.parse((init && init.body) || '{}').action || ''; } catch (_e) {}
          if (!VIEW_OK[a]) return Promise.resolve(new Response(JSON.stringify({ ok: false, viewer: true, error: 'This login can view the scorecard only.' }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
        }
      } catch (_e) {}
      return of.apply(this, arguments);
    };
    window.fetch._at = true;
  }
  function viewer() {
    quietViewer();
    try { _splashDone = true; hideSplash(true); } catch (_e) {}
    var s = document.getElementById('atViewerScreen');
    if (!s) { s = document.createElement('div'); s.id = 'atViewerScreen'; s.className = 'screen at-vs'; document.body.appendChild(s); }
    var org = (typeof profile !== 'undefined' && profile && profile.org_name) || '';
    s.innerHTML = '<div class="at-vbar"><span class="at-logo">SamoraOS</span><small>' + e(org) + '</small><span class="sp"></span><span class="at-hl good" style="display:inline-flex;gap:4px;align-items:center">' + IC.eye + 'View only</span>' +
      '<button class="at-tb" type="button" id="atOut">' + IC.out + 'Sign out</button></div><main class="at-vmain" id="atVHost"></main>';
    showScreen('atViewerScreen');
    document.body.classList.add('at-viewer');
    document.getElementById('atOut').onclick = function () { document.body.classList.remove('at-viewer'); try { doLogout(); } catch (_e) { location.reload(); } };
    ST.data = null; ST.scope = 'org';
    load(document.getElementById('atVHost'));
  }
  window.atViewerMode = viewer;
  if (typeof window.launchApp === 'function' && !window.launchApp._at) {
    var origLaunch = window.launchApp;
    window.launchApp = function () {
      if (typeof profile !== 'undefined' && profile && profile.role === 'viewer') return viewer();
      var r = origLaunch.apply(this, arguments);
      try { if (/[?&]scorecard=1/.test(location.search)) setTimeout(function () { window.atOpenScorecard(); }, 800); } catch (_e) {}
      return r;
    };
    window.launchApp._at = true;
  }
})();
