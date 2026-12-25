{
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The jump: a small jointed figure. Angles are degrees from straight down, positive is forward. */
const scene = $('#scene'), PB = 7.46;
const POSE = {
  take: { t: 2, aL: 120, fL: 200, aR: -55, fR: 20, hL: -28, kL: -34, hR: 82, kR: -4 },
  hang: { t: -12, aL: 172, fL: 186, aR: 150, fR: 172, hL: -22, kL: -78, hR: 4, kR: -58 },
  tuck: { t: 38, aL: 96, fL: 92, aR: 84, fR: 80, hL: 88, kL: 66, hR: 80, kR: 58 },
  land: { t: 44, aL: 70, fL: 84, aR: 58, fR: 74, hL: 104, kL: -18, hR: 98, kR: -24 },
  stand: { t: 0, aL: 130, fL: 158, aR: -130, fR: -158, hL: 9, kL: 5, hR: -9, kR: -5 }
};
const mix = (a, b, p) => { const e = p * p * (3 - 2 * p), o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * e; return o; };
function stride(ph) {
  const s = Math.sin(ph), leg = q => { const h = 12 + 42 * Math.sin(q); return [h, h - 14 - 82 * Math.max(0, Math.cos(q))]; };
  const [hL, kL] = leg(ph), [hR, kR] = leg(ph + Math.PI);
  return { t: 12, aL: -48 * s, fL: -48 * s + 88, aR: 48 * s, fR: 48 * s + 88, hL, kL, hR, kR };
}
let W, H, ppm, x0, gy, u, burst = [];
const vec = (p, a, l) => [p[0] + Math.sin(a * Math.PI / 180) * l, p[1] + Math.cos(a * Math.PI / 180) * l];
const feet = q => ['L', 'R'].map(s => vec(vec([0, 0], q['h' + s], 25 * u), q['k' + s], 25 * u));
const low = q => Math.max(...feet(q).map(f => f[1])) + 3 * u;
function man(q, x, y) {
  const hip = [x, y], neck = vec(hip, 180 - q.t, 30 * u), head = vec(neck, 180 - q.t * .6, 12 * u), sh = vec(hip, 180 - q.t, 27 * u);
  const L = (a, b, c, w) => `<path d="M${a.map(n => n.toFixed(1))}L${b.map(n => n.toFixed(1))}" stroke="${c}" stroke-width="${w * u}"/>`;
  const limb = (s, dark) => {
    const k = vec(hip, q['h' + s], 25 * u), f = vec(k, q['k' + s], 25 * u), toe = vec(f, q['k' + s] + 78, 8 * u), mid = vec(hip, q['h' + s], 14 * u), skin = dark ? '#6d3f26' : '#8a5233';
    return L(hip, k, skin, 9) + L(k, f, skin, 7.5) + L(f, toe, dark ? '#d9a413' : '#fff', 6) + L(hip, mid, dark ? '#123a99' : '#2360e0', 12);
  };
  const arm = (s, dark) => { const e = vec(sh, q['a' + s], 16 * u), h = vec(e, q['f' + s], 15 * u), c = dark ? '#6d3f26' : '#8a5233'; return L(sh, e, c, 6.5) + L(e, h, c, 5.5) + L(h, vec(h, q['f' + s], 1 * u), c, 7); };
  const r = 8.6 * u, tilt = q.t * .7;
  return `<g stroke-linecap="round" stroke-linejoin="round" fill="none">${arm('R', 1)}${limb('R', 1)}${limb('L')}${L(hip, sh, '#ffc62b', 14)}${L(vec(hip, 180 - q.t, 15 * u), vec(hip, 180 - q.t, 18.5 * u), '#1c4fc4', 14).replace('<path', '<path stroke-linecap="butt"')}${L(sh, neck, '#8a5233', 7)}</g>
    <g transform="translate(${head[0].toFixed(1)} ${head[1].toFixed(1)}) rotate(${tilt.toFixed(1)})"><circle r="${r}" fill="#8a5233"/><path d="M${-r} ${-r * .1}A${r} ${r} 0 0 1 ${r * .82} ${-r * .57}L${r * .5} ${-r * .3}Q${-r * .3} ${-r * .55} ${-r * .55} ${r * .15}Z" fill="#17100c"/><circle cx="${r * .5}" cy="${-r * .02}" r="${r * .11}" fill="#17100c"/><path d="M${r * .35} ${r * .45}Q${r * .6} ${r * .55} ${r * .74} ${r * .3}" stroke="#17100c" stroke-width="${r * .12}" fill="none" stroke-linecap="round"/></g>
    <g stroke-linecap="round" fill="none">${arm('L')}</g>`;
}
const RUN = 1.5, FLY = .95, SIT = .45, END = RUN + FLY + SIT + .6;
function frame(t) {
  const mark = x0 + PB * ppm, start = -40 * u, takeH = low(POSE.take), tuckH = low(POSE.tuck), heel = Math.min(...feet(POSE.tuck).map(f => f[0]));
  const x1 = x0 - feet(POSE.take)[0][0], x2 = mark - heel, arc = [];
  const fly = p => [x1 + (x2 - x1) * p, gy - (takeH + (tuckH - takeH) * p) - 4 * p * (1 - p) * .62 * Math.max(ppm, 52)];
  let q, x, y, d = 0;
  if (t < RUN) { const p = t / RUN; x = start + (x1 - start) * (p * .75 + p * p * .25); const g = stride(p * Math.PI * 7.5 + .8); q = p > .93 ? mix(g, POSE.take, (p - .93) / .07) : g; y = gy - low(q) - Math.abs(Math.sin(p * Math.PI * 7.5 + .8)) * 3 * u; }
  else if (t < RUN + FLY) { const p = (t - RUN) / FLY; q = p < .4 ? mix(POSE.take, POSE.hang, p / .4) : p < .55 ? POSE.hang : mix(POSE.hang, POSE.tuck, (p - .55) / .45); [x, y] = fly(p); d = PB * p; }
  else { const p = (t - RUN - FLY) / SIT, r = (t - RUN - FLY - SIT) / .6; d = PB;
    q = p < 1 ? mix(POSE.tuck, POSE.land, p) : mix(POSE.land, POSE.stand, Math.min(1, r));
    const sit = mark - Math.min(...feet(POSE.land).map(f => f[0])); x = p < 1 ? x2 + (sit - x2) * p : sit + (mark + 18 * u - sit) * Math.min(1, r); y = gy - low(q); }
  const fp = Math.min(1, Math.max(0, (t - RUN) / FLY));
  for (let i = 0; i <= 24 * fp; i++) arc.push(fly(i / 24).map(n => n.toFixed(1)).join(' '));
  const s = t - RUN - FLY, sand = s > 0 && s < .8 ? burst.map(([a, v, r]) => `<circle cx="${mark + Math.cos(a) * v * s * u * 1.5}" cy="${Math.min(gy + 4, gy - Math.sin(a) * v * s * u * 1.5 + 260 * u * s * s)}" r="${r * u}" fill="#c4ac7c"/>`).join('') : '';
  $('#world').removeAttribute('transform');
  $('#move').innerHTML = `${arc.length > 1 ? `<path d="M${arc.join('L')}" fill="none" stroke="#1c4fc4" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>` : ''}
    <ellipse cx="${x}" cy="${gy + 3}" rx="${20 * u}" ry="${3 * u}" fill="#0c1836" opacity="${Math.max(.08, .26 - (gy - y - 50 * u) / 400)}"/>${s >= 0 ? `<path d="M${mark} ${gy - 6}V${gy + 34}" stroke="#1c4fc4" stroke-width="4"/>` : ''}${man(q, x, y)}${sand}`;
  $('#dist').textContent = d.toFixed(2) + ' m';
}
function build() {
  W = scene.clientWidth; const phone = W < 640;
  x0 = W * (phone ? .2 : .24); ppm = (W * .95 - x0) / 8;
  u = Math.max(Math.min(1.8 * ppm, 190), 92) / 110;
  H = Math.round(110 * u * 1.62 + 62); gy = H - 46;
  scene.setAttribute('viewBox', `0 0 ${W} ${H}`); scene.style.height = H + 'px';
  const ticks = Array.from({ length: 81 }, (_, i) => `<path d="M${x0 + i * ppm / 10} ${gy + 12}v${i % 10 ? 6 : 14}" stroke="#0c1836" stroke-width="${i % 10 ? 1 : 2.5}"/>${i % 10 ? '' : `<text x="${x0 + i * ppm / 10}" y="${gy + 42}" text-anchor="middle">${i / 10}${i === 80 ? ' m' : ''}</text>`}`).join('');
  const stripes = Array.from({ length: 40 }, (_, i) => `<rect x="${x0 - (i + 1) * 60 * u}" y="${gy}" width="${8 * u}" height="12" fill="#6f95ea"/>`).join('');
  scene.innerHTML = `<g id="world"><rect x="-4000" y="${gy}" width="${x0 + 4000}" height="12" fill="#1c4fc4"/>${stripes}<rect x="${x0}" y="${gy}" width="${W - x0}" height="12" fill="#d3bd91"/><path d="M-4000 ${gy + 12}H${W}" stroke="#0c1836" stroke-width="2.5"/><rect x="${x0 - 9}" y="${gy - 1}" width="9" height="14" fill="#fff" stroke="#0c1836" stroke-width="2"/>${ticks}<g id="move"></g></g>`;
}
let raf, t0;
function jump() {
  cancelAnimationFrame(raf); t0 = performance.now();
  burst = Array.from({ length: 26 }, () => [.35 + Math.random() * 2.3, 50 + Math.random() * 120, 1 + Math.random() * 2]);
  const run = n => { const t = Math.min(END, (n - t0) / 1000); frame(Math.max(0, t)); if (t < END) raf = requestAnimationFrame(run); };
  raf = requestAnimationFrame(run);
}
const rest = () => { cancelAnimationFrame(raf); build(); frame(calm ? RUN + FLY * .48 : END); $('#dist').textContent = PB + ' m'; };
rest();
let wide = W;
new ResizeObserver(() => { if (scene.clientWidth !== wide) { wide = scene.clientWidth; stopGame(); rest(); } }).observe(scene);
if (calm) $('#again').hidden = true;
else {
  $('#again').onclick = jump;
  const watch = new IntersectionObserver(es => { if (es[0].isIntersecting) { jump(); watch.disconnect(); } }, { threshold: .6 });
  watch.observe(scene);
}

/* The game: tap Run to build speed, then Jump as close to the white board as you can. */
const say = t => { $('#say').textContent = t; };
let game, best = 0;
function stopGame() { game = null; $('#dist + span').textContent = 'Personal best, April 2025'; $('#game').hidden = true; $('#play').hidden = false; $('#again').hidden = calm; }
function startGame() {
  cancelAnimationFrame(raf); build(); burst = [];
  game = { x: x0 - 900 * u, speed: 0, phase: 'ready', ph: 0, last: 0 };
  $('#game').hidden = false; $('#play').hidden = true; $('#again').hidden = true;
  say('Tap Run fast to build speed, then tap Jump just before the white board.');
  $('#run').textContent = 'Run'; $('#dist').textContent = '0.00 m'; $('#dist + span').textContent = 'Your jump';
  paint(); $('#run').focus({ preventScroll: true });
}
const flag = (d, c, label) => `<path d="M${x0 + d * ppm} ${gy - 96 * u}V${gy + 10}" stroke="${c}" stroke-width="3"/><text x="${x0 + d * ppm - 6}" y="${gy - 88 * u}" text-anchor="end" fill="${c}">${label}</text>`;
function paint() {
  const g = game; let q, x = g.x, y, dust = '';
  if (g.phase === 'ready') { q = POSE.stand; y = gy - low(q); q = { ...q, aL: 20, fL: 60, aR: -20, fR: 30 }; }
  else if (g.phase === 'run') { q = stride(g.ph); y = gy - low(q) - Math.abs(Math.sin(g.ph)) * 3 * u; }
  else {
    const p = Math.min(1, g.t / FLY), a = g.land - Math.min(...feet(POSE.land).map(f => f[0])), y1 = gy - low(POSE.take), y2 = gy - low(POSE.land);
    q = p < .4 ? mix(POSE.take, POSE.hang, p / .4) : p < .55 ? POSE.hang : p < .9 ? mix(POSE.hang, POSE.tuck, (p - .55) / .35) : mix(POSE.tuck, POSE.land, (p - .9) / .1);
    x = g.x + (a - g.x) * p; y = y1 + (y2 - y1) * p - 4 * p * (1 - p) * .62 * Math.max(ppm, 52);
    const s = g.t - FLY;
    if (s > 0 && s < .8) dust = burst.map(([an, v, r]) => `<circle cx="${g.land + Math.cos(an) * v * s * u * 1.5}" cy="${Math.min(gy + 4, gy - Math.sin(an) * v * s * u * 1.5 + 260 * u * s * s)}" r="${r * u}" fill="#c4ac7c"/>`).join('');
  }
  const slide = Math.max(0, Math.min(W * .2, x0 * .75) - x);
  $('#world').setAttribute('transform', `translate(${slide.toFixed(1)} 0)`);
  $('#move').innerHTML = flag(PB, '#1c4fc4', `My ${PB} m`) + (g.d > 0 && g.phase === 'done' && !g.foul ? flag(Math.min(g.d, 8.2), '#0c1836', '') : '') +
    `<ellipse cx="${x}" cy="${gy + 3}" rx="${20 * u}" ry="${3 * u}" fill="#0c1836" opacity=".2"/>${man(q, x, y)}${dust}`;
  $('.speed i').style.transform = `scaleX(${g.speed})`;
}
function tick(n) {
  const g = game; if (!g) return;
  const dt = Math.min(.05, (n - (g.last || n)) / 1000); g.last = n;
  if (g.phase === 'run') {
    g.speed = Math.max(0, g.speed - .42 * dt);
    const v = (90 + 230 * g.speed) * u; g.x += v * dt; g.ph += v * dt / (17 * u);
    if (g.x > x0 + 40 * u) return finish('You ran through the board. Tap Jump a little earlier.');
  } else if (g.phase === 'fly') {
    g.t += dt;
    if (!g.foul) $('#dist').textContent = (g.d * Math.min(1, g.t / FLY)).toFixed(2) + ' m';
    if (g.t > FLY + .8) {
      if (g.foul) return finish('Foul. Your foot crossed the board, so it doesn’t count.');
      best = Math.max(best, g.d);
      const cm = Math.round((g.d - PB) * 100), short = cm > -100 ? `${-cm} cm` : `${(-cm / 100).toFixed(2)} m`;
      return finish(cm > 0 ? `${g.d.toFixed(2)} m. You beat me by ${cm} cm!` : cm === 0 ? 'A dead tie. Go again?' : `${g.d.toFixed(2)} m, ${short} short of my best.${best > g.d ? ` Your best is ${best.toFixed(2)} m.` : ''}`);
    }
  }
  paint(); raf = requestAnimationFrame(tick);
}
function finish(text) { game.phase = 'done'; paint(); $('#dist').textContent = (game.foul || !game.d ? '0.00' : game.d.toFixed(2)) + ' m'; $('#run').textContent = 'Try again'; say(text); }
function stepUp() {
  if (!game) return;
  if (game.phase === 'done') return startGame();
  if (game.phase === 'ready') { game.phase = 'run'; game.last = 0; raf = requestAnimationFrame(tick); }
  if (game.phase === 'run') game.speed = Math.min(1, game.speed + .12);
}
function leap() {
  const g = game; if (!g || g.phase !== 'run') return;
  const gap = (x0 - g.x) / (64 * u);
  g.foul = gap < -.08; g.d = Math.max(1, 2.5 + 5.7 * g.speed - Math.max(0, gap)); g.phase = 'fly'; g.t = 0;
  g.land = x0 + Math.min(8.2, g.foul ? 5 : g.d) * ppm;
  if (g.land < g.x + 40 * u) g.land = g.x + 40 * u;
  burst = Array.from({ length: 26 }, () => [.35 + Math.random() * 2.3, 50 + Math.random() * 120, 1 + Math.random() * 2]);
}
/* Fingers and mice act on press, so fast taps all count. Keyboard presses arrive as clicks with no detail. */
for (const [id, fn] of [['#run', stepUp], ['#leap', leap]]) {
  $(id).addEventListener('pointerdown', fn);
  $(id).addEventListener('click', e => { if (!e.detail) fn(); });
}
$('#pit')?.addEventListener('keydown', e => {
  if (!game || e.repeat) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); stepUp(); } else if (e.key === 'ArrowUp') { e.preventDefault(); leap(); }
});
$('#play').onclick = startGame;
$('#quit').onclick = () => { stopGame(); rest(); $('#play').focus({ preventScroll: true }); };

/* Runway across the top: the runner follows the scroll and jumps at Contact. */
{
  const svg = $('#runner'), tape = $('.tape'); let queued;
  const place = () => {
    queued = 0;
    const page = document.documentElement, p = Math.min(1, Math.max(0, scrollY / Math.max(1, page.scrollHeight - innerHeight)));
    tape.style.transform = `scaleX(${p})`;
    if (calm) return;
    const keep = u, wide = svg.clientWidth; u = .21;
    const x = 12 + p * (wide - 34), ground = 25, f = (p - .93) / .06;
    let q = p > .001 && p < .93 ? stride(x / 6) : POSE.stand, y = ground - low(q);
    if (f >= 0 && f < 1) { q = f < .4 ? mix(POSE.take, POSE.hang, f / .4) : mix(POSE.hang, POSE.tuck, (f - .4) / .6); y = ground - low(POSE.take) - 4 * f * (1 - f) * 16; }
    svg.innerHTML = man(q, x, y); u = keep;
  };
  const ask = () => { queued ||= requestAnimationFrame(place); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); place();
}

/* Awards */
$('#awards').innerHTML = AWARDS.map(a => `<div><h3>${a.name}</h3><small>Amazon, ${a.when}</small><p>${a.text}</p></div>`).join('');

/* Strengths: each view has its own link, such as nilelove.me/#marketing */
const tabs = $('.tabs'), lens = $('#lens');
tabs.innerHTML = '<i></i>' + LENSES.map(l => `<button role="tab" id="tab-${l.id}" aria-controls="lens" data-id="${l.id}">${l.name}</button>`).join('');
/* Slide the highlight behind the chosen tab. */
function glide(box) {
  const b = box.querySelector('[aria-selected=true]'), i = box.querySelector('i');
  i.style.cssText = `width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)`;
}
function pick(box, id) {
  box.querySelectorAll('button').forEach(b => { const on = b.dataset.id === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  glide(box);
}
let swap;
function show(id, move) {
  const l = LENSES.find(x => x.id === id);
  $('#work').dataset.lens = id;
  pick(tabs, id);
  lens.setAttribute('aria-labelledby', 'tab-' + id);
  const fill = () => {
    lens.classList.remove('out');
    lens.innerHTML = `<p>${l.line}</p><ul class="proof${move ? ' in' : ''}">${l.proof.map((p, i) => `<li style="--i:${i}"><h3>${p[0]}</h3>${p[1]}<small>${p[2]}</small></li>`).join('')}</ul>
    <ul class="skills${move ? ' in' : ''}">${l.skills.map((s, i) => `<li style="--i:${i + 3}">${s}</li>`).join('')}</ul>`;
  };
  clearTimeout(swap);
  if (move && !calm) { lens.classList.add('out'); swap = setTimeout(fill, 180); } else fill();
}
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show(b.dataset.id, true); history.replaceState(null, '', '#' + b.dataset.id); } });
tabs.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
  const i = LENSES.findIndex(l => l.id === $('#work').dataset.lens), n = LENSES[(i + d + LENSES.length) % LENSES.length].id;
  e.preventDefault(); show(n, true); $('#tab-' + n).focus();
});
function route() {
  if (location.hash.startsWith('#quick')) return true;
  const id = location.hash.slice(1);
  if (LENSES.some(l => l.id === id)) { show(id, true); $('#work').scrollIntoView(); return true; }
}
show('operations'); 
addEventListener('hashchange', route);

/* Career lanes on a shared time axis that ends with the current year. */
const now = new Date(), y0 = 2022, y1 = now.getFullYear() + 1, span = y1 - y0;
const at = (s, end) => { const [y, m] = s.split('-').map(Number); return (y + (m - (end ? 0 : 1)) / 12 - y0) / span * 100; };
const nice = s => new Date(s + '-15').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
$('.axis').innerHTML = `<div>${Array.from({ length: span }, (_, i) => `<span>${y0 + i}</span>`).join('')}</div>`;
$('#lanes').innerHTML = JOBS.map((j, n) => {
  let bar = `<span style="left:0">${j.season}</span>`;
  if (j.from) {
    const l = at(j.from), r = j.to ? at(j.to, true) : (now.getFullYear() + (now.getMonth() + now.getDate() / 31) / 12 - y0) / span * 100;
    const label = j.loose || `${nice(j.from)} to ${j.to ? nice(j.to) : 'now'}`;
    const side = l > 100 - r ? `right:calc(${100 - l}% + 10px)` : `left:calc(${r}% + 10px)`;
    bar = `<i class="${j.sport ? 'sport' : ''}${j.loose ? ' loose' : ''}" style="--l:${l}%;--w:${r - l}%"></i><span style="${side}">${label}</span>`;
  }
  return `<details class="lane"${n ? '' : ' open'}><summary><div><h3>${j.role}</h3><p>${j.org}</p></div><div class="bar">${bar}</div></summary>
    <div class="more"><p>${j.note}</p><ul>${j.points.map(p => `<li>${p}</li>`).join('')}</ul></div></details>`;
}).join('');

/* Projects and their summaries. */
$('#grid').innerHTML = PROJECTS.map(p => `<button class="card" data-id="${p.id}"><div class="shot"><img src="img/${p.id}.jpg" alt="" loading="lazy"></div><h3>${p.title}</h3><p>${p.line}</p><small>${p.by}</small></button>`).join('');
const sheet = $('#sheet');
$('#grid').addEventListener('click', e => {
  const c = e.target.closest('.card'); if (!c) return;
  const p = PROJECTS.find(x => x.id === c.dataset.id);
  $('#body').innerHTML = `<h2>${p.title}</h2><div class="pills story" role="tablist" aria-label="Project story"><i></i>${['Problem', 'What I did', 'Outcome'].map((t, i) => `<button role="tab" data-id="${i}" aria-controls="told">${t}</button>`).join('')}</div>
    <div id="told" role="tabpanel" aria-live="polite"></div>
    <div class="cta"><button class="btn dark" id="more">Next</button><a class="btn" href="https://nilelove.me/${p.id}.pdf" target="_blank" rel="noopener">Open the PDF (${p.size})</a></div>
    <details><summary>Read the full summary</summary>${p.body}</details>`;
  const box = $('.story'), turn = n => {
    pick(box, String(n)); box.dataset.at = n;
    $('#told').innerHTML = `<p>${p.story[n]}</p>`; $('#more').hidden = n > 1;
  };
  box.onclick = e => { const b = e.target.closest('button'); if (b) turn(+b.dataset.id); };
  box.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (+box.dataset.at + d + 3) % 3; turn(n); box.querySelectorAll('button')[n].focus(); } };
  $('#more').onclick = () => { const n = +box.dataset.at + 1; turn(n); if (n > 1) box.querySelectorAll('button')[n].focus(); };
  sheet.showModal(); sheet.scrollTop = 0; turn(0);
});
$('#shut').onclick = () => sheet.close();
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });

/* Long jump progression. Bars start at 6.8 m so the gains are visible. */
$('#marks').innerHTML = MARKS.map(([m, d]) => `<div><b>${m.toFixed(2)} m</b><span>${d}</span><i style="height:${(m - 6.8) * 230}px"></i></div>`).join('');

/* Off the clock: posters and covers. A drawn title card shows if an image is missing. */
const shelf = $('#shelf'), shelfTabs = $('#shelfTabs');
shelfTabs.innerHTML = '<i></i>' + SHELVES.map(s => `<button role="tab" aria-controls="shelf" data-id="${s.id}">${s.name}</button>`).join('');
/* Song clips stream from Apple. One plays at a time. */
const tune = new Audio(); tune.preload = 'none';
function hush() { tune.pause(); shelf.querySelectorAll('.playing').forEach(b => { b.classList.remove('playing'); b.setAttribute('aria-pressed', false); }); }
tune.onended = hush;
shelf.addEventListener('click', e => {
  const b = e.target.closest('[data-song]'); if (!b) return;
  const on = b.classList.contains('playing'); hush(); if (on) return;
  b.classList.add('playing'); b.setAttribute('aria-pressed', true);
  tune.src = SONGS[b.dataset.song].src;
  tune.play().catch(err => { if (err.name !== 'AbortError') { hush(); b.closest('.pick').querySelector('.clip span').textContent = 'The clip can’t play here'; } });
});
function stock(id) {
  hush();
  const s = SHELVES.find(x => x.id === id);
  pick(shelfTabs, id);
  shelf.className = s.square ? 'square' : '';
  shelf.innerHTML = s.items.map((f, i) => `<article class="pick" style="--i:${i}">${SONGS[f[3]] ? `<button class="art" data-song="${f[3]}" aria-pressed="false" aria-label="Play a clip of ${SONGS[f[3]].song} from ${f[0]}">` : '<div class="art">'}<span>${f[0]}</span><img src="img/art/${f[3]}.jpg" alt="${s.square ? 'Cover of' : 'Poster for'} ${f[0]}" loading="lazy">${SONGS[f[3]] ? '<em aria-hidden="true"></em></button>' : '</div>'}
    <h3>${f[0]}</h3><small>${f[2] ? f[2] + ', ' : ''}${f[1]}</small>${f[4] ? `<p>${f[4]}</p>` : ''}${SONGS[f[3]] ? `<p class="clip"><span>${SONGS[f[3]].song}</span><a href="${SONGS[f[3]].url}" target="_blank" rel="noopener">Apple Music</a></p>` : ''}</article>`).join('');
  shelf.querySelectorAll('img').forEach(i => { i.onerror = () => i.remove(); });
  shelf.scrollLeft = 0;
}
shelfTabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) stock(b.dataset.id); });
shelfTabs.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
  const i = SHELVES.findIndex(s => s.id === e.target.dataset.id), n = SHELVES[(i + d + SHELVES.length) % SHELVES.length].id;
  e.preventDefault(); stock(n); shelfTabs.querySelector(`[data-id=${n}]`).focus();
});
stock('films');
const slide = d => shelf.scrollBy({ left: d * shelf.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
$('#prev').onclick = () => slide(-1); $('#next').onclick = () => slide(1);
new ResizeObserver(() => { glide(tabs); glide(shelfTabs); }).observe(document.body);
document.fonts?.ready.then(() => { glide(tabs); glide(shelfTabs); });

/* Knicks: live from ESPN on every visit. The ball smiles above .500 and frowns below it. */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function drawKnicks(k, live) {
  const up = Math.sign(k.wins - k.losses);
  $('#rec').textContent = `${k.wins}–${k.losses}`;
  $('#mood').textContent = up > 0 ? 'Above .500, so the ball is smiling.' : up < 0 ? 'Below .500, so the ball is not happy.' : 'Dead even at .500.';
  $('#knicks').dataset.mood = up;
  const face = $('#face');
  face.setAttribute('aria-label', up > 0 ? 'Smiling basketball' : up < 0 ? 'Frowning basketball' : 'Basketball with a straight face');
  const mouth = up > 0 ? 'M62 118Q100 168 138 118' : up < 0 ? 'M66 146Q100 106 134 146' : 'M68 134H132';
  const brow = up < 0 ? '<path d="M58 78Q66 68 80 66M142 78Q134 68 120 66"/>' : up > 0 ? '<path d="M56 68Q68 58 80 66M144 68Q132 58 120 66"/>' : '';
  face.innerHTML = `<circle cx="100" cy="100" r="92" fill="#f58426"/><path d="M100 8a92 92 0 0 1 0 184 110 110 0 0 0 0-184Z" fill="#dd6c12" opacity=".55"/>
    <g fill="none" stroke="#0c1836" stroke-width="5"><path d="M8 100H40M160 100H192M100 8V40M100 172V192M34 36Q66 66 52 100 66 140 34 164M166 36Q134 66 148 100 134 140 166 164" opacity=".55"/><circle cx="100" cy="100" r="92"/></g>
    <circle cx="100" cy="106" r="56" fill="#f58426"/><g class="eyes" fill="#0c1836"><ellipse cx="78" cy="94" rx="8" ry="11"/><ellipse cx="122" cy="94" rx="8" ry="11"/><circle cx="81" cy="90" r="3" fill="#fff"/><circle cx="125" cy="90" r="3" fill="#fff"/></g>
    <g fill="none" stroke="#0c1836" stroke-width="7" stroke-linecap="round"><path d="${mouth}"/>${brow}</g>`;
  const day = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const row = g => `<li><span>${esc(day(g.date))}</span><b>${g.home ? 'vs' : 'at'} ${esc(g.opp)}</b>`;
  $('#last').innerHTML = k.last.map(g => row(g) + `<em class="${g.won ? 'w' : 'l'}">${g.won ? 'W' : 'L'} ${esc(g.us)}–${esc(g.them)}</em></li>`).join('') || '<li>No games played yet</li>';
  $('#soon').innerHTML = k.next.map(g => row(g) + `<em>${g.tbd ? 'Time TBD' : esc(new Date(g.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }))}</em></li>`).join('') || '<li>Next schedule to come</li>';
  $('#asof').textContent = live ? 'Live from ESPN. Times are in your time zone.' : `As of ${k.asOf}. Times are in your time zone.`;
}
function readKnicks(sched) {
  const [wins, losses] = sched.team.recordSummary.split('-').map(Number);
  if (!Number.isFinite(wins) || !Number.isFinite(losses)) throw new Error('No record');
  const games = sched.events.map(e => {
    const c = e.competitions[0], us = c.competitors.find(t => t.team.abbreviation === 'NY'), them = c.competitors.find(t => t !== us);
    return { date: e.date, tbd: e.timeValid === false, done: c.status.type.completed, state: c.status.type.state, name: c.status.type.name, home: us.homeAway === 'home', opp: them.team.shortDisplayName || them.team.displayName, us: us.score?.displayValue, them: them.score?.displayValue, won: us.winner };
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
  return { wins, losses, last: games.filter(g => g.done && g.us != null).slice(-5).reverse(), next: games.filter(g => g.state === 'pre' && !/POSTPONED|CANCELED/.test(g.name)).slice(0, 5) };
}
drawKnicks(KNICKS, false);
{
  fetch('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/ny/schedule')
    .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(s => drawKnicks(readKnicks(s), true)).catch(() => {});
}

/* The globe spins to each place and drops a pin. The map loads as this section gets close. */
{
  const cv = $('#globe'), ctx = cv.getContext('2d'), stops = $('#stops'), spot = $('#spot');
  const past = p => { const [y, m] = p.when.split('-').map(Number); return now >= new Date(y, m, 1); };
  const next = PLACES.find(p => p.when && !past(p)), been = PLACES.filter(p => !p.when || past(p));
  const abroad = been.filter(p => p.kind === 'country'), states = been.filter(p => p.kind === 'state');
  const chips = list => `<div>${list.map(p => `<button data-n="${PLACES.indexOf(p)}">${p.name}</button>`).join('')}</div>`;
  stops.innerHTML = `${next ? `<h4>Next</h4>${chips([next])}` : ''}<h4>${abroad.length} countries outside the US</h4>${chips(abroad)}<h4>${states.length} US states</h4>${chips(states)}`;
  let here = next || been[0], proj, path, size = 0, view = { at: [-60, 25], zoom: 1 }, drop = 1, fly;
  const month = w => new Date(w + '-15').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  function tell() {
    const p = here, top = p === next ? 'Next location' : p.kind === 'state' ? 'United States' : p.area || "Places I've been";
    spot.innerHTML = `<small>${top}</small><h3>${p.name}</h3>${p.when ? `<p>${month(p.when)}</p>` : p.note ? `<p>${p.note}</p>` : ''}`;
    stops.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', PLACES[b.dataset.n] === p));
  }
  function draw() {
    if (!proj) return;
    const R = size / 2, shape = (g, fill, line, w) => { ctx.beginPath(); path(g); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.strokeStyle = line; ctx.lineWidth = w; ctx.stroke(); } };
    proj.scale(R * view.zoom).rotate([-view.at[0], -view.at[1]]);
    ctx.fillStyle = '#1c4fc4'; ctx.fillRect(0, 0, size, size);
    shape(grid, 0, '#ffffff26', 1);
    shape(WORLD.land, '#ece6dc'); WORLD.been.forEach(g => shape(g, '#ffc62b'));
    shape(WORLD.next, next ? '#ff9147' : '#ffc62b');
    shape(WORLD.lines, 0, '#0c183655', .8); shape(WORLD.states, 0, '#0c183655', .8);
    const shade = ctx.createRadialGradient(R * .7, R * .6, R * .3, R, R, R);
    shade.addColorStop(0, '#ffffff1f'); shade.addColorStop(.6, '#0c183600'); shade.addColorStop(1, '#0c183666');
    ctx.fillStyle = shade; ctx.fillRect(0, 0, size, size);
    const seen = p => d3.geoDistance(p.at, view.at) < 1.5;
    for (const p of PLACES) if (p !== here && seen(p)) {
      const [x, y] = proj(p.at);
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fillStyle = '#0c1836'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    if (drop > 0 && seen(here)) {
      const [x, y] = proj(here.at), r = Math.max(13, size * .034), fall = Math.min(1, drop / .55), after = Math.max(0, (drop - .55) / .45);
      const lift = (1 - fall * fall) * size * .45 + Math.sin(after * Math.PI) * size * .03;
      ctx.beginPath(); ctx.ellipse(x, y, r * .6 * fall, r * .22 * fall, 0, 0, 7); ctx.fillStyle = '#0c183677'; ctx.fill();
      if (after && after < 1) { ctx.beginPath(); ctx.arc(x, y, r * (1 + after * 2.4), 0, 7); ctx.strokeStyle = `rgba(255,255,255,${1 - after})`; ctx.lineWidth = 3; ctx.stroke(); }
      const cy = y - lift - r * 2.1;
      ctx.beginPath(); ctx.arc(x, cy, r, Math.PI * .85, Math.PI * .15); ctx.quadraticCurveTo(x + r * .55, cy + r * 1.1, x, y - lift); ctx.quadraticCurveTo(x - r * .55, cy + r * 1.1, x - r * Math.cos(Math.PI * .15), cy + r * Math.sin(Math.PI * .15)); ctx.closePath();
      ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#0c1836'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, cy, r * .42, 0, 7); ctx.fillStyle = '#1c4fc4'; ctx.fill();
    }
  }
  /* "lap" adds one full turn of the globe on the way. */
  function go(p, lap) {
    here = p; tell(); cancelAnimationFrame(fly);
    if (!proj) return;
    const from = { at: [...view.at], zoom: view.zoom }, zoom = p.zoom || 2.3;
    const turn = ((p.at[0] - from.at[0] + 540) % 360 + 360) % 360 - 180 - (lap ? 360 : 0), far = Math.min(1, d3.geoDistance(from.at, p.at) / 1.2);
    const time = lap ? 2600 : 800 + 900 * far, start = performance.now();
    const step = n => {
      const t = calm ? 1 : Math.min(1, Math.max(0, (n - start) / time)), e = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, base = from.zoom + (zoom - from.zoom) * e;
      view = { at: [from.at[0] + turn * e, from.at[1] + (p.at[1] - from.at[1]) * e], zoom: Math.max(1, base - Math.sin(Math.PI * e) * far * (base - 1)) };
      drop = calm ? 1 : Math.min(1, Math.max(0, (n - start - time) / 700));
      draw();
      if (drop < 1) fly = requestAnimationFrame(step);
    };
    fly = requestAnimationFrame(step);
  }
  stops.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    go(PLACES[b.dataset.n]);
    if (cv.getBoundingClientRect().bottom < 200) $('#trips').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  });
  let grab;
  cv.addEventListener('pointerdown', e => { if (proj) { cancelAnimationFrame(fly); drop = 1; grab = [e.clientX, e.clientY, ...view.at]; cv.setPointerCapture(e.pointerId); } });
  cv.addEventListener('pointermove', e => {
    if (!grab) return;
    const k = 115 / (size * view.zoom);
    view.at = [grab[2] - (e.clientX - grab[0]) * k, Math.max(-80, Math.min(80, grab[3] + (e.clientY - grab[1]) * k))]; draw();
  });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { grab = 0; });
  const fit = () => {
    size = cv.clientWidth; const d = Math.min(2, devicePixelRatio || 1);
    cv.width = cv.height = size * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    proj?.translate([size / 2, size / 2]); draw();
  };
  let grid;
  const need = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const ready = async () => {
    await need('d3-array.min.js'); await Promise.all([need('d3-geo.min.js'), need('world.js')]);
    proj = d3.geoOrthographic().clipAngle(90).precision(.6); path = d3.geoPath(proj, ctx); grid = d3.geoGraticule10();
    fit(); new ResizeObserver(fit).observe(cv);
  };
  tell();
  const once = (margin, threshold, fn) => { const o = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { o.disconnect(); fn(); } }, { rootMargin: margin, threshold }); o.observe(cv); };
  once('1200px', 0, () => {
    drop = 0;
    ready().then(() => once('0px', .5, () => go(here, !calm))).catch(() => { drop = 1; });
  });
}

const menu = $('#menu'), links = $('#links');
const toggle = on => { links.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); };
menu.onclick = () => toggle(!links.classList.contains('open'));
links.onclick = () => toggle(false);
$('#copy').onclick = async e => {
  try { await navigator.clipboard.writeText('Nilelove67@gmail.com'); e.target.textContent = 'Copied'; }
  catch { e.target.textContent = 'Select the address above'; }
  setTimeout(() => { e.target.textContent = 'Copy email'; }, 2000);
};
$('#yr').textContent = now.getFullYear();
route();
}
