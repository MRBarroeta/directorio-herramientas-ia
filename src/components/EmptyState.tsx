import React from 'react';
import { SearchXIcon } from 'lucide-react';

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-brand-navy/25 bg-white px-6 py-16 text-center">
      <SearchXIcon className="mx-auto h-8 w-8 text-brand-teal" aria-hidden="true" />
      <h2 className="mt-4 text-base font-semibold text-brand-navy">
        No encontramos herramientas
      </h2>
      <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
        Prueba con otro término de búsqueda o quita algunos filtros para ver más resultados.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-lg bg-brand-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal">
        
        Limpiar filtros
      </button>
    </div>);

}