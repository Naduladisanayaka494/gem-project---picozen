import {
    Select,
    SelectTrigger,
    SelectInput,
    SelectIcon,
    SelectPortal,
    SelectBackdrop,
    SelectContent,
    SelectDragIndicator,
    SelectDragIndicatorWrapper,
    SelectItem
} from '@/components/ui/select';
import { ChevronDownIcon } from '@/components/ui/icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { useFieldContext } from '@/components/ui/forms/context';

export default function FormWrappedSelect(props: {
    items: {
        label: string;
        value: string;
        isDisabled?: boolean;
    }[];
    label: string;
    required?: boolean;
    onValueChange?: (value: string) => void;
    selectedValue?: string;
    error?: string;
}) {
    const insets = useSafeAreaInsets();
    const field = useFieldContext<string>();

    return (
        <VStack space="xs">
            <HStack space="xs">
                <Text>{props.label}</Text>
                {props.required && (
                    <Text className={'text-xl text-red-500'}>*</Text>
                )}
            </HStack>
            <Select
                className={'rounded-lg bg-primary-100/20'}
                selectedValue={field.state.value}
                onValueChange={(txt) => field.handleChange(txt)}
            >
                <SelectTrigger
                    variant="outline"
                    size="md"
                    className={'rounded-lg'}
                >
                    <SelectInput placeholder="Select option" />
                    <SelectIcon className="ml-auto mr-3" as={ChevronDownIcon} />
                </SelectTrigger>
                <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent
                        style={{
                            paddingBottom: insets.bottom + 10
                        }}
                    >
                        <SelectDragIndicatorWrapper>
                            <SelectDragIndicator />
                        </SelectDragIndicatorWrapper>
                        {props.items.map((i) => (
                            <SelectItem
                                key={i.value}
                                className={'rounded-lg'}
                                label={i.label}
                                value={i.value}
                                isDisabled={i.isDisabled}
                            />
                        ))}
                    </SelectContent>
                </SelectPortal>
            </Select>
            {props.error && (
                <Text className={'text-red-500'}>{props.error}</Text>
            )}
        </VStack>
    );
}
