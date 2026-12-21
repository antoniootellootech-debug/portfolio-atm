import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollWordRevealProps {
  quote: string;
  author: string;
  eyebrow?: string;
  fxFull: boolean;
}

/**
 * Revelación palabra a palabra ligada al scroll (`opacity: 0.25 -> 1.0`),
 * inspirada en bluesqx.com. Cero saltos de layout, totalmente GPU-friendly.
 */
export function ScrollWordReveal({
  quote,
  author,
  eyebrow = 'MANIFIESTO',
  fxFull,
}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const words = quote.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !fxFull) return;

    const wordEls = el.querySelectorAll<HTMLSpanElement>('[data-word]');
    if (wordEls.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.22 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.14,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [fxFull, quote]);

  return (
    <section
      ref={containerRef}
      className="relative bg-paper py-20 text-paper-ink md:py-28 border-y border-paper-border"
    >
      <div className="shell-container">
        <div className="mx-auto max-w-4xl">
          <div className="section-eyebrow-paper mb-6">
            <span>{eyebrow}</span>
          </div>

          <blockquote className="font-display text-[clamp(1.85rem,4.4vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-paper-ink">
            <span>«</span>
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-word
                className="inline-block mr-[0.26em]"
                style={fxFull ? { opacity: 0.22 } : { opacity: 1 }}
              >
                {word}
              </span>
            ))}
            <span>»</span>
          </blockquote>

          <div className="mt-7 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-ink-muted">
            <span className="h-[1px] w-8 bg-accent" aria-hidden="true" />
            <span>{author}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
