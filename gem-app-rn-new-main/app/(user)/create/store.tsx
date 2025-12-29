import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Text } from '@/components/ui/text';
import LottieView from 'lottie-react-native';
import { useContext, useEffect, useRef } from 'react';
import HPaddedView from '@/components/ui/HPaddedView';
import { Heading } from '@/components/ui/heading';
import { useAppForm } from '@/components/ui/forms';
import { capitalCase } from 'change-case';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { OverallStatus } from '@/components/ui/forms/FormWrappedImagePicker';
import { useRouter } from 'expo-router';
import { RestAPIContext } from '@/providers/rest-api-provider';

const formSchema = z.object({
    title: z.string().min(3, 'Title must be at least 10 characters long'),
    description: z
        .string()
        .min(20, 'Description must be at least 20 characters long'),
    phoneNumber: z.string().refine(
        (val) => {
            const phoneNumber = parsePhoneNumberFromString(val, 'LK');
            return phoneNumber?.isValid() ?? false;
        },
        {
            message: 'Invalid phone number'
        }
    ),
    logo: z
        .object({
            status: z.enum(OverallStatus),
            uploadedIds: z
                .array(z.string())
                .nonempty('Logo is required')
                .optional()
        })
        .refine(
            (val) => {
                if (
                    val.status === OverallStatus.done &&
                    val.uploadedIds?.length === 0
                ) {
                    return false;
                }
                return true;
            },
            {
                message: 'Logo is required'
            }
        ),
    country: z.string().nonempty('Country is required'),
    banner: z
        .object({
            status: z.enum(OverallStatus),
            uploadedIds: z
                .array(z.string())
                .nonempty('Banner is required')
                .optional()
        })
        .refine(
            (val) => {
                if (
                    val.status === OverallStatus.done &&
                    val.uploadedIds?.length === 0
                ) {
                    return false;
                }
                return true;
            },
            {
                message: 'Banner is required'
            }
        )
});

// A helper to extract the error string from any field
function getFieldError(field: {
    state: {
        meta: {
            errorMap: {
                onSubmit?: {
                    message: string;
                }[];
            };
        };
    };
}): string | undefined {
    if (field.state.meta.errorMap.onSubmit) {
        return field.state.meta.errorMap.onSubmit[0].message;
    }
}

type SchemaType = z.infer<typeof formSchema>;

export default function CreateStorePage() {
    const router = useRouter();
    const storeAnimation = useRef<LottieView>(null);
    const queryClient = useQueryClient();

    const { restAPIClient, getToken } = useContext(RestAPIContext);

    const createStoreMutation = useMutation({
        mutationFn: async (values: any) => {
            try {
                const createStoreRes = await restAPIClient.POST(
                    '/seller/store',
                    {
                        body: {
                            title: values.title,
                            description: values.description,
                            country: values.country,
                            phone: values.phoneNumber,
                            logoFileId: values.logo.uploadedIds![0],
                            bannerFileId: values.banner.uploadedIds![0]
                        },
                        headers: {
                            Authorization: `Bearer ${await getToken()}`
                        }
                    }
                );

                if (createStoreRes.error) {
                    throw new Error(createStoreRes.error.message);
                }
            } catch (e) {
                console.log('error', e);
                throw e;
            }
        },
        onSuccess: async (data) => {
            await queryClient.invalidateQueries({ queryKey: ['me'] });
            console.log('success', data);
        }
    });

    const form = useAppForm({
        defaultValues: {
            title: '',
            description: '',
            phoneNumber: '',
            country: '',
            logo: {
                status: 'pending'
            },
            banner: {
                status: 'pending'
            }
        } as SchemaType,
        validators: {
            onSubmit: formSchema
        },
        onSubmit: async (values) => {
            await createStoreMutation.mutateAsync(values.value);
        }
    });

    if (createStoreMutation.status === 'success') {
        return (
            <CustomSafeAreaView>
                <ScrollView
                    className={'flex flex-col grow shrink h-screen-safe'}
                >
                    <Box
                        className={
                            'flex flex-col justify-center items-center h-screen-safe'
                        }
                    >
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
                        <HPaddedView className={'flex flex-col mt-5 gap-y-2'}>
                            <Heading className={'mx-auto'}>
                                Store Created Successfully
                            </Heading>
                            <Text className={'text-center text-lg'}>
                                Your store has been created successfully.
                            </Text>
                            <Button
                                variant="link"
                                action={'default'}
                                className={'my-2'}
                                size={'lg'}
                                onPress={() => {
                                    router.navigate('/account');
                                }}
                            >
                                <ButtonText className={'!text-blue-500'}>
                                    Go to My Account
                                </ButtonText>
                            </Button>
                        </HPaddedView>
                    </Box>
                </ScrollView>
            </CustomSafeAreaView>
        );
    }

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'flex-1 flex flex-col'}>
                    <LottieView
                        autoPlay
                        ref={storeAnimation}
                        style={{
                            width: 150,
                            height: 150,
                            backgroundColor: '#FFF',
                            marginLeft: 'auto',
                            marginRight: 'auto',
                            marginTop: 20
                        }}
                        source={require('@/assets/lottie/store.json')}
                    />
                    <HPaddedView className={'flex flex-col mt-5 gap-y-2'}>
                        <Heading className={'mx-auto'}>Create a Store</Heading>
                        <Text className={'text-center text-lg'}>
                            Create a store to sell your products and get more
                            customers.
                        </Text>
                    </HPaddedView>
                    <HPaddedView className={'mt-5'}>
                        <form.AppForm>
                            <Box className={'flex flex-col gap-y-5'}>
                                <form.AppField name={'title'}>
                                    {(field) => (
                                        <Box className={'flex flex-col'}>
                                            <field.TextField
                                                label={capitalCase(field.name)}
                                                required
                                                error={getFieldError(field)}
                                            />
                                        </Box>
                                    )}
                                </form.AppField>
                                <form.AppField name={'description'}>
                                    {(field) => (
                                        <field.TextArea
                                            label={capitalCase(field.name)}
                                            required
                                            error={getFieldError(field)}
                                        />
                                    )}
                                </form.AppField>
                                <form.AppField name={'logo'}>
                                    {(field) => (
                                        <field.ImagePicker
                                            label={capitalCase(field.name)}
                                            maxImages={1}
                                            required
                                            error={getFieldError(field)}
                                        />
                                    )}
                                </form.AppField>
                                <form.AppField name={'banner'}>
                                    {(field) => (
                                        <field.ImagePicker
                                            label={capitalCase(field.name)}
                                            maxImages={1}
                                            required
                                            error={getFieldError(field)}
                                        />
                                    )}
                                </form.AppField>
                                <form.AppField name={'country'}>
                                    {(field) => (
                                        <field.Select
                                            label={capitalCase(field.name)}
                                            required
                                            items={[
                                                {
                                                    label: 'Sri Lanka',
                                                    value: 'LK'
                                                }
                                            ]}
                                            error={getFieldError(field)}
                                        />
                                    )}
                                </form.AppField>
                                <form.AppField name={'phoneNumber'}>
                                    {(field) => (
                                        <field.TelephoneInput
                                            error={getFieldError(field)}
                                            label={capitalCase(field.name)}
                                            required
                                            iso3166_1CountryCode={'LK'}
                                        />
                                    )}
                                </form.AppField>
                            </Box>
                        </form.AppForm>
                    </HPaddedView>
                    <HPaddedView className={'mt-10'}>
                        <Box className={'flex flex-row justify-between w-full'}>
                            <Button
                                className={'w-[48%] bg-typography-200'}
                                action={'default'}
                                onPress={() => {
                                    router.back();
                                }}
                                variant={'link'}
                            >
                                <Text className={'text-typography-700'}>
                                    Cancel
                                </Text>
                            </Button>
                            <Button
                                className={'w-[48%]'}
                                action={'primary'}
                                onPress={form.handleSubmit}
                                variant={'solid'}
                            >
                                {!createStoreMutation.isPending && (
                                    <Text className={'text-white'}>
                                        Create Store
                                    </Text>
                                )}
                                {createStoreMutation.isPending && (
                                    <Spinner color={'white'} />
                                )}
                            </Button>
                        </Box>
                    </HPaddedView>
                    <Box className={'h-12'}>{/*    Bottom Padding    */}</Box>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
