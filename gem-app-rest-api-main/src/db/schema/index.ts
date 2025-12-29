import {
    userTable,
    storeTable,
    storeReviewTable,
    storeFollowerTable,
    fileTable,
    storeFileTable,
    gemAdvertTable,
    gemAdvertFileTable,
    jewelleryAdvertTable,
    jewelleryAdvertFileTable,
    gemOfferTable,
    jewelleryOfferTable
} from '@/db/schema/tables';
import {
    storeReviewsRelation,
    storeFollowersRelation,
    storeGemAdvertsRelation,
    storeJewelleryAdvertsRelation,
    userFollowingStoresRelation,
    userStoreReviewsRelation,
    gemAdvertFilesRelation,
    jewelleryAdvertFilesRelation,
    gemAdvertFileRelation,
    jewelleryAdvertFileRelation,
    gemOfferAdvertRelation,
    jewelleryOfferAdvertRelation,
    gemOfferUserRelation,
    jewelleryOfferUserRelation
} from '@/db/schema/relations';

export {
    userTable,
    storeTable,
    storeReviewTable,
    storeFollowerTable,
    fileTable,
    // userFileTable,
    storeFileTable,
    gemAdvertTable,
    gemAdvertFileTable,
    jewelleryAdvertTable,
    jewelleryAdvertFileTable,
    gemOfferTable,
    jewelleryOfferTable,
    // -- Views
    // offersCombinedView,
    // -- Relations
    storeReviewsRelation,
    storeFollowersRelation,
    storeGemAdvertsRelation,
    storeJewelleryAdvertsRelation,
    userFollowingStoresRelation,
    userStoreReviewsRelation,
    gemAdvertFilesRelation,
    jewelleryAdvertFilesRelation,
    gemAdvertFileRelation,
    jewelleryAdvertFileRelation,
    gemOfferAdvertRelation,
    jewelleryOfferAdvertRelation,
    gemOfferUserRelation,
    jewelleryOfferUserRelation
};

export const dbTables = {
    userTable,
    storeTable,
    storeReviewTable,
    storeFollowerTable,
    fileTable,
    // userFileTable,
    storeFileTable,
    gemAdvertTable,
    gemAdvertFileTable,
    jewelleryAdvertTable,
    jewelleryAdvertFileTable,
    gemOfferTable,
    jewelleryOfferTable
};
