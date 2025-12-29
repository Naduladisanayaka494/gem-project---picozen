import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { Text } from '@/components/ui/text';

export default function CreatePostPage() {
    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView className={'flex-1 flex flex-col'}>
                    <Text>Create Post Test</Text>
                </ScrollView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
