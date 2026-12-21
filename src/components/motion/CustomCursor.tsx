import { useEffect, useRef, useState } from 'react';
import { hasFinePointer, lerp } from '@/utils/motion';

interface CustomCursorProps {
  enabled: boolean;
}

/**
 * Cursor magnético personalizado (punto + anillo con lerp) exclusivo para desktop.
 * Muestra micro-etiquetas contextuales al pasar por elementos con `data-cursor="..."`.
 */
export function CustomCursor({ enabled }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const ok = enabled && hasFinePointer();
    setSupported(ok);
    document.documentElement.dataset.customCursor = ok ? 'on' : 'off';

    if (!ok) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    let frameId: number | null = null;
    let isVisible = false;

    const update = () => {
      // El punto sigue al puntero en tiempo real; el anillo interpola suavemente (lerp 0.16)
      ring.x = lerp(ring.x, target.x, 0.16);
      ring.y = lerp(ring.y, target.y, 0.16);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      frameId = window.requestAnimationFrame(update);
    };

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }

      const el = event.target as HTMLElement | null;
      const tagged = el?.closest<HTMLElement>('[data-cursor]');
      const interactive = el?.closest<HTMLElement>('a, button, [role="button"]');

      if (tagged && tagged.dataset.cursor) {
        setLabel(tagged.dataset.cursor);
        setActive(true);
      } else if (interactive) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    frameId = window.requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      document.documentElement.dataset.customCursor = 'off';
    };
  }, [enabled]);

  if (!supported) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[var(--z-cursor)] hidden md:block"
      aria-hidden="true"
    >
      {/* Punto central preciso */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent transition-opacity duration-150 ${
          visible && !label ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Anillo magnético y etiqueta contextual */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-precision ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          label
            ? 'h-8 min-w-[78px] px-3 border-accent/70 bg-bg/90 backdrop-blur-sm'
            : active
              ? 'h-10 w-10 border-accent/60 bg-accent/10'
              : 'h-7 w-7 border-white/25 bg-transparent'
        }`}
      >
        {label ? (
          <span className="font-mono text-[9.5px] font-medium tracking-[0.14em] text-accent whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
