import { Input, InputField } from '@/components/ui/input';
import { useFieldContext } from '@/components/ui/forms/context';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { AsYouType, type CountryCode } from 'libphonenumber-js';

export default function FormWrappedTelephoneInput(props: {
    label: string;
    placeholder?: string;
    required?: boolean;
    iso3166_1CountryCode?: CountryCode;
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
                    onChangeText={(txt) => {
                        field.handleChange(
                            new AsYouType(props.iso3166_1CountryCode).input(txt)
                        );
                    }}
                />
            </Input>
            {props.error && (
                <Text className={'text-red-500'}>{props.error}</Text>
            )}
        </VStack>
    );
}
