import { useContext, useState, useEffect } from 'react';
import { SearchBarContext } from '@/providers/search-provider';
import HPaddedView from '@/components/ui/HPaddedView';
import Searchbar from '@/components/ui/searchbar';
import { FlatList, ScrollView, View } from 'react-native';
import { Box } from '@/components/ui/box';
import AdvertCard from '@/components/ui/advert-card';
import {
    useClearRefinements,
    useHits,
    useCurrentRefinements,
    useInstantSearch,
    useInfiniteHits
} from 'react-instantsearch-core';
import { Pressable } from '@/components/ui/pressable';
import { Divider } from '@/components/ui/divider';
import { Text } from '@/components/ui/text';
import SearchBadge from '@/components/ui/SearchBadge';
import AdvertCardLoader from '@/components/ui/advert-card/advert-card-loader';
import { GemType, JewelleryCategory } from '@/gql';
import { Image } from '@/components/ui/image';
import { Badge, BadgeText } from '@/components/ui/badge';
import { Heading } from '@/components/ui/heading';
import { formatShortCurrency } from '@/util';
import { Link } from 'expo-router';

function useSearchStatus() {
    const { status } = useInstantSearch();
    const [innerStatus, setInnerStatus] = useState<
        'idle' | 'loading' | 'error'
    >('loading');

    useEffect(() => {
        if (status === 'loading') {
            setInnerStatus('loading');
            return;
        } else if (status === 'error') {
            setInnerStatus('error');
            return;
        } else if (status === 'idle') {
            const timeout = setTimeout(() => {
                if (status === 'idle') {
                    setInnerStatus('idle');
                }
            }, 150);
            return () => clearTimeout(timeout);
        }
    }, [status]);

    return innerStatus;
}

function HorizontalAdvertCard(props: {
    id: string;
    title: string;
    imageURL: string;
    type: GemType | JewelleryCategory;
    price: number;
}) {
    const { id, title, imageURL, type, price } = props;

    return (
        <Link href={`/`}>
            <View className="flex flex-row h-36 gap-x-1 grow shrink">
                <View className="h-full" style={{ aspectRatio: 1 }}>
                    <Image
                        source={{
                            uri: imageURL
                        }}
                        alt={title}
                        className="w-full h-full rounded-xl"
                        resizeMode="cover"
                    />
                </View>
                <Box
                    className={'flex flex-col gap-y-1 items-left justify-start'}
                >
                    <Text size="lg">{title}</Text>
                    <Box className={'flex flex-row'}>
                        <Badge
                            className="rounded-full w-fit flex flex-row px-3 bg-primary-100"
                            size="sm"
                        >
                            <BadgeText className="mx-auto">{type}</BadgeText>
                        </Badge>
                    </Box>
                    <Heading size="lg" className="text-typography-700">
                        {formatShortCurrency(price)}
                    </Heading>
                </Box>
            </View>
        </Link>
    );
}

function InfiniteHits() {
    const { items, isLastPage, showMore, hits } = useInfiniteHits<{
        id: string;
        title: string;
        price: number;
        type: GemType | JewelleryCategory;
    }>({
        escapeHTML: false
    });

    useEffect(() => {
        console.log('Hits Length', hits.length);
    }, [hits]);

    if (items.length === 0) {
        return (
            <HPaddedView
                className={
                    'pt-10 pb-5 flex flex-row justify-center items-center'
                }
            >
                <Text>No results found</Text>
            </HPaddedView>
        );
    }

    return (
        <FlatList
            data={items}
            keyExtractor={(item) => item.objectID}
            ItemSeparatorComponent={() => <Box className={'my-3'}></Box>}
            onEndReached={() => {
                if (!isLastPage) {
                    showMore();
                }
            }}
            renderItem={({ item }) => (
                <HPaddedView>
                    <HorizontalAdvertCard
                        id={item.id}
                        title={item.title}
                        imageURL={
                            'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                        }
                        type={item.type}
                        price={item.price}
                    />
                </HPaddedView>
            )}
            ListFooterComponent={() => (
                <HPaddedView
                    className={
                        'pt-10 pb-5 flex flex-row justify-center items-center'
                    }
                >
                    <Text>End of results</Text>
                </HPaddedView>
            )}
        />
    );
}
export default function SearchResultsFragment() {
    const {
        query,
        searchCategory,
        setSearchCategory,
        isFilterDrawerOpen,
        setIsFilterDrawerOpen
    } = useContext(SearchBarContext);

    const { refine: clearRefinements } = useClearRefinements();

    const status = useSearchStatus();
    const { items } = useInfiniteHits();

    const { items: filterItems } = useCurrentRefinements();

    return (
        <>
            <HPaddedView className={'mt-2'}>
                <Searchbar />
            </HPaddedView>
            <HPaddedView className={'flex flex-row gap-x-3 mt-5'}>
                <SearchBadge
                    title={'Gems'}
                    isSelected={searchCategory === 'gem'}
                    onPress={() => {
                        if (searchCategory !== 'gem') {
                            clearRefinements();
                            console.log('cleared refinements');
                            setTimeout(() => setSearchCategory('gem'), 0);
                        }
                    }}
                />
                <SearchBadge
                    title={'Jewellery'}
                    isSelected={searchCategory === 'jewellery'}
                    onPress={() => {
                        if (searchCategory !== 'jewellery') {
                            clearRefinements();
                            console.log('cleared refinements');
                            setTimeout(() => setSearchCategory('jewellery'), 0);
                        }
                    }}
                />
                {filterItems.length > 0 && (
                    <>
                        <Divider orientation={'vertical'} />
                        <Pressable onPress={() => setIsFilterDrawerOpen(true)}>
                            <Text>
                                using{' '}
                                <Text className={'font-bold'}>
                                    {filterItems.length}{' '}
                                    {filterItems.length > 1
                                        ? 'filters'
                                        : 'filter'}
                                </Text>
                            </Text>
                        </Pressable>
                    </>
                )}
            </HPaddedView>
            <HPaddedView className={'mt-3 mb-2'}>
                {query && (
                    <Text>
                        showing{' '}
                        {searchCategory === 'gem' ? 'gems' : 'jewelleries'} for{' '}
                        <Text className={'font-bold'}>{query}</Text>
                    </Text>
                )}
                {!query && (
                    <Text>
                        showing all{' '}
                        <Text className={'font-bold'}>
                            {searchCategory === 'gem' ? 'gems' : 'jewelleries'}
                        </Text>
                    </Text>
                )}
            </HPaddedView>
            <InfiniteHits />
            <ScrollView className={'flex-1'}>
                {items.length === 0 && status === 'loading' && (
                    <HPaddedView
                        className={
                            'flex flex-row flex-wrap gap-5 justify-between pb-5'
                        }
                    >
                        {Array.from<number>({ length: 5 }).map((x) => (
                            <Box
                                key={x}
                                className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                            >
                                <AdvertCardLoader />
                            </Box>
                        ))}
                    </HPaddedView>
                )}
            </ScrollView>
        </>
    );
}
