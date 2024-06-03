"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import redeemableVaults from "@/assets/redeemable.svg"
import { ExternalLink } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { erc20Abi, formatEther } from "viem"
import { useReadContract } from "wagmi"

import rewardsAbi from "@/lib/rewardsApi.json"
import { shortAddress } from "@/lib/utils"
import useAbi from "@/hooks/use-abi"
import useCashBackPool from "@/hooks/use-cashback-pool"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import usePrices from "@/hooks/use-prices"
import useStatistics from "@/hooks/use-statistics"
import { useTaoPrice } from "@/hooks/use-tao-price"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import GradientSeparator from "@/components/ui/gradient-separator"
import HealthFactor from "@/components/ui/health-factor"
import ProgressBar from "@/components/ui/progress-bar"
import Spinner from "@/components/ui/spinner"
import StatisticsCard from "@/components/ui/statistics-card"
import CollateralStatistics from "@/components/layout/collateral-statistics"

export default function Statistics() {
  const { statistics, isLoading } = useStatistics()

  const mintableTokenAbi = useAbi("MintableToken")

  const chainId = useInternalChainId()

  const { cashBackPoolOverview, isLoading: cashbackLoading } = useCashBackPool()
  const { prices, isLoading: pricesIsLoading } = usePrices()

  const taoPrice = useTaoPrice()

  const { data: totalSupplyNew } = useReadContract({
    abi: rewardsAbi,
    address: "0x3E0858F65aBF8606103f2c6B98138E4208cC795B",
    chainId: 1,
    functionName: "totalSupply",
    query: {
      refetchIntervalInBackground: false,
    },
  })

  const [tvll, setTvl] = useState(0)
  const [stakedWtao, setStakedWtao] = useState(0)

  // const TVL = multirewards.getTVL()
  console.log(totalSupplyNew)
  console.log(taoPrice)
  // let TVL: number
  useEffect(() => {
    if (totalSupplyNew && statistics && cashBackPoolOverview && prices) {
      setTvl(
        parseFloat(cashBackPoolOverview.totalTBANKStakedHuman) * prices.TBANK +
          (parseFloat(totalSupplyNew.toString()) * taoPrice) / 1e9 +
          parseFloat(statistics.tvl)
      )
      console.log(parseFloat(statistics.tvl))
      setStakedWtao((parseFloat(totalSupplyNew.toString()) * taoPrice) / 1e9)
    }
  }, [taoPrice, statistics, prices, cashBackPoolOverview, totalSupplyNew])

  console.log(tvll)

  const totalSupply = useReadContract({
    abi: erc20Abi,
    address: mintableTokenAbi.address,
    chainId: chainId,
    functionName: "totalSupply",
  })

  if (isLoading) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <Spinner />
      </div>
    )
  }

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center p-10 text-sm">
        {statistics && (
          <>
            <div className="grid auto-rows-max grid-cols-2 gap-4 lg:grid-cols-4	">
              <StatisticsCard title="Total TVL" className="text-[#BAF7E9]">
                <FloatToCurrency>{tvll}</FloatToCurrency>
                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard title="Staked wTAO" className="text-[#BAF7E9]">
                <div className="flex flex-col items-start ">
                  <FloatToCurrency>{stakedWtao}</FloatToCurrency>
                  {totalSupplyNew ? (
                    <span className="text-sm opacity-70">
                      {(
                        parseFloat(totalSupplyNew.toString()) / 1e9
                      ).toLocaleString("en-US", {
                        maximumFractionDigits: 18,
                      })}{" "}
                      wTAO
                    </span>
                  ) : (
                    ""
                  )}
                </div>
              </StatisticsCard>
              <StatisticsCard title="Staked taoUSD" className="text-[#BAF7E9]">
                <FloatToCurrency>
                  {statistics.tusdInStabilityPool}
                </FloatToCurrency>
                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard
                title="Total Protocol Fees"
                className="text-[#BAF7E9]"
              >
                <FloatToCurrency>
                  {statistics.totalProtocolFees}
                </FloatToCurrency>
                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard title="Vaults Created" className="text-[#BAF7E9]">
                {statistics.totalVaultsCreated}
              </StatisticsCard>
              <StatisticsCard
                title="Avg Collateral Per Vault"
                className="text-[#BAF7E9]"
              >
                <FloatToCurrency>
                  {statistics.avgCollateralPerVault}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard
                title="Avg Debt Per Vault"
                className="text-[#BAF7E9]"
              >
                <FloatToCurrency>{statistics.avgDebtPerVault}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard
                title="Backing per taoUSD"
                className="text-[#BAF7E9]"
              >
                <FloatToCurrency>
                  {statistics.collateralBackingPerTusd}
                </FloatToCurrency>
              </StatisticsCard>
            </div>
            <div className="mt-4">
              <StatisticsCard
                title="Collaterals Statistics"
                className="text-[#BAF7E9]"
              >
                <CollateralStatistics
                  collateralData={statistics.collateralData}
                ></CollateralStatistics>
              </StatisticsCard>
            </div>
          </>
        )}
      </div>
    </NextIntlClientProvider>
  )
}
