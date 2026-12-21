import { createHeroRenderer, type HeroUpdate } from './hero-renderer';

type HeroWorkerMessage = HeroUpdate | { type: 'mount'; canvas: OffscreenCanvas };
let render: ReturnType<typeof createHeroRenderer>;

self.addEventListener('message', (event: MessageEvent<HeroWorkerMessage>) => {
  const update = event.data;
  if (update.type === 'mount') {
    if (typeof requestAnimationFrame === 'function') render = createHeroRenderer(update.canvas);
    if (!render) self.postMessage('unavailable');
  } else {
    render?.(update);
  }
});
