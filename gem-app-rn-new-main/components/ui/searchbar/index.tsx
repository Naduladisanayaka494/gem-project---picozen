import { Box } from '@/components/ui/box';
import { useContext, useState } from 'react';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Icon, SearchIcon, CloseIcon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { SlidersHorizontal } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { SearchBarContext } from '@/providers/search-provider';
import SearchBadge from '@/components/ui/SearchBadge';

export default function Searchbar() {
    const [filtersTurnedOn, setFiltersTurnedOn] = useState(true);

    const {
        barMode,
        setSearchCategory,
        goToTypingWindow,
        tempQuery,
        setTempQuery,
        performSearch,
        // ---
        setIsFilterDrawerOpen
    } = useContext(SearchBarContext);

    return (
        <Pressable
            onPress={() => {
                goToTypingWindow();
            }}
        >
            <Box
                className={
                    'border-[1px] border-primary-200 bg-primary-100/70 h-14 px-3 rounded-xl flex flex-row gap-x-3 overflow-hidden'
                }
            >
                {barMode === 'empty' && (
                    <>
                        <SearchBadge
                            title={'Gems'}
                            isSelected={true}
                            onPress={() => {
                                setSearchCategory('gem');
                            }}
                        />
                        <SearchBadge
                            title={'Jewelleries'}
                            isSelected={false}
                            onPress={() => {
                                setSearchCategory('jewellery');
                            }}
                        />
                        <Pressable
                            className={'my-auto ml-auto'}
                            onPress={() => {
                                goToTypingWindow();
                            }}
                        >
                            <Icon
                                as={SearchIcon}
                                className={'text-typography-500'}
                                size={'xl'}
                                fill={'transparent'}
                            />
                        </Pressable>
                    </>
                )}
                {barMode === 'results' && (
                    <>
                        <Icon
                            as={SearchIcon}
                            className={'my-auto text-typography-500'}
                            size={'xl'}
                            fill={'transparent'}
                        />
                        <Input
                            pointerEvents={'none'}
                            className={'grow my-auto border-0 p-0'}
                            isDisabled={true}
                        >
                            <InputField
                                returnKeyType={'search'}
                                className={'p-0 text-xl'}
                                placeholder={'Search ..'}
                                autoFocus={true}
                                autoCapitalize={'none'}
                                autoCorrect={false}
                                value={tempQuery}
                                onChangeText={(val) => setTempQuery(val)}
                            />
                            <InputSlot>
                                <InputIcon>
                                    {/* Some Icon Component */}
                                </InputIcon>
                            </InputSlot>
                        </Input>
                        <Pressable
                            className={'my-auto ml-1 relative'}
                            onPress={() => {
                                setIsFilterDrawerOpen(true);
                            }}
                        >
                            <SlidersHorizontal
                                color={filtersTurnedOn ? '#0047AB' : '#8C8C8C'}
                            />
                            {filtersTurnedOn && (
                                <Box
                                    className={
                                        'p-1 bg-secondary-500 rounded-full h-6 w-6 -top-2 -right-2 absolute flex flex-row'
                                    }
                                >
                                    <Text
                                        className={
                                            'text-xs text-white my-auto mx-auto'
                                        }
                                    >
                                        1
                                    </Text>
                                </Box>
                            )}
                        </Pressable>
                    </>
                )}
                {barMode === 'typing' && (
                    <>
                        <Icon
                            as={SearchIcon}
                            className={'my-auto text-typography-500'}
                            size={'xl'}
                            fill={'transparent'}
                        />
                        <Input className={'grow my-auto border-0 p-0'}>
                            <InputField
                                returnKeyType={'search'}
                                className={'p-0 text-xl'}
                                autoFocus={true}
                                onBlur={() => {
                                    // clearTemp()
                                }}
                                autoCapitalize={'none'}
                                autoCorrect={false}
                                value={tempQuery}
                                onChangeText={(val) => setTempQuery(val)}
                                onSubmitEditing={() => {
                                    performSearch();
                                }}
                            />
                            <InputSlot>
                                <InputIcon>
                                    {/* Some Icon Component */}
                                </InputIcon>
                            </InputSlot>
                        </Input>
                        <Pressable
                            className={
                                'my-auto ml-auto h-full w-12 flex flex-row'
                            }
                            onPress={() => {
                                setTempQuery('');
                            }}
                        >
                            <Icon
                                as={CloseIcon}
                                className={
                                    'text-typography-500 mx-auto my-auto'
                                }
                                size={'xl'}
                            />
                        </Pressable>
                    </>
                )}
            </Box>
        </Pressable>
    );
}
