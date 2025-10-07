import * as React from "react"
import { Path, Svg, SvgProps } from "react-native-svg"

const ArrowUpDownIcon = (props: SvgProps) => (
    <Svg width={props.width || "20"} height={props.height || "20"} viewBox="0 0 20 20" fill="none">
        <Path d="M6 3.90324V16.7032" stroke="#CFCFCF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <Path d="M14 15.9032V3.90324" stroke="#CFCFCF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <Path d="M8.39985 6.30323C8.39985 6.30323 6.63228 3.90325 5.99984 3.90324C5.36739 3.90324 3.59985 6.30324 3.59985 6.30324" stroke="#CFCFCF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <Path d="M16.3999 14.3032C16.3999 14.3032 14.6323 16.7032 13.9999 16.7032C13.3674 16.7032 11.5999 14.3032 11.5999 14.3032" stroke="#CFCFCF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>
)
export {ArrowUpDownIcon}
