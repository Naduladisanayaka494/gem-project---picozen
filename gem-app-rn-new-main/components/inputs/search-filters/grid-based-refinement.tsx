import { ReactNode, useEffect, useState } from 'react';
import HPaddedView from '@/components/ui/HPaddedView';
import { Pressable } from '@/components/ui/pressable';
import { Heading } from '@/components/ui/heading';
import { Badge, BadgeText } from '@/components/ui/badge';
import { ChevronDownIcon, ChevronUpIcon, Icon } from '@/components/ui/icon';
import { Box } from '@/components/ui/box';
import { chunk } from 'underscore';
import { Text } from '@/components/ui/text';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';
import { RefinementListItem } from 'instantsearch.js/es/connectors/refinement-list/connectRefinementList';

type SelectableBoxProps = {
    className?: string;
    selectedClassName?: string;
    isSelected?: boolean;
    children?: ReactNode;
    onPress: () => void;
};

function SelectableBox({
    children,
    className,
    isSelected = false,
    selectedClassName,
    onPress
}: SelectableBoxProps) {
    return (
        <Pressable
            onPress={onPress}
            className={twMerge(
                clsx({
                    [className || '']: true,
                    [selectedClassName || '']: isSelected
                })
            )}
        >
            {children}
        </Pressable>
    );
}

export default function GridBasedRefinement(props: {
    title: string;
    items: RefinementListItem[];
    cols: number;
    boxClassName?: string;
    onValuePressed: (value: string) => void;
    children?: (item: RefinementListItem) => ReactNode;
}) {
    const [isExpanded, setIsExpanded] = useState(true);
    const [selectedCount, setSelectedCount] = useState(0);

    useEffect(() => {
        let count = 0;
        for (const itm of props.items) {
            if (itm.isRefined) {
                count++;
            }
        }
        setSelectedCount(count);
    }, [props.items]);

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
                    {selectedCount > 0 && (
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
                <Box className={'flex flex-col gap-y-3'}>
                    {chunk(props.items, props.cols).map((chunkArr, index) => (
                        <Box
                            key={index}
                            className={'flex flex-row w-full gap-x-3'}
                        >
                            {chunkArr.map((i) => (
                                <SelectableBox
                                    key={i.value}
                                    isSelected={i.isRefined}
                                    onPress={() =>
                                        props.onValuePressed(i.value)
                                    }
                                    className={twMerge(
                                        'flex-1 rounded-lg bg-typography-100/40 border-typography-100 border-[1px] flex flex-row',
                                        props.boxClassName
                                    )}
                                    selectedClassName={
                                        'bg-primary-100 border-primary-300'
                                    }
                                >
                                    {props.children ? (
                                        props.children(i)
                                    ) : (
                                        <Text
                                            className={
                                                'mx-auto my-auto text-typography-500 font-medium'
                                            }
                                        >
                                            {i.label}
                                        </Text>
                                    )}
                                </SelectableBox>
                            ))}
                        </Box>
                    ))}
                </Box>
            )}
        </HPaddedView>
    );
}
