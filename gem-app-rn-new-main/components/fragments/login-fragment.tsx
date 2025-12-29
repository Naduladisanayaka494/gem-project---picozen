import HPaddedView from '@/components/ui/HPaddedView';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Button, ButtonText } from '@/components/ui/button';
import { SquareArrowOutUpRight } from 'lucide-react-native';
import { Spinner } from '@/components/ui/spinner';
import Icon from '@react-native-vector-icons/fontisto';
import { useContext, useEffect, useRef } from 'react';
import { AuthContext } from '@/providers/auth-provider';
import { Text } from '@/components/ui/text';
import LottieView from 'lottie-react-native';

function AccountModeHero() {
    const animation = useRef<LottieView>(null);

    useEffect(() => {}, []);

    return (
        <Box className={'flex flex-col gap-y-2 mb-4 mx-auto'}>
            <Heading className=" text-2xl font-bold text-gray-700 mx-auto">
                Sign-In to continue to Account Page
            </Heading>
            <Text className={'text-typography-700 mx-auto text-center'}>
                Please log into access your account
            </Text>
            <LottieView
                autoPlay
                ref={animation}
                style={{
                    width: 200,
                    height: 200,
                    backgroundColor: '#FFF',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}
                source={require('@/assets/lottie/account-portal.json')}
            />
        </Box>
    );
}

function NewPostModeHero() {
    const animation = useRef<LottieView>(null);

    useEffect(() => {}, []);

    return (
        <Box className={'flex flex-col gap-y-2 mb-4 mx-auto'}>
            <Heading className=" text-2xl font-bold text-gray-700 mx-auto">
                Sign-In to Post an Ad or Post
            </Heading>
            <Text className={'text-typography-700 mx-auto text-center'}>
                Thanks for choosing to share your ad with us! Just log in to get
                started.
            </Text>
            <LottieView
                autoPlay
                ref={animation}
                style={{
                    width: 200,
                    height: 200,
                    backgroundColor: '#FFF',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}
                source={require('@/assets/lottie/new-post.json')}
            />
        </Box>
    );
}

export default function LoginFragment(props: {
    mode: 'user-account' | 'new-post';
}) {
    const {
        loginBtnLoaders,
        triggerEmailLogin,
        triggerFBLogin,
        triggerGoogLogin
    } = useContext(AuthContext);

    return (
        <HPaddedView className="flex-1 mt-5 flex flex-col items-stretch justify-center">
            <Box className={'flex flex-col gap-y-6'}>
                {props.mode === 'user-account' && <AccountModeHero />}
                {props.mode === 'new-post' && <NewPostModeHero />}
                <Box className={'flex flex-col gap-y-4'}>
                    <Button
                        onPress={triggerEmailLogin}
                        variant="outline"
                        action={'default'}
                        className={'rounded-3xl'}
                        isDisabled={
                            loginBtnLoaders.email ||
                            loginBtnLoaders.fb ||
                            loginBtnLoaders.google
                        }
                    >
                        <ButtonText className={'!text-black'}>
                            Continue with Email
                        </ButtonText>
                        {!loginBtnLoaders.email && (
                            <SquareArrowOutUpRight
                                strokeWidth={2.25}
                                size={18}
                            />
                        )}
                        {loginBtnLoaders.email && (
                            <Spinner size="small" color="grey" />
                        )}
                    </Button>

                    <Button
                        onPress={triggerFBLogin}
                        variant="outline"
                        action={'default'}
                        className={'rounded-3xl'}
                        isDisabled={
                            loginBtnLoaders.email ||
                            loginBtnLoaders.fb ||
                            loginBtnLoaders.google
                        }
                    >
                        {!loginBtnLoaders.fb && (
                            <Icon name={'facebook'} size={16} color={'black'} />
                        )}
                        {loginBtnLoaders.fb && (
                            <Spinner size="small" color="grey" />
                        )}
                        <ButtonText className={'!text-black'}>
                            Login with Facebook
                        </ButtonText>
                    </Button>
                    <Button
                        onPress={triggerGoogLogin}
                        variant="outline"
                        action={'default'}
                        className={'rounded-3xl'}
                        isDisabled={
                            loginBtnLoaders.email ||
                            loginBtnLoaders.fb ||
                            loginBtnLoaders.google
                        }
                    >
                        {!loginBtnLoaders.google && (
                            <Icon name={'google'} size={16} color={'black'} />
                        )}
                        {loginBtnLoaders.google && (
                            <Spinner size="small" color="grey" />
                        )}
                        <ButtonText className={'!text-black'}>
                            Login with Google
                        </ButtonText>
                    </Button>
                </Box>
            </Box>
        </HPaddedView>
    );
}
