export type CurrencyCode =
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CAD'
  | 'PLN'
  | 'CHF'
  | 'NOK'
  | 'SEK'
  | 'MAD'
  | 'SAR'
  | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rate: number;
  position: 'prefix' | 'suffix';
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', label: 'USD ($)', rate: 1, position: 'prefix' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', rate: 0.92, position: 'prefix' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', rate: 0.79, position: 'prefix' },
  { code: 'CAD', symbol: 'CA$', label: 'CAD (CA$)', rate: 1.38, position: 'prefix' },
  { code: 'PLN', symbol: 'zł', label: 'PLN (zł)', rate: 4.05, position: 'suffix' },
  { code: 'CHF', symbol: 'CHF', label: 'CHF', rate: 0.88, position: 'suffix' },
  { code: 'NOK', symbol: 'kr', label: 'NOK (kr)', rate: 10.8, position: 'suffix' },
  { code: 'SEK', symbol: 'kr', label: 'SEK (kr)', rate: 10.6, position: 'suffix' },
  { code: 'MAD', symbol: 'DH', label: 'MAD (DH)', rate: 10.0, position: 'suffix' },
  { code: 'SAR', symbol: 'SAR', label: 'SAR', rate: 3.75, position: 'suffix' },
  { code: 'AED', symbol: 'AED', label: 'AED', rate: 3.67, position: 'suffix' },
];

export const CURRENCY_STORAGE_KEY = 'iptv_pro_currency';

export function getInitialCurrency(): CurrencyCode {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(
      CURRENCY_STORAGE_KEY
    ) as CurrencyCode | null;
    if (saved && SUPPORTED_CURRENCIES.some((c) => c.code === saved)) {
      return saved;
    }
  }
  return 'USD';
}

export function formatPrice(usdPrice: number, currency: CurrencyCode): string {
  const cfg =
    SUPPORTED_CURRENCIES.find((c) => c.code === currency) ??
    SUPPORTED_CURRENCIES[0];
  const converted = Math.round(usdPrice * cfg.rate);
  return cfg.position === 'prefix'
    ? `${cfg.symbol}${converted}`
    : `${converted} ${cfg.symbol}`;
}
