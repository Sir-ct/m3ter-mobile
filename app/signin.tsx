import { BaseLayout, Icons } from "@/components";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
const logo = require("@/assets/images/splash-icon.png")
import { colors } from "@/constants/color";
import { useAuthProvider } from "@/contexts/AuthContext";
import { useState } from "react";
import { router } from "expo-router";

export default function Signin(){
    let authProvider = useAuthProvider()

    let [meterId, setMeterId] = useState("")

    async function addMeter(){
        if(!meterId) {
            alert("Meter Id is required")
            return
        }
        await authProvider?.saveMeterIdToAsync(meterId)
        router.replace("/")
    }
    return(
        <BaseLayout>
            <View style={[styles.imageWrap]}>
                <Image source={logo} />
            </View>
            <View style={{paddingBottom: 20}}>
                <Text style={{color: "white", textAlign: "center", fontSize: 20, fontWeight: 'bold'}}>
                    Add New Meter
                </Text>
                <View style={{padding: 10}} />
                <Text style={{color: "white", textAlign: "center"}}>
                    Enter meter ID to start interacting with your meter
                </Text>
            </View>
            <View style={{alignItems: 'center'}}>
                <View style={[styles.textInputWrap]}>
                    <Icons.AddMeterInputIcon />
                    <TextInput keyboardType="number-pad" style={[styles.textInput]} value={meterId} onChangeText={(e)=>{setMeterId(e)}} />
                </View>
                <View style={{padding: 15}} />
                <TouchableOpacity style={[styles.btn]} onPress={addMeter}>
                    <Text style={{textAlign: 'center', color: 'white'}}>Add Meter</Text>
                </TouchableOpacity>
            </View>
        </BaseLayout>
    )
}

const styles = StyleSheet.create({
    imageWrap: {
        flexDirection: "row",
        justifyContent: "center",
        paddingVertical: 50,
        marginBottom: 50
    },
    textInputWrap: {
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 5,
        width: '95%',
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#CCCCCC'
    },
    textInput: {
        width: '90%',
        color: 'white',
        padding: 5
    },
    btn: {
        backgroundColor: colors.primaryGreen,
        width: '90%',
        paddingVertical: 10,
        borderRadius: 20
    }
})