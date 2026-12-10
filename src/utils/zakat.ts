export const DEFAULT_GOLD_PRICE_PER_GRAM = 1_500_000;
export const NISAB_GOLD_GRAMS = 85;
export const ZAKAT_RATE = 0.025;

export interface ZakatResult {
  netAmount: number;
  nisabThreshold: number;
  isWajib: boolean;
  zakatAmount: number;
}

export function calculateZakatPenghasilan(
  monthlySalary: number,
  additionalIncome: number,
  monthlyExpenses: number,
  goldPricePerGram: number = DEFAULT_GOLD_PRICE_PER_GRAM
): ZakatResult {
  const netAmount = Math.max(0, monthlySalary + additionalIncome - monthlyExpenses);
  const nisabThreshold = (NISAB_GOLD_GRAMS * goldPricePerGram) / 12;
  const isWajib = netAmount >= nisabThreshold && netAmount > 0;
  const zakatAmount = isWajib ? Math.round(netAmount * ZAKAT_RATE) : 0;

  return {
    netAmount,
    nisabThreshold: Math.round(nisabThreshold),
    isWajib,
    zakatAmount,
  };
}

export function calculateZakatMaal(
  savings: number,
  deposits: number,
  goldValue: number,
  debtDue: number,
  goldPricePerGram: number = DEFAULT_GOLD_PRICE_PER_GRAM
): ZakatResult {
  const netAmount = Math.max(0, savings + deposits + goldValue - debtDue);
  const nisabThreshold = NISAB_GOLD_GRAMS * goldPricePerGram;
  const isWajib = netAmount >= nisabThreshold && netAmount > 0;
  const zakatAmount = isWajib ? Math.round(netAmount * ZAKAT_RATE) : 0;

  return {
    netAmount,
    nisabThreshold: Math.round(nisabThreshold),
    isWajib,
    zakatAmount,
  };
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
