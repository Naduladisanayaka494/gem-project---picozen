import { setupCreateGemAdvertRoute } from '@/routes/seller/gem-adverts/routes/create-gem-advert-route';
import { setupGetGemAdvertRoute } from '@/routes/seller/gem-adverts/routes/get-gem-advert-route';
import { setupUpdateGemAdvertRoute } from '@/routes/seller/gem-adverts/routes/update-gem-advert-route';
import { setupDeleteGemAdvertRoute } from '@/routes/seller/gem-adverts/routes/delete-gem-advert-route';

export function setupGemAdvertsRoutes() {
    setupCreateGemAdvertRoute();
    setupGetGemAdvertRoute();
    setupUpdateGemAdvertRoute();
    setupDeleteGemAdvertRoute();
}
