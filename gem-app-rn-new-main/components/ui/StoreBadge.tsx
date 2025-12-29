import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import {ReactNode} from "react";

export default function StoreBadge(props: {
    heading: string,
    value: string,
    icon: ReactNode,
    className?: string
}) {
    return <Box className={`flex flex-col justify-center items-center ${props.className}`}>
        {props.icon}
        <Text className={"text-center font-bold text-typography-800 text-lg mt-1"}>
            {props.value}
        </Text>
        <Text className={"text-typography-700 font-light text-center text-sm"}>
            {props.heading}
        </Text>
    </Box>
}