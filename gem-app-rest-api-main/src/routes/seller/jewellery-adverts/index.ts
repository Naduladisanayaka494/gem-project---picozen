import { setupCreateJewelleryAdvertRoute } from '@/routes/seller/jewellery-adverts/routes/create-jewellery-advert-route';
import { setupGetJewelleryAdvertRoute } from '@/routes/seller/jewellery-adverts/routes/get-jewellery-advert-route';
import { setupUpdateJewelleryAdvertRoute } from '@/routes/seller/jewellery-adverts/routes/update-jewellery-advert-route';
import { setupDeleteJewelleryAdvertRoute } from '@/routes/seller/jewellery-adverts/routes/delete-jewellery-advert-route';

export function setupJewelleryAdvertsRoutes() {
    setupCreateJewelleryAdvertRoute();
    setupGetJewelleryAdvertRoute();
    setupUpdateJewelleryAdvertRoute();
    setupDeleteJewelleryAdvertRoute();
}
