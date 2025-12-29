import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider
} from '@react-navigation/native';
import '@/global.css';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import { useColorScheme } from '@/hooks/useColorScheme';
import { Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { IOSOnly } from '@/components/IOSOnly';
import SearchProvider from '@/providers/search-provider';
import { Tabs } from 'expo-router';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Box } from '@/components/ui/box';

export default function SearchLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                animation: 'none',
                tabBarStyle: {
                    display: 'none'
                }
            }}
        >
            <Tabs.Screen name="/" />
            <Tabs.Screen name="/results" />
        </Tabs>

        // <Stack screenOptions={{
        //     headerShown: false,
        //     animation: 'none',
        // }}>
        //     <Stack.Screen name="/"/>
        //     <Stack.Screen name="/results"/>
        // </Stack>
    );
}
