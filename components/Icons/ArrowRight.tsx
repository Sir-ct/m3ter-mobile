import * as React from "react"
import { Path, Svg, SvgProps } from "react-native-svg"

const ArrowRight = (props: SvgProps) => (
    <Svg width="24" height="25" viewBox="0 0 24 25" fill="none">
        <Path d="M20 12.3483H4" stroke={props.color || "white" } stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <Path d="M15 17.3483C15 17.3483 20 13.6659 20 12.3483C20 11.0307 15 7.34833 15 7.34833" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>
)
export {ArrowRight}
