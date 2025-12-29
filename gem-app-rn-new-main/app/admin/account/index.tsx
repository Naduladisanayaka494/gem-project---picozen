import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import AdminProfileFragment from '@/components/fragments/admin-profile-fragment';

export default function AccountPage() {
    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'flex-1 flex flex-col'}>
                    <AdminProfileFragment />
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
