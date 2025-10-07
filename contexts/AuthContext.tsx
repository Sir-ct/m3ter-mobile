import useAuth from "@/hooks/useAuth";
import { createContext, ReactNode, useContext } from "react";

const AuthContext = createContext<{
    meterId: string | number | null,
    isAppFirstVisit: boolean | null,
    setAppVisited: ()=>void,
    removeMeterIdFromAsync: ()=>void,
    getMeterIdFromAsync: ()=>void,
    saveMeterIdToAsync: (id: any)=>Promise<void>
} | null>(null)

export function AuthProvider({children}: {children: ReactNode}){
    let {meterId, isAppFirstVisit, setAppVisited, removeMeterIdFromAsync, getMeterIdFromAsync, saveMeterIdToAsync} = useAuth()
    return(
        <AuthContext.Provider value={{meterId, isAppFirstVisit, setAppVisited, removeMeterIdFromAsync, getMeterIdFromAsync, saveMeterIdToAsync}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuthProvider(){
    return useContext(AuthContext)
}