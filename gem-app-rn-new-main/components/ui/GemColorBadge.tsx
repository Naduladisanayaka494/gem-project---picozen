import {GemColor} from "@/gql";
import {Box} from "@/components/ui/box";
import {Text} from "@/components/ui/text";

function getColor(gemColor: GemColor) {
    switch (gemColor) {
        case "BLACK":
            return "bg-black";
        case "BLUE":
            return "bg-blue-500";
        case "GREEN":
            return "bg-green-500";
        case "PURPLE":
            return "bg-purple-500";
        case "RED":
            return "bg-red-500";
        case "WHITE":
            return "bg-white";
        case "YELLOW":
            return "bg-yellow-500";
        case "MULTICOLOR":
            return "bg-gray-200"
    }
}

export default function GemColorBadge(props: {
    gemColor: GemColor,
    className?: string;
}) {
    return <Box className={`rounded-full h-8 w-8 ${getColor(props.gemColor)} ${props.className}`}>
    </Box>
}