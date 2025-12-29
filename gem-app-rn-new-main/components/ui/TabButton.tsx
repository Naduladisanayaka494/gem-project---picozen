import { Pressable } from 'react-native';
import clsx from 'clsx';
import { Text } from '@/components/ui/text';

export default function TabButton(props: {
    title: string;
    onPress?: () => void;
    isSelected?: boolean;
}) {
    return (
        <Pressable
            onPress={props.onPress}
            className={clsx({
                'w-32 rounded-lg flex flex-row items-center justify-center': true,
                'h-12 border-[1px]': true,
                'bg-primary-200 border-primary-400': props.isSelected,
                'bg-[#E3F4F2] border-primary-300': !props.isSelected
            })}
        >
            <Text
                className={clsx({
                    'font-semibold': true,
                    'text-secondary-500': props.isSelected,
                    'text-secondary-300': !props.isSelected
                })}
            >
                {props.title}
            </Text>
        </Pressable>
    );
}
