const html = document.documentElement;
const pronta = () => new Promise<void>((ok) => {
  if (!html.matches('.intro, .intro-resto')) return ok();
  const o = new MutationObserver(() => { if (!html.matches('.intro, .intro-resto')) { o.disconnect(); ok(); } });
  o.observe(html, { attributes: true, attributeFilter: ['class'] });
});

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
