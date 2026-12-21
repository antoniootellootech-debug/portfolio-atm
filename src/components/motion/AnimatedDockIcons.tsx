import { useEffect, useState } from 'react';

export type DockIconKind =
  | 'enfoque'
  | 'proyectos'
  | 'metodo'
  | 'stack'
  | 'trayectoria'
  | 'contacto';

interface AnimatedDockIconProps {
  kind: DockIconKind;
  isActive: boolean;
}

/**
 * Icono SVG minimalista con micro-animación propia inspirada en
 * recent.design/i/xs79tjt-icon-animations:
 * - En reposo se mantiene en gris sobrio; al activarse en la secuencia (o hover)
 *   se ilumina en blanco puro y ejecuta su animación contenida (~650 ms).
 */
export function AnimatedDockIcon({ kind, isActive }: AnimatedDockIconProps) {
  const strokeColor = isActive ? '#FFFFFF' : 'rgba(242, 240, 234, 0.45)';
  const accent = isActive ? 'var(--accent)' : strokeColor;

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0 transition-colors duration-200"
      fill="none"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === 'enfoque' ? (
        <>
          <rect
            x="3.5"
            y="4"
            width="17"
            height="16"
            rx="2.5"
            stroke={strokeColor}
          />
          <line
            x1="7.5"
            y1="9"
            x2={isActive ? '16.5' : '13'}
            y2="9"
            stroke={accent}
            className="transition-all duration-300 ease-precision"
          />
          <line
            x1="7.5"
            y1="12.5"
            x2={isActive ? '14.5' : '16.5'}
            y2="12.5"
            stroke={strokeColor}
            className="transition-all duration-500 ease-precision"
          />
          <line
            x1="7.5"
            y1="16"
            x2={isActive ? '15.5' : '11.5'}
            y2="16"
            stroke={strokeColor}
            className="transition-all duration-300 ease-precision"
          />
        </>
      ) : null}

      {kind === 'proyectos' ? (
        <g
          className="origin-center transition-transform duration-500 ease-precision"
          style={{ transform: isActive ? 'translateY(-1.2px)' : 'translateY(0)' }}
        >
          <path d="M12 3.5L20 7.5L12 11.5L4 7.5L12 3.5Z" stroke={accent} />
          <path
            d="M4 12L12 16L20 12"
            stroke={strokeColor}
            className="transition-transform duration-300"
            style={{ transform: isActive ? 'translateY(0.8px)' : 'translateY(0)' }}
          />
          <path
            d="M4 16.5L12 20.5L20 16.5"
            stroke={strokeColor}
            className="transition-transform duration-500"
            style={{ transform: isActive ? 'translateY(1.4px)' : 'translateY(0)' }}
          />
        </g>
      ) : null}

      {kind === 'metodo' ? (
        <>
          <circle cx="12" cy="12" r="8.2" stroke={strokeColor} />
          <ellipse
            cx="12"
            cy="12"
            rx={isActive ? '1.1' : '3.6'}
            ry="8.2"
            stroke={accent}
            className="transition-all duration-500 ease-precision"
          />
          <line x1="3.8" y1="12" x2="20.2" y2="12" stroke={strokeColor} />
        </>
      ) : null}

      {kind === 'stack' ? (
        <g
          className="origin-center transition-transform duration-500 ease-precision"
          style={{ transform: isActive ? 'rotate(-10deg)' : 'rotate(0deg)' }}
        >
          <path d="M6 17V10a6 6 0 0 1 12 0v7l2 2H4l2-2Z" stroke={strokeColor} />
          <line
            x1="10"
            y1="21"
            x2="14"
            y2="21"
            stroke={accent}
            className="transition-transform duration-300"
            style={{ transform: isActive ? 'translateX(1.6px)' : 'translateX(0)' }}
          />
        </g>
      ) : null}

      {kind === 'trayectoria' ? (
        <>
          <path d="M4.5 19.5V4.5H12L14 7H19.5V19.5H4.5Z" stroke={strokeColor} />
          <path
            d="M8.5 12.5H15.5"
            stroke={accent}
            className="transition-all duration-300"
            style={{ transform: isActive ? 'translateX(1px)' : 'translateX(0)' }}
          />
          <path
            d="M8.5 15.5H13.5"
            stroke={strokeColor}
            className="transition-all duration-500"
            style={{ opacity: isActive ? 1 : 0.6 }}
          />
        </>
      ) : null}

      {kind === 'contacto' ? (
        <g
          className="transition-transform duration-500 ease-precision"
          style={{
            transform: isActive ? 'translate(1.8px, -1.8px)' : 'translate(0, 0)',
          }}
        >
          <path d="M21 3L10 14" stroke={accent} />
          <path d="M21 3L14 21L10 14L3 10L21 3Z" stroke={strokeColor} />
          {isActive ? (
            <>
              <line x1="2.5" y1="18.5" x2="5.5" y2="15.5" stroke={accent} />
              <line x1="5.5" y1="21.5" x2="7.5" y2="19.5" stroke={accent} />
            </>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
}

/**
 * Hook secuencial (loop calmado ~4.2 s): ilumina cada icono por turno (~600 ms)
 * con una breve pausa al final antes de repetir.
 */
export function useSequentialDockPulse(count: number): number {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    let step = 0;
    const totalSteps = count + 1; // +1 paso de pausa silenciosa al final
    const id = window.setInterval(() => {
      step = (step + 1) % totalSteps;
      setPulseIdx(step < count ? step : -1);
    }, 680);

    return () => window.clearInterval(id);
  }, [count]);

  return pulseIdx;
}
