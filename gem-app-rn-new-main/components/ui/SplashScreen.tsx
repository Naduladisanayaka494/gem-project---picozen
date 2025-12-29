import { useAuth, useClerk } from '@clerk/clerk-expo';
import { ReactNode, useEffect, useState } from 'react';
import * as NativeSplashScreen from 'expo-splash-screen';

export default function SplashScreen(props: { children: ReactNode }) {
    const { children } = props;

    const { isLoaded: clerkLoaded } = useAuth();
    const [allDone, setAllDone] = useState(false);

    useEffect(() => {
        if (clerkLoaded) {
            const t = setTimeout(() => {
                setAllDone(true);
            }, 2000);

            return () => clearTimeout(t);
        }
    }, [clerkLoaded]);

    useEffect(() => {
        if (allDone) {
            NativeSplashScreen.hide();
        }
    }, [allDone]);

    return <>{children}</>;

    // return (
    //     <View
    //         className={
    //             'flex flex-col items-center justify-center h-full w-full bg-black'
    //         }
    //     >
    //         <Text className={'text-white'}>Loading ...</Text>
    //     </View>
    // );
}
