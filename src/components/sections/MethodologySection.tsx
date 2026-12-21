import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface MethodologySectionProps {
  fxFull: boolean;
}

/**
 * Scrollytelling "Cómo abordo un sistema":
 * - En escritorio (>= 1024px) y con FX Full usa `pin: true` con GSAP ScrollTrigger.
 * - Traza progresivamente un diagrama SVG técnico mediante `strokeDashoffset`.
 * - En móvil o FX Lite degrada a un layout vertical limpio y completamente legible.
 */
export function MethodologySection({ fxFull }: MethodologySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pathEl = pathRef.current;
    if (!section || !pathEl) return;

    const totalLen = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLen}`;

    const applyProgress = (rawP: number) => {
      const p = Math.max(0, Math.min(1, rawP));
      setProgress(p);
      const idx = Math.min(
        PORTFOLIO.methodology.length - 1,
        Math.floor(p * PORTFOLIO.methodology.length),
      );
      setActiveIndex(idx);
      pathEl.style.strokeDashoffset = `${(totalLen * (1 - p)).toFixed(2)}`;
    };

    // En desktop con FX Full usamos pin + scrub de GSAP; en cualquier otro caso
    // usamos progreso real por scroll para que `method.graph.svg` SIEMPRE se mueva al bajar.
    if (!fxFull || window.innerWidth < 1024) {
      const onScroll = () => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = (vh * 0.78 - rect.top) / (rect.height + vh * 0.2);
        applyProgress(p);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    }

    const ctx = gsap.context(() => {
      pathEl.style.strokeDashoffset = `${totalLen}`;

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1900',
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [fxFull]);

  const activeStep = PORTFOLIO.methodology[activeIndex] ?? PORTFOLIO.methodology[0]!;

  return (
    <section
      id="metodo"
      ref={sectionRef}
      className="relative bg-charcoal py-20 text-charcoal-ink lg:flex lg:min-h-[100svh] lg:items-center lg:py-16"
    >
      <div className="shell-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="section-eyebrow">03 / Metodología</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-text-primary md:text-5xl">
              Cómo abordo un sistema
            </h2>
          </div>

          <div className="hidden lg:flex items-center gap-3 font-mono text-xs text-text-muted">
            <span>PIPELINE</span>
            <span className="h-[1px] w-10 bg-border-strong" />
            <span className="text-accent tabular-nums">
              {String(Math.round(progress * 100)).padStart(3, '0')}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Lista de las 4 fases */}
          <div className="space-y-3 lg:col-span-6">
            {PORTFOLIO.methodology.map((step, index) => {
              const isActive = index === activeIndex || !fxFull;
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full rounded-panel border p-5 text-left transition-all duration-300 ${
                    isCurrent
                      ? 'border-accent/50 bg-bg-elevated shadow-accent'
                      : isActive
                        ? 'border-border-subtle bg-bg-surface/90'
                        : 'border-border-subtle bg-bg-surface/40 opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className={isCurrent ? 'text-accent' : 'text-text-muted'}>
                      {step.index} · {step.phase}
                    </span>
                    <span className="hidden sm:inline text-[10px] tracking-[0.12em] text-text-muted">
                      {step.signal}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {step.summary}
                  </p>
                  <div className="mt-3 font-mono text-[11px] text-text-muted">
                    Salida: <span className="text-text-primary">{step.output}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Diagrama SVG técnico con trazo animado por scroll */}
          <div className="lg:col-span-6">
            <div className="rounded-panel border border-border-subtle bg-bg-primary/90 p-6 md:p-8 shadow-panel">
              <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-text-muted">
                <span>method.graph.svg</span>
                <span className="text-accent">{activeStep.signal}</span>
              </div>

              <svg
                viewBox="0 0 420 340"
                className="w-full h-auto"
                role="img"
                aria-label="Diagrama de las cuatro fases de metodología"
              >
                {/* Retícula de fondo */}
                <defs>
                  <pattern
                    id="methodGrid"
                    width="28"
                    height="28"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="420" height="340" fill="url(#methodGrid)" rx="8" />

                {/* Trazo base tenue */}
                <path
                  d="M 60 60 L 290 60 Q 340 60 340 110 L 340 140 Q 340 175 290 175 L 130 175 Q 80 175 80 220 L 80 245 Q 80 285 130 285 L 350 285"
                  fill="none"
                  stroke="rgba(255,255,255,0.10)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Trazo dinámico controlado por scroll */}
                <path
                  ref={pathRef}
                  d="M 60 60 L 290 60 Q 340 60 340 110 L 340 140 Q 340 175 290 175 L 130 175 Q 80 175 80 220 L 80 245 Q 80 285 130 285 L 350 285"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Nodos de cada fase */}
                {[
                  { x: 60, y: 60, label: '01', name: 'Observación' },
                  { x: 340, y: 120, label: '02', name: 'Aislamiento' },
                  { x: 80, y: 215, label: '03', name: 'Verificación' },
                  { x: 350, y: 285, label: '04', name: 'Documentación' },
                ].map((node, i) => {
                  const reached = i <= activeIndex;
                  const alignRight = node.x > 250;
                  return (
                    <g key={node.label}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={reached ? 11 : 8}
                        fill="#09090b"
                        stroke={reached ? 'var(--accent)' : 'rgba(255,255,255,0.28)'}
                        strokeWidth={reached ? 2.2 : 1.5}
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={reached ? 3.5 : 2}
                        fill={reached ? 'var(--accent)' : 'rgba(255,255,255,0.4)'}
                      />
                      <text
                        x={alignRight ? node.x - 18 : node.x + 18}
                        y={node.y - 6}
                        textAnchor={alignRight ? 'end' : 'start'}
                        fill={reached ? '#F4F4F5' : '#71717A'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.label}
                      </text>
                      <text
                        x={alignRight ? node.x - 18 : node.x + 18}
                        y={node.y + 10}
                        textAnchor={alignRight ? 'end' : 'start'}
                        fill={reached ? '#A1A1AA' : '#52525B'}
                        fontSize="12"
                        fontFamily="Inter, sans-serif"
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 font-mono text-[11px]">
                <span className="text-text-muted">Fase activa</span>
                <span className="text-text-primary">{activeStep.phase}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
