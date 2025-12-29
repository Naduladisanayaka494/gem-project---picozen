import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import {
    Modal,
    ModalBackdrop,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    ModalBody,
    ModalFooter
} from '@/components/ui/modal';
import { CircleX, Edit } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { useContext, useEffect, useState } from 'react';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { useAppForm } from '@/components/ui/forms';
import { z } from 'zod';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { OverallStatus } from '@/components/ui/forms/FormWrappedImagePicker';
import { capitalCase } from 'change-case';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Spinner } from '@/components/ui/spinner';

const formSchema = z
    .object({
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
                uploadedIds: z.array(z.string()).optional()
            })
            .optional(),
        country: z.string().nonempty('Country is required'),
        banner: z
            .object({
                status: z.enum(OverallStatus),
                uploadedIds: z.array(z.string()).optional()
            })
            .optional()
    })
    .refine((obj) => Object.values(obj).some((v) => v !== undefined), {
        message: 'At least one field should be changed'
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

export default function EditStoreFragment(props: {
    id: string;
    title: string;
    description: string;
    phoneNumber: string;
    country: string;
}) {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const { restAPIClient, getToken } = useContext(RestAPIContext);
    const queryClient = useQueryClient();

    const updateStoreMutation = useMutation({
        mutationFn: async (values: any) => {
            try {
                const updateStoreRes = await restAPIClient.PUT('/store', {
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
                });

                if (updateStoreRes.error) {
                    throw new Error(updateStoreRes.error.message);
                }
            } catch (e) {
                console.log('error', e);
                throw e;
            }
        },
        onSuccess: async (data) => {
            await queryClient.invalidateQueries({ queryKey: ['my-store'] });
            setIsEditModalOpen(false);
        }
    });

    const form = useAppForm({
        defaultValues: {
            title: props.title,
            description: props.description,
            phoneNumber: props.phoneNumber,
            country: props.country,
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
            // console.log('sub sub');
            console.log('on submit');
            await updateStoreMutation.mutateAsync(values.value);
        }
    });

    return (
        <>
            <Pressable
                onPress={() => {
                    setIsEditModalOpen(true);
                }}
                className={
                    'w-12 h-12 ml-auto rounded-lg bg-white flex flex-row items-center justify-center'
                }
            >
                <Edit size={20} />
            </Pressable>
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
            >
                <ModalBackdrop />
                {/* @ts-ignore */}
                <ModalContent className={'rounded-xl'} maxHeight="80%">
                    <ModalHeader>
                        <Heading size="lg">Editing My Store</Heading>
                        <ModalCloseButton>
                            <CircleX />
                        </ModalCloseButton>
                    </ModalHeader>
                    <ModalBody>
                        <Box className={'flex flex-col gap-y-2'}>
                            <form.AppForm>
                                <Box className={'flex flex-col gap-y-5'}>
                                    <form.AppField name={'title'}>
                                        {(field) => (
                                            <Box className={'flex flex-col'}>
                                                <field.TextField
                                                    label={capitalCase(
                                                        field.name
                                                    )}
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
                                                overridePlaceholder={
                                                    'Select New Image'
                                                }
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
                                                overridePlaceholder={
                                                    'Select New Image'
                                                }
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
                        </Box>
                    </ModalBody>
                    <ModalFooter className={''}>
                        <Button
                            variant={'link'}
                            className={'mr-5'}
                            onPress={() => setIsEditModalOpen(false)}
                        >
                            <ButtonText>Cancel</ButtonText>
                        </Button>
                        <Button onPress={form.handleSubmit}>
                            {!updateStoreMutation.isPending && (
                                <Text className={'text-white'}>Save</Text>
                            )}
                            {updateStoreMutation.isPending && (
                                <Spinner color={'white'} />
                            )}
                            {/*<ButtonText>Save</ButtonText>*/}
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </>
    );
}
