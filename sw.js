// ── SamoraOS Service Worker ──────────────────────────────────────
// BUMP THIS VERSION NUMBER every time you push an update.
const VERSION = 'v1.0.76';   // 1.0.76 (Drop BT): Today so far (emails, profile visits, invites, messages, replies) with what waits for you; task counts open their tasks; meetings with a date tile and buttons; LinkedIn only SAMpaigns never look up emails; SAM-TAM finds 10 and reads top 10.   // 1.0.75 (Drop BS, patch 1): Find people and the plan fit a small laptop screen with their buttons in view; Schedule and Find people say SAM is working at once.   // 1.0.74 (Drop BS): Schedule opens SAM's plan and always says what happened; SAM-TAM uses the company database by default, reads private or government and misspelt kinds, says when results are not a live search, keeps older searches apart; Find people reads university, hospital and African titles.   // 1.0.73 (Drop BR): meetings from SamoraOS: replies that ask to meet, free times, Send times, Book, Move, People, Cancel, Propose a new time, a pick-a-time page.   // 1.0.72 (Drop BP): Get phone asks Apollo for the number and shows it when it arrives, with the cost first; Find numbers for picked people; pausing keeps what was waiting and asks once; paused work shown apart everywhere; Today asks to update an old LinkedIn plugin.   // 1.0.71 (Drop BO): Today says when LinkedIn stopped for the day, why, and Try again; the plan question once; Outbox shows each email's invite, held invites with Fix and Send without a note, and Send this invite now; People shows picked, written and not written with one button to write them; the inbox test; a setting that did not save is named.   // 1.0.70 (Drop BN, patch 1): Edit sequence follows what really went out, and new steps start from today; LinkedIn hours can run past midnight.   // 1.0.69 (Drop BN): one Outbox (Waiting for you, Scheduled, Gone) with who each email is from and why each time; the plan before you approve; move, hold, pause dates; LinkedIn hours past midnight and tonight as well; results where every number opens its list; Find people asks first; WhatsApp from your own phone; Practice; your time zone; your team for managers.   // 1.0.68 (Drop BM): Find people finds people and reveals only the best few; committees are optional; signals show how strong they are and what LinkedIn changed; screens open faster.   // 1.0.67 (Drop BL, patch 2): Look for news again, for every account or one, from the SAMpaign.   // 1.0.66 (Drop BL, patch 1): the same tabs on every SAMpaign (Accounts, People, Sequence, Replies, Overview, Insights); Today reviews first emails and follow-ups together and approves them in one go.   // 1.0.65 (Drop BL): People in each SAMpaign, one state each, with tick, approve and set aside for many at once; Today reminds you who is waiting for your decision; each person says what has already gone.   // 1.0.64 (Drop BJ): each draft says what kind of first email it is (recent news, older news, or written for the industry); a ticked person's LinkedIn note shows while SAM writes it.   // 1.0.63 (Drop BK): a risky address says what it means and offers the address written the company's way, one click for a whole company; LinkedIn replies are not counted as email replies.   // 1.0.62 (Drop BG): what SAM has read on LinkedIn at each account, and the owner's plugin reads the others; js/app-as.js shipped again.   // 1.0.61 (Drop BE): research that always runs, with what it is doing now; SAM says when it could not check an account and when it tries again; links a person opened.   // 1.0.60 (Drop BD): one screen per SAMpaign, a list of accounts; one view per account; the app updates itself and keeps your place.   // 1.0.59 (Drop BC): Review cards say who checked a page SAM could not open, how old a signal is, and when SAM first found it.   // 1.0.58 (Drop BB): one review per account, Approve, Fix or Not this one; work history from the data provider; new in role and came from a customer; signals a customer would approve.   // 1.0.57 (Drop BA): person signals that are real; the whole profile read and said, posts read or said why not, Genuine and Not genuine for people, both signals in the copy.   // 1.0.56 (Drop AZ): signals first; every first email and invite note opens from a signal the rep marked Genuine, with what it was built on; cancelled items out of sight.   // 1.0.55 (Drop AY): buying committees per account, roles as seats learned from wins, one allowance, emails revealed when SAM writes.   // 1.0.54 (Drop AX): who SAM writes to by role tier, the account angle, calibration on the first 5, who can change who to hunt.   // 1.0.53 (Drop AW): Ready to go live with one-click fixes, who to hunt with its source, Will send as, park and restore, split and copy, Find people that says what it will do, research-first writing, change notes with Undo.   // 1.0.52 (Drop AV): re-engaging accounts, templates, the programme summary, buying signals, the nearest owner, marked address guesses.   // 1.0.51 (Drop AU): named-account programmes, the guided setup with Ready to send, accounts with status, coverage and Not now.   // 1.0.50 (Drop AT): the scorecard, email against LinkedIn against the line, by mailbox, person and account; a view-only login.   // 1.0.49 (Drop AS): partner SAMpaigns say so in their header; SAM recruits partners, not buyers.   // 1.0.48 (Drops AQ and AR): hand a hot lead to the customer's team in one click; SAM answers common replies from their playbook; Brazilian Portuguese and Latin American Spanish.   // 1.0.47 (Drop AP): several inboxes for one person, each with its own sender name, signature, footer and caps.   // 1.0.46 (Drop AN): only the channels a company has; SAM rewrites its own notes; invites by LinkedIn's invite page.   // 1.0.45 (Drop AM): call or WhatsApp in one box, in their time; SAM writes the WhatsApp, the rep sends it.   // 1.0.44 (Drop AL): held LinkedIn notes shown and sent from the SAMpaign; steps Chrome slept through go again.   // 1.0.43 (Drop AJ): deals SAM spots outside SAMpaigns, Tell SAM, your meetings with Join.   // 1.0.42 (Drop AI): stuck LinkedIn steps with one fix each; email, LinkedIn and calls in their own time.     // 1.0.41 (Drop AH): People across SAMpaigns, one live SAMpaign per person, Outbox, Today by type, Ask SAM, starters, account activity.   // 1.0.40 (Drop AG): Met with sales, the sales sheet filled in, Brevo.   // 1.0.39 (Drop AF): the proof your goal names, a fair SAM-TAM score, signature check, search wider.   // 1.0.38 (Drop AE): Professor SAM, Usage with week and month, morning invites, Add Samora to Chrome.   // 1.0.37 (Drop AD): LinkedIn only, LinkedIn follow-ups, writing to executives like a person.   // 1.0.36 (Drop AC): calmer Today, research in the launch plan, welcome backs, send again in one tap.   // 1.0.35 (Drop AA): Research first, SAM reads each profile before it writes.   // 1.0.34 (Drop Z2): the send plan you can change, notifications, SAM-TAM only what fits.   // 1.0.33 (Drop Z1): search SAMpaigns by person or company.   // 1.0.32 (Drop Z): the deal room, pause a company or person, health from evidence.   // 1.0.31 (Drop Y): conversations become deals, holds, funnel.   // 1.0.30 (Drop X): writing in the background, English beside, demos, targeting.   // 1.0.29 (Drop W): send check, held and blocked emails, send safety.   // 1.0.28 (Drop U3): instant warm start, links from email land on the list.   // 1.0.27 (Drop U1): mailbox check names the failing step.   // 1.0.26 (Drop U): leader daily pulse, mailbox banner, catch up.   // 1.0.25 (Drop T): deals in motion, from meeting notes, proposals and answers.   // 1.0.24 (Drop S1): write all notes and emails in one go, in parallel.   // 1.0.23 (Drop S): rewrite all, remove from a running SAMpaign, SAMpaign size, SAM-TAM quality. 1.0.22 (Drop R1): finding people in a list counts each company once. 1.0.21 (Drop R): outreach in Thai and other languages; the admin export opens everywhere. 1.0.20 (Drop Q): ZoomInfo, discovery and intent on rules. 1.0.19 (Drop P): research first, write like a person. 1.0.18 (Drop O2): SAM Power and SAM Full Power. 1.0.17 (Drop O): one replies inbox, email and LinkedIn. 1.0.16 (Drop M): replies SAM answers. 1.0.15 (Drop L): new release number on the app files. 1.0.14 (Drop K): the app is five versioned files; each is kept until the next release.
// 1.0.13 note:   // 1.0.13: new icons. Same filenames as the old ones, so without a bump the cache keeps serving the placeholder S.
const CACHE = `samoratrack-${VERSION}`;

const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/favicon.svg',
];
// The app's JavaScript is not precached: index.html asks for /js/app-1.js?v=<release>
// and the handler below keeps each versioned file the first time it is fetched.

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          })
      )
    ).then(() => {
      return self.clients.claim();
    }).then(() => {
      return self.clients.matchAll({ type: 'window' }).then(clients => {
        clients.forEach(client => {
          client.postMessage({ type: 'SW_UPDATED', version: VERSION });
        });
      });
    })
  );
});

// ── Web Push ─────────────────────────────────────────────────────────
// Show a notification when the server pushes one (even if the app is closed).
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { title: 'SamoraOS', body: event.data ? event.data.text() : '' }; }
  const title = data.title || 'SamoraOS';
  const options = {
    body: data.body || '',
    icon: data.icon || '/icons/icon-192.png',
    badge: '/icons/icon-96.png',
    tag: data.tag || undefined,          // same tag replaces an existing notification
    renotify: !!data.tag,
    data: { url: data.url || '/' },
    requireInteraction: !!data.requireInteraction
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// Focus an existing tab (or open one) and navigate to the notification's URL.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      for (const client of clients) {
        if ('focus' in client) {
          if ('navigate' in client && target !== '/') { client.navigate(target).catch(() => {}); }
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    // Drop BD: the page itself is never taken from the browser's HTTP cache, so a new release shows at once.
    event.respondWith(
      fetch(request.url, { cache: 'no-store', credentials: 'same-origin' })
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, clone));
          return response;
        })
        .catch(() => {
          return caches.match('/index.html');
        })
    );
    return;
  }

  if (
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('anthropic.com') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('google.com') ||
    url.protocol === 'chrome-extension:'
  ) {
    event.respondWith(fetch(request));
    return;
  }

  // ── App JS: network-first, cache as fallback ────────────────────────────
  // The generic handler below is cache-first with no revalidation, which was
  // safe while all the JS lived inline in index.html: navigations are
  // network-first, so a deploy shipped fresh code immediately whether or not
  // VERSION was bumped.
  //
  // Now that the app is /js/app.js, cache-first would pin a returning user to
  // whatever JS they downloaded first — new HTML running against old code —
  // until someone remembered to bump VERSION. That failure is silent and
  // would look like "the feature I just shipped doesn't exist for some
  // users". Network-first removes the dependency on remembering; the cache
  // still answers when the network doesn't, so offline is unaffected.
  // Drop K: a versioned file (?v=<release>) never changes, so it is served
  // from the cache with no network round trip. A new release has a new ?v=,
  // which is a different request, so it is fetched fresh.
  if (url.origin === self.location.origin && url.pathname.startsWith('/js/') && url.searchParams.has('v')) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, clone));
        }
        return response;
      }))
    );
    return;
  }
  if (url.origin === self.location.origin && url.pathname.startsWith('/js/')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE).then(cache => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});
