import { colors, hexToRgbA } from "@/constants/color";
import { Dimensions, StyleSheet } from "react-native";

const {height, width} = Dimensions.get("window")

export const styles: any = StyleSheet.create({
    tabWrap: {
        paddingTop: 60,
        alignItems: 'center'
    },
    meterImageWrap: {
        paddingVertical: 40,
    },
    powerBtnWrap: {
        width: 80,
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 80
    },
    meterDetailsSubWrap: {
        flexDirection: "row",
        paddingVertical: 10,
        gap: 20
    },
    meterDetailsItems: {
        backgroundColor: hexToRgbA(colors.grey1, 0.3),
        borderRadius: 12,
        padding: 10
    },
    meterDetailsDesc: {
        fontSize: 12,
        color: "#CCC",
        fontWeight: "semibold"
    },
    meterDetailsValue: {
        fontSize: 20,
        color: colors.textLightGrey
    }
})