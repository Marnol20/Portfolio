import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, [tabindex]:not([tabindex="-1"])';

const MAX_PARTICLES = 90;
const PALETTE = [
  { r: 30, g: 82, b: 48 },   // subtle dark green
  { r: 52, g: 138, b: 80 },  // muted emerald
  { r: 84, g: 194, b: 118 }, // mid luminous green
  { r: 120, g: 230, b: 149 }, // bright neon green (#78e695)
  { r: 168, g: 245, b: 188 }, // crisp pale highlight
];

function pickColor(isFast) {
  const roll = Math.random();
  if (isFast && roll > 0.72) return PALETTE[4];
  if (roll > 0.52) return PALETTE[3];
  if (roll > 0.28) return PALETTE[2];
  if (roll > 0.1) return PALETTE[1];
  return PALETTE[0];
}

export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(hover: none), (pointer: coarse)');

    const shouldDisable = () => reducedMotionQuery.matches || coarsePointerQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const particles = [];
    const pulses = [];

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.5,
      x: width * 0.5,
      y: height * 0.5,
      prevX: width * 0.5,
      prevY: height * 0.5,
      active: false,
      auraAlpha: 0,
      hoverStrength: 0,
      isHovering: false,
      hoveredEl: null,
      lastMoveAt: 0,
    };

    let rafId = null;
    let lastTime = 0;
    let emitCarry = 0;
    let lastPulseAt = 0;
    let running = false;

    const spawnParticle = (x, y, vx, vy, speed) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }

      const isFast = speed > 14;
      const isStreak = speed > 6 && Math.random() < (isFast ? 0.24 : 0.13);
      const hasGlow = Math.random() < (pointer.isHovering ? 0.45 : 0.3);
      const color = pickColor(isFast);

      // Gentle outward spread perpendicular and behind the cursor trajectory
      const angle = Math.atan2(vy, vx);
      const perpAngle = angle + (Math.random() > 0.5 ? Math.PI * 0.5 : -Math.PI * 0.5);
      const spread = (0.12 + Math.random() * 0.42) * (isFast ? 1.25 : 0.85);
      const jitterAngle = Math.random() * Math.PI * 2;
      const jitterMag = 0.08 + Math.random() * 0.22;

      const baseRadius = isStreak
        ? 0.75 + Math.random() * 0.7
        : Math.random() < 0.82
          ? 0.85 + Math.random() * 1.15
          : 2.0 + Math.random() * 1.1;

      const life = isStreak
        ? 0.36 + Math.random() * 0.28
        : 0.55 + Math.random() * 0.55;

      particles.push({
        x: x + (Math.random() - 0.5) * 3,
        y: y + (Math.random() - 0.5) * 3,
        vx:
          Math.cos(perpAngle) * spread +
          Math.cos(jitterAngle) * jitterMag -
          vx * 0.035,
        vy:
          Math.sin(perpAngle) * spread +
          Math.sin(jitterAngle) * jitterMag -
          vy * 0.035 -
          0.06,
        radius: baseRadius,
        initialRadius: baseRadius,
        life,
        maxLife: life,
        alpha: hasGlow ? 0.62 + Math.random() * 0.26 : 0.34 + Math.random() * 0.34,
        color,
        hasGlow,
        isStreak,
        streakLen: isStreak ? Math.min(20, 6 + speed * 0.45 + Math.random() * 6) : 0,
        streakAngle: angle + (Math.random() - 0.5) * 0.18,
        floatPhase: Math.random() * Math.PI * 2,
        floatSpeed: 1.6 + Math.random() * 1.8,
        floatAmp: 0.12 + Math.random() * 0.2,
      });
    };

    const spawnHoverPulse = (el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const baseR = Math.min(Math.max(rect.width, rect.height) * 0.48, 86);

      if (pulses.length >= 6) {
        pulses.shift();
      }

      pulses.push({
        x: cx,
        y: cy,
        radius: Math.max(18, baseR * 0.72),
        maxRadius: Math.max(36, baseR * 1.32),
        life: 0.75,
        maxLife: 0.75,
      });
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const now = performance.now();
      const firstMove = !pointer.active;

      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
      pointer.lastMoveAt = now;

      if (firstMove) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.prevX = event.clientX;
        pointer.prevY = event.clientY;
      }

      const target = event.target instanceof Element ? event.target : null;
      const interactive = target ? target.closest(INTERACTIVE_SELECTOR) : null;

      if (interactive !== pointer.hoveredEl) {
        pointer.hoveredEl = interactive;
        pointer.isHovering = Boolean(interactive);
        if (interactive && now - lastPulseAt > 180) {
          spawnHoverPulse(interactive);
          lastPulseAt = now;
        }
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.isHovering = false;
      pointer.hoveredEl = null;
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') return;
      if (pointer.isHovering && pointer.hoveredEl) {
        spawnHoverPulse(pointer.hoveredEl);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (running && rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    const render = (now) => {
      if (!running) return;

      const rawDt = lastTime ? (now - lastTime) / 1000 : 1 / 60;
      const dt = Math.min(rawDt, 0.05);
      const dt60 = dt * 60;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation for organic trailing
      const followEase = 1 - Math.exp(-16 * dt);
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * followEase;
      pointer.y += (pointer.targetY - pointer.y) * followEase;

      const dx = pointer.x - pointer.prevX;
      const dy = pointer.y - pointer.prevY;
      const speed = Math.hypot(dx, dy);

      // Smoothly transition hover state & aura visibility
      const hoverEase = 1 - Math.exp(-9 * dt);
      pointer.hoverStrength += ((pointer.isHovering ? 1 : 0) - pointer.hoverStrength) * hoverEase;

      const idleMs = now - pointer.lastMoveAt;
      const targetAura = !pointer.active
        ? 0
        : pointer.isHovering
          ? 1
          : idleMs > 2400
            ? 0.35
            : 0.85;
      pointer.auraAlpha += (targetAura - pointer.auraAlpha) * (1 - Math.exp(-6 * dt));

      // Emit particles smoothly along interpolated cursor movement
      if (pointer.active && speed > 0.35) {
        const velocityBoost = Math.min(speed / 9, 2.8);
        const hoverBoost = pointer.isHovering ? 1.2 : 1;
        emitCarry += (0.28 + velocityBoost * 0.62) * hoverBoost * dt60;

        const spawnCount = Math.min(Math.floor(emitCarry), 4);
        emitCarry -= spawnCount;

        for (let i = 0; i < spawnCount; i += 1) {
          const t = spawnCount > 1 ? (i + 1) / spawnCount : 1;
          const sx = pointer.prevX + dx * t;
          const sy = pointer.prevY + dy * t;
          spawnParticle(sx, sy, dx, dy, speed);
        }
      } else {
        emitCarry = 0;
      }

      // Draw subtle green pulse rings around hovered interactive elements
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const pulse = pulses[i];
        pulse.life -= dt;
        if (pulse.life <= 0) {
          pulses.splice(i, 1);
          continue;
        }

        const progress = 1 - pulse.life / pulse.maxLife;
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentR = pulse.radius + (pulse.maxRadius - pulse.radius) * eased;
        const alpha = (1 - progress) * (1 - progress) * 0.22;

        const grad = ctx.createRadialGradient(
          pulse.x,
          pulse.y,
          currentR * 0.55,
          pulse.x,
          pulse.y,
          currentR
        );
        grad.addColorStop(0, 'rgba(120, 230, 149, 0)');
        grad.addColorStop(0.75, `rgba(120, 230, 149, ${alpha.toFixed(4)})`);
        grad.addColorStop(1, 'rgba(120, 230, 149, 0)');

        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, currentR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Subtle continuous breathing glow behind hovered interactive element
      if (pointer.isHovering && pointer.hoveredEl && pointer.hoverStrength > 0.02) {
        const rect = pointer.hoveredEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const breathe = 0.94 + Math.sin(now * 0.0045) * 0.06;
          const glowR = Math.min(Math.max(rect.width, rect.height) * 0.65, 110) * breathe;
          const glowAlpha = 0.085 * pointer.hoverStrength;

          const elGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
          elGrad.addColorStop(0, `rgba(120, 230, 149, ${glowAlpha.toFixed(4)})`);
          elGrad.addColorStop(0.55, `rgba(48, 128, 72, ${(glowAlpha * 0.35).toFixed(4)})`);
          elGrad.addColorStop(1, 'rgba(8, 11, 9, 0)');

          ctx.beginPath();
          ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
          ctx.fillStyle = elGrad;
          ctx.fill();
        }
      }

      // Subtle glowing green aura around the cursor
      if (pointer.auraAlpha > 0.01) {
        const auraRadius = 46 + pointer.hoverStrength * 20;
        const peakAlpha = (0.085 + pointer.hoverStrength * 0.065) * pointer.auraAlpha;

        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          auraRadius
        );
        aura.addColorStop(0, `rgba(120, 230, 149, ${peakAlpha.toFixed(4)})`);
        aura.addColorStop(0.45, `rgba(52, 138, 80, ${(peakAlpha * 0.42).toFixed(4)})`);
        aura.addColorStop(1, 'rgba(8, 11, 9, 0)');

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fillStyle = aura;
        ctx.fill();
      }

      // Update and render particles
      const drag = Math.pow(0.935, dt60);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const lifeRatio = p.life / p.maxLife;
        const fade = lifeRatio * lifeRatio; // smooth ease-out fade

        p.vx *= drag;
        p.vy *= drag;
        p.floatPhase += p.floatSpeed * dt;

        p.x += (p.vx + Math.cos(p.floatPhase) * p.floatAmp) * dt60;
        p.y += (p.vy + Math.sin(p.floatPhase * 0.85) * p.floatAmp - 0.03) * dt60;
        p.radius = p.initialRadius * (0.22 + 0.78 * lifeRatio);

        const alpha = p.alpha * fade;
        const { r, g, b } = p.color;

        if (p.isStreak) {
          const len = p.streakLen * (0.35 + 0.65 * lifeRatio);
          const x2 = p.x - Math.cos(p.streakAngle) * len;
          const y2 = p.y - Math.sin(p.streakAngle) * len;

          const streakGrad = ctx.createLinearGradient(p.x, p.y, x2, y2);
          streakGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.95).toFixed(4)})`);
          streakGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = streakGrad;
          ctx.lineWidth = Math.max(0.65, p.radius * 0.9);
          ctx.lineCap = 'round';
          ctx.stroke();
        } else {
          if (p.hasGlow && p.radius > 0.4) {
            const haloRadius = p.radius * 4.2;
            const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloRadius);
            halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.34).toFixed(4)})`);
            halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

            ctx.beginPath();
            ctx.arc(p.x, p.y, haloRadius, 0, Math.PI * 2);
            ctx.fillStyle = halo;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (running || shouldDisable()) return;
      running = true;
      resize();
      window.addEventListener('resize', resize, { passive: true });
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
      window.addEventListener('blur', handlePointerLeave);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(render);
    };

    const stop = () => {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      particles.length = 0;
      pulses.length = 0;
      ctx.clearRect(0, 0, width, height);
    };

    const handlePreferenceChange = () => {
      if (shouldDisable()) {
        stop();
      } else {
        start();
      }
    };

    if (!shouldDisable()) {
      start();
    }

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', handlePreferenceChange);
      coarsePointerQuery.addEventListener('change', handlePreferenceChange);
    }

    return () => {
      stop();
      if (typeof reducedMotionQuery.removeEventListener === 'function') {
        reducedMotionQuery.removeEventListener('change', handlePreferenceChange);
        coarsePointerQuery.removeEventListener('change', handlePreferenceChange);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-trail-canvas" aria-hidden="true" />;
}
