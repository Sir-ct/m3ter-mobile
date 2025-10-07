import { Path, Svg, SvgProps } from "react-native-svg";

const AddMeterInputIcon = (props: SvgProps)=>(
    <Svg width={props.width || "20" } height={ props.height || "20" } viewBox="0 0 20 20" fill="none">
        <Path d="M2.08325 10C2.08325 6.26809 2.08325 4.40212 3.24262 3.24274C4.40199 2.08337 6.26797 2.08337 9.99992 2.08337C13.7318 2.08337 15.5978 2.08337 16.7573 3.24274C17.9166 4.40212 17.9166 6.26809 17.9166 10C17.9166 13.732 17.9166 15.598 16.7573 16.7574C15.5978 17.9167 13.7318 17.9167 9.99992 17.9167C6.26797 17.9167 4.40199 17.9167 3.24262 16.7574C2.08325 15.598 2.08325 13.732 2.08325 10Z" stroke="#CCCCCC" stroke-opacity="0.8" stroke-width="1.25" stroke-linejoin="round"/>
        <Path d="M7.08325 8.33337C6.39289 8.33337 5.83325 7.77373 5.83325 7.08337C5.83325 6.39302 6.39289 5.83337 7.08325 5.83337C7.77361 5.83337 8.33325 6.39302 8.33325 7.08337C8.33325 7.77373 7.77361 8.33337 7.08325 8.33337Z" stroke="#CCCCCC" stroke-opacity="0.8" stroke-width="1.25"/>
        <Path d="M12.9167 14.1666C13.6071 14.1666 14.1667 13.607 14.1667 12.9166C14.1667 12.2263 13.6071 11.6666 12.9167 11.6666C12.2264 11.6666 11.6667 12.2263 11.6667 12.9166C11.6667 13.607 12.2264 14.1666 12.9167 14.1666Z" stroke="#CCCCCC" stroke-opacity="0.8" stroke-width="1.25"/>
        <Path d="M8.33325 7.08337H14.1666" stroke="#CCCCCC" stroke-opacity="0.8" stroke-width="1.25" stroke-linecap="round"/>
        <Path d="M11.6666 12.9166H5.83325" stroke="#CCCCCC" stroke-opacity="0.8" stroke-width="1.25" stroke-linecap="round"/>
    </Svg>
)

export {AddMeterInputIcon}