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
            <Stack.Screen name="/" />
            <Stack.Screen name="/gem-advert/[advert-id]/[owner-id]" />
            <Stack.Screen name="/jewellery-advert/[advert-id]/[owner-id]" />
        </Stack>
    );
}
