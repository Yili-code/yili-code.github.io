import { createHeroRenderer, type HeroUpdate } from './hero-renderer';

export function mountHeroScene(stage: HTMLElement, canvas: HTMLCanvasElement) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 760px)');
  const finePointer = matchMedia('(pointer: fine)');
  const motionButton = stage.querySelector<HTMLButtonElement>('.hero-motion');
  let visible = false;
  let paused = false;
  let positionFrame = 0;
  let bounds = stage.getBoundingClientRect();
  let stageTop = bounds.top + scrollY;
  let targetX = 0;
  let targetY = 0;
  let send: ((update: HeroUpdate) => void) | undefined;

  function refreshMotion() {
    const active = visible && !document.hidden && !reducedMotion.matches && !paused;
    if (motionButton) {
      motionButton.hidden = !send || reducedMotion.matches;
      motionButton.setAttribute('aria-pressed', String(paused));
    }
    send?.({ type: 'motion', active, reduced: reducedMotion.matches });
  }

  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    bounds = stage.getBoundingClientRect();
    stageTop = bounds.top + scrollY;
    const ratio = Math.min(devicePixelRatio, compact.matches ? 1.25 : 1.5);
    send?.({ type: 'size', width, height, ratio, mobile: compact.matches });
  });
  resize.observe(canvas);

  if (typeof canvas.transferControlToOffscreen === 'function' && typeof Worker === 'function') {
    let worker: Worker | undefined;
    let transferred = false;
    function useFallback() {
      worker?.terminate();
      if (transferred) {
        resize.unobserve(canvas);
        const replacement = canvas.cloneNode(false) as HTMLCanvasElement;
        canvas.replaceWith(replacement);
        canvas = replacement;
        resize.observe(canvas);
      }
      send = createHeroRenderer(canvas);
      refreshMotion();
    }
    try {
      worker = new Worker(new URL('./hero-worker.ts', import.meta.url), { type: 'module' });
      const offscreen = canvas.transferControlToOffscreen();
      transferred = true;
      worker.addEventListener('error', useFallback, { once: true });
      worker.addEventListener('message', (event: MessageEvent<'unavailable'>) => {
        if (event.data === 'unavailable') useFallback();
      });
      worker.postMessage({ type: 'mount', canvas: offscreen }, [offscreen]);
      send = update => worker?.postMessage(update);
    } catch {
      useFallback();
    }
  } else {
    send = createHeroRenderer(canvas);
  }

  function sendPosition() {
    positionFrame = 0;
    const scroll = Math.max(0, Math.min(1, (scrollY - stageTop) / Math.max(1, bounds.height)));
    send?.({ type: 'position', x: targetX, y: targetY, scroll });
  }

  function queuePosition() {
    if (!positionFrame && visible && !paused && !reducedMotion.matches) {
      positionFrame = requestAnimationFrame(sendPosition);
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refreshMotion();
    queuePosition();
  }).observe(stage);

  stage.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || event.pointerType !== 'mouse') return;
    targetX = (event.clientX - bounds.left) / Math.max(1, bounds.width) * 2 - 1;
    targetY = (event.clientY + scrollY - stageTop) / Math.max(1, bounds.height) * 2 - 1;
    queuePosition();
  }, { passive: true });
  stage.addEventListener('pointerleave', () => {
    targetX = targetY = 0;
    queuePosition();
  });
  motionButton?.addEventListener('click', () => {
    paused = !paused;
    refreshMotion();
    queuePosition();
  });
  window.addEventListener('scroll', queuePosition, { passive: true });
  reducedMotion.addEventListener('change', refreshMotion);
  document.addEventListener('visibilitychange', refreshMotion);
}
