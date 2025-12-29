import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Alert
} from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import Searchbar from '@/components/ui/searchbar';
import HPaddedView from '@/components/ui/HPaddedView';
import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Heading } from '@/components/ui/heading';
import { Box } from '@/components/ui/box';
import {
    MapPin,
    Star,
    PhoneCall,
    MessageCircleMore
} from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { Image } from '@/components/ui/image';
import GemAdvertImage from '@/components/ui/GemAdvertImage';
import { formatCurrency } from '@/util';
import CollapsibleText from '@/components/ui/CollapsibleText';
import GemTypeBadge from '@/components/ui/gem-badges/GemTypeBadge';
import GemWeightBadge from '@/components/ui/gem-badges/GemWeightBadge';
import GemQualityBadge from '@/components/ui/gem-badges/GemQualityBadge';
import GemCutBadge from '@/components/ui/gem-badges/GemCutBadge';
import GemColorBadge from '@/components/ui/gem-badges/GemColorBadge';
import GemOriginBadge from '@/components/ui/gem-badges/GemOriginBadge';
import ProductDetailBadge from '@/components/ui/ProductDetailBadge';
import ProductPageStoreCard from '@/components/ProductPageStoreCard';

export default function GemAdvertScreen() {
    const localParams = useLocalSearchParams();

    useEffect(() => {
        console.log('local params', localParams);
    }, [localParams]);

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <HPaddedView className={'mt-2'}>
                    <Searchbar />
                </HPaddedView>
                <ScrollView className={'mt-5 flex-1'}>
                    <HPaddedView>
                        <Heading>Purple Trillion</Heading>
                        <Box className={'py-2 flex flex-row gap-x-4'}>
                            <Box className={'flex flex-row gap-x-2 my-auto'}>
                                <Image
                                    className={'rounded-full h-10 w-10'}
                                    source={{
                                        uri: 'https://img.freepik.com/free-vector/elegant-diamond-logo_23-2148625880.jpg?semt=ais_hybrid&w=740'
                                    }}
                                />
                                <Text
                                    className={
                                        'text-typography-700 my-auto text-lg'
                                    }
                                >
                                    By Arthur’s Gems
                                </Text>
                            </Box>
                            <Box className={'flex flex-row gap-x-2 my-auto'}>
                                <MapPin />
                                <Text className={'text-typography-700 text-lg'}>
                                    Nugegoda
                                </Text>
                            </Box>
                        </Box>
                    </HPaddedView>
                    <GemAdvertImage
                        imageURLs={[
                            'https://m.media-amazon.com/images/I/71e+-vHSGsL.jpg',
                            'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg',
                            'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg',
                            'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg',
                            'https://cdn.shopify.com/s/files/1/0995/3104/files/Purple_Gemstones_480x480.jpg?v=1692459437',
                            'https://glitterenthusiast.com/cdn/shop/products/Pear_6_600x.png?v=1647037425',
                            'https://www.gemsociety.org/wp-content/uploads/2023/07/18K-Yellow-Gold-Octagon-Amethyst-and-Diamond-Ring-James-Allen.jpg',
                            'https://cdn.jewelrythis.com/uploads/2021/02/IMG_20191022_090311-1-scaled-400x400.jpg'
                        ]}
                        gemColor={'PURPLE'}
                    />
                    <HPaddedView
                        className={'flex flex-row mt-5 justify-between'}
                    >
                        <Heading className={'text-2xl my-auto'}>
                            {formatCurrency(256000)}
                        </Heading>
                        <Box className={'my-auto flex flex-row gap-x-2'}>
                            <Star
                                color={'#FFE500'}
                                fill={'#FFE500'}
                                className={'my-auto'}
                            />
                            <Text className={'text-typography-700 text-xl'}>
                                4.5 (17)
                            </Text>
                        </Box>
                    </HPaddedView>
                    <HPaddedView
                        className={'flex flex-row mt-5 justify-between'}
                    >
                        <Pressable
                            onPress={() => {
                                Alert.prompt('Enter amount to offer?');
                            }}
                        >
                            <Heading className={'text-[#336CBC] text-xl'}>
                                Send an Offer
                            </Heading>
                        </Pressable>
                        <Box
                            className={
                                'flex flex-row gap-x-5 text-typography-700'
                            }
                        >
                            <PhoneCall className={'text-typography-700'} />
                            <MessageCircleMore />
                        </Box>
                    </HPaddedView>
                    <HPaddedView className={'flex flex-row mt-5'}>
                        <CollapsibleText
                            className={
                                'text-typography-700 text-lg text-justify'
                            }
                            text={
                                'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                            }
                        />
                    </HPaddedView>
                    <HPaddedView className={'flex flex-col mt-8 gap-y-10'}>
                        <Box className={'flex flex-row w-full'}>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemTypeBadge gemType={'AMETHYST'} />
                            </Box>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemWeightBadge gemCaratWeight={24} />
                            </Box>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemQualityBadge gemQuality={'HIGH'} />
                            </Box>
                        </Box>
                        <Box className={'flex flex-row w-full'}>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemCutBadge gemCut={'TRILLION'} />
                            </Box>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemColorBadge gemColor={'PURPLE'} />
                            </Box>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemOriginBadge gemOrigin={'SRI_LANKA'} />
                            </Box>
                        </Box>
                    </HPaddedView>
                    <HPaddedView className={'flex flex-col mt-16'}>
                        <Box
                            className={
                                'flex flex-col py-10 relative rounded-xl border-[1px] border-typography-300'
                            }
                        >
                            <Box
                                className={
                                    'flex flex-row absolute -top-3.5 w-full'
                                }
                            >
                                <Heading className={'mx-auto bg-white px-4'}>
                                    Other Product Details
                                </Heading>
                            </Box>
                            <Box className={'flex flex-row w-full'}>
                                <Box className={'w-1/2 flex flex-row pl-14'}>
                                    <ProductDetailBadge
                                        heading={'Gemstone Treatment'}
                                        value={'Natural'}
                                    />
                                </Box>
                                <Box className={'w-1/2 flex flex-row pl-14'}>
                                    <ProductDetailBadge
                                        heading={'Shape'}
                                        value={'Rough'}
                                    />
                                </Box>
                            </Box>
                            <Box className={'flex flex-row w-full mt-8'}>
                                <Box className={'w-1/2 flex flex-row pl-14'}>
                                    <ProductDetailBadge
                                        heading={'Certifications'}
                                        value={'GIA, IGS'}
                                    />
                                </Box>
                                <Box className={'w-1/2 flex flex-row pl-14'}>
                                    <ProductDetailBadge
                                        heading={'Clarity'}
                                        value={'Flawless'}
                                    />
                                </Box>
                            </Box>
                        </Box>
                    </HPaddedView>
                    <HPaddedView className={'mt-10 mb-10'}>
                        <ProductPageStoreCard
                            name={"Arthur's Gems"}
                            logoURL={
                                'https://img.freepik.com/free-vector/elegant-diamond-logo_23-2148625880.jpg?semt=ais_hybrid&w=740'
                            }
                            isFollowed={false}
                            onFollowUnfollow={() => {}}
                            rating={3.5}
                            productsSold={1300}
                            numberOfReviews={18}
                            reviewsDistribution={[0, 5, 15, 10, 70]}
                        />
                    </HPaddedView>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
