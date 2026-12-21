import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolio';
import { RevealMask } from '@/components/motion/RevealMask';
import { DualArrow } from '@/components/motion/DualArrow';

interface ProjectsLabProps {
  fxFull: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Cada proyecto adopta una composición gráfica única inspirada en los
 * flyers UK 88-90 enviados (Mouse-Trap, Aciiiieed 88, Gemini 1990, Tazmania):
 * bloques de color plano, tinta negra/crema de alto contraste, rejillas de celdas,
 * rombos 45° y sombra dura desplazada.
 */
function FlyerProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) {
  const baseCard =
    'group relative flex h-full min-h-[290px] w-full flex-col justify-between overflow-hidden rounded-[4px] border-2 border-[#111111] text-left shadow-[6px_6px_0_#111111] transition-all duration-200 hover:-translate-y-1 hover:shadow-[9px_9px_0_#111111]';

  switch (project.id) {
    /* LAB-01 — Aciiiieed 88: negro puro + amarillo ácido */
    case 'https-audit-radar':
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#0F0F11] text-[#F2F0EA]`}
        >
          <div className="flex w-full items-center justify-between border-b-2 border-[#E8FF00] bg-[#E8FF00] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]">
            <span>{project.code}</span>
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>

          <div className="relative flex flex-1 flex-col justify-center p-5 md:p-6">
            {/* Estallido radial minimalista (guiño Aciiiieed) */}
            <svg
              viewBox="0 0 120 120"
              className="pointer-events-none absolute right-3 top-4 h-24 w-24 opacity-25"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="24" fill="#E8FF00" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <line
                  key={deg}
                  x1="60"
                  y1="60"
                  x2={(60 + Math.cos((deg * Math.PI) / 180) * 56).toFixed(2)}
                  y2={(60 + Math.sin((deg * Math.PI) / 180) * 56).toFixed(2)}
                  stroke="#E8FF00"
                  strokeWidth="2.5"
                />
              ))}
            </svg>

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E8FF00]">
              ● {project.status} · Passive Scan
            </span>
            <h3 className="mt-2 max-w-[82%] font-display text-2xl font-bold uppercase leading-[1.04] tracking-[-0.02em] text-[#F2F0EA]">
              {project.title}
            </h3>
            <p className="mt-3 line-clamp-3 max-w-md text-xs leading-relaxed text-[#F2F0EA]/78">
              {project.summary}
            </p>
          </div>

          <div className="flex w-full items-center justify-between border-t border-white/20 px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-[#E8FF00]/50 px-2 py-0.5 font-mono text-[9.5px] uppercase text-[#E8FF00]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#E8FF00] bg-[#E8FF00] text-[#111111]">
              <DualArrow />
            </span>
          </div>
        </button>
      );

    /* LAB-02 — Memory Engine: cabecera negra dura + grafo .md enlazado + rejilla */
    case 'memory-engine':
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#FAF9F5] text-[#111111]`}
        >
          <div className="flex w-full items-center justify-between border-b-2 border-[#111111] bg-[#111111] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2F0EA]">
            <span>{project.code}</span>
            <span className="text-[#E8FF00]">OBSIDIAN // .MD</span>
            <span>{project.year}</span>
          </div>

          <div className="grid w-full flex-1 grid-cols-12 border-b-2 border-[#111111]">
            <div className="col-span-7 flex flex-col justify-center border-r-2 border-[#111111] p-5">
              <span className="inline-flex w-fit items-center gap-1.5 bg-[#5B2A9E] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#F2F0EA]">
                LOCAL-FIRST
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-bold uppercase leading-[1.02] tracking-[-0.02em]">
                Memory Engine
              </h3>
              <p className="mt-2 line-clamp-3 text-xs font-medium leading-relaxed text-[#111111]/80">
                {project.summary}
              </p>
            </div>
            <div className="col-span-5 flex flex-col font-mono text-[9.5px] font-bold uppercase">
              {/* Mini grafo de notas Obsidian enlazadas */}
              <div className="flex flex-1 items-center justify-center border-b-2 border-[#111111] bg-[#EFECE4] p-2">
                <svg viewBox="0 0 120 76" className="h-16 w-full" aria-hidden="true">
                  <line x1="22" y1="20" x2="60" y2="38" stroke="#111111" strokeWidth="1.8" />
                  <line x1="98" y1="18" x2="60" y2="38" stroke="#111111" strokeWidth="1.8" />
                  <line x1="26" y1="60" x2="60" y2="38" stroke="#5B2A9E" strokeWidth="1.8" />
                  <line x1="94" y1="58" x2="60" y2="38" stroke="#5B2A9E" strokeWidth="1.8" />
                  <circle cx="22" cy="20" r="6" fill="#FAF9F5" stroke="#111111" strokeWidth="2" />
                  <circle cx="98" cy="18" r="6" fill="#FAF9F5" stroke="#111111" strokeWidth="2" />
                  <circle cx="26" cy="60" r="6" fill="#E8FF00" stroke="#111111" strokeWidth="2" />
                  <circle cx="94" cy="58" r="6" fill="#4DC1DA" stroke="#111111" strokeWidth="2" />
                  <circle cx="60" cy="38" r="10" fill="#5B2A9E" stroke="#111111" strokeWidth="2" />
                  <text x="60" y="41" textAnchor="middle" fill="#F2F0EA" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                    .MD
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-2">
                <div className="border-r-2 border-[#111111] p-2">
                  <span className="block opacity-50">Motor</span>
                  <span>Obsidian</span>
                </div>
                <div className="bg-[#111111] p-2 text-[#E8FF00]">
                  <span className="block opacity-70 text-[#F2F0EA]">Cloud</span>
                  <span>0% Local</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-full items-center justify-between px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-[#111111] bg-[#FAF9F5] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#5B2A9E] text-[#F2F0EA]">
              <DualArrow />
            </span>
          </div>
        </button>
      );

    /* LAB-03 — Tazmania: naranja fuego + rombo advertencia negro */
    case 'prospector-app':
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#FF7A00] text-[#111111]`}
        >
          <div className="flex w-full items-center justify-between border-b-2 border-[#111111] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
            <span>{project.code}</span>
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>

          <div className="flex flex-1 items-center justify-between gap-4 p-5 md:p-6">
            <div>
              <h3 className="font-display text-3xl font-bold uppercase leading-[0.98] tracking-[-0.02em]">
                PROSPECTOR
              </h3>
              <p className="mt-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]">
                Docker · Python · API Gratuita
              </p>
              <p className="mt-3 line-clamp-3 max-w-sm text-xs font-medium leading-relaxed text-[#111111]/85">
                {project.summary}
              </p>
            </div>

            <div className="hidden sm:flex h-16 w-16 shrink-0 rotate-45 items-center justify-center border-2 border-[#111111] bg-[#111111] text-[#FF7A00]">
              <span className="-rotate-45 font-mono text-[10px] font-bold uppercase">API</span>
            </div>
          </div>

          <div className="flex w-full items-center justify-between border-t-2 border-[#111111] px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-[#111111] bg-[#111111]/10 px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#111111] text-[#FF7A00]">
              <DualArrow />
            </span>
          </div>
        </button>
      );

    /* LAB-04 — Carbón + cian eléctrico, lista de modos */
    case 'workstation-launcher':
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#141414] text-[#F2F0EA]`}
        >
          <div className="flex w-full items-center justify-between border-b-2 border-[#22D3EE] bg-[#22D3EE] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]">
            <span>{project.code}</span>
            <span>WORKSTATION</span>
            <span>{project.year}</span>
          </div>

          <div className="flex flex-1 flex-col justify-center p-5 md:p-6">
            <h3 className="font-display text-2xl font-bold uppercase leading-[1.04] tracking-[-0.02em] text-[#F2F0EA]">
              Workstation Launcher
            </h3>
            <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#F2F0EA]/78">
              {project.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[9.5px] font-bold uppercase">
              {['DEV', 'AUTO', 'INV', 'SEC', 'WEB'].map((mode) => (
                <span
                  key={mode}
                  className="border border-[#22D3EE] bg-[#22D3EE]/12 px-2 py-1 text-[#22D3EE]"
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>

          <div className="flex w-full items-center justify-between border-t border-white/20 px-4 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#22D3EE]">
              Code · Ubuntu · n8n · Prospector
            </span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#22D3EE] bg-[#22D3EE] text-[#111111]">
              <DualArrow />
            </span>
          </div>
        </button>
      );

    /* LAB-05 — Amarillo ácido puro + negro (Aciiiieed / industrial) */
    case 'n8n-local-automations':
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#E8FF00] text-[#111111]`}
        >
          <div className="flex w-full items-center justify-between border-b-2 border-[#111111] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
            <span>{project.code}</span>
            <span>SELF-HOSTED</span>
            <span>{project.year}</span>
          </div>

          <div className="flex flex-1 flex-col justify-center p-5 md:p-6">
            <div className="mb-3 inline-flex w-fit items-center gap-2 border-2 border-[#111111] bg-[#111111] px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase text-[#E8FF00]">
              <span>MAIL → N8N → OK</span>
            </div>
            <h3 className="font-display text-2xl font-bold uppercase leading-[1.04] tracking-[-0.02em]">
              Automatizaciones n8n local
            </h3>
            <p className="mt-2.5 line-clamp-3 text-xs font-medium leading-relaxed text-[#111111]/85">
              {project.summary}
            </p>
          </div>

          <div className="flex w-full items-center justify-between border-t-2 border-[#111111] px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-[#111111] px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#111111] text-[#E8FF00]">
              <DualArrow />
            </span>
          </div>
        </button>
      );

    /* LAB-06 — Mouse-Trap: cian fotocopia + rejilla de 3 columnas */
    case 'pokemon-anil-manager':
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#4DC1DA] text-[#111111]`}
        >
          <div className="flex w-full items-center justify-between border-b-2 border-[#111111] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
            <span>{project.code}</span>
            <span>{project.status}</span>
            <span>{project.year}</span>
          </div>

          <div className="grid w-full flex-1 grid-cols-12 border-b-2 border-[#111111]">
            <div className="col-span-3 flex flex-col justify-between border-r-2 border-[#111111] font-mono text-[9.5px] font-bold uppercase">
              <div className="border-b-2 border-[#111111] p-2.5 leading-tight">
                <span className="block opacity-60">Input</span>
                <span>Partida local</span>
              </div>
              <div className="border-b-2 border-[#111111] p-2.5 leading-tight">
                <span className="block opacity-60">Launch</span>
                <span>.bat / web</span>
              </div>
              <div className="p-2.5 leading-tight">
                <span className="block opacity-60">Export</span>
                <span>Showdown</span>
              </div>
            </div>

            <div className="col-span-6 flex flex-col items-center justify-center p-4 text-center">
              <svg viewBox="0 0 64 64" className="mb-2 h-11 w-11" aria-hidden="true">
                <circle cx="32" cy="32" r="24" fill="#F2F0EA" stroke="#111111" strokeWidth="3.5" />
                <path d="M8 32H56" stroke="#111111" strokeWidth="3.5" />
                <path d="M10 32a22 22 0 0 1 44 0" fill="#111111" opacity="0.14" />
                <circle cx="32" cy="32" r="7.5" fill="#4DC1DA" stroke="#111111" strokeWidth="3.5" />
                <circle cx="32" cy="32" r="2.5" fill="#111111" />
              </svg>
              <h3 className="font-display text-xl font-bold uppercase leading-[1.05] tracking-[-0.02em]">
                Pokémon Añil
              </h3>
              <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]">
                Gestor Web &amp; PC
              </p>
            </div>

            <div className="col-span-3 flex flex-col justify-between border-l-2 border-[#111111] font-mono text-[9.5px] font-bold uppercase">
              <div className="border-b-2 border-[#111111] p-2.5 leading-tight">
                <span className="block opacity-60">Sprites</span>
                <span>Auto fetch</span>
              </div>
              <div className="border-b-2 border-[#111111] p-2.5 leading-tight">
                <span className="block opacity-60">Niveles</span>
                <span>Editables</span>
              </div>
              <div className="p-2.5 leading-tight">
                <span className="block opacity-60">Formato</span>
                <span>Añil 4</span>
              </div>
            </div>
          </div>

          <div className="flex w-full items-center justify-between gap-3 px-4 py-3">
            <p className="line-clamp-2 text-xs font-medium leading-snug">{project.summary}</p>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#111111] text-[#4DC1DA]">
              <DualArrow />
            </span>
          </div>
        </button>
      );

    /* LAB-07 — Gemini 1990: morado eléctrico + estrellas + rombo amarillo ácido */
    default:
      return (
        <button
          type="button"
          onClick={onSelect}
          data-cursor="ABRIR"
          className={`${baseCard} bg-[#5B2A9E] p-5 text-[#F2F0EA] md:p-6`}
        >
          <svg
            viewBox="0 0 360 220"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            aria-hidden="true"
          >
            <circle cx="38" cy="36" r="2.5" fill="#F2F0EA" />
            <circle cx="322" cy="48" r="2" fill="#E8FF00" />
            <circle cx="290" cy="175" r="2.5" fill="#F2F0EA" />
            <circle cx="72" cy="186" r="1.8" fill="#E8FF00" />
            <path d="M310 92l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8z" fill="#F2F0EA" />
            <path d="M48 118l2 4 4.5.6-3.2 3 .8 4.4-4.1-2.1-4.1 2.1.8-4.4-3.2-3 4.5-.6z" fill="#E8FF00" />
          </svg>

          <div className="relative z-10 flex w-full items-start justify-between gap-4 border-b border-[#F2F0EA]/35 pb-3 font-mono text-[10px] uppercase tracking-[0.14em]">
            <div>
              <span className="font-bold text-[#E8FF00]">{project.code}</span>
              <span className="mx-2 opacity-50">/</span>
              <span>{project.status}</span>
            </div>
            <span>{project.year}</span>
          </div>

          <div className="relative z-10 my-5 flex w-full items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-[#F2F0EA] md:text-4xl">
                ALECTA
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#E8FF00]">
                Tiempo real · Avisos conscientes
              </p>
              <p className="mt-3 line-clamp-3 max-w-sm text-xs leading-relaxed text-[#F2F0EA]/85">
                {project.summary}
              </p>
            </div>

            <div className="hidden sm:flex h-16 w-16 shrink-0 rotate-45 items-center justify-center border-2 border-[#111111] bg-[#E8FF00] text-[#111111]">
              <span className="-rotate-45 font-mono text-[10px] font-bold uppercase">APP</span>
            </div>
          </div>

          <div className="relative z-10 flex w-full items-center justify-between border-t border-[#F2F0EA]/35 pt-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-[#F2F0EA]/40 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#E8FF00] text-[#111111]">
              <DualArrow />
            </span>
          </div>
        </button>
      );
  }
}

/**
 * Sección de Proyectos & Laboratorio sobre papel cálido (#F2F0EA)
 * con todas las tarjetas en estética fanzine/flyer UK 88-90.
 */
export function ProjectsLab({ fxFull, onSelectProject }: ProjectsLabProps) {
  const [filter, setFilter] = useState<'Todos' | ProjectCategory>('Todos');

  const filteredProjects =
    filter === 'Todos'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === filter);

  return (
    <section id="proyectos" className="relative bg-paper py-24 text-paper-ink md:py-32">
      <div className="shell-container">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealMask enabled={fxFull} className="max-w-2xl">
            <span className="section-eyebrow-paper">02 / Proyectos & Laboratorio</span>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-paper-ink md:text-5xl">
              Casos reales y experimentos
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper-secondary md:text-base">
              Herramientas reales, automatizaciones, sistemas y experimentos propios. Abre
              cualquier tarjeta para ver cómo está planteado por dentro.
            </p>
          </RevealMask>

          {/* Filtros con indicador compartido layoutId */}
          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap gap-1 rounded-[8px] border-2 border-[#111111] bg-paper-elevated p-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-[4px] px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    active ? 'text-[#F2F0EA]' : 'text-paper-ink hover:bg-black/5'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-[4px] bg-[#111111]"
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    ) : null}
                    {category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div key={filter} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={fxFull ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <FlyerProjectCard
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
