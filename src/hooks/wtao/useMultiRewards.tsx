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
    return (
      chainId === AllowedChainIds.Arbitrum ||
      chainId === AllowedChainIds.Ethereum
    )
  }, [chainId])

  if (validChainId === false) {
    return multiRewardsByChainId[
      AllowedChainIds.Arbitrum as AllowedChainIds
    ] as `0x${string}`
  } else {
    return multiRewardsByChainId[chainId as AllowedChainIds] as `0x${string}`
  }
}
