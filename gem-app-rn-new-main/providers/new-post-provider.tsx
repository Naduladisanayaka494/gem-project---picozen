import { createContext, ReactNode, useState } from 'react';

export type NewPostContextType = {
    isNewPostDrawerOpen: boolean;
    setIsNewPostDrawerOpen: (isOpen: boolean) => void;
};

export const NewPostContext = createContext<NewPostContextType>({
    isNewPostDrawerOpen: false,
    setIsNewPostDrawerOpen: () => {}
});

export default function NewPostProvider(props: { children: ReactNode }) {
    // Region ----------------- States -------------------
    const [isNewPostDrawerOpen, setIsNewPostDrawerOpen] = useState(false);

    return (
        <NewPostContext.Provider
            value={{
                isNewPostDrawerOpen,
                setIsNewPostDrawerOpen
            }}
        >
            {props.children}
        </NewPostContext.Provider>
    );
}
