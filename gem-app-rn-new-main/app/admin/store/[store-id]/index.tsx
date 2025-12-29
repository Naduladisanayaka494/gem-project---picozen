import { Image } from 'expo-image';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    View
} from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import Searchbar from '@/components/ui/searchbar';
import HPaddedView from '@/components/ui/HPaddedView';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Heading } from '@/components/ui/heading';
import StoreHero from '@/components/ui/store/store-hero';
import FloatingSection from '@/components/ui/FloatingSection';
import StoreBadge from '@/components/ui/StoreBadge';
import {
    ChevronRight,
    HandCoins,
    Megaphone,
    MessageSquareQuote,
    Phone,
    PhoneCall,
    Star,
    TicketPercent,
    UserRoundCheck,
    UserRoundX,
    UsersRound,
    UserX
} from 'lucide-react-native';
import { Box } from '@/components/ui/box';
import clsx from 'clsx';
import { Text } from '@/components/ui/text';
import { ChevronRightIcon, Icon } from '@/components/ui/icon';
import AdvertCard from '@/components/ui/advert-card';
import { Divider } from '@/components/ui/divider';
import InfoRow from '@/components/ui/InfoRow';
import { Switch } from '@/components/ui/switch';

function TabButton(props: {
    title: string;
    onPress?: () => void;
    isSelected?: boolean;
}) {
    return (
        <Pressable
            onPress={props.onPress}
            className={clsx({
                'w-28 rounded-lg flex flex-row items-center justify-center': true,
                'h-12 border-[1px]': true,
                'bg-primary-200 border-primary-400': props.isSelected,
                'bg-[#E3F4F2] border-primary-300': !props.isSelected
            })}
        >
            <Text
                className={clsx({
                    'font-semibold': true,
                    'text-secondary-500': props.isSelected,
                    'text-secondary-300': !props.isSelected
                })}
            >
                {props.title}
            </Text>
        </Pressable>
    );
}

export default function StoreIndex() {
    const localParams = useLocalSearchParams();
    const [isFollowing, setIsFollowing] = useState(false);

    // useEffect(() => {
    //     console.log("local params", localParams)
    // }, [localParams]);

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'mt-5 flex-1 flex flex-col gap-y-5'}>
                    <StoreHero
                        bannerImageURL={
                            'https://i.pinimg.com/originals/28/ab/11/28ab11b28c7565c6c8e61e6b1d2e3d49.jpg'
                        }
                        storeName={'Bonton Store'}
                        isFollowing={isFollowing}
                        onFollowToggle={() => setIsFollowing(!isFollowing)}
                        isAdmin={true}
                    />
                    <HPaddedView>
                        <FloatingSection className={'p-4 mt-5'}>
                            <Box className={'flex flex-row'}>
                                <StoreBadge
                                    icon={<HandCoins />}
                                    value={'100+'}
                                    heading={'Items Sold'}
                                    className={'mx-auto'}
                                />
                                <StoreBadge
                                    icon={<Star />}
                                    value={'4.3'}
                                    heading={'Rating'}
                                    className={'mx-auto'}
                                />
                                {/*<StoreBadge*/}
                                {/*    icon={<MessageSquareQuote/>}*/}
                                {/*    value={"1345"}*/}
                                {/*    heading={"Reviews"}*/}
                                {/*/>*/}
                                <StoreBadge
                                    icon={<UserRoundCheck />}
                                    value={'3.2K'}
                                    heading={'Followers'}
                                    className={'mx-auto'}
                                />
                            </Box>
                        </FloatingSection>
                    </HPaddedView>
                    <HPaddedView className={'mt-5'}>
                        <FloatingSection className={'flex flex-col'}>
                            <Heading size={'md'} className={'px-4 py-2'}>
                                Store Privileges
                            </Heading>
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<PhoneCall size={20} />}
                                value={'Public Contact Info'}
                                rightIcon={
                                    <Switch size="sm" isDisabled={false} />
                                }
                                onPress={() => {
                                    // router.navigate("/store/my-store")
                                }}
                            />
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<Megaphone size={20} />}
                                value={'Post Advertisements'}
                                rightIcon={
                                    <Switch size="sm" isDisabled={false} />
                                }
                            />
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<TicketPercent size={20} />}
                                value={'Offers'}
                                rightIcon={
                                    <Switch size="sm" isDisabled={false} />
                                }
                            />
                        </FloatingSection>
                    </HPaddedView>
                    <HPaddedView className={'flex flex-row gap-x-3 mt-5'}>
                        <TabButton title={'Storefront'} isSelected />
                        <TabButton title={'Gems'} />
                        <TabButton title={'Jewellery'} />
                    </HPaddedView>
                    <Box className={'flex flex-row mt-10'}>
                        <HPaddedView
                            className={
                                'flex flex-row gap-10 w-full mx-auto max-w-[36rem]'
                            }
                        >
                            <Heading className={'mr-auto'}>
                                Most Viewed Items
                            </Heading>
                            <Icon
                                as={ChevronRightIcon}
                                size={'xl'}
                                className={'ml-auto'}
                            />
                        </HPaddedView>
                    </Box>
                    <HPaddedView
                        className={
                            'flex flex-row flex-wrap gap-5 justify-between mt-5'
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
                                type={'GARNET'}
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
                                type={'GARNET'}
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
                    <Box className={'h-10'}>{/*    Bottom Padding*/}</Box>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
