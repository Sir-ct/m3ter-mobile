import { ReactNode } from "react";
import { Text } from "react-native";

interface CustomTextInterface {
    children: ReactNode;
    fontweight?: "bold" | "medium" | "light" | "regular";
    fontsize?: number;
    textalign?: "center" | "left" | "right";
    color?: string;
}

export function CustomText(props: CustomTextInterface){
    return(
        <Text
            style={[{
                fontSize: props.fontsize || 14,
                fontFamily: props.fontweight == "bold" ? "DMSans-Bold" : props.fontweight == "medium" ? "DMSans-Medium" : props.fontweight == "light" ? "DMSans-Light" : "DMSans-Regular",
                color: props.color
            }]}
        >
            {props.children}
        </Text>
    )
}