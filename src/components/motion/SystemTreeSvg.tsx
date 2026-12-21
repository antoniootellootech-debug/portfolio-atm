import { useEffect, useRef, useState } from 'react';

// Tronco + ramas orgánicas de copa real (subiendo hacia arriba y ramificándose en 3 niveles)
const CANOPY_TRUNK = 'M 360 245 L 360 155';

const CANOPY_LIMBS = [
  // Rama principal izquierda → 2 subramas → ramillas
  'M 360 190 C 330 165, 290 148, 240 120',
  'M 240 120 C 205 100, 172 90, 138 78',
  'M 240 120 C 218 86, 198 62, 180 42',
  'M 302 152 C 292 115, 276 86, 256 60',

  // Corona central
  'M 360 155 C 344 118, 326 84, 304 42',
  'M 360 155 C 362 112, 360 72, 360 30',
  'M 360 155 C 378 118, 396 84, 418 42',

  // Rama principal derecha → 2 subramas → ramillas
  'M 360 190 C 390 165, 430 148, 480 120',
  'M 480 120 C 515 100, 548 90, 582 78',
  'M 480 120 C 502 86, 522 62, 540 42',
  'M 418 152 C 428 115, 444 86, 464 60',
];

// Raíces técnicas subterráneas
const ROOT_PATHS = [
  'M 360 245 C 350 285, 295 310, 232 346 C 195 366, 162 378, 128 392',
  'M 360 245 C 356 292, 336 322, 306 362 C 288 386, 272 398, 252 412',
  'M 360 245 C 366 292, 386 322, 416 362 C 434 386, 450 398, 470 412',
  'M 360 245 C 372 285, 425 310, 488 346 C 525 366, 558 378, 592 392',
  'M 294 314 C 258 326, 224 332, 186 342',
  'M 426 314 C 462 326, 496 332, 534 342',
];

const CANOPY_LABELS = [
  { x: 138, y: 78, label: 'WEBS & EMBUDOS' },
  { x: 256, y: 60, label: 'SOFTWARE A MEDIDA' },
  { x: 360, y: 30, label: 'AUTOMATIZACIÓN n8n' },
  { x: 464, y: 60, label: 'IA LOCAL & DOCS' },
  { x: 582, y: 78, label: 'LAB CREATIVO' },
];

const ROOT_LABELS = [
  { x: 128, y: 392, label: 'LINUX' },
  { x: 252, y: 412, label: 'DOCKER' },
  { x: 470, y: 412, label: 'RACKS & HARDWARE' },
  { x: 592, y: 392, label: 'SEGURIDAD / ENS' },
];

/**
 * Árbol SVG orgánico-arquitectónico:
 * - Tronco sólido y copa ramificada en 3 niveles (forma clara de árbol).
 * - Raíces técnicas subterráneas que se trazan con `strokeDashoffset` al hacer scroll.
 * - Pulsos de luz viajando continuamente desde las raíces hacia la copa.
 */
export function SystemTreeSvg() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [pct, setPct] = useState(0);

  const allPaths = [...ROOT_PATHS, CANOPY_TRUNK, ...CANOPY_LIMBS];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const lengths = pathRefs.current.map((el) => (el ? el.getTotalLength() : 0));
    pathRefs.current.forEach((el, idx) => {
      if (el) {
        const len = lengths[idx] ?? 0;
        el.style.strokeDasharray = `${len}`;
      }
    });

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.65 + rect.height * 0.6);
      const p = Math.max(0.12, Math.min(1, raw));
      setPct(Math.round(p * 100));

      pathRefs.current.forEach((el, idx) => {
        if (!el) return;
        const len = lengths[idx] ?? 0;
        el.style.strokeDashoffset = `${(len * (1 - p)).toFixed(1)}`;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal py-20 text-charcoal-ink md:py-28"
    >
      <div className="shell-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-eyebrow">Arquitectura · De la raíz a la copa</span>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-charcoal-ink md:text-4xl">
              Por qué mis sistemas no se rompen
            </h2>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal-ink-muted">
            TRACE // <span className="text-accent tabular-nums">{String(pct).padStart(3, '0')}%</span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[10px] border border-white/15 bg-[#0f0f11] p-4 md:p-8 shadow-panel">
          <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-accent/80" />
          <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-accent/80" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-accent/80" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-accent/80" />

          <svg
            viewBox="0 0 720 445"
            className="w-full h-auto"
            role="img"
            aria-label="Árbol SVG animado con copa ramificada y raíces técnicas"
          >
            <defs>
              <pattern id="treeGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="720" height="445" fill="url(#treeGrid)" rx="8" />

            {/* Halo sutil de copa */}
            <ellipse
              cx="360"
              cy="108"
              rx="225"
              ry="78"
              fill="rgba(var(--accent-rgb), 0.045)"
            />

            {/* Frontera suelo */}
            <line
              x1="48"
              y1="245"
              x2="672"
              y2="245"
              stroke="rgba(255,255,255,0.16)"
              strokeDasharray="4 6"
              strokeWidth="1"
            />
            <text
              x="54"
              y="236"
              fill="rgba(242,240,234,0.45)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              COPA / LO QUE GENERA VALOR
            </text>
            <text
              x="54"
              y="260"
              fill="rgba(242,240,234,0.35)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              RAÍZ / BASE QUE LO SOSTIENE
            </text>

            {/* Trazos guía tenues */}
            {allPaths.map((d, i) => (
              <path
                key={`bg-${i}`}
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth={i === ROOT_PATHS.length ? '5' : '2'}
                strokeLinecap="round"
              />
            ))}

            {/* Trazos activos sincronizados con el scroll */}
            {allPaths.map((d, i) => {
              const isRoot = i < ROOT_PATHS.length;
              const isTrunk = i === ROOT_PATHS.length;
              return (
                <path
                  key={`fg-${i}`}
                  ref={(el) => {
                    pathRefs.current[i] = el;
                  }}
                  d={d}
                  fill="none"
                  stroke={isRoot ? 'rgba(242,240,234,0.72)' : 'var(--accent)'}
                  strokeWidth={isTrunk ? '5.5' : isRoot ? '2' : '2.2'}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Pulsos de luz subiendo por el tronco hacia las ramas */}
            <circle r="3.4" fill="#F2F0EA">
              <animateMotion dur="2.2s" repeatCount="indefinite" path={CANOPY_TRUNK} />
            </circle>
            {[CANOPY_LIMBS[0]!, CANOPY_LIMBS[5]!, CANOPY_LIMBS[7]!].map((d, i) => (
              <circle key={`pulse-${i}`} r="3" fill="var(--accent)">
                <animateMotion dur={`${2.4 + i * 0.45}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}

            {/* Nodos y etiquetas de copa */}
            {CANOPY_LABELS.map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy={n.y} r="7" fill="#0f0f11" stroke="var(--accent)" strokeWidth="2" />
                <circle cx={n.x} cy={n.y} r="2.6" fill="var(--accent)" />
                <text
                  x={n.x}
                  y={n.y - 13}
                  textAnchor="middle"
                  fill="#F2F0EA"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.label}
                </text>
              </g>
            ))}

            {/* Nodos y etiquetas de raíz */}
            {ROOT_LABELS.map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy={n.y} r="6" fill="#0f0f11" stroke="#F2F0EA" strokeWidth="1.6" />
                <circle cx={n.x} cy={n.y} r="2.2" fill="#F2F0EA" />
                <text
                  x={n.x}
                  y={n.y + 18}
                  textAnchor="middle"
                  fill="rgba(242,240,234,0.72)"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.label}
                </text>
              </g>
            ))}

            {/* Nodo tronco / ATM */}
            <circle cx="360" cy="245" r="14" fill="#0f0f11" stroke="var(--accent)" strokeWidth="2" />
            <text
              x="360"
              y="248.5"
              textAnchor="middle"
              fill="#F2F0EA"
              fontSize="8.8"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              ATM
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
