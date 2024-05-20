"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import redeemableVaults from "@/assets/redeemable.svg"
import { ExternalLink } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { erc20Abi, formatEther } from "viem"
import { useReadContract } from "wagmi"

import { shortAddress } from "@/lib/utils"
import useAbi from "@/hooks/use-abi"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStatistics from "@/hooks/use-statistics"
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
              <StatisticsCard
                title="Circulating taoUSD"
                className="text-[#BAF7E9]"
              >
                <FloatToCurrency>
                  {formatEther(totalSupply.data ?? BigInt(0))}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="TVL" className="text-[#BAF7E9]">
                <FloatToCurrency>{statistics.tvl}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Staked taoUSD" className="text-[#BAF7E9]">
                <FloatToCurrency>
                  {statistics.tusdInStabilityPool}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard
                title="Total Protocol Fees"
                className="text-[#BAF7E9]"
              >
                <FloatToCurrency>
                  {statistics.totalProtocolFees}
                </FloatToCurrency>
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
