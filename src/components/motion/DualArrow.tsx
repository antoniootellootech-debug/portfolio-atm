import { ArrowUpRight } from 'lucide-react';

interface DualArrowProps {
  className?: string;
}

/**
 * Insignia de doble flecha diagonal inspirada en bluesqx.com:
 * al hacer hover en el grupo padre (`group`), una flecha sale en 45° y entra su gemela.
 */
export function DualArrow({ className = '' }: DualArrowProps) {
  return (
    <span
      className={`relative inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-[4px] ${className}`}
      aria-hidden="true"
    >
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-precision group-hover:translate-x-4 group-hover:-translate-y-4" />
      <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-precision group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}
