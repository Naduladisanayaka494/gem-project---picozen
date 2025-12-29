import { setupAddStoreReviewRoute } from '@/routes/viewer/store-reviews/routes/add-store-review-route';
import { setupDeleteStoreReviewRoute } from '@/routes/viewer/store-reviews/routes/delete-store-review-route';

export function setupStoreReviewsRoutes() {
    setupAddStoreReviewRoute();
    setupDeleteStoreReviewRoute();
}
