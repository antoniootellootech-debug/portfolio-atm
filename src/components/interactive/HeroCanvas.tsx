import { useEffect, useRef } from 'react';
import { type AccentId, hasFinePointer } from '@/utils/motion';

interface HeroCanvasProps {
  accent: AccentId;
  enabled: boolean;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const ACCENT_RGB_MAP: Record<AccentId, string> = {
  naranja: '255, 122, 0',
  cian: '34, 211, 238',
  verde: '16, 185, 129',
  ambar: '245, 158, 11',
};

/**
 * Red topológica interactiva en Canvas 2D de alto rendimiento.
 * - Reacciona suavemente al puntero en desktop (atracción / repulsión sutil).
 * - Adapta densidad de nodos según ancho de pantalla y FX mode.
 * - Se pausa cuando la pestaña está oculta (`visibilitychange`).
 */
export function HeroCanvas({ accent, enabled }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const accentRef = useRef<AccentId>(accent);
  accentRef.current = accent;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];
    let rafId: number | null = null;
    let isRunning = true;

    const pointer = { x: -9999, y: -9999, active: false };
    const allowPointer = hasFinePointer() && enabled;

    const initNodes = () => {
      const isMobile = width < 768;
      // Densidad conservadora para mantener 60 fps incluso en hardware modesto
      const baseCount = enabled ? (isMobile ? 28 : 58) : isMobile ? 16 : 26;
      nodes = Array.from({ length: baseCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (enabled ? 0.36 : 0.08),
        vy: (Math.random() - 0.5) * (enabled ? 0.36 : 0.08),
        r: Math.random() * 1.4 + 0.9,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const rgb = ACCENT_RGB_MAP[accentRef.current];
      const maxDist = width < 768 ? 115 : 155;
      const pointerRadius = 190;

      // Actualizar física de nodos
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]!;
        if (enabled) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x <= 0 || n.x >= width) n.vx *= -1;
          if (n.y <= 0 || n.y >= height) n.vy *= -1;

          // Interacción suave con el cursor: ligera deflexión sin desordenar la malla
          if (allowPointer && pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < pointerRadius * pointerRadius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / pointerRadius) * 0.45;
              n.x += (dx / dist) * force;
              n.y += (dy / dist) * force;
            }
          }
        }
      }

      // Dibujar conexiones topológicas según distancia
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (enabled ? 0.2 : 0.1);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Enlace sutil hacia el puntero en desktop
        if (allowPointer && pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerRadius) {
            const alpha = (1 - dist / pointerRadius) * 0.28;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Dibujar nodos
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]!;
        ctx.fillStyle = i % 5 === 0 ? `rgba(${rgb}, 0.85)` : 'rgba(244, 244, 245, 0.42)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!isRunning) return;
      renderFrame();
      if (enabled) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      if (document.hidden) {
        isRunning = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        isRunning = true;
        if (enabled && rafId === null) {
          rafId = window.requestAnimationFrame(loop);
        }
      }
    };

    resize();
    loop();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (allowPointer) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
      window.addEventListener('mouseleave', onPointerLeave);
    }

    return () => {
      isRunning = false;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (allowPointer) {
        window.removeEventListener('mousemove', onPointerMove);
        window.removeEventListener('mouseleave', onPointerLeave);
      }
    };
  }, [enabled, accent]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
