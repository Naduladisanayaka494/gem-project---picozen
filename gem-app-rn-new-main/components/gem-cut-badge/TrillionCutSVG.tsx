import * as React from "react"
import Svg, {SvgProps, Path} from "react-native-svg"

const SvgComponent = (props: SvgProps) => (
    <Svg
        // xmlns="http://www.w3.org/2000/svg"
        height={props.height}
        width={props.width}
        viewBox="0 0 26 26"
        fill="none"
        {...props}
    >
        <Path
            stroke="#066397"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.843 8.705c-3.417-5.468-8.202-7.519-8.202-7.519s-4.785 2.05-8.203 7.52c-3.418 5.467-4.101 11.62-4.101 11.62S6.805 23.06 13.64 23.06c6.835 0 12.304-2.735 12.304-2.735s-.684-6.152-4.102-11.62Z"
        />
        <Path
            stroke="#066397"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.198 10.884c-1.899-3.076-4.557-4.23-4.557-4.23s-2.658 1.154-4.557 4.23C7.185 13.96 6.806 17.42 6.806 17.42s3.038 1.538 6.835 1.538c3.798 0 6.836-1.538 6.836-1.538s-.38-3.46-2.279-6.536ZM1.337 20.326l5.468-2.735M20.476 17.591l5.468 2.735M13.64 6.654V1.186"
        />
    </Svg>
)
export default SvgComponent
