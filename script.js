/* ── SCROLL REVEAL ── */
const fades = document.querySelectorAll('.fade');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.08 });
fades.forEach(el => io.observe(el));

/* ── PROJECT CAROUSEL ── */
const projectsGrid = document.querySelector('.projects-grid');
const mainProjectCard = projectsGrid?.querySelector('[data-main-project]');
if (projectsGrid && mainProjectCard) {
  const centerMainProject = () => {
    const gridLeft = projectsGrid.getBoundingClientRect().left;
    const cardLeft = mainProjectCard.getBoundingClientRect().left;
    projectsGrid.scrollLeft += cardLeft - gridLeft - (projectsGrid.clientWidth - mainProjectCard.clientWidth) / 2;
  };
  centerMainProject();
  window.addEventListener('resize', centerMainProject);
}

/* ── MOBILE NAV ── */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.add('open');
});
document.getElementById('mobile-close').addEventListener('click', closeMobile);
function closeMobile() { document.getElementById('mobile-menu').classList.remove('open'); }

/* ── NAV ACTIVE ── */
const allSections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  allSections.forEach(s => { if (window.scrollY >= s.offsetTop - 90) cur = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    const active = a.getAttribute('href') === '#' + cur;
    a.style.color = active ? 'var(--text)' : '';
    a.style.background = active ? 'var(--bg-subtle)' : '';
  });
}, { passive: true });

  /* ── SITE BACKGROUND VIDEO ── */
  const backgroundVideo = document.querySelector('.site-background-video');
  if (backgroundVideo) {
    backgroundVideo.play().catch(() => {
      backgroundVideo.pause();
    });
  }
