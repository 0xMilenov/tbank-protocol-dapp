import { cookieStorage, createStorage, http } from 'wagmi'

import { defaultWagmiConfig } from '@web3modal/wagmi/react/config'

import {
    arbitrum,
    arbitrumSepolia
} from 'wagmi/chains';

export const projectId = "77dc27fe3bf095c060ee65314b6825e1";
const metadata = {
    name: 'TaoBank',
    description: 'Unleashing liquidity for the TAO ecosystem',
    url: 'https://app.taobank.ai',
    icons: ['https://app.taobank.ai/logo.png']
}


export const config = defaultWagmiConfig({
    chains: [arbitrum, arbitrumSepolia], // required
    projectId, // required
    metadata, // required
    ssr: true,
    storage: createStorage({
        storage: cookieStorage
    }),
    enableWalletConnect: true, // Optional - true by default
    enableInjected: true, // Optional - true by default
    enableEIP6963: true, // Optional - true by default
    enableCoinbase: true, // Optional - true by default
    transports: {
        [arbitrumSepolia.id]: http("https://wandering-morning-lambo.arbitrum-sepolia.quiknode.pro/d901fbe22a04cf75b435866da543e9a153fa4d0d/", {
            batch: true
        }),
        [arbitrum.id]: http("https://empty-twilight-dawn.arbitrum-mainnet.quiknode.pro/f69148e5b8c6fbde270da870d988439d9662e928/", {
            batch: true
        }),
    }
})

export const apiUrls = {
    42161: 'https://api.taobank.ai',
    421614: 'https://api-arbitrum-testnet.taobank.ai',
}

export const explorerUrls = {
    42161: 'https://arbiscan.io/tx/',
    421614: 'https://sepolia.arbiscan.io/tx/',
}

export const nativeWrappedTokens = {
    42161: '0x82af49447d8a07e3bd95bd0d56f35241523fbab1',
    421614: '0x980b62da83eff3d4576c647993b0c1d7faf17c73',
}

export const ADDRESS_ZERO = "0x0000000000000000000000000000000000000000";
export const MAX_ALLOWANCE = BigInt("115792089237316195423570985008687907853269984665640564039457584007913129639935")