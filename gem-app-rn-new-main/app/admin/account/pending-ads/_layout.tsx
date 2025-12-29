import '@/global.css';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function PendingAdsLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen name="/" />
        </Stack>
    );
}
