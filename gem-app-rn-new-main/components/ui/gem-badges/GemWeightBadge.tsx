import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import * as changeCase from "change-case";

export default function GemWeightBadge(props: {
    gemCaratWeight: number
}) {
    return <Box className={"flex flex-col"}>
        <Text className={"text-center font-bold text-typography-800 text-lg mx-auto"}>
            {props.gemCaratWeight} Carat
        </Text>
        <Text className={"text-typography-700 font-light text-center mx-auto text-sm"}>
            WEIGHT
        </Text>
    </Box>
}