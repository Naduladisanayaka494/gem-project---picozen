import { Input, InputField } from '@/components/ui/input';
import { useFieldContext } from '@/components/ui/forms/context';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import currency from 'currency.js';
import { useCallback, useState } from 'react';

const SYMBOL = 'Rs. ';

export default function FormWrappedCurrencyInput(props: {
    label: string;
    placeholder?: string;
    required?: boolean;
    error?: string;
}) {
    const field = useFieldContext<number>();
    const [formattedValue, setFormattedValue] = useState<string>(() => {
        if (field.state.value === 0) return '';

        const formatted = currency(
            (field.state.value + '').replace(SYMBOL, ''),
            {
                symbol: SYMBOL,
                precision: 0
            }
        ).format();

        return formatted;
    });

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
                    value={formattedValue}
                    onChangeText={(txt) => {
                        if (!txt || txt === '') {
                            setFormattedValue('');
                            field.handleChange(0);
                            return;
                        }

                        const numStr = txt
                            .replaceAll(SYMBOL, '')
                            .replaceAll(',', '');

                        const formatted = currency(numStr, {
                            symbol: SYMBOL,
                            precision: 0
                        }).format();

                        setFormattedValue(formatted);
                        field.handleChange(Number(numStr));
                    }}
                />
            </Input>
            {props.error && (
                <Text className={'text-red-500'}>{props.error}</Text>
            )}
        </VStack>
    );
}
