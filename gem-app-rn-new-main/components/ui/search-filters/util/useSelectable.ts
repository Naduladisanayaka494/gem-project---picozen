import {useState} from "react";

export default function useSelectable(
    isSelected?: boolean,
    onSelectedChange?: (isSelected: boolean) => void,
): [boolean, (isSelected: boolean) => void] {

    const [_isSelected, _setIsSelected] = useState(false);

    if (isSelected !== undefined && onSelectedChange !== undefined) {
        return [isSelected, onSelectedChange];
    } else {
        return [_isSelected, _setIsSelected];
    }

}
