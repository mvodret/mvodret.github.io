(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  let saved;
  try { saved = localStorage.getItem('mv-theme'); } catch {}
  const apply = dark => {
    root.dataset.theme = dark ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.textContent = dark ? 'Light appearance' : 'Dark appearance';
  };
  apply(saved === 'dark');
  toggle.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    apply(dark);
    try { localStorage.setItem('mv-theme', dark ? 'dark' : 'light'); } catch {}
  });
  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('.paper').forEach(p => {
      p.hidden = button.dataset.filter !== 'all' && !p.dataset.topics.split(' ').includes(button.dataset.filter);
    });
  }));
  function highlight() {
    const sections = [...document.querySelectorAll('main section[id]')];
    const current = sections.filter(s => s.getBoundingClientRect().top <= 130).pop() || sections[0];
    document.querySelectorAll('nav a').forEach(a => {
      const active = current && new URL(a.href).hash === '#' + current.id;
      a.classList.toggle('active', !!active);
      if (active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', highlight, {passive:true});
  highlight();
})();
