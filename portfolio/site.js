/* Daniel Kofi Agyei · portfolio script. Vanilla JS, no build step.
   Animations only touch opacity and transform. No scroll-driven layout changes. */
(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Selected work ----------
     To add a project: copy one object in PROJECTS, change the fields and
     point `href` at a new page in projects/. Cards render in array order.
     `visual` picks the little widget drawn inside the grey card
     (add a matching function to VISUALS, or leave it out for a plain card). */
  const PROJECTS = [
    {
      title: 'Hubtel GTM System',
      line: "Turned Ghana's gaming licence register into scored, routed leads with Clay, HubSpot and n8n",
      stats: [['46', 'brands'], ['32', 'MQLs'], ['6 of 34', 'contacts found']],
      tags: ['Clay', 'Claygent', 'HubSpot', 'n8n', 'Google Sheets', 'Slack'],
      href: 'projects/hubtel-gtm-system.html',
      visual: 'hubtel',
    },
  ];

  const VISUALS = {
    hubtel: () => `
      <div class="mini" aria-hidden="true">
        <div class="mini-head"><i></i>register → clay → hubspot → n8n</div>
        <div class="mini-row"><span>22BET</span><span class="pill meets">Meets</span></div>
        <div class="mini-row"><span>GOWIN21</span><span class="pill review">Needs review</span></div>
        <div class="mini-row"><span>MSPORT</span><span class="pill no">Doesn't meet</span></div>
        <div class="mini-bar"><span></span><span></span><span></span></div>
        <div class="mini-foot"><span>32 · 12 · 2</span><span>46 brands scored</span></div>
      </div>`,
  };

  const track = $('[data-work]');
  if (track) {
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    track.innerHTML = PROJECTS.map((p) => `
      <article class="work-card">
        <a class="work-visual" href="${esc(p.href)}" aria-label="${esc(p.title)}: read the case study">${p.visual && VISUALS[p.visual] ? VISUALS[p.visual]() : ''}</a>
        <div class="work-meta">
          <h3><a href="${esc(p.href)}">${esc(p.title)}</a></h3>
          <p>${esc(p.line)}</p>
          <ul class="stats">${p.stats.map(([n, l]) => `<li><b>${esc(n)}</b> ${esc(l)}</li>`).join('')}</ul>
          <ul class="tags" aria-label="Tools">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </article>`).join('') + `
      <article class="work-card slot-card">
        <a class="work-visual" href="https://www.linkedin.com/in/danielkofiagyei" data-mail aria-label="One slot open: email me">
          <div class="ghost">your pipeline<br>here?<small>1 slot open · say hi →</small></div>
        </a>
        <div class="work-meta"><h3>Next build</h3><p>Loading… (it could be yours)</p></div>
      </article>`;

    const prev = $('[data-work-prev]'), next = $('[data-work-next]');
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 400) + 20;
    const sync = () => {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* ---------- Email: never written out raw in the page ----------
     The address is put together here, only when the page runs, so it isn't
     sitting in the HTML for scrapers. Without JS the links fall back to LinkedIn. */
  const MAIL = ['danielkofia232', 'gmail.com'];
  const mailto = () => `mailto:${MAIL[0]}@${MAIL[1]}?subject=${encodeURIComponent('Hi Daniel 👋')}`;
  $$('a[data-mail]').forEach((a) => { a.href = mailto(); a.target = '_self'; });
  $$('button.mail-btn').forEach((b) => {
    const lbl = $('.lbl', b), orig = lbl.textContent;
    b.addEventListener('click', () => {
      if (b.classList.contains('sent')) return;
      b.classList.add('sent');
      lbl.textContent = 'Opening your mail app ✨';
      setTimeout(() => { window.location.href = mailto(); }, reduce ? 0 : 450);
      setTimeout(() => { b.classList.remove('sent'); lbl.textContent = orig; }, 2600);
    });
  });

  /* ---------- Toy 1: lead router (same rules as n8n/clay-to-sheet.json) ---------- */
  function route(scoreRaw, emailRaw) {
    const s = String(scoreRaw).trim(), e = String(emailRaw).trim();
    const missing = [];
    if (!s) missing.push('fit_score');
    if (!e) missing.push('email');
    if (missing.length) return { lane: 'review', why: `missing ${missing.join(' and ')}` };
    const n = Number(s);
    if (!Number.isFinite(n)) return { lane: 'review', why: 'fit_score is not a number' };
    const gap = n < 0 || n > 100;
    if (n >= 70) return { lane: 'hot', why: `fit_score ${n} is 70 or higher`, gap };
    return { lane: 'other', why: `fit_score ${n} is below 70`, gap };
  }

  function mountRouter(root) {
    root.innerHTML = `
      <div class="toy-ui">
        <div class="fields">
          <label>fit_score<input type="text" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="85" data-score aria-label="Fit score"></label>
          <label>email<input type="text" autocomplete="off" spellcheck="false" placeholder="lead@example.com" data-email aria-label="Email"></label>
        </div>
        <div class="lanes">
          <div class="lane" data-lane="hot"><b>hot</b><span class="puck" aria-hidden="true">🔥</span></div>
          <div class="lane" data-lane="other"><b>other</b><span class="puck" aria-hidden="true">📋</span></div>
          <div class="lane" data-lane="review"><b>review</b><span class="puck" aria-hidden="true">👀</span></div>
        </div>
        <p class="reason" aria-live="polite">waiting for a lead…</p>
      </div>`;
    const score = $('[data-score]', root), email = $('[data-email]', root), reason = $('.reason', root);
    const lanes = $$('.lane', root);
    const update = () => {
      if (!score.value.trim() && !email.value.trim()) {
        lanes.forEach((l) => l.classList.remove('on'));
        reason.textContent = 'waiting for a lead…';
        return;
      }
      const r = route(score.value, email.value);
      lanes.forEach((l) => l.classList.toggle('on', l.dataset.lane === r.lane));
      reason.innerHTML = `→ <b>${r.lane}</b> · ${r.why}` +
        (r.gap ? '<span class="gap">psst: the live flow doesn\'t range-check yet. Known gap, it\'s on the list.</span>' : '');
    };
    score.addEventListener('input', update);
    email.addEventListener('input', update);

    const type = async (input, text, speed, alive) => {
      input.value = '';
      for (const ch of text) { if (!alive()) return; input.value += ch; update(); await sleep(speed); }
      update();
    };
    return {
      async demo(alive) {
        const cases = [['85', 'kwabena@example.com'], ['40', 'efua@example.com'], ['85', '']];
        for (const [s, e] of cases) {
          if (!alive()) return;
          score.value = ''; email.value = ''; update();
          await sleep(350);
          await type(score, s, 140, alive);
          await type(email, e, 35, alive);
          if (!alive()) return;
          await sleep(1700);
        }
      },
      still() { score.value = '85'; email.value = 'kwabena@example.com'; update(); },
    };
  }

  /* ---------- Toy 2: signal tester (real test results) ---------- */
  const SIGNALS = {
    hiring: { label: 'Hiring posts', big: '0', unit: 'ICP matches', note: '13 LinkedIn postings in 30 days, 5 in Ghana, none in an ICP segment.', ok: false },
    tenders: { label: 'Public tenders', big: '0', unit: 'of 119', note: 'Open GHANEPS tenders about payments or collections. Zero.', ok: false },
    register: { label: 'Licence register', big: '46', unit: 'brands ✓', note: 'Licensed online betting brands. Public, bounded, always on. Hired.', ok: true },
  };

  function mountSignals(root) {
    root.innerHTML = `
      <div class="toy-ui">
        <div class="sig-btns" role="group" aria-label="Signals">
          ${Object.entries(SIGNALS).map(([k, v]) => `<button type="button" data-sig="${k}" aria-pressed="false">${v.label}</button>`).join('')}
        </div>
        <div class="sig-out" aria-live="polite"><span class="idle">pick a signal. no pressure.</span></div>
      </div>`;
    const out = $('.sig-out', root), btns = $$('[data-sig]', root);
    const show = (k) => {
      const v = SIGNALS[k];
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sig === k)));
      out.innerHTML = `<div class="pop"><div class="big"><span data-n>${v.big}</span><small>${v.unit}</small></div>
        <p>${v.note}</p><span class="verdict ${v.ok ? 'good' : 'bad'}">${v.ok ? '✓ winner' : '✗ dropped'}</span></div>`;
      const n = +v.big, el = $('[data-n]', out);
      if (n > 0 && !reduce) {
        const t0 = performance.now();
        const tick = (t) => { const p = Math.min((t - t0) / 700, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }
    };
    btns.forEach((b) => b.addEventListener('click', () => show(b.dataset.sig)));
    return {
      async demo(alive) {
        for (const k of Object.keys(SIGNALS)) { if (!alive()) return; show(k); await sleep(1900); }
      },
      still() { show('register'); },
    };
  }

  /* ---------- Toy 3: send a row Clay → n8n → Sheet + Slack ---------- */
  function mountPipe(root) {
    root.innerHTML = `
      <div class="toy-ui">
        <button type="button" class="send" data-send>📄 Volta Bet · fit_score 85 <span class="go">send →</span></button>
        <div class="track">
          <div class="node" data-n="clay"><span class="ic" aria-hidden="true">🧱</span>Clay</div>
          <div class="wire" aria-hidden="true"></div>
          <div class="node" data-n="n8n"><span class="ic" aria-hidden="true">⚙️</span>n8n<span class="note">hot</span></div>
          <div class="wire" aria-hidden="true"></div>
          <div class="outs">
            <div class="node" data-n="sheet"><span class="ic" aria-hidden="true">📗</span>Sheet<span class="note">+1 row</span></div>
            <div class="node" data-n="slack"><span class="ic" aria-hidden="true">💬</span>Slack<span class="note">🔥 hot lead</span></div>
          </div>
          <span class="packet p1" aria-hidden="true">85</span><span class="packet p2" aria-hidden="true">85</span>
        </div>
        <p class="pipe-status" aria-live="polite">one row, ready to go.</p>
      </div>`;
    const trackEl = $('.track', root), status = $('.pipe-status', root), btn = $('[data-send]', root);
    const nodes = Object.fromEntries($$('.node', root).map((n) => [n.dataset.n, n]));
    const p1 = $('.p1', root), p2 = $('.p2', root);
    let busy = false;

    const center = (el) => {
      const a = el.getBoundingClientRect(), b = trackEl.getBoundingClientRect();
      return [a.left - b.left + a.width / 2 - 13, a.top - b.top + a.height / 2 - 8];
    };
    const tf = ([x, y], s = 1) => `translate(${x}px,${y}px) scale(${s})`;
    const hit = (k) => nodes[k].classList.add('hit');
    const reset = () => Object.values(nodes).forEach((n) => n.classList.remove('hit'));

    async function send(alive = () => true) {
      if (busy) return; busy = true; reset();
      status.textContent = 'Clay: HTTP API column POSTs the row…';
      if (reduce) {
        ['clay', 'n8n', 'sheet', 'slack'].forEach(hit);
        status.textContent = 'n8n: fit_score 85 is 70 or higher → hot. Leads row added, Slack pinged 🔥';
        busy = false; return;
      }
      const c = center(nodes.clay), n = center(nodes.n8n), sh = center(nodes.sheet), sl = center(nodes.slack);
      hit('clay');
      const opts = { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' };
      const leg1 = [{ transform: tf(c, .6), opacity: 0 }, { transform: tf(c), opacity: 1, offset: .2 }, { transform: tf(n), opacity: 1 }];
      p1.animate(leg1, opts); await p2.animate(leg1, opts).finished;
      if (!alive()) { busy = false; return; }
      hit('n8n'); status.textContent = 'n8n: fit_score 85 is 70 or higher → hot';
      await sleep(450);
      const a1 = p1.animate([{ transform: tf(n), opacity: 1 }, { transform: tf(sh), opacity: 1, offset: .85 }, { transform: tf(sh, .4), opacity: 0 }], opts);
      const a2 = p2.animate([{ transform: tf(n), opacity: 1 }, { transform: tf(sl), opacity: 1, offset: .85 }, { transform: tf(sl, .4), opacity: 0 }], opts);
      await Promise.all([a1.finished, a2.finished]);
      hit('sheet'); hit('slack');
      status.textContent = 'Sheet: Leads row added · Slack: 🔥 hot lead alert';
      busy = false;
    }
    btn.addEventListener('click', () => send());
    return {
      async demo(alive) { if (!alive()) return; await send(alive); await sleep(2200); if (alive()) { reset(); status.textContent = 'one row, ready to go.'; } },
      still() { ['clay', 'n8n', 'sheet', 'slack'].forEach(hit); status.textContent = 'Sheet: Leads row added · Slack: 🔥 hot lead alert'; },
    };
  }

  /* ---------- Mount toys and let them play themselves ---------- */
  const MOUNTS = { router: mountRouter, signals: mountSignals, pipe: mountPipe };
  const toys = $$('[data-toy]').map((el) => ({ el, card: el.closest('.toy-card'), api: MOUNTS[el.dataset.toy](el) }));

  if (toys.length) {
    let stopped = reduce;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      toys.forEach((t) => t.card && t.card.classList.add('stopped'));
    };
    toys.forEach((t) => ['pointerdown', 'keydown', 'focusin'].forEach((ev) => t.card.addEventListener(ev, stop)));

    if (reduce) {
      toys.forEach((t) => { t.card.classList.add('stopped'); t.api.still(); });
    } else {
      // Only play while the toys are on screen.
      const vis = new IntersectionObserver((es) => es.forEach((e) => {
        const t = toys.find((x) => x.card === e.target);
        if (t) t._in = e.isIntersecting;
      }), { threshold: 0.25 });
      toys.forEach((t) => vis.observe(t.card));
      (async () => {
        await sleep(900);
        while (!stopped) {
          while (!toys.some((t) => t._in) && !stopped) await sleep(400);
          for (const t of toys) {
            if (stopped) return;
            if (!t._in) continue;
            await t.api.demo(() => !stopped);
            await sleep(500);
          }
          await sleep(300);
        }
      })();
    }
  }

  /* ---------- About photo row: tap a card to bring it forward ---------- */
  const pol = $('.polaroids');
  if (pol) {
    const cards = $$('figure', pol);
    const pick = (f) => cards.forEach((c) => c.classList.toggle('big', c === f && !c.classList.contains('big')));
    cards.forEach((f) => {
      f.addEventListener('click', () => pick(f));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(f); } });
    });
    document.addEventListener('click', (e) => { if (!pol.contains(e.target)) cards.forEach((c) => c.classList.remove('big')); });
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  /* ---------- Accra local time ---------- */
  const clocks = $$('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Accra', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { const t = fmt.format(new Date()); clocks.forEach((c) => (c.textContent = t)); };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- Lightbox (project page) ---------- */
  const dlg = $('#lightbox');
  if (dlg) {
    const big = $('img', dlg), cap = $('p', dlg);
    let opener = null;
    $$('.frame[data-full]').forEach((b) => b.addEventListener('click', () => {
      big.src = b.dataset.full; big.alt = $('img', b).alt; cap.textContent = b.dataset.caption || '';
      opener = b; dlg.showModal ? dlg.showModal() : window.open(b.dataset.full, '_blank');
    }));
    $('.x', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === big) dlg.close(); });
    dlg.addEventListener('close', () => opener && opener.focus());
  }
})();
