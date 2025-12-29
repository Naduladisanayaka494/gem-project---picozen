import { ReactNode, createContext, useState } from 'react';
import type { paths } from '@/types/api-schema';
import createClient from 'openapi-fetch';
import { useAuth } from '@clerk/clerk-expo';

export type RestAPIContextType = {
    restAPIClient: ReturnType<typeof createClient<paths>>;
    getToken: () => Promise<string | null>;
};

export const RestAPIContext = createContext<RestAPIContextType>({
    restAPIClient: {} as ReturnType<typeof createClient<paths>>,
    getToken: async () => ''
});

export default function RestAPIProvider(props: { children: ReactNode }) {
    const { getToken } = useAuth();

    return (
        <RestAPIContext.Provider
            value={{
                restAPIClient: createClient<paths>({
                    baseUrl: `${process.env.EXPO_PUBLIC_API_BASE_URL}`
                }),
                getToken: async () => await getToken()
            }}
        >
            {props.children}
        </RestAPIContext.Provider>
    );
}
