import { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';

export default function InfoRow(props: {
    isLoading?: boolean;
    leftIcon: ReactNode;
    rightIcon?: ReactNode;
    value: string | ReactNode;
    notificationsCount?: number;
    onPress?: () => void;
    description?: string;
}) {
    return (
        <Pressable
            onPress={props.onPress}
            className={'flex flex-row gap-x-3 items-center px-4 py-3'}
        >
            {props.leftIcon}
            {!props.isLoading && (
                <Box className={'flex flex-col shrink mr-5'}>
                    <Text className={'text-black'}>{props.value}</Text>
                    {props.description && (
                        <Text
                            className={'text-gray-400 tracking-tight text-sm'}
                        >
                            {props.description}
                        </Text>
                    )}
                </Box>
            )}
            {!props.isLoading && props.notificationsCount && (
                <Text
                    className={`text-lg ml-auto px-2 rounded-full text-white bg-secondary-500`}
                >
                    {props.notificationsCount}
                </Text>
            )}
            {props.isLoading && <Skeleton className={'w-2/3 h-5 rounded-lg'} />}
            {!props.isLoading && (
                <Box className={`${props.notificationsCount ? '' : 'ml-auto'}`}>
                    {props.rightIcon}
                </Box>
            )}
        </Pressable>
    );
}
