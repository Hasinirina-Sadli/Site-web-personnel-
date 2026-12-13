// ---------- Menu mobile ----------
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// ---------- Navigation : une section affichée à la fois ----------
const sections = [...document.querySelectorAll('main section')];
const links = [...menu.querySelectorAll('a')];
const ids = sections.map(s => s.id);

function show(id) {
  if (!ids.includes(id)) id = 'accueil';
  sections.forEach(s => {
    const on = s.id === id;
    s.classList.toggle('current', on);
    s.querySelectorAll('.reveal').forEach(el => el.classList.remove('in'));
  });
  links.forEach(l => {
    const on = l.getAttribute('href') === '#' + id;
    l.classList.toggle('active', on);
    if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
  });
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);

  // Apparition progressive des blocs de la section
  const current = document.getElementById(id);
  current.querySelectorAll('.reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), 60 + i * 70);
  });
  document.title = (id === 'accueil' ? '' : current.querySelector('h2').textContent + ' · ')
    + 'Hasinirina Sadli Randriamitantsoa';
}

window.addEventListener('hashchange', () => show(location.hash.slice(1)));
show(location.hash.slice(1));

// ---------- Formulaire : ouvre la messagerie avec le message prérempli ----------
document.getElementById('cform').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const subject = encodeURIComponent('Contact portfolio — ' + f.nom.value);
  const body = encodeURIComponent(f.message.value + '\n\n' + f.nom.value + ' (' + f.email.value + ')');
  window.location.href = 'mailto:sadligasikara@gmail.com?subject=' + subject + '&body=' + body;
});

// ---------- Écran de chargement ----------
(function () {
  const intro = document.getElementById('intro');
  if (!intro) return;
  const pct = document.getElementById('pct');
  const DURATION = 8400;
  const t0 = performance.now();
  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    intro.classList.add('out');
    document.body.classList.remove('loading');
    setTimeout(() => intro.remove(), 1000);
    show(location.hash.slice(1)); // relance les animations d'apparition
  }
  (function tick(now) {
    if (closed) return;
    const p = Math.min(1, (now - t0) / DURATION);
    pct.textContent = Math.round(p * 100) + '%';
    if (p < 1) requestAnimationFrame(tick); else close();
  })(t0);
  document.getElementById('skip').addEventListener('click', close);
})();
