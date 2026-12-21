const INTRO_DURATION = 4.5;
const TAU = Math.PI * 2;
const GOLD = '#ffd6a0';
const PEARL = '#fff3d9';
const TEAL = '#8bd7ce';

// A fixed sequence keeps the same composition across languages and resizes.
function randomSequence(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}


export type HeroUpdate =
  | { type: 'size'; width: number; height: number; ratio: number; mobile: boolean }
  | { type: 'motion'; active: boolean; reduced: boolean }
  | { type: 'position'; x: number; y: number; scroll: number };

export function createHeroRenderer(canvas: HTMLCanvasElement | OffscreenCanvas) {
  const context = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!context) return;
  const random = randomSequence(829);
  const particles = Array.from({ length: 360 }, () => ({
    phase: random() * TAU,
    ring: random() * TAU,
    distance: random() ** 1.5,
    speed: 0.3 + random() * 0.7,
    size: 0.45 + random() ** 4 * 1.8,
    alpha: 0.18 + random() * 0.63,
  }));
  let width = 0;
  let height = 0;
  let frame = 0;
  let elapsed = 0;
  let previousTime = 0;
  let active = false;
  let mobile = false;
  let targetRotation = 0;
  let reduced = false;
  let shiftX = 0;
  let shiftY = 0;
  let rotation = 0;
  let targetX = 0;
  let targetY = 0;

  function draw(now: number) {
    if (!context) return;
    frame = 0;
    const moving = active && elapsed < INTRO_DURATION;
    if (moving && mobile && previousTime && now - previousTime < 30) {
      frame = requestAnimationFrame(draw);
      return;
    }
    if (moving) {
      elapsed = Math.min(INTRO_DURATION, elapsed + (previousTime ? (now - previousTime) / 1000 : 0));
      shiftX += (targetX - shiftX) * 0.055;
      shiftY += (targetY - shiftY) * 0.055;
      rotation += (targetRotation - rotation) * 0.05;
    }
    previousTime = now;

    const scale = Math.min(width * 0.39, height * 0.41);
    const centerX = width * (mobile ? 0.52 : 0.57) + shiftX * 24;
    const centerY = height * (mobile ? 0.48 : 0.50) + shiftY * 18;
    context.clearRect(0, 0, width, height);

    const turn = 0.48 + Math.sin(elapsed * 0.26) * 0.16 + shiftX * 0.33 + rotation * 0.31;
    const tilt = -0.19 + shiftY * 0.14;
    const cosTurn = Math.cos(turn);
    const sinTurn = Math.sin(turn);
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    function project(x: number, y: number, z: number) {
      const horizontal = x * cosTurn + z * sinTurn;
      const depth = z * cosTurn - x * sinTurn;
      const perspective = 2.85 / (2.85 - depth);
      return {
        x: centerX + (horizontal * cosTilt - y * sinTilt) * perspective * scale,
        y: centerY + (horizontal * sinTilt + y * cosTilt) * perspective * scale,
        depth,
      };
    }

    function ribbon(angle: number, phase: number, spread = 0) {
      const pulse = Math.sin(angle * 2 + elapsed * 0.52) * 0.045;
      const radius = 0.75 + Math.sin(angle) * 0.22 + Math.cos(angle * 3 + 0.54) * 0.12 + pulse;
      const twist = angle * 5 + phase;
      const drift = 0.115 + spread;
      return project(
        Math.sin(angle * 2 + 0.11) * radius + Math.cos(twist) * drift,
        Math.sin(angle) * 0.91 + Math.sin(twist) * drift * 0.62,
        Math.cos(angle) * 0.30 + Math.sin(angle * 3) * 0.13 + Math.sin(twist) * drift,
      );
    }

    const gradient = context.createLinearGradient(centerX - scale, centerY + scale, centerX + scale, centerY - scale);
    gradient.addColorStop(0, '#237f83');
    gradient.addColorStop(0.29, '#b17a57');
    gradient.addColorStop(0.5, '#ffe3b1');
    gradient.addColorStop(0.72, '#dba47f');
    gradient.addColorStop(1, '#90d5c6');
    context.strokeStyle = gradient;

    const strandCount = mobile ? 11 : 21;
    const steps = mobile ? 96 : 142;
    for (let strand = 0; strand < strandCount; strand++) {
      const phase = TAU * strand / strandCount + elapsed * 0.12;
      const accent = strand % 7 === 0;
      context.beginPath();
      context.globalAlpha = accent ? 0.76 : 0.23 + strand % 4 * 0.052;
      context.lineWidth = accent ? 1.35 : 0.63;
      for (let step = 0; step <= steps; step++) {
        const point = ribbon(TAU * step / steps, phase);
        if (step === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      }
      context.stroke();
    }

    const particleCount = mobile ? 135 : particles.length;
    for (let index = 0; index < particleCount; index++) {
      const particle = particles[index];
      const angle = particle.phase + elapsed * particle.speed * 0.10;
      const point = ribbon(angle, particle.ring, particle.distance * 0.68);
      const shimmer = 0.68 + 0.32 * Math.sin(particle.ring + elapsed * 1.25);
      context.globalAlpha = particle.alpha * shimmer * (point.depth * 0.40 + 0.70);
      context.fillStyle = index % 7 === 0 ? TEAL : index % 5 === 0 ? PEARL : GOLD;
      const radius = particle.size * (point.depth * 0.36 + 0.83);
      if (radius < 0.85) {
        context.fillRect(point.x, point.y, radius * 1.7, radius * 1.7);
      } else {
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, TAU);
        context.fill();
      }
    }
    // Short luminous tails follow the same curve as the filaments.
    for (let streak = 0; streak < 3; streak++) {
      const head = elapsed * (0.51 + streak * 0.13) + streak * TAU / 3 - 1.36;
      const hue = streak === 2 ? TEAL : GOLD;
      context.strokeStyle = hue;
      context.lineCap = 'round';
      for (let tail = 0; tail < 12; tail++) {
        const from = ribbon(head - tail * 0.021, streak * 1.8);
        const to = ribbon(head - (tail + 1) * 0.021, streak * 1.8);
        const intensity = 1 - tail / 12;
        context.globalAlpha = intensity ** 2 * 0.85;
        context.lineWidth = 0.7 + intensity * 2.1;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
      }
      const tip = ribbon(head, streak * 1.8);
      const aura = context.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 13);
      aura.addColorStop(0, hue);
      aura.addColorStop(1, streak === 2 ? '#8bd7ce00' : '#ffd6a000');
      context.fillStyle = aura;
      context.globalAlpha = 0.42;
      context.fillRect(tip.x - 13, tip.y - 13, 26, 26);
      context.fillStyle = PEARL;
      context.globalAlpha = 0.95;
      context.beginPath();
      context.arc(tip.x, tip.y, 1.95, 0, TAU);
      context.fill();
    }
    context.lineCap = 'butt';
    context.globalAlpha = 1;

    if (moving && elapsed < INTRO_DURATION) frame = requestAnimationFrame(draw);
  }


  return (update: HeroUpdate) => {
    if (update.type === 'position') {
      targetX = update.x;
      targetY = update.y;
      targetRotation = update.scroll;
      if (active && !reduced && elapsed >= INTRO_DURATION && !frame) {
        frame = requestAnimationFrame((now) => {
          shiftX = targetX;
          shiftY = targetY;
          rotation = targetRotation;
          draw(now);
        });
      }
      return;
    }

    if (update.type === 'size') {
      ({ width, height, mobile } = update);
      canvas.width = Math.round(width * update.ratio);
      canvas.height = Math.round(height * update.ratio);
      context.setTransform(update.ratio, 0, 0, update.ratio, 0, 0);
    } else {
      active = update.active;
      reduced = update.reduced;
      if (update.reduced) {
        shiftX = shiftY = rotation = targetX = targetY = targetRotation = elapsed = 0;
      }
    }

    if (frame) cancelAnimationFrame(frame);
    previousTime = 0;
    if (width > 0 && height > 0) draw(performance.now());
  };
}
