import { useEffect, useMemo } from "react"
import { useChainId } from "wagmi"

import { AllowedChainIds, stakingTokenByChainId } from "@/config/blockchain"

export const useStakingToken = () => {
  const chainId = useChainId()

  const validChainId = useMemo(() => {
    return chainId === AllowedChainIds.Ethereum
  }, [chainId])

  if (!validChainId) {
    return stakingTokenByChainId[AllowedChainIds.Ethereum] as `0x${string}`
  }

  return stakingTokenByChainId[chainId as AllowedChainIds] as `0x${string}`
}
