const PROFILO = 'https://instagram.com/higlestudio';
const NOME = '@higlestudio';

export const apriStorie = () => {
  location.href = 'instagram://story-camera';
  setTimeout(() => { if (!document.hidden) location.href = PROFILO; }, 1500);
};

const video = document.querySelector<HTMLVideoElement>('.mb-video');
const fondo = () => {
  if (!video || !video.videoWidth) return;
  try {
    const tela = document.createElement('canvas');
    tela.width = tela.height = 1;
    const c = tela.getContext('2d', { willReadFrequently: true });
    if (!c) return;
    c.drawImage(video, 4, 4, 8, 8, 0, 0, 1, 1);
    const [r, g, b] = c.getImageData(0, 0, 1, 1).data;
    video.closest<HTMLElement>('.mb-apertura')?.style.setProperty('--fondo', `rgb(${r} ${g} ${b})`);
  } catch {}
};
video?.addEventListener('loadeddata', fondo);
if (video && video.readyState >= 2) fondo();

const copia = document.querySelector<HTMLButtonElement>('.mb-copia');
const scritta = copia?.querySelector('.mb-copia-t');
if (copia && scritta) {
  const prima = scritta.textContent;
  let attesa = 0;
  copia.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(NOME); } catch { return; }
    scritta.textContent = copia.dataset.copiato!;
    copia.classList.add('fatto');
    clearTimeout(attesa);
    attesa = window.setTimeout(() => { scritta.textContent = prima; copia.classList.remove('fatto'); }, 2000);
  });
}

document.querySelector<HTMLAnchorElement>('.mb-storie')?.addEventListener('click', (e) => {
  e.preventDefault();
  apriStorie();
});
