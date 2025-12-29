import {
    createContext,
    ReactNode,
    useCallback,
    useEffect,
    useMemo,
    useState
} from 'react';
import { Linking } from 'react-native';
import { useAuth, useSignIn, useSSO, useUser } from '@clerk/clerk-expo';
import { useLinkingURL, parse } from 'expo-linking';
import { ActorRefFrom, setup, StateFrom } from 'xstate';
import { useMachine } from '@xstate/react';
import { nanoid } from 'nanoid/non-secure';

type LoggingInMethod = 'email' | 'google' | 'fb';
type LoginButtonLoaders = {
    google: boolean;
    fb: boolean;
    email: boolean;
};

export type AuthContextType = {
    // State
    isSignedIn: boolean;
    isAdmin: boolean;
    // Actions
    signOut: () => Promise<void>;
    // Progress
    // ticket = when logged in via email and when the backlink is being processed
    loginBtnLoaders: LoginButtonLoaders;
    // Login states
    loginViaEmailState: LOGGING_IN_VIA_EMAIL_STATES | false;
    // Login Triggers
    triggerFBLogin: () => Promise<void>;
    triggerGoogLogin: () => Promise<void>;
    triggerEmailLogin: () => Promise<void>;
    cancelEmailLogin: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType>({
    // State
    isSignedIn: false,
    isAdmin: false,
    // Actions
    signOut: async () => {},
    // Progress
    loginBtnLoaders: {
        google: false,
        fb: false,
        email: false
    },
    // Login states
    loginViaEmailState: false,
    // Login Triggers
    triggerFBLogin: async () => {},
    triggerGoogLogin: async () => {},
    triggerEmailLogin: async () => {},
    cancelEmailLogin: async () => {}
});

// Region ----------------------- State Machine -----------------------

enum MAIN_STATES {
    INITIAL = 'LOADING',
    LOGGING_IN_VIA_EMAIL = 'LOGGING_IN_VIA_EMAIL',
    LOGGING_IN_VIA_FB = 'LOGGING_IN_VIA_FB',
    LOGGING_IN_VIA_GOOG = 'LOGGING_IN_VIA_GOOG',
    LOGGED_IN = 'LOGGED_IN',
    LOGGING_OUT = 'LOGGING_OUT',
    LOGGED_OUT = 'LOGGED_OUT',
    ERROR = 'ERROR'
}

enum LOGGING_IN_VIA_EMAIL_STATES {
    SEND_TO_BROWSER_INITIATED = 'SEND_TO_BROWSER_INITIATED',
    SEND_TO_BROWSER_COMPLETED = 'SEND_TO_BROWSER_COMPLETED',
    WAITING_FOR_TOKEN = 'WAITING_FOR_TOKEN',
    LOGIN_DEEP_LINK_RECEIVED = 'LOGIN_DEEP_LINK_RECEIVED',
    LOGIN_WITH_TOKEN_INITIATED = 'LOGIN_WITH_TOKEN_INITIATED',
    LOGIN_WITH_TOKEN_COMPLETED = 'LOGIN_WITH_TOKEN_COMPLETED',
    LOGIN_WITH_TOKEN_FAILED = 'LOGIN_WITH_TOKEN_FAILED',
    LOGIN_WITH_TOKEN_CANCELLED = 'LOGIN_WITH_TOKEN_CANCELLED'
}

enum LOGGING_IN_VIA_GOOG_STATES {
    WAITING = 'WAITING',
    COMPLETE = 'COMPLETE',
    FAILED = 'FAILED'
}

enum LOGGING_IN_VIA_FB_STATES {
    WAITING = 'WAITING',
    COMPLETE = 'COMPLETE',
    FAILED = 'FAILED'
}

enum MAIN_EVENTS {
    // Region ------- Initial
    LOAD_SUCCESS = 'LOAD_SUCCESS',
    LOGIN_INITIATED = 'LOGIN_INITIATED',
    // Region ----- SignOut
    SIGN_OUT_TRIGGERED = 'SIGN_OUT_TRIGGERED',
    SIGNED_OUT = 'SIGNED_OUT',
    // Region ----- Err
    ERROR_OCCURRED = 'ERROR_OCCURRED'
}

// Region ---------- Events -----------
enum LOGGING_IN_VIA_EMAIL_EVENTS {
    SEND_TO_BROWSER_COMPLETED = 'SEND_TO_BROWSER_COMPLETED',
    LOGIN_DEEP_LINK_RECEIVED = 'LOGIN_DEEP_LINK_RECEIVED',
    TOKEN_LOGIN_INITIATED = 'TOKEN_LOGIN_INITIATED',
    SUCCESS_LOGIN_WITH_TOKEN = 'SUCCESS_LOGIN_WITH_TOKEN',
    FAILED_LOGIN_WITH_TOKEN_FAILED = 'FAILED_LOGIN_WITH_TOKEN_FAILED',
    CANCEL_LOGIN_WITH_EMAIL = 'CANCEL_LOGIN_WITH_EMAIL'
}

enum LOGGING_IN_VIA_GOOG_EVENTS {
    COMPLETE = 'GOOG_COMPLETE',
    FAILED = 'GOOG_FAILED'
}

enum LOGGING_IN_VIA_FB_EVENTS {
    COMPLETE = 'GOOG_COMPLETE',
    FAILED = 'GOOG_FAILED'
}

type MachineContext = {
    isLoggingIn: boolean;
    loggingInMode: LoggingInMethod | undefined;
    listenForLoginTokens: boolean;
    buttonLoaders: {
        google: boolean;
        fb: boolean;
        email: boolean;
    };
    loginTokenSessionId: string | undefined;
    error: Error | undefined;
};

const STATE_MACHINE_ID = 'auth-state-machine';
function main(state: MAIN_STATES) {
    return `#${STATE_MACHINE_ID}.${state}`;
}

type MachineEvents =
    // Region ------- Initial
    | {
          type: MAIN_EVENTS.LOAD_SUCCESS;
          payload: { isSignedIn: boolean };
      }
    | {
          type: MAIN_EVENTS.LOGIN_INITIATED;
          payload: {
              method: LoggingInMethod;
          };
      }
    // Region ------- Google --------
    | { type: LOGGING_IN_VIA_GOOG_EVENTS.COMPLETE }
    | { type: LOGGING_IN_VIA_GOOG_EVENTS.FAILED }
    // Region ------- FB --------
    | { type: LOGGING_IN_VIA_FB_EVENTS.COMPLETE }
    | { type: LOGGING_IN_VIA_FB_EVENTS.FAILED }
    // Region ------- Email Login --------
    | {
          type: LOGGING_IN_VIA_EMAIL_EVENTS.SEND_TO_BROWSER_COMPLETED;
          payload: { sessionId: string };
      }
    | { type: LOGGING_IN_VIA_EMAIL_EVENTS.LOGIN_DEEP_LINK_RECEIVED }
    | { type: LOGGING_IN_VIA_EMAIL_EVENTS.TOKEN_LOGIN_INITIATED }
    | { type: LOGGING_IN_VIA_EMAIL_EVENTS.SUCCESS_LOGIN_WITH_TOKEN }
    | { type: LOGGING_IN_VIA_EMAIL_EVENTS.FAILED_LOGIN_WITH_TOKEN_FAILED }
    | { type: LOGGING_IN_VIA_EMAIL_EVENTS.CANCEL_LOGIN_WITH_EMAIL }
    // Region ----- Err
    | { type: MAIN_EVENTS.ERROR_OCCURRED; error: Error }
    // Region ------- SignOut
    | { type: MAIN_EVENTS.SIGN_OUT_TRIGGERED }
    | { type: MAIN_EVENTS.SIGNED_OUT };

const stateMachine = setup({
    types: {
        events: {} as MachineEvents,
        context: {} as MachineContext
    },
    actions: {
        // Region ------- Login methods ----------
        setLoggingInViaEmail: ({ context }) => {
            context.loggingInMode = 'email';
            context.isLoggingIn = true;
        },
        setLoggingInViaGoogle: ({ context }) => {
            context.loggingInMode = 'google';
            context.isLoggingIn = true;
        },
        setLoggingInViaFb: ({ context }) => {
            context.loggingInMode = 'fb';
            context.isLoggingIn = true;
        },
        unsetLoggingIn: ({ context }) => {
            context.loggingInMode = undefined;
            context.isLoggingIn = false;
        },
        // Region ------- Button Loading states ----------
        showEmailBtnLoader: ({ context }) =>
            (context.buttonLoaders.email = true),
        showGoogleBtnLoader: ({ context }) =>
            (context.buttonLoaders.google = true),
        showFbBtnLoader: ({ context }) => (context.buttonLoaders.fb = true),
        clearBtnLoader: ({ context }) =>
            (context.buttonLoaders = {
                google: false,
                fb: false,
                email: false
            }),
        // Region ------- Login Token listening ----------
        setListenForLoginTokens: ({ context }) =>
            (context.listenForLoginTokens = true),
        unsetListenForLoginTokens: ({ context }) =>
            (context.listenForLoginTokens = false)
    }
}).createMachine({
    id: STATE_MACHINE_ID,
    initial: MAIN_STATES.INITIAL,
    context: {
        loggingInMode: undefined,
        listenForLoginTokens: false,
        isLoggingIn: false,
        error: undefined,
        buttonLoaders: {
            google: false,
            fb: false,
            email: false
        },
        loginTokenSessionId: undefined
    },
    states: {
        [MAIN_STATES.INITIAL]: {
            on: {
                [MAIN_EVENTS.LOAD_SUCCESS]: [
                    {
                        target: MAIN_STATES.LOGGED_IN,
                        guard: ({ context, event }) => event.payload.isSignedIn
                    },
                    {
                        target: MAIN_STATES.LOGGED_OUT,
                        guard: ({ context, event }) => !event.payload.isSignedIn
                    }
                ]
            }
        },
        [MAIN_STATES.LOGGING_IN_VIA_FB]: {
            entry: ['setLoggingInViaFb'],
            exit: ['unsetLoggingIn'],
            initial: LOGGING_IN_VIA_FB_STATES.WAITING,
            states: {
                [LOGGING_IN_VIA_FB_STATES.WAITING]: {
                    entry: ['showFbBtnLoader'],
                    on: {
                        [LOGGING_IN_VIA_FB_EVENTS.COMPLETE]:
                            LOGGING_IN_VIA_FB_STATES.COMPLETE,
                        [LOGGING_IN_VIA_FB_EVENTS.FAILED]:
                            LOGGING_IN_VIA_FB_STATES.FAILED
                    }
                },
                [LOGGING_IN_VIA_FB_STATES.COMPLETE]: {
                    exit: ['clearBtnLoader'],
                    after: {
                        1500: main(MAIN_STATES.LOGGED_IN)
                    }
                },
                [LOGGING_IN_VIA_FB_STATES.FAILED]: {
                    entry: ['clearBtnLoader'],
                    after: {
                        5_000: main(MAIN_STATES.LOGGED_OUT)
                    }
                }
            }
        },
        [MAIN_STATES.LOGGING_IN_VIA_GOOG]: {
            entry: ['setLoggingInViaGoogle'],
            exit: ['unsetLoggingIn'],
            initial: LOGGING_IN_VIA_GOOG_STATES.WAITING,
            states: {
                [LOGGING_IN_VIA_GOOG_STATES.WAITING]: {
                    entry: ['showGoogleBtnLoader'],
                    on: {
                        [LOGGING_IN_VIA_GOOG_EVENTS.COMPLETE]:
                            LOGGING_IN_VIA_GOOG_STATES.COMPLETE,
                        [LOGGING_IN_VIA_GOOG_EVENTS.FAILED]:
                            LOGGING_IN_VIA_GOOG_STATES.FAILED
                    },
                    after: {
                        10_000: LOGGING_IN_VIA_GOOG_STATES.FAILED
                    }
                },
                [LOGGING_IN_VIA_GOOG_STATES.COMPLETE]: {
                    exit: ['clearBtnLoader'],
                    always: main(MAIN_STATES.LOGGED_IN)
                },
                [LOGGING_IN_VIA_GOOG_STATES.FAILED]: {
                    entry: ['clearBtnLoader'],
                    always: main(MAIN_STATES.LOGGED_OUT)
                }
            }
        },
        [MAIN_STATES.LOGGING_IN_VIA_EMAIL]: {
            entry: ['setLoggingInViaEmail'],
            exit: ['unsetLoggingIn', 'unsetListenForLoginTokens'],
            initial: LOGGING_IN_VIA_EMAIL_STATES.SEND_TO_BROWSER_INITIATED,
            states: {
                [LOGGING_IN_VIA_EMAIL_STATES.SEND_TO_BROWSER_INITIATED]: {
                    entry: ['showEmailBtnLoader'],
                    on: {
                        [LOGGING_IN_VIA_EMAIL_EVENTS.SEND_TO_BROWSER_COMPLETED]:
                            {
                                target: LOGGING_IN_VIA_EMAIL_STATES.SEND_TO_BROWSER_COMPLETED,
                                actions: [
                                    ({ context, event }) => {
                                        context.loginTokenSessionId =
                                            event.payload.sessionId;
                                    }
                                ]
                            }
                    },
                    after: {
                        // Move to log out state on timeout
                        5000: main(MAIN_STATES.LOGGED_OUT)
                    }
                },
                [LOGGING_IN_VIA_EMAIL_STATES.SEND_TO_BROWSER_COMPLETED]: {
                    entry: ['clearBtnLoader'],
                    always: LOGGING_IN_VIA_EMAIL_STATES.WAITING_FOR_TOKEN
                },
                [LOGGING_IN_VIA_EMAIL_STATES.WAITING_FOR_TOKEN]: {
                    entry: ['setListenForLoginTokens'],
                    exit: ['unsetListenForLoginTokens'],
                    on: {
                        [LOGGING_IN_VIA_EMAIL_EVENTS.LOGIN_DEEP_LINK_RECEIVED]:
                            LOGGING_IN_VIA_EMAIL_STATES.LOGIN_DEEP_LINK_RECEIVED,
                        [LOGGING_IN_VIA_EMAIL_EVENTS.CANCEL_LOGIN_WITH_EMAIL]: {
                            target: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_CANCELLED
                        }
                    },
                    after: {
                        // Move to the failed state after 1 min
                        // 60000: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                        10_000: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                    }
                },
                [LOGGING_IN_VIA_EMAIL_STATES.LOGIN_DEEP_LINK_RECEIVED]: {
                    on: {
                        [LOGGING_IN_VIA_EMAIL_EVENTS.TOKEN_LOGIN_INITIATED]: [
                            LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_INITIATED
                        ],
                        [LOGGING_IN_VIA_EMAIL_EVENTS.CANCEL_LOGIN_WITH_EMAIL]: {
                            target: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_CANCELLED
                        }
                    },
                    after: {
                        // Move to the failed state after 1 min
                        // 60000: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                        10_000: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                    }
                },
                [LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_INITIATED]: {
                    on: {
                        [LOGGING_IN_VIA_EMAIL_EVENTS.SUCCESS_LOGIN_WITH_TOKEN]:
                            [
                                LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_COMPLETED
                            ],
                        // ----
                        [LOGGING_IN_VIA_EMAIL_EVENTS.FAILED_LOGIN_WITH_TOKEN_FAILED]:
                            [
                                LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                            ]
                    },
                    after: {
                        // Move to the failed state after 1 min
                        // 60000: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                        10_000: LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED
                    }
                },
                [LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_COMPLETED]: {
                    after: {
                        1500: main(MAIN_STATES.LOGGED_IN)
                    }
                },
                [LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_FAILED]: {
                    after: {
                        2_500: main(MAIN_STATES.LOGGED_OUT)
                    }
                },
                [LOGGING_IN_VIA_EMAIL_STATES.LOGIN_WITH_TOKEN_CANCELLED]: {
                    always: main(MAIN_STATES.LOGGED_OUT)
                }
            }
        },
        [MAIN_STATES.LOGGED_IN]: {
            entry: [
                ({ context }) => {
                    context.loginTokenSessionId = undefined;
                }
            ],
            on: {
                [MAIN_EVENTS.SIGN_OUT_TRIGGERED]: MAIN_STATES.LOGGING_OUT
            }
        },
        [MAIN_STATES.LOGGING_OUT]: {
            on: {
                [MAIN_EVENTS.SIGNED_OUT]: MAIN_STATES.LOGGED_OUT
            },
            after: {
                5_000: main(MAIN_STATES.LOGGED_IN)
            }
        },
        [MAIN_STATES.LOGGED_OUT]: {
            on: {
                [MAIN_EVENTS.LOGIN_INITIATED]: [
                    {
                        target: MAIN_STATES.LOGGING_IN_VIA_EMAIL,
                        guard: ({ event }) => event.payload.method === 'email'
                    },
                    {
                        target: MAIN_STATES.LOGGING_IN_VIA_GOOG,
                        guard: ({ event }) => event.payload.method === 'google'
                    },
                    {
                        target: MAIN_STATES.LOGGING_IN_VIA_FB,
                        guard: ({ event }) => event.payload.method === 'fb'
                    }
                ]
            }
        }
    }
});

function getLoginViaEmailState(
    state: StateFrom<typeof stateMachine>
): LOGGING_IN_VIA_EMAIL_STATES | false {
    if (
        state.matches(MAIN_STATES.LOGGING_IN_VIA_EMAIL) &&
        typeof state.value === 'object' &&
        'LOGGING_IN_VIA_EMAIL' in state.value
    ) {
        const value = state.value.LOGGING_IN_VIA_EMAIL;
        return value as LOGGING_IN_VIA_EMAIL_STATES;
    }
    return false;
}

function useDeepLinkClerkTicketSignIn(
    enabled: boolean,
    send: ActorRefFrom<typeof stateMachine>['send'],
    state: StateFrom<typeof stateMachine>
) {
    const linkingURL = useLinkingURL();
    const { signIn, setActive } = useSignIn();
    const { context } = state;
    const [isAttempted, setIsAttempted] = useState(false);

    const attemptLoginViaTicket = useCallback(
        async (ticket: string) => {
            if (signIn && setActive) {
                const signInRes = await signIn.create({
                    strategy: 'ticket',
                    ticket
                });

                await setActive({
                    session: signInRes.createdSessionId
                });
            }
        },
        [signIn, setActive]
    );

    useEffect(() => {
        if (enabled && linkingURL) {
            send({
                type: LOGGING_IN_VIA_EMAIL_EVENTS.LOGIN_DEEP_LINK_RECEIVED
            });

            const { queryParams, path } = parse(linkingURL);

            if (
                !isAttempted &&
                queryParams?.token &&
                queryParams?.sessionId === context.loginTokenSessionId
            ) {
                setIsAttempted(true);
                let ticket = queryParams.token;

                if (Array.isArray(ticket)) {
                    ticket = ticket[0];
                }

                send({
                    type: LOGGING_IN_VIA_EMAIL_EVENTS.TOKEN_LOGIN_INITIATED
                });

                attemptLoginViaTicket(ticket)
                    .then(() => {
                        send({
                            type: LOGGING_IN_VIA_EMAIL_EVENTS.SUCCESS_LOGIN_WITH_TOKEN
                        });
                    })
                    .catch((e) => {
                        console.error(JSON.stringify(e, null, 2));
                        send({
                            type: LOGGING_IN_VIA_EMAIL_EVENTS.FAILED_LOGIN_WITH_TOKEN_FAILED
                        });
                    });
            }
        }
    }, [
        linkingURL,
        send,
        enabled,
        attemptLoginViaTicket,
        isAttempted,
        setIsAttempted,
        context.loginTokenSessionId
    ]);
}

function useGoogleAuth(
    send: ActorRefFrom<typeof stateMachine>['send'],
    state: StateFrom<typeof stateMachine>
) {
    const { startSSOFlow } = useSSO();
    const startGoogleSignInFlow = useCallback(async () => {
        try {
            send({
                type: MAIN_EVENTS.LOGIN_INITIATED,
                payload: { method: 'google' }
            });
            const { authSessionResult, createdSessionId, setActive } =
                await startSSOFlow({
                    strategy: 'oauth_google'
                });

            if (
                authSessionResult?.type === 'success' &&
                setActive &&
                createdSessionId
            ) {
                await setActive({ session: createdSessionId });
                send({
                    type: LOGGING_IN_VIA_GOOG_EVENTS.COMPLETE
                });
            } else {
                throw new Error('Handle This');
            }
        } catch (e) {
            send({
                type: LOGGING_IN_VIA_GOOG_EVENTS.FAILED
            });
            console.debug(JSON.stringify(e, null, 2));
        }
    }, [send, startSSOFlow]);

    return {
        startGoogleSignInFlow
    };
}

function useFBAuth(
    send: ActorRefFrom<typeof stateMachine>['send'],
    state: StateFrom<typeof stateMachine>
) {
    const { startSSOFlow } = useSSO();
    const startFBSignInFlow = useCallback(async () => {
        try {
            send({
                type: MAIN_EVENTS.LOGIN_INITIATED,
                payload: { method: 'fb' }
            });
            const { authSessionResult, createdSessionId, setActive } =
                await startSSOFlow({
                    strategy: 'oauth_facebook'
                });

            if (
                authSessionResult?.type === 'success' &&
                setActive &&
                createdSessionId
            ) {
                await setActive({ session: createdSessionId });
                send({
                    type: LOGGING_IN_VIA_FB_EVENTS.COMPLETE
                });
            } else {
                throw new Error('Handle This');
            }
        } catch (e) {
            send({
                type: LOGGING_IN_VIA_FB_EVENTS.FAILED
            });
            console.debug(JSON.stringify(e, null, 2));
        }
    }, [send, startSSOFlow]);

    return {
        startFBSignInFlow
    };
}

export default function AuthProvider(props: { children: ReactNode }) {
    const { children } = props;

    // Region ----------------------- States -----------------------
    const [loginWihEmailState, setLoginWihEmailState] = useState<
        LOGGING_IN_VIA_EMAIL_STATES | false
    >(false);

    // Region ----------------------- Hooks -----------------------
    const [state, send] = useMachine(stateMachine);
    const { isSignedIn, signOut: clerkSignOut, isLoaded } = useAuth();
    const [enableDeepLinkLogin, setEnableDeepLinkLogin] = useState(false);
    const { startGoogleSignInFlow } = useGoogleAuth(send, state);
    const { startFBSignInFlow } = useFBAuth(send, state);

    const [isAdmin, setIsAdmin] = useState(false);
    const { user } = useUser();

    useEffect(() => {
        if (user && user.publicMetadata.role === 'ADMIN') {
            setIsAdmin(true);
        }
    }, [isSignedIn, user]);

    useDeepLinkClerkTicketSignIn(enableDeepLinkLogin, send, state);

    // Region ----------------------- Effects -----------------------
    useEffect(() => {
        if (isLoaded) {
            send({
                type: MAIN_EVENTS.LOAD_SUCCESS,
                payload: {
                    isSignedIn
                }
            });
        }
    }, [isLoaded, isSignedIn, send]);

    useEffect(() => {
        if (getLoginViaEmailState(state) === 'WAITING_FOR_TOKEN') {
            setEnableDeepLinkLogin(true);
        }
        {
            const subState = getLoginViaEmailState(state);
            setLoginWihEmailState(subState);
        }
    }, [setLoginWihEmailState, state]);

    useEffect(() => {
        console.log(
            'loginWihEmailState AuthContext ----> ',
            loginWihEmailState
        );
    }, [loginWihEmailState]);

    // Region ----------------------- Callbacks Modal Control -----------------------
    const signOut = useCallback(async () => {
        send({
            type: MAIN_EVENTS.SIGN_OUT_TRIGGERED
        });
        await clerkSignOut();
        send({
            type: MAIN_EVENTS.SIGNED_OUT
        });
    }, [clerkSignOut, send]);

    // Region ----------------------- Callbacks Login Actions -----------------------
    // const triggerFBLogin = useCallback(() => {}, []);
    // const triggerGoogLogin = useCallback(() => {}, []);
    const triggerEmailLogin = useCallback(async () => {
        try {
            send({
                type: MAIN_EVENTS.LOGIN_INITIATED,
                payload: { method: 'email' }
            });

            const sessionId = nanoid(12);

            const loginURL = new URL('https://app-dash.gemxe.com/app-auth');
            loginURL.searchParams.set('sessionId', sessionId);
            await Linking.openURL(loginURL.toString());

            send({
                type: LOGGING_IN_VIA_EMAIL_EVENTS.SEND_TO_BROWSER_COMPLETED,
                payload: { sessionId }
            });
        } catch (e) {
            console.error('[email-login]: ', e);
        }
    }, [send]);

    // Region ----------------------- Memo -----------------------
    const contextValue = useMemo<AuthContextType>(
        () => ({
            // State
            isSignedIn: isSignedIn || false,
            isAdmin: isAdmin,
            // Actions
            signOut: signOut,
            // Progress
            loginBtnLoaders: state?.context.buttonLoaders,
            // Login states
            loginViaEmailState: loginWihEmailState,
            // Login Triggers
            triggerFBLogin: startFBSignInFlow,
            triggerGoogLogin: startGoogleSignInFlow,
            triggerEmailLogin: triggerEmailLogin,
            cancelEmailLogin: async () => {
                send({
                    type: LOGGING_IN_VIA_EMAIL_EVENTS.CANCEL_LOGIN_WITH_EMAIL
                });
            }
        }),
        [
            isSignedIn,
            signOut,
            state?.context.buttonLoaders,
            loginWihEmailState,
            startGoogleSignInFlow,
            startFBSignInFlow,
            triggerEmailLogin,
            send
        ]
    );

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}
