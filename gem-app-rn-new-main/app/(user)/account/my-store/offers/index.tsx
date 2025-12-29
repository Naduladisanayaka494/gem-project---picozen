import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    View
} from 'react-native';

import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import HPaddedView from '@/components/ui/HPaddedView';
import OfferCard from '@/components/ui/OfferCard';
import { Spinner } from '@/components/ui/spinner';
import TabButton from '@/components/ui/TabButton';
import { Text } from '@/components/ui/text';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useCallback, useContext, useEffect, useState } from 'react';
import { debounce, flatten } from 'underscore';
import { BackendOfferStatus } from '@/types/ui-offer-state';

type ApiCategory =
    | 'pending'
    | 'answered-by-you'
    | 'countered'
    | 'counter-answered';

function useData(props: { category: ApiCategory }) {
    const { category } = props;
    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const fetchOffers = async ({ pageParam }: { pageParam: number }) => {
        const data = await restAPIClient.GET('/seller/store/offers', {
            headers: {
                Authorization: `Bearer ${await getToken()}`
            },
            params: {
                query: {
                    category: category,
                    page: pageParam
                }
            }
        });

        if (data.error) {
            console.log(data.error);
            throw new Error(data.error.message);
        }

        return data.data;
    };

    const {
        isLoading,
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        hasPreviousPage,
        fetchPreviousPage,
        isFetchingPreviousPage
    } = useInfiniteQuery({
        queryKey: ['my-store-gem-offers', category],
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.data.pagination.hasMore) {
                return lastPage.data.pagination.page + 1;
            }
        },
        getPreviousPageParam: (lastPage) => {
            if (lastPage.data.pagination.page > 1) {
                return lastPage.data.pagination.page - 1;
            }
        },
        queryFn: fetchOffers,
        maxPages: 3
    });

    const [items, setItems] = useState<any[]>(() => {
        const arr =
            flatten(data?.pages.map((p: any) => p.data.offers) || []) || [];
        return arr;
    });

    useEffect(() => {
        const arr =
            flatten(data?.pages.map((p: any) => p.data.offers) || []) || [];
        setItems(arr);
    }, [data]);

    return {
        isLoading,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
        hasPreviousPage,
        fetchPreviousPage,
        isFetchingPreviousPage,
        items
    };
}

export default function OffersPage() {
    const localParams = useLocalSearchParams();
    const router = useRouter();

    const [type, setType] = useState<ApiCategory>('pending');

    const {
        isLoading,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
        hasPreviousPage,
        fetchPreviousPage,
        isFetchingPreviousPage,
        items
    } = useData({ category: type });

    useEffect(() => {
        if (
            localParams.type === 'pending' ||
            localParams.type === 'answered-by-you' ||
            localParams.type === 'countered' ||
            localParams.type === 'counter-answered'
        ) {
            setType(localParams.type as ApiCategory);
        }
    }, []);

    const onTopReached = useCallback(
        debounce(async () => {
            if (hasPreviousPage) {
                await fetchPreviousPage();
            }
        }, 50),
        [hasPreviousPage, fetchPreviousPage]
    );

    const handleScroll = (event: any) => {
        const offsetY = event.nativeEvent.contentOffset.y;
        if (offsetY <= 0) {
            onTopReached();
        }
    };

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View className={'mt-2 flex-1 flex flex-col gap-y-5'}>
                    <Box className={''}>
                        <HPaddedView
                            className={'flex flex-row items-center gap-x-5'}
                        >
                            <Pressable onPress={router.back}>
                                <ArrowLeft />
                            </Pressable>
                            <Heading size={'xl'}>
                                {type === 'pending' && 'Pending Offers'}
                                {type === 'answered-by-you' && 'Answered'}
                                {type === 'countered' && 'Countered'}
                                {type === 'counter-answered' &&
                                    'Counter Answered'}
                            </Heading>
                        </HPaddedView>
                    </Box>
                    <HPaddedView className={'flex flex-row gap-x-3'}>
                        <ScrollView horizontal={true}>
                            <Box className={'flex flex-row gap-x-3'}>
                                <TabButton
                                    title={'Pending'}
                                    isSelected={type === 'pending'}
                                    onPress={() => setType('pending')}
                                />
                                <TabButton
                                    title={'Answered'}
                                    isSelected={type === 'answered-by-you'}
                                    onPress={() => setType('answered-by-you')}
                                />
                                <TabButton
                                    title={'Counters'}
                                    isSelected={type === 'countered'}
                                    onPress={() => setType('countered')}
                                />
                                <TabButton
                                    title={'Buyer Replies'}
                                    isSelected={type === 'counter-answered'}
                                    onPress={() => setType('counter-answered')}
                                />
                            </Box>
                        </ScrollView>
                    </HPaddedView>
                    {isLoading && (
                        <HPaddedView
                            className={
                                'flex flex-col items-center justify-center pt-20'
                            }
                        >
                            <Spinner size={'small'} />
                        </HPaddedView>
                    )}
                    {!isLoading && (
                        <FlatList
                            data={items}
                            onScroll={handleScroll}
                            scrollEventThrottle={16}
                            className={''}
                            keyExtractor={(item: any) =>
                                `${item.advert?.advertId || 'unknown'}-${item.ownerId}-${item.timestamp}`
                            }
                            onScrollToTop={async () => {
                                if (hasPreviousPage) {
                                    await fetchPreviousPage();
                                }
                            }}
                            onEndReached={async () => {
                                if (hasNextPage) {
                                    await fetchNextPage();
                                }
                            }}
                            onEndReachedThreshold={0.5}
                            numColumns={1}
                            ListHeaderComponent={
                                <Box
                                    className={
                                        'flex flex-row items-center justify-center'
                                    }
                                >
                                    {isFetchingPreviousPage && <Spinner />}
                                </Box>
                            }
                            renderItem={({ item }) => (
                                <HPaddedView
                                    className={
                                        'flex flex-row flex-wrap gap-5 justify-between mb-5'
                                    }
                                >
                                    <Box className={'w-full'}>
                                        <Link
                                            href={
                                                item.advert.advertType === 'gem'
                                                    ? `/account/my-store/offers/gem-advert/${item.advert.advertId}/${item.user.id}`
                                                    : `/account/my-store/offers/jewellery-advert/${item.advert.advertId}/${item.user.id}`
                                            }
                                        >
                                            <OfferCard
                                                title={
                                                    item.advert?.title ||
                                                    `Offer for advert ${item.advert?.advertId || ''}`
                                                }
                                                listedPrice={
                                                    item.advert?.advertPrice ??
                                                    item.initialOffer
                                                }
                                                offeredPrice={item.initialOffer}
                                                counteredPrice={
                                                    item.counterAmount
                                                }
                                                userName={
                                                    item.user?.name ||
                                                    item.ownerId
                                                }
                                                imageURL={`${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${item.advert?.thumbnailImage}`}
                                                status={item.status}
                                                advertType={
                                                    item.advert.advertType
                                                }
                                                advertId={item.advert.advertId}
                                                offerOwnerId={item.user.id}
                                            />
                                        </Link>
                                    </Box>
                                </HPaddedView>
                            )}
                            ListEmptyComponent={() => (
                                <HPaddedView
                                    className={
                                        'flex flex-col items-center flex-1 h-screen-safe pt-20'
                                    }
                                >
                                    <Text>No Offers</Text>
                                </HPaddedView>
                            )}
                            ListFooterComponent={
                                <Box
                                    className={
                                        'my-5 flex flex-row items-center justify-center'
                                    }
                                >
                                    {isFetchingNextPage && <Spinner />}
                                    {!hasNextPage && <Text>End of Offers</Text>}
                                </Box>
                            }
                        />
                    )}
                    <Box className={'h-10'}></Box>
                </View>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
