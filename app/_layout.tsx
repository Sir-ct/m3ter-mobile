import "react-native-get-random-values"
import "@ethersproject/shims";
import "@walletconnect/react-native-compat";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtocolProvider } from "@/contexts/ProtocolContext";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen"
import { AppKit, createAppKit, defaultConfig } from "@reown/appkit-ethers5-react-native";
import { chains, walletconnectMetadata, walletconnectProjectId } from "@/config/global";

SplashScreen.preventAutoHideAsync()

let config = defaultConfig({metadata: walletconnectMetadata})

createAppKit({
    projectId: walletconnectProjectId,
    metadata: walletconnectMetadata,
    chains: chains,
    config,
    enableAnalytics: true
})

export default function RootLayout() {
  
  return(
    <AuthProvider>
      <ProtocolProvider>
        <Slot />
      </ProtocolProvider>
      <AppKit />
    </AuthProvider>
  ) 
}
