export enum UserRole {
    ADMIN = 'ADMIN',
    USER = 'USER'
}

// Add more countries as needed (when we support more countries)
export enum CountryCode {
    LK = 'LK'
}

// --> File management
export enum UserFilePurpose {
    PROFILE_PICTURE = 'PROFILE_PICTURE'
}

export enum StoreFilePurpose {
    BANNER = 'BANNER',
    LOGO = 'LOGO'
}

export enum AdvertFilePurpose {
    ADVERT_IMAGE = 'ADVERT_IMAGE',
    CERTIFICATION = 'CERTIFICATION'
}

export enum PostFilePurpose {
    IMAGE = 'IMAGE'
}

export enum AdvertApprovalStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED'
}

export enum AdvertOfferStatus {
    OPEN = 'OPEN',
    ACCEPTED_BY_SELLER = 'ACCEPTED_BY_SELLER',
    REJECTED_BY_SELLER = 'REJECTED_BY_SELLER',
    COUNTERED_BY_SELLER = 'COUNTERED_BY_SELLER',
    // ---
    COUNTER_ACCEPTED_BY_BUYER = 'ACCEPTED_BY_BUYER',
    COUNTER_REJECTED_BY_BUYER = 'REJECTED_BY_BUYER',
    // ---
    CLOSED_BY_SYSTEM = 'CLOSED_BY_SYSTEM',
    CANCELLED_BY_BUYER = 'CANCELLED_BY_BUYER',
    CANCELLED_BY_SELLER = 'CANCELLED_BY_SELLER'
}
