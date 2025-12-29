import '@/global.css';
import { Redirect, Stack } from 'expo-router';
import 'react-native-reanimated';
import { useContext, useEffect } from 'react';
import { AuthContext } from '@/providers/auth-provider';

export default function Layout() {
    const { isSignedIn } = useContext(AuthContext);

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'none'
            }}
        >
            <Stack.Protected guard={isSignedIn}>
                <Stack.Screen name="index" />
                <Stack.Screen name="store" />
                <Stack.Screen name="advert" />
                <Stack.Screen name="post" />
            </Stack.Protected>

            <Stack.Protected guard={!isSignedIn}>
                <Stack.Screen name="/login" />
            </Stack.Protected>
        </Stack>
    );
}
