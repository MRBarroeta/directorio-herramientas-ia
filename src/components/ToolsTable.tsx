import React from 'react';
import { ArrowUpDownIcon, ArrowUpIcon, ArrowDownIcon, ExternalLinkIcon, StarIcon } from 'lucide-react';
import { AITool } from '../types/tool';
import { pricingLabels, pricingStyles } from '../utils/pricing';

export type SortKey = 'name' | 'price' | 'rating';
export type SortDirection = 'asc' | 'desc';

interface ToolsTableProps {
  tools: AITool[];
  sortKey: SortKey;
  sortDirection: SortDirection;
  onSort: (key: SortKey) => void;
}

function SortButton({
  label,
  columnKey,
  sortKey,
  sortDirection,
  onSort,
  align = 'left'







}: {label: string;columnKey: SortKey;sortKey: SortKey;sortDirection: SortDirection;onSort: (key: SortKey) => void;align?: 'left' | 'right';}) {
  const isActive = sortKey === columnKey;
  const Icon = !isActive ? ArrowUpDownIcon : sortDirection === 'asc' ? ArrowUpIcon : ArrowDownIcon;
  return (
    <button
      type="button"
      onClick={() => onSort(columnKey)}
      className={`group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
      isActive ? 'text-brand-teal' : 'text-white/70 hover:text-white'} ${
      align === 'right' ? 'flex-row-reverse' : ''}`}>
      
      {label}
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
    </button>);

}

function PricingBadge({ tool }: {tool: AITool;}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${
      pricingStyles[tool.pricingModel]}`
      }>
      
      {pricingLabels[tool.pricingModel]}
    </span>);

}

export function ToolsTable({ tools, sortKey, sortDirection, onSort }: ToolsTableProps) {
  return (
    <>
      {/* Tabla — pantallas medianas y grandes */}
      <div className="hidden overflow-hidden rounded-xl border border-brand-navy/15 bg-white md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Directorio de herramientas de IA con descripción y precio
          </caption>
          <thead className="bg-brand-navy">
            <tr>
              <th scope="col" className="px-5 py-3">
                <SortButton
                  label="Herramienta"
                  columnKey="name"
                  sortKey={sortKey}
                  sortDirection={sortDirection}
                  onSort={onSort} />
                
              </th>
              <th
                scope="col"
                className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-white/70">
                
                Descripción
              </th>
              <th scope="col" className="px-5 py-3">
                <SortButton
                  label="Valoración"
                  columnKey="rating"
                  sortKey={sortKey}
                  sortDirection={sortDirection}
                  onSort={onSort} />
                
              </th>
              <th scope="col" className="px-5 py-3 text-right">
                <SortButton
                  label="Precio"
                  columnKey="price"
                  sortKey={sortKey}
                  sortDirection={sortDirection}
                  onSort={onSort}
                  align="right" />
                
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-navy/10">
            {tools.map((tool) =>
            <tr key={tool.id} className="align-top transition-colors hover:bg-brand-teal-soft/50">
                <th scope="row" className="w-56 px-5 py-4 text-left font-normal">
                  <a
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy decoration-brand-teal decoration-2 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal">
                  
                    {tool.name}
                    <ExternalLinkIcon className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
                  </a>
                  <span className="mt-1 block text-xs text-brand-navy/60">{tool.category}</span>
                </th>
                <td className="max-w-md px-5 py-4 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <span className="inline-flex items-center gap-1 text-sm text-brand-navy">
                    <StarIcon
                    className="h-3.5 w-3.5 fill-brand-teal text-brand-teal"
                    aria-hidden="true" />
                  
                    {tool.rating.toFixed(1)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-right">
                  <span className="block text-sm font-semibold text-brand-navy">
                    {tool.priceLabel}
                  </span>
                  <span className="mt-1 inline-block">
                    <PricingBadge tool={tool} />
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Tarjetas — móvil */}
      <ul className="space-y-3 md:hidden">
        {tools.map((tool) =>
        <li
          key={tool.id}
          className="rounded-xl border border-brand-navy/15 bg-white p-4 border-l-4 border-l-brand-teal">
          
            <div className="flex items-start justify-between gap-3">
              <div>
                <a
                href={tool.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy underline-offset-4 hover:underline">
                
                  {tool.name}
                  <ExternalLinkIcon className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
                </a>
                <span className="mt-0.5 block text-xs text-brand-navy/60">{tool.category}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm text-brand-navy">
                <StarIcon
                className="h-3.5 w-3.5 fill-brand-teal text-brand-teal"
                aria-hidden="true" />
              
                {tool.rating.toFixed(1)}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{tool.description}</p>
            <div className="mt-3 flex items-center justify-between border-t border-brand-navy/10 pt-3">
              <PricingBadge tool={tool} />
              <span className="text-sm font-semibold text-brand-navy">{tool.priceLabel}</span>
            </div>
          </li>
        )}
      </ul>
    </>);

}