import { KeyboardAvoidingView, Platform } from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import { useLocalSearchParams, useRouter } from 'expo-router';
import GemAdvertPageFragment from '@/components/fragments/gem-advert-page-fragment';
import HPaddedView from '@/components/ui/HPaddedView';
import { Pressable } from '@/components/ui/pressable';
import { ArrowLeft } from 'lucide-react-native';

export default function GemAdvertScreen() {
    const localParams = useLocalSearchParams();
    const router = useRouter();

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <HPaddedView className={'mt-2 flex flex-row gap-x-3'}>
                    <Pressable
                        onPress={router.back}
                        className={
                            'w-12 my-auto h-12 border-[1px] border-gray-300 rounded-lg bg-white flex flex-row items-center justify-center'
                        }
                    >
                        <ArrowLeft />
                    </Pressable>
                </HPaddedView>
                <GemAdvertPageFragment mode={'seller'} />
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
