/* Everything drawn or driven like a watch: the rotating bezel, the exploded view and the opening hours dial. */
(function () {
  const $ = id => document.getElementById(id), root = document.documentElement;
  const fx = root.classList.contains('fx');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const polar = (cx, cy, r, deg) => { const a = deg * Math.PI / 180; return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)]; };
  const ticks = (n, cx, cy, r1, r2, skip) => { let d = ''; for (let i = 0; i < n; i++) { if (skip && i % skip === 0) continue; const a = i * 360 / n - 90; d += 'M' + polar(cx, cy, r1, a) + 'L' + polar(cx, cy, r2, a); } return d; };

  /* The shop's clock, wherever the visitor is. */
  function tripoli() {
    const p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Tripoli', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    return { friday: p.weekday === 'Fri', thursday: p.weekday === 'Thu', h: +p.hour + p.minute / 60 + p.second / 3600, s: +p.second };
  }

  /* ---------- Rotating bezel ---------- */
  function bezel(onChange, W) {
    const box = $('bezel'), turn = $('turn'), glass = $('glass'), hero = $('hero');
    turn.innerHTML = `<svg viewBox="0 0 600 600" aria-hidden="true">
      <circle class="flute" cx="300" cy="300" r="291"/>
      <path class="tick" d="${ticks(120, 300, 300, 279, 270, 10)}"/>
      <path class="tick major" d="${ticks(24, 300, 300, 279, 262, 2)}"/></svg>`
      + W.map((w, i) => `<button type="button" role="radio" class="num" style="--a:${i * 30}deg" data-n="${i}" tabindex="-1"><span>${w.n}</span></button>`).join('');
    const nums = [...turn.querySelectorAll('.num')];
    let pos = 0, cur = -1, rot = 0;
    const mod = n => (n % 12 + 12) % 12;
    const setRot = (deg, live) => { rot = deg; turn.classList.toggle('live', !!live); turn.style.transform = `rotate(${deg}deg)`; };

    function show(i, dir, quiet) {
      if (i === cur) return;
      cur = i;
      nums.forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; });
      hero.style.backgroundColor = W[i].tone;
      const src = `images/dial-${String(i).padStart(2, '0')}.webp`, old = glass.querySelector('img:last-of-type');
      if (!quiet) {
        const img = new Image(); img.alt = ''; img.src = src; img.className = 'in'; img.style.setProperty('--dir', dir);
        const swap = () => { if (W[i] !== W[cur]) return; glass.append(img); old.classList.add('out'); setTimeout(() => glass.querySelectorAll('img').forEach(x => x !== glass.querySelector('img:last-of-type') && x.remove()), 900); glass.classList.remove('flash'); void glass.offsetWidth; glass.classList.add('flash'); };
        (img.decode ? img.decode() : Promise.resolve()).then(swap, swap);
      }
      onChange(i);
    }
    function go(next, dir) { pos = next; setRot(-pos * 30); show(mod(pos), dir || 1); }
    const step = d => go(pos + d, d);
    const to = i => { let d = mod(i - mod(pos)); if (d > 6) d -= 12; if (d) step2(d); };
    const step2 = d => go(pos + d, Math.sign(d));

    /* Nobody expects a picture of a bezel to turn, so it shows how: a hand pulls the next numeral up to the marker,
       then the bezel keeps stepping by itself until someone takes over or it has gone once around. */
    const coach = $('coach'), spin = $('spin'), live = $('now');
    let clock = [], playing = false, held = false, seen = true, turns = 0;
    const later = (f, ms) => clock.push(setTimeout(f, ms));
    const mode = on => { playing = on; box.classList.toggle('playing', on); spin.setAttribute('aria-pressed', on); live.setAttribute('aria-live', on ? 'off' : 'polite'); };
    function rest() {
      clock.forEach(clearTimeout); clock = []; coach.classList.remove('pull'); turn.classList.remove('guided');
      if (playing) show(mod(pos), 1);
      mode(false);
    }
    const taken = () => { rest(); box.classList.add('touched'); };
    function tick() {
      clock = [];
      if (held || !seen || document.hidden) return later(tick, 500);
      const guide = turns < 3 && !box.classList.contains('touched'); turns++;
      if (guide) { coach.classList.remove('pull'); void coach.offsetWidth; coach.classList.add('pull'); }
      later(() => {
        pos++; turn.classList.toggle('guided', guide); setRot(-pos * 30);
        later(() => show(mod(pos), 1), guide ? 560 : 60);
        later(() => { turn.classList.remove('guided'); if (turns % 12 === 0) rest(); else later(tick, guide ? 2600 : 2900); }, 1200);
      }, guide ? 640 : 0);
    }
    const play = wait => { clock.forEach(clearTimeout); clock = []; mode(true); later(tick, wait); };
    if (!fx) { spin.disabled = true; spin.setAttribute('aria-hidden', 'true'); } // Only a crown when motion is off
    spin.addEventListener('click', () => { if (playing) rest(); else { held = false; play(150); } });
    $('cue').addEventListener('click', () => { taken(); step(1); });
    $('next').addEventListener('click', () => { taken(); step(1); });
    $('prev').addEventListener('click', () => { taken(); step(-1); });
    [box, live.parentNode].forEach(e => {
      e.addEventListener('pointerenter', v => { if (v.pointerType === 'mouse' && v.target !== spin) held = true; });
      e.addEventListener('pointerleave', () => { held = false; });
      e.addEventListener('focusin', v => { if (v.target.matches(':focus-visible')) held = true; });
      e.addEventListener('focusout', () => { held = false; });
    });
    live.parentNode.addEventListener('pointerdown', () => { if (playing) rest(); });
    new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: .4 }).observe(box);
    const bow = s => { // One curved arrow beside the marker
      const [x, y] = polar(300, 300, 319, -90 + 34 * s), t = (34 * s + (s < 0 ? 180 : 0)) * Math.PI / 180, wing = k => [(x - 15 * Math.cos(t + k)).toFixed(1), (y - 15 * Math.sin(t + k)).toFixed(1)];
      return `M${polar(300, 300, 319, -90 + 9 * s)}A319 319 0 0 ${s > 0 ? 1 : 0} ${x} ${y}M${wing(.62)}L${x} ${y}L${wing(-.62)}`;
    };
    $('arcs').setAttribute('d', bow(1) + bow(-1));

    turn.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault(); taken(); step(d); nums[mod(pos)].focus({ preventScroll: true });
    });

    /* Drag the ring to turn it, or swipe across the glass. A press that hardly moves counts as a click. */
    let drag = null, moved = false;
    const angle = e => { const r = box.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
    box.addEventListener('pointerdown', e => { if (e.target.closest('.pusher, .crown, .cue') || e.button) return; rest(); drag = { a: angle(e), x: e.clientX, y: e.clientY, last: e.clientX, swipe: !!e.target.closest('.glass') }; moved = false; });
    addEventListener('pointermove', e => {
      if (!drag) return;
      if (!moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
      if (!moved) taken();
      moved = true; box.classList.add('grab');
      const a = angle(e); let d = drag.swipe ? (e.clientX - drag.last) * 60 / box.offsetWidth * 1.6 : a - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
      drag.a = a; drag.last = e.clientX; setRot(rot + d, true);
      const n = Math.round(-rot / 30); if (n !== pos) { const dir = Math.sign(n - pos); pos = n; show(mod(n), dir); }
    });
    const end = () => { if (!drag) return; drag = null; box.classList.remove('grab'); if (moved) setRot(-pos * 30); };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    turn.addEventListener('click', e => { const b = e.target.closest('.num'); if (b && !moved) { taken(); to(+b.dataset.n); } moved = false; });
    box.addEventListener('dragstart', e => e.preventDefault());

    box.style.setProperty('--sec', -tripoli().s + 's');
    show(0, 1, true);
    if (fx) {
      setRot(150, true); void turn.offsetWidth;
      requestAnimationFrame(() => requestAnimationFrame(() => { turn.classList.add('wind'); setRot(0); setTimeout(() => turn.classList.remove('wind'), 2000); }));
      play(2500);
    }
    // The other dials load once the page is idle, so turning the bezel feels instant.
    addEventListener('load', () => setTimeout(() => W.forEach((w, i) => { if (i) new Image().src = `images/dial-${String(i).padStart(2, '0')}.webp`; }), 1200));
    return { index: () => mod(pos) };
  }

  /* ---------- Exploded view ---------- */
  function gear(cx, cy, r, teeth, spokes, cls, dur) {
    const d = [], h = r * .13, st = 360 / teeth;
    for (let i = 0; i < teeth; i++) [[r - h, 0], [r, .22], [r, .5], [r - h, .72]].forEach(([q, f]) => d.push(polar(0, 0, q, (i + f) * st)));
    let holes = '';
    for (let i = 0; i < spokes; i++) {
      const w = 360 / spokes, a = i * w + 9, b = (i + 1) * w - 9, o = r * .72, n = r * .3;
      holes += `M${polar(0, 0, o, a)}A${o} ${o} 0 0 1 ${polar(0, 0, o, b)}L${polar(0, 0, n, b - 6)}A${n} ${n} 0 0 0 ${polar(0, 0, n, a + 6)}Z`;
    }
    return `<g transform="translate(${cx} ${cy})"><g class="gear" style="--t:${dur}s"><path class="${cls}" fill-rule="evenodd" d="M${d.join('L')}Z${holes}"/></g><circle r="${(r * .13).toFixed(1)}" fill="#8f1f35"/><circle r="${(r * .06).toFixed(1)}" fill="#e88296"/></g>`;
  }
  const svg = (body, cls, z) => `<svg class="${cls || ''}" viewBox="-150 -150 300 300" style="--h:${z}px">${body}</svg>`;
  const thick = (body, n, gap, from) => Array.from({ length: n }, (_, i) => svg(body, 'edge', (from || 0) + i * gap)).join('');

  function exploded() {
    const stack = $('stack'), stage = $('stage');
    let links = '';
    [-1, 1].forEach(s => { for (let k = 0; k < 6; k++) {
      const y = s * (142 + k * 25), w = 52 - k * 1.6;
      links += `<g transform="translate(0 ${y})"><rect class="steel" x="${-w}" y="-11.5" width="${w * 2 / 3 - 1.5}" height="23" rx="2"/><rect class="gold" x="${-w / 3}" y="-11.5" width="${w * 2 / 3}" height="23" rx="2"/><rect class="steel b" x="${w / 3 + 1.5}" y="-11.5" width="${w * 2 / 3 - 1.5}" height="23" rx="2"/></g>`;
    } });
    const lugs = '<path d="M-74 -96L-64 -142H64L74 -96ZM-74 96L-64 142H64L74 96Z"/>';
    const ringPath = (a, b) => `M${a} 0A${a} ${a} 0 1 1 ${-a} 0A${a} ${a} 0 1 1 ${a} 0ZM${b} 0A${b} ${b} 0 1 0 ${-b} 0A${b} ${b} 0 1 0 ${b} 0Z`;
    const caseShape = `<g class="steel-d">${lugs}<circle r="124"/><rect x="120" y="-13" width="24" height="26" rx="4"/></g>`;
    let stripes = ''; for (let x = -150; x < 150; x += 17) stripes += `M${x} -150V150`;
    let index = ''; for (let i = 0; i < 12; i++) index += `<rect x="-2.4" y="-97" width="4.8" height="${i % 3 ? 16 : 25}" rx="1" transform="rotate(${i * 30})"/>`;
    const arcs = [60, 50, 40, 30].map(r => `M${-r} 0A${r} ${r} 0 0 1 ${r} 0`).join('');

    const L = [
      ['strap', -60, thick(`<g class="dark">${links}</g>`, 4, 2, 3) + svg(links, '', 12)],
      ['case', -4, thick(caseShape, 9, 2.2, 0) + svg(`<g class="steel">${lugs}<path fill-rule="evenodd" d="${ringPath(124, 107)}"/><rect x="120" y="-13" width="24" height="26" rx="4"/></g><circle r="107" fill="#131316"/>`, '', 20)],
      ['battery', 78, thick('<circle cx="-42" cy="34" r="37" fill="#5d6067"/>', 5, 2, 20) + svg('<circle cx="-42" cy="34" r="37" fill="#d5d8dd"/><circle cx="-42" cy="34" r="31" fill="none" stroke="#969aa3" stroke-width="1.5"/><path d="M-42 22V46M-54 34H-30" stroke="#3b3e45" stroke-width="4"/>', '', 30)],
      ['movement', 172, thick('<circle r="104" fill="#55472b"/>', 3, 2, 22) + svg(`<defs><clipPath id="mv"><circle r="104"/></clipPath></defs><circle r="104" fill="#c6ac78"/><g clip-path="url(#mv)"><path d="${stripes}" transform="rotate(24)" stroke="#ddc796" stroke-width="7"/></g><circle r="100" fill="none" stroke="#7a6436" stroke-width="1.5"/><circle cx="-42" cy="34" r="39" fill="#131316"/><circle cx="-42" cy="34" r="39" fill="none" stroke="#7a6436" stroke-width="2"/>`
        + gear(36, -34, 46, 36, 5, 'g1', 24) + gear(48, 42, 31, 24, 4, 'g2', -16) + gear(-30, -52, 27, 21, 4, 'g1', -14) + gear(4, 8, 17, 14, 3, 'g2', 9)
        + '<g transform="translate(4 78)"><g class="balance"><circle r="17" fill="none" stroke="#efe4c2" stroke-width="4"/><path d="M-17 0H17" stroke="#efe4c2" stroke-width="3"/></g><circle r="3" fill="#8f1f35"/></g>'
        + '<g fill="#8b8e96" stroke="#4b4d54"><circle cx="-84" cy="-26" r="6"/><circle cx="84" cy="-4" r="6"/><circle cx="-6" cy="-92" r="6"/></g>', '', 28)],
      ['dial', 268, thick('<circle r="106" fill="#0a1713"/>', 2, 2, 30) + `<div class="sun" style="--h:34px"></div>` + svg(`<g fill="#e3d3a6">${index}</g><path d="${ticks(60, 0, 0, 104, 99, 5)}" stroke="#e3d3a6"/><g transform="translate(0 52) scale(.5)" fill="none" stroke="#e3d3a6" stroke-width="3"><path d="${arcs}M-92 0H-62M62 0H92"/></g>`, '', 35)],
      ['hands', 316, svg('<g fill="#efe4c2"><g class="hh"><path d="M-4.5 14L-5.5 -44L0 -58L5.5 -44L4.5 14Z"/></g><g class="mh"><path d="M-3.5 18L-4 -74L0 -90L4 -74L3.5 18Z"/></g><g class="sh"><path d="M-1 26H1L.6 -92H-.6Z" fill="#c8483f"/></g><circle r="7"/><circle r="2.5" fill="#4a3d1f"/></g>', '', 40)],
      ['glass', 404, thick(`<path class="gold-d" fill-rule="evenodd" d="${ringPath(127, 106)}"/>`, 5, 2, 36) + svg(`<path class="gold" fill-rule="evenodd" d="${ringPath(127, 106)}"/><path d="${ticks(90, 0, 0, 127, 112)}" stroke="#6f5929" stroke-width="2.4"/><circle r="106" fill="#dfeaf2" fill-opacity=".1"/><path d="M-78 -72A106 106 0 0 1 10 -105L-88 58A106 106 0 0 1 -78 -72Z" fill="#fff" fill-opacity=".13"/>`, '', 47)]
    ];
    stack.innerHTML = L.map(([name, z, body]) => `<div class="layer l-${name}" style="--z:${z}">${body}</div>`).join('');

    const t = tripoli(), hands = { hh: t.h * 30, mh: (t.h % 1) * 360, sh: t.s * 6 };
    Object.entries(hands).forEach(([k, v]) => stack.querySelectorAll('.' + k).forEach(e => e.style.setProperty('--at', v + 'deg')));

    /* The step nearest the middle of the screen lights up its part. */
    const parts = [...document.querySelectorAll('#parts li')], sec = $('workshop');
    const light = p => { stage.dataset.part = p || ''; parts.forEach(li => li.classList.toggle('on', li.dataset.part === p)); };
    if (!fx) { stack.style.setProperty('--o', 1); parts.forEach(li => li.classList.add('on')); return; }

    let on = false, queued = false;
    const draw = () => {
      queued = false;
      const vh = innerHeight, r = sec.getBoundingClientRect(), a = parts[0].getBoundingClientRect(), z = parts[parts.length - 1].getBoundingClientRect();
      const mid = vh * (innerWidth > 900 ? .52 : .72);
      const o = ease(vh * .95, vh * .3, r.top) * (1 - ease(vh * .36, vh * .02, z.bottom - vh * .12));
      stack.style.setProperty('--o', o.toFixed(3));
      stack.style.setProperty('--spin', (ease(vh, -r.height + vh, r.top) * 46).toFixed(1) + 'deg');
      let best = null, bd = 1e9;
      parts.forEach(li => { const b = li.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid); if (d < bd) { bd = d; best = li.dataset.part; } });
      light(o < .35 || a.top > vh * .95 ? '' : best);
      if (!stage.dataset.part) parts.forEach(li => li.classList.toggle('on', li.dataset.part === best));
    };
    const ask = () => { if (on && !queued) { queued = true; requestAnimationFrame(draw); } };
    new IntersectionObserver(es => { on = es[0].isIntersecting; stage.classList.toggle('run', on); ask(); }, { rootMargin: '20% 0px' }).observe(sec);
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    draw();
  }

  /* ---------- Opening hours: a retrograde hand over the shop's working day ---------- */
  function hours() {
    const el = $('retro'), t = tripoli(), from = 10, to = 22.5, cx = 300, cy = 300;
    const at = h => 180 + (h - from) / (to - from) * 180;
    const arc = (r, a, b) => `M${polar(cx, cy, r, at(a))}A${r} ${r} 0 0 1 ${polar(cx, cy, r, at(b))}`;
    const start = t.friday ? 17 : 10, isOpen = t.h >= start && t.h < to;
    let marks = '', small = '', nums = '';
    for (let h = from; h <= to + .01; h += .5) {
      const a = at(h), whole = h % 1 === 0;
      if (whole) marks += 'M' + polar(cx, cy, 232, a) + 'L' + polar(cx, cy, 214, a); else small += 'M' + polar(cx, cy, 232, a) + 'L' + polar(cx, cy, 224, a);
    }
    [10, 12, 14, 16, 18, 20, 22].forEach(h => { const [x, y] = polar(cx, cy, 190, at(h) + (h === 10 ? 7 : 0)); nums += `<text x="${x}" y="${y + 8}">${h > 12 ? h - 12 : h}</text>`; });
    const rings = [120, 100, 80, 60].map(r => `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`).join('');
    const rest = at(isOpen ? t.h : t.h >= to || t.h < 4 ? to : from);
    el.innerHTML = `<path class="frame" d="M0 ${cy}H22A278 278 0 0 1 578 ${cy}H600"/>
      <path class="day" d="${arc(246, from, to)}"/><path class="day lit" pathLength="1" d="${arc(246, start, to)}"/>
      <path class="r-mark" d="${marks}"/><path class="r-small" d="${small}"/><path class="r-rings" d="${rings}"/>${nums}
      <g class="r-hand${isOpen ? '' : ' off'}" style="--to:${rest.toFixed(1)}deg"><path d="M${cx} ${cy - 5}L${cx + 208} ${cy - 1}L${cx + 222} ${cy}L${cx + 208} ${cy + 1}L${cx} ${cy + 5}Z"/></g><circle class="r-hub" cx="${cx}" cy="${cy}" r="12"/>`;
    const show = () => el.classList.add('go');
    if (fx) new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); show(); } }, { threshold: .4 }).observe(el); else show();
    // Which opening comes next, for the sentence under the dial.
    const key = isOpen ? null : t.h < start ? (start === 17 ? 'today17' : 'today10') : (t.thursday ? 'next17' : 'next10');
    return { isOpen, key };
  }

  /* ---------- The half dial from the shop's logo, framing the last call ---------- */
  function arch() {
    const cx = 350, cy = 348; let marks = '';
    ['IX', 'X', 'XI', 'XII', 'I', 'II', 'III'].forEach((n, i) => {
      const a = 187 + i * 27.7, [x, y] = polar(cx, cy, 294, a);
      marks += `<text x="${x}" y="${y}" dy="9">${n}</text>`;
      if (i < 6) { const [u, v] = polar(cx, cy, 294, a + 13.85); marks += `<circle cx="${u}" cy="${v}" r="4.5"/>`; }
    });
    let t = ''; for (let i = 0; i <= 60; i++) { const a = 180 + i * 3; t += 'M' + polar(cx, cy, 246, a) + 'L' + polar(cx, cy, i % 5 ? 238 : 230, a); }
    $('arch').innerHTML = `<path class="draw" pathLength="1" d="M0 ${cy}H20A330 330 0 0 1 680 ${cy}H700"/><path class="draw thin" pathLength="1" d="M92 ${cy}A258 258 0 0 1 608 ${cy}"/><path class="thin" d="${t}"/><g class="r-num">${marks}</g><path class="rings" d="${[200, 160, 120, 80].map(r => `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`).join('')}"/>`;
  }

  window.Mechanics = { bezel, exploded, hours, arch, fx };
})();
