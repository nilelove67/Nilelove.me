{
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Leadership tree: Nile at the root, one limb per role, one figure per person. */
{
  const box = $('#tree'), panel = $('#branch'); let chosen = PEOPLE.length - 1, wide = 0;
  const tell = () => {
    const p = PEOPLE[chosen];
    panel.innerHTML = `<h3>${p.n} ${p.title}</h3><p>${p.text}</p><p><b>How I helped</b> ${p.help}</p>`;
    box.querySelectorAll('.limb').forEach((g, i) => { g.classList.toggle('on', i === chosen); g.setAttribute('aria-pressed', i === chosen); });
  };
  const draw = () => {
    const W = wide = box.clientWidth, small = W < 640, H = small ? 400 : 470, r = small ? 42 : 62, total = PEOPLE.reduce((a, p) => a + p.n, 0);
    const gap = small ? 10 : 60, step = Math.min(104, (W - gap * 2) / total), size = Math.min(step * .82, 58), left = (W - step * total - gap * 2) / 2;
    const root = [W / 2, H - r * 2 - 6]; let x = left;
    const limbs = PEOPLE.map((p, i) => {
      const mid = x + p.n * step / 2, fork = [mid, small ? 240 : 270], top = small ? 112 : 108;
      const twigs = Array.from({ length: p.n }, (_, k) => {
        const cx = x + (k + .5) * step, foot = top + size * 1.5 + (k % 2 ? 0 : small ? 16 : 24);
        return { cx, foot, d: `M${fork}Q${cx} ${fork[1] - 6} ${cx} ${foot}` };
      });
      const words = p.title.split(' '), hit = `<rect x="${x - gap / 2 + 1}" y="4" width="${p.n * step + gap - 2}" height="${fork[1]}" rx="16" class="hit"/>`;
      const out = `<g class="limb" role="button" tabindex="0" data-i="${i}" aria-label="${p.n} ${p.title}">${hit}
        <path class="wood" pathLength="1" d="M${root}C${root[0]} ${fork[1] + 46} ${mid} ${fork[1] + 64} ${fork}" stroke-width="${small ? 7 : 11}"/>
        ${twigs.map(t => `<path class="wood" pathLength="1" d="${t.d}" stroke-width="${small ? 4 : 6}"/>`).join('')}
        ${twigs.map((t, k) => `<svg class="leaf${k >= p.n - p.open ? ' open' : ''}" style="--i:${k}" x="${t.cx - size / 2}" y="${t.foot - size * 1.5}" width="${size}" height="${size * 1.5}" viewBox="0 0 40 60"><use href="#person"/></svg>`).join('')}
        <text x="${mid}" text-anchor="middle"><tspan class="num" x="${mid}" y="${small ? 44 : 50}">${p.n}</tspan>${words.map((w, k) => small ? `<tspan x="${mid}" y="${64 + k * 16}">${w}</tspan>` : k ? '' : `<tspan x="${mid}" y="80">${p.title}</tspan>`).join('')}</text></g>`;
      x += p.n * step + gap; return out;
    }).join('');
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}">${limbs}<clipPath id="disc"><circle cx="${W / 2}" cy="${H - r - 6}" r="${r}"/></clipPath>
      <image href="img/headshot.jpg" x="${W / 2 - r}" y="${H - r * 2 - 6}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMin slice" clip-path="url(#disc)"/><circle cx="${W / 2}" cy="${H - r - 6}" r="${r}" fill="none" stroke="#0c1836" stroke-width="5"/></svg>`;
    tell();
  };
  const choose = e => { const g = e.target.closest('.limb'); if (g) { chosen = +g.dataset.i; tell(); } };
  box.addEventListener('click', choose);
  box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(e); } });
  draw(); new ResizeObserver(() => { if (box.clientWidth !== wide) draw(); }).observe(box);
}

/* A night on shift: 190 figures move between four scenes. It plays only when someone asks. */
{
  const sec = $('#shift'), cv = $('#crew'), ctx = cv.getContext('2d'), scenes = $('#scenes'), N = 190, CORE = 130;
  scenes.innerHTML = SHIFT.map(([, t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('');
  const rnd = i => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
  /* Spread the pale figures evenly through the crowd. */
  const pale = Array.from({ length: N }, (_, i) => Math.floor((i + 1) * (N - CORE) / N) > Math.floor(i * (N - CORE) / N));
  let W, H, s, lay, boss, shown = -1, at = 0, move;
  const reel = $('#reel'), roll = $('#roll');
  reel.innerHTML = SHIFT.map((x, i) => `<button data-i="${i}" aria-pressed="${!i}">${x[0]}</button>`).join('');
  function plan() {
    W = cv.clientWidth; H = cv.clientHeight; const d = Math.min(2, devicePixelRatio || 1);
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const small = W < 700, top = sec.querySelector('.crewnote').getBoundingClientRect().bottom - cv.getBoundingClientRect().top + 8, base = H - 58, tall = base - top, cx = W / 2; s = Math.max(5, Math.min(11, Math.sqrt(W * tall / N) * .19));
    const ring = [], rows = small ? 10 : 6, cols = Math.ceil(N / rows), floor = [], coach = [], line = [];
    let k = 0, lane = 0;
    while (k < N) {
      const rx = s * (9 + lane * 3.3), n = Math.min(N - k, Math.floor(Math.PI * rx / (s * 2.9)));
      const flat = Math.min(1, tall * .86 / (s * (9 + 3.3 * 9)));
      for (let i = 0; i < n; i++) { const a = Math.PI * (n > 1 ? i / (n - 1) : .5); ring.push([cx + Math.cos(a) * Math.min(rx, W * .47 * (rx / (s * 42) + .2)), base - s * 3 - Math.sin(a) * rx * flat]); }
      k += n; lane++;
    }
    const spot = [W * (small ? .5 : .6), top + tall * .5];
    for (let i = 0; i < N; i++) {
      const c = i % cols, r = Math.floor(i / cols), x = W * .05 + (c + .5 + (rnd(i) - .5) * .5) * W * .9 / cols, y = top + 14 + (r + .72) * tall / rows;
      floor.push([x, y]);
      const dx = x - spot[0], dy = (y - spot[1]) * 1.4, far = Math.hypot(dx, dy) || 1, room = s * 11, push = far < room ? room / far : 1;
      coach.push([spot[0] + dx * push, spot[1] + dy * push / 1.4]);
      const q = i % 4; line.push([W * 1.02 - (i >> 2) * Math.max(s * 2.6, W * .021), base - 4 - q * s * 3.6 + (rnd(i) - .5) * 5]);
    }
    coach[0] = [spot[0] + s * 2.2, spot[1]];
    lay = [ring, floor, coach, line];
    boss = [[cx, base], [W * .12, top + tall * .55], [spot[0] - s * 2.2, spot[1]], [small ? W * .12 : W * .08, base - 4 - s * 13]];
    lay.rows = Array.from({ length: rows }, (_, r) => top + 14 + (r + .72) * tall / rows + s * .6); lay.spot = spot; lay.top = top;
  }
  const lerp = (a, b, p) => a + (b - a) * p, tint = (a, b, p) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], p))).join()})`;
  const person = (x, y, z) => { ctx.beginPath(); ctx.arc(x, y - z * 2.5, z * .82, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - z, y - z * 1.55, z * 2, z * 1.7, [z * .9, z * .9, z * .25, z * .25]); ctx.fill(); };
  function draw() {
    const k = Math.min(2, Math.floor(at)), f = at - k, e = f * f * (3 - 2 * f), to = k + 1, dawn = Math.max(0, k + e - 2);
    const now = Math.round(at);
    if (now !== shown) { shown = now; [...scenes.children].forEach((c, i) => c.classList.toggle('on', i === now)); sec.classList.toggle('day', now === 3); }
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, tint([12, 24, 54], [255, 145, 71], dawn)); sky.addColorStop(1, tint([24, 50, 120], [255, 210, 90], dawn));
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    if (dawn) { ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(W * .74, H - 30 - dawn * H * .2, Math.min(W, H) * .16, 0, 7); ctx.globalAlpha = dawn; ctx.fill(); ctx.globalAlpha = 1; }
    const aisles = Math.max(0, 1 - Math.abs(k + e - 1.5) / 1.1);
    if (aisles) { ctx.strokeStyle = `rgba(255,255,255,${.22 * aisles})`; ctx.lineWidth = 2; for (const y of lay.rows) { ctx.beginPath(); ctx.moveTo(W * .04, y); ctx.lineTo(W * .96, y); ctx.stroke(); } }
    const lamp = Math.max(0, 1 - Math.abs(k + e - 2) * 1.6);
    if (lamp) { ctx.fillStyle = `rgba(255,198,43,${.3 * lamp})`; ctx.beginPath(); ctx.ellipse(lay.spot[0], lay.spot[1], s * 8.5, s * 6, 0, 0, 7); ctx.fill(); }
    const A = lay[k], B = lay[to], body = tint([143, 176, 255], [12, 24, 54], dawn);
    ctx.fillStyle = body;
    for (let i = 0; i < N; i++) {
      const go = Math.min(1, Math.max(0, e * 1.35 - rnd(i) * .35)), hop = go > 0 && go < 1 ? Math.abs(Math.sin(go * 22 + i)) * s * .5 : 0;
      ctx.globalAlpha = pale[i] && i ? .42 : 1;
      person(lerp(A[i][0], B[i][0], go), lerp(A[i][1], B[i][1], go) - hop, s);
    }
    ctx.globalAlpha = 1;
    const bx = lerp(boss[k][0], boss[to][0], e), by = lerp(boss[k][1], boss[to][1], e);
    ctx.fillStyle = dawn > .5 ? '#1c4fc4' : '#ffc62b'; person(bx, by, s * 1.35);
  }
  const mark = i => reel.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  /* Glide to a scene, passing through the ones between. "stay" is the pause on each scene while playing. */
  function go(goal, stay = 0) {
    cancelAnimationFrame(move); mark(stay ? Math.round(at) : goal); roll.textContent = stay ? 'Pause' : 'Play the night';
    if (calm && !stay) { at = goal; return draw(); }
    let last = 0, wait = stay ? 1.6 : 0;
    const step = n => {
      const dt = Math.min(.05, (n - (last || n)) / 1000); last = n;
      if (wait > 0) wait -= dt;
      else {
        const dir = Math.sign(goal - at), edge = dir > 0 ? Math.floor(at + 1e-6) + 1 : Math.ceil(at - 1e-6) - 1;
        at = calm ? edge : dir > 0 ? Math.min(edge, at + dt / 1.5) : Math.max(edge, at - dt / .8);
        if (at === edge && stay) { mark(at); wait = stay; }
        draw();
      }
      if (at !== goal) move = requestAnimationFrame(step); else { move = 0; roll.textContent = 'Play the night'; }
    };
    if (at !== goal) move = requestAnimationFrame(step); else { move = 0; draw(); }
  }
  reel.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  roll.onclick = () => {
    if (roll.textContent === 'Pause') { cancelAnimationFrame(move); roll.textContent = 'Play the night'; return; }
    if (at > 2.98) at = 0;
    go(3, 2.4);
  };
  plan(); draw();
  const room = new ResizeObserver(() => { plan(); draw(); }); room.observe(cv); room.observe(sec.querySelector('.wrap'));
}

/* 30-second version. nilelove.me/#quick-marketing opens it on one role. */
{
  const box = $('#quick'); let role = LENSES[0].id;
  function fill(id, moved) {
    role = id; const l = LENSES.find(x => x.id === id);
    box.innerHTML = `<button class="shut" data-shut>Close</button><div class="in30">
      <h2>Nile Love in 30 seconds</h2>
      <p class="hire" id="hire">What are you hiring for?</p>
      <div class="roles" role="group" aria-labelledby="hire">${LENSES.map(x => `<button data-role="${x.id}" aria-pressed="${x.id === id}">${x.name}</button>`).join('')}</div>
      <p class="line">${l.line}</p>
      <ul class="top3">${l.proof.slice(0, 3).map(p => `<li><h3>${p[0]}</h3>${p[1]}</li>`).join('')}</ul>
      <dl>${FACTS.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
      <div class="cta">${RESUME ? `<a class="btn" href="${RESUME}" download>Download resume</a>` : ''}<a class="btn${RESUME ? ' line' : ''}" href="mailto:Nilelove67@gmail.com">Email me</a><a class="btn line" href="https://www.linkedin.com/in/nile-love" target="_blank" rel="noopener">LinkedIn</a><button class="btn line" data-link>Copy link to this view</button></div></div>`;
    if (moved) box.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
  }
  const open = id => { fill(id); if (!box.open) box.showModal(); box.scrollTop = 0; };
  document.querySelectorAll('[data-quick]').forEach(b => { b.onclick = () => open($('#work').dataset.lens); });
  box.addEventListener('click', async e => {
    const b = e.target.closest('button');
    if (e.target === box || b?.hasAttribute('data-shut')) return box.close();
    if (b?.dataset.role) return fill(b.dataset.role, true);
    if (b?.hasAttribute('data-link')) {
      const url = 'https://nilelove.me/#quick-' + role;
      try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied'; } catch { b.textContent = url.replace('https://', ''); }
    }
  });
  box.addEventListener('close', () => { if (location.hash.startsWith('#quick')) history.replaceState(null, '', location.pathname); });
  const route = () => { const m = location.hash.match(/^#quick(?:-(.+))?$/); if (m) open(LENSES.some(l => l.id === m[1]) ? m[1] : LENSES[0].id); };
  addEventListener('hashchange', route); route();
}
}
