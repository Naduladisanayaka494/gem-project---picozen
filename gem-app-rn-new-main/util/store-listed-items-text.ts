export function storeListedItemsText(soldItems: number) {
    if (soldItems > 100000) {
        return '100,000+';
    } else if (soldItems > 50000) {
        return '50,000+';
    } else if (soldItems > 10000) {
        return '10,000+';
    } else if (soldItems > 5000) {
        return '5000+';
    } else if (soldItems > 1000) {
        return '1000+';
    } else if (soldItems > 500) {
        return '500+';
    } else if (soldItems > 100) {
        return '100+';
    } else {
        return soldItems;
    }
}
