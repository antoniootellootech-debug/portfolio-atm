import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO, type ProjectItem } from '@/data/portfolio';
import { type AccentId, type FxMode } from '@/utils/motion';
import { BandDissolve } from '@/components/motion/BandDissolve';
import { BootSequence } from '@/components/motion/BootSequence';
import { ScrollWordReveal } from '@/components/motion/ScrollWordReveal';
import { SystemTreeSvg } from '@/components/motion/SystemTreeSvg';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { Navbar } from '@/components/interactive/Navbar';
import { CommandPalette } from '@/components/interactive/CommandPalette';
import { TerminalOverlay } from '@/components/interactive/TerminalOverlay';
import { ProjectDrawer } from '@/components/interactive/ProjectDrawer';
import { ProjectsLab } from '@/components/interactive/ProjectsLab';
import { HeroSection } from '@/components/sections/HeroSection';
import { BentoSection } from '@/components/sections/BentoSection';
import { MethodologySection } from '@/components/sections/MethodologySection';
import { StackSection } from '@/components/sections/StackSection';
import { TimelineSection } from '@/components/sections/TimelineSection';
import { ContactSection } from '@/components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

/**
 * Orquestador principal de la aplicación en el cliente.
 * Centraliza:
 * - Sincronización exacta Lenis ↔ GSAP ScrollTrigger.
 * - Estado de acento (`cian | verde | ambar`) y modo FX (`full | lite`).
 * - Atajos globales (`Ctrl+K` / `⌘K` y tecla `` ` `` para la Terminal).
 * - Bloqueo de scroll cuando Drawer, CommandPalette o Terminal están abiertos.
 */
export function PortfolioApp() {
  const [accent, setAccent] = useState<AccentId>('verde');
  const [fxMode, setFxMode] = useState<FxMode>('full');
  const [activeSection, setActiveSection] = useState('inicio');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollVelocityRef = useRef(0);
  const fxFull = fxMode === 'full';

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  // Leer preferencias guardadas al montar (motion completo por defecto)
  useEffect(() => {
    const savedAccent = window.localStorage.getItem('atm_accent') as AccentId | null;
    if (
      savedAccent === 'naranja' ||
      savedAccent === 'cian' ||
      savedAccent === 'verde' ||
      savedAccent === 'ambar'
    ) {
      setAccent(savedAccent);
    }

    const savedFx = window.localStorage.getItem('atm_fx') as FxMode | null;
    if (savedFx === 'full' || savedFx === 'lite') {
      setFxMode(savedFx);
    }
  }, []);

  // Aplicar atributos `data-accent` y `data-fx` en <html>
  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      window.localStorage.setItem('atm_accent', accent);
    } catch {
      // Sin almacenamiento persistente
    }
  }, [accent]);

  useEffect(() => {
    document.documentElement.dataset.fx = fxFull ? 'full' : 'lite';
    try {
      window.localStorage.setItem('atm_fx', fxMode);
    } catch {
      // Sin almacenamiento persistente
    }
  }, [fxFull, fxMode]);

  // Inicializar Lenis y sincronizarlo con el ticker de GSAP ScrollTrigger
  useEffect(() => {
    if (!fxFull) {
      scrollVelocityRef.current = 0;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    // Actualiza ScrollTrigger y guarda la velocidad instantánea para VelocityMarquee
    lenis.on('scroll', (instance: Lenis) => {
      scrollVelocityRef.current = instance.velocity * 18;
      ScrollTrigger.update();
    });

    // El ticker de GSAP dirige el raf de Lenis en un único bucle sincronizado
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      scrollVelocityRef.current = 0;
    };
  }, [fxFull]);

  // Bloquear scroll de fondo cuando hay overlay abierto (sin bloquear el scroll interno táctil en móvil)
  useEffect(() => {
    const anyOverlay = paletteOpen || terminalOpen || selectedProject !== null;
    if (anyOverlay) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [paletteOpen, selectedProject, terminalOpen]);

  // Seguimiento de sección activa en la navbar mediante IntersectionObserver
  useEffect(() => {
    const ids = ['inicio', ...PORTFOLIO.nav.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.05 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Atajos globales de teclado: Ctrl+K / ⌘K y backtick (`) para Terminal
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (event.key === '`' && !isEditable && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.identity.email);
      setEmailCopied(true);
      showToast(`Correo copiado: ${PORTFOLIO.identity.email}`);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      showToast(`No se pudo copiar. Email: ${PORTFOLIO.identity.email}`);
    }
  }, [showToast]);

  const handleToggleFx = useCallback(() => {
    setFxMode((prev) => {
      const next = prev === 'full' ? 'lite' : 'full';
      showToast(`Modo visual: FX ${next === 'full' ? 'Full' : 'Lite'}`);
      return next;
    });
  }, [showToast]);

  const handleSetAccent = useCallback(
    (next: AccentId) => {
      setAccent(next);
      showToast(`Acento actualizado: ${next}`);
    },
    [showToast],
  );

  const handleSelectAdjacentProject = useCallback(
    (delta: number) => {
      if (!selectedProject) return;
      const idx = PORTFOLIO.projects.findIndex((p) => p.id === selectedProject.id);
      if (idx === -1) return;
      const nextIdx = (idx + delta + PORTFOLIO.projects.length) % PORTFOLIO.projects.length;
      setSelectedProject(PORTFOLIO.projects[nextIdx] ?? null);
    },
    [selectedProject],
  );

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor enabled={fxFull} />
      <BootSequence enabled={fxFull} />

      <Navbar
        activeSection={activeSection}
        accent={accent}
        onSetAccent={handleSetAccent}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className="relative z-[var(--z-content)]">
        <HeroSection
          accent={accent}
          fxFull={fxFull}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onNavigate={handleNavigate}
        />

        <ScrollWordReveal
          quote={PORTFOLIO.identity.manifesto.quote}
          author={PORTFOLIO.identity.manifesto.author}
          eyebrow="00 / Manifiesto"
          fxFull={fxFull}
        />

        <BandDissolve direction="paper-to-dark" label="SOFTWARE WEBS EMBUDOS AUTOMATIZACION N8N IA LOCAL SISTEMAS" />

        <BentoSection fxFull={fxFull} />

        <SystemTreeSvg />

        <BandDissolve direction="dark-to-paper" label="LAB-01 RADAR HTTPS OBSIDIAN PROSPECTOR N8N ALECTA SHOWDOWN" />

        <ProjectsLab fxFull={fxFull} onSelectProject={setSelectedProject} />

        <BandDissolve direction="paper-to-dark" label="OBSERVACIÓN AISLAMIENTO VERIFICACIÓN DOCUMENTACIÓN AUDITABLE" />

        <MethodologySection fxFull={fxFull} />

        <BandDissolve direction="dark-to-paper" label="LINUX WSL DOCKER RACKS ELECTRÓNICA PYTHON TYPESCRIPT ENS" />

        <StackSection scrollVelocityRef={scrollVelocityRef} fxFull={fxFull} />

        <BandDissolve direction="paper-to-dark" label="QMA ALFA-BILBAO AIMA-SEVILLA AND&OR CIBERNIVEL-3 COMPTIA" />

        <TimelineSection fxFull={fxFull} />

        <BandDissolve direction="dark-to-paper" label="CONTACTO GRANADA REMOTO STATIC-EDGE 0-EUR CLOUDFLARE" />

        <ContactSection
          fxFull={fxFull}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleSelectAdjacentProject(-1)}
        onNext={() => handleSelectAdjacentProject(1)}
        fxFull={fxFull}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
        onOpenTerminal={() => setTerminalOpen(true)}
        onSetAccent={handleSetAccent}
        onToggleFx={handleToggleFx}
        fxMode={fxFull ? 'full' : 'lite'}
      />

      <TerminalOverlay
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSetAccent={handleSetAccent}
        onSetFx={setFxMode}
        accent={accent}
        fxMode={fxFull ? 'full' : 'lite'}
      />

      {/* Toast discreto */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[var(--z-terminal)] rounded-control border border-accent/40 bg-bg-elevated/95 px-4 py-2.5 font-mono text-xs text-text-primary shadow-panel backdrop-blur-md"
        >
          {toast}
        </div>
      ) : null}
    </>
  );
}
