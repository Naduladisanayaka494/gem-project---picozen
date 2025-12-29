import * as React from "react"
import Svg, {SvgProps, Path} from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
    <Svg
        // xmlns="http://www.w3.org/2000/svg"
        height={props.height}
        width={props.width}
        viewBox="0 0 38 38"
        fill="none"
        {...props}
    >
        <Path
            stroke="#066397"
            strokeWidth={1.5}
            d="M19.333 37.667c10.126 0 18.334-8.208 18.334-18.334C37.667 9.208 29.459 1 19.333 1 9.208 1 1 9.208 1 19.333 1 29.46 9.208 37.667 19.333 37.667Z"
        />
        <Path
            stroke="#066397"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M24.833 19.333h-5.5m0 0h-5.5m5.5 0v-5.5m0 5.5v5.5"
        />
    </Svg>
)
export default SvgComponent
