import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Text } from '@/components/ui/text';
import { useCallback, useContext, useEffect, useState } from 'react';
import { Heading } from '@/components/ui/heading';
import HPaddedView from '@/components/ui/HPaddedView';
import Stepper from '@/components/ui/Stepper';
import { Button, ButtonText } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import GeneralForm, {
    SchemaType as GeneralFormSchemaType
} from '@/components/fragments/create/advert/general-form';
import GemForm2, {
    SchemaType as GemForm2SchemaType
} from '@/components/fragments/create/advert/gem-form2';
import GemForm3, {
    SchemaType as GemForm3SchemaType
} from '@/components/fragments/create/advert/gem-form3';
import GemReview from '@/components/fragments/create/advert/gem-review';
import { useMutation } from '@tanstack/react-query';
import { RestAPIContext } from '@/providers/rest-api-provider';
import { useRouter } from 'expo-router';

const steps = [
    {
        title: 'Basic Information',
        description: 'Enter basic information about your advert'
    },
    {
        title: 'Advert Details',
        description: 'Enter details about your advert'
    },
    {
        title: 'Final Step',
        description: 'Finalize your advert'
    },
    {
        title: 'Review and Submit',
        description: 'Finalize your advert'
    }
];
export default function CreateAdvertPage() {
    const [activeStep, setActiveStep] = useState(0);

    const [form1Data, setForm1Data] = useState<GeneralFormSchemaType | null>();
    const [gemForm2Data, setGemForm2Data] =
        useState<GemForm2SchemaType | null>();
    const [gemForm3Data, setGemForm3Data] =
        useState<GemForm3SchemaType | null>();

    const goUp = useCallback(() => {
        setActiveStep((a) => {
            if (a !== steps.length - 1) {
                return a + 1;
            } else {
                return a; //TODO this is final submission
            }
        });
    }, [setActiveStep]);

    const goDown = useCallback(() => {
        setActiveStep((a) => {
            if (a !== 0) {
                return a - 1;
            } else {
                return a; //TODO this is final submission
            }
        });
    }, [setActiveStep]);

    const goToNextPageGeneralForm = useCallback(
        (data: GeneralFormSchemaType) => {
            goUp();
            setForm1Data(data);
        },
        [goUp, setForm1Data]
    );

    const goToNextPageGem2 = useCallback(
        (data: GemForm2SchemaType) => {
            goUp();
            setGemForm2Data(data);
        },
        [goUp, setGemForm2Data]
    );

    const goToNextPageGem3 = useCallback(
        (data: GemForm3SchemaType) => {
            goUp();
            setGemForm3Data(data);
        },
        [goUp, setGemForm3Data]
    );
    const { restAPIClient, getToken } = useContext(RestAPIContext);
    const router = useRouter();

    const createGemAdvertFn = useCallback(async () => {
        if (
            !form1Data ||
            !gemForm2Data ||
            !gemForm3Data ||
            !gemForm2Data.images.uploadedIds
        ) {
            throw new Error('Missing data');
        }

        const res = await restAPIClient.POST('/seller/gem-adverts', {
            body: {
                title: form1Data.title,
                description: form1Data.description,
                price: form1Data.price,
                thumbnails: gemForm2Data.images.uploadedIds.map((i) => ({
                    fileId: i
                })),
                certifications: []
            },
            headers: {
                Authorization: `Bearer ${await getToken()}`
            }
        });

        if (res.error) {
            throw new Error(res.error.message);
        }

        return res.data;
    }, [form1Data, gemForm2Data, gemForm3Data, getToken, restAPIClient]);

    const { isError, isPending, mutate } = useMutation({
        mutationFn: async (values) => {
            if (form1Data?.itemType === 'gem') {
                const res = await createGemAdvertFn();
                return res.data;
            }
        },
        onSuccess: async (data) => {
            // TODO navigate to data.id
            router.navigate('/account/my-store');

            setForm1Data(null);
            setGemForm2Data(null);
            setGemForm3Data(null);

            setActiveStep(0);
        },
        onError: (error) => {
            console.log('error', error);
        }
    });

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'flex-1 flex flex-col'}>
                    <HPaddedView className={'flex flex-row'}>
                        <Heading className={'mx-auto'}>
                            Add New Advertisement
                        </Heading>
                    </HPaddedView>
                    <HPaddedView className={'mt-5 pb-5'}>
                        <Stepper
                            items={steps.map((step) => step.title)}
                            index={activeStep}
                            onIndexChange={(i) => {
                                console.log('index', i);
                                setActiveStep(i);
                            }}
                        />
                    </HPaddedView>
                    {activeStep === 0 && (
                        <GeneralForm
                            goToNextPage={goToNextPageGeneralForm}
                            defaultValues={form1Data}
                        />
                    )}
                    {activeStep === 1 && form1Data?.itemType === 'gem' && (
                        <GemForm2
                            goToNextPage={goToNextPageGem2}
                            goToPreviousPage={goDown}
                        />
                    )}
                    {activeStep === 2 && form1Data?.itemType === 'gem' && (
                        <GemForm3
                            goToNextPage={goToNextPageGem3}
                            goToPreviousPage={goDown}
                        />
                    )}
                    {activeStep === 3 && form1Data?.itemType === 'gem' && (
                        <GemReview
                            generalData={form1Data}
                            gem2Data={gemForm2Data}
                            gem3Data={gemForm3Data}
                            goToPreviousPage={goDown}
                            isSubmitting={isPending}
                            submit={mutate}
                        />
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
