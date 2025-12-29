// Gem Offers
import { setupGemAdvertCancelOfferForUserRoute } from '@/routes/seller/offers/routes/gem/cancel-offer-route';
import { setupGemAdvertGetOfferForUserRoute } from '@/routes/seller/offers/routes/gem/get-offer-for-user-route';
import { setupGemAdvertOfferSellerRespondRoute } from '@/routes/seller/offers/routes/gem/respond-route';
// Jewellery Offers
import { setupJewelleryAdvertCancelOfferForUserRoute } from '@/routes/seller/offers/routes/jewellery/cancel-offer-route';
import { setupJewelleryAdvertGetOfferForUserRoute } from '@/routes/seller/offers/routes/jewellery/get-offer-for-user-route';
import { setupJewelleryAdvertOfferSellerRespondRoute } from '@/routes/seller/offers/routes/jewellery/respond-route';

export function setupSellerOffersRoutes() {
    // Gem Offers
    setupGemAdvertCancelOfferForUserRoute();
    setupGemAdvertGetOfferForUserRoute();
    setupGemAdvertOfferSellerRespondRoute();
    // Jewellery Offers
    setupJewelleryAdvertCancelOfferForUserRoute();
    setupJewelleryAdvertGetOfferForUserRoute();
    setupJewelleryAdvertOfferSellerRespondRoute();
}
