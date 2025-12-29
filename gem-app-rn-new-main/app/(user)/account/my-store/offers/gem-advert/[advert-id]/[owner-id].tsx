import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import HPaddedView from '@/components/ui/HPaddedView';
import OfferAnswerCard from '@/components/ui/OfferAnswerCard';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useContext, useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView
} from 'react-native';
import { flatten } from 'underscore';
import GemAdvertPageFragment from '@/components/fragments/gem-advert-page-fragment';
import { Spinner } from '@/components/ui/spinner';

function mapOfferStatusToState(
    status: string
): 'initial' | 'accepted' | 'countered' | 'counter-accepted' {
    switch (status) {
        case 'OPEN':
            return 'initial';
        case 'COUNTERED_BY_SELLER':
            return 'countered';
        case 'ACCEPTED_BY_SELLER':
            return 'accepted';
        case 'ACCEPTED_BY_BUYER':
            return 'counter-accepted';
        default:
            return 'initial';
    }
}

export default function GemOfferAnswerPage() {
    const localParams = useLocalSearchParams();
    const router = useRouter();
    const advertId = localParams['advert-id'] as string;
    const ownerId = localParams['owner-id'] as string;
    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const { isLoading, data, error } = useQuery({
        queryKey: ['get-offer-by-id', advertId, ownerId],
        queryFn: async () => {
            const data = await restAPIClient.GET('/seller/gem-offers/by-user', {
                headers: {
                    Authorization: `Bearer ${await getToken()}`
                },
                params: {
                    query: {
                        advertId: advertId,
                        userId: ownerId
                    }
                }
            });

            if (data.error) {
                console.log(data.error);
                throw new Error(data.error.message);
            }
            console.log('res', JSON.stringify(data.data, null, 2));

            return data.data.data;
        }
    });

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <HPaddedView className={'mt-2 flex flex-row gap-x-3'}>
                    <Pressable
                        onPress={router.back}
                        className={
                            'w-12 my-auto h-12 border-[1px] border-gray-300 rounded-lg bg-white flex flex-row items-center justify-center'
                        }
                    >
                        <ArrowLeft />
                    </Pressable>
                    <Heading className="my-auto">Offer for Gem Listing</Heading>
                </HPaddedView>
                {data && (
                    <HPaddedView className={'flex flex-col mt-4'}>
                        <Box className={'grow'}>
                            <OfferAnswerCard
                                title={data.advert.title || ''}
                                listedPrice={data.advert.advertPrice || 0}
                                offeredPrice={data.initialOffer}
                                counteredPrice={data.counterAmount}
                                userName={data.user.name || data.ownerId}
                                userImageURL={'https://via.placeholder.com/300'}
                                status={data.status}
                                advertType={'gem'}
                                advertId={advertId}
                                offerOwnerId={ownerId}
                            />
                        </Box>
                    </HPaddedView>
                )}
                {isLoading && (
                    <HPaddedView
                        className={
                            'flex flex-row items-center justify-center pt-10'
                        }
                    >
                        <Spinner />
                    </HPaddedView>
                )}
                {!error && !isLoading && (
                    <ScrollView className={'mt-3 flex-1'}>
                        <GemAdvertPageFragment mode={'seller-offer-view'} />
                        <Box className={'h-10'}>{/*{ Bottom Padding}*/}</Box>
                    </ScrollView>
                )}
                {/*    //TODO Add Error View */}
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
