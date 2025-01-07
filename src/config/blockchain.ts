import { defaultWagmiConfig } from "@web3modal/wagmi/react/config"
import { type Chain } from "viem"
import { cookieStorage, createStorage, http } from "wagmi"
import { arbitrum, arbitrumSepolia, mainnet } from "wagmi/chains"

import MultiRewardsAbi from "@/lib/MultiRewards.json"

// Start implementing Subtensor
export const projectId = "77dc27fe3bf095c060ee65314b6825e1"
const metadata = {
  name: "TaoBank",
  description: "Unleashing liquidity for the TAO ecosystem",
  url: "https://app.taobank.ai",
  icons: ["https://app.taobank.ai/logo.png"],
}

export const subtensor: Chain = {
  id: 945,
  name: "Subtensor",
  nativeCurrency: {
    decimals: 18,
    name: "TAO",
    symbol: "TAO",
  },
  rpcUrls: {
    default: {
      http: ["https://evm-testnet.dev.opentensor.ai"],
    },
    public: {
      http: ["https://evm-testnet.dev.opentensor.ai"],
    },
  },
  blockExplorers: {
    default: {
      name: "Subtensor Explorer",
      url: "https://evm-testscan.dev.opentensor.ai",
    },
  },
}

export const config = defaultWagmiConfig({
  chains: [mainnet, subtensor], // required
  projectId, // required
  metadata, // required
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),

  enableWalletConnect: true, // Optional - true by default
  enableInjected: true, // Optional - true by default
  enableEIP6963: true, // Optional - true by default
  enableCoinbase: true, // Optional - true by default
  transports: {
    // [arbitrumSepolia.id]: http(
    //   "https://wandering-morning-lambo.arbitrum-sepolia.quiknode.pro/d901fbe22a04cf75b435866da543e9a153fa4d0d/",
    //   {
    //     batch: true,
    //   }
    // ),
    // [arbitrum.id]: http(
    //   "https://black-proportionate-telescope.arbitrum-mainnet.quiknode.pro/f1b5bda3a1a233281fb57048274ff01bf9b1127a/",
    //   {
    //     batch: true,
    //   }
    // ),
    [mainnet.id]: http(
      "https://omniscient-thrilling-asphalt.quiknode.pro/ca971ea3f21d9c8b1cc51e5b1f69768ac2abbea1/", // "https://mainnet.infura.io/v3/60ea8d3041724e7598ef50920e7c6438",
      {
        batch: true,
      }
    ),
    [subtensor.id]: http("https://evm-testnet.dev.opentensor.ai", {
      batch: true,
    }),
  },
})

export const apiUrls = {
  // 42161: "https://arbitrum.zyntek.xyz",
  // 421614: "https://api-arbitrum-testnet.taobank.ai",
  1: "https://mainnet.zyntek.xyz",
  945: "http://localhost:3002",
}

export const explorerUrls = {
  // 42161: "https://arbiscan.io/tx/",
  // 421614: "https://sepolia.arbiscan.io/tx/",
  1: "https://etherscan.io/",
  945: "https://evm-testscan.dev.opentensor.ai/tx/",
}

export const nativeWrappedTokens = {
  // 42161: "0x82af49447d8a07e3bd95bd0d56f35241523fbab1",
  // 421614: "0x980b62da83eff3d4576c647993b0c1d7faf17c73",
  1: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
  945: "0x61596C2b59A2699dfCc8EF5D22a7c41691b7aF78",
}

export const ADDRESS_ZERO = "0x0000000000000000000000000000000000000000"
export const MAX_ALLOWANCE = BigInt(
  "115792089237316195423570985008687907853269984665640564039457584007913129639935"
)

export const multiRewardsABI = MultiRewardsAbi.abi
export const stakingTokenByChainId = {
  // arbitrum
  42161: "0xa14a26bb46e236da394da6B09a5b4CF737ce707b",
  // eth
  1: "0x77E06c9eCCf2E797fd462A92B6D7642EF85b0A44",
  // subtensor
  945: "0x86D20AB6957686Ba7b0Bf8f8329acE16F2B28c03",
}
export const multiRewardsByChainId = {
  // arbitrum
  42161: "0xb0A1CBfa881C4e44e6857758daCEef14316d0a01",
  // eth
  1: "0x3E0858F65aBF8606103f2c6B98138E4208cC795B",
  // subtensor
  945: "0x6a023fd7bd14EF797b33bf95e5f9991f3cDe51B9",
}

export enum AllowedChainIds {
  // Arbitrum = 42161,
  Ethereum = 1,
  Subtensor = 945,
}
