import {
    KeyboardAvoidingView,
    Linking,
    Platform,
    ScrollView
} from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import HPaddedView from '@/components/ui/HPaddedView';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Heading } from '@/components/ui/heading';
import StoreHero from '@/components/ui/store/store-hero';
import FloatingSection from '@/components/ui/FloatingSection';
import {
    ChevronRight,
    Handshake,
    Megaphone,
    PhoneCall,
    ShieldUser,
    TicketPercent
} from 'lucide-react-native';
import { Box } from '@/components/ui/box';
import { Divider } from '@/components/ui/divider';
import InfoRow from '@/components/ui/InfoRow';
import MyStoreFloatingSection from '@/components/ui/my-store-foating-section';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useQuery } from '@tanstack/react-query';
import { Switch } from '@/components/ui/switch';
import { AlertDialogContext } from '@/providers/alert-dialog-provider';

export default function MyStoreIndex() {
    const [isFollowing, setIsFollowing] = useState(false);
    const router = useRouter();
    const { alertDialog } = useContext(AlertDialogContext);

    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const { isLoading, data, error } = useQuery({
        queryKey: ['my-store'],
        queryFn: async () => {
            const data = await restAPIClient.GET('/seller/store', {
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

    //Note: add a return here or loader if needed.

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'mt-5 flex-1 flex flex-col gap-y-5'}>
                    <StoreHero
                        logoImageURL={`${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${data?.data.logoFileId}`}
                        bannerImageURL={`${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${data?.data.bannerFileId}`}
                        storeId={data?.data.id || ''}
                        storeName={data?.data.title || ''}
                        description={data?.data.description || ''}
                        phoneNumber={data?.data.phone || ''}
                        country={data?.data.country || ''}
                        isFollowing={isFollowing}
                        onFollowToggle={() => setIsFollowing(!isFollowing)}
                        isMyStore={true}
                    />
                    <HPaddedView className={'mt-5'}>
                        <MyStoreFloatingSection />
                    </HPaddedView>
                    <HPaddedView className={'mt-5'}>
                        <FloatingSection className={'flex flex-col'}>
                            <Heading size={'md'} className={'px-4 py-2'}>
                                General
                            </Heading>
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<Megaphone size={20} />}
                                value={'My Ads'}
                                rightIcon={<ChevronRight size={18} />}
                                onPress={() => {
                                    router.navigate('/account/my-store/my-ads');
                                }}
                            />
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<Handshake size={20} />}
                                value={'Offers'}
                                rightIcon={<ChevronRight size={18} />}
                                notificationsCount={3}
                                onPress={() => {
                                    router.navigate('/account/my-store/offers');
                                }}
                            />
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
                                value={`Public Contact Info (${data?.data?.publicContactInfoEnabled ? 'Enabled' : 'Disabled'})`}
                                rightIcon={
                                    <Switch
                                        size="sm"
                                        value={
                                            data?.data?.publicContactInfoEnabled
                                        }
                                    />
                                }
                            />
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<Megaphone size={20} />}
                                value={`Post Advertisements (${data?.data?.postAdvertisementsEnabled ? 'Enabled' : 'Disabled'})`}
                                rightIcon={
                                    <Switch
                                        size="sm"
                                        value={
                                            data?.data
                                                ?.postAdvertisementsEnabled
                                        }
                                    />
                                }
                            />
                            <Divider className="my-0.5" />
                            <InfoRow
                                leftIcon={<TicketPercent size={20} />}
                                value={`Offers (${data?.data?.offersEnabled ? 'Enabled' : 'Disabled'})`}
                                rightIcon={
                                    <Switch
                                        size="sm"
                                        value={data?.data?.offersEnabled}
                                    />
                                }
                            />
                        </FloatingSection>
                    </HPaddedView>
                    <HPaddedView className={'mt-5'}>
                        <FloatingSection className={'flex flex-col'}>
                            <Heading size={'md'} className={'px-4 py-2'}>
                                Reach-out to Admin
                            </Heading>
                            <Divider className="my-0.5" />
                            <InfoRow
                                isLoading={isLoading}
                                leftIcon={<ShieldUser size={20} />}
                                value={'Contact Admin'}
                                description={
                                    'Contact GemXe Admins through WhatsApp to adjust Store Permissions if needed.'
                                }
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
                    <Box className={'h-10'}>{/*    Bottom Padding*/}</Box>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
