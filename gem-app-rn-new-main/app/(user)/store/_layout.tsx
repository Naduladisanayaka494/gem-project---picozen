import "@/global.css";
import {Stack} from 'expo-router';
import 'react-native-reanimated';

export default function StoreLayout() {

    return (
        <Stack screenOptions={{
            headerShown: false,
            animation: 'none',
        }}>
            <Stack.Screen name="/"/>
            <Stack.Screen name="/[store-id]"/>
            <Stack.Screen name="/my-store"/>
        </Stack>
    );
}
