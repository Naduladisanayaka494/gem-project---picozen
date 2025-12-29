import FloatingSection from '@/components/ui/FloatingSection';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { formatShortCurrency } from '@/util';
import { Button } from '@/components/ui/button';
import { Alert } from 'react-native';
import { useContext } from 'react';
import { AlertDialogContext } from '@/providers/alert-dialog-provider';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { BackendOfferStatus, type UIOfferState } from '@/types/ui-offer-state';
import { getOfferDifference } from '@/util/get-offer-difference';
import { Spinner } from '@/components/ui/spinner';

function mapStatusToCardStatus(status: BackendOfferStatus) {
    switch (status) {
        case 'OPEN':
            return 'Initial Offer';
        case 'ACCEPTED_BY_SELLER':
            return 'Accepted by You';
        case 'REJECTED_BY_SELLER':
            return 'Rejected by You';
        case 'COUNTERED_BY_SELLER':
            return 'Countered by You';
        case 'ACCEPTED_BY_BUYER':
            return 'Accepted by Buyer';
        case 'REJECTED_BY_BUYER':
            return 'Rejected by Buyer';
        default:
            return 'Archived';
    }
}

function statusToClass(status: BackendOfferStatus) {
    switch (status) {
        case 'OPEN':
            return 'bg-primary-200';
        case 'ACCEPTED_BY_SELLER':
            return 'bg-green-200';
        case 'REJECTED_BY_SELLER':
            return 'bg-red-200 ';
        case 'COUNTERED_BY_SELLER':
            return 'bg-orange-200';
        case 'ACCEPTED_BY_BUYER':
            return 'bg-green-200';
        case 'REJECTED_BY_BUYER':
            return 'bg-red-200';
        default:
            return 'bg-gray-200';
    }
}

function statusToTextClass(status: BackendOfferStatus) {
    switch (status) {
        case 'OPEN':
            return 'font-medium';
        case 'ACCEPTED_BY_SELLER':
            return '!text-green-700 text-medium';
        case 'REJECTED_BY_SELLER':
            return '!text-red-700 text-medium';
        case 'COUNTERED_BY_SELLER':
            return '!text-orange-700 text-medium';
        case 'ACCEPTED_BY_BUYER':
            return '!text-green-700 text-medium';
        case 'REJECTED_BY_BUYER':
            return '!text-red-700 text-medium';
        default:
            return 'text-gray-200 text-medium';
    }
}

export default function OfferAnswerCard(props: {
    listedPrice: number;
    offeredPrice: number;
    counteredPrice?: number;
    userImageURL: string;
    userName: string;
    title: string;
    status: BackendOfferStatus;
    advertType: 'gem' | 'jewellery';
    advertId: string;
    offerOwnerId: string;
}) {
    const { restAPIClient, getToken } = useContext(RestAPIContext);
    const { alertDialog } = useContext(AlertDialogContext);
    const queryClient = useQueryClient();
    const router = useRouter();

    const { isPending: isCounterMutationPending, mutate: counterMutate } =
        useMutation({
            mutationFn: async (counterPrice: number) => {
                const apiURL =
                    props.advertType === 'gem'
                        ? '/gem-adverts/{advertId}/offer/seller-respond'
                        : '/jewellery-adverts/{advertId}/offer/seller-respond';

                const data = restAPIClient.PUT(apiURL, {
                    headers: {
                        Authorization: `Bearer ${await getToken()}`
                    },
                    params: {
                        path: {
                            advertId: props.advertId
                        },
                        query: {
                            offerSenderId: props.offerOwnerId
                        }
                    },
                    body: {
                        type: 'counter',
                        counterPrice: counterPrice
                    }
                });
            },
            onSuccess: async (data) => {
                await queryClient.invalidateQueries({
                    queryKey: ['my-store-gem-offers']
                });
                router.navigate('/account/my-store/offers');
            }
        });

    const {
        isPending: isCancelCounterMutationPending,
        mutate: cancelCounterMutate
    } = useMutation({
        mutationFn: async (counterPrice: number) => {
            // const apiURL =
            //     props.advertType === 'gem'
            //         ? '/gem-adverts/{advertId}/offer/seller-respond'
            //         : '/jewellery-adverts/{advertId}/offer/seller-respond';
            //
            // const data = restAPIClient.PUT(apiURL, {
            //     headers: {
            //         Authorization: `Bearer ${await getToken()}`
            //     },
            //     params: {
            //         path: {
            //             advertId: props.advertId
            //         },
            //         query: {
            //             offerSenderId: props.offerOwnerId
            //         }
            //     },
            //     body: {
            //         type: 'counter',
            //         counterPrice: counterPrice
            //     }
            // });
        },
        onSuccess: async (data) => {
            await queryClient.invalidateQueries({
                queryKey: ['my-store-gem-offers']
            });
            router.navigate('/account/my-store/offers');
        }
    });

    return (
        <FloatingSection className={'w-full flex flex-col p-3'}>
            <Box className={'flex flex-row'}>
                <Box className={'flex flex-row items-center gap-x-2'}>
                    <Heading size={'lg'}>Offer By {props.userName}</Heading>
                    <Box className={'flex flex-row'}>
                        <Box
                            className={`shrink px-3 flex flex-row items-center justify-center py-0.5 rounded-full ${statusToClass(props.status)}`}
                        >
                            <Text
                                className={`my-auto ${statusToTextClass(props.status)}`}
                            >
                                {mapStatusToCardStatus(props.status)}
                            </Text>
                        </Box>
                    </Box>
                </Box>
            </Box>
            <Box className={'flex flex-row gap-x-2 items-center mt-2'}>
                <Heading className={'mt-2 my-auto'}>
                    {formatShortCurrency(props.listedPrice)} (
                    {formatShortCurrency(props.offeredPrice, false)})
                </Heading>
            </Box>
            <Text className={'my-1'}>
                <Text className={'font-bold '}>
                    {getOfferDifference(props.listedPrice, props.offeredPrice)}
                </Text>{' '}
                than listed price
            </Text>
            {props.status === 'OPEN' && (
                <Box className={'flex flex-col gap-y-3 justify-between mt-2'}>
                    <Button
                        variant={'outline'}
                        action={'negative'}
                        className={'flex flex-row px-6 py-2 rounded-lg'}
                        onPress={() => {
                            alertDialog({
                                title: 'Reject Offer?',
                                description:
                                    'Are you sure you want to reject this offer? You will not be able to counter this offer again.',
                                confirmButtonText: 'Reject',
                                confirmButtonColor: 'negative',
                                onConfirm: async () => {
                                    const apiURL =
                                        props.advertType === 'gem'
                                            ? '/gem-adverts/{advertId}/offer/seller-respond'
                                            : '/jewellery-adverts/{advertId}/offer/seller-respond';

                                    try {
                                        const res = await restAPIClient.PUT(
                                            apiURL,
                                            {
                                                headers: {
                                                    Authorization: `Bearer ${await getToken()}`
                                                },
                                                params: {
                                                    path: {
                                                        advertId: props.advertId
                                                    },
                                                    query: {
                                                        offerSenderId:
                                                            props.offerOwnerId
                                                    }
                                                },
                                                body: {
                                                    type: 'finalize',
                                                    accept: false
                                                }
                                            }
                                        );

                                        if (res.error) {
                                            console.log(res.error);
                                            throw new Error(res.error.message);
                                        }

                                        await queryClient.invalidateQueries({
                                            queryKey: ['my-store-gem-offers']
                                        });

                                        router.navigate(
                                            '/account/my-store/offers'
                                        );
                                    } catch (e) {
                                        console.log(e);
                                        //TODO show toast
                                    }
                                }
                            });
                        }}
                    >
                        <Text className={'text-red-500 font-medium mx-auto'}>
                            Reject
                        </Text>
                    </Button>
                    <Button
                        action={'positive'}
                        variant={'outline'}
                        className={'rounded-lg'}
                        onPress={() => {
                            Alert.prompt(
                                'Amount to Counter?',
                                'Enter an amount to counter this offer with',
                                (val) => {
                                    if (val === null) return;
                                    const amount = parseFloat(val);
                                    if (isNaN(amount)) {
                                        Alert.alert(
                                            'Invalid Amount',
                                            'Please enter a valid number'
                                        );
                                        return;
                                    }
                                    counterMutate(amount);
                                },
                                'plain-text'
                            );
                        }}
                    >
                        {!isCounterMutationPending && (
                            <Text>Counter Offer</Text>
                        )}
                        {isCounterMutationPending && <Spinner />}
                    </Button>
                    <Button
                        className={'rounded-lg'}
                        onPress={() => {
                            alertDialog({
                                title: 'Reject Offer?',
                                description:
                                    'Are you sure you want to reject this offer? You will not be able to counter this offer again.',
                                confirmButtonText: 'Accept Offer',
                                onConfirm: async () => {
                                    const apiURL =
                                        props.advertType === 'gem'
                                            ? '/gem-adverts/{advertId}/offer/seller-respond'
                                            : '/jewellery-adverts/{advertId}/offer/seller-respond';

                                    try {
                                        const res = await restAPIClient.PUT(
                                            apiURL,
                                            {
                                                headers: {
                                                    Authorization: `Bearer ${await getToken()}`
                                                },
                                                params: {
                                                    path: {
                                                        advertId: props.advertId
                                                    },
                                                    query: {
                                                        offerSenderId:
                                                            props.offerOwnerId
                                                    }
                                                },
                                                body: {
                                                    type: 'finalize',
                                                    accept: true
                                                }
                                            }
                                        );

                                        if (res.error) {
                                            console.log(res.error);
                                            throw new Error(res.error.message);
                                        }

                                        await queryClient.invalidateQueries({
                                            queryKey: ['my-store-gem-offers']
                                        });

                                        router.navigate(
                                            '/account/my-store/offers'
                                        );
                                    } catch (e) {
                                        console.log(e);
                                        //TODO show toast
                                    }
                                }
                            });
                        }}
                    >
                        <Text>Accept Offer</Text>
                    </Button>
                </Box>
            )}
            {props.status === 'COUNTERED_BY_SELLER' && (
                <Box className={'flex flex-col gap-y-3'}>
                    <Text>
                        Counter Amount -{' '}
                        <Text className={'font-bold text-orange-600'}>
                            {formatShortCurrency(props.counteredPrice || 0)}
                        </Text>
                    </Text>
                    <Button
                        action={'negative'}
                        variant={'outline'}
                        className={'rounded-lg'}
                        onPress={() => {
                            alertDialog({
                                title: 'Cancel Counter?',
                                description:
                                    'The offer will be deleted automatically.',
                                confirmButtonText: 'Cancel Counter Offer',
                                confirmButtonColor: 'negative',
                                onConfirm: async () => {
                                    const apiURL =
                                        props.advertType === 'gem'
                                            ? '/seller/gem-offers/cancel'
                                            : '/seller/gem-offers/cancel';

                                    try {
                                        const res = await restAPIClient.PUT(
                                            apiURL,
                                            {
                                                headers: {
                                                    Authorization: `Bearer ${await getToken()}`
                                                },
                                                params: {
                                                    query: {
                                                        advertId:
                                                            props.advertId,
                                                        userId: props.offerOwnerId
                                                    }
                                                }
                                            }
                                        );

                                        if (res.error) {
                                            console.log(res.error);
                                            throw new Error(res.error.message);
                                        }

                                        await queryClient.invalidateQueries({
                                            queryKey: ['my-store-gem-offers']
                                        });

                                        router.navigate(
                                            '/account/my-store/offers'
                                        );
                                    } catch (e) {
                                        console.log(e);
                                        //TODO show toast
                                    }
                                }
                            });
                        }}
                    >
                        {!isCancelCounterMutationPending && (
                            <Text className={'text-red-500'}>
                                Cancel Counter
                            </Text>
                        )}
                        {isCancelCounterMutationPending && <Spinner />}
                    </Button>
                </Box>
            )}
        </FloatingSection>
    );
}
