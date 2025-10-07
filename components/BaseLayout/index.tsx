import { colors } from "@/constants/color";
import { ReactNode } from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function BaseLayout({children}: {children: ReactNode}){
    return(
        <SafeAreaView style={styles.baseLayout}>
            {children}
            <StatusBar barStyle="light-content" backgroundColor={"black"} />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    baseLayout: {
        flex: 1,
        backgroundColor: colors.primaryBg
    }
})

export { BaseLayout}