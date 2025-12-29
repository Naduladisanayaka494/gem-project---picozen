import {Box} from "@/components/ui/box";
import {ReactNode} from "react";

export default function FloatingSection(
    props: {
        children: ReactNode,
        className?: string;
    }
) {
    return <Box className={`rounded-xl border-[1px] border-typography-100 bg-typography-50/20 ${props.className}`}>
        {props.children}
    </Box>
}