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
            fill="#066397"
            d="M7.76 15.372c1.684 0 3.238-.54 4.51-1.44l4.783 4.738c.222.22.514.33.827.33.656 0 1.12-.5 1.12-1.14 0-.3-.1-.59-.323-.799l-4.752-4.717a7.609 7.609 0 0 0 1.594-4.658C15.519 3.458 12.028 0 7.759 0 3.501 0 0 3.448 0 7.686c0 4.228 3.491 7.686 7.76 7.686Zm0-1.66c-3.33 0-6.085-2.728-6.085-6.026 0-3.298 2.755-6.027 6.084-6.027 3.33 0 6.085 2.729 6.085 6.027s-2.755 6.027-6.085 6.027Z"
        />
    </Svg>
)
export default SvgComponent
