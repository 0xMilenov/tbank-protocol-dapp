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
    [mainnet.id]: http(
      "https://omniscient-thrilling-asphalt.quiknode.pro/ca971ea3f21d9c8b1cc51e5b1f69768ac2abbea1/",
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
  1: "https://mainnet.zyntek.xyz",
  945: "https://subtensor.zyntek.xyz",
}

export const explorerUrls = {
  1: "https://etherscan.io/",
  945: "https://evm-testscan.dev.opentensor.ai/tx/",
}

export const nativeWrappedTokens = {
  1: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
  945: "0x214cDf0b79f3CC86b6B784D51ff985B66f9B647F",
}

export const ADDRESS_ZERO = "0x0000000000000000000000000000000000000000"
export const MAX_ALLOWANCE = BigInt(
  "115792089237316195423570985008687907853269984665640564039457584007913129639935"
)

export const multiRewardsABI = MultiRewardsAbi.abi
export const stakingTokenByChainId = {
  // eth
  1: "0x77E06c9eCCf2E797fd462A92B6D7642EF85b0A44",
  // subtensor
  945: "0x86D20AB6957686Ba7b0Bf8f8329acE16F2B28c03",
}
export const multiRewardsByChainId = {
  // eth
  1: "0x3E0858F65aBF8606103f2c6B98138E4208cC795B",
  // subtensor
  945: "0x6a023fd7bd14EF797b33bf95e5f9991f3cDe51B9",
}

export enum AllowedChainIds {
  Ethereum = 1,
  Subtensor = 945,
}
