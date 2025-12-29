import { setupGemAdvertsRoutes } from '@/routes/viewer/gem-adverts';
import { setupJewelleryAdvertsRoutes } from '@/routes/viewer/jewellery-adverts';
import { setupOffersRoutes } from '@/routes/viewer/offers';
import { setupStoreReviewsRoutes } from '@/routes/viewer/store-reviews';
import { setupStoreRoutes } from '@/routes/viewer/store';

export function setupViewerRoutes() {
    setupGemAdvertsRoutes();
    setupJewelleryAdvertsRoutes();
    setupOffersRoutes();
    setupStoreRoutes();
    setupStoreReviewsRoutes();
}
