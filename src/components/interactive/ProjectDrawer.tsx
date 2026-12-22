import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  fxFull: boolean;
}

/**
 * Paleta fanzine/flyer sincronizada 1:1 con cada tarjeta de `ProjectsLab.tsx`.
 */
function getPosterTheme(id: string): {
  headerBg: string;
  headerText: string;
  badgeBg: string;
  badgeText: string;
  accentHex: string;
} {
  switch (id) {
    case 'https-audit-radar':
      return {
        headerBg: '#E8FF00',
        headerText: '#111111',
        badgeBg: '#0F0F11',
        badgeText: '#E8FF00',
        accentHex: '#E8FF00',
      };
    case 'memory-engine':
      return {
        headerBg: '#111111',
        headerText: '#F2F0EA',
        badgeBg: '#5B2A9E',
        badgeText: '#F2F0EA',
        accentHex: '#5B2A9E',
      };
    case 'prospector-app':
      return {
        headerBg: '#FF7A00',
        headerText: '#111111',
        badgeBg: '#111111',
        badgeText: '#FF7A00',
        accentHex: '#FF7A00',
      };
    case 'workstation-launcher':
      return {
        headerBg: '#22D3EE',
        headerText: '#111111',
        badgeBg: '#111111',
        badgeText: '#22D3EE',
        accentHex: '#22D3EE',
      };
    case 'n8n-local-automations':
      return {
        headerBg: '#E8FF00',
        headerText: '#111111',
        badgeBg: '#111111',
        badgeText: '#E8FF00',
        accentHex: '#111111',
      };
    case 'pokemon-anil-manager':
      return {
        headerBg: '#4DC1DA',
        headerText: '#111111',
        badgeBg: '#111111',
        badgeText: '#4DC1DA',
        accentHex: '#4DC1DA',
      };
    default:
      return {
        headerBg: '#5B2A9E',
        headerText: '#F2F0EA',
        badgeBg: '#E8FF00',
        badgeText: '#111111',
        accentHex: '#5B2A9E',
      };
  }
}

/**
 * Drawer lateral con la misma identidad gráfica de cartel/flyer que su tarjeta origen.
 */
export function ProjectDrawer({
  project,
  onClose,
  onPrev,
  onNext,
  fxFull,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onNext, onPrev, project]);

  const theme = project ? getPosterTheme(project.id) : null;

  return (
    <AnimatePresence>
      {project && theme ? (
        <div
          className="fixed inset-0 z-[var(--z-drawer)] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle del proyecto: ${project.title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            data-lenis-prevent
            initial={fxFull ? { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.8 } : { opacity: 0 }}
            animate={fxFull ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : { opacity: 1 }}
            exit={fxFull ? { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.8 } : { opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            style={{ WebkitOverflowScrolling: 'touch' }}
            className="relative z-10 flex h-[100dvh] max-h-[100dvh] w-full max-w-2xl flex-col overflow-y-auto overscroll-contain touch-pan-y border-l-4 border-[#111111] bg-[#F2F0EA] text-[#111111] shadow-2xl"
          >
            {/* Cabecera del color exacto de la tarjeta */}
            <div
              className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-[#111111] px-5 py-4"
              style={{ backgroundColor: theme.headerBg, color: theme.headerText }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
                <span
                  className="px-2 py-0.5 text-[10px]"
                  style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                >
                  {project.code}
                </span>
                <span>{project.category}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Proyecto anterior"
                  className="border-2 border-[#111111] bg-[#F2F0EA] p-1.5 text-[#111111] hover:bg-[#111111] hover:text-[#F2F0EA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Siguiente proyecto"
                  className="border-2 border-[#111111] bg-[#F2F0EA] p-1.5 text-[#111111] hover:bg-[#111111] hover:text-[#F2F0EA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar panel"
                  className="ml-1.5 inline-flex items-center gap-1 border-2 border-[#111111] bg-[#111111] px-2.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#F2F0EA] hover:opacity-85"
                >
                  <X className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            {/* Cuerpo en rejilla póster con sombras duras */}
            <div className="space-y-6 p-6 md:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]">
                  <span className="border-2 border-[#111111] bg-[#FAF9F5] px-2 py-0.5">
                    {project.status}
                  </span>
                  <span className="border-2 border-[#111111] bg-[#111111] px-2 py-0.5 text-[#F2F0EA]">
                    {project.year}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold uppercase leading-[1.06] tracking-[-0.02em] text-[#111111] md:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#111111]/80">
                  {project.summary}
                </p>
              </div>

              {/* 01 Problema — caja dura con sombra desplazada */}
              <div className="border-2 border-[#111111] bg-[#FAF9F5] p-5 shadow-[5px_5px_0_#111111]">
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                  001 / Problema real
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/82">
                  {project.problem}
                </p>
              </div>

              {/* 02 Diagrama de arquitectura en carbón con borde duro */}
              <div className="border-2 border-[#111111] bg-[#111113] p-5 text-[#F2F0EA] shadow-[5px_5px_0_#111111]">
                <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]">
                  <span>002 / architecture.svg</span>
                  <span style={{ color: theme.headerBg === '#111111' ? '#E8FF00' : theme.headerBg }}>
                    ● VERIFIED FLOW
                  </span>
                </div>
                <svg
                  viewBox="0 0 700 200"
                  className="h-auto w-full"
                  role="img"
                  aria-label={`Diagrama de arquitectura de ${project.title}`}
                >
                  {project.architecture.edges.map((edge) => {
                    const fromNode = project.architecture.nodes.find((n) => n.id === edge.from);
                    const toNode = project.architecture.nodes.find((n) => n.id === edge.to);
                    if (!fromNode || !toNode) return null;
                    const x1 = fromNode.x + 56;
                    const x2 = toNode.x - 56;
                    const midX = (x1 + x2) / 2;
                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <line
                          x1={x1}
                          y1={fromNode.y}
                          x2={x2}
                          y2={toNode.y}
                          stroke={theme.headerBg === '#111111' ? '#E8FF00' : theme.headerBg}
                          strokeWidth="2"
                          strokeDasharray="4 4"
                        />
                        {edge.label ? (
                          <text
                            x={midX}
                            y={fromNode.y - 10}
                            textAnchor="middle"
                            fill="#F2F0EA"
                            fontSize="10"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {edge.label}
                          </text>
                        ) : null}
                      </g>
                    );
                  })}
                  {project.architecture.nodes.map((node) => (
                    <g key={node.id} transform={`translate(${node.x - 56}, ${node.y - 34})`}>
                      <rect
                        width="112"
                        height="68"
                        rx="2"
                        fill="#1C1C20"
                        stroke="#F2F0EA"
                        strokeWidth="1.5"
                      />
                      <text
                        x="56"
                        y="29"
                        textAnchor="middle"
                        fill="#F2F0EA"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="Inter, sans-serif"
                      >
                        {node.label}
                      </text>
                      <text
                        x="56"
                        y="47"
                        textAnchor="middle"
                        fill="#B5B3AC"
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.detail}
                      </text>
                    </g>
                  ))}
                </svg>
                <p className="mt-2 font-mono text-[10.5px] text-[#B5B3AC]">
                  {project.architecture.caption}
                </p>
              </div>

              {/* 03 Decisiones */}
              <div className="border-2 border-[#111111] bg-[#FAF9F5] p-5 shadow-[5px_5px_0_#111111]">
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                  003 / Decisiones técnicas
                </h3>
                <ul className="mt-3 divide-y-2 divide-[#111111]/15">
                  {project.decisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 py-2.5 text-sm font-medium text-[#111111]/85"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 border border-[#111111]"
                        style={{ backgroundColor: theme.headerBg }}
                      />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 04 Qué es verificable */}
              <div
                className="border-2 border-[#111111] p-5 shadow-[5px_5px_0_#111111]"
                style={{ backgroundColor: theme.headerBg, color: theme.headerText }}
              >
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                  004 / Qué es verificable
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.verifiable.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-semibold">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t-2 border-[#111111] pt-5 font-mono text-[11px] font-bold uppercase">
                {project.links.repo ? (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#111111] px-4 py-2 text-[#F2F0EA]"
                  >
                    <span>Repositorio</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.links.demo ? (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FAF9F5] px-4 py-2 text-[#111111]"
                  >
                    <span>Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {!project.links.repo && !project.links.demo && !project.links.docs ? (
                  <span className="text-[#111111]/65">
                    Repositorio pendiente de subir en la etapa final de GitHub.
                  </span>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
