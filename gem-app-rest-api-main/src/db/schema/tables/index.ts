export { userTable, type DBUser } from '@/db/schema/tables/user-management';
export {
    storeTable,
    type DBStore,
    storeReviewTable,
    type DBStoreReview,
    storeFollowerTable,
    type DBStoreFollower
} from '@/db/schema/tables/store-managment';
export {
    fileTable,
    type DBFile,
    // userFileTable,
    // type DBUserFile,
    storeFileTable,
    type DBStoreFile,
    gemAdvertFileTable,
    type DBGemAdvertFile,
    jewelleryAdvertFileTable,
    type DBJewelleryAdvertFile
} from '@/db/schema/tables/file-management';
export {
    gemAdvertTable,
    type DBGemAdvert,
    jewelleryAdvertTable,
    type DBJewelleryAdvert
} from '@/db/schema/tables/advert-management';
export {
    gemOfferTable,
    type DBGemOffer,
    jewelleryOfferTable,
    type DBJewelleryOffer
} from '@/db/schema/tables/offer-management';
