import { useAuthProvider } from "@/contexts/AuthContext";
import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export function AccountTab(){
    let authProvider = useAuthProvider()
    return(
        <View>
            <TouchableOpacity style={{padding: 15}} onPress={authProvider?.removeMeterIdFromAsync}>
                <Text style={{color: "white"}}>
                    Log out
                </Text>
            </TouchableOpacity>
        </View>
    )
}