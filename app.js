(function () {
  const PHONE = '218917968942'; // The shop's published number, in international form
  const root = document.documentElement, $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
  const W = window.WATCHES, M = window.Mechanics, form = $('form'), calm = !M.fx;
  const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const two = i => String(i).padStart(2, '0');
  const makeOf = W.map(w => window.MAKES.find(m => w.brand.startsWith(m.name)).id);
  const RING = 12; // Watches on the hero bezel, and the ones the collection opens with
  const photo = i => i < RING ? `images/dial-${two(i)}.webp` : `images/watch-${two(i)}${W[i].broad ? '-m' : ''}.webp`;

  /* ---------- Language ---------- */
  const AR = { title: document.title, allMakes: 'كل الماركات' };
  all('[data-i]').forEach(e => { AR[e.dataset.i] = e.textContent; });
  all('[data-i-alt]').forEach(e => { AR[e.dataset.iAlt] = e.alt; });
  all('[data-i-label]').forEach(e => { AR[e.dataset.iLabel] = e.getAttribute('aria-label'); });
  let lang = root.lang === 'en' ? 'en' : 'ar', shown = 0, clock = null;
  const t = key => (lang === 'en' ? window.EN : AR)[key];
  const d = () => window.DYN[lang];
  const label = i => W[i].brand + d().sep + W[i][lang];

  /* ---------- Collection ---------- */
  $('grid').innerHTML = W.map((w, i) => {
    const n = two(i), shape = ['big', 'wide', 'broad'].find(k => w[k]) || '';
    const src = (shape ? `src="images/watch-${n}-m.webp" srcset="images/watch-${n}-m.webp 640w, images/watch-${n}.webp 1120w" sizes="(max-width: 900px) 92vw, ${shape === 'wide' ? '20vw' : '40vw'}" width="1120" height="${w.broad ? 640 : 1400}"` : `src="images/watch-${n}.webp" width="720" height="900"`) + (w.at ? ` style="object-position:${w.at}"` : '');
    return `<li class="item rise ${shape}">
      <div class="shot"><img loading="lazy" ${src} alt=""></div>
      <h3><bdi lang="en">${w.brand}</bdi></h3><p></p>
      <button class="link" type="button" data-pick="${i}"></button></li>`;
  }).join('');
  const items = all('.item');
  $('makes').innerHTML = [{ id: 'all' }, ...window.MAKES].map(m => {
    const n = m.name ? makeOf.filter(x => x === m.id).length : W.length;
    return `<button class="make rise" type="button" data-make="${m.id}" aria-pressed="${!m.name}">
      <span class="face"><img src="images/${m.name ? 'make-' + m.id : 'logo'}.webp" alt=""></span>
      <span class="make-name">${m.name ? `<bdi lang="en">${m.name}</bdi>` : '<span id="all-makes"></span>'} <small>${n}</small></span></button>`;
  }).join('');

  function setLang(next, keep) {
    lang = next;
    root.lang = lang; root.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = t('title');
    all('[data-i]').forEach(e => { e.textContent = t(e.dataset.i); });
    all('[data-i-alt]').forEach(e => { e.alt = t(e.dataset.iAlt); });
    all('[data-i-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.iLabel)));
    $('lang').textContent = lang === 'en' ? 'العربية' : 'English';
    $('lang').lang = lang === 'en' ? 'ar' : 'en';
    $('all-makes').textContent = t('allMakes');
    all('[data-wa]').forEach(a => { a.href = waLink(d().hello); });
    items.forEach((li, i) => {
      li.querySelector('p').textContent = W[i][lang];
      li.querySelector('img').alt = label(i);
      const b = li.querySelector('button'); b.textContent = d().order; b.setAttribute('aria-label', d().orderFor + label(i));
    });
    all('.num').forEach((b, i) => b.setAttribute('aria-label', label(i)));
    const chosen = $('watch').value || '0';
    const group = m => `<optgroup label="${m.name}">${W.map((w, i) => makeOf[i] === m.id ? `<option value="${i}">${label(i)}</option>` : '').join('')}</optgroup>`;
    $('watch').innerHTML = window.MAKES.map(group).join('') + `<option value="other">${d().other}</option>`;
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

  /* ---------- Brands and filters ---------- */
  let make = 'all', kind = 'all', whole = false;
  const fits = (i, k) => (make === 'all' || makeOf[i] === make) && (k === 'all' || W[i].kind === k);
  function sift() {
    const mixed = make === 'all' && kind === 'all'; // Only the full collection uses the larger tiles
    items.forEach((li, i) => { li.hidden = !fits(i, kind) || (mixed && !whole && i >= RING); });
    Object.assign($('grid').dataset, { show: mixed ? 'all' : 'some', make, count: items.filter(li => !li.hidden).length });
    all('[data-make]').forEach(b => { if (b.matches('button')) b.setAttribute('aria-pressed', b.dataset.make === make); });
    all('[data-filter]').forEach(b => {
      const n = W.filter((w, i) => fits(i, b.dataset.filter)).length;
      b.setAttribute('aria-pressed', b.dataset.filter === kind); b.disabled = !n; b.querySelector('small').textContent = n;
    });
    $('more').hidden = !mixed || whole;
    $('again').hidden = $('make-now').hidden = make === 'all';
    $('make-now').textContent = (window.MAKES.find(m => m.id === make) || {}).name || '';
  }
  function reveal() {
    items.forEach(li => { li.classList.remove('in'); rise.unobserve(li); });
    void $('grid').offsetWidth;
    items.filter(li => !li.hidden).forEach(li => rise.observe(li));
  }
  const glide = e => e.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  sift();
  $('makes').addEventListener('click', e => {
    const b = e.target.closest('.make'); if (!b) return;
    make = b.dataset.make; kind = 'all'; sift(); reveal();
    // On a small screen the watches start below the fold, so bring them up.
    if ($('grid').getBoundingClientRect().top > innerHeight * .6) glide(innerWidth > 900 ? $('makes') : make === 'all' ? $('filters') : $('make-now'));
  });
  all('[data-filter]').forEach(b => b.addEventListener('click', () => { kind = b.dataset.filter; sift(); reveal(); }));
  $('more').addEventListener('click', () => {
    whole = true; sift();
    items.slice(RING).forEach(li => { li.classList.remove('in'); rise.unobserve(li); rise.observe(li); });
    items[RING].querySelector('button').focus({ preventScroll: true });
  });
  $('again').addEventListener('click', () => { glide($('makes')); document.querySelector('.make[aria-pressed=true]').focus({ preventScroll: true }); });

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
    const fix = val('need') === 'fix', src = fix || val('watch') === 'other' ? 'images/dial-service.webp' : photo(+val('watch') || 0), img = $('pick-img');
    form.dataset.need = val('need');
    if (!img.src.endsWith(src)) { img.src = src; img.style.objectPosition = (!fix && W[val('watch')] || {}).at || ''; img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap'); }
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
  M.bezel(paintNow, W.slice(0, RING));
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
