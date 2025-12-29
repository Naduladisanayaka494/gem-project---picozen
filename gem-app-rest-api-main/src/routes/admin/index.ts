import { setupAdminStoresRoutes } from '@/routes/admin/stores';
import { setupAdminAdvertsRoutes } from '@/routes/admin/adverts';

export const setupAdminRoutes = () => {
    setupAdminStoresRoutes();
    setupAdminAdvertsRoutes();
};
