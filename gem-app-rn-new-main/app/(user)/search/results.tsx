import { KeyboardAvoidingView, Platform } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Link, useRouter } from 'expo-router';

import SearchResultsFragment from '@/components/fragments/search-results-fragment';

export default function ResultsScreen() {
    const router = useRouter();

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <SearchResultsFragment />
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
