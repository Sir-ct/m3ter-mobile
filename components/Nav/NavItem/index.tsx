import { TouchableOpacity, Text, View } from "react-native";
import { styles } from "../styles";
import { colors } from "@/constants/color";

export default function NavItem({activeTab, label, changeTab, icon}: any){
    let active = activeTab === label
    return(
        <View style={[styles.navItemWrap]}>
            <TouchableOpacity onPress={()=>{changeTab(label)}} style={[styles.navItemLogoWrap, {backgroundColor: active ? colors.primaryOrange : undefined}]}>
                {icon}
            </TouchableOpacity>
            <Text style={[styles.navItemText]}>{label}</Text>
        </View>
    )
}