"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import redeemableVaults from "@/assets/redeemable.svg"
import { ExternalLink } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { erc20Abi, formatEther } from "viem"
import { useReadContract } from "wagmi"

import { multiRewardsByChainId } from "@/config/blockchain"
import rewardsAbiArbitrum from "@/lib/rewardsAbiArbitrum.json"
import rewardsAbi from "@/lib/rewardsApi.json"
import { shortAddress } from "@/lib/utils"
import useAbi from "@/hooks/use-abi"
import useCashBackPool from "@/hooks/use-cashback-pool"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import usePrices from "@/hooks/use-prices"
import useStatistics from "@/hooks/use-statistics"
import { useTaoPrice } from "@/hooks/use-tao-price"
import { useTBankPrice } from "@/hooks/use-tbank-price"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import GradientSeparator from "@/components/ui/gradient-separator"
import HealthFactor from "@/components/ui/health-factor"
import ProgressBar from "@/components/ui/progress-bar"
import Spinner from "@/components/ui/spinner"
import StatisticsCard from "@/components/ui/statistics-card"
import CollateralStatistics from "@/components/layout/collateral-statistics"
import RewardsHistory from "@/components/layout/rewards-history"

export default function Statistics() {
  const chainId = 1

  const { statistics, isLoading } = useStatistics(chainId)

  const mintableTokenAbi = useAbi("MintableToken")

  const { cashBackPoolOverview, isLoading: cashbackLoading } =
    useCashBackPool(chainId)
  const { prices, isLoading: pricesIsLoading } = usePrices()

  const taoPrice = useTaoPrice()
  const tBankPrice = useTBankPrice()

  const multirewardsAddress =
    multiRewardsByChainId[chainId as keyof typeof multiRewardsByChainId] ??
    multiRewardsByChainId[1]

  const { data: totalSupplyNew } = useReadContract({
    abi: rewardsAbi,
    address: `0x${multirewardsAddress.split("x")[1]}`,
    chainId: chainId,
    functionName: "totalSupply",
    query: {
      refetchIntervalInBackground: false,
    },
  })

  const [tvll, setTvl] = useState(0)
  const [stakedWtao, setStakedWtao] = useState(0)

  // const TVL = multirewards.getTVL()

  const lockedWETHLiquidity = 90000 - 66746

  // let TVL: number
  useEffect(() => {
    if (totalSupplyNew && statistics && cashBackPoolOverview && prices) {
      setTvl(
        //to fix in backend
        parseFloat(cashBackPoolOverview.totalTBANKStakedHuman) *
          Number(tBankPrice) +
          (parseFloat(totalSupplyNew.toString()) * taoPrice) / 1e9 +
          parseFloat(statistics.tvl) +
          lockedWETHLiquidity
      )
      setStakedWtao((parseFloat(totalSupplyNew.toString()) * taoPrice) / 1e9)
    }
  }, [taoPrice, statistics, prices, cashBackPoolOverview, totalSupplyNew])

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
      <div className="container items-center px-10 pb-10 pt-20 text-sm">
        <div className="absolute left-0 top-[5.75rem] flex w-full flex-col items-center justify-center gap-6 py-1 text-center">
          <div
            className="flex items-center justify-center
					rounded-xl border-[0.5px] border-[#4169E1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
          >
            {/* <Link
              href={"/statistics/ethereum"}
              className="rounded-lg p-2 text-[#4169E1] opacity-80"
            >
              Aggregated Stats
            </Link> */}
            <Link
              href={"/statistics/ethereum"}
              className="rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#4169E1] opacity-80"
            >
              Ethereum
            </Link>
            {/* <Link
              href={"/statistics/arbitrum"}
              className="rounded-lg p-2 text-[#4169E1] opacity-80"
            >
              Arbitrum
            </Link> */}
          </div>
        </div>
        {statistics && (
          <>
            <div className="grid auto-rows-max grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4	">
              <StatisticsCard title="Total TVL" className="text-[#4169E1]">
                <FloatToCurrency>{tvll || 723839}</FloatToCurrency>
                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard title="Staked wTAO" className="text-[#4169E1]">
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
              <StatisticsCard title="Staked taoUSD" className="text-[#4169E1]">
                <FloatToCurrency>
                  {statistics.tusdInStabilityPool}
                </FloatToCurrency>
                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard
                title="Total Protocol Fees"
                className="text-[#4169E1]"
              >
                <FloatToCurrency>
                  {statistics.totalProtocolFees}
                </FloatToCurrency>

                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard title="Vaults Created" className="text-[#4169E1]">
                {statistics.totalVaultsCreated}
              </StatisticsCard>
              <StatisticsCard
                title="Avg Collateral Per Vault"
                className="text-[#4169E1]"
              >
                <FloatToCurrency>
                  {statistics.avgCollateralPerVault}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard
                title="Avg Debt Per Vault"
                className="text-[#4169E1]"
              >
                <FloatToCurrency>{statistics.avgDebtPerVault}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard
                title="Backing per taoUSD"
                className="text-[#4169E1]"
              >
                <FloatToCurrency>
                  {statistics.collateralBackingPerTusd}
                </FloatToCurrency>
              </StatisticsCard>
            </div>
            {/* <div className="mt-4">
              <StatisticsCard
                title="Collaterals Statistics"
                className="text-[#4169E1]"
              >
                <CollateralStatistics
                  collateralData={statistics.collateralData}
                ></CollateralStatistics>
              </StatisticsCard>
            </div> */}
            <StatisticsCard title="Rewards History" className="mt-8 w-full">
              <RewardsHistory />
            </StatisticsCard>
          </>
        )}
      </div>
    </NextIntlClientProvider>
  )
}
