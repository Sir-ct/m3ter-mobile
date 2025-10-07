import {useState} from "react"
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Icons } from "../../../components";
import { styles } from "./styles";
import { colors } from "@/constants/color";
import { useProtocolProvider } from "@/contexts/ProtocolContext";
import { useAppKit } from "@reown/appkit-ethers5-react-native";

export function RechargeTab(){
    const protocolProvider = useProtocolProvider()
    let { open } = useAppKit()
    let [stableCoinAmount, setStableCoinAmount] = useState(0)
    let [energyEquivalent, setEnergyEquivalent] = useState(0)

    function calculateEquivEnergyAmount (stableCoin: any){
        let _energyAmount: number = stableCoin && protocolProvider?.tarrif ? stableCoin * protocolProvider?.tarrif! : 0
        setEnergyEquivalent(parseFloat(_energyAmount.toFixed(6)))
    }

    function calculateEquivStableCoinAmount(energyEquiv: any){
        let _stableCoinEquiv = energyEquiv / protocolProvider?.tarrif!
        setStableCoinAmount(_stableCoinEquiv)
    }

    async function payForPower(){
        console.log(energyEquivalent)
        if(stableCoinAmount === 0 || energyEquivalent === 0){
            alert("Please enter Amount of energy you want to purchase")
            return
        }
        await protocolProvider?.makePayment(stableCoinAmount)
    }

    return(
        <View style={[styles.rechargeTabWrap]}>
            <Text style={[styles.headerText]}>Recharge Meter</Text>

            <View style={{paddingVertical: 10, gap: 10}}>
                <View style={[styles.currencyWrap]}>
                    <Text style={[styles.mainText]}>Pay</Text>
                    <View style={[styles.currencySubWrap]}>
                        <View>
                            <Text style={[styles.labelText]}>USDT</Text>
                        </View>
                        <TextInput 
                            keyboardType={"number-pad"} 
                            value={stableCoinAmount.toString()} 
                            placeholder="0.00" 
                            style={[styles.valueText]}
                            onChangeText={(value)=>{
                                calculateEquivEnergyAmount(parseFloat(value)); 
                                setStableCoinAmount(parseFloat(value))
                            }}
                        />
                    </View>
                </View>

                <View style={[styles.swapRouteWrap]}>
                    <Icons.ArrowUpDownIcon />
                </View>

                <View style={[styles.currencyWrap]}>
                    <Text style={[styles.mainText]}>Energy Value</Text>
                    <View style={[styles.currencySubWrap]}>
                        <View style={[styles.labelIconWrap]}>
                            <Icons.EnergyIcon />
                            <Text style={[styles.labelText]}>Energy value</Text>
                        </View>
                        <Text style={[styles.valueText]}>{energyEquivalent}</Text>
                    </View>
                </View>
                <View style={[styles.currencyWrap]}>
                    <Text style={[styles.mainText]}>Conversion rate</Text>
                    <View style={[styles.currencySubWrap]}>
                        <View>
                            <Text style={[styles.labelText]}>USDT/ENERGY</Text>
                        </View>
                        <Text style={{color: colors.textLightGrey, fontSize: 16}}>
                            {protocolProvider?.protocolLoading ? <ActivityIndicator /> : protocolProvider?.tarrif}
                        </Text>
                    </View>
                </View>

                <TouchableOpacity 
                    onPress={()=>{
                        console.log("supposed to open")
                    }} 
                    style={[styles.connectBtn]}
                >
                    <Text style={[styles.rechargeBtnText]}>
                        {protocolProvider?.isConnected ? `(${protocolProvider?.address?.substring(0, 6)}...${protocolProvider?.address?.substring(protocolProvider?.address.length-5)}) \n Disconnect Wallet` : "Connect Wallet" }
                    </Text>
                </TouchableOpacity>
                
                <TouchableOpacity onPress={payForPower} disabled={!protocolProvider?.isConnected ||protocolProvider?. protocolLoading} style={[styles.rechargeBtn, {backgroundColor: !protocolProvider?.isConnected ? colors.grey1 : colors.primaryOrange}]}>
                    <Text style={[styles.rechargeBtnText]}>
                        {
                            protocolProvider?.protocolLoading 
                            ? 
                            <ActivityIndicator /> 
                            : 
                            "Recharge"
                        }
                    </Text>
                </TouchableOpacity>
                
                <TouchableOpacity>
                    <Text style={{
                        color: colors.grey1,
                        textAlign: 'center',
                        textDecorationLine: 'underline'
                    }}>
                        View Transaction History
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}