import {ReactNode, useEffect} from "react";
import useSelectable from "./useSelectable";
import {Pressable} from "react-native";
import clsx from "clsx";
import {twMerge} from 'tailwind-merge'

export default function SelectableBox(props: {
    className?: string;
    selectedClassName?: string;
    isSelected?: boolean;
    onSelectChange?: (isSelected: boolean) => void;
    children?: ReactNode
}) {

    const [isSelected, setIsSelected] = useSelectable(
        props.isSelected,
        props.onSelectChange,
    );

    return <Pressable onPress={() => setIsSelected(!isSelected)}
                      className={twMerge(clsx({
                          [props.className || ""]: true,
                          [props.selectedClassName || ""]: isSelected,
                      }))}>
        {props.children}
    </Pressable>
}