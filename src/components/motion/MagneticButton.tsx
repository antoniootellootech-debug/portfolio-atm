import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { hasFinePointer, lerp } from '@/utils/motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  enabled?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

/**
 * Botón/enlace con atracción magnética sutil amortiguada con lerp.
 * Solo se activa en dispositivos con puntero fino (desktop) y cuando FX está en Full.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  strength = 0.24,
  enabled = true,
  cursorLabel,
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const activeRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const canAnimate = enabled && !disabled && hasFinePointer();
    if (!canAnimate) {
      el.style.transform = '';
      return;
    }

    const animate = () => {
      // Lerp suave hacia el desplazamiento objetivo; se detiene cuando converge
      currentPos.current.x = lerp(currentPos.current.x, targetPos.current.x, 0.16);
      currentPos.current.y = lerp(currentPos.current.y, targetPos.current.y, 0.16);

      el.style.transform = `translate3d(${currentPos.current.x.toFixed(2)}px, ${currentPos.current.y.toFixed(2)}px, 0)`;

      const dist =
        Math.abs(targetPos.current.x - currentPos.current.x) +
        Math.abs(targetPos.current.y - currentPos.current.y);

      if (activeRef.current || dist > 0.08) {
        frameRef.current = window.requestAnimationFrame(animate);
      } else {
        el.style.transform = '';
        frameRef.current = null;
      }
    };

    const startLoop = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(animate);
      }
    };

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetPos.current.x = (event.clientX - cx) * strength;
      targetPos.current.y = (event.clientY - cy) * strength;
      activeRef.current = true;
      startLoop();
    };

    const onLeave = () => {
      targetPos.current.x = 0;
      targetPos.current.y = 0;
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
  }, [disabled, enabled, strength]);

  if (href) {
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        className={`inline-flex items-center justify-center will-change-transform ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
    >
      {children}
    </button>
  );
}
