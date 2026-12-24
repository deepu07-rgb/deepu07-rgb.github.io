/* Everything the site does in the browser. No libraries, nothing sent anywhere. */
(() => {
  const $ = id => document.getElementById(id), all = (q, r = document) => [...r.querySelectorAll(q)];
  const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };

  /* day and night */
  const root = document.documentElement;
  $('themeBtn')?.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark'; store.set('theme', root.dataset.theme);
  });

  /* phone menu */
  const nav = document.querySelector('.top nav'), mb = $('menuBtn');
  const menu = open => { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open) };
  mb?.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav?.addEventListener('click', () => menu(false));

  /* search, also Ctrl K */
  const box = $('search'), q = $('q'), hits = $('hits');
  if (box) {
    const index = JSON.parse($('index').textContent); let sel = 0, found = [];
    const paint = () => all('a', hits).forEach((a, i) => { a.setAttribute('aria-selected', i === sel); if (i === sel) { q.setAttribute('aria-activedescendant', a.id); a.scrollIntoView?.({ block: 'nearest' }) } });
    const draw = () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      found = index.filter(e => words.every(w => (e.t + ' ' + e.k + ' ' + e.d).toLowerCase().includes(w))).slice(0, 9); sel = 0; hits.textContent = '';
      if (!found.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'Nothing matches that. Try a tool name, or a word like "Excel".'; hits.append(li) }
      found.forEach((e, i) => { const li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small'), d = document.createElement('div');
        a.href = e.u; a.id = 'hit' + i; a.setAttribute('role', 'option'); b.textContent = e.t; s.textContent = e.k; d.textContent = e.d; a.append(b, s, d); li.append(a); hits.append(li) });
      paint();
    };
    const open = () => { q.value = ''; draw(); box.showModal ? box.showModal() : box.setAttribute('open', ''); q.focus() };
    $('openSearch').addEventListener('click', open);
    addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); box.open ? box.close() : open() } });
    q.addEventListener('input', draw);
    q.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % (found.length || 1); paint() }
      if (e.key === 'Enter' && found[sel]) { e.preventDefault(); all('a', hits)[sel].click() }
    });
    box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-close]') || e.target.closest('#hits a')) box.close() });
  }

  const inr = (n, d = 2) => n.toLocaleString('en-IN', { maximumFractionDigits: d });
  const jodhpur = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));

  /* everything below belongs to the page that is open */
  function page() {
  /* the city */
  const pan = $('pan');
  if (pan) {
    const city = pan.querySelector('.city'), lms = all('.lm', city); let picked = null;
    pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * .42;
    const time = () => { const t = jodhpur(), m = t.getMinutes(), h = t.getHours() % 12 + m / 60;
      all('.hh', city).forEach(e => e.setAttribute('transform', `rotate(${h * 30})`)); all('.mh', city).forEach(e => e.setAttribute('transform', `rotate(${m * 6})`));
      const c = city.querySelector('.lm-clock'); const s = t.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }); if (c) { c.dataset.name = `It's ${s} in Jodhpur`; c.dataset.note = 'The clock tower keeps real time. The finance desk is just below.' } };
    time(); const tick = setInterval(() => city.isConnected ? time() : clearInterval(tick), 20000);
    const show = a => { if (picked === a) return; picked?.classList.remove('on'); picked = a; a.classList.add('on');
      $('rName').textContent = a.dataset.name; $('rNote').textContent = a.dataset.note; const st = $('rStat'); st.hidden = !a.dataset.status; st.textContent = a.dataset.status || '';
      $('rGo').href = a.getAttribute('href'); $('rGo').textContent = a.dataset.go };
    lms.forEach(a => { a.addEventListener('pointerenter', e => e.pointerType !== 'touch' && show(a)); a.addEventListener('focus', () => show(a));
      a.addEventListener('click', e => { if (!a.dataset.theme && matchMedia('(hover: none)').matches && a.dataset.armed !== '1') { e.preventDefault(); lms.forEach(x => x.dataset.armed = ''); a.dataset.armed = '1'; show(a) } }) });
    if (matchMedia('(hover: none)').matches) $('rNote').textContent = 'Tap a building to look inside, and slide the city to look around.';
  }

  /* inside a building */
  const inside = $('inside');
  if (inside && (inside.showModal || inside.dataset.test)) {
    const city = document.querySelector('.city');
    const lift = () => { const h = inside.querySelector('.house'); all('.floor', h).forEach(f => ['pointerenter', 'focusin'].forEach(ev => f.addEventListener(ev, () => h.style.setProperty('--at', f.offsetTop + 24 + 'px')))) };
    const open = key => { const t = $('in-' + key), b = document.querySelector(`.lm[data-theme="${key}"]`); if (!t) return false;
      $('inTitle').textContent = b ? b.dataset.name : key; $('inNote').textContent = b ? b.dataset.status : ''; $('inBody').replaceChildren(t.content.cloneNode(true)); lift();
      if (b && city && innerWidth > 1000) { const r = b.getBoundingClientRect(), c = city.getBoundingClientRect(); if (c.width) { const z = 1.7, px = r.left + r.width / 2 - c.left, py = r.top + r.height / 2 - c.top; city.style.transformOrigin = '0 0'; city.style.transform = `translate(${(innerWidth - 680) / 2 - c.left - px * z}px,${c.height * .5 - py * z}px) scale(${z})` } }
      inside.showModal(); inside.scrollTop = 0; return true };
    document.querySelectorAll('#main [data-theme]').forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; if (open(a.dataset.theme)) e.preventDefault() }));
    $('rGo')?.addEventListener('click', e => { const k = document.querySelector('.lm.on')?.dataset.theme; if (k && open(k)) e.preventDefault() });
    inside.addEventListener('click', e => { if (e.target === inside || e.target.closest('[data-close]') || e.target.closest('a')) inside.close() });
    inside.addEventListener('close', () => { if (city) city.style.transform = '' });
  }

  /* kites */
  const flock = $('flock');
  if (flock) {
    const wind = () => all('.flight', flock).forEach(f => { const s = f.querySelector('.strings'), F = f.getBoundingClientRect(), b = f.querySelector('.base svg').getBoundingClientRect(), x2 = b.left + b.width / 2 - F.left, y2 = b.top + b.height * .36 - F.top; s.textContent = '';
      all('button', f).forEach(k => { const r = k.querySelector('svg').getBoundingClientRect(), x = r.left + r.width / 2 - F.left, y = r.top + r.height * .8 - F.top, p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', `M${x.toFixed(0)} ${y.toFixed(0)}Q${(x + (x2 - x) * .15).toFixed(0)} ${(y + (y2 - y) * .75).toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}`); if (k.getAttribute('aria-pressed') === 'true') p.setAttribute('class', 'on'); s.append(p) }) });
    wind(); document.fonts?.ready?.then(wind); if (window.ResizeObserver) new ResizeObserver(wind).observe(flock);
    const pick = b => { all('button', flock).forEach(x => x.setAttribute('aria-pressed', x === b)); $('kName').textContent = b.textContent.trim(); $('kUse').textContent = b.dataset.use; wind() };
    flock.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b) });
  }

  $('printCv')?.addEventListener('click', () => window.print());

  /* share this page */
  all('[data-share]').forEach(b => b.addEventListener('click', async () => { const url = location.href.split('?')[0], was = b.innerHTML, done = t => { b.textContent = t; setTimeout(() => b.innerHTML = was, 2200) };
    if (navigator.share && matchMedia('(hover: none)').matches) { try { await navigator.share({ title: document.title, url }) } catch {} return }
    try { await navigator.clipboard.writeText(url); done('Link copied') } catch { done('Copy it from the address bar') } }));

  /* the letter on the contact page */
  const letter = $('letter');
  if (letter) {
    const about = new URLSearchParams(location.search).get('about'), pick = $('lAbout'), note = $('lNote'); if (about) all('option', pick).forEach(o => { if (o.textContent === about) o.selected = true });
    const tell = (t, bad) => { note.textContent = t; note.classList.toggle('bad', !!bad) };
    const posted = () => { letter.classList.add('gone'); document.querySelector('.pbox')?.classList.add('got') };
    letter.addEventListener('submit', async e => { e.preventDefault(); const f = letter.elements, mode = letter.dataset.mode; if (f._gotcha.value) return;
      const subject = `${pick.value === 'Something else' ? 'A letter' : pick.value} from ${f.name.value.trim()}`, body = `${f.message.value.trim()}\n\n${f.name.value.trim()}`;
      if (mode === 'mail') { location.href = `mailto:${letter.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; return tell('Your email app should be open now. The letter goes when you send it there.') }
      if (mode === 'copy') { const text = (pick.value === 'Something else' ? '' : `About ${pick.value}: `) + body;
        try { await navigator.clipboard.writeText(text); tell(window.open(letter.dataset.to, '_blank') ? 'Your letter is copied. Paste it into a LinkedIn message to Neeraj.' : 'Your letter is copied. Open my LinkedIn from this page and paste it into a message.') } catch { f.message.select(); tell('I couldn\'t copy it for you. Your message is selected, so copy it and paste it into a LinkedIn message.', true) } return }
      const go = letter.querySelector('button[type=submit]'); go.disabled = true; tell('Posting your letter');
      try { const r = await fetch(letter.action, { method: 'POST', body: new FormData(letter), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; posted(); tell('Your letter is posted. Thank you for writing.'); letter.reset() } catch { tell('The letter didn\'t go through, and your words are still here. Please try again, or reach me on LinkedIn.', true) } go.disabled = false });
  }

  /* financial year */
  const fy = (() => { const t = jodhpur(), y = t.getMonth() >= 3 ? t.getFullYear() : t.getFullYear() - 1, a = Date.UTC(y, 3, 1), b = Date.UTC(y + 1, 3, 1), n = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate());
    const total = (b - a) / 864e5, gone = (n - a) / 864e5 + 1; return { y, total, gone, left: total - gone, part: gone / total, t } })();
  if ($('months')) {
    const label = `${fy.y}-${String(fy.y + 1).slice(2)}`, pc = Math.round(fy.part * 100);
    $('fyBig').textContent = fy.left ? `${inr(fy.left)} days left in ${label}` : `${label} closes today`; $('fySmall').textContent = `${pc}% of the financial year has gone`;
    $('months').setAttribute('aria-label', `Financial year ${label}, ${pc} percent gone`);
    const now = (fy.t.getMonth() + 9) % 12;
    $('months').innerHTML = 'Apr May Jun Jul Aug Sep Oct Nov Dec Jan Feb Mar'.split(' ').map((m, i) => { const d = new Date(fy.t.getFullYear(), fy.t.getMonth() + 1, 0).getDate(), w = i < now ? 100 : i > now ? 0 : fy.t.getDate() / d * 100; return `<span${i === now ? ' class="now"' : ''}><i><u style="width:${w.toFixed(0)}%"></u></i>${m}</span>` }).join('');
  }

  /* budget pace */
  const pace = $('pace');
  if (pace) {
    const run = () => {
      const a = readAmount($('bud').value), s = readAmount($('spent').value), out = $('paceOut'); out.textContent = '';
      const b = document.createElement('b'), p = document.createElement('span');
      if (!(a > 0) || s == null || s < 0) { b.textContent = 'Enter two amounts'; p.textContent = 'For example 100 and 58.'; out.append(b, p); return }
      const used = s / a, gap = Math.round((used - fy.part) * 100), left = a - s, months = Math.max(fy.left / (fy.total / 12), .03);
      $('gSpent').style.width = Math.min(used * 100, 100) + '%'; $('gYear').style.left = fy.part * 100 + '%'; $('kSpent').textContent = Math.round(used * 100) + '%'; $('kYear').textContent = Math.round(fy.part * 100) + '%';
      const sofar = s / Math.max(fy.gone / (fy.total / 12), .03);
      b.textContent = left < 0 ? `Over budget by ₹${inr(-left)} crore` : Math.abs(gap) <= 2 ? 'On pace' : gap < 0 ? `${-gap} points behind the calendar` : `${gap} points ahead of the calendar`;
      p.textContent = left <= 0 ? `You have spent ₹${inr(sofar)} crore a month so far.` : fy.left < 1 ? `₹${inr(left)} crore is left on the last day.` : `₹${inr(left)} crore is left. Using it by 31 March means ₹${inr(left / months)} crore a month, against ₹${inr(sofar)} crore a month so far.`;
      out.append(b, p);
    };
    pace.addEventListener('input', run); pace.addEventListener('submit', e => e.preventDefault()); run();
  }

  /* messy amounts */
  function readAmount(raw) {
    let s = String(raw).toLowerCase().replace(/[०-९]/g, d => d.charCodeAt(0) - 0x966).replace(/,/g, '').replace(/₹|rs\.?|inr|रु\.?|रुपये|रुपए|rupees?|\/-|\/=|only|मात्र/g, ' ').trim();
    if (!s) return null; let neg = false; if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1) } if (/^-/.test(s)) { neg = true; s = s.slice(1) }
    const unit = u => !u ? 1 : /^(करोड़|करोड़|crores?|cr|karod)$/.test(u) ? 1e7 : /^(लाख|lakhs?|lacs?|l)$/.test(u) ? 1e5 : /^(हजार|हज़ार|हज़ार|thousand|hazaa?r|k)$/.test(u) ? 1e3 : /^(सौ|hundred|sau)$/.test(u) ? 100 : 0;
    let sum = 0, rest = s, ok = false;
    while (rest.trim()) { const m = rest.match(/^\s*(?:and\s+|और\s+)?(\d+(?:\.\d+)?|\.\d+)\s*([a-z\u0900-\u097f]*)\.?/); if (!m) return null; const k = unit(m[2]); if (!k) return null; sum += parseFloat(m[1]) * k; rest = rest.slice(m[0].length); ok = true }
    return ok ? Math.round((neg ? -sum : sum) * 100) / 100 : null;
  }
  const E1 = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), E10 = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const H = 'शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे'.split(' ');
  const two = { en: n => n < 20 ? E1[n] : E10[n / 10 | 0] + (n % 10 ? '-' + E1[n % 10] : ''), hi: n => H[n] }, U = { en: ['crore', 'lakh', 'thousand', 'hundred'], hi: ['करोड़', 'लाख', 'हज़ार', 'सौ'] };
  const words = (n, l) => { if (!n) return two[l](0); const p = [], c = Math.floor(n / 1e7); if (c) p.push(words(c, l) + ' ' + U[l][0]); n %= 1e7; for (const [d, i] of [[1e5, 1], [1e3, 2], [100, 3]]) { const v = Math.floor(n / d); if (v) p.push(two[l](v) + ' ' + U[l][i]); n %= d } if (n) p.push(two[l](n)); return p.join(' ') };
  const amt = $('amt');
  if (amt) {
    const run = () => { const n = readAmount($('raw').value), out = $('amtOut'); out.textContent = ''; const b = document.createElement('b'), en = document.createElement('span'), hi = document.createElement('span');
      if (n == null || Math.abs(n) >= 1e12) { b.textContent = n == null ? "I can't read that one" : 'Too large for this desk'; en.textContent = 'Try something like 2.5 लाख or ₹1,00,000/-.'; out.append(b, en); return }
      const w = Math.floor(Math.abs(n)), ps = Math.round((Math.abs(n) - w) * 100);
      b.textContent = (n < 0 ? '−' : '') + '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: ps ? 2 : 0, maximumFractionDigits: 2 });
      const e = words(w, 'en'); en.textContent = (n < 0 ? 'Minus ' + e : e[0].toUpperCase() + e.slice(1)) + ' rupees' + (ps ? ' and ' + two.en(ps) + ' paise' : ''); hi.lang = 'hi'; hi.textContent = (n < 0 ? 'ऋण ' : '') + words(w, 'hi') + ' रुपये' + (ps ? ' ' + two.hi(ps) + ' पैसे' : ''); out.append(b, en, hi) };
    amt.addEventListener('input', run); amt.addEventListener('submit', e => e.preventDefault()); $('egs').addEventListener('click', e => { const t = e.target.closest('button'); if (t) { $('raw').value = t.textContent; run() } }); run();
  }

  /* the filter in the library */
  const filter = (chips, list, test) => { const c = $(chips), l = $(list); c?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; all('button', c).forEach(x => x.setAttribute('aria-pressed', x === b)); [...l.children].forEach(li => li.hidden = !!b.dataset.f && !test(li, b.dataset.f)) }) };
  filter('tagChips', 'postList', (li, f) => li.dataset.tags.split('|').includes(f));

  /* the chart in the model report */
  const ch = $('models');
  ch?.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const v = b.dataset.v; all('[data-v]', ch).forEach(x => x.setAttribute('aria-pressed', x === b));
    const li = all('li', ch); li.forEach(l => { const n = +l.dataset[v]; l.querySelector('u').style.width = n / 44 * 100 + '%'; l.querySelector('b').textContent = n }); li.sort((a, b) => b.dataset[v] - a.dataset[v]).forEach(l => l.parentNode.append(l)) });
  }
  page(); addEventListener('site:page', page);
})();
