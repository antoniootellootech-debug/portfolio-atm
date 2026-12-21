import { motion } from 'framer-motion';
import { ArrowDown, Command, Terminal } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import type { AccentId } from '@/utils/motion';
import { CipherText } from '@/components/motion/CipherText';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { HeroCanvas } from '@/components/interactive/HeroCanvas';
import { GoldenRatioClock } from '@/components/interactive/GoldenRatioClock';

interface HeroSectionProps {
  accent: AccentId;
  fxFull: boolean;
  onOpenPalette: () => void;
  onOpenTerminal: () => void;
  onNavigate: (id: string) => void;
}

/**
 * Hero asimétrico 50/50 inspirado en contentarchitecture.dev:
 * - Izquierda: Papel cálido editorial (#F2F0EA), titular neo-grotesco, cita de Fromm y botón ticket perforado.
 * - Derecha: Carbón mate (#141414) con red topológica Canvas 2D y anillos orbitales de tipografía monospace.
 */
export function HeroSection({
  accent,
  fxFull,
  onOpenPalette,
  onOpenTerminal,
  onNavigate,
}: HeroSectionProps) {
  const { identity } = PORTFOLIO;

  return (
    <section
      id="inicio"
      className="relative grid min-h-[100svh] grid-cols-1 lg:grid-cols-12"
    >
      {/* Mitad izquierda — Papel de archivo (#F2F0EA) */}
      <div className="relative flex flex-col justify-between bg-paper px-6 pt-28 pb-10 text-paper-ink sm:px-10 lg:col-span-6 lg:px-14 lg:pt-32 lg:pb-12">
        <div className="my-auto max-w-xl">
          <motion.div
            initial={fxFull ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="section-eyebrow-paper mb-7"
          >
            <span>{identity.roleTag}</span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-paper-ink">
            {identity.headlineLines.map((line, index) => (
              <motion.span
                key={line}
                className="block"
                initial={fxFull ? { opacity: 0, y: 20 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <CipherText
                  text={line}
                  enabled={fxFull}
                  delayMs={180 + index * 140}
                  speedMs={22}
                  className={index === 1 ? 'text-paper-ink-muted' : 'text-paper-ink'}
                />
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={fxFull ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[15.5px] leading-relaxed text-paper-secondary md:text-base"
          >
            {identity.subheadline}
          </motion.p>

          {/* Botones: ticket perforado oscuro + secundarios grises */}
          <motion.div
            initial={fxFull ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              enabled={fxFull}
              onClick={() => onNavigate('proyectos')}
              cursorLabel="VER LAB"
              className="ticket-btn bg-charcoal text-charcoal-ink hover:bg-[#222222]"
            >
              <span className="px-4 py-3">Explorar</span>
              <span className="ticket-seam" style={{ '--notch-bg': 'var(--paper)' } as React.CSSProperties} />
              <span className="inline-flex items-center gap-1.5 px-4 py-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>Lab</span>
              </span>
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-2 rounded-[6px] border border-paper-border bg-paper-elevated px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-ink transition-colors hover:border-paper-ink/40"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Comandos ⌘K</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-paper-border bg-transparent px-3.5 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-secondary transition-colors hover:border-paper-ink/40 hover:text-paper-ink"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>CLI</span>
            </button>
          </motion.div>
        </div>

        {/* Pie izquierdo */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-paper-border pt-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-paper-ink-muted">
          <button
            type="button"
            onClick={() => onNavigate('enfoque')}
            className="inline-flex items-center gap-2 transition-colors hover:text-paper-ink"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-paper-border-strong">
              <ArrowDown className="h-3 w-3" />
            </span>
            <span>Scroll down</span>
          </button>
          <span>{identity.fullName}</span>
        </div>
      </div>

      {/* Mitad derecha — Carbón mate (#141414) con anillos orbitales + Canvas 2D */}
      <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-charcoal px-6 py-10 text-charcoal-ink lg:col-span-6 lg:min-h-[100svh] lg:px-12 lg:py-12">
        <div className="absolute inset-0 bg-tech-grid opacity-40" aria-hidden="true" />
        <HeroCanvas accent={accent} enabled={fxFull} />

        {/* Reloj de Proporción Áurea (Golden Ratio Clock) en tiempo real */}
        <div className="my-auto py-8">
          <GoldenRatioClock />
        </div>

        {/* Fila superior e inferior técnica */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal-ink-muted">
          <span>{identity.location}</span>
          <span className="hidden sm:inline text-accent">● online</span>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-charcoal-ink-muted">
          <span>{identity.buildVersion}</span>
          <span>{identity.runtimeMode}</span>
        </div>
      </div>
    </section>
  );
}
