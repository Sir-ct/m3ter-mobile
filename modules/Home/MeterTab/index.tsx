import { Text, View } from "react-native";
import { styles } from "./styles";

export function MeterTab(){
    return(
        <View style={[styles.meterTabWrap]}>
            <Text style={[styles.headerText]}>Meter Details</Text>
        </View>
    )
}