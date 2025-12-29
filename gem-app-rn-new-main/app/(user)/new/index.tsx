import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import HPaddedView from '@/components/ui/HPaddedView';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { useCallback, useEffect, useState } from 'react';
import Stepper from '@/components/ui/Stepper';
import { Button } from '@/components/ui/button';
import { useAppForm } from '@/components/ui/forms';
import { capitalCase } from 'change-case';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Spinner } from '@/components/ui/spinner';
import GemForm2 from '@/components/ui/create-advert/forms/GemForm2';
import GemForm3 from '@/components/ui/create-advert/forms/GemForm3';

const itx = [
    'Step 1',
    'Step 2',
    'Step 3'
    // "Step 4",
    // "Step 5",
];

function Form1({
    nextLoading,
    goToNextPage
}: {
    nextLoading: boolean;
    goToNextPage: () => void;
}) {
    const form = useAppForm({
        defaultValues: {
            title: '',
            description: '',
            location: '',
            price: 0,
            advertisementFor: '',
            images: ''
        }
    });

    return (
        <>
            <HPaddedView className={'mt-5'}>
                <form.AppForm>
                    <Box className={'flex flex-col gap-y-5'}>
                        <form.AppField name={'title'}>
                            {(field) => (
                                <field.TextField
                                    label={capitalCase(field.name)}
                                    required
                                />
                            )}
                        </form.AppField>
                        <form.AppField name={'description'}>
                            {(field) => (
                                <field.TextArea
                                    label={capitalCase(field.name)}
                                    required
                                />
                            )}
                        </form.AppField>
                        <form.AppField name={'price'}>
                            {(field) => (
                                <field.CurrencyInput
                                    label={capitalCase(field.name)}
                                    placeholder={'LKR'}
                                    required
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
                                            label: 'Gem',
                                            value: 'gem'
                                        },
                                        {
                                            label: 'Jewellery',
                                            value: 'jewellery'
                                        }
                                    ]}
                                />
                            )}
                        </form.AppField>
                        <form.AppField name={'images'}>
                            {(field) => (
                                <field.ImagePicker
                                    label={capitalCase(field.name)}
                                    required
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
                        onPress={() => {}}
                        variant={'link'}
                    >
                        <Text className={'text-typography-700'}>Cancel</Text>
                    </Button>
                    <Button
                        className={'w-[48%]'}
                        action={'secondary'}
                        onPress={goToNextPage}
                        variant={'solid'}
                    >
                        {!nextLoading && (
                            <Text className={'text-white'}>Next</Text>
                        )}
                        {nextLoading && <Spinner />}
                    </Button>
                </Box>
            </HPaddedView>
        </>
    );
}

export default function NewPostPage() {
    const [active, setActive] = useState(0);
    const [nextLoading, setNextLoading] = useState(false);

    const goToNextPage = useCallback(() => {
        setNextLoading(true);
        setTimeout(() => {
            setActive((a) => {
                if (a !== itx.length - 1) {
                    return a + 1;
                } else {
                    return 0; //TODO this is final submission
                }
            });
        }, 1500);
    }, [setActive]);

    useEffect(() => {
        setNextLoading(false);
    }, [active]);

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <HPaddedView className={'flex flex-row'}>
                    <Heading className={'mx-auto'}>
                        Add New Advertisement
                    </Heading>
                </HPaddedView>
                <HPaddedView className={'mt-5 pb-5'}>
                    <Stepper
                        items={itx}
                        index={active}
                        onIndexChange={setActive}
                    />
                </HPaddedView>
                <ScrollView>
                    {active === 0 && (
                        <Form1
                            nextLoading={nextLoading}
                            goToNextPage={goToNextPage}
                        />
                    )}
                    {active === 1 && (
                        <GemForm2
                            nextLoading={nextLoading}
                            goToNextPage={goToNextPage}
                        />
                    )}
                    {active === 2 && (
                        <GemForm3
                            nextLoading={nextLoading}
                            goToNextPage={goToNextPage}
                        />
                    )}
                    <Box className={'h-12'}>{/*    Bottom Padding    */}</Box>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
