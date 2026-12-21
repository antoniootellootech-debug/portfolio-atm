import { useEffect, useState } from 'react';

interface BinaryMatrixRevealProps {
  fxFull?: boolean;
}

const BINARY_GRID = [
  '01000001 01010100 01001101 00100000 01010111 01000101 01000010 00100000 01000001 01010000 01010000',
  '01000001 01010101 01010100 01001111 01001101 01000001 01010100 01001001 01011010 01000001 01010010',
  '01001110 00111000 01001110 00100000 01010000 01011001 01010100 01001000 01001111 01001110 00100000',
  '01000100 01001111 01000011 01001011 01000101 01010010 00100000 01001100 01001001 01001110 01010101',
  '01011000 00100000 01010010 01000001 01000011 01001011 01010011 00100000 01000101 01001110 01010011',
  '01000111 01010010 01000001 01001110 01000001 01000100 01000001 00100000 01001001 01000001 00100000',
  '01000011 01010010 01000101 01000001 01010100 01001001 01010110 01000101 00100000 01001100 01000001',
];

const ASCII_ART = [
  '          ███╗   ████████╗███╗   ███╗          ',
  '         ████║   ╚══██╔══╝████╗ ████║          ',
  '        ██╔██║      ██║   ██╔████╔██║          ',
  '       ██████║      ██║   ██║╚██╔╝██║          ',
  '      ██╔══██║      ██║   ██║ ╚═╝ ██║          ',
  '      ╚═╝  ╚═╝      ╚═╝   ╚═╝     ╚═╝          ',
];

/**
 * Matriz binaria viva → gráfico ASCII `ATM`.
 * Siempre interactúa al pasar el cursor o hacer clic (no depende del modo Lite).
 */
export function BinaryMatrixReveal({ fxFull: _fxFull = true }: BinaryMatrixRevealProps) {
  const [resolved, setResolved] = useState(false);
  const [noiseRows, setNoiseRows] = useState(BINARY_GRID);

  // El stream binario cambia constantemente mientras está en vista binaria
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNoiseRows(
        BINARY_GRID.map((line) =>
          line
            .split('')
            .map((ch) => (ch === '0' || ch === '1' ? (Math.random() > 0.45 ? '1' : '0') : ch))
            .join(''),
        ),
      );
    }, resolved ? 280 : 95);

    return () => window.clearInterval(interval);
  }, [resolved]);

  return (
    <div
      onClick={() => setResolved((prev) => !prev)}
      onMouseEnter={() => setResolved(true)}
      onMouseLeave={() => setResolved(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setResolved((prev) => !prev);
        }
      }}
      data-cursor={resolved ? 'CIFRAR' : 'DECODIFICAR'}
      className="group relative overflow-hidden rounded-[10px] border border-white/15 bg-[#0e0e10] p-5 md:p-7 cursor-pointer select-none transition-all duration-300 hover:border-accent/60 hover:scale-[1.008]"
    >
      {/* Esquinas L-bracket */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-accent/80" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-accent/80" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-accent/80" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-accent/80" />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal-ink-muted">
        <span className="inline-flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full bg-accent ${resolved ? '' : 'animate-pulse'}`} />
          <span className={resolved ? 'text-accent' : 'text-charcoal-ink'}>
            {resolved ? 'DECODED // ATM-VISUAL' : 'LIVE STREAM // 01001101...'}
          </span>
        </span>
        <span className="text-charcoal-secondary">
          {resolved ? 'salir / click → binario vivo' : 'pasar ratón / click → revelar imagen'}
        </span>
      </div>

      <div className="relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-[6px] border border-white/10 bg-charcoal p-4">
        <pre
          className={`font-mono text-[9.5px] sm:text-[11px] leading-[1.68] tracking-[0.06em] transition-all duration-400 ${
            resolved
              ? 'opacity-12 scale-105 text-charcoal-ink-muted blur-[0.5px]'
              : 'opacity-90 scale-100 text-accent/85 blur-0'
          }`}
          aria-hidden="true"
        >
          {noiseRows.join('\n')}
        </pre>

        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 transition-all duration-400 ease-precision ${
            resolved ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <pre className="font-mono text-[9px] sm:text-[12px] leading-[1.15] text-charcoal-ink select-none">
            {ASCII_ART.join('\n')}
          </pre>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal-secondary">
            <span className="text-accent">SOFTWARE</span>
            <span>WEBS &amp; EMBUDOS</span>
            <span>AUTOMATIZACIÓN</span>
            <span>RESPALDO CIBER</span>
          </div>
        </div>
      </div>
    </div>
  );
}
