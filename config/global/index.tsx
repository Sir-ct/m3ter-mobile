export const MeterStorageKey = "m3terId"
export const JwkStorageKey = "arweavejwk"
export const AppVisitedKey = "isAppFirstVisit"
export const protocolContractAddress = "0x2b3997D82C836bd33C89e20fBaEF96CA99F1B24A"
export const protocolSepoliaCA = "0xf02Bba1D343ec72A91EEb4488a95d7B115fb3c56"
export const listingContractAddress = "0xe2E7b1bFB70F15B1eF20B91Ebb39eB8E555b398D"
export const MeterContractAddress = "0xb0C79dac1bD64022fd1d7aa49eCE4aA505cAF01a"
export const walletconnectProjectId = "1a98e03758a7085ba007f939c2f2f062"
export const arweaveServerUrl = "https://m3ter-arweave-server.onrender.com"

export const walletconnectMetadata = {
    name: 'M3ter Mobile',
    description: 'Application to interface with the m3tering protocols smart contracts, allowing payments for energy and other operationss',
    url: 'https://whynotswitch.com',
    icons: ['https://avatars.githubusercontent.com/u/179229932'],
    redirect: {
      native: "m3termobile://"
    }
  }

  export const sessionParams = {
    namespaces: {
      eip155: {
        methods: ['eth_sendTransaction', 'personal_sign'],
        chains: ['eip155:100'],
        events: ['chainChanged', 'accountsChanged'],
        rpcMap: {}
      }
    }
  }

  export const gnosisChain = {
    chainId: 100,
    name: 'Gnosis',
    currency: 'XDAI',
    explorerUrl: 'https://gnosis.blockscout.com/',
    rpcUrl: 'https://rpc.gnosischain.com'
  }

  export const sepoliaTestnet = {
    chainId: 11155111,
    name: 'Sepolia',
    currency: 'ETH',
    explorerUrl: 'https://sepolia.etherscan.io/',
    rpcUrl: 'https://rpc.sepolia.org/'
  }

 export const chains = [gnosisChain, sepoliaTestnet]