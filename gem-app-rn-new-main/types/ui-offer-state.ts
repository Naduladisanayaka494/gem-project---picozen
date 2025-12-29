import { components } from '@/types/api-schema';

export type UIOfferState =
    | 'initial'
    | 'answered'
    | 'countered'
    | 'counter-responded'
    | 'archived';

export type BackendOfferStatus =
    | 'OPEN'
    | 'ACCEPTED_BY_SELLER'
    | 'REJECTED_BY_SELLER'
    | 'COUNTERED_BY_SELLER'
    | 'ACCEPTED_BY_BUYER'
    | 'REJECTED_BY_BUYER'
    | 'CLOSED_BY_SYSTEM'
    | 'CANCELLED_BY_BUYER'
    | 'CANCELLED_BY_SELLER';
