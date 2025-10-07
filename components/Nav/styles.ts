import { colors, hexToRgbA } from "@/constants/color";
import { Dimensions, StyleSheet } from "react-native";

const {width, height} = Dimensions.get("window");

export const styles: any = StyleSheet.create({
    navWrapper: {
        backgroundColor: hexToRgbA(colors.grey1, 0.3),
        position: 'absolute',
        bottom: 20,
        width: width * 0.8,
        alignSelf: 'center',
        padding: 10,
        borderRadius: 50,
        flexDirection: "row",
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    navItemWrap: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    navItemLogoWrap: {
        padding: 10,
        borderRadius: 50
    },
    navItemText: {
        color: 'white',
        textTransform: 'capitalize',
        fontSize: 12
    }
})