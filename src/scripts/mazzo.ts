import { pronta } from './pronta';

pronta().then(() => {
  const vista = new IntersectionObserver((voci) => voci.forEach((v) => {
    if (!v.isIntersecting) return;
    v.target.classList.add('aperto');
    vista.unobserve(v.target);
  }), { threshold: 0.4 });
  document.querySelectorAll('.mazzo').forEach((m) => {
    m.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
    vista.observe(m);
  });
});
