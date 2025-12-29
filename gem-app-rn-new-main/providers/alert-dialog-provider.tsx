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

export type TAlertDialog = {
    title: string;
    description: string;
    confirmButtonText?: string;
    confirmButtonColor?: 'primary' | 'negative';
    cancelButtonText?: string;
    onConfirm?: () => Promise<void>;
    onCancel?: () => void;
};

export type AlertDialogContextType = {
    alertDialog: (alert: TAlertDialog) => void;
};

export const AlertDialogContext = createContext<AlertDialogContextType>({
    alertDialog: () => {}
});

export default function AlertDialogProvider(props: { children: ReactNode }) {
    const [alert, setAlert] = useState<TAlertDialog | null>(null);
    const [showConfirmLoader, setShowConfirmLoader] = useState(false);

    const alertDialogCB = useCallback((alertIn: TAlertDialog) => {
        setAlert(alertIn);
    }, []);

    return (
        <AlertDialogContext.Provider
            value={{
                alertDialog: alertDialogCB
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
                        <Text size="md">
                            {alert?.description || 'No description provided'}
                        </Text>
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
                                    setShowConfirmLoader(true);
                                    await alert?.onConfirm();
                                    setShowConfirmLoader(false);
                                    // setShowAlertDialog(false);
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
        </AlertDialogContext.Provider>
    );
}
