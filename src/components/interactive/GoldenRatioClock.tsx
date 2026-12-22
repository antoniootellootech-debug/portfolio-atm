import { useEffect, useMemo, useRef } from 'react';

/**
 * Espiral de Proporción Áurea (Fibonacci) optimizada a 60 fps (0 re-renders React):
 * - Actualiza `startOffset`, el brazo guía y el brillo de puntos directamente vía DOM refs.
 * - Espaciado limpio para evitar solapes de texto en el arco superior derecho (desktop y móvil).
 * - Se pausa automáticamente cuando la pestaña está oculta (`visibilitychange`).
 */

const W = 420;
const H = 560;
const PX = 165;
const PY = 410;

function spiralRadius(angleRad: number): number {
  const norm = ((angleRad % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const rMax = 212;
  const rMin = 78;
  const t = norm / (Math.PI * 2);
  return rMax * Math.pow(rMin / rMax, t);
}

function pointOnSpiral(angleDeg: number, scale = 1): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const r = spiralRadius((angleDeg * Math.PI) / 180) * scale;
  return {
    x: Number((PX + Math.cos(rad) * r).toFixed(2)),
    y: Number((PY + Math.sin(rad) * r).toFixed(2)),
  };
}

// Frase equilibrada para evitar solapes al dar la vuelta completa
const OUTER_PHRASE =
  'ANTONIO TELLO MOLINA · SOFTWARE · WEBS · EMBUDOS · AUTOMATIZACIÓN · SISTEMAS · ';
const INNER_PHRASE =
  'GRANADA · LINUX · DOCKER · PYTHON · N8N · ENS · IA LOCAL · ';

export function GoldenRatioClock() {
  const outerTextRef = useRef<SVGTextPathElement | null>(null);
  const innerTextRef = useRef<SVGTextPathElement | null>(null);
  const sweepLineRef = useRef<SVGLineElement | null>(null);
  const sweepDotRef = useRef<SVGCircleElement | null>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const { outerPath, innerPath, guideDots } = useMemo(() => {
    const outerPts: string[] = [];
    const innerPts: string[] = [];
    // Vuelta limpia de 360° (evita que la segunda vuelta se monte sobre la primera)
    for (let deg = 0; deg <= 360; deg += 3) {
      const p = pointOnSpiral(deg, 0.99);
      const ip = pointOnSpiral(deg, 0.77);
      outerPts.push(`${deg === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      innerPts.push(`${deg === 0 ? 'M' : 'L'} ${ip.x.toFixed(1)} ${ip.y.toFixed(1)}`);
    }

    const dots = Array.from({ length: 36 }, (_, i) => {
      const deg = i * 10;
      const p = pointOnSpiral(deg, 0.89);
      return { deg, x: p.x, y: p.y };
    });

    return {
      outerPath: outerPts.join(' '),
      innerPath: innerPts.join(' '),
      guideDots: dots,
    };
  }, []);

  useEffect(() => {
    let last = performance.now();
    let phase = 0;
    let rafId: number | null = null;
    let running = true;

    const applyFrame = () => {
      const outerOffset = `${(-(phase % 50)).toFixed(2)}%`;
      const innerOffset = `${((phase * 0.55) % 50 - 50).toFixed(2)}%`;

      outerTextRef.current?.setAttribute('startOffset', outerOffset);
      innerTextRef.current?.setAttribute('startOffset', innerOffset);

      const sweepDeg = (phase * 7.2) % 360;
      const tip = pointOnSpiral(sweepDeg, 0.89);
      sweepLineRef.current?.setAttribute('x2', String(tip.x));
      sweepLineRef.current?.setAttribute('y2', String(tip.y));
      sweepDotRef.current?.setAttribute('cx', String(tip.x));
      sweepDotRef.current?.setAttribute('cy', String(tip.y));

      for (let i = 0; i < guideDots.length; i++) {
        const dotEl = dotRefs.current[i];
        const d = guideDots[i];
        if (!dotEl || !d) continue;
        const diff = Math.abs(d.deg - sweepDeg);
        const near = diff < 46 || diff > 314;
        dotEl.setAttribute('r', near ? '2.6' : '1.2');
        dotEl.setAttribute('fill', near ? 'var(--accent)' : 'rgba(242,240,234,0.28)');
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // Velocidad suave y constante (más lenta y legible en pantallas táctiles)
      phase = (phase + dt * 2.2) % 1000;
      applyFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        running = true;
        last = performance.now();
        if (rafId === null) rafId = window.requestAnimationFrame(tick);
      }
    };

    applyFrame();
    rafId = window.requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [guideDots]);

  const initialTip = pointOnSpiral(0, 0.89);

  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-[330px] items-center justify-center sm:max-w-[440px] lg:max-w-[520px]">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full transition-opacity duration-500"
        role="img"
        aria-label="Espiral de Fibonacci con palabras clave girando suavemente"
      >
        <defs>
          <path id="fibWordOuter" d={outerPath} />
          <path id="fibWordInner" d={innerPath} />
        </defs>

        {/* Guías Fibonacci sutiles a sangre */}
        <line x1="0" y1="335" x2={W} y2="335" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 6" strokeWidth="0.9" />
        <line x1="165" y1="335" x2="165" y2={H} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 6" strokeWidth="0.9" />
        <text x="14" y="325" fill="rgba(242,240,234,0.32)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          φ 1.618 · 89 / 55 / 34 / 21
        </text>

        {/* Curvas suaves de la espiral */}
        <path d={outerPath} fill="none" stroke="rgba(242,240,234,0.22)" strokeWidth="1.2" />
        <path d={innerPath} fill="none" stroke="rgba(242,240,234,0.14)" strokeWidth="0.9" />

        {/* Puntos luminosos actualizados por DOM ref (0 re-renders) */}
        {guideDots.map((d, i) => (
          <circle
            key={d.deg}
            ref={(el) => {
              dotRefs.current[i] = el;
            }}
            cx={d.x}
            cy={d.y}
            r="1.2"
            fill="rgba(242,240,234,0.28)"
          />
        ))}

        {/* Palabras girando suavemente por la espiral exterior */}
        <text
          fill="#F2F0EA"
          fontSize="10.2"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.6"
          fontWeight="500"
        >
          <textPath ref={outerTextRef} href="#fibWordOuter" startOffset="0%">
            {OUTER_PHRASE + OUTER_PHRASE}
          </textPath>
        </text>

        {/* Segunda línea en acento por la curva interior */}
        <text
          fill="rgba(var(--accent-rgb), 0.85)"
          fontSize="8.6"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.5"
        >
          <textPath ref={innerTextRef} href="#fibWordInner" startOffset="-50%">
            {INNER_PHRASE + INNER_PHRASE}
          </textPath>
        </text>

        {/* Trazo guía fino siguiendo la espiral */}
        <line
          ref={sweepLineRef}
          x1={PX}
          y1={PY}
          x2={initialTip.x}
          y2={initialTip.y}
          stroke="rgba(var(--accent-rgb), 0.45)"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <circle ref={sweepDotRef} cx={initialTip.x} cy={initialTip.y} r="4.2" fill="var(--accent)" />

        {/* Núcleo central ATM en el polo áureo */}
        <circle cx={PX} cy={PY} r="24" fill="#141414" stroke="var(--accent)" strokeWidth="1.8" />
        <text
          x={PX}
          y={PY + 4}
          textAnchor="middle"
          fill="#F2F0EA"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.8"
        >
          ATM
        </text>
      </svg>
    </div>
  );
}
