import { Linking } from 'react-native';
import { Box } from '@/components/ui/box';
import {
    Avatar,
    AvatarBadge,
    AvatarFallbackText,
    AvatarImage
} from '@/components/ui/avatar';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Image } from '@/components/ui/image';
import HPaddedView from '@/components/ui/HPaddedView';
import FloatingSection from '@/components/ui/FloatingSection';
import StoreBadge from '@/components/ui/StoreBadge';
import {
    ChevronRight,
    HandCoins,
    Handshake,
    LogOut,
    Mail,
    Megaphone,
    MessageCircleMore,
    MessageSquareQuote,
    ShieldEllipsis,
    ShieldUser,
    SquarePen,
    Star,
    Store,
    TicketPercent,
    User,
    UserRoundCheck
} from 'lucide-react-native';
import { Divider } from '@/components/ui/divider';
import { useCallback, useContext, useRef } from 'react';
import { useNavigation, useRouter } from 'expo-router';
import InfoRow from '@/components/ui/InfoRow';
import { AlertDialogContext } from '@/providers/alert-dialog-provider';
import { AuthContext } from '@/providers/auth-provider';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import LottieView from 'lottie-react-native';
import { Button, ButtonText } from '@/components/ui/button';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useUser } from '@clerk/clerk-expo';
import MyStoreFloatingSection from '@/components/ui/my-store-foating-section';

function useMe() {
    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const { isLoading, data, error } = useQuery({
        queryKey: ['me'],
        queryFn: async () => {
            const data = await restAPIClient.GET('/me', {
                headers: {
                    Authorization: `Bearer ${await getToken()}`
                }
            });
            if (data.error) {
                throw new Error(data.error.message);
            }
            return data.data;
        }
    });

    return {
        isLoading,
        data: data?.data,
        error
    };
}

export default function UserProfileFragment() {
    const router = useRouter();
    const navigation = useNavigation();

    const { alertDialog } = useContext(AlertDialogContext);
    const { signOut, isSignedIn } = useContext(AuthContext);

    const { isLoading, data } = useMe();
    const { user } = useUser();

    const goToWebDashboard = useCallback(async () => {
        await Linking.openURL('https://app-dash.gemxe.com/');
    }, []);

    const openDashboard = useCallback(async () => {
        alertDialog({
            title: 'Go to Account Settings?',
            description: 'You will be redirected to Web browser',
            confirmButtonText: 'Open Account Settings',
            onConfirm: async () => {
                await goToWebDashboard();
            }
        });
    }, [alertDialog, goToWebDashboard]);

    const storeAnimation = useRef<LottieView>(null);

    return (
        <>
            <Box className={'flex flex-col'}>
                <Box className={'w-full h-32 bg-primary-200 flex flex-row'}>
                    <Image
                        className={'w-full h-full'}
                        source={{
                            uri: 'https://w0.peakpx.com/wallpaper/638/259/HD-wallpaper-starr-night-starr-night-blue-thumbnail.jpg'
                        }}
                    />
                </Box>
                {!isLoading && (
                    <Avatar
                        size="2xl"
                        className={'border-4 border-white mx-auto -mt-20'}
                    >
                        <AvatarFallbackText>{data?.name}</AvatarFallbackText>
                        <AvatarImage
                            source={{
                                uri: user?.imageUrl || ''
                            }}
                        />
                    </Avatar>
                )}
                {isLoading && (
                    <Skeleton
                        className={
                            'w-32 h-32 border-4 mx-auto border-white -mt-20 rounded-full'
                        }
                    />
                )}
                <Box className={'flex flex-row mt-3'}>
                    {!isLoading && (
                        <Heading className={'mx-auto'}>{data?.name}</Heading>
                    )}
                    {isLoading && (
                        <Skeleton className={'w-20 h-6 mx-auto rounded-lg'} />
                    )}
                </Box>
            </Box>
            {data?.hasStore && (
                <HPaddedView className={'mt-5'}>
                    <MyStoreFloatingSection />
                </HPaddedView>
            )}
            <HPaddedView className={'mt-5'}>
                <FloatingSection className={'flex flex-col'}>
                    <Heading size={'md'} className={'px-4 py-2'}>
                        General
                    </Heading>
                    <Divider className="my-0.5" />
                    <InfoRow
                        isLoading={isLoading}
                        leftIcon={<User size={20} />}
                        value={data?.name}
                        rightIcon={<SquarePen size={18} />}
                        onPress={openDashboard}
                    />
                    <Divider className="my-0.5" />
                    <InfoRow
                        isLoading={isLoading}
                        leftIcon={<Mail size={20} />}
                        value={data?.email}
                        rightIcon={<SquarePen size={18} />}
                        onPress={openDashboard}
                    />
                </FloatingSection>
            </HPaddedView>
            <HPaddedView className={'mt-5'}>
                <FloatingSection className={'flex flex-col'}>
                    <Heading size={'md'} className={'px-4 py-2'}>
                        Personal
                    </Heading>
                    <Divider className="my-0.5" />
                    <InfoRow
                        isLoading={isLoading}
                        leftIcon={<TicketPercent size={20} />}
                        value={'Sent Offers'}
                        rightIcon={<ChevronRight size={18} />}
                        notificationsCount={1}
                    />
                    <Divider className="my-0.5" />
                    <InfoRow
                        isLoading={isLoading}
                        leftIcon={<ShieldUser size={20} />}
                        value={'Contact Admin'}
                        rightIcon={<ChevronRight size={18} />}
                        onPress={() => {
                            const number = '07123456789';
                            const url = `https://wa.me/${number}`;

                            alertDialog({
                                title: 'Contact Admin through WhatsApp?',
                                description:
                                    'You will be redirected to WhatsApp to contact GemXe Admins',
                                confirmButtonText: 'Open WhatsApp',
                                onConfirm: async () => {
                                    const supported =
                                        await Linking.canOpenURL(url);
                                    if (supported) {
                                        await Linking.openURL(url); // opens in Twitter app
                                    } else {
                                        await Linking.openURL(
                                            `https://wa.me/${number}`
                                        ); // fallback to browser
                                    }
                                }
                            });
                        }}
                    />
                </FloatingSection>
            </HPaddedView>
            {!isLoading && (
                <HPaddedView className={'mt-5'}>
                    <FloatingSection className={'flex flex-col'}>
                        <Heading size={'md'} className={'px-4 py-2'}>
                            Store
                        </Heading>
                        <Divider className="my-0.5" />
                        {data?.hasStore === false && (
                            <Box className={'px-4 pb-5'}>
                                <LottieView
                                    autoPlay
                                    ref={storeAnimation}
                                    style={{
                                        width: 150,
                                        height: 150,
                                        backgroundColor: '#FFF',
                                        marginLeft: 'auto',
                                        marginRight: 'auto'
                                    }}
                                    source={require('@/assets/lottie/store.json')}
                                />
                                <Button
                                    variant="link"
                                    action={'default'}
                                    className={'my-2'}
                                    size={'lg'}
                                    onPress={() => {
                                        router.navigate('/create/store');
                                        console.log('Create Store nav');
                                    }}
                                >
                                    <ButtonText className={'!text-blue-500'}>
                                        Create a Store to sell
                                    </ButtonText>
                                </Button>
                            </Box>
                        )}
                        {data?.hasStore && (
                            <>
                                <InfoRow
                                    leftIcon={<Store size={20} />}
                                    value={'My Store'}
                                    rightIcon={<ChevronRight size={18} />}
                                    notificationsCount={3}
                                    onPress={() => {
                                        router.navigate('/account/my-store');
                                    }}
                                />
                                <Divider className="my-0.5" />
                                <InfoRow
                                    leftIcon={<Megaphone size={20} />}
                                    value={'My Ads'}
                                    rightIcon={<ChevronRight size={18} />}
                                    onPress={() => {
                                        router.push('/account/my-store');
                                        router.push('/account/my-store/my-ads');
                                    }}
                                />
                                <Divider className="my-0.5" />
                                <InfoRow
                                    leftIcon={<Handshake size={20} />}
                                    value={'Incoming Offers'}
                                    rightIcon={<ChevronRight size={18} />}
                                    notificationsCount={3}
                                    onPress={() => {
                                        router.navigate(
                                            '/account/my-store/offers'
                                        );
                                    }}
                                />
                            </>
                        )}
                    </FloatingSection>
                </HPaddedView>
            )}
            <HPaddedView className={'mt-5 pb-10'}>
                <FloatingSection className={'flex flex-col'}>
                    <InfoRow
                        isLoading={isLoading}
                        leftIcon={<LogOut stroke={'#FF5353'} size={20} />}
                        value={<Text className={'text-red-500'}>Logout</Text>}
                        onPress={() => {
                            alertDialog({
                                title: 'Logout ?',
                                description:
                                    'You will be logged out, you can still browse advertisements',
                                confirmButtonColor: 'negative',
                                confirmButtonText: 'Logout',
                                onConfirm: async () => {
                                    await signOut();
                                }
                            });
                        }}
                    />
                </FloatingSection>
            </HPaddedView>
        </>
    );
}
