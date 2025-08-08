export function convertCurrency(amount: number, rate: number): number {
  return amount * rate;
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}