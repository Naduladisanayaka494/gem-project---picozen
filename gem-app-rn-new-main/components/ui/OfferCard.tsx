import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';
import { formatShortCurrency } from '@/util';
import { Link } from 'expo-router';
import { useContext, useEffect } from 'react';
import { View } from 'react-native';
import { AlertDialogContext } from '@/providers/alert-dialog-provider';
import { BackendOfferStatus, UIOfferState } from '@/types/ui-offer-state';
import { getOfferDifference } from '@/util/get-offer-difference';

function mapStatusToCardStatus(status: BackendOfferStatus) {
    switch (status) {
        case 'OPEN':
            return 'Initial Offer';
        case 'ACCEPTED_BY_SELLER':
            return 'Accepted by You';
        case 'REJECTED_BY_SELLER':
            return 'Rejected by You';
        case 'COUNTERED_BY_SELLER':
            return 'Countered by You';
        case 'ACCEPTED_BY_BUYER':
            return 'Accepted by Buyer';
        case 'REJECTED_BY_BUYER':
            return 'Rejected by Buyer';
        default:
            return 'Archived';
    }
}

function statusToClass(status: BackendOfferStatus) {
    switch (status) {
        case 'OPEN':
            return 'bg-primary-200';
        case 'ACCEPTED_BY_SELLER':
            return 'bg-green-200';
        case 'REJECTED_BY_SELLER':
            return 'bg-red-200 ';
        case 'COUNTERED_BY_SELLER':
            return 'bg-orange-200';
        case 'ACCEPTED_BY_BUYER':
            return 'bg-green-200';
        case 'REJECTED_BY_BUYER':
            return 'bg-red-200';
        default:
            return 'bg-gray-200';
    }
}

function statusToTextClass(status: BackendOfferStatus) {
    switch (status) {
        case 'OPEN':
            return 'font-medium';
        case 'ACCEPTED_BY_SELLER':
            return '!text-green-700 text-medium';
        case 'REJECTED_BY_SELLER':
            return '!text-red-700 text-medium';
        case 'COUNTERED_BY_SELLER':
            return '!text-orange-700 text-medium';
        case 'ACCEPTED_BY_BUYER':
            return '!text-green-700 text-medium';
        case 'REJECTED_BY_BUYER':
            return '!text-red-700 text-medium';
        default:
            return 'text-gray-200 text-medium';
    }
}

export default function OfferCard(props: {
    listedPrice: number;
    offeredPrice: number;
    counteredPrice?: number;
    imageURL: string;
    userName: string;
    title: string;
    status: BackendOfferStatus;
    advertType: 'gem' | 'jewellery';
    advertId: string;
    offerOwnerId: string;
}) {
    return (
        <Box
            className={
                'flex flex-row p-2 rounded-xl border-[1px] border-typography-300 w-full'
            }
        >
            <View className="h-full w-32 ">
                <Image
                    source={{
                        uri: props.imageURL
                    }}
                    alt={props.title}
                    className="w-full h-full rounded-lg"
                    resizeMode="cover"
                />
            </View>
            <Box className={'flex flex-col ml-2 gap-y-0.5 grow shrink'}>
                <Heading size={'md'}>{props.title}</Heading>
                <Box className={'flex flex-col gap-y-1 mt-2'}>
                    <Text>by {props.userName}</Text>
                    <Box className={'flex flex-row'}>
                        <Box
                            className={`shrink px-3 flex flex-row items-center justify-center py-0.5 rounded-full ${statusToClass(props.status)}`}
                        >
                            <Text
                                className={`my-auto ${statusToTextClass(props.status)}`}
                            >
                                {mapStatusToCardStatus(props.status)}
                            </Text>
                        </Box>
                    </Box>
                </Box>
                <Heading className={'mt-2'}>
                    {formatShortCurrency(props.listedPrice)} (
                    {formatShortCurrency(props.offeredPrice, false)})
                </Heading>
                <Text className={''}>
                    <Text className={'font-bold '}>
                        {getOfferDifference(
                            props.listedPrice,
                            props.offeredPrice
                        )}
                    </Text>{' '}
                    than listed price
                </Text>
            </Box>
        </Box>
    );
}
