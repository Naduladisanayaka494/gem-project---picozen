import {
    KeyboardAvoidingView,
    Platform,
    SectionList,
    View
} from 'react-native';
import CustomSafeAreaView from '@/components/CustomSafeAreaView';
import HPaddedView from '@/components/ui/HPaddedView';
import Searchbar from '@/components/ui/searchbar';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Clock3 } from 'lucide-react-native';
import { Image } from '@/components/ui/image';
import { useContext, useState, useEffect } from 'react';
import { SearchBarContext } from '@/providers/search-provider';

enum SectionType {
    RECENT,
    TRENDING,
    SUGGESTED_FOR_YOU
}

const DATA = [
    {
        title: 'Trending',
        type: SectionType.TRENDING,
        data: [
            {
                name: 'Topaz Studs',
                image: 'https://images-cdn.ubuy.co.in/63646cf7baa2d7593e7ef718-sky-blue-topaz-gemstone-8mm-stud.jpg'
            },
            {
                name: 'Rose Gold Chain',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxscbCtiIjkTEe6moVLWAFF2OY1K2jKFIARA&s'
            },
            {
                name: 'Amethyst Locket',
                image: 'https://www.chamathkajewellers.lk/wp-content/uploads/2024/01/Pendant-1-scaled.jpg'
            },
            {
                name: 'Turquoise Cuff',
                image: 'https://yourgreatfinds.net/cdn/shop/files/vintage-sterling-silver-brass-copper-spiderweb-turquoise-cuff-bracelet-212_grande.jpg?v=1721781981'
            }
        ]
    },
    {
        title: 'Suggested for you',
        type: SectionType.SUGGESTED_FOR_YOU,
        data: [
            {
                name: 'Diamond Earrings',
                image: 'https://gearjewellers.ie/cdn/shop/files/round-halo-diamond-earrings-0-33-ct-18ct-white-gold-gear-408.jpg?v=1745341897'
            },
            {
                name: 'Pearl Choker',
                image: 'https://marianilsdotter.com/_next/image?url=https%3A%2F%2Fmarianilsdotter.centracdn.net%2Fclient%2Fdynamic%2Fimages%2F183_a690302491-pearl-choker-0x1500.jpg&w=3840&q=100'
            },
            {
                name: 'Silver Anklet',
                image: 'https://www.nitrasilver.com/cdn/shop/files/pure_silver_Nitra_Anklet_5_15fd5dd7-ac28-4e5d-ad05-a21e1f82d5fd_1080x1080.jpg?v=1733581085'
            },
            {
                name: 'Platinum Band',
                image: 'https://www.carolyncodd.com/cdn/shop/products/platinum-three-diamond-wedding-ring-gents.jpg?v=1641573848'
            },
            {
                name: 'Garnet Brooch',
                image: 'https://images.squarespace-cdn.com/content/v1/594f93e81e5b6c22974e1f62/1675167409506-I0KG85W3M4489QHKUV0J/D2F569CE-2200-48CA-99FC-F4DEA5E497D6?format=1000w'
            }
        ]
    }
];

export default function SearchScreen() {
    const { recentSearches } = useContext(SearchBarContext);
    const [sectionData, setSectionData] = useState(DATA);

    useEffect(() => {
        if (recentSearches.length > 0) {
            const newArr = [
                {
                    title: 'Recent',
                    type: SectionType.RECENT,
                    data: recentSearches.map((s) => ({
                        name: s,
                        image: ''
                    }))
                }
                // ...DATA
            ];
            setSectionData(newArr);
        }
    }, [recentSearches]);

    return (
        <CustomSafeAreaView>
            <KeyboardAvoidingView
                className={' flex flex-col'}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <HPaddedView className={'flex flex-col h-full mt-2'}>
                    <Searchbar />
                    <View className={'flex-1'}>
                        <SectionList
                            className={'mt-5'}
                            sections={DATA}
                            keyExtractor={(item, index) => item.name + index}
                            renderItem={({ item, section }) => (
                                <>
                                    {section.type === SectionType.RECENT && (
                                        <Box className={'flex flex-row py-3'}>
                                            <Box className={'h-fit my-auto'}>
                                                <Clock3
                                                    color={'#979797'}
                                                    className={''}
                                                    size={'18'}
                                                />
                                            </Box>
                                            <Text className={'ml-2 text-xl'}>
                                                {item.name}
                                            </Text>
                                        </Box>
                                    )}
                                    {section.type === SectionType.TRENDING && (
                                        <Box className={'flex flex-row py-3'}>
                                            <Image
                                                className={
                                                    'rounded-xl h-12 w-12'
                                                }
                                                source={{
                                                    uri: item.image
                                                }}
                                            />
                                            <Text
                                                className={
                                                    'ml-2 text-xl my-auto'
                                                }
                                            >
                                                {item.name}
                                            </Text>
                                        </Box>
                                    )}
                                    {section.type ===
                                        SectionType.SUGGESTED_FOR_YOU && (
                                        <Box className={'flex flex-row py-3'}>
                                            <Image
                                                className={
                                                    'rounded-xl h-12 w-12'
                                                }
                                                source={{
                                                    uri: item.image
                                                }}
                                            />
                                            <Text
                                                className={
                                                    'ml-2 text-xl my-auto'
                                                }
                                            >
                                                {item.name}
                                            </Text>
                                        </Box>
                                    )}
                                </>
                            )}
                            renderSectionHeader={({ section: { title } }) => (
                                <Box className={'pb-1 pt-2 bg-white'}>
                                    <Heading className={'text-typography-700'}>
                                        {title}
                                    </Heading>
                                </Box>
                            )}
                        ></SectionList>
                    </View>
                </HPaddedView>
            </KeyboardAvoidingView>
        </CustomSafeAreaView>
    );
}
