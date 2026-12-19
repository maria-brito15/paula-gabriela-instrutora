/** Carrossel de avaliações: avança um cartão por vez e volta ao início no fim. */
const INTERVAL = 5000;
const list = document.querySelector<HTMLElement>('#dp-list');
const toggle = document.querySelector<HTMLButtonElement>('#dp-toggle');

// Com "reduzir movimento" ativo não há avanço automático: a pessoa desliza a lista.
if (list && toggle && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let paused = false;
  let hovering = false;
  let focused = false;
  let visible = false;
  let timer: number | undefined;

  const next = () => {
    const [first, second] = list.children as HTMLCollectionOf<HTMLElement>;
    if (!first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
    list.scrollTo({ left: atEnd ? 0 : list.scrollLeft + step, behavior: 'smooth' });
  };
  // Reinicia a contagem a cada mudança, para não avançar logo depois de uma interação.
  const update = () => {
    window.clearInterval(timer);
    if (!paused && !hovering && !focused && visible) timer = window.setInterval(next, INTERVAL);
  };

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', paused ? 'Retomar carrossel' : 'Pausar carrossel');
    update();
  });
  list.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; update(); } });
  list.addEventListener('pointerleave', () => { hovering = false; update(); });
  list.addEventListener('focus', () => { focused = list.matches(':focus-visible'); update(); });
  list.addEventListener('blur', () => { focused = false; update(); });
  list.addEventListener('touchstart', () => window.clearInterval(timer), { passive: true });
  list.addEventListener('touchend', update, { passive: true });
  list.addEventListener('touchcancel', update, { passive: true });
  new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; update(); }, { threshold: 0.25 }).observe(list);
}

// Vídeos: dar play em um pausa os outros.
const clips = [...document.querySelectorAll<HTMLVideoElement>('.vd video')];
clips.forEach((clip) => clip.addEventListener('play', () => clips.forEach((other) => other !== clip && other.pause())));

export {};
