import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { hasFinePointer, lerp } from '@/utils/motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Habilita spotlight radial y tilt 3D sutil en desktop */
  enabled?: boolean;
  /** Ángulo máximo de inclinación en grados */
  maxTilt?: number;
  cursorLabel?: string;
  onClick?: () => void;
}

/**
 * Tarjeta estilo Linear/Stripe con iluminación radial en fondo y borde.
 * Actualiza `--mx`, `--my` y `transform` directamente en el DOM (0 re-renders en mousemove).
 */
export function SpotlightCard({
  children,
  className = '',
  enabled = true,
  maxTilt = 4,
  cursorLabel,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const targetTilt = useRef({ rx: 0, ry: 0 });
  const currentTilt = useRef({ rx: 0, ry: 0 });
  const activeRef = useRef(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !enabled || !hasFinePointer()) return;

    const animateTilt = () => {
      currentTilt.current.rx = lerp(currentTilt.current.rx, targetTilt.current.rx, 0.14);
      currentTilt.current.ry = lerp(currentTilt.current.ry, targetTilt.current.ry, 0.14);

      el.style.transform = `perspective(950px) rotateX(${currentTilt.current.rx.toFixed(2)}deg) rotateY(${currentTilt.current.ry.toFixed(2)}deg)`;

      const delta =
        Math.abs(targetTilt.current.rx - currentTilt.current.rx) +
        Math.abs(targetTilt.current.ry - currentTilt.current.ry);

      if (activeRef.current || delta > 0.03) {
        frameRef.current = window.requestAnimationFrame(animateTilt);
      } else {
        el.style.transform = '';
        frameRef.current = null;
      }
    };

    const startLoop = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(animateTilt);
      }
    };

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      // Posición exacta del spotlight en CSS Custom Properties
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      el.style.setProperty('--spotlight-opacity', '1');

      // Normaliza coordenadas a [-1, 1] para calcular rotación 3D amortiguada
      const nx = (x / rect.width) * 2 - 1;
      const ny = (y / rect.height) * 2 - 1;
      targetTilt.current.rx = -ny * maxTilt;
      targetTilt.current.ry = nx * maxTilt;
      activeRef.current = true;
      startLoop();
    };

    const onLeave = () => {
      el.style.setProperty('--spotlight-opacity', '0');
      targetTilt.current.rx = 0;
      targetTilt.current.ry = 0;
      activeRef.current = false;
      startLoop();
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      el.style.transform = '';
    };
  }, [enabled, maxTilt]);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={`spotlight-card rounded-panel overflow-hidden transition-colors duration-300 ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
