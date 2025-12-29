import { KeyboardAvoidingView, Platform } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import GemAdvertPageFragment from '@/components/fragments/gem-advert-page-fragment';

export default function GemAdvertScreen() {
    const localParams = useLocalSearchParams();

    useEffect(() => {
        console.log('local params', localParams);
    }, [localParams]);

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <GemAdvertPageFragment />
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
