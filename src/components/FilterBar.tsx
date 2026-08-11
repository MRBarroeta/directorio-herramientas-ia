import React from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { PricingModel } from '../types/tool';
import { pricingLabels } from '../utils/pricing';

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  categories: string[];
  activeCategory: string;
  onCategoryChange: (value: string) => void;
  activePricing: PricingModel | 'todos';
  onPricingChange: (value: PricingModel | 'todos') => void;
}

const pricingOptions: (PricingModel | 'todos')[] = [
'todos',
'gratis',
'freemium',
'pago',
'personalizado'];


export function FilterBar({
  query,
  onQueryChange,
  categories,
  activeCategory,
  onCategoryChange,
  activePricing,
  onPricingChange
}: FilterBarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <SearchIcon
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-navy/50"
            aria-hidden="true" />
          
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar por nombre o descripción…"
            aria-label="Buscar herramientas"
            className="w-full rounded-lg border border-brand-navy/20 bg-white py-2.5 pl-9 pr-9 text-sm text-brand-navy placeholder:text-slate-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30" />
          
          {query &&
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Limpiar búsqueda"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-brand-navy/50 transition-colors hover:bg-brand-navy-soft hover:text-brand-navy">
            
              <XIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          }
        </div>

        <div className="sm:w-56">
          <label htmlFor="pricing" className="sr-only">
            Filtrar por modelo de precio
          </label>
          <select
            id="pricing"
            value={activePricing}
            onChange={(e) => onPricingChange(e.target.value as PricingModel | 'todos')}
            className="w-full rounded-lg border border-brand-navy/20 bg-white py-2.5 pl-3 pr-8 text-sm text-brand-navy focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30">
            
            {pricingOptions.map((option) =>
            <option key={option} value={option}>
                {option === 'todos' ? 'Todos los precios' : pricingLabels[option]}
              </option>
            )}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
        {['Todas', ...categories].map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
              isActive ?
              'bg-brand-navy text-white' :
              'bg-white text-brand-navy/70 ring-1 ring-brand-navy/15 hover:bg-brand-teal-soft hover:text-brand-navy'}`
              }>
              
              {category}
            </button>);

        })}
      </div>
    </div>);

}