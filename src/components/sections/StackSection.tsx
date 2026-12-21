import { PORTFOLIO } from '@/data/portfolio';
import { VelocityMarquee } from '@/components/motion/VelocityMarquee';
import { RevealMask } from '@/components/motion/RevealMask';

interface StackSectionProps {
  scrollVelocityRef: React.MutableRefObject<number>;
  fxFull: boolean;
}

/**
 * Stack & Ecosistema sobre papel cálido (#F2F0EA) con tablas de puntos estilo recibo/archivo.
 */
export function StackSection({ scrollVelocityRef, fxFull }: StackSectionProps) {
  return (
    <section id="stack" className="relative bg-paper py-24 text-paper-ink md:py-32">
      <div className="mb-20 border-y border-paper-border bg-paper-elevated/70 py-3 text-paper-ink">
        <VelocityMarquee
          items={PORTFOLIO.marqueeRows.top}
          direction={1}
          baseSpeed={11}
          scrollVelocityRef={scrollVelocityRef}
          enabled={fxFull}
          tone="primary"
        />
        <VelocityMarquee
          items={PORTFOLIO.marqueeRows.bottom}
          direction={-1}
          baseSpeed={9}
          scrollVelocityRef={scrollVelocityRef}
          enabled={fxFull}
          tone="muted"
        />
      </div>

      <div className="shell-container">
        <RevealMask enabled={fxFull} className="mb-12 max-w-2xl">
          <span className="section-eyebrow-paper">04 / Stack & Ecosistema</span>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-paper-ink md:text-5xl">
            Herramientas por capas
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-paper-secondary md:text-base">
            Selección pragmática orientada a control, reproducibilidad, coste mínimo y
            mantenimiento claro.
          </p>
        </RevealMask>

        {/* Estilo recibo/archivo con dotted leaders */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PORTFOLIO.stack.map((layer, idx) => (
            <RevealMask key={layer.id} enabled={fxFull} delay={idx * 0.05}>
              <div className="h-full rounded-[8px] border border-paper-border bg-[#FAF9F5] p-6">
                <div className="flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-paper-ink-muted">
                  <span className="text-accent">{layer.index}</span>
                  <span className="dotted-leader" />
                  <span>{layer.items.length} TOOLS</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-medium text-paper-ink">
                  {layer.title}
                </h3>
                <p className="mt-1.5 text-sm text-paper-secondary">{layer.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {layer.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[4px] border border-paper-border bg-paper px-2.5 py-1 font-mono text-[10.5px] text-paper-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </RevealMask>
          ))}
        </div>
      </div>
    </section>
  );
}
