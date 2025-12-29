import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import HPaddedView from '@/components/ui/HPaddedView';
import OfferAnswerCard from '@/components/ui/OfferAnswerCard';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';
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
                    <Heading className="my-auto">
                        Offer for Jewellery Listing
                    </Heading>
                </HPaddedView>
                <ScrollView className={'mt-2 flex-1'}>
                    <HPaddedView className={'flex flex-col'}>
                        <Text>Test</Text>
                        {/*{data && (*/}
                        {/*    <Box className={'flex flex-row gap-x-5'}>*/}
                        {/*        <Box className={'w-[20rem]'}>*/}
                        {/*            <OfferAnswerCard*/}
                        {/*                title={*/}
                        {/*                    data.advert.title ||*/}
                        {/*                    `Offer for advert ${data.advert.advertId || ''}`*/}
                        {/*                }*/}
                        {/*                listedPrice={*/}
                        {/*                    data.advert.advertPrice ??*/}
                        {/*                    data.initialOffer*/}
                        {/*                }*/}
                        {/*                offeredPrice={data.initialOffer}*/}
                        {/*                counteredPrice={data.counterAmount}*/}
                        {/*                userName={*/}
                        {/*                    data.user.name || data.ownerId*/}
                        {/*                }*/}
                        {/*                userImageURL={*/}
                        {/*                    'https://via.placeholder.com/300'*/}
                        {/*                }*/}
                        {/*                state={mapOfferStatusToState(*/}
                        {/*                    data.status*/}
                        {/*                )}*/}
                        {/*                advertType={'gem'}*/}
                        {/*            />*/}
                        {/*        </Box>*/}
                        {/*    </Box>*/}
                        {/*)}*/}
                        {/*{(!items || items.length === 0) && (*/}
                        {/*    <Box*/}
                        {/*        className={*/}
                        {/*            'flex flex-row items-center justify-center py-20'*/}
                        {/*        }*/}
                        {/*    >*/}
                        {/*        <Text>No offers found for this listing</Text>*/}
                        {/*    </Box>*/}
                        {/*)}*/}
                    </HPaddedView>
                    <Box className={'h-10'}>{/*{ Bottom Padding}*/}</Box>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
