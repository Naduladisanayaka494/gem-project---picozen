import { Input, InputField } from '@/components/ui/input';
import { useFieldContext } from '@/components/ui/forms/context';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';

export default function FormWrappedNumberInput(props: {
    label: string;
    placeholder?: string;
    required?: boolean;
    error?: string;
}) {
    const field = useFieldContext<string>();

    return (
        <VStack space={'xs'}>
            <HStack space="xs">
                <Text>{props.label}</Text>
                {props.required && (
                    <Text className={'text-xl text-red-500'}>*</Text>
                )}
            </HStack>
            <Input
                variant="outline"
                size="md"
                className={'rounded-lg bg-primary-100/20'}
                isDisabled={false}
                isInvalid={false}
                isReadOnly={false}
            >
                <InputField
                    placeholder={props.placeholder}
                    inputMode={'numeric'}
                    value={field.state.value}
                    onChangeText={(txt) => field.handleChange(txt)}
                />
            </Input>
            {props.error && (
                <Text className={'text-red-500'}>{props.error}</Text>
            )}
        </VStack>
    );
}
