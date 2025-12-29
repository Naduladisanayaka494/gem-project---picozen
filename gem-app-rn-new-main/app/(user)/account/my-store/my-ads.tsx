import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    View
} from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import HPaddedView from '@/components/ui/HPaddedView';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useContext, useEffect, useState } from 'react';
import { Heading } from '@/components/ui/heading';
import { ArrowLeft } from 'lucide-react-native';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import AdvertCard from '@/components/ui/advert-card';
import { chunk, flatten, debounce } from 'underscore';
import TabButton from '@/components/ui/TabButton';
import { Switch } from '@/components/ui/switch';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { Spinner } from '@/components/ui/spinner';

function useData(props: { type: 'gems' | 'jewellery'; pendingOnly: boolean }) {
    const { type, pendingOnly } = props;

    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const fetchProjects = async ({ pageParam }: { pageParam: number }) => {
        const data = await restAPIClient.GET('/seller/store/adverts', {
            headers: {
                Authorization: `Bearer ${await getToken()}`
            },
            params: {
                query: {
                    pendingOnly: pendingOnly,
                    category: type,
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
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        hasPreviousPage,
        fetchPreviousPage,
        isFetchingPreviousPage
    } = useInfiniteQuery({
        queryKey: ['my-store-advert', pendingOnly, type],
        initialPageParam: 1,
        getNextPageParam: (lastPage, pages) => {
            if (lastPage.data.pagination.hasMore) {
                return lastPage.data.pagination.page + 1;
            }
        },
        getPreviousPageParam: (lastPage, pages) => {
            if (lastPage.data.pagination.page > 1) {
                return lastPage.data.pagination.page - 1;
            }
        },
        queryFn: fetchProjects,
        maxPages: 3 // max pages to keep in memory (i.e.: show)
    });
    const [items, setItems] = useState(() => {
        const arr =
            flatten(data?.pages.map((page) => page.data.adverts) || []) || [];
        return arr;
    });

    useEffect(() => {
        const arr =
            flatten(data?.pages.map((page) => page.data.adverts) || []) || [];
        setItems(arr);
    }, [data]);

    return {
        // Next Page
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
        // Previous Page
        hasPreviousPage,
        fetchPreviousPage,
        isFetchingPreviousPage,
        // Iems
        items
    };
}

export default function MyAds() {
    const localParams = useLocalSearchParams();
    const router = useRouter();
    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const [type, setType] = useState<'gems' | 'jewellery'>('gems');
    const [pendingOnly, setPendingOnly] = useState(false);

    const {
        // Next Page
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
        // Previous Page
        hasPreviousPage,
        fetchPreviousPage,
        isFetchingPreviousPage,
        // Iems
        items
    } = useData({ type, pendingOnly });

    useEffect(() => {
        if (localParams.type === 'jewellery') {
            setType('jewellery');
        } else {
            setType('gems');
        }
    }, []);

    useEffect(() => {
        setPendingOnly(false);
    }, [type]);

    useEffect(() => {
        console.log('data', hasNextPage, isFetchingNextPage);
    }, [hasNextPage, isFetchingNextPage]);

    const onTopReached = useCallback(
        debounce(async () => {
            if (hasPreviousPage) {
                await fetchPreviousPage();
                console.log('fetch previous page');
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
                <View className={'mt-5 flex flex-col gap-y-5'}>
                    <Box className={''}>
                        <HPaddedView
                            className={'flex flex-row items-center gap-x-5'}
                        >
                            <Pressable onPress={router.back}>
                                <ArrowLeft />
                            </Pressable>
                            <Heading size={'xl'}>
                                {type === 'gems' && 'My Gem Ads'}
                                {type === 'jewellery' && 'My Jewellery Ads'}
                            </Heading>
                        </HPaddedView>
                    </Box>
                    <HPaddedView className={'flex flex-row gap-x-3'}>
                        <ScrollView horizontal={true}>
                            <Box className={'flex flex-row gap-x-3'}>
                                <TabButton
                                    title={'Gems'}
                                    isSelected={type === 'gems'}
                                    onPress={() => setType('gems')}
                                />
                                <TabButton
                                    title={'Jewellery'}
                                    isSelected={type === 'jewellery'}
                                    onPress={() => setType('jewellery')}
                                />
                            </Box>
                        </ScrollView>
                    </HPaddedView>
                    <HPaddedView
                        className={'flex flex-row items-center gap-x-3'}
                    >
                        <Text className={'text-lg'}>Show Pending Only</Text>
                        <Switch
                            size="md"
                            trackColor={{ true: '#3FA2F9' }}
                            thumbColor="#fafafa"
                            ios_backgroundColor="#d4d4d4"
                            value={pendingOnly}
                            onValueChange={(value) => setPendingOnly(value)}
                        />
                    </HPaddedView>
                </View>
                <FlatList
                    data={items}
                    onScroll={handleScroll}
                    scrollEventThrottle={16} // ensures smooth event updates
                    className={'mt-3'}
                    keyExtractor={(item, index) => item.id}
                    onScrollToTop={async () => {
                        console.log('scroll to top');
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
                    renderItem={({ item: i }) => (
                        <HPaddedView
                            className={
                                'flex flex-row flex-wrap gap-5 justify-between mt-5'
                            }
                        >
                            <Link
                                href={`/account/my-store/advert/gem-advert/${i.id}`}
                            >
                                <AdvertCard
                                    id={i.id}
                                    title={i.title}
                                    type={'RINGS'}
                                    isPending={i.status === 'PENDING'}
                                    price={i.price}
                                    imageURL={`${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${i.thumbnailImageFileId}`}
                                />
                            </Link>
                        </HPaddedView>
                    )}
                    ListEmptyComponent={() => (
                        <HPaddedView
                            className={
                                'flex flex-col justify-center items-center flex-1 h-screen-safe'
                            }
                        >
                            <Text>No Adverts</Text>
                        </HPaddedView>
                    )}
                    ListFooterComponent={
                        <Box
                            className={
                                'my-5 flex flex-row items-center justify-center'
                            }
                        >
                            {isFetchingNextPage && <Spinner />}
                            {!hasNextPage && <Text>End of Adverts</Text>}
                        </Box>
                    }
                />
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
