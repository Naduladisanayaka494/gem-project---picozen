import '@/global.css';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function StoreLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen name="/gem-advert/[advert-id]" />
            <Stack.Screen name="/jewelry-advert/[advert-id]" />
        </Stack>
    );
}
