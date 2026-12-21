import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BootSequenceProps {
  enabled: boolean;
  onComplete?: () => void;
}

const SESSION_KEY = 'atm_boot_seen_v1';

const BOOT_LOGS = [
  'init.static_runtime [0 EUR / edge-ready]',
  'verify.csp_headers  [ok]',
  'load.portfolio_data [src/data/portfolio.ts]',
  'mount.motion_engine [lenis + gsap + canvas]',
];

/**
 * Secuencia de arranque minimalista (~0.95 s).
 * Se ejecuta una sola vez por sesión (`sessionStorage`) y permite saltar con clic o `Esc`.
 */
export function BootSequence({ enabled, onComplete }: BootSequenceProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) {
      onComplete?.();
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        onComplete?.();
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Si sessionStorage está bloqueado, no impedimos la carga
      onComplete?.();
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 920;
    let rafId: number | null = null;
    let finishTimeout: number | null = null;

    const finish = () => {
      setProgress(100);
      setVisible(false);
      onComplete?.();
    };

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      // Curva easeOutCubic para un conteo de progreso orgánico
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        finishTimeout = window.setTimeout(finish, 90);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        if (finishTimeout !== null) window.clearTimeout(finishTimeout);
        finish();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (finishTimeout !== null) window.clearTimeout(finishTimeout);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [enabled, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-label="Inicialización del sistema"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleSkip}
          className="fixed inset-0 z-[var(--z-boot)] flex flex-col justify-between bg-[#060608] p-6 md:p-12 cursor-pointer"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
            <span>ATM // SYSTEM CHECK</span>
            <span>ESC o clic para saltar</span>
          </div>

          <div className="mx-auto w-full max-w-md space-y-5">
            <div className="flex items-baseline justify-between font-mono">
              <span className="text-xs uppercase tracking-[0.18em] text-accent">
                boot.sequence
              </span>
              <span className="text-2xl font-medium tabular-nums text-text-primary">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full origin-left bg-accent transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <ul className="space-y-1.5 font-mono text-[11px] text-text-secondary">
              {BOOT_LOGS.map((line, index) => {
                const threshold = (index + 1) * 24;
                const active = progress >= threshold;
                return (
                  <li
                    key={line}
                    className={`flex items-center gap-2 transition-opacity duration-150 ${
                      active ? 'opacity-100' : 'opacity-25'
                    }`}
                  >
                    <span className="text-accent">{active ? '›' : '·'}</span>
                    <span>{line}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            output: static · telemetry: disabled · zero external tracking
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
