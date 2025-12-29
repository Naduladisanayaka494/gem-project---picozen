import { setupFinalizeAdvertRoute } from '@/routes/admin/adverts/routes/finalize-gem-advert-route';
import { setupGemAdvertFeaturedRoute } from '@/routes/admin/adverts/routes/gem-advert-featured-route';
import { setupJewelleryAdvertFeaturedRoute } from '@/routes/admin/adverts/routes/jewellery-advert-featured-route';
import { setupGetPendingAdvertsRoute } from '@/routes/admin/adverts/routes/get-pending-adverts-route';
import { setupGetGemAdvertRoute } from '@/routes/admin/adverts/routes/get-gem-advert-route';
import { setupGetJewelleryAdvertRoute } from '@/routes/admin/adverts/routes/get-jewellery-advert-route';

export const setupAdminAdvertsRoutes = () => {
    setupFinalizeAdvertRoute();
    setupGemAdvertFeaturedRoute();
    setupJewelleryAdvertFeaturedRoute();
    setupGetPendingAdvertsRoute();
    setupGetGemAdvertRoute();
    setupGetJewelleryAdvertRoute();
};
