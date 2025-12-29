import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";

export default function ProductDetailBadge(props: {
    heading: string,
    value: string,
}) {
    return <Box className={"flex flex-col"}>
        <Text className={"text-typography-700 font-light text-sm"}>
            {props.heading}
        </Text>
        <Text className={"font-bold text-typography-800 text-lg"}>
            {props.value}
        </Text>
    </Box>
}