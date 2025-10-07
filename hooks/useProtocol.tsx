import { useEffect, useState } from "react";
import useAuth from "./useAuth";
import { useAppKit, useAppKitAccount, useAppKitProvider } from "@reown/appkit-ethers5-react-native" 
import {Contract, ethers} from "ethers"
import { gnosisChain, protocolContractAddress } from "@/config/global";
import { protocolContractAbi } from "@/config/global/abi";

const initial_provider = new ethers.providers.JsonRpcProvider(gnosisChain.rpcUrl) 

export default function useProtocol(){
    const { meterId } = useAuth()

    const { open, close } = useAppKit()
    const { address, isConnected } = useAppKitAccount()
    const { walletProvider } = useAppKitProvider()

    let [protocolContract, setProtocolContract] = useState<Contract | null>(null)
    let [signer, setSigner] = useState<any>(null)
    let [tarrif, setTarrif] = useState<any>(null)
    let [isMeterOn, setIsMeterOn] = useState(null)
    let [energyRemaining, setEnergyRemaining] = useState(null)
    let [arweaveContractId, setArweaveContractId] = useState(null)
    let [protocolLoading, setProtocolLoading] = useState(false)


    async function makePayment(amount: any){
        // if(!signer){
        //     alert('connect wallet to make payment')
        // }
        // console.log('signer', signer)
        // setProtocolLoading(true)
        // try{
        //     let formattedAmount = ethers.utils.parseUnits(amount)
        //     let formattedMeterId = ethers.utils.parseUnits(meterId)
        //     let contractWithSigner = protocolContract?.connect(signer)
    
        //     console.log("amount:", amount, "formatted amount:", formattedAmount, "meter id: ", meterId, contractWithSigner)
        //     let tx = await contractWithSigner.pay(formattedMeterId, {value: formattedAmount})
        //     console.log("tx after recharge", tx, "hash after recharge", tx.hash)

        //     // let postToArweaveResponse = await postToArweaveApi({txHash: tx.hash, contractId: arweaveContractId})
        //     // if(postToArweaveResponse.err) {
        //     //     alert(postToArweaveResponse.error.message)
        //     //     return
        //     // }

        //     alert("top up successful")
        //     setProtocolLoading(false)
        // }catch(err:any){
        //     console.log("error recharging", err)
        //     alert(err.code)
        //     setProtocolLoading(false)
        // }
    }

    async function initialize(){
        console.log("supposed to set tarrif for", meterId)
        setProtocolLoading(true)
        if(!tarrif && protocolContract && meterId){
            try{
                //console.log("no tarrif, fetcing now ...", protocolContract)
                const _tarrif = await protocolContract.tariffOf(meterId)
                console.log("_tarrif", _tarrif)
                let formattedTarrif = ethers.utils.formatUnits(_tarrif)
                console.log("this is the tarrif data", formattedTarrif)
                setTarrif(formattedTarrif)
            }catch(err: any){
                console.log("logging alert error", err)
                alert(err.code)
            }
        }

        // if(!arweaveContractId && protocolContract){
        //     try{
        //         console.log("fetcing areave contract", arweaveContractId)
        //         const _arweaveContractId = await protocolContract.contractByToken(meterId)
        //         console.log("result of contract id", _arweaveContractId)
        //         setArweaveContractId(_arweaveContractId)
        //     }catch(err: any){
        //         alert(err.code)
        //     }
        // }

        // if(!energyRemaining && arweaveContractId){
        //     let result = await getArweaveMeterDataApi(arweaveContractId)
        //     console.log("result", result)
        //     if(result.err){
        //         alert("Error fetching meter details")
        //         return
        //     }
        //     setEnergyRemaining(result.response.data.kwh_balance || result.response.data.total_kwh)
        //     setIsMeterOn(result.response.data.is_on || null)
        // }
        setProtocolLoading(false)
    }
    
    useEffect(()=>{
        async function firstFun(){
            console.log("walletProvider", walletProvider)
            let _protocolContract;
            if(isConnected && walletProvider){
                console.log('wallet connected...')
                try{
                    let ethersProvider = new ethers.providers.Web3Provider(walletProvider)
                    let [address] = await ethersProvider?.listAccounts()
                    _protocolContract = new ethers.Contract(protocolContractAddress, protocolContractAbi, ethersProvider)
                    console.log("address inside useProtocol", address, "ethers walletProvider", ethersProvider, "assigning signer", ethersProvider.getSigner())
                    setSigner(ethersProvider?.getSigner(address))
                    setProtocolContract(_protocolContract)
                }catch(err: any){
                    alert(err.message || err.code || err)
                }
                
            }else{
                console.log('wallet not connected...')
                _protocolContract = new ethers.Contract(protocolContractAddress, protocolContractAbi, initial_provider)
                setProtocolContract(_protocolContract)
            }
        }
        
        firstFun()
    }, [isConnected, tarrif])

    useEffect(()=>{
        initialize()
    }, [protocolContract, meterId /*arweaveContractId*/])

    
    return {
        tarrif,
        isMeterOn,
        address,
        isConnected,
        energyRemaining,
        protocolLoading,
        open,
        close,
        makePayment
    }
}