import { defaultWagmiConfig } from "@web3modal/wagmi/react/config"
import { type Chain } from "viem"
import { cookieStorage, createStorage, http } from "wagmi"
import { arbitrum, arbitrumSepolia, mainnet } from "wagmi/chains"

import MultiRewardsAbi from "@/lib/MultiRewards.json"

// Start implementing Subtensor
export const projectId = "77dc27fe3bf095c060ee65314b6825e1"
const metadata = {
  name: "TrustedStake Lend",
  description: "Unleashing liquidity for the TAO ecosystem",
  url: "https://vault.trustedstake.ai",
  icons: ["https://app.taobank.ai/logo.png"],
}

const ONFINALITY_API_KEY = process.env.NEXT_PUBLIC_ONFINALITY_API_KEY
const SUBTENSOR_RPC_URL = `https://bittensor-finney.api.onfinality.io/rpc?apikey=${ONFINALITY_API_KEY}`

export const subtensor: Chain = {
  id: 964,
  name: "Subtensor",
  nativeCurrency: {
    decimals: 18,
    name: "TAO",
    symbol: "TAO",
  },
  rpcUrls: {
    default: {
      http: [SUBTENSOR_RPC_URL],
    },
    public: {
      http: [SUBTENSOR_RPC_URL],
    },
  },
  blockExplorers: {
    default: {
      name: "Subtensor Explorer",
      url: "https://taostats.io/",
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
    [subtensor.id]: http(SUBTENSOR_RPC_URL, {
      batch: true,
    }),
  },
})

export const apiUrls = {
  1: "https://mainnet.api.trustedstake.ai",
  964: "https://subtensor.zyntek.xyz",
}

export const explorerUrls = {
  1: "https://etherscan.io/tx/",
  964: "https://evm.taostats.io/tx/",
}

export const nativeWrappedTokens = {
  1: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
  964: "0xd4eAB5857154Bff5964437a1a899C29b33FA1271",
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
  964: "0x921B8Bd4bFa28d9462e7554AdB67eeE78368EE87",
}
export const multiRewardsByChainId = {
  // eth
  1: "0x3E0858F65aBF8606103f2c6B98138E4208cC795B",
  // subtensor -- tbank staking
  964: "0x6654Fb1da6A606e75bCb22d2848E82508cF48207",
}

export enum AllowedChainIds {
  Ethereum = 1,
  Subtensor = 964,
}
