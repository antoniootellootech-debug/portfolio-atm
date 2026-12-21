/**
 * Utilidades matemáticas y de entorno para el motor de movimiento.
 * Centraliza lerp, clamp y detección de hardware/preferencias de usuario.
 */

/**
 * Interpolación lineal (lerp): aproxima `current` hacia `target` en proporción `factor`.
 * Fórmula: current + (target - current) * factor.
 * Valores típicos de `factor` a 60 fps: 0.08 (muy suave) a 0.22 (reactivo).
 */
export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

/** Acota un número dentro del rango cerrado [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Detecta si el sistema operativo o navegador solicita movimiento reducido. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Detecta puntero de precisión con soporte real de hover (escritorio). */
export function hasFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export type AccentId = 'naranja' | 'cian' | 'verde' | 'ambar';
export type FxMode = 'full' | 'lite';

export const ACCENT_OPTIONS: ReadonlyArray<{
  id: AccentId;
  label: string;
  hex: string;
}> = [
  { id: 'naranja', label: 'Naranja', hex: '#FF7A00' },
  { id: 'cian', label: 'Cian', hex: '#22D3EE' },
  { id: 'verde', label: 'Verde', hex: '#10B981' },
  { id: 'ambar', label: 'Ámbar', hex: '#F59E0B' },
];
