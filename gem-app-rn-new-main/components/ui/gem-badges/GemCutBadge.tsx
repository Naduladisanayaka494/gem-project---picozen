import {GemCut} from "@/gql";
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";
import * as changeCase from "change-case";

export default function GemCutBadge(props: {
    gemCut: GemCut
}) {
    return <Box className={"flex flex-col"}>
        <Text className={"text-center font-bold text-typography-800 text-lg"}>
            {changeCase.capitalCase(props.gemCut.toString())}
        </Text>
        <Text className={"text-typography-700 font-light text-center text-sm"}>
            GEM CUT
        </Text>
    </Box>
}