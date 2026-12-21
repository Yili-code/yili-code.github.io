export function revealOnScroll(root: HTMLElement, selector = '[data-reveal]') {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const targets = [...root.querySelectorAll<HTMLElement>(selector)];
  function reveal(element: Element) {
    element.classList.remove('scroll-waiting');
    observer.unobserve(element);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target);
    }
  }, { rootMargin: '0px 0px -15% 0px' });

  for (const target of targets) {
    if (target.getBoundingClientRect().top <= innerHeight * 0.85) continue;
    target.classList.add('scroll-reveal', 'scroll-waiting');
    observer.observe(target);
  }

  root.addEventListener('focusin', (event) => {
    if (event.target instanceof HTMLElement) {
      const target = event.target.closest('.scroll-waiting');
      if (target) reveal(target);
    }
  });

  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    observer.disconnect();
    for (const target of targets) target.classList.remove('scroll-waiting');
  });
}

export function mountWorldScroll(home: HTMLElement) {
  const world = home.querySelector<HTMLElement>('.home-world');
  const hero = home.querySelector<HTMLElement>('.hero-stage');
  if (!world || !hero) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value: number) => Math.max(0, Math.min(value, 1));
  let pending = false;

  const update = () => {
    pending = false;
    const viewport = Math.max(1, innerHeight);
    const heroBottom = hero.getBoundingClientRect().bottom + scrollY;
    const afterHero = Math.max(0, scrollY - heroBottom + viewport * .74);
    const route = clamp(afterHero / Math.max(viewport, home.scrollHeight - hero.offsetHeight));
    const coast = clamp((route - .24) / .56);
    world.style.setProperty('--world-entry', String(motion.matches ? 1 : clamp(afterHero / (viewport * .62))));
    world.style.setProperty('--coast', String(motion.matches ? 0 : coast));
    world.style.setProperty('--valley-shift', motion.matches ? '0px' : `${-route * 150}px`);
    world.style.setProperty('--coast-shift', motion.matches ? '0px' : `${-coast * 100}px`);
    world.style.setProperty('--world-zoom', motion.matches ? '1' : String(1 + route * .18));
    home.style.setProperty('--hero-advance', motion.matches ? '0px' : `${Math.min(145, scrollY * .22)}px`);
  };

  function queue() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  addEventListener('pageshow', queue);
  motion.addEventListener('change', queue);
  update();
}
