import * as React from "react"
import { Path, Svg, Circle, SvgProps } from "react-native-svg"

const EnergyIcon = (props: SvgProps) => (
    <Svg width={props.width || "24"} height={ props.height || "24"} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="12" fill="#EF7F2E"/>
        <Path d="M7.64513 11.5474L12.144 5.4839C12.4958 5.00968 13.1554 5.30483 13.1554 5.93652V10.6297C13.1554 11.0081 13.414 11.3149 13.733 11.3149H15.9212C16.4183 11.3149 16.6832 12.0101 16.3549 12.4526L11.856 18.5161C11.5042 18.9903 10.8446 18.6952 10.8446 18.0635V13.3703C10.8446 12.9919 10.586 12.6851 10.267 12.6851H8.0788C7.58171 12.6851 7.31675 11.99 7.64513 11.5474Z" fill="white"/>
    </Svg>
)
export {EnergyIcon}