import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider
} from '@react-navigation/native';
import '@/global.css';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useFonts } from 'expo-font';
import { Redirect, Slot, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import { useColorScheme } from '@/hooks/useColorScheme';
import { Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { IOSOnly } from '@/components/IOSOnly';
import SearchProvider from '@/providers/search-provider';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { ClerkProvider } from '@clerk/clerk-expo';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SplashScreen from '@/components/ui/SplashScreen';
import AuthProvider, { AuthContext } from '@/providers/auth-provider';
import AlertDialogProvider from '@/providers/alert-dialog-provider';
import ProtectedRoute from '@/components/nav/ProtectedRoute';
import { useContext, useEffect } from 'react';
import NewPostProvider from '@/providers/new-post-provider';
import RestAPIProvider from '@/providers/rest-api-provider';
import NumberDialogProvider from '@/providers/number-dialog-provider';
import * as NativeSplashScreen from 'expo-splash-screen';

const queryClient = new QueryClient();

// Keep the splash screen visible while we fetch resources
NativeSplashScreen.preventAutoHideAsync();

function ModeRouter() {
    const { isAdmin } = useContext(AuthContext);

    useEffect(() => {
        console.log('isAdmin', isAdmin);
    }, [isAdmin]);

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'none'
            }}
        >
            <Stack.Protected guard={!isAdmin}>
                <Stack.Screen name="(user)" />
            </Stack.Protected>
            <Stack.Protected guard={isAdmin}>
                <Stack.Screen name="admin" />
            </Stack.Protected>
        </Stack>
    );
}

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [loaded] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf')
    });

    if (!loaded) {
        // Async font loading only occurs in development.
        return null;
    }

    return (
        <SafeAreaProvider>
            <ClerkProvider tokenCache={tokenCache}>
                <GluestackUIProvider mode="light">
                    <QueryClientProvider client={queryClient}>
                        <RestAPIProvider>
                            <SplashScreen>
                                <AuthProvider>
                                    <NewPostProvider>
                                        <NumberDialogProvider>
                                            <AlertDialogProvider>
                                                <ThemeProvider
                                                    value={
                                                        colorScheme === 'dark'
                                                            ? DarkTheme
                                                            : DefaultTheme
                                                    }
                                                >
                                                    <SearchProvider>
                                                        <GestureHandlerRootView>
                                                            <IOSOnly>
                                                                <StatusBar
                                                                    backgroundColor={
                                                                        '#FFFFFF'
                                                                    }
                                                                    hidden={
                                                                        false
                                                                    }
                                                                    translucent={
                                                                        true
                                                                    }
                                                                />
                                                            </IOSOnly>
                                                            <ModeRouter />
                                                        </GestureHandlerRootView>
                                                    </SearchProvider>
                                                </ThemeProvider>
                                            </AlertDialogProvider>
                                        </NumberDialogProvider>
                                    </NewPostProvider>
                                </AuthProvider>
                            </SplashScreen>
                        </RestAPIProvider>
                    </QueryClientProvider>
                </GluestackUIProvider>
            </ClerkProvider>
        </SafeAreaProvider>
    );
}
