import { Pressable, ScrollView, Alert, View } from 'react-native';
import HPaddedView from '@/components/ui/HPaddedView';
import Searchbar from '@/components/ui/searchbar';
import { Heading } from '@/components/ui/heading';
import { Box } from '@/components/ui/box';
import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';
import {
    ArrowLeft,
    MapPin,
    MessageCircleMore,
    PhoneCall,
    Star
} from 'lucide-react-native';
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
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useContext } from 'react';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useQuery } from '@tanstack/react-query';
import type { paths } from '@/types/api-schema';
import createClient from 'openapi-fetch';
import { Skeleton } from '@/components/ui/skeleton';
import { NumberDialogContext } from '@/providers/number-dialog-provider';

type Mode = 'viewer' | 'seller' | 'seller-offer-view' | 'admin';

type CommonAdvertFields = {
    id: string;
    title: string;
    description: string;
    price: number;
    type: string;
    thumbnails: {
        fileId: string;
    }[];
    certificates: {
        fileId: string;
        fileName?: string;
    }[];
};
type AdvertStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

//TS function overloading
async function getData(
    mode: 'viewer',
    client: ReturnType<typeof createClient<paths>>,
    advertId: string,
    token: string
): Promise<{ mode: 'viewer' } & CommonAdvertFields>;
async function getData(
    mode: 'seller',
    client: ReturnType<typeof createClient<paths>>,
    advertId: string,
    token: string
): Promise<{ mode: 'seller' } & CommonAdvertFields & { status: AdvertStatus }>;
async function getData(
    mode: 'seller-offer-view',
    client: ReturnType<typeof createClient<paths>>,
    advertId: string,
    token: string
): Promise<
    { mode: 'seller-offer-view' } & CommonAdvertFields & {
            status: AdvertStatus;
        }
>;
async function getData(
    mode: 'admin',
    client: ReturnType<typeof createClient<paths>>,
    advertId: string,
    token: string
): Promise<{ mode: 'admin' } & CommonAdvertFields & { status: AdvertStatus }>;
async function getData(
    mode: Mode,
    client: ReturnType<typeof createClient<paths>>,
    advertId: string,
    token: string
) {
    switch (mode) {
        case 'viewer':
            const res = await client.GET('/viewer/gem-adverts/{advertId}', {
                params: {
                    path: {
                        advertId: advertId
                    }
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (res.error) {
                throw new Error(res.error.message);
            }
            const data = res.data.data;

            return {
                mode: 'viewer',
                id: data.id,
                title: data.title,
                price: data.price,
                type: data.type,
                thumbnails: data.thumbnails,
                certificates: data.certificates
            };
        case 'seller':
            console.log('token->', token);
            const resSeller = await client.GET(
                '/seller/gem-adverts/{advertId}',
                {
                    params: {
                        path: {
                            advertId: advertId
                        }
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            if (resSeller.error) {
                throw new Error(resSeller.error.message);
            }
            const dataSeller = resSeller.data.data;

            return {
                mode: 'seller',
                id: dataSeller.id,
                title: dataSeller.title,
                price: dataSeller.price,
                type: dataSeller.type,
                thumbnails: dataSeller.thumbnails,
                certificates: dataSeller.certificates,
                status: dataSeller.status
            };
        case 'seller-offer-view':
            const resSeller2 = await client.GET(
                '/seller/gem-adverts/{advertId}',
                {
                    params: {
                        path: {
                            advertId: advertId
                        }
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            if (resSeller2.error) {
                throw new Error(resSeller2.error.message);
            }
            const dataSeller2 = resSeller2.data.data;

            return {
                mode: 'seller-offer-view',
                id: dataSeller2.id,
                title: dataSeller2.title,
                price: dataSeller2.price,
                type: dataSeller2.type,
                thumbnails: dataSeller2.thumbnails,
                certificates: dataSeller2.certificates,
                status: dataSeller2.status
            };
        case 'admin':
            const resAdmin = await client.GET(
                '/seller/gem-adverts/{advertId}',
                {
                    params: {
                        path: {
                            advertId: advertId
                        }
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            if (resAdmin.error) {
                throw new Error(resAdmin.error.message);
            }
            const dataAdmin = resAdmin.data.data;

            return {
                mode: 'admin',
                id: dataAdmin.id,
                title: dataAdmin.title,
                price: dataAdmin.price,
                type: dataAdmin.type,
                thumbnails: dataAdmin.thumbnails,
                certificates: dataAdmin.certificates,
                status: dataAdmin.status
            };
    }
}

export default function GemAdvertPageFragment(props: { mode: Mode }) {
    const localParams = useLocalSearchParams();
    const router = useRouter();
    const advertId = localParams['advert-id'] as string;

    const { restAPIClient, getToken } = useContext(RestAPIContext);
    const { numberDialog } = useContext(NumberDialogContext);

    const { data, isLoading } = useQuery({
        queryKey: ['advert-by-id', advertId],
        queryFn: async () => {
            const token = await getToken();

            if (!token) {
                throw new Error('No token found');
            }

            switch (props.mode) {
                case 'viewer':
                    return await getData(
                        'viewer',
                        restAPIClient,
                        advertId,
                        token
                    );
                case 'seller':
                    return await getData(
                        'seller',
                        restAPIClient,
                        advertId,
                        token
                    );
                case 'seller-offer-view':
                    return await getData(
                        'seller-offer-view',
                        restAPIClient,
                        advertId,
                        token
                    );
                case 'admin':
                    return await getData(
                        'admin',
                        restAPIClient,
                        advertId,
                        token
                    );
            }
        }
    });

    if (isLoading) {
        return (
            <HPaddedView className={'flex flex-col mt-5 gap-y-3'}>
                <Skeleton className={'h-6 w-full rounded-lg'} />
                <Skeleton className={'h-4 w-1/2 rounded-lg '} />
                <Skeleton
                    className={'w-full h-auto aspect-square rounded-lg'}
                />
                <View className={'flex flex-row'}>
                    <Skeleton className={'h-6 w-2/3 rounded-lg'} />
                    <Skeleton className={'h-6 w-12 rounded-lg ml-auto'} />
                </View>
                <Skeleton className={'h-3 w-full rounded-lg mt-8'} />
                <Skeleton className={'h-3 w-full rounded-lg'} />
                <Skeleton className={'h-3 w-full rounded-lg'} />
            </HPaddedView>
        );
    }

    if (data) {
        return (
            <>
                <ScrollView className={'mt-5 flex-1'}>
                    <HPaddedView className={'flex flex-row'}>
                        <Box className={'flex flex-col'}>
                            <Heading>{data.title}</Heading>
                            <Box className={'py-2 flex flex-row gap-x-4'}>
                                <Box
                                    className={'flex flex-row gap-x-2 my-auto'}
                                >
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
                                <Box
                                    className={'flex flex-row gap-x-2 my-auto'}
                                >
                                    <MapPin />
                                    <Text
                                        className={
                                            'text-typography-700 text-lg'
                                        }
                                    >
                                        Nugegoda
                                    </Text>
                                </Box>
                            </Box>
                        </Box>
                    </HPaddedView>
                    <GemAdvertImage
                        imageURLs={
                            data.thumbnails.map(
                                (thumb) =>
                                    `${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${thumb.fileId}`
                            ) || []
                        }
                        gemColor={'PURPLE'}
                    />
                    <HPaddedView
                        className={'flex flex-row mt-5 justify-between'}
                    >
                        <Heading className={'text-2xl my-auto'}>
                            {formatCurrency(data.price)}
                        </Heading>
                        <Box
                            className={
                                'flex flex-row gap-x-5 text-typography-700 ml-auto'
                            }
                        >
                            <PhoneCall className={'text-typography-700'} />
                            <MessageCircleMore />
                        </Box>
                    </HPaddedView>
                    {data.mode === 'viewer' && (
                        <HPaddedView
                            className={'flex flex-row mt-5 justify-between'}
                        >
                            <Pressable
                                onPress={() => {
                                    numberDialog({
                                        title: 'Send Offer',
                                        description:
                                            'Initial Offer : ' +
                                            formatCurrency(data.price),
                                        label: 'Enter amount to offer?',
                                        confirmButtonColor: 'primary',
                                        confirmButtonText: 'Send Offer',
                                        defaultValue: data?.price,
                                        isCurrency: true,
                                        onConfirm: async (offerAmount) => {
                                            console.log('offer', offerAmount);
                                        }
                                    });
                                }}
                            >
                                <Heading className={'text-[#336CBC] text-xl'}>
                                    Send an Offer
                                </Heading>
                            </Pressable>
                        </HPaddedView>
                    )}
                    <HPaddedView className={'flex flex-row mt-5'}>
                        <CollapsibleText
                            className={
                                'text-typography-700 text-lg text-justify'
                            }
                            text={'Test description'}
                        />
                    </HPaddedView>
                    <HPaddedView className={'flex flex-col mt-8 gap-y-10'}>
                        <Box className={'flex flex-row w-full'}>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemTypeBadge gemType={'RUBY'} />
                            </Box>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemWeightBadge gemCaratWeight={24} />
                            </Box>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemQualityBadge gemQuality={'EYE_CLEAN'} />
                            </Box>
                        </Box>
                        <Box className={'flex flex-row w-full'}>
                            <Box
                                className={'w-1/3 flex flex-row justify-center'}
                            >
                                <GemCutBadge gemCut={'FAIR'} />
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
                    {(props.mode === 'viewer' || props.mode === 'admin') && (
                        <HPaddedView className={'mt-10'}>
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
                    )}
                    <Box className={'mb-10'}>{/*  Spacing  */}</Box>
                </ScrollView>
            </>
        );
    }
}
