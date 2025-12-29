import React, {
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState
} from 'react';
import BottomSheet, {
    BottomSheetBackdrop,
    BottomSheetScrollView,
    BottomSheetView
} from '@gorhom/bottom-sheet';
import { SearchBarContext } from '@/providers/search-provider';
import { Button, Keyboard, View } from 'react-native';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchRefinementFragment from '@/components/fragments/search-refinement-fragment';

export default function SearchFilterDrawer() {
    const insets = useSafeAreaInsets();

    const { isFilterDrawerOpen, setIsFilterDrawerOpen } =
        useContext(SearchBarContext);

    const [isSearchDrawerFirstOpened, setIsSearchDrawerFirstOpened] =
        useState(false);

    const snapPoints = useMemo(() => ['85%'], []);
    const sheetRef = useRef<BottomSheet>(null);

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
                    <BottomSheetView className={'p-0 bg-white z-10'}>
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
                                    onPress={() => {
                                        setIsFilterDrawerOpen(false);
                                    }}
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
                            <Box className={'mt-10'}>
                                <SearchRefinementFragment />
                            </Box>
                        </View>
                    </BottomSheetScrollView>
                </BottomSheet>
            )}
        </>
    );
}
