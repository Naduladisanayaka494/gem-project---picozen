import {StyleSheet} from "react-native";
import {ReactNode} from "react";
import {Box} from "@/components/ui/box";

export default function HPaddedView(props: {
    children: ReactNode;
    className?: string;
}) {
    return <Box className={`px-4 ${props.className}`}>
        {props.children}
    </Box>
}