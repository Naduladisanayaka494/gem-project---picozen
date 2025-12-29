import clsx from 'clsx';
import { ReactNode } from 'react';
import { Pressable } from 'react-native';
import { twMerge } from 'tailwind-merge';
import useSelectable from '@/hooks/use-selectable';

type Props = {
    className?: string;
    selectedClassName?: string;
    isSelected?: boolean;
    onSelectChange: (isSelected: boolean) => void;
    children?: ReactNode;
};

export default function SelectableBox({
    onSelectChange,
    children,
    className,
    isSelected = false,
    selectedClassName
}: Props) {
    const [_isSelected, setIsSelected] = useSelectable(
        isSelected,
        onSelectChange
    );

    return (
        <Pressable
            onPress={() => setIsSelected(!isSelected)}
            className={twMerge(
                clsx({
                    [className || '']: true,
                    [selectedClassName || '']: isSelected
                })
            )}
        >
            {children}
        </Pressable>
    );
}
