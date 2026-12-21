import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import type { AccentId, FxMode } from '@/utils/motion';

interface TerminalOverlayProps {
  open: boolean;
  onClose: () => void;
  onSetAccent: (accent: AccentId) => void;
  onSetFx: (mode: FxMode) => void;
  accent: AccentId;
  fxMode: FxMode;
}

interface LogLine {
  id: number;
  kind: 'input' | 'output' | 'error' | 'accent';
  text: string;
}

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'ls',
  'cat',
  'skills',
  'stack',
  'certs',
  'contact',
  'accent',
  'motion',
  'clear',
  'exit',
] as const;

/**
 * Terminal interactiva limpia coherente con un entorno Linux real.
 * Soporta historial (↑/↓), autocompletado (Tab) y comandos de diagnóstico/configuración.
 */
export function TerminalOverlay({
  open,
  onClose,
  onSetAccent,
  onSetFx,
  accent,
  fxMode,
}: TerminalOverlayProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<LogLine[]>([
    { id: 1, kind: 'accent', text: 'antxon@edge:~$ session ready (static runtime)' },
    { id: 2, kind: 'output', text: "Escribe 'help' para listar comandos disponibles." },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const idCounter = useRef(3);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const append = (entries: Omit<LogLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: idCounter.current++ })),
    ]);
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);
    append([{ kind: 'input', text: `antxon@edge:~$ ${trimmed}` }]);

    const [cmd = '', ...args] = trimmed.split(/\s+/);
    const arg = args.join(' ').toLowerCase();

    switch (cmd.toLowerCase()) {
      case 'help':
        append([
          {
            kind: 'output',
            text: [
              'Comandos disponibles:',
              '  whoami                      Resumen del perfil técnico',
              '  ls                          Lista proyectos / laboratorio',
              '  cat <proyecto>              Muestra detalle (id o código, ej. lab-01)',
              '  skills                      Disciplinas principales',
              '  stack                       Herramientas organizadas por capa',
              '  certs                       Certificaciones (estado real)',
              '  contact                     Correo, PGP y enlaces',
              '  accent <naranja|cian|verde|ambar>  Cambia la paleta de acento',
              '  motion <full|reduced>       Ajusta el modo de movimiento',
              '  clear                       Limpia la salida',
              '  exit                        Cierra la terminal',
            ].join('\n'),
          },
        ]);
        break;

      case 'whoami':
        append([
          {
            kind: 'output',
            text: [
              `${PORTFOLIO.identity.fullName} (${PORTFOLIO.identity.initials})`,
              `Foco: Ciberseguridad (GRC, auditoría, hardening), Sistemas, Criptografía e IA Local.`,
              `Ubicación: ${PORTFOLIO.identity.location}`,
              `Estado: accent=${accent} · motion=${fxMode === 'full' ? 'full' : 'reduced'}`,
            ].join('\n'),
          },
        ]);
        break;

      case 'ls':
        append([
          {
            kind: 'output',
            text: PORTFOLIO.projects
              .map((p) => `${p.code.toLowerCase()}   ${p.id.padEnd(26)} [${p.category}] ${p.title}`)
              .join('\n'),
          },
        ]);
        break;

      case 'cat': {
        if (!arg) {
          append([{ kind: 'error', text: 'Uso: cat <id|codigo>  (ej: cat lab-01)' }]);
          break;
        }
        const project = PORTFOLIO.projects.find(
          (p) => p.id.toLowerCase() === arg || p.code.toLowerCase() === arg,
        );
        if (!project) {
          append([
            {
              kind: 'error',
              text: `No se encontró '${arg}'. Ejecuta 'ls' para ver identificadores.`,
            },
          ]);
          break;
        }
        append([
          {
            kind: 'output',
            text: [
              `# ${project.code} — ${project.title}`,
              `Categoría: ${project.category} · Estado: ${project.status} (${project.year})`,
              '',
              project.summary,
              '',
              'Verificable:',
              ...project.verifiable.map((v) => `  - ${v}`),
            ].join('\n'),
          },
        ]);
        break;
      }

      case 'skills':
        append([
          {
            kind: 'output',
            text: PORTFOLIO.bento.map((b) => `[${b.index}] ${b.eyebrow} — ${b.title}`).join('\n'),
          },
        ]);
        break;

      case 'stack':
        append([
          {
            kind: 'output',
            text: PORTFOLIO.stack
              .map((s) => `${s.index} ${s.title}: ${s.items.join(', ')}`)
              .join('\n'),
          },
        ]);
        break;

      case 'certs':
        append([
          {
            kind: 'output',
            text: PORTFOLIO.certifications
              .map((c) => `- ${c.name} (${c.issuer}) · ${c.status}`)
              .join('\n'),
          },
        ]);
        break;

      case 'contact':
        append([
          {
            kind: 'output',
            text: [
              `Email:    ${PORTFOLIO.identity.email}`,
              `GitHub:   ${PORTFOLIO.identity.social.github}`,
              `LinkedIn: ${PORTFOLIO.identity.social.linkedin}`,
              `PGP:      ${PORTFOLIO.identity.pgpFingerprint}`,
            ].join('\n'),
          },
        ]);
        break;

      case 'accent':
        if (arg === 'naranja' || arg === 'cian' || arg === 'verde' || arg === 'ambar') {
          onSetAccent(arg);
          append([{ kind: 'accent', text: `Acento actualizado a '${arg}'.` }]);
        } else {
          append([{ kind: 'error', text: 'Uso: accent <naranja|cian|verde|ambar>' }]);
        }
        break;

      case 'motion':
        if (arg === 'full') {
          onSetFx('full');
          append([{ kind: 'accent', text: 'Modo de movimiento: full.' }]);
        } else if (arg === 'reduced' || arg === 'lite') {
          onSetFx('lite');
          append([{ kind: 'accent', text: 'Modo de movimiento: reduced (FX Lite).' }]);
        } else {
          append([{ kind: 'error', text: 'Uso: motion <full|reduced>' }]);
        }
        break;

      case 'clear':
        setLines([]);
        break;

      case 'exit':
        onClose();
        break;

      default:
        append([
          {
            kind: 'error',
            text: `comando no reconocido: '${cmd}'. Escribe 'help' para ayuda.`,
          },
        ]);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      execute(input);
      setInput('');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? '');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= history.length) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      if (val.startsWith('cat ')) {
        const prefix = val.slice(4);
        const match = PORTFOLIO.projects.find(
          (p) => p.id.startsWith(prefix) || p.code.toLowerCase().startsWith(prefix),
        );
        if (match) setInput(`cat ${match.id}`);
      } else {
        const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(val));
        if (match) setInput(match);
      }
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[var(--z-terminal)] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Terminal interactiva"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[70vh] max-h-[560px] w-full max-w-3xl flex-col overflow-hidden rounded-panel border border-border-strong bg-[#0a0a0d] shadow-2xl"
          >
            {/* Barra superior */}
            <div className="flex items-center justify-between border-b border-border-subtle bg-bg-surface px-4 py-2.5 font-mono text-[11px]">
              <div className="flex items-center gap-2 text-text-secondary">
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span>antxon@edge: ~ (read-only sandbox)</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar terminal"
                className="rounded p-1 text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Historial */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
            >
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words font-mono mb-2 ${
                    line.kind === 'input'
                      ? 'text-text-primary'
                      : line.kind === 'accent'
                        ? 'text-accent'
                        : line.kind === 'error'
                          ? 'text-amber-400'
                          : 'text-text-secondary'
                  }`}
                >
                  {line.text}
                </pre>
              ))}

              {/* Prompt */}
              <div className="flex items-center gap-2 text-text-primary">
                <span className="shrink-0 text-accent">antxon@edge:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoCapitalize="off"
                  autoComplete="off"
                  spellCheck={false}
                  aria-label="Entrada de comandos de terminal"
                  className="w-full bg-transparent text-text-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Pie informativo */}
            <div className="flex items-center justify-between border-t border-border-subtle bg-bg-surface/60 px-4 py-2 font-mono text-[10px] text-text-muted">
              <span>Tab autocompleta · ↑↓ historial</span>
              <span>Tecla ` o Esc para cerrar</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
