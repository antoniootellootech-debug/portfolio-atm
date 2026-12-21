import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FolderGit2,
  Palette,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO, type ProjectItem } from '@/data/portfolio';
import { ACCENT_OPTIONS, type AccentId, type FxMode } from '@/utils/motion';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onOpenTerminal: () => void;
  onSetAccent: (accent: AccentId) => void;
  onToggleFx: () => void;
  fxMode: FxMode;
}

interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onCopyEmail,
  onOpenTerminal,
  onSetAccent,
  onToggleFx,
  fxMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands = useMemo<PaletteCommand[]>(() => {
    const navItems: PaletteCommand[] = PORTFOLIO.nav.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Secciones',
      label: `Ir a ${item.label}`,
      hint: `#${item.id}`,
      icon: <ArrowRight className="h-3.5 w-3.5" />,
      run: () => onNavigate(item.id),
    }));

    const projectItems: PaletteCommand[] = PORTFOLIO.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Proyectos',
      label: p.title,
      hint: p.code,
      icon: <FolderGit2 className="h-3.5 w-3.5" />,
      run: () => onSelectProject(p),
    }));

    const actions: PaletteCommand[] = [
      {
        id: 'act-copy-email',
        group: 'Acciones',
        label: 'Copiar correo electrónico',
        hint: PORTFOLIO.identity.email,
        icon: <Copy className="h-3.5 w-3.5" />,
        run: onCopyEmail,
      },
      {
        id: 'act-terminal',
        group: 'Acciones',
        label: 'Abrir terminal interactiva',
        hint: 'Tecla `',
        icon: <Terminal className="h-3.5 w-3.5" />,
        run: onOpenTerminal,
      },
      {
        id: 'act-fx',
        group: 'Acciones',
        label: `Cambiar efectos visuales a ${fxMode === 'full' ? 'Lite' : 'Full'}`,
        hint: `actual: ${fxMode}`,
        icon: <Sparkles className="h-3.5 w-3.5" />,
        run: onToggleFx,
      },
      ...ACCENT_OPTIONS.map((opt) => ({
        id: `accent-${opt.id}`,
        group: 'Paleta de acento',
        label: `Acento: ${opt.label}`,
        hint: opt.hex,
        icon: <Palette className="h-3.5 w-3.5" />,
        run: () => onSetAccent(opt.id),
      })),
      {
        id: 'ext-github',
        group: 'Enlaces',
        label: 'Abrir GitHub',
        icon: <ExternalLink className="h-3.5 w-3.5" />,
        run: () => window.open(PORTFOLIO.identity.social.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-linkedin',
        group: 'Enlaces',
        label: 'Abrir LinkedIn',
        icon: <ExternalLink className="h-3.5 w-3.5" />,
        run: () =>
          window.open(PORTFOLIO.identity.social.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...actions, ...navItems, ...projectItems];
  }, [fxMode, onCopyEmail, onNavigate, onOpenTerminal, onSelectProject, onSetAccent, onToggleFx]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        (cmd.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIdx((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIdx((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (event.key === 'Enter' && filtered[activeIdx]) {
      event.preventDefault();
      filtered[activeIdx].run();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[var(--z-palette)] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Paleta de comandos"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-panel border border-border-strong bg-bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
              <Search className="h-4 w-4 text-accent" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar sección, proyecto o acción..."
                className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <kbd className="rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-text-muted">
                  Sin resultados para “{query}”.
                </p>
              ) : (
                filtered.map((cmd, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        cmd.run();
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-control px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? 'bg-accent/15 text-text-primary'
                          : 'text-text-secondary hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate text-sm">
                        <span className={selected ? 'text-accent' : 'text-text-muted'}>
                          {cmd.icon}
                        </span>
                        <span className="truncate">{cmd.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10.5px] text-text-muted">
                        {cmd.hint ?? cmd.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle bg-bg-primary/50 px-4 py-2 font-mono text-[10px] text-text-muted">
              <span>↑↓ navegar · Enter ejecutar</span>
              <span>Esc cerrar</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
