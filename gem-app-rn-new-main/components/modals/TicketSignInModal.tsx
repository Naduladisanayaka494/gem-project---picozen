import { ScrollView } from 'react-native';
import HPaddedView from '../ui/HPaddedView';
import { Box } from '../ui/box';
import { Heading } from '../ui/heading';
import { Modal, ModalBackdrop, ModalBody, ModalContent } from '../ui/modal';
import { Text } from '@/components/ui/text';
import { useContext, useRef } from 'react';
import { AuthContext } from '@/providers/auth-provider';
import LottieView from 'lottie-react-native';
import { Button, ButtonText } from '@/components/ui/button';

export default function TicketSignInModal(props: {}) {
    const { loginViaEmailState, cancelEmailLogin } = useContext(AuthContext);
    const animation = useRef<LottieView>(null);

    return (
        <Modal
            isOpen={
                loginViaEmailState !== false &&
                (loginViaEmailState === 'LOGIN_WITH_TOKEN_INITIATED' ||
                    loginViaEmailState === 'WAITING_FOR_TOKEN' ||
                    loginViaEmailState === 'LOGIN_DEEP_LINK_RECEIVED' ||
                    loginViaEmailState === 'LOGIN_WITH_TOKEN_COMPLETED' ||
                    loginViaEmailState === 'LOGIN_WITH_TOKEN_FAILED')
            }
        >
            <ModalBackdrop className="bg-black/95 blur-2xl" />
            <ModalContent className="rounded-2xl">
                <ModalBody>
                    <ScrollView>
                        {/* WAITING FOR TOKEN VIEW */}
                        {(loginViaEmailState === 'WAITING_FOR_TOKEN' ||
                            loginViaEmailState ===
                                'LOGIN_DEEP_LINK_RECEIVED') && (
                            <HPaddedView className="flex-1 mt-5 flex flex-col items-stretch justify-start">
                                <Box
                                    className={
                                        'flex flex-col gap-y-2 mb-4 mx-auto'
                                    }
                                >
                                    <LottieView
                                        autoPlay
                                        ref={animation}
                                        style={{
                                            width: 120,
                                            height: 120,
                                            backgroundColor: '#FFF',
                                            marginLeft: 'auto',
                                            marginRight: 'auto'
                                        }}
                                        source={require('@/assets/lottie/waiting-for-browser.json')}
                                    />
                                    <Heading className=" text-2xl font-bold text-gray-700 text-center">
                                        Complete login in your browser…
                                    </Heading>
                                    <Text
                                        className={
                                            'text-typography-700 mx-auto text-center'
                                        }
                                    >
                                        Please check your browser to finish
                                        signing in.
                                    </Text>
                                    <Button
                                        onPress={cancelEmailLogin}
                                        variant={'link'}
                                        size={'md'}
                                    >
                                        <ButtonText className={'text-gray-700'}>
                                            Cancel
                                        </ButtonText>
                                    </Button>
                                </Box>
                            </HPaddedView>
                        )}
                        {/* LOGGING IN VIEW */}
                        {loginViaEmailState ===
                            'LOGIN_WITH_TOKEN_INITIATED' && (
                            <HPaddedView className="flex-1 mt-5 flex flex-col items-stretch justify-start">
                                <Box
                                    className={
                                        'flex flex-col gap-y-2 mb-4 mx-auto'
                                    }
                                >
                                    <LottieView
                                        autoPlay
                                        ref={animation}
                                        style={{
                                            width: 120,
                                            height: 120,
                                            backgroundColor: '#FFF',
                                            marginLeft: 'auto',
                                            marginRight: 'auto'
                                        }}
                                        source={require('@/assets/lottie/logging-in.json')}
                                    />
                                    <Heading className=" text-2xl font-bold text-gray-700 text-center">
                                        Signing you In...
                                    </Heading>
                                    <Text
                                        className={
                                            'text-typography-700 mx-auto text-center'
                                        }
                                    >
                                        Please wait while we sign you in.
                                    </Text>
                                </Box>
                            </HPaddedView>
                        )}
                        {/* LOGGING IN SUCCESS VIEW */}
                        {loginViaEmailState ===
                            'LOGIN_WITH_TOKEN_COMPLETED' && (
                            <HPaddedView className="flex-1 mt-5 flex flex-col items-stretch justify-start">
                                <Box
                                    className={
                                        'flex flex-col gap-y-2 mb-4 mx-auto'
                                    }
                                >
                                    <LottieView
                                        autoPlay
                                        ref={animation}
                                        speed={0.5}
                                        style={{
                                            width: 120,
                                            height: 120,
                                            backgroundColor: '#FFF',
                                            marginLeft: 'auto',
                                            marginRight: 'auto'
                                        }}
                                        source={require('@/assets/lottie/checkmark.json')}
                                    />
                                    <Heading className=" text-2xl font-bold text-gray-700 text-center">
                                        Successfully Signed In
                                    </Heading>
                                    <Text
                                        className={
                                            'text-typography-700 mx-auto text-center'
                                        }
                                    >
                                        You have successfully signed in.
                                    </Text>
                                </Box>
                            </HPaddedView>
                        )}
                        {/* LOGGIN IN FAILED VIEW */}
                        {loginViaEmailState === 'LOGIN_WITH_TOKEN_FAILED' && (
                            <HPaddedView className="flex-1 mt-5 flex flex-col items-stretch justify-start">
                                <Box
                                    className={
                                        'flex flex-col gap-y-2 mb-4 mx-auto'
                                    }
                                >
                                    <LottieView
                                        autoPlay
                                        ref={animation}
                                        speed={0.2}
                                        style={{
                                            width: 120,
                                            height: 120,
                                            backgroundColor: '#FFF',
                                            marginLeft: 'auto',
                                            marginRight: 'auto'
                                        }}
                                        source={require('@/assets/lottie/error.json')}
                                    />
                                    <Heading className=" text-2xl font-bold text-red-700 text-center">
                                        Something went wrong
                                    </Heading>
                                    <Text
                                        className={
                                            'text-red-700 mx-auto text-center'
                                        }
                                    >
                                        Something went wrong with your request.
                                        please try again logging back in.
                                    </Text>
                                </Box>
                            </HPaddedView>
                        )}
                    </ScrollView>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}
