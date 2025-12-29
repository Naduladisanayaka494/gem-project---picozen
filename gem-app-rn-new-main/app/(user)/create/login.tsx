import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import LoginFragment from '@/components/fragments/login-fragment';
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
                    <LoginFragment mode={'user-account'} />
                </Box>
            </Box>
        </CustomSafeAreaView>
    );
}
