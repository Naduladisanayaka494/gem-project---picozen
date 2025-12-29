import {
    ReactNode,
    useCallback,
    useEffect,
    useState,
    createContext
} from 'react';
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogBody,
    AlertDialogBackdrop
} from '@/components/ui/alert-dialog';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import clsx from 'clsx';
import { HStack } from '@/components/ui/hstack';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import currency from 'currency.js';

export type TNumberDialog = {
    title: string;
    description: string;
    placeholder?: string;
    label?: string;
    defaultValue?: number;
    isCurrency?: boolean;
    confirmButtonText?: string;
    confirmButtonColor?: 'primary' | 'negative';
    cancelButtonText?: string;
    onConfirm?: (value: number) => Promise<void>;
    onCancel?: () => void;
};

export type NumberDialogContextType = {
    numberDialog: (alert: TNumberDialog) => void;
};

export const NumberDialogContext = createContext<NumberDialogContextType>({
    numberDialog: () => {}
});

const SYMBOL = 'Rs. ';

export default function NumberDialogProvider(props: { children: ReactNode }) {
    const [alert, setAlert] = useState<TNumberDialog | null>(null);
    const [showConfirmLoader, setShowConfirmLoader] = useState(false);

    const [value, setValue] = useState<string>('');
    const [currencyValue, setCurrencyValue] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const refreshCurrencyValue = useCallback(
        (txt: string) => {
            if (alert?.isCurrency) {
                if (!txt || txt === '') {
                    setCurrencyValue('');
                    return;
                }

                const numStr = txt.replace(SYMBOL, '').replace(',', '');

                const formatted = currency(numStr, {
                    symbol: SYMBOL,
                    precision: 0
                }).format();
                setCurrencyValue(formatted);
            }
        },
        [alert]
    );

    useEffect(() => {
        refreshCurrencyValue(value);
    }, [value]);

    useEffect(() => {
        if (alert?.defaultValue) {
            setValue(alert.defaultValue.toString());
        }
    }, [alert]);

    const numberDialogCB = useCallback((alertIn: TNumberDialog) => {
        setAlert(alertIn);
    }, []);

    return (
        <NumberDialogContext.Provider
            value={{
                numberDialog: numberDialogCB
            }}
        >
            {props.children}
            <AlertDialog isOpen={alert !== null} size="md">
                <AlertDialogBackdrop />
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <Heading
                            className="text-typography-950 font-semibold"
                            size="md"
                        >
                            {alert?.title || 'No title provided'}
                        </Heading>
                    </AlertDialogHeader>
                    <AlertDialogBody className="mt-3 mb-4">
                        <Text size={'md'} className={'mb-3'}>
                            {alert?.description || ''}
                        </Text>
                        <VStack space={'xs'}>
                            <HStack space="xs">
                                <Text size={'md'}>{alert?.label}</Text>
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
                                    placeholder={alert?.placeholder}
                                    inputMode={'numeric'}
                                    value={
                                        alert?.isCurrency
                                            ? currencyValue
                                            : value
                                    }
                                    onChangeText={(txt) => setValue(txt)}
                                />
                            </Input>
                            {error && (
                                <Text className={'text-red-500'}>{error}</Text>
                            )}
                        </VStack>
                    </AlertDialogBody>
                    <AlertDialogFooter className="">
                        <Button
                            variant="outline"
                            action="secondary"
                            onPress={() => {
                                setAlert(null);
                            }}
                            size="md"
                        >
                            <Text>{alert?.cancelButtonText || 'Cancel'}</Text>
                        </Button>
                        <Button
                            size="md"
                            action={alert?.confirmButtonColor || 'primary'}
                            onPress={async () => {
                                if (alert?.onConfirm) {
                                    const parsedInt = parseInt(value);
                                    if (
                                        isNaN(parsedInt) ||
                                        !isFinite(parsedInt)
                                    ) {
                                        setError('Please enter a valid number');
                                        return;
                                    }

                                    setShowConfirmLoader(true);
                                    await alert?.onConfirm(parsedInt);
                                    setShowConfirmLoader(false);
                                    setAlert(null);
                                }
                            }}
                        >
                            {!showConfirmLoader && (
                                <Text
                                    className={clsx({
                                        'text-black':
                                            alert?.confirmButtonColor !==
                                            'negative',
                                        'text-white':
                                            alert?.confirmButtonColor ===
                                            'negative'
                                    })}
                                >
                                    {alert?.confirmButtonText || 'Confirm'}
                                </Text>
                            )}
                            {showConfirmLoader && (
                                <Spinner size="small" color={'white'} />
                            )}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </NumberDialogContext.Provider>
    );
}
