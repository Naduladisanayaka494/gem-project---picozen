import { Textarea, TextareaInput } from '@/components/ui/textarea';
import { useFieldContext } from '@/components/ui/forms/context';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';

export default function FormWrappedTextArea(props: {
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
            <Textarea
                size="md"
                className={'rounded-lg bg-primary-100/20'}
                isDisabled={false}
                isInvalid={false}
                isReadOnly={false}
            >
                <TextareaInput
                    placeholder={props.placeholder}
                    value={field.state.value}
                    className={'h-full'}
                    onChangeText={(txt) => field.handleChange(txt)}
                />
            </Textarea>
            {props.error && (
                <Text className={'text-red-500'}>{props.error}</Text>
            )}
        </VStack>
    );
}
