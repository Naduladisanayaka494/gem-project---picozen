import { useAppForm } from '@/components/ui/forms';
import { z } from 'zod';
import { OverallStatus } from '@/components/ui/forms/FormWrappedImagePicker';
import { GemType, GemShape } from '@/gql';
import HPaddedView from '@/components/ui/HPaddedView';
import { capitalCase } from 'change-case';
import { Spinner } from '@/components/ui/spinner';
import { Button, ButtonText } from '@/components/ui/button';
import { useState } from 'react';

enum GemTypeEnum {
    DIAMOND = 'DIAMOND',
    EMERALD = 'EMERALD',
    RUBY = 'RUBY',
    SAPPHIRE = 'SAPPHIRE'
}

enum GemCaratWeightEnum {
    BETWEEN_1_AND_2 = 'BETWEEN_1_AND_2',
    BETWEEN_2_AND_3 = 'BETWEEN_2_AND_3',
    BETWEEN_3_AND_5 = 'BETWEEN_3_AND_5',
    BETWEEN_POINT_5_AND_1 = 'BETWEEN_POINT_5_AND_1',
    LESS_THAN_POINT_5 = 'LESS_THAN_POINT_5',
    MORE_THAN_5 = 'MORE_THAN_5'
}

enum GemQualityEnum {
    EYE_CLEAN = 'EYE_CLEAN',
    INCLUDED = 'INCLUDED',
    LOUPE_CLEAN = 'LOUPE_CLEAN'
}

enum GemShapeEnum {
    ASSCHER = 'ASSCHER',
    BAGUETTE = 'BAGUETTE',
    CUSHION_BRILLIANT = 'CUSHION_BRILLIANT',
    CUSHION_MODIFIED = 'CUSHION_MODIFIED',
    EMERALD = 'EMERALD',
    EUROPEAN_CUT = 'EUROPEAN_CUT',
    FLANDERS = 'FLANDERS',
    HEART = 'HEART',
    KITE = 'KITE',
    MARQUISE = 'MARQUISE',
    MIX_CUT = 'MIX_CUT',
    OLD_MINER = 'OLD_MINER',
    OTHER = 'OTHER',
    OVAL = 'OVAL',
    PEAR = 'PEAR',
    PRINCESS = 'PRINCESS',
    RADIANT = 'RADIANT',
    ROUND = 'ROUND',
    SQUARE_EMERALD = 'SQUARE_EMERALD',
    STAR = 'STAR',
    TRILLIANT = 'TRILLIANT'
}

const formSchema = z.object({
    images: z
        .object({
            status: z.enum(OverallStatus),
            uploadedIds: z
                .array(z.string())
                .nonempty('At least one image is required')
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
                message: 'At least one image is required'
            }
        )
    // gemType: z.enum(GemTypeEnum),
    // caratWeight: z.enum(GemCaratWeightEnum),
    // gemTreatment: z.string(),
    // gemQuality: z.enum(GemQualityEnum),
    // gemShape: z.enum(GemShapeEnum)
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

export default function GemForm2(props: {
    goToNextPage: (data: SchemaType) => void;
    goToPreviousPage: () => void;
}) {
    const { goToNextPage, goToPreviousPage } = props;
    const [isLoading, setIsLoading] = useState(false);

    const form = useAppForm({
        defaultValues: {
            gemType: '',
            caratWeight: '',
            gemTreatment: '',
            gemQuality: '',
            gemShape: ''
        } as any as SchemaType,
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
                    <form.AppField name={'images'}>
                        {(field) => (
                            <field.ImagePicker
                                label={capitalCase(field.name)}
                                maxImages={5}
                                required
                                error={getFieldError(field)}
                            />
                        )}
                    </form.AppField>
                </form.AppForm>
                <Button
                    action={'secondary'}
                    variant={'outline'}
                    onPress={goToPreviousPage}
                >
                    <ButtonText>Previous</ButtonText>
                </Button>
                <Button onPress={form.handleSubmit}>
                    {isLoading && <Spinner color={'white'} />}
                    {!isLoading && <ButtonText>Next</ButtonText>}
                </Button>
            </HPaddedView>
        </>
    );
}
