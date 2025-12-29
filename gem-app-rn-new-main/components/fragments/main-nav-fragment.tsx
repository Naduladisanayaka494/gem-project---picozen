import {
    Tabs as CustomTabs,
    TabList,
    TabTrigger,
    TabSlot,
    TabTriggerSlotProps
} from 'expo-router/ui';
import { usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import {
    CirclePlus,
    House,
    Search,
    ShieldUser,
    Store,
    User
} from 'lucide-react-native';
import React, { JSX, useContext } from 'react';
import { Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AuthContext } from '@/providers/auth-provider';
import { SearchBarContext } from '@/providers/search-provider';
import { NewPostContext } from '@/providers/new-post-provider';

const ICON_SIZE = 24;

function TabIconWrapper({
    iconName,
    icon,
    isFocused,
    ...props
}: {
    iconName: 'home' | 'search' | 'add' | 'stores' | 'account';
    icon: (props: { isFocused: boolean | undefined }) => JSX.Element;
} & TabTriggerSlotProps) {
    return (
        <Pressable
            {...props}
            onPress={async (args) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                if (props.onPress) {
                    props.onPress(args);
                }
            }}
            className={'p-2 flex flex-row'}
        >
            <Box
                className={`py-3 px-4 rounded-xl h-fit my-auto ${
                    isFocused ? 'bg-primary-200' : 'bg-primary-100/70'
                }`}
            >
                {icon({ isFocused })}
            </Box>
        </Pressable>
    );
}

function NewButton(props: { onPress?: () => void }) {
    return (
        <Pressable className={''} onPress={props.onPress}>
            <Box
                className={
                    'flex flex-row h-full items-center justify-center px-4'
                }
            >
                <CirclePlus
                    color={'#066397'}
                    size={40}
                    strokeWidth={1.3}
                    className={'mx-auto my-auto bg-yellow-300'}
                />
            </Box>
        </Pressable>
    );
}

export default function MainNavFragment(props: { isAdmin?: boolean }) {
    const { isAdmin } = props;

    // Region ----------------------- Hooks -----------------------
    const router = useRouter();
    const pathname = usePathname();
    const insets = useSafeAreaInsets();

    // Region ----------------------- Contexts -----------------------
    // const { isAdmin } = useContext(AuthContext);
    const { isNewPostDrawerOpen, setIsNewPostDrawerOpen } =
        useContext(NewPostContext);

    // Region ----------------------- States -----------------------

    return (
        <CustomTabs className={'pt-0'}>
            <TabSlot />
            <TabList
                style={{
                    paddingBottom: insets.bottom
                }}
                className={'px-5 bg-primary-100/70 pb-1 pt-2 h-28'}
            >
                <TabTrigger name="home" href={isAdmin ? '/admin' : '/'} asChild>
                    <TabIconWrapper
                        iconName={'home'}
                        icon={({ isFocused }) => (
                            <Box className={'w-fit h-fit mx-auto my-auto'}>
                                <House
                                    color={'#066397'}
                                    size={ICON_SIZE}
                                    className={'mx-auto my-auto'}
                                />
                                {/*<SearchIcon height={ICON_SIZE} width={ICON_SIZE}/>*/}
                            </Box>
                        )}
                    />
                </TabTrigger>
                <TabTrigger
                    name="search"
                    href={isAdmin ? '/admin/search' : '/search'}
                    asChild
                    onPress={(e) => {
                        e.preventDefault();
                        if (pathname === '/search') {
                            router.replace('/search/results');
                        } else {
                            router.navigate('/search');
                        }
                    }}
                >
                    <TabIconWrapper
                        iconName={'search'}
                        icon={({ isFocused }) => (
                            <Box className={'w-fit h-fit mx-auto my-auto'}>
                                <Search
                                    color={'#066397'}
                                    size={ICON_SIZE}
                                    strokeWidth={2.3}
                                    className={'mx-auto my-auto'}
                                />
                                {/*<SearchIcon height={ICON_SIZE} width={ICON_SIZE}/>*/}
                            </Box>
                        )}
                    />
                </TabTrigger>
                {!isAdmin && (
                    <>
                        <NewButton
                            onPress={() => {
                                setIsNewPostDrawerOpen(true);
                            }}
                        />
                        <TabTrigger
                            name={'new'}
                            href={'/new'}
                            style={{
                                display: 'none'
                            }}
                        />
                    </>
                )}
                <TabTrigger
                    name="store"
                    href={isAdmin ? '/admin/store' : '/store'}
                    asChild
                >
                    <TabIconWrapper
                        iconName={'search'}
                        icon={({ isFocused }) => (
                            <Box className={'w-fit h-fit mx-auto my-auto'}>
                                <Store
                                    color={'#066397'}
                                    size={ICON_SIZE}
                                    className={'mx-auto my-auto'}
                                />
                                {/*<StoreIcon height={ICON_SIZE} width={ICON_SIZE}/>*/}
                            </Box>
                        )}
                    />
                </TabTrigger>
                <TabTrigger
                    name="account"
                    href={isAdmin ? '/admin/account' : '/account'}
                    asChild
                >
                    <TabIconWrapper
                        iconName={'search'}
                        icon={({ isFocused }) => (
                            <Box className={'w-fit h-fit mx-auto my-auto'}>
                                {!isAdmin && (
                                    <User
                                        color={'#066397'}
                                        size={ICON_SIZE}
                                        strokeWidth={2.3}
                                        className={'mx-auto my-auto'}
                                    />
                                )}
                                {isAdmin && (
                                    <ShieldUser
                                        color={'#066397'}
                                        size={ICON_SIZE}
                                        strokeWidth={2.3}
                                        className={'mx-auto my-auto'}
                                    />
                                )}
                            </Box>
                        )}
                    />
                </TabTrigger>
                {/*    These are Not shown on main tab but required to travel */}
                <TabTrigger
                    name={'create'}
                    href={'/create'}
                    style={{
                        display: 'none'
                    }}
                />
            </TabList>
        </CustomTabs>
    );
}
