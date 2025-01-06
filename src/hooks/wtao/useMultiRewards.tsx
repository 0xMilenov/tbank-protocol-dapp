import { useEffect, useMemo } from "react"
import { useChainId } from "wagmi"

import {
  AllowedChainIds,
  multiRewardsByChainId,
  stakingTokenByChainId,
} from "@/config/blockchain"

export const useMultiRewards = () => {
  const chainId = useChainId()

  const validChainId = useMemo(() => {
    return chainId === AllowedChainIds.Ethereum
  }, [chainId])

  if (!validChainId) {
    return multiRewardsByChainId[AllowedChainIds.Ethereum] as `0x${string}`
  }

  return multiRewardsByChainId[chainId as AllowedChainIds] as `0x${string}`
}
