import { Pressable } from '@/components/ui/pressable';
import { Badge, BadgeText } from '@/components/ui/badge';
import clsx from 'clsx';

export default function SearchBadge(props: {
    title: string;
    isSelected?: boolean;
    onPress?: () => void;
}) {
    return (
        <Pressable onPress={props.onPress}>
            <Badge
                size="lg"
                variant="solid"
                action={'muted'}
                className={clsx({
                    'my-auto rounded-xl px-3 border-[1px]': true,
                    'bg-primary-50 border-primary-500': true,
                    'bg-primary-500 text-white': props.isSelected
                })}
            >
                <BadgeText>{props.title}</BadgeText>
            </Badge>
        </Pressable>
    );
}
