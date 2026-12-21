import { PORTFOLIO } from '@/data/portfolio';
import { RevealMask } from '@/components/motion/RevealMask';
import { ExpandingAccordion } from '@/components/motion/ExpandingAccordion';
import { BinaryMatrixReveal } from '@/components/motion/BinaryMatrixReveal';

interface BentoSectionProps {
  fxFull: boolean;
}

/**
 * Sección Enfoque sobre carbón mate (#141414):
 * - Acordeón horizontal expandible (inspirado en bluesqx.com).
 * - Bloque interactivo de transición binario → gráfico ASCII (contentarchitecture.dev).
 */
export function BentoSection({ fxFull }: BentoSectionProps) {
  return (
    <section id="enfoque" className="relative bg-charcoal py-24 text-charcoal-ink md:py-32">
      <div className="shell-container">
        <RevealMask enabled={fxFull} className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">01 / Qué hago</span>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-charcoal-ink md:text-5xl">
              Lo que construyo y mantengo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-secondary md:text-base">
              Pasa el cursor por cada columna para ver el detalle. Desde la web o el programa
              interno hasta las automatizaciones, los servidores y la seguridad que lo sostiene.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-charcoal-ink-muted">
            05 ÁREAS · INTERACTIVO
          </span>
        </RevealMask>

        {/* Acordeón horizontal expandible (bluesqx) */}
        <RevealMask enabled={fxFull}>
          <ExpandingAccordion items={PORTFOLIO.bento} fxFull={fxFull} />
        </RevealMask>

        {/* Transición binario → imagen/sello ASCII (contentarchitecture.dev) */}
        <RevealMask enabled={fxFull} delay={0.08} className="mt-6">
          <BinaryMatrixReveal fxFull={fxFull} />
        </RevealMask>
      </div>
    </section>
  );
}
