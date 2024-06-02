import { useEffect, useMemo } from "react"
import { useChainId } from "wagmi"

import {
  AllowedChainIds,
  multiRewardsByChainId,
  stakingTokenByChainId,
} from "@/config/wtaoConfig"

export const useMultiRewards = () => {
  const chainId = useChainId()

  const validChainId = useMemo(() => {
    return (
      chainId === AllowedChainIds.Ethereum ||
      chainId === AllowedChainIds.Arbitrum
    )
  }, [chainId])

  if (validChainId === false) {
    return multiRewardsByChainId[
      AllowedChainIds.Ethereum as AllowedChainIds
    ] as `0x${string}`
  } else {
    return multiRewardsByChainId[chainId as AllowedChainIds] as `0x${string}`
  }
}
