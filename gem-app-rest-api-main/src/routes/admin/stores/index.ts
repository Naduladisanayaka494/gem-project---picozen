import { setupUpdateStorePermissionsRoute } from '@/routes/admin/stores/routes/update-store-permissions-route';
import { setupGetStoreRoute } from '@/routes/admin/stores/routes/get-store-route';

export const setupAdminStoresRoutes = () => {
    setupUpdateStorePermissionsRoute();
    setupGetStoreRoute();
};
