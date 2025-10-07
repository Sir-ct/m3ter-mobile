import { Path, Svg, SvgProps } from "react-native-svg";

const MeterStateSwitchIcon = (props: SvgProps)=>(
    <Svg width={props.width || "20"} height={props.height || "20" } viewBox="0 0 40 40" fill="none">
        <Path d="M11.7055 9.16667C7.66377 11.854 5 16.4492 5 21.6667C5 29.951 11.7157 36.6667 20 36.6667C28.2843 36.6667 35 29.951 35 21.6667C35 16.4492 32.3362 11.854 28.2945 9.16667" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <Path d="M20 3.33333V16.6667" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>
)

export { MeterStateSwitchIcon }
