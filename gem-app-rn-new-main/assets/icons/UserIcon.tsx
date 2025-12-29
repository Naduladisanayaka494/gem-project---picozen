import * as React from "react"
import Svg, {SvgProps, Path} from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
    <Svg
        // xmlns="http://www.w3.org/2000/svg"
        height={props.height}
        width={props.width}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <Path
            stroke="#066397"
            strokeWidth={1.5}
            d="M9 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        />
        <Path
            stroke="#066397"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M16.998 17c.002-.164.002-.331.002-.5 0-2.485-3.582-4.5-8-4.5s-8 2.015-8 4.5S1 21 9 21c2.231 0 3.84-.157 5-.437"
        />
    </Svg>
)
export default SvgComponent
