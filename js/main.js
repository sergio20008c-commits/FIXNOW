// FixNow — JavaScript principal

function toggleMenu() {
  document.querySelector('.nav').classList.toggle('open');
}

// Cerrar menú al hacer clic fuera
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav')) {
    document.querySelector('.nav')?.classList.remove('open');
  }
});

// Animación de elementos al hacer scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeUp 0.5s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .step, .pro-card').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});
