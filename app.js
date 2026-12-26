(function () {
  const PHONE = '218917968942'; // The shop's published number, in international form
  const root = document.documentElement, $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
  const W = window.WATCHES, M = window.Mechanics, form = $('form'), calm = !M.fx;
  const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const dial = i => `images/dial-${String(i).padStart(2, '0')}.webp`;

  /* ---------- Language ---------- */
  const AR = { title: document.title };
  all('[data-i]').forEach(e => { AR[e.dataset.i] = e.textContent; });
  all('[data-i-alt]').forEach(e => { AR[e.dataset.iAlt] = e.alt; });
  all('[data-i-label]').forEach(e => { AR[e.dataset.iLabel] = e.getAttribute('aria-label'); });
  let lang = root.lang === 'en' ? 'en' : 'ar', shown = 0, clock = null;
  const t = key => (lang === 'en' ? window.EN : AR)[key];
  const d = () => window.DYN[lang];
  const label = i => W[i].brand + d().sep + W[i][lang];

  /* ---------- Collection ---------- */
  $('grid').innerHTML = W.map((w, i) => {
    const n = String(i).padStart(2, '0'), large = w.big || w.wide;
    const src = large ? `src="images/watch-${n}-m.webp" srcset="images/watch-${n}-m.webp 640w, images/watch-${n}.webp 1120w" sizes="(max-width: 800px) 92vw, ${w.big ? '42vw' : '22vw'}" width="1120" height="1400"` : `src="images/watch-${n}.webp" width="720" height="900"`;
    return `<li class="item rise${w.big ? ' big' : ''}${w.wide ? ' wide' : ''}" data-kind="${w.kind}">
      <div class="shot"><img loading="lazy" ${src} alt=""></div>
      <h3><bdi lang="en">${w.brand}</bdi></h3><p></p>
      <button class="link" type="button" data-pick="${i}"></button></li>`;
  }).join('');
  const items = all('.item');

  function setLang(next, keep) {
    lang = next;
    root.lang = lang; root.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = t('title');
    all('[data-i]').forEach(e => { e.textContent = t(e.dataset.i); });
    all('[data-i-alt]').forEach(e => { e.alt = t(e.dataset.iAlt); });
    all('[data-i-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.iLabel)));
    $('lang').textContent = lang === 'en' ? 'العربية' : 'English';
    $('lang').lang = lang === 'en' ? 'ar' : 'en';
    all('[data-wa]').forEach(a => { a.href = waLink(d().hello); });
    items.forEach((li, i) => {
      li.querySelector('p').textContent = W[i][lang];
      li.querySelector('img').alt = label(i);
      const b = li.querySelector('button'); b.textContent = d().order; b.setAttribute('aria-label', d().orderFor + label(i));
    });
    all('.num').forEach((b, i) => b.setAttribute('aria-label', label(i)));
    const chosen = $('watch').value || '0';
    $('watch').innerHTML = W.map((w, i) => `<option value="${i}">${label(i)}</option>`).join('') + `<option value="other">${d().other}</option>`;
    $('watch').value = chosen;
    if (clock) $('open-now').textContent = clock.isOpen ? d().open : d().shut.replace('{t}', d().at[clock.key]);
    if (keep) {
      try { localStorage.setItem('lang', lang); } catch (e) {}
      const u = new URL(location.href);
      if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      history.replaceState(null, '', u);
    }
    paintNow(shown); splitTagline(); update();
    root.style.visibility = '';
  }
  $('lang').addEventListener('click', () => {
    // Text lengths differ between languages, so keep the section being read where it was.
    const here = all('main > section, footer').find(e => e.getBoundingClientRect().bottom > innerHeight * 0.4);
    const top = here ? here.getBoundingClientRect().top : 0, h = here ? here.offsetHeight : 1;
    setLang(lang === 'en' ? 'ar' : 'en', true);
    if (here && scrollY > 0) scrollTo({ top: scrollY + here.getBoundingClientRect().top - top * here.offsetHeight / h, behavior: 'instant' });
  });

  /* ---------- Hero ---------- */
  function paintNow(i) {
    shown = i;
    $('now-num').textContent = W[i].n; $('now-brand').textContent = W[i].brand; $('now-desc').textContent = W[i][lang];
    $('hero-wa').href = waLink([d().openBuy, `${d().l.watch}: ${label(i)}`, d().endBuy].join('\n'));
    const now = $('now'); now.classList.remove('swap'); void now.offsetWidth; now.classList.add('swap');
  }

  /* ---------- Navigation ---------- */
  const nav = $('nav'), menu = $('menu');
  const openMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => openMenu(!nav.classList.contains('open')));
  $('links').addEventListener('click', () => openMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { openMenu(false); menu.focus(); } });
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
    if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  ['watches', 'workshop', 'order', 'visit'].forEach(id => spy.observe($(id)));

  /* Mobile order bar: shown only when no other order button is on screen. */
  const seen = new Set();
  const barIO = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    $('bar').classList.toggle('show', !seen.size);
  });
  [$('hero-actions'), $('order'), $('closing')].forEach(e => barIO.observe(e));

  /* ---------- Filters ---------- */
  all('[data-filter]').forEach(b => b.addEventListener('click', () => {
    all('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.filter; $('grid').dataset.show = f;
    items.forEach(li => { li.hidden = f !== 'all' && li.dataset.kind !== f; li.classList.remove('in'); });
    void $('grid').offsetWidth;
    items.filter(li => !li.hidden).forEach((li, i) => { li.style.setProperty('--d', i * 45 + 'ms'); li.classList.add('in'); });
  }));

  /* ---------- Tagline, word by word ---------- */
  let wordIO;
  function splitTagline() {
    const p = $('tagline'), words = t('tagline').split(' ');
    if (wordIO) wordIO.disconnect();
    p.textContent = '';
    words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w' + (calm ? ' on' : ''); s.textContent = w; p.append(s, i < words.length - 1 ? ' ' : ''); });
    if (calm) return;
    const line = new Map();
    wordIO = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const y = Math.round(e.target.offsetTop), n = line.get(y) || 0; line.set(y, n + 1);
      setTimeout(() => e.target.classList.add('on'), n * 80);
      wordIO.unobserve(e.target);
    }), { rootMargin: '0px 0px -28% 0px' });
    p.querySelectorAll('.w').forEach(s => wordIO.observe(s));
  }

  /* ---------- Order form ---------- */
  const val = n => (form.elements[n].value || '').trim();
  function message() {
    const s = d(), l = s.l, fix = val('need') === 'fix', out = [fix ? s.openFix : s.openBuy];
    const add = (k, v) => { if (v) out.push(`${l[k]}: ${v}`); };
    if (fix) { add('service', t('svc_' + val('service'))); add('make', val('make')); }
    else { add('watch', val('watch') === 'other' ? s.other : label(+val('watch'))); if (form.elements.gift.checked) add('gift', l.yes); }
    add('city', val('city')); add('name', val('name')); add('notes', val('notes'));
    out.push(fix ? s.endFix : s.endBuy);
    return out.join('\n');
  }
  function update() {
    const fix = val('need') === 'fix', src = fix || val('watch') === 'other' ? 'images/dial-service.webp' : dial(+val('watch') || 0), img = $('pick-img');
    form.dataset.need = val('need');
    if (!img.src.endsWith(src)) { img.src = src; img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap'); }
    const m = message();
    $('bubble').textContent = m; $('send').href = waLink(m);
  }
  form.addEventListener('input', update);
  form.addEventListener('submit', e => { e.preventDefault(); $('send').click(); });

  function toForm() {
    update();
    $('order').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    $('order-h').focus({ preventScroll: true });
  }
  $('grid').addEventListener('click', e => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    form.elements.need.value = 'buy'; form.elements.watch.value = b.dataset.pick; toForm();
  });
  $('ask-service').addEventListener('click', () => { form.elements.need.value = 'fix'; toForm(); });
  $('ask-gift').addEventListener('click', () => { form.elements.need.value = 'buy'; form.elements.gift.checked = true; toForm(); });

  /* ---------- Start ---------- */
  M.bezel(paintNow);
  M.exploded();
  clock = M.hours();
  M.arch();
  setLang(lang, false);

  const rise = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty('--d', i * 70 + 'ms'); e.target.classList.add('in'); rise.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  all('.rise').forEach(e => rise.observe(e));
  requestAnimationFrame(() => root.classList.add('ready'));
})();
