/* ============================================================
   Page « Mes droits »
   1. Focus « missions des pharmacien·nes » : s'ouvre / se ferme au clic
   2. Thèmes : un bouton par thème, un seul texte ouvert à la fois
   Sans JavaScript, tous les textes restent visibles.
   ============================================================ */
(function () {

  /* ---------- 1. Focus dépliable ---------- */
  const callout = document.getElementById('callout-pharmaciens');
  if (callout) {
    const suite = callout.querySelector('.callout__suite');
    const dots  = callout.querySelector('.callout__ellipsis');

    function toggleCallout() {
      const open = callout.getAttribute('aria-expanded') === 'true';
      callout.setAttribute('aria-expanded', String(!open));
      if (suite) suite.hidden = open;
      if (dots)  dots.hidden  = !open;
    }

    callout.addEventListener('click', e => {
      if (e.target.closest('a')) return;          // le lien Ameli reste cliquable
      toggleCallout();
    });
    callout.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCallout();
      }
    });
  }

  /* ---------- 2. Thèmes ---------- */
  const toggles = Array.from(document.querySelectorAll('.theme__toggle'));
  if (!toggles.length) return;

  function setOpen(btn, open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('btn--ink', open);
    btn.classList.toggle('btn--outline', !open);
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (panel) panel.hidden = !open;
  }

  function openTheme(id, scroll) {
    toggles.forEach(btn => setOpen(btn, btn.closest('.theme').id === id));
    history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
    if (scroll && id) {
      document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Au chargement : tout fermé, sauf le thème indiqué dans l'URL (ex. droits.html#ivg)
  const fromUrl = location.hash.slice(1);
  const target = document.getElementById(fromUrl);
  openTheme(target && target.classList.contains('theme') ? fromUrl : null, !!target);

  // Clic sur un bouton : ouvre ce thème, ou le ferme s'il est déjà ouvert
  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      openTheme(isOpen ? null : btn.closest('.theme').id, false);
    });
  });

  // Liens internes entre thèmes (ex. « consulte le thème IVG »)
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-theme-link]');
    if (!link) return;
    e.preventDefault();
    openTheme(link.dataset.themeLink, true);
  });

})();
