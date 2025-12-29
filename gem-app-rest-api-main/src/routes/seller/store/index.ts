import { setupCreateStoreRoute } from '@/routes/seller/store/routes/create-store-route';
import { setupGetStoreRoute } from '@/routes/seller/store/routes/get-store-route';
import { setupUpdateStoreRoute } from '@/routes/seller/store/routes/update-store-route';
import { setupGetMyStoreOffersRoute } from '@/routes/seller/store/routes/get-offers-route';
import { setupGetMyStoreAdvertsRoute } from '@/routes/seller/store/routes/get-adverts-route';

export function setupStoreRoutes() {
    setupCreateStoreRoute();
    setupGetStoreRoute();
    setupUpdateStoreRoute();
    setupGetMyStoreAdvertsRoute();
    setupGetMyStoreOffersRoute();
}
