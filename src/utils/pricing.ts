import { PricingModel } from '../types/tool';

export const pricingLabels: Record<PricingModel, string> = {
  gratis: 'Gratis',
  freemium: 'Freemium',
  pago: 'De pago',
  personalizado: 'Personalizado'
};

export const pricingStyles: Record<PricingModel, string> = {
  gratis: 'bg-brand-teal-soft text-brand-teal-dark ring-brand-teal/40',
  freemium: 'bg-brand-navy-soft text-brand-navy ring-brand-navy/20',
  pago: 'bg-white text-brand-navy ring-brand-navy/30',
  personalizado: 'bg-slate-100 text-slate-600 ring-slate-200'
};

/** Valor usado para ordenar; los precios "a consultar" van al final. */
export function priceSortValue(priceFrom: number | null): number {
  return priceFrom === null ? Number.MAX_SAFE_INTEGER : priceFrom;
}