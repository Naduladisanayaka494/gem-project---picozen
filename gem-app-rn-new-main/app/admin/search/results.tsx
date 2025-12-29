import {
    Button,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet
} from 'react-native';
import { useContext } from 'react';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import HPaddedView from '@/components/ui/HPaddedView';
import Searchbar from '@/components/ui/searchbar';
import { Box } from '@/components/ui/box';
import AdvertCard from '@/components/ui/advert-card';
import { useRouter } from 'expo-router';
import { SearchBarContext } from '@/providers/search-provider';

export default function ResultsScreen() {
    const router = useRouter();

    const { isFilterDrawerOpen, setIsFilterDrawerOpen } =
        useContext(SearchBarContext);

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col h-full'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <HPaddedView className={'mt-2'}>
                    <Searchbar />
                </HPaddedView>
                <Button
                    title={'Press'}
                    onPress={() => setIsFilterDrawerOpen(true)}
                />
                <ScrollView className={'mt-5 flex-1'}>
                    <HPaddedView
                        className={
                            'flex flex-row flex-wrap gap-5 justify-between pb-5'
                        }
                    >
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Emerald Cut Gem'}
                                type={'EMERALD'}
                                price={256000}
                                imageURL={
                                    'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Garnet Gem'}
                                type={'GARNET'}
                                price={85000}
                                imageURL={
                                    'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Emerald Cut Gem'}
                                type={'NECKLACES'}
                                price={1300000}
                                imageURL={
                                    'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Emerald Cut Gem'}
                                type={'EMERALD'}
                                price={256000}
                                imageURL={
                                    'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Garnet Gem'}
                                type={'GARNET'}
                                price={85000}
                                imageURL={
                                    'https://www.gemsinsrilanka.com/wp-content/uploads/2021/01/Garnet-1.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Emerald Cut Gem'}
                                type={'NECKLACES'}
                                price={1300000}
                                imageURL={
                                    'https://i.etsystatic.com/19805945/r/il/09692b/5440547688/il_1588xN.5440547688_6bpw.jpg'
                                }
                            />
                        </Box>
                        <Box className={'w-[47.5%] sm:w-[31%] md:w-[24%]'}>
                            <AdvertCard
                                title={'Emerald Cut Gem'}
                                type={'EMERALD'}
                                price={256000}
                                imageURL={
                                    'https://m.media-amazon.com/images/I/81RD2owznCL._AC_SL1500_.jpg'
                                }
                            />
                        </Box>
                    </HPaddedView>
                </ScrollView>
            </KeyboardAvoidingView>
            {/*{showBottomSheet && <BottomSheet*/}
            {/*    ref={sheetRef}*/}
            {/*    index={0}*/}
            {/*    snapPoints={snapPoints}*/}
            {/*    enableDynamicSizing={false}*/}
            {/*    onChange={handleSheetChange}*/}
            {/*    backdropComponent={renderBackdrop}*/}
            {/*>*/}
            {/*    <BottomSheetView>*/}
            {/*        <Box className={"flex flex-col p-3"}>*/}
            {/*            <Box className={"flex flex-row"}>*/}
            {/*                <Button*/}
            {/*                    title={"Close"}*/}
            {/*                    onPress={() => setShowBottomSheet(false)}*/}
            {/*                />*/}
            {/*            </Box>*/}
            {/*        </Box>*/}
            {/*    </BottomSheetView>*/}
            {/*    <BottomSheetScrollView>*/}
            {/*        {Array.from({length: 21}, (_, i) => i).map(i => (*/}
            {/*            <Box key={i} className={"py-10 px-3"}>*/}
            {/*                <Text>Index {i}</Text>*/}
            {/*            </Box>*/}
            {/*        ))}*/}
            {/*    </BottomSheetScrollView>*/}
            {/*</BottomSheet>}*/}
        </CustomSafeAreaView>
    );
}

const styles = StyleSheet.create({
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute'
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8
    }
});
