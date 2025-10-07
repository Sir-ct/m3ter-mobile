import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { colors } from "@/constants/color"
import { width } from "@/constants"
import { NotificationIcon } from "../Icons"

export function Header(){
    return(
        <View style={[styles.headerWrap]}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
                <View style={{width: 40, height: 40, backgroundColor: colors.primaryOrange, borderRadius: 40}} />
                <View >
                    <Text style={[styles.headerText]}>Hi, M3terHead</Text>
                    <Text style={[styles.headerText, {fontFamily: "DMSans-Light", color: colors.grey1}]}>
                        Good Morning
                    </Text>
                </View>
            </View>
            <View>
                <TouchableOpacity onPress={()=>{console.log("notification")}}>
                    <NotificationIcon />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    headerWrap: {
        width: width,
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    headerText: {
        color: 'white',
        fontFamily: "DMSans"
    }
})