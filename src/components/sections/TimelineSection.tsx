import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

interface TimelineSectionProps {
  fxFull: boolean;
}

/**
 * Recorrido y Formación:
 * - Cada tarjeta se revela dinámicamente en tiempo real según su posición de scroll.
 * - Interactiva: haz clic en cualquier tarjeta para expandir sus detalles clave / foco.
 */
export function TimelineSection({ fxFull: _fxFull }: TimelineSectionProps) {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [visibleMap, setVisibleMap] = useState<boolean[]>(() =>
    PORTFOLIO.timeline.map((_, i) => i === 0),
  );
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const [linePct, setLinePct] = useState(12);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight;
      setVisibleMap((prev) =>
        PORTFOLIO.timeline.map((_, i) => {
          const el = cardRefs.current[i];
          if (!el) return prev[i] ?? false;
          const rect = el.getBoundingClientRect();
          return rect.top < vh * 0.88;
        }),
      );

      if (listRef.current) {
        const rect = listRef.current.getBoundingClientRect();
        const raw = (vh * 0.72 - rect.top) / Math.max(1, rect.height);
        setLinePct(Math.round(Math.max(0.08, Math.min(1, raw)) * 100));
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section id="trayectoria" className="relative bg-charcoal py-24 text-charcoal-ink md:py-32">
      <div className="shell-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <span className="section-eyebrow">05 / Trayectoria</span>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-charcoal-ink md:text-4xl">
              Recorrido y formación
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-secondary">
              Pulsa cualquier etapa para ver el detalle. Las casillas se iluminan y la línea
              vertical avanza conforme bajas.
            </p>

            {/* Indicador de progreso del recorrido */}
            <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal-ink-muted">
              PROGRESO // <span className="text-accent tabular-nums">{String(linePct).padStart(3, '0')}%</span>
            </div>

            {/* Bloque de certificaciones */}
            <div className="mt-7 rounded-[8px] border border-white/15 bg-charcoal-surface p-5">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-charcoal-ink-muted">
                <span>Certificaciones</span>
                <span className="text-accent">{PORTFOLIO.certifications.length}</span>
              </div>
              <ul className="mt-4 space-y-3">
                {PORTFOLIO.certifications.map((cert) => {
                  const done = cert.status.toLowerCase() === 'completado';
                  return (
                    <li
                      key={cert.name}
                      className={`border-l-2 pl-3 ${done ? 'border-accent' : 'border-white/25'}`}
                    >
                      <p className="text-sm font-medium text-charcoal-ink">{cert.name}</p>
                      <p className="mt-0.5 font-mono text-[10.5px] text-charcoal-ink-muted">
                        {cert.issuer} ·{' '}
                        <span className={done ? 'text-accent' : 'text-charcoal-secondary'}>
                          {done ? cert.status : 'Cargando…'}
                        </span>
                      </p>
                      {!done ? (
                        <div className="mt-2 space-y-1" aria-label="En progreso">
                          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full w-2/3 rounded-full bg-accent animate-pulse"
                            />
                          </div>
                          <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-charcoal-ink-muted">
                            <span>cargando archivo…</span>
                            <span className="text-accent tabular-nums">en curso</span>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bloque separado de Formación académica (Bachillerato) */}
            <div className="mt-4 rounded-[8px] border border-white/15 bg-charcoal-surface p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-charcoal-ink-muted">
                Formación académica
              </div>
              <ul className="mt-3 space-y-2.5">
                {PORTFOLIO.education.map((edu) => (
                  <li key={edu.title} className="border-l-2 border-white/25 pl-3">
                    <p className="text-sm font-medium text-charcoal-ink">{edu.title}</p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-charcoal-ink-muted">
                      {edu.detail} · {edu.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div ref={listRef} className="relative lg:col-span-8">
            {/* Línea base + línea viva que crece con el scroll */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10" aria-hidden="true" />
            <div
              className="absolute left-0 top-0 w-[2px] bg-accent transition-[height] duration-150"
              style={{ height: `${linePct}%` }}
              aria-hidden="true"
            />

            <div className="space-y-4 pl-6 md:pl-8">
              {PORTFOLIO.timeline.map((entry, index) => {
                const isShown = visibleMap[index] ?? false;
                const isExpanded = expandedIdx === index;
                const isActive = entry.status === 'ACTIVO';
                return (
                  <article
                    key={`${entry.period}-${index}`}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`relative rounded-[8px] border transition-all duration-500 ease-precision ${
                      isShown
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-20 translate-y-6'
                    } ${
                      isExpanded || isActive
                        ? 'border-accent/65 bg-charcoal-elevated shadow-[0_0_0_1px_rgba(var(--accent-rgb),0.2)]'
                        : 'border-white/12 bg-charcoal-surface hover:border-white/30'
                    }`}
                  >
                    <span
                      className={`absolute -left-[31px] md:-left-[39px] top-6 h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
                        isShown
                          ? 'border-accent bg-accent shadow-[0_0_10px_var(--accent)]'
                          : 'border-white/30 bg-charcoal'
                      }`}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isExpanded ? null : index)}
                      aria-expanded={isExpanded}
                      className="w-full p-5 text-left md:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-2 text-accent">
                          <span className="opacity-65">0{index + 1}</span>
                          <span>/</span>
                          <span>{entry.period}</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] ${
                              isActive
                                ? 'bg-accent text-[#111111]'
                                : 'border border-white/15 bg-white/5 text-charcoal-secondary'
                            }`}
                          >
                            {entry.status}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-charcoal-ink-muted transition-transform duration-300 ${
                              isExpanded ? 'rotate-180 text-accent' : ''
                            }`}
                          />
                        </div>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold text-charcoal-ink md:text-2xl">
                        {entry.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.06em] text-charcoal-ink-muted">
                        {entry.organization}
                      </p>

                      {/* Contenido desplegable */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-precision ${
                          isExpanded ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="border-t border-white/10 pt-3 text-sm leading-relaxed text-charcoal-secondary">
                            {entry.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
