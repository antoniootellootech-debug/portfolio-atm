interface BandDissolveProps {
  /** Dirección de la transición de color */
  direction: 'paper-to-dark' | 'dark-to-paper';
  /** Palabras técnicas que se fragmentan en el borde */
  label?: string;
}

const PIXEL_ROWS = [
  [0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0],
  [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1],
];

/**
 * Transición editorial inspirada en contentarchitecture.dev:
 * disuelve el límite entre papel cálido (#F2F0EA) y carbón mate (#141414)
 * usando bloques pixelados y fragmentos tipográficos monospace.
 */
export function BandDissolve({ direction, label }: BandDissolveProps) {
  const fromBg = direction === 'paper-to-dark' ? 'bg-paper' : 'bg-charcoal';
  const blockColor = direction === 'paper-to-dark' ? 'bg-charcoal' : 'bg-paper';
  const inkColor =
    direction === 'paper-to-dark' ? 'text-paper-ink/25' : 'text-charcoal-ink/20';

  const words = (
    label ?? 'ENS · HARDENING · LINUX · RACKS · LOCAL-AI · DOCKER · PYTHON · STATIC'
  ).split(' ');

  return (
    <div
      className={`relative w-full overflow-hidden select-none pointer-events-none ${fromBg}`}
      aria-hidden="true"
    >
      {/* Fragmentos monospace flotando sobre la costura */}
      <div className={`flex justify-between px-4 py-1.5 font-mono text-[9.5px] tracking-[0.22em] uppercase ${inkColor}`}>
        {words.slice(0, 7).map((w, i) => (
          <span key={`${w}-${i}`} className={i > 3 ? 'hidden sm:inline' : ''}>
            {w}
          </span>
        ))}
      </div>

      {/* Escalera de bloques pixelados */}
      <div className="flex flex-col">
        {PIXEL_ROWS.map((row, rIdx) => (
          <div
            key={rIdx}
            className="grid h-2.5 sm:h-3"
            style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}
          >
            {row.map((filled, cIdx) => (
              <div
                key={`${rIdx}-${cIdx}`}
                className={
                  filled
                    ? blockColor
                    : rIdx === 2 && (cIdx + rIdx) % 3 !== 0
                      ? blockColor
                      : ''
                }
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
