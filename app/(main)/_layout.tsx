import { useAuthProvider } from "@/contexts/AuthContext";
import { Redirect, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen"

export default function MainLayout(){
    let authProvider = useAuthProvider()

    if(authProvider?.isAppFirstVisit){
        return <Redirect href="/onboarding" />
    }

    if(authProvider?.meterId == null) return

    if(authProvider?.meterId == ""){
        return <Redirect href={"/signin"} />
    }

    SplashScreen.hideAsync()
    
    return(
        <Stack screenOptions={{headerShown: false}} />
    )
}