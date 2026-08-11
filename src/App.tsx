import React, { useMemo, useState } from 'react';
import { SparklesIcon } from 'lucide-react';
import { tools as allTools, categories } from './data/tools';
import { PricingModel } from './types/tool';
import { priceSortValue } from './utils/pricing';
import { FilterBar } from './components/FilterBar';
import { ToolsTable, SortKey, SortDirection } from './components/ToolsTable';
import { EmptyState } from './components/EmptyState';

export function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [activePricing, setActivePricing] = useState<PricingModel | 'todos'>('todos');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const visibleTools = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = allTools.filter((tool) => {
      const matchesQuery =
      !normalized ||
      tool.name.toLowerCase().includes(normalized) ||
      tool.description.toLowerCase().includes(normalized) ||
      tool.category.toLowerCase().includes(normalized);
      const matchesCategory = activeCategory === 'Todas' || tool.category === activeCategory;
      const matchesPricing = activePricing === 'todos' || tool.pricingModel === activePricing;
      return matchesQuery && matchesCategory && matchesPricing;
    });

    const factor = sortDirection === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      if (sortKey === 'name') return a.name.localeCompare(b.name, 'es') * factor;
      if (sortKey === 'rating') return (a.rating - b.rating) * factor;
      return (priceSortValue(a.priceFrom) - priceSortValue(b.priceFrom)) * factor;
    });
  }, [query, activeCategory, activePricing, sortKey, sortDirection]);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDirection((prev) => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection(key === 'name' ? 'asc' : 'desc');
    }
  }

  function resetFilters() {
    setQuery('');
    setActiveCategory('Todas');
    setActivePricing('todos');
  }

  const freeCount = allTools.filter((t) => t.priceFrom === 0).length;

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900">
      <header className="border-b-4 border-brand-teal bg-brand-navy">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-3 py-1 text-xs font-semibold text-brand-navy">
            <SparklesIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Actualizado en agosto de 2026
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Directorio de herramientas de IA
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75">
            <span className="font-semibold text-brand-teal">{allTools.length} herramientas</span>{' '}
            seleccionadas y comparadas, con lo que hace cada una y cuánto cuesta empezar.{' '}
            {freeCount} tienen un plan totalmente gratuito.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activePricing={activePricing}
          onPricingChange={setActivePricing} />
        

        <p className="mt-6 text-sm text-brand-navy/70" role="status" aria-live="polite">
          <span className="font-semibold text-brand-navy">{visibleTools.length}</span>{' '}
          {visibleTools.length === 1 ? 'herramienta' : 'herramientas'} en el directorio
        </p>

        <div className="mt-3">
          {visibleTools.length > 0 ?
          <ToolsTable
            tools={visibleTools}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={handleSort} /> :


          <EmptyState onReset={resetFilters} />
          }
        </div>
      </main>

      <footer className="border-t border-brand-navy/15 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-brand-navy/70 sm:px-6 lg:px-8">
          Los precios son orientativos y corresponden al plan de entrada de pago mensual. Consulta
          el sitio de cada herramienta para ver las condiciones vigentes.
        </div>
      </footer>
    </div>);

}