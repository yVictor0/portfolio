import { BINARY_CONFIG } from '../config/binaryTheme';

export function createParticle(width, height, existingParticles = [], randomY = true) {
  const isLarge = Math.random() < BINARY_CONFIG.largeChance;

  const size = isLarge
    ? Math.floor(
        Math.random() * (BINARY_CONFIG.largeMaxSize - BINARY_CONFIG.largeMinSize + 1) +
          BINARY_CONFIG.largeMinSize
      )
    : Math.floor(
        Math.random() * (BINARY_CONFIG.smallMaxSize - BINARY_CONFIG.smallMinSize + 1) +
          BINARY_CONFIG.smallMinSize
      );

  const depthFactor =
    (size - BINARY_CONFIG.smallMinSize) /
    (BINARY_CONFIG.largeMaxSize - BINARY_CONFIG.smallMinSize);

  const speed =
    BINARY_CONFIG.minSpeed + depthFactor * (BINARY_CONFIG.maxSpeed - BINARY_CONFIG.minSpeed);

  let x = Math.random() * width;
  let y = randomY ? Math.random() * height : height + size;

  if (existingParticles.length > 0 && Math.random() < BINARY_CONFIG.clusterChance) {
    const anchor = existingParticles[Math.floor(Math.random() * existingParticles.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = 18 + Math.random() * BINARY_CONFIG.clusterSpread;

    x = Math.min(Math.max(anchor.x + Math.cos(angle) * distance, 10), width - 10);
    if (randomY) {
      y = Math.min(Math.max(anchor.y + Math.sin(angle) * distance, 10), height - 10);
    }
  }

  return {
    x,
    y,
    value: Math.random() > 0.5 ? '1' : '0',
    size,
    speed,
    flipChance: 0.004 + Math.random() * 0.006,
  };
}

export function generateParticles(width, height) {
  const list = [];
  for (let i = 0; i < BINARY_CONFIG.quantidade; i++) {
    list.push(createParticle(width, height, list, true));
  }
  return list;
}

export function renderBinaryFrame(ctx, width, height, particles, mouse) {
  ctx.fillStyle = BINARY_CONFIG.backgroundColor;
  ctx.fillRect(0, 0, width, height);

  if (mouse.x > -500 && mouse.y > -500) {
    const gradient = ctx.createRadialGradient(
      mouse.x,
      mouse.y,
      0,
      mouse.x,
      mouse.y,
      BINARY_CONFIG.mouseRadius
    );
    gradient.addColorStop(0, 'rgba(147, 51, 234, 0.24)');
    gradient.addColorStop(0.5, 'rgba(107, 33, 168, 0.09)');
    gradient.addColorStop(1, 'rgba(7, 5, 15, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.y -= p.speed;

    if (Math.random() < p.flipChance) {
      p.value = p.value === '1' ? '0' : '1';
    }

    if (p.y < -p.size) {
      particles[i] = createParticle(width, height, particles, false);
      continue;
    }

    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    let intensity = 0;
    if (dist < BINARY_CONFIG.mouseRadius) {
      intensity = 1 - dist / BINARY_CONFIG.mouseRadius;
      intensity *= intensity;
    }

    const alpha =
      BINARY_CONFIG.baseOpacity +
      intensity * (BINARY_CONFIG.revealOpacity - BINARY_CONFIG.baseOpacity);

    ctx.font = `900 ${p.size}px ${BINARY_CONFIG.fontFamily}`;
    ctx.lineWidth = Math.max(1.2, p.size * 0.055);

    if (intensity > 0.05) {
      ctx.shadowColor = `rgba(192, 132, 252, ${intensity * 0.95})`;
      ctx.shadowBlur = 16 * intensity;
      ctx.strokeStyle = `rgba(192, 132, 252, ${alpha * 0.85})`;
      ctx.fillStyle = `rgba(224, 195, 255, ${alpha})`;
    } else {
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(147, 51, 234, ${alpha * 0.7})`;
      ctx.fillStyle = `rgba(147, 51, 234, ${alpha})`;
    }

    ctx.strokeText(p.value, p.x, p.y);
    ctx.fillText(p.value, p.x, p.y);
  }

  ctx.shadowBlur = 0;
}
