import currency from 'currency.js';

export function formatShortCurrency(value: number, showSymbol?: boolean) {
    const showSym = showSymbol ?? true;

    if (value >= 1_000_000) {
        return (
            currency(value / 1_000_000, {
                precision: 1,
                symbol: showSym ? 'Rs. ' : ''
            }).format() + 'M'
        );
    } else if (value >= 1_000) {
        return (
            currency(value / 1_000, {
                precision: 1,
                symbol: showSym ? 'Rs. ' : ''
            }).format() + 'K'
        );
    } else {
        return currency(value, {
            precision: 0,
            symbol: showSym ? 'Rs. ' : ''
        }).format();
    }
}
