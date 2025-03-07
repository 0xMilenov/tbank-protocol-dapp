import { useEffect, useState } from "react"
import { useChainId } from "wagmi"

import { apiUrls } from "@/config/blockchain"

import useApiUrl from "./use-api-url"

export type VaultsUnderHealthFactorLimit = {
  address: string
  url: string
  healthFactor: number
  healthFactorLimit: number
}

export type Statistics = {
  tvl: string
  circulatingTUSD: string
  tusdInStabilityPool: string
  TBANKinCashbackPool: string
  totalProtocolFees: string
  totalWTAORewards: string
  totalVaultsCreated: number
  avgCollateralPerVault: string
  avgDebtPerVault: string
  collateralBackingPerTusd: string
  maxDebtPerHour: string
  tusdLeftToBorrowInCurrentHour: string
  tusdHardCap: string
  currentDebtCeilingPercentage: string
  healthFactor: {
    min: number
    max: number
    avg: number
    redemptionLimit: string
  }
  vaultsUnderHealthFactorLimit: VaultsUnderHealthFactorLimit[]
  collateralData: {
    tokenName: string
    address: string
    mcr: number
    mlr: number
    decimals: number
    oracle: string
    oracleType: string
    borrowRate: number
    cap: number
    capUsage: number
    capUsagePercentage: string
    price: string
    capInUsd: number
    capUsageInUsd: number
  }[]
}

export default function useStatistics(chainId: number | undefined = undefined) {
  const apiUrl = useApiUrl(chainId)
  const [statistics, setStatistics] = useState<Statistics | undefined>(
    undefined
  )
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Skip API call for chain 964 for now
    if (chainId === 964) {
      setIsLoading(false)
      return
    }

    fetch(`${apiUrl}/protocolStats`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.data?.[0]?.data) {
          // Add optional chaining
          setStatistics(data.data[0].data)
        }
        setIsLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching statistics:", error)
        setIsLoading(false)
      })
  }, [apiUrl, chainId])

  return { statistics, isLoading }
}
