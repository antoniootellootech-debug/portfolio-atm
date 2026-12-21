import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Espiral de Proporción Áurea (Fibonacci) sin caja/borde exterior:
 * integrada a sangre sobre el fondo carbón derecho del Hero, con las
 * palabras clave de Antonio fluyendo lentamente por la curvatura áurea.
 */

const W = 420;
const H = 560;
const PX = 165;
const PY = 410;

function spiralRadius(angleRad: number): number {
  const norm = ((angleRad % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const rMax = 215;
  const rMin = 72;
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

const STREAM_PHRASE =
  'ANTONIO TELLO MOLINA · SOFTWARE A MEDIDA · WEBS & EMBUDOS · AUTOMATIZACIÓN · IA LOCAL · SISTEMAS · RACKS · CIBERSEGURIDAD · ';

export function GoldenRatioClock() {
  const [phase, setPhase] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    let active = true;

    const tick = (now: number) => {
      if (!active) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setPhase((prev) => (prev + dt * 4.8) % 100);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        active = false;
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      } else {
        active = true;
        last = performance.now();
        if (rafRef.current === null) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const { outerPath, innerPath, guideDots } = useMemo(() => {
    const outerPts: string[] = [];
    const innerPts: string[] = [];
    for (let deg = 0; deg <= 460; deg += 3) {
      const p = pointOnSpiral(deg, 0.98);
      const ip = pointOnSpiral(deg, 0.78);
      outerPts.push(`${deg === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      innerPts.push(`${deg === 0 ? 'M' : 'L'} ${ip.x.toFixed(1)} ${ip.y.toFixed(1)}`);
    }

    const dots = Array.from({ length: 36 }, (_, i) => {
      const deg = i * 10;
      const p = pointOnSpiral(deg, 0.9);
      return { deg, x: p.x, y: p.y };
    });

    return {
      outerPath: outerPts.join(' '),
      innerPath: innerPts.join(' '),
      guideDots: dots,
    };
  }, []);

  const sweepDeg = (phase * 3.6) % 360;
  const sweepTip = pointOnSpiral(sweepDeg, 0.9);
  const textOffset = `${(-phase).toFixed(2)}%`;

  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-[520px] items-center justify-center">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="Espiral de Fibonacci sin marco con palabras clave girando lentamente"
      >
        <defs>
          <path id="fibWordOuter" d={outerPath} />
          <path id="fibWordInner" d={innerPath} />
        </defs>

        {/* Guías Fibonacci sutiles a sangre (sin caja exterior) */}
        <line x1="0" y1="335" x2={W} y2="335" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 6" strokeWidth="0.9" />
        <line x1="165" y1="335" x2="165" y2={H} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 6" strokeWidth="0.9" />
        <text x="12" y="326" fill="rgba(242,240,234,0.28)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          φ 1.618 · 89 / 55 / 34 / 21
        </text>

        {/* Curvas suaves de la espiral */}
        <path d={outerPath} fill="none" stroke="rgba(242,240,234,0.22)" strokeWidth="1.2" />
        <path d={innerPath} fill="none" stroke="rgba(242,240,234,0.14)" strokeWidth="0.9" />

        {/* Puntos luminosos recorriendo la curva */}
        {guideDots.map((d) => {
          const diff = Math.abs(d.deg - sweepDeg);
          const near = diff < 48 || diff > 312;
          return (
            <circle
              key={d.deg}
              cx={d.x}
              cy={d.y}
              r={near ? 2.6 : 1.2}
              fill={near ? 'var(--accent)' : 'rgba(242,240,234,0.3)'}
            />
          );
        })}

        {/* Palabras girando lentamente por la espiral exterior */}
        <text
          fill="#F2F0EA"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
          fontWeight="500"
        >
          <textPath href="#fibWordOuter" startOffset={textOffset}>
            {STREAM_PHRASE + STREAM_PHRASE}
          </textPath>
        </text>

        {/* Segunda línea en acento por la curva interior */}
        <text
          fill="rgba(var(--accent-rgb), 0.85)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2"
        >
          <textPath href="#fibWordInner" startOffset={`${((phase * 0.7) % 100 - 100).toFixed(2)}%`}>
            {'GRANADA · LINUX · DOCKER · PYTHON · N8N · ENS · LAB CREATIVO · ' +
              'GRANADA · LINUX · DOCKER · PYTHON · N8N · ENS · LAB CREATIVO · '}
          </textPath>
        </text>

        {/* Trazo guía fino siguiendo la espiral */}
        <line
          x1={PX}
          y1={PY}
          x2={sweepTip.x}
          y2={sweepTip.y}
          stroke="rgba(var(--accent-rgb), 0.45)"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <circle cx={sweepTip.x} cy={sweepTip.y} r="4.2" fill="var(--accent)" />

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
