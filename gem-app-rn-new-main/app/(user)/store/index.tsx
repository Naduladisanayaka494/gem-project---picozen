import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import HPaddedView from '@/components/ui/HPaddedView';
import { Link } from 'expo-router';
import { Heading } from '@/components/ui/heading';
import StoreCard from '@/components/ui/StoreCard';
import { Input, InputField } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { typesenseInstantSearchAdapter } from '@/typesense';
import {
    InstantSearch,
    useInfiniteHits,
    useSearchBox
} from 'react-instantsearch-core';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

function StoresResults() {
    const [searchQuery, setSearchQuery] = useState('');
    const { refine } = useSearchBox();
    const { items, showMore, isLastPage } = useInfiniteHits<{
        id: string;
        title: string;
        description: string;
        country: string;
        logoImageFileId: string;
        bannerImageFileId: string;
    }>({
        escapeHTML: false
    });

    useEffect(() => {
        refine(searchQuery);
    }, [searchQuery, refine]);

    useEffect(() => {
        console.log('items', items.length);
    }, [items]);

    return (
        <>
            <HPaddedView className={'mt-2 flex flex-col gap-y-3 pb-5'}>
                <Heading size={'xl'}>Stores</Heading>
                <Input
                    variant="outline"
                    size="md"
                    className={'rounded-lg bg-primary-100/20'}
                    isDisabled={false}
                    isInvalid={false}
                    isReadOnly={false}
                >
                    <InputField
                        placeholder={'Search stores'}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </Input>
            </HPaddedView>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                ItemSeparatorComponent={() => <Box className={'my-3'}></Box>}
                onEndReached={() => {
                    if (!isLastPage) {
                        showMore();
                    }
                }}
                renderItem={({ item }) => (
                    <HPaddedView>
                        <Link
                            href={'/store/store-1'}
                            className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                        >
                            <StoreCard
                                title={item.title}
                                imageURL={`${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${item.logoImageFileId}`}
                                soldItems={7539}
                                ratings={3.8}
                                reviews={42}
                            />
                        </Link>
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
            {/*<ScrollView className={'flex-1'}>*/}
            {/*    <HPaddedView*/}
            {/*        className={*/}
            {/*            'flex flex-row flex-wrap gap-5 justify-between pb-5'*/}
            {/*        }*/}
            {/*    >*/}

            {/*    </HPaddedView>*/}
            {/*</ScrollView>*/}
        </>
    );
}

export default function StoresScreen() {
    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <InstantSearch
                    searchClient={typesenseInstantSearchAdapter.searchClient}
                    indexName="stores"
                >
                    <StoresResults />
                </InstantSearch>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
