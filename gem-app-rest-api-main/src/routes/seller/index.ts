import { setupSellerOffersRoutes } from '@/routes/seller/offers';
import { setupStoreRoutes } from '@/routes/seller/store';
import { setupGemAdvertsRoutes } from '@/routes/seller/gem-adverts';
import { setupJewelleryAdvertsRoutes } from '@/routes/seller/jewellery-adverts';

export function setupSellerRoutes() {
    setupStoreRoutes();
    // Adverts
    setupGemAdvertsRoutes();
    setupJewelleryAdvertsRoutes();
    // Offers
    setupSellerOffersRoutes();
}
