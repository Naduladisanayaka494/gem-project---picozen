import currency from 'currency.js';

export function formatCurrency(value: number) {
    return currency(value, {precision: 0, symbol: "Rs. "}).format();
}
