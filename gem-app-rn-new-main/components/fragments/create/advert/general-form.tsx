import { useAppForm } from '@/components/ui/forms';
import { z } from 'zod';
import { OverallStatus } from '@/components/ui/forms/FormWrappedImagePicker';
import HPaddedView from '@/components/ui/HPaddedView';
import { Box } from '@/components/ui/box';
import { capitalCase } from 'change-case';
import { useState } from 'react';
import { Button, ButtonText } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

enum AdvertItemType {
    GEM = 'gem',
    JEWELLERY = 'jewellery'
}

const formSchema = z.object({
    title: z.string().min(10, 'Title must be at least 10 characters long'),
    description: z
        .string()
        .min(20, 'Description must be at least 20 characters long'),
    price: z.number('Invalid number').min(1, 'Price must be provided'),
    advertisementFor: z.enum(['SELL', 'WANTED']),
    itemType: z.enum(AdvertItemType),
    images: z
        .object({
            status: z.enum(OverallStatus),
            uploadedIds: z
                .array(z.string())
                .nonempty('Image(s) required')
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
                message: 'Imag(s) required'
            }
        )
});

export type SchemaType = z.infer<typeof formSchema>;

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

export default function GeneralForm(props: {
    goToNextPage: (data: SchemaType) => void;
    defaultValues?: SchemaType | null;
}) {
    const { goToNextPage, defaultValues } = props;
    const [isLoading, setIsLoading] = useState(false);

    const form = useAppForm({
        defaultValues:
            defaultValues ||
            ({
                title: '',
                description: '',
                price: 0,
                advertisementFor: 'SELL',
                itemType: AdvertItemType.GEM,
                images: {
                    status: 'pending'
                }
            } as SchemaType),
        validators: {
            onSubmit: formSchema
        },
        onSubmit: async (form) => {
            setIsLoading(true);
            setTimeout(() => {
                goToNextPage(form.value);
                setIsLoading(false);
            }, 350);
        }
    });

    return (
        <>
            <HPaddedView className={'flex flex-col gap-y-5'}>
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
                        <form.AppField name={'price'}>
                            {(field) => (
                                <field.CurrencyInput
                                    label={capitalCase(field.name)}
                                    placeholder={'LKR'}
                                    required
                                    error={getFieldError(field)}
                                />
                            )}
                        </form.AppField>
                        <form.AppField name={'advertisementFor'}>
                            {(field) => (
                                <field.Select
                                    label={capitalCase(field.name)}
                                    required
                                    items={[
                                        {
                                            label: 'Sell',
                                            value: 'SELL'
                                        },
                                        {
                                            label: 'Wanted',
                                            value: 'WANTED'
                                        }
                                    ]}
                                    error={getFieldError(field)}
                                />
                            )}
                        </form.AppField>
                        <form.AppField name={'itemType'}>
                            {(field) => (
                                <field.Select
                                    label={capitalCase(field.name)}
                                    required
                                    selectedValue={'gem'}
                                    items={[
                                        {
                                            label: 'Gem',
                                            value: 'gem'
                                        },
                                        {
                                            label: 'Jewellery',
                                            value: 'jewellery'
                                        }
                                    ]}
                                    error={getFieldError(field)}
                                />
                            )}
                        </form.AppField>
                    </Box>
                </form.AppForm>
                <Button onPress={form.handleSubmit}>
                    {isLoading && <Spinner color={'white'} />}
                    {!isLoading && <ButtonText>Next</ButtonText>}
                </Button>
            </HPaddedView>
        </>
    );
}
