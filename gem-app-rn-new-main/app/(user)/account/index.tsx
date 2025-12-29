import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import UserProfileFragment from '@/components/fragments/user-profile-fragment';
export default function AccountPage() {
    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'flex-1 flex flex-col'}>
                    <UserProfileFragment />
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
