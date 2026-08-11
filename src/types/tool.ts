export type PricingModel = 'gratis' | 'freemium' | 'pago' | 'personalizado';

export interface AITool {
  id: string;
  name: string;
  category: string;
  description: string;
  pricingModel: PricingModel;
  /** Precio mensual de entrada en USD. 0 = gratis, null = a consultar */
  priceFrom: number | null;
  priceLabel: string;
  url: string;
  rating: number;
}