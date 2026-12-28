{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Package switch */
const NAMES = { starter: 'Starter', standard: 'Standard', signature: 'Signature' };
const SAYS = {
  starter: ['Starter: one page, no animation.', '#about', 'See it'],
  standard: ['Standard adds project stories, animation and a 30-second version.', '#projects', 'See the stories'],
  signature: ['Signature adds a career timeline, a mini game and a personal section.', '#career', 'See the timeline']
};
let toastTimer;
const toast = $('#toast');
function show(pack, tell) {
  // Keep what the visitor is looking at in place while sections above it come and go.
  const line = innerHeight / 2, mark = $$('main section, .builder').find(e => { const r = e.getBoundingClientRect(); return r.height && r.top <= line && r.bottom > line; });
  const before = mark && mark.getBoundingClientRect().top;
  document.body.dataset.pack = pack;
  $$('.dock [data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === pack));
  $$('[data-card]').forEach(c => c.classList.toggle('on', c.dataset.card === pack));
  $('#now').textContent = NAMES[pack];
  if (mark && mark.getBoundingClientRect().height) scrollBy({ top: mark.getBoundingClientRect().top - before, behavior: 'instant' });
  if (pack !== 'signature') { stopGame(); stopGrow(); }
  if (!tell) return;
  const [text, to, label] = SAYS[pack], a = document.createElement('a');
  a.href = to; a.textContent = label; a.onclick = () => toast.classList.remove('on');
  toast.replaceChildren(text + ' ', a); toast.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 7000);
}
$$('[data-set]').forEach(b => b.addEventListener('click', () => show(b.dataset.set, true)));

/* 30-second version */
const brief = $('#brief');
$('#quick').addEventListener('click', () => brief.showModal());
$('#shut').addEventListener('click', () => brief.close());
brief.addEventListener('click', e => { if (e.target === brief) brief.close(); });

/* Buttons that would work on a real site */
$$('[data-note]').forEach(b => b.addEventListener('click', () => { $(`[data-for="${b.dataset.note}"]`).hidden = false; }));

/* Career timeline */
const layers = $$('.lay'), years = $$('[data-year]'), job = $('#job'), grow = $('#grow');
let growing;
function year(i) {
  $('.ground').dataset.step = i + 1;
  layers.forEach(l => l.classList.toggle('off', +l.dataset.lay > i + 1));
  years.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  const [role, where, text] = JOBS[i];
  job.querySelector('h3').textContent = role;
  job.querySelector('.where').textContent = where;
  job.lastElementChild.textContent = text;
}
function stopGrow() { clearTimeout(growing); growing = 0; grow.textContent = 'Play'; }
years.forEach((b, i) => b.addEventListener('click', () => { stopGrow(); year(i); }));
grow.addEventListener('click', () => {
  if (growing) return stopGrow();
  grow.textContent = 'Stop';
  const step = i => { year(i); growing = setTimeout(() => i < 3 ? step(i + 1) : stopGrow(), i < 3 ? 2600 : 10); };
  step(0);
});

/* Beat the rain */
const box = $('#plots'), plots = [...box.children], go = $('#go'), score = $('#score');
let playing = false, saved = 0, soaked = 0, timers = new Set();
const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
function stopGame() {
  timers.forEach(clearTimeout); timers.clear();
  if (!playing) return;
  playing = false; box.classList.remove('live');
  plots.forEach(p => { p.className = ''; p.disabled = true; });
  go.textContent = 'Play again'; go.disabled = false;
}
function cloud() {
  const free = plots.filter(p => !p.className), p = free[Math.floor(Math.random() * free.length)];
  if (!p) return;
  p.className = 'warn';
  p.late = setTimeout(() => { timers.delete(p.late); p.className = 'wet'; soaked++; tally(); later(() => { p.className = ''; }, 700); }, calm ? 2400 : 1500);
  timers.add(p.late);
}
const tally = () => { score.textContent = `${saved} dry, ${soaked} soaked`; };
plots.forEach(p => p.addEventListener('click', () => {
  if (!playing || p.className !== 'warn') return;
  clearTimeout(p.late); timers.delete(p.late);
  p.className = 'up'; saved++; tally(); later(() => { p.className = ''; }, 800);
}));
go.addEventListener('click', () => {
  playing = true; saved = soaked = 0; tally();
  box.scrollIntoView({ block: 'center', behavior: calm ? 'instant' : 'smooth' });
  box.classList.add('live'); go.disabled = true; go.textContent = 'Playing';
  plots.forEach(p => { p.className = ''; p.disabled = false; });
  for (let t = 400, gap = 1150; t < 18500; t += gap, gap = Math.max(620, gap - 32)) later(cloud, t);
  later(() => { stopGame(); score.textContent = soaked === 0 ? `All ${saved} stalls stayed dry. You're hired.` : `${saved} stalls stayed dry and ${soaked} got soaked.`; go.focus({ preventScroll: true }); }, 20600);
});

/* Real testimonials only. Nothing shows until testimonials.js has one. */
if (TESTIMONIALS.length) {
  for (const t of TESTIMONIALS) {
    const q = document.createElement('blockquote'), p = document.createElement('p'), f = document.createElement('footer'), r = document.createElement('span');
    p.textContent = t.quote; f.textContent = t.name; r.textContent = t.role || ''; f.append(r);
    if (/^https:\/\//.test(t.site || '')) { const a = document.createElement('a'); a.href = t.site; a.textContent = 'See their site'; f.append(a); }
    q.append(p, f); $('.quotes').append(q);
  }
  $('#reviews').hidden = false;
}
show('standard', false);
}
