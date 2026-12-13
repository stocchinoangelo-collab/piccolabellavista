(() => {
  const menu = document.querySelector('.toggle');
  const nav = document.querySelector('#sections');
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  menu.hidden = false;
  menu.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.site-header')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menu.focus();
    }
  });

  const dialog = document.querySelector('#foto dialog');
  if (!dialog?.showModal) return;
  const links = [...document.querySelectorAll('.photo-card a')];
  const photo = dialog.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    photo.alt = link.querySelector('img').alt;
    photo.src = link.href;
    dialog.querySelector('span').textContent =
      (current + 1) + ' / ' + links.length + '  ·  ' + link.nextElementSibling.textContent;
  }
  photo.onerror = () => {
    const fallback = links[current].querySelector('img').currentSrc;
    if (fallback && photo.src !== fallback) photo.src = fallback;
  };
  function open(event, index) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    dialog.showModal();
  }
  links.forEach((link, index) => link.addEventListener('click', event => open(event, index)));
  document.querySelector('.view-photos').addEventListener('click', event => open(event, 0));
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.querySelector('.prev').onclick = () => show(current - 1);
  dialog.querySelector('.next').onclick = () => show(current + 1);
  dialog.onkeydown = event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  };
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  let start;
  photo.addEventListener('touchstart', event => { start = event.touches.length === 1 ? event.touches[0].clientX : null; });
  photo.addEventListener('touchend', event => {
    if (start == null) return;
    const dx = event.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    start = null;
  });
})();
