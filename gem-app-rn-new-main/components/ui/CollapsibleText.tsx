import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {useState} from "react";
import {Pressable} from "react-native";

export default function CollapsibleText(props: {
    text: string;
    maxCharacters?: number;
    className?: string;
    containerClassName?: string;
}) {

    const maxChars = props.maxCharacters || 100;
    const isNeeded = props.text.length > maxChars && (props.text.length - maxChars) > 15;
    const [isExpanded, setIsExpanded] = useState(false);

    return <Box className={`${props.containerClassName} `}>
        {!isNeeded && <Text className={`${props.className}`}>
            {props.text}
        </Text>}
        {isNeeded && <Pressable onPress={() => setIsExpanded(!isExpanded)}>
            {!isExpanded && <Text className={`${props.className}`}>
                {props.text.slice(0, maxChars)} ...
            </Text>}
            {isExpanded && <Text className={`${props.className}`}>
                {props.text}
            </Text>}
        </Pressable>}
    </Box>
}
