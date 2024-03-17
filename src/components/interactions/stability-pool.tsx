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
      <StatisticsCard title="Statistics">
        <div className="flex flex-wrap items-center justify-between space-x-4">
          <div className="font-semibold">Est. APR</div>
          <div>
            <Apr>{data.stabilityPoolOverview?.APR}</Apr>
          </div>
        </div>
        <GradientSeparator className="mt-4" />
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
          <div>taoUSD Staked</div>
          <div className="flex space-x-4">
            <div>
              <FloatToPrettyNumber>
                {data.stabilityPoolOverview?.totalTusdStakedHuman}
              </FloatToPrettyNumber>
            </div>
            <div>
              <TokenIcon symbol="taoUSD" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
          <div>Total TBANK Rewards</div>
          <div className="flex space-x-4">
            <div>
              <FloatToPrettyNumber>
                {data.stabilityPoolOverview?.totalTBANKRewardsHuman}
              </FloatToPrettyNumber>
            </div>
            <div>
              <TokenIcon symbol="TBANK" />
            </div>
          </div>
        </div>
        <GradientSeparator className="mt-4" />
        <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base font-semibold">
          Position
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between text-base md:space-x-4">
          <div className="flex space-x-2">
            <div className="text-muted-foreground">Staked taoUSD:</div>
            <div>
              <FloatToPrettyNumber>
                {formatEther(stake ?? BigInt(0))}
              </FloatToPrettyNumber>
            </div>
            <div>
              <TokenIcon symbol="taoUSD" />
            </div>
          </div>
          <div className="flex space-x-2">
            <div className="text-muted-foreground">Rewards:</div>
            <div>
              <FloatToPrettyNumber>
                {formatEther(rewards ?? BigInt(0))}
              </FloatToPrettyNumber>
            </div>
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
              <div className="flex items-center space-x-2">
                <div>
                  <TokenIcon symbol="TBANK" invert={true} />
                </div>
                <div>Harvest</div>
              </div>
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
