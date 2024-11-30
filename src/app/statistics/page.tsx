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
import useStatistics, { Statistics as StatsType } from "@/hooks/use-statistics"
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
  const { statistics: ethStats, isLoading } = useStatistics(1)
  const { statistics: arbiStats, isLoading: isLoading2 } = useStatistics(42161)

  const [statistics, setStatistics] = useState<StatsType>()

  const mintableTokenAbi = useAbi("MintableToken")

  const chainId = useInternalChainId()

  const {
    cashBackPoolOverview: cashBackPoolOverviewETH,
    isLoading: cashbackLoading,
  } = useCashBackPool(1)
  const {
    cashBackPoolOverview: cashBackPoolOverviewARBI,
    isLoading: cashbackLoading2,
  } = useCashBackPool(42161)
  const { prices, isLoading: pricesIsLoading } = usePrices()

  const taoPrice = useTaoPrice()
  const tBankPrice = useTBankPrice()

  const multirewardsAddress =
    multiRewardsByChainId[chainId as keyof typeof multiRewardsByChainId] ??
    multiRewardsByChainId[1]

  const { data: totalSupplyEth } = useReadContract({
    abi: rewardsAbi,
    address: `0x${multiRewardsByChainId[1].split("x")[1]}`,
    chainId: 1,
    functionName: "totalSupply",
    query: {
      refetchIntervalInBackground: false,
    },
  })
  const { data: totalSupplyArbi } = useReadContract({
    abi: rewardsAbiArbitrum,
    address: `0x${multiRewardsByChainId[42161].split("x")[1]}`,
    chainId: 42161,
    functionName: "totalSupply",
    query: {
      refetchIntervalInBackground: false,
    },
  })

  const [tvll, setTvl] = useState(0)
  const [stakedWtao, setStakedWtao] = useState(0)

  // const TVL = multirewards.getTVL()

  // let TVL: number
  const sumStrings = (a: string, b: string) => {
    return (parseFloat(a) + parseFloat(b)).toString()
  }

  useEffect(() => {
    if (ethStats && arbiStats) {
      setStatistics({
        tvl: sumStrings(ethStats.tvl, arbiStats.tvl),
        circulatingTUSD: sumStrings(
          ethStats.circulatingTUSD,
          arbiStats.circulatingTUSD
        ),
        tusdInStabilityPool: sumStrings(
          ethStats.tusdInStabilityPool,
          arbiStats.tusdInStabilityPool
        ),
        TBANKinCashbackPool: sumStrings(
          ethStats.TBANKinCashbackPool,
          arbiStats.TBANKinCashbackPool
        ),
        totalProtocolFees: ethStats.totalProtocolFees,
        totalWTAORewards: ethStats.totalWTAORewards,
        totalVaultsCreated:
          ethStats.totalVaultsCreated + arbiStats.totalVaultsCreated,
        avgCollateralPerVault: (
          (parseFloat(ethStats.avgCollateralPerVault) +
            parseFloat(arbiStats.avgCollateralPerVault)) /
          2
        ).toString(),
        avgDebtPerVault: (
          (parseFloat(ethStats.avgDebtPerVault) +
            parseFloat(arbiStats.avgDebtPerVault)) /
          2
        ).toString(),
        collateralBackingPerTusd: sumStrings(
          ethStats.collateralBackingPerTusd,
          arbiStats.collateralBackingPerTusd
        ),
        maxDebtPerHour: sumStrings(
          ethStats.maxDebtPerHour,
          arbiStats.maxDebtPerHour
        ),
        tusdLeftToBorrowInCurrentHour: sumStrings(
          ethStats.tusdLeftToBorrowInCurrentHour,
          arbiStats.tusdLeftToBorrowInCurrentHour
        ),
        tusdHardCap: sumStrings(ethStats.tusdHardCap, arbiStats.tusdHardCap),
        currentDebtCeilingPercentage: sumStrings(
          ethStats.currentDebtCeilingPercentage,
          arbiStats.currentDebtCeilingPercentage
        ),
        healthFactor: {
          min: ethStats.healthFactor.min + arbiStats.healthFactor.min,
          max: ethStats.healthFactor.max + arbiStats.healthFactor.max,
          avg: ethStats.healthFactor.avg + arbiStats.healthFactor.avg,
          redemptionLimit: sumStrings(
            ethStats.healthFactor.redemptionLimit,
            arbiStats.healthFactor.redemptionLimit
          ),
        },
        vaultsUnderHealthFactorLimit:
          ethStats.vaultsUnderHealthFactorLimit.concat(
            arbiStats.vaultsUnderHealthFactorLimit
          ),
        collateralData: ethStats.collateralData.concat(
          arbiStats.collateralData
        ),
      })
    }
  }, [ethStats, arbiStats])

  useEffect(() => {
    if (
      totalSupplyEth &&
      totalSupplyArbi &&
      ethStats &&
      arbiStats &&
      cashBackPoolOverviewARBI &&
      cashBackPoolOverviewETH &&
      prices
    ) {
      setTvl(
        //to fix in backend
        parseFloat(cashBackPoolOverviewARBI.totalTBANKStakedHuman) *
          Number(tBankPrice) +
          parseFloat(cashBackPoolOverviewETH.totalTBANKStakedHuman) *
            Number(tBankPrice) +
          (parseFloat(totalSupplyEth.toString()) * taoPrice) / 1e9 +
          parseFloat(ethStats.tvl) +
          (parseFloat(totalSupplyArbi.toString()) * taoPrice) / 1e18 +
          parseFloat(arbiStats.tvl)
      )
      setStakedWtao(
        (parseFloat(totalSupplyEth.toString()) * taoPrice) / 1e9 +
          (parseFloat(totalSupplyArbi.toString()) * taoPrice) / 1e18
      )
    }
  }, [
    taoPrice,
    ethStats,
    arbiStats,
    prices,
    cashBackPoolOverviewETH,
    cashBackPoolOverviewARBI,
    totalSupplyEth,
  ])

  if (isLoading || isLoading2) {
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
					rounded-xl border-[0.5px] border-[#3FEAC1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
          >
            <Link
              href={"/statistics/"}
              className="rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#BAF7E9] opacity-80"
            >
              Aggregated Stats
            </Link>
            <Link
              href={"/statistics/ethereum"}
              className="rounded-lg p-2 text-[#BAF7E9] opacity-80"
            >
              Ethereum
            </Link>
            <Link
              href={"/statistics/arbitrum"}
              className="rounded-lg p-2 text-[#BAF7E9] opacity-80"
            >
              Arbitrum
            </Link>
          </div>
        </div>
        {statistics && (
          <>
            <div className="grid auto-rows-max grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4	">
              <StatisticsCard title="Total TVL" className="text-[#BAF7E9]">
                <FloatToCurrency>{tvll || 4145839}</FloatToCurrency>
                <div className="pb-4" />
              </StatisticsCard>
              <StatisticsCard title="Staked wTAO" className="text-[#BAF7E9]">
                <div className="flex flex-col items-start ">
                  <FloatToCurrency>{stakedWtao}</FloatToCurrency>
                  {totalSupplyEth && totalSupplyArbi ? (
                    <span className="text-sm opacity-70">
                      {(
                        parseFloat(totalSupplyEth.toString()) / 1e9 +
                        parseFloat(totalSupplyArbi.toString()) / 1e18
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
            {/* <div className="mt-4">
              <StatisticsCard
                title="Collaterals Statistics"
                className="text-[#BAF7E9]"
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
