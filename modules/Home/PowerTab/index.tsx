import { ActivityIndicator, Image, Text, TouchableOpacity, View } from "react-native";
const meterOff = require("@/assets/images/meter-off.png")
import { styles } from "./styles";
import { useAuthProvider } from "@/contexts/AuthContext";
import { colors } from "@/constants/color";
import { useProtocolProvider } from "@/contexts/ProtocolContext";
import { Icons } from "@/components";

export function PowerTab(){
    let authProvider = useAuthProvider()
    let protocolProvider = useProtocolProvider()
    return(
        <View style={[styles.tabWrap]}>
            <View style={[styles.meterImageWrap]}>
                <Image 
                    style={{width: 320, height: 250}} 
                    source={protocolProvider?.isMeterOn === false ? meterOff : {uri: `https://m3ters.ichristwin.com/api/m3ter-head/png/${authProvider?.meterId}`}}
                />
            </View>
            <View>
                <TouchableOpacity style={[styles.powerBtnWrap, {backgroundColor: protocolProvider?.isMeterOn === false ? colors.grey1 : colors.primaryOrange}]}>
                    <Icons.MeterStateSwitchIcon width="40" height="40" />
                </TouchableOpacity>
            </View>
            <View style={{paddingVertical: 20}}>
                <Text style={{color: colors.grey1, fontWeight: '500', textAlign: 'center'}}>Meter Details</Text>
                <View style={[styles.meterDetailsSubWrap]}>
                    <View style={[styles.meterDetailsItems]}>
                        <Text style={[styles.meterDetailsDesc]}>Total Energy Used</Text>
                        <Text style={{color: colors.textLightGrey}}><Text style={[styles.meterDetailsValue]}>0 </Text>kWh</Text>
                    </View>
                    <View style={[styles.meterDetailsItems]}>
                        <Text style={[styles.meterDetailsDesc]}>Total Energy Remaining</Text>
                        <Text style={{color: colors.textLightGrey}}>
                            <Text style={[styles.meterDetailsValue]}> 
                                {
                                    protocolProvider?.protocolLoading ? <ActivityIndicator /> : protocolProvider?.energyRemaining  
                                } 
                            </Text>
                            kWh
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    )
}