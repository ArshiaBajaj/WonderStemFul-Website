// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });
}

// Footer year
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

// Gallery lightbox
const box = document.querySelector('.lightbox');
if (box) {
  const img = box.querySelector('img');
  const cap = box.querySelector('p');
  document.querySelectorAll('.gallery button').forEach(btn => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.full;
      img.alt = btn.dataset.caption;
      cap.textContent = btn.dataset.caption;
      box.showModal();
    });
  });
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
}
