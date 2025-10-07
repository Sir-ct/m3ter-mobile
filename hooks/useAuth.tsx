import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { AppVisitedKey, MeterStorageKey } from "@/config/global/index";


export default function useAuth(){
    let [meterId, setMeterId] = useState<string | null>(null)
    let [isAppFirstVisit, setIsAppFirstVisit] = useState<boolean | null>(null)


    async function checkAppVisited(){
        try{
            let val = await AsyncStorage.getItem(AppVisitedKey)
            if(val !== null){
                setIsAppFirstVisit(false)
            }else{
                setIsAppFirstVisit(true)
            }
        }catch(err: any){
            throw new Error(err.message || err)
        }
    }

    async function setAppVisited(){
        try{
            await AsyncStorage.setItem(AppVisitedKey, "true")
            setIsAppFirstVisit(false)
        }catch(err: any){
            throw new Error(err.message || err)
        }
    }

    async function removeMeterIdFromAsync(){
        try{
            await AsyncStorage.removeItem(MeterStorageKey)
            setMeterId("")
        }catch(err:any){
            throw new Error(err.message)
        }
    }

    async function getMeterIdFromAsync(){
        try{
            let id = await AsyncStorage.getItem(MeterStorageKey)
            if(id) {
                setMeterId(id)
                console.log("meter id found and set", id)
            }else{
                setMeterId("")
            }
        }catch(err:any){
            throw new Error(err)
        }
        
    }

    async function saveMeterIdToAsync(id:any){
        try{
            await AsyncStorage.setItem(MeterStorageKey, id)
            setMeterId(id)
        }catch(err:any){
            throw new Error(err)
        }
    }

    useEffect(()=>{
        checkAppVisited()
        getMeterIdFromAsync()
    }, [meterId])

    return {
        meterId,
        isAppFirstVisit,
        setAppVisited,
        removeMeterIdFromAsync,
        getMeterIdFromAsync,
        saveMeterIdToAsync
    }
}