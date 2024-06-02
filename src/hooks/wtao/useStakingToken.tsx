import { useEffect, useMemo } from "react"
import { useChainId } from "wagmi"

import { AllowedChainIds, stakingTokenByChainId } from "@/config/wtaoConfig"

export const useStakingToken = () => {
  const chainId = useChainId()

  const validChainId = useMemo(() => {
    return (
      chainId === AllowedChainIds.Ethereum ||
      chainId === AllowedChainIds.Arbitrum
    )
  }, [chainId])

  if (validChainId === false) {
    return stakingTokenByChainId[
      AllowedChainIds.Ethereum as AllowedChainIds
    ] as `0x${string}`
  } else {
    return stakingTokenByChainId[chainId as AllowedChainIds] as `0x${string}`
  }
}
