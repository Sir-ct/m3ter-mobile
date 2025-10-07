import { colors, hexToRgbA } from "@/constants/color";
import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get('window')

export const styles = StyleSheet.create({
    rechargeTabWrap: {
        padding: 10
    },
    headerText: {
        color: colors.textLightGrey,
        textAlign: 'center',
        fontSize: 16
    },
    currencyWrap: {
        backgroundColor: hexToRgbA(colors.grey1, 0.3),
        borderRadius: 12,
        padding: 10
    },
    currencySubWrap: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 5
    },
    mainText: {
        color: "#CCCCCC",
        fontSize: 13,
        fontWeight: 'medium'
    },
    labelText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 'medium'
    },
    valueText: {
        color: colors.textLightGrey,
        fontSize: 24,
        fontWeight: 'medium'
    },
    labelIconWrap: {
        flexDirection: 'row',
        gap: 5,
        alignItems: 'center'
    },
    swapRouteWrap: {
        width: 32,
        height: 29,
        alignItems: 'center',
        backgroundColor: '#413E38',
        borderWidth: 3,
        borderColor: '#000',
        borderRadius: 6.4,
        position: 'absolute',
        top: 80,
        left: width * 0.4,
        zIndex: 10
    },
    rechargeBtn: {
        backgroundColor: colors.primaryGreen,
        borderRadius: 50,
        padding: 10,
        marginVertical: 15
    },
    connectBtn: {
        backgroundColor: colors.primaryGreen,
        borderRadius: 50,
        padding: 10,
    },
    rechargeBtnText: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16
    }
})