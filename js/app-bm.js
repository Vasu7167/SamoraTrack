// Drop BM (21 Dec 2026): faster screens.
// The same read asked for twice at once is asked once; a read answered in the last few
// seconds is answered from memory. Any change (a write) clears what is kept, so nothing
// shown is older than the last thing the rep did.
(function () {
  if (typeof window._sampEdge !== 'function' || window._sampEdge._bm) return;
  // Reads only. Each with how long an answer stays good, in ms (0: shared while in flight only).
  var READ = {
    demo_status: 15000, get_coach: 15000, get_sampaign_proof: 15000, get_sampaign_tasks: 8000, get_my_calendar: 15000,
    bd_today: 5000, get_notifications: 8000, my_mailbox_health: 30000, ay_committees: 10000, aw_ready: 8000, aw_targeting: 10000,
    aw_send_as: 15000, ax_cal_get: 10000, get_sampaign_research: 10000, get_email_signature: 60000, sampaign_mailboxes_get: 15000,
    sampaign_partner_get: 15000, get_org_setting: 30000, get_org_config: 30000, get_user_kv: 15000, at_measure_get: 15000,
    au_accounts_list: 10000, aw_changes: 8000, get_calendar_window: 15000, get_relationship_coverage: 15000, get_meeting_prep: 15000,
    list_team_feed: 8000, get_email_provider: 30000, mailboxes_list: 15000, get_user_connections: 30000, az_get: 5000, az_built_get: 10000,
    az_progress: 0, be_progress: 0, bd_accounts: 0, bd_people: 0, get_sampaign_overview: 0, list_sampaign_contacts: 0, list_sampaigns: 0,
    get_sampaign_home: 0, bb_review: 0, get_sampaign_linkedin: 0, list_sampaign_scheduled_sends: 0, get_outbox: 0, av_email_guess: 0,
    bn_outbox: 0, bn_results: 0, bn_li_state: 0, bn_ready: 0, bn_others: 0, bn_practice: 0, bn_cfg: 0, bn_targets: 0, bn_team: 0, bn_rep_tz: 0, bn_pause_get: 0,
    bo_li_today: 0, bo_unwritten: 0, bo_changed: 0
  };
  var inflight = {}, kept = {};
  var orig = window._sampEdge;
  function key(action, body) { try { return action + '|' + JSON.stringify(body || {}); } catch (_e) { return null; } }
  function copy(d) { try { return typeof structuredClone === 'function' ? structuredClone(d) : JSON.parse(JSON.stringify(d)); } catch (_e) { return d; } }
  // bd_accounts with kick starts work on the server: shared while in flight, never kept.
  var w = async function (action, body) {
    if (!Object.prototype.hasOwnProperty.call(READ, action)) { kept = {}; return orig.apply(this, arguments); }
    if (body && (body.confirm || body.undo || body.set || body.do || body.save || body.apply)) { kept = {}; return orig.apply(this, arguments); }
    var k = key(action, body);
    if (!k) return orig.apply(this, arguments);
    var ttl = READ[action];
    var hit = kept[k];
    if (hit && ttl > 0 && Date.now() - hit.at < ttl) return copy(hit.d);
    if (!inflight[k]) {
      var self = this, args = arguments;
      inflight[k] = Promise.resolve(orig.apply(self, args)).then(function (d) {
        delete inflight[k];
        if (ttl > 0 && d && d.ok !== false && !d._stopped) kept[k] = { at: Date.now(), d: d };
        return d;
      }, function (er) { delete inflight[k]; throw er; });
    }
    return copy(await inflight[k]);
  };
  w._bm = true;
  w._bmClear = function () { kept = {}; };
  window._sampEdge = w;
  try { _sampEdge = w; } catch (_e) { /* the global is the window property */ }
})();
