(function () {
  const select = document.getElementById('theme-select');
  const themes = Array.from(document.querySelectorAll('.theme'));
  if (!select || !themes.length) return;

  function show(id) {
    if (!themes.some(t => t.id === id)) id = themes[0].id;
    themes.forEach(t => { t.hidden = t.id !== id; });
    select.value = id;
  }

  select.addEventListener('change', () => {
    show(select.value);
    history.replaceState(null, '', '#' + select.value);
  });

  // Liens internes entre thèmes (ex. « voir IVG »)
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-theme-link]');
    if (!link) return;
    e.preventDefault();
    show(link.dataset.themeLink);
    history.replaceState(null, '', '#' + link.dataset.themeLink);
    select.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Ouvre le thème indiqué dans l'URL (ex. page.html#ivg)
  show(location.hash.slice(1));
})();
