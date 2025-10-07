import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRef, useState } from "react";
import { BaseLayout, Icons } from "@/components";
import { router } from "expo-router";
import { colors } from "@/constants/color";
import { useAuthProvider } from "@/contexts/AuthContext";
let {width, height} = Dimensions.get("window")

let slides = [
    {
      id: 1,
      image: require("@/assets/images/onboard1.png"),
      title: "Generate power, and control your meter with ease."
    },
    {
      id: 2, 
      image: require("@/assets/images/onboard2.png"),
      title: "Pay in crypto, and reshape the way you manage energy."
    },
    {
      id: 3,
      image: require("@/assets/images/onboard3.png"),
      title: "Track consumption, and control your meter remotely and on the go."
    }
  ]

  function Slide({item}: any){
    return(
        <View style={[styles.onboardCont]}>
            <View style={[styles.imageCont]}>
                <Image source={item.image} />
            </View>
            <View style={[styles.textCont]}>
                <Text style={[styles.text]}>{item.title}</Text>
            </View>
            
        </View>
    )
  }

export default function Onboarding(){
    let authProvider = useAuthProvider()
    let [currentSlideIndex, setCurrentSlideIndex] = useState(0)
    let ref = useRef<FlatList>(null)
    
    let indicators = slides.map((_, i)=>{
        return(
            <View key={i} style={{ width: currentSlideIndex == i ? 40 : 20, height: 4, borderRadius: 50, backgroundColor: currentSlideIndex == i ? colors.primaryOrange : '#CCCCCC'}}></View>
        )
    })

    function updateCurrentSlideIndex(e:any){
        let offsetx = e.nativeEvent.contentOffset.x
        let currentIndex = Math.round(offsetx / width)
        setCurrentSlideIndex(currentIndex)
    }

    function changeScreen(){
        let nextSlideIndex = currentSlideIndex + 1
        let offset = nextSlideIndex * width
        ref.current?.scrollToOffset({offset})
        setCurrentSlideIndex(nextSlideIndex)
    }

    function gotoLogin(){
        authProvider?.setAppVisited()
        router.replace("/signin")
    }


    return(
        <BaseLayout>
            <FlatList
                ref={ref}
                onMomentumScrollEnd={updateCurrentSlideIndex}
                pagingEnabled
                horizontal
                showsHorizontalScrollIndicator={false}
                data={slides}
                renderItem={({item})=>(<Slide item={item} />)}
                contentContainerStyle= {{height: height * 0.7}}
            />
            <View style={{height: height * 0.2, paddingHorizontal: 10, gap: 50}}>
                <View style={[styles.inidcatorWrap]}>
                    {indicators}
                </View>
                <View style={[styles.getStartedWrap]}>
                    <Text style={{color: "white"}}> Get Started</Text>
                    <TouchableOpacity 
                        onPress={currentSlideIndex === 2 ? gotoLogin : changeScreen}
                        style={{
                            backgroundColor: colors.primaryGreen, 
                            width: 30, 
                            height: 30, 
                            borderRadius: 30,
                            alignItems: "center", 
                            justifyContent: "center"}}
                    >
                        <Icons.ArrowRight />
                    </TouchableOpacity>
                </View>
            </View>
        </BaseLayout>
    )
}

const styles = StyleSheet.create({
    onboardCont: {
        width: width,
        padding: 10,
        alignItems: "center",
        paddingTop: 50
    },
    imageCont: {
        width: width * 0.7,
        alignItems: "center"
    },
    textCont: {
        width: width * 0.8,
        alignSelf: "flex-start",
        paddingTop: 40
    },
    text: {
        color: "white",
        fontWeight: "regular",
        fontSize: 24
    },
    inidcatorWrap: {
        flexDirection: "row",
        gap: 3
    },
    getStartedWrap: {
        width: width * 0.9,
        padding: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#000",
        borderRadius: 100
    }
})