import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View
} from 'react-native';

import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import HPaddedView from '@/components/ui/HPaddedView';
import Searchbar from '@/components/ui/searchbar';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import AdvertCard from '@/components/ui/advert-card';
import { Link } from 'expo-router';
import { Heading } from '@/components/ui/heading';
import StoreCard from '@/components/ui/StoreCard';

export default function StoresScreen() {
    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'flex-1'}>
                    <HPaddedView className={'mt-2'}>
                        <Heading size={'xl'}>Stores</Heading>
                        <Box
                            className={
                                'p-3 mt-5 h-52 w-full rounded-xl bg-purple-300 flex flex-col'
                            }
                        >
                            <Heading size={'md'}>Featured Stores</Heading>
                        </Box>
                    </HPaddedView>
                    <HPaddedView
                        className={
                            'flex flex-row flex-wrap gap-5 justify-between pb-5 mt-5 '
                        }
                    >
                        <Link
                            href={'/admin/store/store-1'}
                            className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                        >
                            <StoreCard
                                title={'Bonton Store'}
                                imageURL={
                                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJRCljojTuUqmiVUEElh_Uv8betOF9NhfhcA&s'
                                }
                                soldItems={7539}
                                ratings={3.8}
                                reviews={42}
                            />
                        </Link>
                        <Link
                            href={'/admin/store/store-1'}
                            className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                        >
                            <StoreCard
                                title={'Royal Jewellery'}
                                imageURL={
                                    'https://www.designmantic.com/images/industry/jewelry/dm-jewelry-06.jpg'
                                }
                                soldItems={1204}
                                ratings={4.8}
                                reviews={86}
                            />
                        </Link>
                        <Link
                            href={'/admin/store/store-1'}
                            className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                        >
                            <StoreCard
                                title={'Swarovski'}
                                imageURL={
                                    'https://cdn.logojoy.com/wp-content/uploads/2018/07/20170115/jewelry131.png'
                                }
                                soldItems={114552}
                                ratings={4.5}
                                reviews={13560}
                            />
                        </Link>
                        <Link
                            href={'/admin/store/store-1'}
                            className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                        >
                            <StoreCard
                                title={'Jewelly'}
                                imageURL={
                                    'https://media.istockphoto.com/id/1341535762/vector/jewelry-logo-calligraphy-design.jpg?s=612x612&w=0&k=20&c=aHPvleHcxgjOfT69TQLriUuFgsLKmdS1gZrPBBGGbsA='
                                }
                                soldItems={6432}
                                ratings={4.2}
                                reviews={1360}
                            />
                        </Link>
                        <Link
                            href={'/admin/store/store-1'}
                            className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}
                        >
                            <StoreCard
                                title={'Bonton Store'}
                                imageURL={
                                    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJRCljojTuUqmiVUEElh_Uv8betOF9NhfhcA&s'
                                }
                                soldItems={7539}
                                ratings={3.8}
                                reviews={42}
                            />
                        </Link>
                    </HPaddedView>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}

const styles = StyleSheet.create({
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute'
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8
    }
});
