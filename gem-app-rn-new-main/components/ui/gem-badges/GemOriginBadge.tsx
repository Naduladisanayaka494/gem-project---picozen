import {GemOrigin} from "@/gql";
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import * as changeCase from "change-case";

export default function GemOriginBadge(props: {
    gemOrigin: GemOrigin
}) {
    return <Box className={"flex flex-col"}>
        <Text className={"text-center font-bold text-typography-800 text-lg"}>
            {changeCase.capitalCase(props.gemOrigin.toString())}
        </Text>
        <Text className={"text-typography-700 font-light text-center text-sm"}>
            ORIGIN
        </Text>
    </Box>
}