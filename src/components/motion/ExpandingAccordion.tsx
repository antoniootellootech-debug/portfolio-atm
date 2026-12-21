import { useState } from 'react';
import { Cpu, FileCheck2, Lock, Server, ShieldCheck } from 'lucide-react';
import type { BentoItem } from '@/data/portfolio';

interface ExpandingAccordionProps {
  items: ReadonlyArray<BentoItem>;
  fxFull: boolean;
}

function getIcon(type: BentoItem['widget']) {
  const cls = 'h-4 w-4 text-accent';
  switch (type) {
    case 'compliance':
      return <ShieldCheck className={cls} />;
    case 'hardening':
      return <Server className={cls} />;
    case 'local-ai':
      return <Cpu className={cls} />;
    case 'crypto':
      return <Lock className={cls} />;
    case 'evidence':
      return <FileCheck2 className={cls} />;
  }
}

/**
 * Tarjetas acordeón horizontales expandibles (inspiradas en bluesqx.com):
 * - En escritorio: la tarjeta activa se expande mientras las demás se pliegan
 *   en tiras verticales con su etiqueta rotada. El texto interior entra con retardo.
 * - En móvil: acordeón vertical accesible y cómodo al tacto.
 */
export function ExpandingAccordion({ items, fxFull }: ExpandingAccordionProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  return (
    <div className="flex flex-col gap-3 lg:h-[390px] lg:flex-row">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <div
            key={item.id}
            onClick={() => setActiveId(item.id)}
            onMouseEnter={() => setActiveId(item.id)}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveId(item.id);
              }
            }}
            className={`relative flex flex-col justify-between overflow-hidden rounded-[10px] border transition-all duration-300 ease-precision cursor-pointer ${
              isActive
                ? 'flex-[3.6] border-accent/60 bg-charcoal-surface p-6 md:p-7 scale-[1.01] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)]'
                : 'flex-[0.65] border-white/10 bg-charcoal-surface/55 p-4 hover:border-accent/40 hover:bg-charcoal-surface/90'
            }`}
          >
            {/* Corner brackets discretos en la tarjeta activa */}
            {isActive ? (
              <>
                <span className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-t border-l border-accent/70" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b border-r border-accent/70" />
              </>
            ) : null}

            {/* Estado plegado en desktop (tira vertical rotada) */}
            {!isActive ? (
              <div className="flex h-full items-center justify-between lg:flex-col lg:py-2">
                <span className="font-mono text-[11px] text-accent">{item.index}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal-secondary lg:[writing-mode:vertical-rl] lg:rotate-180">
                  {item.eyebrow}
                </span>
                <span className="hidden lg:flex h-7 w-7 items-center justify-center rounded-[5px] border border-white/10 bg-white/5">
                  {getIcon(item.widget)}
                </span>
              </div>
            ) : (
              /* Estado expandido (el texto entra con retardo detrás de la expansión de ancho) */
              <div
                className="flex h-full flex-col justify-between"
                style={
                  fxFull
                    ? { transition: 'opacity 380ms ease 180ms', opacity: 1 }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-white/12 bg-charcoal-elevated">
                        {getIcon(item.widget)}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                        {item.eyebrow}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-charcoal-ink-muted">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.025em] text-charcoal-ink md:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-secondary md:text-[15px]">
                    {item.description}
                  </p>

                  {/* Minibanner contextual que aparece al expandir/hover */}
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>Servicio listo para proyecto</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 font-mono text-[11px]">
                  {item.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="text-charcoal-ink-muted">{metric.label}: </span>
                      <span className="text-charcoal-ink">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
