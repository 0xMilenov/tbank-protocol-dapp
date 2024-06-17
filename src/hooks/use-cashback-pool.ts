import { useEffect, useState } from "react"
import { useAccount, useChainId } from "wagmi"

import useApiUrl from "./use-api-url"

export type CashbackPoolStakingOverview = {
  totalTBANKStakedBN: string
  totalTBANKStakedHuman: string
  totalTBANKStakedUsdValueBN: string
  totalTBANKStakedUsdValueHuman: string
  totalTusdRewardsBN: string
  totalTusdRewardsHuman: string
  APR: string
  stakers: {
    address: string
    amount: string
  }[]
}

export default function useCashBackPool(
  chainIdParam: number | undefined = undefined
) {
  let chainId = useChainId()
  if (chainIdParam) {
    chainId = chainIdParam
  }
  const apiUrl = useApiUrl(chainId)
  const { address } = useAccount()

  const [cashBackPoolOverview, setCashBackPoolOverview] = useState<
    CashbackPoolStakingOverview | undefined
  >(undefined)

  useEffect(() => {
    fetch(`${apiUrl}/tbank_staking/overview`)
      .then((res) => res.json())
      .then((data) => setCashBackPoolOverview(data))
  }, [apiUrl, address, chainId])

  return { cashBackPoolOverview, isLoading: !cashBackPoolOverview }
}
