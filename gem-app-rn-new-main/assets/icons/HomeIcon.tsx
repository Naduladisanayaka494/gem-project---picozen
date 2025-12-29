import * as React from "react"
import Svg, {SvgProps, Path} from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
    <Svg
        // xmlns="http://www.w3.org/2000/svg"
        fill="none"
        height={props.height}
        width={props.width}
        viewBox="0 0 24 24"
        {...props}
    >
        <Path
            stroke="#066397"
            strokeWidth={1.5}
            d="M2.2 12.204c0-2.289 0-3.433.52-4.381.518-.949 1.467-1.537 3.364-2.715l2-1.241C10.089 2.622 11.092 2 12.2 2c1.108 0 2.11.622 4.116 1.867l2 1.241c1.897 1.178 2.846 1.766 3.365 2.715.519.948.519 2.092.519 4.38v1.522c0 3.9 0 5.851-1.172 7.063C19.857 22 17.971 22 14.2 22h-4c-3.771 0-5.657 0-6.828-1.212C2.2 19.576 2.2 17.626 2.2 13.725v-1.521Z"
        />
        <Path
            stroke="#066397"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M12.2 15v3"
        />
    </Svg>
)
export default SvgComponent
