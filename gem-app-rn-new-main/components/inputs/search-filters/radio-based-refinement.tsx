import { useEffect, useState } from 'react';
import HPaddedView from '@/components/ui/HPaddedView';
import { Pressable } from '@/components/ui/pressable';
import { Heading } from '@/components/ui/heading';
import { Box } from '@/components/ui/box';
import { Badge, BadgeText } from '@/components/ui/badge';
import {
    ChevronDownIcon,
    ChevronUpIcon,
    CircleIcon,
    Icon
} from '@/components/ui/icon';
import {
    Radio,
    RadioGroup,
    RadioIcon,
    RadioIndicator,
    RadioLabel
} from '@/components/ui/radio';

export default function RadioBasedRefinementList(props: {
    title: string;
    items: {
        label: string;
        value: string;
        isRefined: boolean;
    }[];
    onValuePressed: (value: string) => void;
}) {
    const [isExpanded, setIsExpanded] = useState(true);
    const [selectedCount, setSelectedCount] = useState(0);
    const [selectedValue, setSelectedValue] = useState<string>('');

    useEffect(() => {
        let count = 0;
        for (const itm of props.items) {
            if (itm.isRefined) {
                count++;
                setSelectedValue(itm.value);
                break;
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
                <RadioGroup
                    value={selectedValue}
                    onChange={(value) => {
                        props.onValuePressed(value);
                    }}
                >
                    <Box className={'flex flex-row flex-wrap'}>
                        {props.items.map((i, index) => (
                            <Box
                                key={i.value}
                                className={`flex flex-row w-1/2 py-2 ${
                                    index % 2 === 0 ? '' : 'pl-3'
                                }`}
                            >
                                <Radio
                                    value={i.value}
                                    size="md"
                                    isInvalid={false}
                                    isDisabled={false}
                                >
                                    <RadioIndicator>
                                        <RadioIcon as={CircleIcon} />
                                    </RadioIndicator>
                                    <RadioLabel
                                        className={'text-md font-medium'}
                                    >
                                        {i.label}
                                    </RadioLabel>
                                </Radio>
                            </Box>
                        ))}
                    </Box>
                </RadioGroup>
            )}
        </HPaddedView>
    );
}
