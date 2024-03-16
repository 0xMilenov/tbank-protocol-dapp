import { useEffect, useState } from "react"
import { formatEther } from "viem"
import { useAccount, useWriteContract } from "wagmi"

import useAbi from "@/hooks/use-abi"
import useCashBackPool from "@/hooks/use-cashback-pool"
import useCashBackPoolRealTime from "@/hooks/use-cashback-pool-realtime"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStabilityPool from "@/hooks/use-stability-pool"
import useStabilityPoolRealTime from "@/hooks/use-stability-pool-realtime"

import Apr from "../ui/apr"
import FloatToPrettyNumber from "../ui/floatToPrettyNumber"
import GradientSeparator from "../ui/gradient-separator"
import CashbackClaim from "../ui/interactions/cashback-claim"
import TransactionDialog from "../ui/interactions/transaction-dialog"
import StatisticsCard from "../ui/statistics-card"
import StyledButton from "../ui/styled-button"
import TokenIcon from "../ui/token-icon"
import CashbackPoolStake from "./cashback-pool-stake"
import StabilityPoolStake from "./stability-pool-stake"

export default function CashbackPool() {
  const data = useCashBackPool()
  const { isLoading, stake, rewards } = useCashBackPoolRealTime()

  return (
    <div className="flex flex-wrap-reverse items-end justify-between md:space-x-2 lg:space-x-4">
      <StatisticsCard title="Stake / Unstake" className="mt-4 sm:mt-0">
        <CashbackPoolStake className="mt-0 text-sm" />
      </StatisticsCard>
      <StatisticsCard title="TBANK Stake Statistics">
        <div className="flex flex-wrap items-center justify-between space-x-4 text-base">
          <div>TBANK Staked</div>
          <div className="flex space-x-4">
            <FloatToPrettyNumber>
              {data.cashBackPoolOverview?.totalTBANKStakedHuman}
            </FloatToPrettyNumber>
            <div>
              <TokenIcon symbol="TBANK" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
          <div>taoUSD Rewards Paid</div>
          <div className="flex space-x-4">
            <FloatToPrettyNumber>
              {data.cashBackPoolOverview?.totalTusdRewardsHuman}
            </FloatToPrettyNumber>
            <div>
              <TokenIcon symbol="taoUSD" />
            </div>
          </div>
        </div>
        <GradientSeparator className="mt-4" />
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base font-semibold">
          Your Stake
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between text-base md:space-x-4">
          <div className="flex space-x-4">
            <div>{formatEther(stake ?? BigInt(0))}</div>
            <div>
              <TokenIcon symbol="TBANK" />
            </div>
          </div>
          <div className="flex space-x-4">
            <div>{formatEther(rewards ?? BigInt(0))}</div>
            <div>
              <TokenIcon symbol="taoUSD" />
            </div>
          </div>
          <div className="flex space-x-4 text-sm">
            <CashbackClaim>
              <StyledButton disabled={rewards == BigInt(0)}>Claim</StyledButton>
            </CashbackClaim>
          </div>
        </div>
      </StatisticsCard>
    </div>
  )
}
