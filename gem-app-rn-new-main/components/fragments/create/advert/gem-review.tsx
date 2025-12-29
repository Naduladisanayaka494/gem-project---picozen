import HPaddedView from '@/components/ui/HPaddedView';
import { Heading } from '@/components/ui/heading';
import { SchemaType as GeneralDataSchema } from '@/components/fragments/create/advert/general-form';
import {
    SchemaType,
    SchemaType as Gem2DataSchema
} from '@/components/fragments/create/advert/gem-form2';
import { SchemaType as Gem3DataSchema } from '@/components/fragments/create/advert/gem-form3';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { capitalCase } from 'change-case';
import { ScrollView } from 'react-native';
import { Image } from '@/components/ui/image';
import { Button, ButtonText } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

function Field(props: { name: string; value: string | number }) {
    return (
        <Box className={'flex flex-col gap-y-1'}>
            <Text className={'text-sm'}>{props.name}</Text>
            <Text className={'text-xl text-black'}>{props.value}</Text>
        </Box>
    );
}

function ImagesPreview(props: {
    name: string;
    imageIds: string[] | undefined;
}) {
    return (
        <Box className={'flex flex-col gap-y-1'}>
            <Text className={'text-sm'}>{props.name}</Text>
            <ScrollView horizontal={true}>
                <Box className={'flex flex-row gap-x-2'}>
                    {props.imageIds?.map((imageId) => (
                        <Box
                            key={imageId}
                            className={
                                'aspect-square w-28 rounded-lg overflow-hidden'
                            }
                        >
                            <Image
                                className={'w-full h-full'}
                                source={{
                                    uri: `${process.env.EXPO_PUBLIC_API_BASE_URL}/storage/files/${imageId}`
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </ScrollView>
        </Box>
    );
}

export default function GemReview(props: {
    generalData?: GeneralDataSchema;
    gem2Data?: Gem2DataSchema | null;
    gem3Data?: Gem3DataSchema | null;
    submit: () => void;
    goToPreviousPage: () => void;
    isSubmitting: boolean;
}) {
    return (
        <HPaddedView className={'flex flex-col gap-y-8 pb-10'}>
            <Heading className={'mx-auto mt-5'}>Review Gem Advert</Heading>
            <Box className={'flex flex-col gap-y-5'}>
                <Field name={'Title'} value={props.generalData?.title || ''} />
                <Field
                    name={'Description'}
                    value={props.generalData?.description || ''}
                />
                <Field name={'Price'} value={props.generalData?.price || ''} />
                <Field
                    name={'Advertisement For'}
                    value={capitalCase(
                        props.generalData?.advertisementFor || ''
                    )}
                />
                <ImagesPreview
                    name={'Images'}
                    imageIds={props.gem2Data?.images.uploadedIds}
                />
            </Box>
            <Box className={'flex flex-col gap-y-5'}>
                <Button
                    action={'secondary'}
                    variant={'outline'}
                    onPress={props.goToPreviousPage}
                >
                    <ButtonText>Go back</ButtonText>
                </Button>
                <Button onPress={props.submit}>
                    {props.isSubmitting && <Spinner color={'white'} />}
                    {!props.isSubmitting && (
                        <ButtonText>Create Advert</ButtonText>
                    )}
                </Button>
            </Box>
        </HPaddedView>
    );
}
