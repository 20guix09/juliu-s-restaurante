document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader?.classList.add('preloader-hidden'), 800);
  });

  const menuBtn = document.getElementById('menuBtn');
  const navMenu = document.getElementById('navMenu');
  menuBtn?.addEventListener('click', () => navMenu.classList.toggle('open'));

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      navMenu?.classList.remove('open');
      window.scrollTo({ top: target.offsetTop - 76, behavior: 'smooth' });
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el => observer.observe(el));


  const cardapioModal = document.getElementById('cardapioModal');
  const openCardapioBtns = document.querySelectorAll('[data-open-cardapio]');
  const closeCardapioBtns = document.querySelectorAll('[data-close-cardapio]');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  const openCardapio = () => {
    cardapioModal?.classList.add('open');
    cardapioModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCardapio = () => {
    cardapioModal?.classList.remove('open');
    cardapioModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openCardapioBtns.forEach(btn => btn.addEventListener('click', openCardapio));
  closeCardapioBtns.forEach(btn => btn.addEventListener('click', closeCardapio));

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(item => item.classList.remove('active'));
      tabPanels.forEach(panel => panel.classList.toggle('active', panel.id === target));
      btn.classList.add('active');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCardapio();
  });

  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav a');
  window.addEventListener('scroll', () => {
    let current = 'inicio';
    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 120) current = section.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
});
