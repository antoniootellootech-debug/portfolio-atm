import { useEffect, useRef } from 'react';
import { clamp, lerp } from '@/utils/motion';

interface VelocityMarqueeProps {
  items: ReadonlyArray<string>;
  /** Dirección base: 1 (izquierda) o -1 (derecha) */
  direction?: 1 | -1;
  /** Velocidad base en % de pista por segundo */
  baseSpeed?: number;
  /** Ref compartida con la velocidad actual de Lenis */
  scrollVelocityRef: React.MutableRefObject<number>;
  enabled?: boolean;
  tone?: 'primary' | 'muted';
}

/**
 * Banda infinita reactiva a la velocidad de scroll de Lenis.
 * Usa únicamente `transform: translate3d(...)` y se duplica para costura invisible.
 */
export function VelocityMarquee({
  items,
  direction = 1,
  baseSpeed = 16,
  scrollVelocityRef,
  enabled = true,
  tone = 'primary',
}: VelocityMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !enabled) return;

    let offset = direction === 1 ? 0 : -50;
    let smoothedVelocity = 0;
    let lastTime = performance.now();
    let rafId: number | null = null;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Suavizamos la velocidad de scroll para evitar saltos bruscos
      const rawV = clamp(scrollVelocityRef.current, -180, 180);
      smoothedVelocity = lerp(smoothedVelocity, rawV, 0.08);

      // La velocidad combinada acelera o invierte sentido según el scroll del usuario
      const dynamicSpeed = baseSpeed * direction + smoothedVelocity * 0.28 * direction;
      offset -= dynamicSpeed * dt;

      // Mantiene el bucle sin saltos entre -50% y 0%
      if (offset <= -50) offset += 50;
      if (offset > 0) offset -= 50;

      track.style.transform = `translate3d(${offset.toFixed(3)}%, 0, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [baseSpeed, direction, enabled, scrollVelocityRef]);

  const rendered = [...items, ...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-3 select-none" aria-hidden="true">
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {rendered.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span
              className={`font-mono text-xs md:text-sm tracking-[0.2em] uppercase ${
                tone === 'primary' ? 'opacity-90' : 'opacity-45'
              }`}
            >
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
