import '@/global.css';
import { Stack } from 'expo-router';
import 'react-native-reanimated';
import { useContext } from 'react';
import { AuthContext } from '@/providers/auth-provider';

export default function StoreLayout() {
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
            </Stack.Protected>
            <Stack.Protected guard={!isSignedIn}>
                <Stack.Screen name="/login" />
            </Stack.Protected>
        </Stack>
    );
}
