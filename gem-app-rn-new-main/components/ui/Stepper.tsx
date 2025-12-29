import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import clsx from 'clsx';
import { useCallback } from 'react';
import { Check } from 'lucide-react-native';
import { Pressable } from 'react-native';
import { createFormHook, createFormHookContexts } from '@tanstack/react-form';

export default function Stepper(props: {
    items: string[];
    index: number;
    onIndexChange: (index: number) => void;
}) {
    const completedStep = useCallback(
        (index: number): boolean => {
            return props.index > index;
        },
        [props.index]
    );

    const activeStep = useCallback(
        (index: number): boolean => {
            return props.index === index;
        },
        [props.index]
    );

    const incompleteStep = useCallback(
        (index: number): boolean => {
            return props.index < index;
        },
        [props.index]
    );

    const onPressItem = useCallback((index: number) => {
        if (completedStep(index)) {
            props.onIndexChange && props.onIndexChange(index);
        }
    }, []);

    return (
        <Box className={'flex flex-col gap-y-2'}>
            <Box className={'flex flex-row justify-between relative h-10'}>
                {props.items.map((i, index, arr) => (
                    <Box
                        key={i}
                        className={clsx({
                            'grow shrink flex flex-row z-10 justify-center': true
                        })}
                        style={{
                            width: `${Math.round(100 / (arr.length - 1))}%`
                        }}
                    >
                        <Pressable
                            onPress={() => onPressItem(index)}
                            className={clsx({
                                'bg-white rounded-full my-auto': true,
                                'p-1.5 h-6 w-6': !completedStep(index),
                                'h-10 w-10 p-1': completedStep(index),
                                'border-2 border-typography-400':
                                    incompleteStep(index),
                                'border-2 border-secondary-500':
                                    activeStep(index) || completedStep(index)
                            })}
                        >
                            {!completedStep(index) && (
                                <Box
                                    className={clsx({
                                        'w-full h-full rounded-full': true,
                                        'bg-secondary-500': activeStep(index),
                                        'bg-typography-400':
                                            incompleteStep(index)
                                    })}
                                ></Box>
                            )}
                            {completedStep(index) && (
                                <Box
                                    className={clsx({
                                        'w-full h-full rounded-full bg-secondary-500 flex flex-row': true
                                    })}
                                >
                                    <Box className={'mx-auto my-auto'}>
                                        <Check
                                            size={14}
                                            strokeWidth={5}
                                            color={'#FFF'}
                                        />
                                    </Box>
                                </Box>
                            )}
                        </Pressable>
                    </Box>
                ))}
                {/* ---- LINES ------*/}
                <Box
                    className={
                        'w-full h-full top-0 left-0 absolute flex flex-row z-0 '
                    }
                >
                    {props.items.map((i, index, arr) => {
                        if (index === arr.length - 1) return '';
                        return (
                            <Box
                                key={index}
                                style={{
                                    width: `${Math.round(100 / arr.length)}%`,
                                    left: `${Math.floor(100 / (arr.length * 2))}%`
                                }}
                                className={clsx({
                                    'border-t-2 my-auto border-typography-400 justify-center ': true,
                                    'border-secondary-500': props.index > index
                                })}
                            ></Box>
                        );
                    })}
                </Box>
            </Box>
            <Box className={'flex flex-row justify-between'}>
                {props.items.map((i, index, arr) => (
                    <Pressable
                        key={i}
                        onPress={() => onPressItem(index)}
                        className={clsx({
                            'grow shrink flex flex-row justify-center': true
                        })}
                        style={{
                            width: `${Math.round(100 / (arr.length - 1))}%`
                        }}
                    >
                        <Text
                            className={clsx({
                                'font-semibold text-center text-sm': true,
                                'text-typography-400': incompleteStep(index),
                                'text-secondary-500':
                                    completedStep(index) || activeStep(index)
                            })}
                        >
                            {i}
                        </Text>
                    </Pressable>
                ))}
            </Box>
        </Box>
    );
}
