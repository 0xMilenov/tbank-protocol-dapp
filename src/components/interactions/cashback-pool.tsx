import { useEffect, useState } from "react"
import { formatEther } from "viem"
import { useAccount, useWriteContract } from "wagmi"

import useAbi from "@/hooks/use-abi"
import useCashBackPool from "@/hooks/use-cashback-pool"
import useCashBackPoolRealTime from "@/hooks/use-cashback-pool-realtime"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStabilityPool from "@/hooks/use-stability-pool"
import useStabilityPoolRealTime from "@/hooks/use-stability-pool-realtime"
import useStatistics from "@/hooks/use-statistics"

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

export default function CashbackPool({
  setTab,
}: {
  setTab: (tab: string) => void
}) {
  const tbankStakingAbi = useAbi("TBANKStaking")

  const { data: hash, writeContract, isPending } = useWriteContract()

  const data = useCashBackPool()
  const statistics = useStatistics()
  const { isLoading, stake, rewards } = useCashBackPoolRealTime()
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)

  const chainId = useInternalChainId()

  return (
    <div className="flex w-full flex-row items-start justify-center md:space-x-2 lg:space-x-4">
      <div className="absolute left-0 top-[5.75rem]  z-50 flex w-full flex-col items-center justify-center gap-6 py-1 text-center">
        <div
          className="flex items-center justify-center
					rounded-xl border-[0.5px] border-[#3FEAC1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
        >
          <button
            className="z-50 rounded-lg p-2 text-[#BAF7E9] opacity-80"
            onClick={() => setTab("stability_pool")}
          >
            Stake taoUSD
          </button>
          <button
            className="z-50 rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#BAF7E9] opacity-80"
            onClick={() => setTab("cashbacks")}
          >
            Stake TBANK
          </button>
          <button
            className="z-50 rounded-lg p-2 text-[#BAF7E9] opacity-80"
            onClick={() => {
              //open new tab with link
              window.open("https://staking.taobank.ai/", "_blank")
            }}
          >
            Stake WTAO
          </button>
        </div>
      </div>
      <div className="flex w-1/2 flex-col items-center">
        <CashbackPoolStake className="mt-0 w-full text-sm" />
      </div>
      <div className="flex w-1/2 flex-col items-center">
        <StatisticsCard title="" className="w-full pb-4">
          {/* <div className="flex flex-wrap items-center justify-between space-x-4">
          <div className="font-semibold">Est. APR</div>
          <div>
            <Apr>{data.cashBackPoolOverview?.APR}</Apr>
          </div>
        </div>
        <div className="mt-4 text-pretty text-xs text-muted-foreground">
          * <span className="text-taolime">APR</span> is a projection based on
          the protocol fees generated
          <br /> and distributed to the stakers since inception.
        </div> */}
          <div className="flex w-full flex-row items-center justify-between py-1">
            <div className="flex flex-col items-start">
              <div className="text-xl text-[#BAF7E9]">Statistics</div>
              <div className="text-pretty text-xs text-[#BAF7E9] opacity-60">
                Track your stats in easiest way
              </div>
            </div>

            <div className="flex flex-col items-start justify-between text-[#BAF7E9]">
              <div className="text-sm opacity-60">Est. APR</div>
              <div>{data.cashBackPoolOverview?.APR}%</div>
            </div>
          </div>
        </StatisticsCard>
        <StatisticsCard title="" className="w-full text-[#BAF7E9]">
          <div className="flex flex-wrap items-center justify-between space-x-4 pt-4 text-base">
            <div>TBANK Staked</div>
            <div className="flex space-x-4">
              <div>
                <FloatToPrettyNumber>
                  {data.cashBackPoolOverview?.totalTBANKStakedHuman}
                </FloatToPrettyNumber>
              </div>
              <div>
                <TokenIcon symbol="TBANK" />
              </div>
            </div>
          </div>
          <GradientSeparator className="mt-4" />

          <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
            <div>taoUSD Rewards Paid</div>
            <div className="flex space-x-4">
              <div>
                {!statistics?.isLoading ? (
                  <FloatToPrettyNumber>
                    {statistics?.statistics?.totalProtocolFees}
                  </FloatToPrettyNumber>
                ) : (
                  <div className="animate-pulse">Loading...</div>
                )}
              </div>
              <div>
                <TokenIcon symbol="taoUSD" />
              </div>
            </div>
          </div>
          <GradientSeparator className="mt-4" />
          <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base font-semibold">
            Position
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between text-base md:space-x-4">
            <div className="flex space-x-2">
              <div className="text-muted-foreground">Staked TBANK:</div>
              <div>
                <FloatToPrettyNumber>
                  {formatEther(stake ?? BigInt(0))}
                </FloatToPrettyNumber>
              </div>
              <div>
                <TokenIcon symbol="TBANK" />
              </div>
            </div>
            <div className="flex space-x-2">
              <div className="text-muted-foreground">taoUSD Rewards:</div>
              <div>
                <FloatToPrettyNumber>
                  {formatEther(rewards ?? BigInt(0))}
                </FloatToPrettyNumber>
              </div>
              <div>
                <TokenIcon symbol="taoUSD" />
              </div>
            </div>
            <div className="text-s4 mb-3 flex space-x-4">
              <div className="flex space-x-4 text-sm">
                <StyledButton
                  isLoading={isPending === true}
                  className="flex flex-1"
                  disabled={txHash !== undefined || rewards === BigInt(0)}
                  onClick={() => {
                    if (tbankStakingAbi.abi && tbankStakingAbi.address) {
                      writeContract({
                        abi: tbankStakingAbi.abi,
                        address: tbankStakingAbi.address,
                        chainId: chainId,
                        functionName: "redeemReward",
                        args: [rewards],
                      })
                    }
                  }}
                >
                  <div className="flex items-center space-x-2 font-semibold">
                    <div>
                      <TokenIcon symbol="taoUSD" invert={true} />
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
          </div>
        </StatisticsCard>
      </div>
    </div>
  )
}
