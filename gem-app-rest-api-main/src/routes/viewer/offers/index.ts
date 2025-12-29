// Gem
import { setupGemAdvertCreateOfferRoute } from '@/routes/viewer/offers/routes/gem/create-offer-route';
import { setupGemAdvertOfferCounterRespondRoute } from '@/routes/viewer/offers/routes/gem/counter-respond-route';
// Jewellery
import { setupJewelleryAdvertCreateOfferRoute } from '@/routes/viewer/offers/routes/jewellery/create-offer-route';
import { setupJewelleryAdvertOfferCounterRespondRoute } from '@/routes/viewer/offers/routes/jewellery/counter-respond-route';

export function setupOffersRoutes() {
    //Gem
    setupGemAdvertCreateOfferRoute();
    setupGemAdvertOfferCounterRespondRoute();
    // Jewellery
    setupJewelleryAdvertCreateOfferRoute();
    setupJewelleryAdvertOfferCounterRespondRoute();
}
