import { useEffect, useState } from "react"
import { formatEther } from "viem"
import { useAccount, useWriteContract } from "wagmi"

import useAbi from "@/hooks/use-abi"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStabilityPool from "@/hooks/use-stability-pool"
import useStabilityPoolRealTime from "@/hooks/use-stability-pool-realtime"

import Apr from "../ui/apr"
import FloatToPrettyNumber from "../ui/floatToPrettyNumber"
import GradientSeparator from "../ui/gradient-separator"
import TransactionDialog from "../ui/interactions/transaction-dialog"
import StatisticsCard from "../ui/statistics-card"
import StyledButton from "../ui/styled-button"
import TokenIcon from "../ui/token-icon"
import StabilityPoolStake from "./stability-pool-stake"

export default function StabilityPool() {
  const data = useStabilityPool()
  const { isLoading, stake, rewards } = useStabilityPoolRealTime()
  const { data: hash, writeContract, isPending } = useWriteContract()
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)
  const stabilityPoolAbi = useAbi("StabilityPool")
  const { address } = useAccount()
  const chainId = useInternalChainId()
  useEffect(() => {
    if (hash !== undefined) {
      setTxHash(hash)
    }
  }, [hash])

  return (
    <div className="flex flex-wrap-reverse items-end justify-between md:space-x-2 lg:space-x-4">
      <StatisticsCard title="Stake / Unstake" className="mt-4 sm:mt-0">
        <StabilityPoolStake className="mt-0 text-sm" />
      </StatisticsCard>
      <StatisticsCard title="Stability Pool Staking Statistics">
        <div className="flex flex-wrap items-center justify-between space-x-4">
          <div>APR</div>
          <div>
            <Apr>{data.stabilityPoolOverview?.APR}</Apr>
          </div>
        </div>
        <GradientSeparator className="mt-4" />
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
          <div>TUSD Staked</div>
          <div className="flex space-x-4">
            <FloatToPrettyNumber>
              {data.stabilityPoolOverview?.totalTusdStakedHuman}
            </FloatToPrettyNumber>
            <div>
              <TokenIcon symbol="TUSD" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
          <div>Total TBANK Rewards</div>
          <div className="flex space-x-4">
            <FloatToPrettyNumber>
              {data.stabilityPoolOverview?.totalTBANKRewardsHuman}
            </FloatToPrettyNumber>
            <div>
              <TokenIcon symbol="TBANK" />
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
              <TokenIcon symbol="TUSD" />
            </div>
          </div>
          <div className="flex space-x-4">
            <div>{formatEther(rewards ?? BigInt(0))}</div>
            <div>
              <TokenIcon symbol="TBANK" />
            </div>
          </div>
          <div className="flex space-x-4 text-sm">
            <StyledButton
              isLoading={isPending === true}
              className="flex flex-1"
              disabled={txHash !== undefined || rewards === BigInt(0)}
              onClick={() => {
                if (stabilityPoolAbi.abi && stabilityPoolAbi.address) {
                  writeContract({
                    abi: stabilityPoolAbi.abi,
                    address: stabilityPoolAbi.address,
                    chainId: chainId,
                    functionName: "redeemReward",
                  })
                }
              }}
            >
              Claim
            </StyledButton>

            {txHash && (
              <TransactionDialog
                open={true}
                hash={txHash}
                onOpenChange={() => {
                  setTxHash(undefined)
                }}
              />
            )}
          </div>
        </div>
      </StatisticsCard>
    </div>
  )
}
