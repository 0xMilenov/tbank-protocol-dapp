import { defaultWagmiConfig } from "@web3modal/wagmi/react/config"
import { cookieStorage, createStorage } from "wagmi"
import { arbitrum, mainnet } from "wagmi/chains"

import MultiRewardsAbi from "@/lib/MultiRewards.json"

export const projectId = "77dc27fe3bf095c060ee65314b6825e1"

if (!projectId) throw new Error("Project ID is not defined")

const metadata = {
  name: "TaoBank",
  description: "Unleashing liquidity for the TAO ecosystem",
  url: "https://bridge.taobank.ai",
  icons: ["https://app.taobank.ai/logo.png"],
}

// Create wagmiConfig
const chains = [mainnet] as const
export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),
})
export const multiRewardsABI = MultiRewardsAbi.abi
export const stakingTokenByChainId = {
  // arbitrum
  42161: "0xa14a26bb46e236da394da6B09a5b4CF737ce707b",
  // eth
  1: "0x77E06c9eCCf2E797fd462A92B6D7642EF85b0A44",
}
export const multiRewardsByChainId = {
  // arbitrum
  42161: "0xb0A1CBfa881C4e44e6857758daCEef14316d0a01",
  // eth
  1: "0x3E0858F65aBF8606103f2c6B98138E4208cC795B",
}

export enum AllowedChainIds {
  Arbitrum = 42161,
  Ethereum = 1,
}
