import { useState } from 'react';
import { Menu, Search, Terminal, X } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { ACCENT_OPTIONS, type AccentId } from '@/utils/motion';
import {
  AnimatedDockIcon,
  type DockIconKind,
  useSequentialDockPulse,
} from '@/components/motion/AnimatedDockIcons';

interface NavbarProps {
  activeSection: string;
  accent: AccentId;
  onSetAccent: (accent: AccentId) => void;
  onOpenPalette: () => void;
  onOpenTerminal: () => void;
  onNavigate: (id: string) => void;
}

/**
 * Dock flotante centrado:
 * - Selector de color de acento integrado junto a `ATM` (clic directo en el punto o los colores).
 * - Iconos animados secuenciales estilo recent.design/i/xs79tjt-icon-animations visibles
 *   también en anchos medios (no solo >= 1024px) para que el movimiento se aprecie siempre.
 */
export function Navbar({
  activeSection,
  accent,
  onSetAccent,
  onOpenPalette,
  onOpenTerminal,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const pulseIdx = useSequentialDockPulse(PORTFOLIO.nav.length);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-[var(--z-nav)] flex flex-col items-center px-3">
      <nav
        aria-label="Navegación principal"
        className="pointer-events-auto dock-mesh flex items-center gap-1.5 rounded-[10px] border border-white/15 px-2.5 py-2 shadow-dock backdrop-blur-md"
      >
        {/* Marca ATM + selector de acento desplegable en el mismo botón */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => setPaletteMenuOpen((prev) => !prev)}
            title="Cambiar color de acento"
            aria-label="Cambiar color de acento"
            className="inline-flex items-center gap-2 rounded-[6px] bg-white/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-charcoal-ink transition-colors hover:bg-white/18"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" aria-hidden="true" />
            <span>{PORTFOLIO.identity.initials}</span>
          </button>

          {paletteMenuOpen ? (
            <div className="absolute left-0 top-full mt-2 flex items-center gap-2 rounded-[8px] border border-white/20 bg-charcoal p-2 shadow-dock">
              {ACCENT_OPTIONS.map((opt) => {
                const selected = accent === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onSetAccent(opt.id);
                      setPaletteMenuOpen(false);
                    }}
                    title={`Acento: ${opt.label}`}
                    aria-label={`Cambiar acento a ${opt.label}`}
                    className={`h-5 w-5 rounded-full transition-transform hover:scale-115 ${
                      selected ? 'ring-2 ring-white ring-offset-2 ring-offset-charcoal' : ''
                    }`}
                    style={{ backgroundColor: opt.hex }}
                  />
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Enlaces con iconos animados secuenciales (iconos siempre visibles desde sm, texto desde xl) */}
        <ul className="hidden sm:flex items-center gap-0.5 px-1">
          {PORTFOLIO.nav.map((item, idx) => {
            const isActive = activeSection === item.id;
            const iconLit = isActive || hoveredIdx === idx || pulseIdx === idx;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleLink(item.id)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  title={item.label}
                  aria-label={item.label}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : iconLit
                        ? 'bg-white/8 text-white'
                        : 'text-charcoal-secondary hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <AnimatedDockIcon kind={item.id as DockIconKind} isActive={iconLit} />
                  <span className="hidden xl:inline">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <span className="hidden sm:block h-4 w-[1px] bg-white/15" aria-hidden="true" />

        {/* Acciones compactas */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Abrir paleta de comandos (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/10 bg-white/5 px-2 py-1.5 font-mono text-[10.5px] text-charcoal-ink transition-colors hover:border-accent/60 hover:text-white"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Abrir terminal interactiva"
            title="Terminal interactiva (tecla `)"
            className="inline-flex items-center gap-1 rounded-[6px] border border-white/10 bg-white/5 px-2 py-1.5 font-mono text-[10.5px] text-charcoal-secondary transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Terminal className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú móvil"
            className="inline-flex sm:hidden items-center justify-center rounded-[6px] border border-white/10 bg-white/5 p-1.5 text-charcoal-ink"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </nav>

      {/* Minibanner editorial acoplado bajo el dock */}
      <div className="pointer-events-auto mt-1.5 hidden sm:inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-[#F2F0EA] px-3.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#171717] shadow-md transition-transform duration-200 hover:scale-[1.03]">
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
        <span>Webs · Embudos · Software a medida · Automatización · Granada / Remoto</span>
      </div>

      {/* Menú móvil */}
      {mobileOpen ? (
        <div className="pointer-events-auto mt-2 w-full max-w-sm rounded-[10px] border border-white/15 bg-charcoal/95 p-3 shadow-dock backdrop-blur-md sm:hidden">
          <ul className="grid grid-cols-2 gap-1.5">
            {PORTFOLIO.nav.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className={`w-full rounded-[6px] border px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                    activeSection === item.id
                      ? 'border-accent/50 bg-accent/15 text-accent'
                      : 'border-white/10 bg-white/5 text-charcoal-ink'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
