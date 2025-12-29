import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import LoginFragment from '@/components/fragments/login-fragment';
import { ScrollView, Text } from 'react-native';
import { Box } from '@/components/ui/box';

export default function Test() {
    return (
        <CustomSafeAreaView>
            <Box className={'flex flex-col h-full'}>
                <Box
                    className={
                        'flex-1 flex flex-col justify-center items-center'
                    }
                >
                    <LoginFragment mode={'new-post'} />
                </Box>
            </Box>
        </CustomSafeAreaView>
    );
}
