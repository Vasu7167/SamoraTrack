// Drop BS (29 Dec 2026): smoother runs, found on Hono's first week.
// 1. Schedule always does something: it opens SAM's plan (the same one Review uses) and says why when nothing goes.
// 2. SAM-TAM uses the company database by default when Apollo is connected (the box can still be unticked).
// 3. SAM-TAM says plainly when results came from SAM's own knowledge, and when some were found before.
// 4. Older searches sit folded under the results, are labelled as older, and hide after an error.
// 5 (patch 1). Dialogs fit a small laptop screen and keep their buttons in view (Find people, the plan).
// 6 (patch 1). Schedule and Find people say "SAM is working…" at once instead of looking frozen.
(function () {
  'use strict';
  if (window._bsLoaded) return; window._bsLoaded = true;
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, bad) { try { showToast(m, bad ? 'error' : undefined); } catch (_e) {} }
  function pl(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  var CSS = '.bs-old{margin-top:12px}.bs-old>summary{cursor:pointer;list-style:none;font-size:13px;color:var(--text2,#666);padding:4px 0}.bs-old>summary::-webkit-details-marker{display:none}' +
    '.bs-old>summary b{color:var(--text,#222)}.bs-old ul{margin:8px 0 0;padding:0;list-style:none}.bs-old li{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--border,#eee)}' +
    '.bs-old li small{display:block;color:var(--text2,#777);font-size:12px}.bs-note{margin:10px 16px;padding:9px 12px;border-radius:8px;background:var(--bg2,#faf6ea);font-size:12.5px;line-height:1.45}' +
    // 5. Dialogs fit a small laptop screen, and their buttons stay in view.
    '.bn-md{max-height:calc(100dvh - 12vh);overflow:auto}.bn-md .act{position:sticky;bottom:-14px;background:var(--card,#fff);padding:10px 0 4px;margin-bottom:-4px;z-index:2}' +
    '.bn-scroll{max-height:min(46vh,calc(100dvh - 330px));min-height:120px}' +
    '#awFindDw .at-sh{max-height:calc(100dvh - 48px);overflow:auto}#awFindDw .aw-sc{max-height:min(46vh,calc(100dvh - 300px));min-height:120px}' +
    '#awFindDw .aw-sc+div{position:sticky;bottom:-16px;background:var(--bg,var(--surface,#fff));padding:10px 0 6px;z-index:2}' +
    // 6. A step that takes a while says so at once.
    '.bs-wait{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:10100;background:var(--card,#fff);color:var(--text,#222);border:1px solid var(--border,#ddd);border-radius:999px;padding:10px 18px;box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:13px;display:flex;gap:10px;align-items:center}' +
    '.bs-wait i{width:14px;height:14px;border-radius:50%;border:2px solid #e8b84b;border-top-color:transparent;animation:bsSpin .8s linear infinite}@keyframes bsSpin{to{transform:rotate(360deg)}}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

  // ── 6. A step that takes a while says so at once, until its screen opens ──
  function wait(text, untilSel) {
    var el = document.createElement('div'); el.className = 'bs-wait'; el.setAttribute('role', 'status'); el.innerHTML = '<i></i><span>' + e(text) + '</span>';
    document.body.appendChild(el);
    var mo = null, gone = false;
    var stop = function () { if (gone) return; gone = true; try { el.remove(); } catch (_e) {} if (mo) mo.disconnect(); };
    if (untilSel) { mo = new MutationObserver(function () { if (document.querySelector(untilSel)) stop(); }); mo.observe(document.body, { childList: true }); }
    setTimeout(stop, 90000);
    return stop;
  }

  // ── 1. Schedule ──
  function bsSchedule() {
    if (typeof window.planSampaignDrafts !== 'function' || window.planSampaignDrafts._bs) return;
    var base = window.planSampaignDrafts;
    var w = async function (campaignId, startAt, launch) {
      // A chosen start time keeps the day by day planner; no BN layer means the old screen.
      if (startAt || !window._sampEdge || !window._sampEdge._bn) return base.apply(this, arguments);
      var stopW = wait('SAM is working out the plan…', '.bn-ov');
      var r;
      try { r = await window._sampEdge('schedule_sampaign_drafts', { campaign_id: campaignId, launch: launch || window._sampLaunch || 1 }); } finally { stopW(); }
      if (r && r.bn_cancel) return r;
      if (!r || !r.ok) { toast((r && r.error) || 'SAM could not schedule this just now. Nothing was sent. Try again in a minute.', true); return r; }
      var n = r.scheduled || r.approved || 0;
      toast(n ? 'Scheduled ' + pl(n, 'email') + (r.line ? '. ' + r.line : '') : (r.note || 'Nothing is waiting for approval in this step.'));
      try { loadSampaignSendQueue(campaignId); } catch (_e) {}
      try { if (window._sampOpenId === campaignId) _sampRefreshOpen(); } catch (_e) {}
      return r;
    };
    w._bs = true;
    window.planSampaignDrafts = w; try { planSampaignDrafts = w; } catch (_e) {}
  }

  // ── 2. The company database by default ──
  function bsDb() {
    if (typeof window._g26TamApollo !== 'function' || window._g26TamApollo._bs) return;
    var w = async function () {
      var T = window._g19Tam; if (!T || T.apollo !== undefined) return;
      T.apollo = false;
      try {
        var d = await window._sampEdge('get_enrichment_status', {});
        var p = (d && d.providers) || {};
        T.apollo = !!(p.apollo_org || p.apollo_user);
        var v = null; try { v = localStorage.getItem(_g26TamDbKey()); } catch (_e) {}
        // On unless this person unticked it before.
        T.useDb = T.apollo && v !== '0';
      } catch (_e) { T.apollo = false; }
      if (T.apollo) _g19TamRender();
    };
    w._bs = true;
    window._g26TamApollo = w; try { _g26TamApollo = w; } catch (_e) {}
  }

  // ── 3 and 4. What the results are, and older searches kept apart ──
  function oldHtml(T) {
    if (!T || !T.batches || !T.batches.length || T.res || T.busy || T.err) return '';
    return '<details class="sp-card sp-pad bs-old g24-tamE"><summary><b>Older searches</b> (' + T.batches.length + '), not this one. Open to pick from them.</summary><ul>' +
      T.batches.map(function (b, i) {
        var v = (b.candidates || []).filter(function (x) { return x.verified; }).length;
        return '<li><div><b>' + e(b.query || 'Earlier search') + '</b><small>' + pl((b.candidates || []).length, 'company', 'companies') + (v ? ', ' + v + ' with a checked website' : '') + (typeof _spAgo === 'function' ? ' · ' + e(_spAgo(b.created_at)) : '') + '</small></div>' +
          '<button class="g24-btn" type="button" onclick="g24TamShow(' + i + ')">Show</button></li>';
      }).join('') + '</ul></details>';
  }
  function bsTam() {
    if (typeof window._g24TamEarlierHtml === 'function' && !window._g24TamEarlierHtml._bs) {
      var baseE = window._g24TamEarlierHtml;
      var wE = function (T) {
        if (T && T.batches) T.batches.forEach(function (b) { if (b.before_fit_check && !b._z2) { b._z2 = true; b.query = (b.query || 'Earlier search') + ' (older search, checked less strictly: look before you use it)'; } });
        try { return oldHtml(T); } catch (_e) { return baseE(T); }
      };
      wE._bs = true; wE._z2 = true;
      window._g24TamEarlierHtml = wE; try { _g24TamEarlierHtml = wE; } catch (_e) {}
    }
    if (typeof window._g19TamRender === 'function' && !window._g19TamRender._bs) {
      var baseR = window._g19TamRender;
      var wR = function () {
        var out = baseR.apply(this, arguments);
        try {
          var T = window._g19Tam, r = T && T.res;
          var box = document.querySelector('.g19-tamres');
          if (r && box && !r.earlier) {
            var notes = [];
            if (r.found_by === 'knowledge' || r.live_off) notes.push('<b>Not a live search.</b> SAM’s live web search is off, so these came from what SAM already knows. Only the ones marked Website checked are confirmed. ' + (T.apollo ? 'Tick Use your Apollo company database for live company data.' : 'Connect a company database (Apollo or ZoomInfo) for live company data.'));
            if (r.already_found) notes.push(pl(r.already_found, 'company was', 'companies were') + ' found by an earlier search and ' + (r.already_found === 1 ? 'is' : 'are') + ' shown again, not added twice.');
            if (r.own === 'private') notes.push('Private only: SAM left out government, central and state run organisations.');
            if (notes.length) {
              Array.prototype.forEach.call(box.querySelectorAll('.sp-small'), function (el) { if (/Live web search was not available/.test(el.textContent || '')) el.remove(); });
              var n = document.createElement('div'); n.className = 'bs-note'; n.innerHTML = notes.join('<br>');
              var head = box.firstElementChild; if (head && head.nextSibling) box.insertBefore(n, head.nextSibling); else box.appendChild(n);
            }
          }
        } catch (_e) {}
        return out;
      };
      wR._bs = true;
      window._g19TamRender = wR; try { _g19TamRender = wR; } catch (_e) {}
    }
  }
  function bsFind() {
    if (typeof window.g18FindPeople !== 'function' || window.g18FindPeople._bs) return;
    var baseF = window.g18FindPeople;
    var wF = async function () {
      var stopW = wait('SAM is checking who to look for…', '#awFindDw, .bn-ov');
      try { return await baseF.apply(this, arguments); } finally {
        stopW();
        try { var h = document.querySelector('#awFindDw h3'); if (h && /^1 accounts already have people/.test(h.textContent)) h.textContent = h.textContent.replace(/^1 accounts already have people/, '1 account already has people'); } catch (_e) {}
      }
    };
    wF._bs = true; wF._aw = baseF._aw;
    window.g18FindPeople = wF; try { g18FindPeople = wF; } catch (_e) {}
  }
  function all() { bsSchedule(); bsDb(); bsTam(); bsFind(); }
  all();
  // Some files load later and redefine these; take them again once the page is up.
  if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(all, 0); });
  window._bsTest = { all: all, oldHtml: oldHtml };
})();
