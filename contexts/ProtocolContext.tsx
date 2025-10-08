import useProtocol from "@/hooks/useProtocol";
import { createContext, useContext } from "react";

const ProtocolContext = createContext<{
        tarrif: number | null,
        isMeterOn: boolean | null,
        address: any,
        isConnected: boolean,
        energyRemaining: string | number | null,
        protocolLoading: boolean,
        open: ()=> void;
        close: ()=>void;
        makePayment: (amount: number)=> void
    } | null>(null)


export function ProtocolProvider({children} :any){
    let { tarrif, open, close, isMeterOn, address, isConnected, energyRemaining, protocolLoading, makePayment } = useProtocol()
    return(
        <ProtocolContext.Provider value={{
            tarrif, 
            isMeterOn, 
            address,
            isConnected,
            energyRemaining, 
            protocolLoading,
            open,
            close,
            makePayment
        }}>
            {children}
        </ProtocolContext.Provider>
    )
}

export function useProtocolProvider(){
    return useContext(ProtocolContext)
}