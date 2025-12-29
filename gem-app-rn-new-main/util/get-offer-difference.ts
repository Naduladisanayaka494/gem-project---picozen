import { formatShortCurrency } from '@/util';

export function getOfferDifference(listedPrice: number, offeredPrice: number) {
    const diff = offeredPrice - listedPrice;

    if (diff === 0) return '';

    const absDiff = Math.abs(diff);
    let formatted = formatShortCurrency(absDiff, false);

    const direction = diff < 0 ? 'less' : 'more';

    return `${formatted} ${direction}`;
}
