import React, {
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState
} from 'react';
import BottomSheet, {
    BottomSheetBackdrop,
    BottomSheetView
} from '@gorhom/bottom-sheet';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import HPaddedView from '@/components/ui/HPaddedView';
import { Text } from '@/components/ui/text';
import { Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LayoutGrid, Megaphone } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { NewPostContext } from '@/providers/new-post-provider';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useQuery } from '@tanstack/react-query';
import { AuthContext } from '@/providers/auth-provider';
import { Button, ButtonText } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import LottieView from 'lottie-react-native';

export default function NewPostDrawer() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const { isNewPostDrawerOpen, setIsNewPostDrawerOpen } =
        useContext(NewPostContext);

    const [isNewSelectDrawerFirstOpened, setIsNewSelectDrawerFirstOpened] =
        useState(false);
    const sheetRef = useRef<BottomSheet>(null);

    const renderBackdrop = useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
            />
        ),
        []
    );

    useEffect(() => {
        if (isNewPostDrawerOpen) {
            if (!isNewSelectDrawerFirstOpened) {
                setIsNewSelectDrawerFirstOpened(true);
            } else {
                sheetRef.current?.expand();
            }
        } else {
            sheetRef.current?.close();
        }
    }, [isNewPostDrawerOpen, isNewSelectDrawerFirstOpened]);

    useEffect(() => {
        sheetRef.current?.close();
    });

    const { isSignedIn } = useContext(AuthContext);
    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const { data, isLoading, error } = useQuery({
        queryKey: ['me'],
        queryFn: async () => {
            const token = await getToken();
            if (!token) {
                throw new Error('No token found');
            }
            const res = await restAPIClient.GET('/me', {
                headers: {
                    Authorization: `Bearer ${await getToken()}`
                }
            });

            if (res.response.status !== 200 || !res.data) {
                throw new Error(
                    'Failed to fetch me, status: ' + res.response.status
                );
            }

            const d = res.data.data;

            return {
                name: d.name,
                email: d.email,
                role: d.role,
                hasStore: d.hasStore,
                store: d.store
                    ? {
                          publicContactInfoEnabled:
                              d.store.publicContactInfoEnabled,
                          postAdvertisementsEnabled:
                              d.store.postAdvertisementsEnabled,
                          offersEnabled: d.store.offersEnabled
                      }
                    : undefined
            };
        }
    });

    useEffect(() => {
        console.log('drawer data :', data);
    }, [data]);

    useEffect(() => {
        console.log('drawer error :', error);
        console.log('drawer loading? :', isLoading);
    }, [error, isLoading]);

    const storeAnimation = useRef<LottieView>(null);

    return (
        <>
            {isNewSelectDrawerFirstOpened && (
                <BottomSheet
                    ref={sheetRef}
                    index={0}
                    enableDynamicSizing={true}
                    enablePanDownToClose={true}
                    backdropComponent={renderBackdrop}
                    onClose={() => {
                        // Keyboard.dismiss();
                        setIsNewPostDrawerOpen(false);
                    }}
                >
                    <BottomSheetView
                        className={'p-0'}
                        style={{
                            paddingBottom: insets.bottom + 25
                        }}
                    >
                        {!isSignedIn && (
                            <>
                                <Box className={'flex flex-col relative h-14'}>
                                    <Heading
                                        className={'mx-auto my-auto'}
                                        size={'lg'}
                                    >
                                        Please Sign In to Create a Post
                                    </Heading>
                                </Box>
                                <HPaddedView
                                    className={'flex flex-col gap-y-3'}
                                >
                                    <Text className={'mx-auto'}>
                                        You need to be signed in to create a
                                        post.
                                    </Text>
                                    <Button
                                        onPress={() => {
                                            Haptics.impactAsync(
                                                Haptics.ImpactFeedbackStyle
                                                    .Heavy
                                            );
                                            sheetRef.current?.close();
                                            router.push('/account');
                                        }}
                                    >
                                        <ButtonText>Go to Sign In</ButtonText>
                                    </Button>
                                </HPaddedView>
                            </>
                        )}
                        {isSignedIn && isLoading && (
                            <HPaddedView
                                className={
                                    'flex flex-col items-center justify-center'
                                }
                            >
                                <Spinner className={'pt-10'} />
                            </HPaddedView>
                        )}
                        {isSignedIn && !isLoading && !data?.hasStore && (
                            <>
                                <Box
                                    className={
                                        'flex flex-col relative h-60 justify-center'
                                    }
                                >
                                    <Heading
                                        className={'mx-auto my-auto'}
                                        size={'lg'}
                                    >
                                        Create new Store to Post
                                    </Heading>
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
                                                router.navigate(
                                                    '/create/store'
                                                );
                                                sheetRef.current?.close();
                                            }}
                                        >
                                            <ButtonText
                                                className={'!text-blue-500'}
                                            >
                                                Create a Store to sell
                                            </ButtonText>
                                        </Button>
                                    </Box>
                                </Box>
                            </>
                        )}
                        {isSignedIn && !isLoading && data?.hasStore && (
                            <>
                                <Box className={'flex flex-col relative h-14'}>
                                    <Heading
                                        className={'mx-auto my-auto'}
                                        size={'lg'}
                                    >
                                        Please Select
                                    </Heading>
                                </Box>
                                <HPaddedView>
                                    <Text className={'text-sm mb-3'}>
                                        If you have not created a{' '}
                                        <Text className={'font-bold'}>
                                            Store
                                        </Text>{' '}
                                        earlier you will be prompted to create a{' '}
                                        <Text className={'font-bold'}>
                                            Store
                                        </Text>{' '}
                                        first.
                                    </Text>
                                    <Box
                                        className={
                                            'flex flex-row justify-between'
                                        }
                                    >
                                        <Pressable
                                            onPress={async () => {
                                                Haptics.impactAsync(
                                                    Haptics.ImpactFeedbackStyle
                                                        .Heavy
                                                );
                                                sheetRef.current?.close();
                                                router.push('/create/advert');
                                            }}
                                            className={
                                                'flex flex-col bg-primary-100/50 rounded-xl gap-y-3 w-[48%] p-5'
                                            }
                                        >
                                            <Box className={'mx-auto'}>
                                                <Megaphone
                                                    color={'#066397'}
                                                    size={50}
                                                    strokeWidth={1.2}
                                                    className={
                                                        'mx-auto my-auto'
                                                    }
                                                />
                                            </Box>
                                            <Heading
                                                className={
                                                    'text-[#066397] mx-auto text-xl'
                                                }
                                            >
                                                Advertisement
                                            </Heading>
                                        </Pressable>
                                        <Pressable
                                            onPress={async () => {
                                                Haptics.impactAsync(
                                                    Haptics.ImpactFeedbackStyle
                                                        .Heavy
                                                );
                                                sheetRef.current?.close();
                                                router.push('/create/post');
                                            }}
                                            className={
                                                'flex flex-col bg-primary-100/50 rounded-xl gap-y-3 w-[48%]  p-5'
                                            }
                                        >
                                            <Box className={'mx-auto'}>
                                                <LayoutGrid
                                                    color={'#066397'}
                                                    size={50}
                                                    strokeWidth={1.2}
                                                    className={
                                                        'mx-auto my-auto'
                                                    }
                                                />
                                            </Box>
                                            <Heading
                                                className={
                                                    'text-[#066397] mx-auto text-xl'
                                                }
                                            >
                                                Post
                                            </Heading>
                                        </Pressable>
                                    </Box>
                                </HPaddedView>
                            </>
                        )}
                    </BottomSheetView>
                </BottomSheet>
            )}
        </>
    );
}
