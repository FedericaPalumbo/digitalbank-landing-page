(function () {
  const toggle = document.querySelector('.nav__toggle');
  const links  = document.querySelector('.nav__links');
  const overlay = document.querySelector('.nav__overlay');
  const toggleIcon = document.getElementById('toggle-icon');

  function openMenu() {
    links.classList.add('is-open');
    overlay.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Chiudi menu');
    toggleIcon.src = './images/icon-close.svg';
  }

  function closeMenu() {
    links.classList.remove('is-open');
    overlay.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Apri menu');
    toggleIcon.src = './images/icon-hamburger.svg';
  }

  toggle.addEventListener('click', function () {
    const isOpen = links.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();