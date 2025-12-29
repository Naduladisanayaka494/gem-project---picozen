import { useState, useCallback, useEffect } from 'react';
import {
    RefreshControl,
    StyleSheet,
    StatusBar,
    ScrollView,
    FlatList,
    Text
} from 'react-native';

import { ThemedView } from '@/components/ThemedView';
import { Box } from '@/components/ui/box';
import Searchbar from '@/components/ui/searchbar';
import Animated, { useSharedValue, withSpring } from 'react-native-reanimated';
import HPaddedView from '@/components/ui/HPaddedView';
import { Heading } from '@/components/ui/heading';
import { Icon, ChevronRightIcon } from '@/components/ui/icon';
import AdvertCard from '@/components/ui/advert-card';
import SMPostCard from '@/components/ui/SMPostCard';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Spinner } from '@/components/ui/spinner';
import colors from 'tailwindcss/colors';
import { useRouter } from 'expo-router';
import Carousel from 'react-native-reanimated-carousel';
import { Dimensions } from 'react-native';
import { Image } from '@/components/ui/image';
import FeaturedOffersCard from '@/components/ui/FeaturedOffersCard';

const defaultDataWith6Colors = [
    'https://images.stockcake.com/public/b/6/b/b6b23f44-8e96-4f36-ba43-a0d551842b01_large/mystical-blue-gem-stockcake.jpg',
    'https://images.stockcake.com/public/1/d/5/1d5027c5-cf14-42b9-b6cd-b5a728aea2d7_large/holding-blue-gem-stockcake.jpg',
    'https://cdn0.weddingwire.in/article/1142/original/1280/jpg/62411-designer-jewellery-sabyasachijewlry-clunky.jpeg',
    'https://theglossarymagazine.com/wp-content/uploads/Atelier_Cascade-_2023_Necklace_P_17176_Earring_E_4411R_WG_AkoyaPearlWhite_Diamond_ParaibaTourmaline_crop_RGB.webp',
    'https://www.orsini.co.nz/cdn/shop/files/Mobile_16_9_Image_of_Pomellato_Nudo_Jewellery_with_Diamonds_and_Gemstones_caeaa0e6-f82e-405e-8b3c-2c43e2b3c6ed_1600x.png?v=1726629927',
    'https://cdn.shopify.com/s/files/1/0273/4214/3566/files/Untitled_design_50.jpg?v=1633109997',
    'https://images.lifestyleasia.com/wp-content/uploads/sites/7/2020/02/10200625/raniwala1881_79369620_132003348245924_2867901888302595926_n-e1581336414488-835x900.jpg'
];

export default function HomeScreen() {
    const screenWidth = Dimensions.get('window').width;
    const carouselHeight = Math.round((screenWidth / 9) * 11);

    const router = useRouter();

    const [showActionsheet, setShowActionSheet] = useState(false);
    const handleClose = () => setShowActionSheet(false);
    const width = useSharedValue(100);

    const [isRefreshing, setIsRefreshing] = useState(false);
    const onRefresh = useCallback(() => {
        setIsRefreshing(true);
        setTimeout(() => {
            setIsRefreshing(false);
        }, 2000);
    }, []);

    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const onLoadingMore = useCallback(() => {
        setIsLoadingMore(true);
        setTimeout(() => {
            setIsLoadingMore(false);
        }, 2000);
    }, []);

    const progress = useSharedValue<number>(0);

    return (
        <CustomSafeAreaView>
            <ScrollView
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={onRefresh}
                    />
                }
                onScrollEndDrag={() => {
                    console.log('Scroll End drag');
                    onLoadingMore();
                }}
            >
                <ThemedView
                    style={{
                        ...styles.content,
                        paddingBottom: 50
                    }}
                >
                    <HPaddedView>
                        <Searchbar />
                        {/*<MockSearchbar onPress={() => {*/}
                        {/*    console.log("Searchbar Pressed")*/}
                        {/*    router.push("/search");*/}
                        {/*    console.log("Searchbar Pressed")*/}
                        {/*}}/>*/}
                    </HPaddedView>
                    <Box className={''}>
                        <Carousel
                            autoPlay={true}
                            autoPlayInterval={3500}
                            data={defaultDataWith6Colors}
                            height={carouselHeight}
                            loop={true}
                            pagingEnabled={true}
                            snapEnabled={true}
                            width={screenWidth}
                            // style={{
                            //     width: window.width,
                            // }}
                            mode="parallax"
                            modeConfig={{
                                parallaxScrollingScale: 0.9,
                                parallaxScrollingOffset: 50
                            }}
                            onProgressChange={progress}
                            renderItem={(item) => (
                                <FeaturedOffersCard imageURL={item.item} />
                            )}
                        />
                    </Box>
                    <Box className={'flex flex-row mt-10'}>
                        <HPaddedView
                            className={
                                'flex flex-row gap-10 w-full mx-auto max-w-[36rem]'
                            }
                        >
                            <Heading className={'mr-auto'}>Popular Now</Heading>
                            <Icon
                                as={ChevronRightIcon}
                                size={'xl'}
                                className={'ml-auto'}
                            />
                        </HPaddedView>
                    </Box>
                    <HPaddedView
                        className={
                            'flex flex-row flex-wrap gap-5 justify-between'
                        }
                    >
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Emerald Cut Gem'}
                                type={'EMERALD'}
                                price={256000}
                                imageURL={
                                    'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Garnet Gem'}
                                type={'BROOCHES'}
                                price={85000}
                                imageURL={
                                    'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Emerald Cut Gem'}
                                type={'NECKLACES'}
                                price={1300000}
                                imageURL={
                                    'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Emerald Cut Gem'}
                                type={'EMERALD'}
                                price={256000}
                                imageURL={
                                    'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Garnet Gem'}
                                type={'BRACELETS'}
                                price={85000}
                                imageURL={
                                    'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Emerald Cut Gem'}
                                type={'NECKLACES'}
                                price={1300000}
                                imageURL={
                                    'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                id={'1'}
                                title={'Emerald Cut Gem'}
                                type={'EMERALD'}
                                price={256000}
                                imageURL={
                                    'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                }
                            />
                        </Box>
                    </HPaddedView>
                    {/* Centered Listings : Experimental */}
                    {/*<Box className={"flex flex-col"}>*/}
                    {/*    <HPaddedView*/}
                    {/*        className={"flex flex-row gap-5 justify-between max-w-[36rem] w-auto mx-auto"}>*/}
                    {/*        <Box className={"grow shrink"}>*/}
                    {/*            <AdvertCard title={"Emerald Cut Gem"} type={"EMERALD"} price={256000}*/}
                    {/*                        imageURL={"https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg"}/>*/}
                    {/*        </Box>*/}
                    {/*        <Box className={"grow shrink"}>*/}
                    {/*            <AdvertCard title={"Garnet Gem"} type={"GARNET"} price={85000}*/}
                    {/*                        imageURL={"https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg"}/>*/}
                    {/*        </Box>*/}
                    {/*        <Box className={"grow shrink"}>*/}
                    {/*            <AdvertCard title={"Emerald Cut Gem"} type={"NECKLACES"} price={1300000}*/}
                    {/*                        imageURL={"https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg"}/>*/}
                    {/*        </Box>*/}
                    {/*    </HPaddedView>*/}
                    {/*    /!*<HPaddedView className={"flex flex-row gap-5 justify-between max-w-[36rem] mx-auto"}>>*!/*/}
                    {/*    /!*    <Box className={"w-[47.5%] sm:w-[31%] md:w-[24%]"}>*!/*/}
                    {/*    /!*        <AdvertCard title={"Emerald Cut Gem"} type={"EMERALD"} price={256000}*!/*/}
                    {/*    /!*                    imageURL={"https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg"}/>*!/*/}
                    {/*    /!*    </Box>*!/*/}
                    {/*    /!*    <Box className={"w-[47.5%] sm:w-[31%] md:w-[24%]"}>*!/*/}
                    {/*    /!*        <AdvertCard title={"Garnet Gem"} type={"GARNET"} price={85000}*!/*/}
                    {/*    /!*                    imageURL={"https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg"}/>*!/*/}
                    {/*    /!*    </Box>*!/*/}
                    {/*    /!*    <Box className={"w-[47.5%] sm:w-[31%] md:w-[24%]"}>*!/*/}
                    {/*    /!*        <AdvertCard title={"Emerald Cut Gem"} type={"NECKLACES"} price={1300000}*!/*/}
                    {/*    /!*                    imageURL={"https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg"}/>*!/*/}
                    {/*    /!*    </Box>*!/*/}
                    {/*    /!*    <Box className={"w-[47.5%] sm:w-[31%] md:w-[24%]"}>*!/*/}
                    {/*    /!*        <AdvertCard title={"Emerald Cut Gem"} type={"EMERALD"} price={256000}*!/*/}
                    {/*    /!*                    imageURL={"https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg"}/>*!/*/}
                    {/*    /!*    </Box>*!/*/}
                    {/*    /!*</HPaddedView>*!/*/}
                    {/*</Box>*/}
                    <Box className={'flex flex-row mt-6'}>
                        <HPaddedView
                            className={
                                'flex flex-row gap-10 w-full mx-auto max-w-[36rem]'
                            }
                        >
                            <Heading className={'mr-auto'}>Feed</Heading>
                            <Icon
                                as={ChevronRightIcon}
                                size={'xl'}
                                className={'ml-auto'}
                            />
                        </HPaddedView>
                    </Box>
                    <Box className={'flex flex-row'}>
                        <Box
                            className={
                                'flex flex-col md:px-4 gap-10 max-w-[36rem] mx-auto'
                            }
                        >
                            <Box>
                                <SMPostCard
                                    title={'Purple Trillion'}
                                    imageURLs={[
                                        'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                    ]}
                                    description={
                                        'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                                    }
                                    isLiked={false}
                                    ownerName={'Aurielle Jewels'}
                                    ownerAvatarImageURL={
                                        'https://img.freepik.com/premium-vector/luxury-vintage-jewelry-logo-design-with-creative-idea-with-abstract-ring-shape-logo-jewelry-shop-business-company-fashion_607588-11893.jpg?semt=ais_hybrid&w=740'
                                    }
                                    timeString={'1 day ago'}
                                />
                            </Box>
                            <Box>
                                <SMPostCard
                                    title={'Luxurious Jewelry & Gems'}
                                    description={
                                        'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                                    }
                                    isLiked={false}
                                    ownerName={'Opal & Ivy'}
                                    ownerAvatarImageURL={
                                        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDqFAm-zzwc8RyrgcXOzdQlIhLju7GHGx1-Q&s'
                                    }
                                    timeString={'1 day ago'}
                                />
                            </Box>
                            <Box>
                                <SMPostCard
                                    title={'Purple Trillion'}
                                    imageURLs={[
                                        'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg',
                                        'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg'
                                    ]}
                                    description={
                                        'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                                    }
                                    isLiked={false}
                                    ownerName={'Wildstone & Bloom'}
                                    ownerAvatarImageURL={
                                        'https://images-platform.99static.com//8dM9LvtkNbwyBdkgpcdllTSyYYQ=/190x186:820x816/fit-in/590x590/99designs-contests-attachments/103/103206/attachment_103206158'
                                    }
                                    timeString={'1 day ago'}
                                />
                            </Box>
                            <Box>
                                <SMPostCard
                                    title={'Purple Trillion'}
                                    imageURLs={[
                                        'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg',
                                        'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg',
                                        'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg'
                                    ]}
                                    description={
                                        'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                                    }
                                    isLiked={false}
                                    ownerName={'Crystal Fern'}
                                    ownerAvatarImageURL={
                                        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKW3Rr0aqklvilGNMCerqcUXpv9djAwI9nKg&s'
                                    }
                                    timeString={'1 day ago'}
                                />
                            </Box>
                            <Box>
                                <SMPostCard
                                    title={'Purple Trillion'}
                                    imageURLs={[
                                        'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg',
                                        'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg',
                                        'https://fsilverman.com/wp-content/uploads/2018/05/iStock-187148427-alexandrite-gemstone-300x300.jpg',
                                        'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg'
                                    ]}
                                    description={
                                        'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                                    }
                                    isLiked={false}
                                    ownerName={'River & Rock Jewels'}
                                    ownerAvatarImageURL={
                                        'https://static.vecteezy.com/system/resources/previews/007/059/039/non_2x/elegant-luxury-diamond-gem-stone-with-wings-for-jewelry-boutique-store-logo-design-vector.jpg'
                                    }
                                    timeString={'1 day ago'}
                                />
                            </Box>
                            <Box>
                                <SMPostCard
                                    title={'Purple Trillion'}
                                    imageURLs={[
                                        'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                    ]}
                                    description={
                                        'Sapphire, a stunning gemstone, boasts vibrant colors and exceptional durability. Renowned for its luxurious blue hue, it also comes in a rainbow of shades.'
                                    }
                                    isLiked={false}
                                    ownerName={'Sunpetal Stones'}
                                    ownerAvatarImageURL={
                                        'https://www.mozaico.com/cdn/shop/products/MP071.png?v=1667942286'
                                    }
                                    timeString={'1 day ago'}
                                />
                            </Box>
                        </Box>
                    </Box>
                    {/*<HPaddedView>*/}
                    {/*    <FlatList data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}*/}
                    {/*              horizontal={false}*/}
                    {/*              ItemSeparatorComponent={() => <View style={{height: 10, width: 10}}/>}*/}
                    {/*              numColumns={2}*/}
                    {/*              renderItem={item => <Box className={"w-[45%]"}><AdvertCard*/}
                    {/*                  title={"Emerald Cut Gem"}/></Box>}*/}
                    {/*              onScrollEndDrag={() => {*/}
                    {/*                  console.log("scroll end drag")*/}
                    {/*              }}*/}
                    {/*              onEndReached={() => {*/}
                    {/*                  console.log("end reached")*/}
                    {/*              }}*/}
                    {/*    />*/}
                    {/*</HPaddedView>*/}
                </ThemedView>
                {isLoadingMore && (
                    <Box className={'flex flex-row pb-20'}>
                        <Spinner className={'mx-auto text-primary-500'} />
                    </Box>
                )}
            </ScrollView>
        </CustomSafeAreaView>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    header: {
        height: 250,
        overflow: 'hidden'
    },
    stepContainer: {
        gap: 8,
        marginBottom: 8
    },
    content: {
        flex: 1,
        paddingVertical: 8,
        gap: 16
    }
});
