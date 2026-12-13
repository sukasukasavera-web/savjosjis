const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add('js');

// Menu mobile
const menu = $('#menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.tagName === 'A') setMenu(false); };

// Mode terang/gelap
try { if (localStorage.getItem('theme') === 'light') root.classList.add('light'); } catch {}
$('#theme').onclick = () => {
  const light = root.classList.toggle('light');
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
};

// Uptime
const start = Date.now();
setInterval(() => $('#uptime').textContent = Math.floor((Date.now() - start) / 1000) + 's', 1000);

// Efek mengetik
const words = ['Mahasiswa D4 Teknik Telekomunikasi', 'Network Enthusiast', 'AI Learner'];
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let w = 0, i = 0, del = false;
  (function type() {
    i += del ? -1 : 1;
    $('#typing').textContent = words[w].slice(0, i);
    let wait = del ? 30 : 70;
    if (!del && i === words[w].length) { del = true; wait = 1600; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; }
    setTimeout(type, wait);
  })();
}

// Filter proyek
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('#projects .card').forEach(c => c.hidden = b.dataset.f !== 'all' && !c.dataset.tags.split(' ').includes(b.dataset.f));
});

// Salin email
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('#email').textContent); $('#toast').textContent = 'Email tersalin.'; }
  catch { $('#toast').textContent = 'Gagal menyalin, silakan salin manual.'; }
};

// Animasi muncul dan penanda menu aktif
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')), { threshold: .08 });
$$('.reveal').forEach(s => io.observe(s));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));
