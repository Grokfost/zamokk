// Шапка при скролле
const header = document.getElementById('header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 24), { passive: true });

// Мобильное меню
const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('mobileMenu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.classList.toggle('active', open);
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); toggle.classList.remove('active');
  document.body.classList.remove('menu-open');
}));

// Появление секций при скролле
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 3D tilt (только на устройствах с мышью)
if (matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

// Кнопки «Поделиться»
document.querySelectorAll('.share-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const url = encodeURIComponent(location.href);
    const title = encodeURIComponent(document.title);
    const type = btn.dataset.share;
    if (type === 'vk') open(`https://vk.com/share.php?url=${url}&title=${title}`, '_blank');
    if (type === 'tg') open(`https://t.me/share/url?url=${url}&text=${title}`, '_blank');
    if (type === 'copy') navigator.clipboard.writeText(location.href).then(() => {
      btn.textContent = '✓ Скопировано'; setTimeout(() => btn.textContent = 'Ссылка', 1800);
    });
  });
});