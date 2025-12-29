import React, {
    useRef,
    useMemo,
    useCallback,
    useState,
    useContext,
    useEffect
} from 'react';
import { Button, Keyboard, View } from 'react-native';
import { Box } from '@/components/ui/box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, {
    BottomSheetView,
    BottomSheetScrollView,
    BottomSheetBackdrop
} from '@gorhom/bottom-sheet';
import SearchFilters from '@/components/ui/search-filters';
import { Heading } from '@/components/ui/heading';
import { SearchBarContext } from '@/providers/search-provider';
import MainNavFragment from '@/components/fragments/main-nav-fragment';

function Modals() {
    const insets = useSafeAreaInsets();

    const sheetRef = useRef<BottomSheet>(null);
    const snapPoints = useMemo(() => ['85%'], []);
    const [isSearchDrawerFirstOpened, setIsSearchDrawerFirstOpened] =
        useState(false);

    const { isFilterDrawerOpen, setIsFilterDrawerOpen } =
        useContext(SearchBarContext);

    useEffect(() => {
        if (isFilterDrawerOpen) {
            if (!isSearchDrawerFirstOpened) {
                setIsSearchDrawerFirstOpened(true);
            } else {
                sheetRef.current?.expand();
            }
        } else {
            sheetRef.current?.close();
        }
    }, [isFilterDrawerOpen, isSearchDrawerFirstOpened]);

    useEffect(() => {
        sheetRef.current?.close();
    });

    const renderBackdrop = useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
            />
        ),
        []
    );

    return (
        <>
            {isSearchDrawerFirstOpened && (
                <BottomSheet
                    ref={sheetRef}
                    index={0}
                    snapPoints={snapPoints}
                    enableDynamicSizing={false}
                    // onChange={handleSheetChange}
                    enablePanDownToClose={true}
                    backdropComponent={renderBackdrop}
                    onClose={() => {
                        Keyboard.dismiss();
                        setIsFilterDrawerOpen(false);
                    }}
                    // footerComponent={renderFooter}
                >
                    <BottomSheetView className={'p-0'}>
                        <Box className={'flex flex-row relative h-14'}>
                            <Heading className={'mx-auto my-auto'} size={'lg'}>
                                Search Filters
                            </Heading>
                            <Box
                                className={
                                    'absolute right-3 flex flex-row h-14 justify-center items-center'
                                }
                            >
                                <Button
                                    title={'Close'}
                                    onPress={() => setIsFilterDrawerOpen(false)}
                                />
                            </Box>
                        </Box>
                    </BottomSheetView>
                    <BottomSheetScrollView>
                        <View
                            style={{
                                paddingBottom: insets.bottom
                            }}
                        >
                            <SearchFilters />
                        </View>
                    </BottomSheetScrollView>
                </BottomSheet>
            )}
        </>
    );
}

export default function TabLayout() {
    return (
        <>
            <MainNavFragment isAdmin={true} />
            <Modals />
        </>
    );
}
