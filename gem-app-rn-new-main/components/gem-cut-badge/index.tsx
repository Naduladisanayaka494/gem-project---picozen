import {GemCut} from "@/gql";
import {Box} from "@/components/ui/box";
import TrillionCutSvg from "@/components/gem-cut-badge/TrillionCutSVG";

export default function GemCutBadge(props: {
    gemCut: GemCut,
    className?: string;
}) {
    return <Box className={`h-8 w-8 ${props.className}`}>
        {props.gemCut === "TRILLION" && <TrillionCutSvg className={"w-full h-full"}/>}
    </Box>
}