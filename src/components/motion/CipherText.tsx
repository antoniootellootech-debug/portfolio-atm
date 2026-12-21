import { useCallback, useEffect, useRef, useState } from 'react';

interface CipherTextProps {
  text: string;
  className?: string;
  /** Alfabeto de caracteres de cifrado/desencriptado */
  charset?: string;
  /** Duración aproximada por carácter en iteraciones */
  speedMs?: number;
  /** Ejecutar automáticamente al montar */
  playOnMount?: boolean;
  /** Ejecutar de nuevo al hacer hover */
  playOnHover?: boolean;
  /** Retardo inicial en ms */
  delayMs?: number;
  /** Si es false (ej. FX Lite o reduced-motion), muestra el texto sin scramble */
  enabled?: boolean;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}

const DEFAULT_CHARSET = '01ABCDEF#$_/[]*';

/**
 * Efecto de desencriptado carácter a carácter.
 * Respeta `enabled={false}` (FX Lite o prefers-reduced-motion) devolviendo el texto intacto.
 */
export function CipherText({
  text,
  className = '',
  charset = DEFAULT_CHARSET,
  speedMs = 26,
  playOnMount = true,
  playOnHover = true,
  delayMs = 0,
  enabled = true,
  as: Tag = 'span',
}: CipherTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);
  const delayRef = useRef<number | null>(null);
  const runningRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
    runningRef.current = false;
  }, []);

  const trigger = useCallback(() => {
    if (!enabled) {
      setDisplay(text);
      return;
    }
    if (runningRef.current) return;
    clearTimers();
    runningRef.current = true;

    let iteration = 0;
    const step = Math.max(0.35, text.length / 26);

    timerRef.current = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration) return char;
          const randIndex = Math.floor(Math.random() * charset.length);
          return charset[randIndex] ?? char;
        })
        .join('');

      setDisplay(next);
      iteration += step;

      if (iteration >= text.length) {
        setDisplay(text);
        clearTimers();
      }
    }, speedMs);
  }, [charset, clearTimers, enabled, speedMs, text]);

  useEffect(() => {
    if (!enabled) {
      clearTimers();
      setDisplay(text);
      return;
    }
    if (!playOnMount) {
      setDisplay(text);
      return;
    }
    delayRef.current = window.setTimeout(() => {
      trigger();
    }, delayMs);

    return clearTimers;
  }, [clearTimers, delayMs, enabled, playOnMount, text, trigger]);

  return (
    <Tag
      className={className}
      onMouseEnter={playOnHover ? trigger : undefined}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
