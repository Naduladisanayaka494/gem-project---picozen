import { Pressable, View } from 'react-native';
import { Badge, BadgeText } from '@/components/ui/badge';
import HPaddedView from '@/components/ui/HPaddedView';
import { useState } from 'react';
import { Heading } from '@/components/ui/heading';
import { Box } from '@/components/ui/box';
import { ChevronDownIcon, ChevronUpIcon, Icon } from '@/components/ui/icon';

function PillBadge(props: {
    title: string;
    isSelected?: boolean;
    onPress?: () => void;
}) {
    return (
        <Pressable onPress={props.onPress}>
            <Badge
                size="lg"
                variant="solid"
                action={'muted'}
                className={`my-auto rounded-xl px-3 ${
                    props.isSelected ? 'bg-primary-500 text-white' : ''
                }`}
            >
                <BadgeText>{props.title}</BadgeText>
            </Badge>
        </Pressable>
    );
}

export default function PillBasedRefinement(props: {
    title: string;
    items: {
        label: string;
        value: string;
        isRefined: boolean;
    }[];
    onValuePressed: (value: string) => void;
    disableSelectedCount: boolean;
}) {
    const [isExpanded, setIsExpanded] = useState(true);
    const [selectedCount, setSelectedCount] = useState(0);

    return (
        <HPaddedView className={'w-full flex flex-col gap-y-1'}>
            <Pressable
                className={'flex flex-row justify-center align-middle py-3'}
                onPress={() => setIsExpanded(!isExpanded)}
            >
                <Heading size={'sm'} className={'mr-2'}>
                    {props.title}
                </Heading>
                <Box className={'mr-auto'}>
                    {!props.disableSelectedCount && selectedCount > 0 && (
                        <Badge
                            size="md"
                            variant="solid"
                            action="muted"
                            className={`rounded-lg my-auto ${
                                selectedCount > 0 ? 'bg-primary-300' : ''
                            }`}
                        >
                            <BadgeText
                                className={`${
                                    selectedCount > 0
                                        ? 'text-secondary-500'
                                        : ''
                                }`}
                            >
                                {selectedCount} Selected
                            </BadgeText>
                        </Badge>
                    )}
                </Box>
                {!isExpanded && (
                    <Icon as={ChevronDownIcon} className={'my-auto'} />
                )}
                {isExpanded && (
                    <Icon as={ChevronUpIcon} className={'my-auto'} />
                )}
            </Pressable>
            {isExpanded && (
                <View className={'flex flex-row flex-wrap gap-3'}>
                    {props.items.map((item) => (
                        <PillBadge
                            key={item.value}
                            title={item.label}
                            isSelected={item.isRefined}
                            onPress={() => {
                                props.onValuePressed(item.value);
                            }}
                        />
                    ))}
                </View>
            )}
        </HPaddedView>
    );
}
