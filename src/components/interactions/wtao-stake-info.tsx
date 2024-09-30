"use client"

import { useEffect } from "react"
import {
  useAccount,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi"

import { useMultiRewards } from "@/hooks/wtao/useMultiRewards"
import { useStakingContract } from "@/hooks/wtao/useStakingContract"
import { useStakingToken } from "@/hooks/wtao/useStakingToken"
import { useStakingTokenBalance } from "@/hooks/wtao/useStakingTokenBalance"
import { useTaoPrice } from "@/hooks/wtao/useTaoPrice"

import FloatToCurrency from "../ui/floatToPrettyNumber"
import GradientSeparator from "../ui/gradient-separator"
import GradientText from "../ui/gradient-text"
import Spinner from "../ui/spinner"
import StatisticsCard from "../ui/statistics-card"
import StyledButton from "../ui/styled-button"

export default function StakeInfo({ showStake = true, showPending = true }) {
  const { address } = useAccount()
  const multiRewards = useMultiRewards()
  const stakingToken = useStakingToken()
  const taoPrice = useTaoPrice()
  const {
    APR,
    TVL,
    balanceInUSD,
    balanceHuman,
    earnedHuman,
    earnedInUSD,
    earned,
    abi,
  } = useStakingContract(address, multiRewards, stakingToken, taoPrice)

  const {
    writeContract,
    data: hash,
    isPending,
    reset,
    error,
  } = useWriteContract()

  const result = useWaitForTransactionReceipt({
    hash: hash,
    confirmations: 1,
  })

  const handleClaim = async () => {
    if (!address) open()

    if (isPending || hash) return

    writeContract({
      abi,
      address: multiRewards,
      functionName: "getReward",
    })
  }

  useEffect(() => {
    if ((result && result.status === "success") || result.status === "error") {
      reset()
    }
  }, [result, reset])

  console.log(TVL, "TVL")

  return (
    <StatisticsCard className="w-full" title="Quick Stats">
      <div className="mt-4 pb-4 text-base">
        <div className="grid grid-cols-2 items-center gap-2 gap-y-4">
          <div>APR</div>
          <div className="text-xl font-semibold tracking-tight">
            <GradientText>
              <FloatToCurrency>{13.45}</FloatToCurrency>%
            </GradientText>
          </div>

          <div>TVL</div>
          <div>
            $<FloatToCurrency>{TVL}</FloatToCurrency>
            <div className="text-xs text-muted-foreground">
              <FloatToCurrency>{TVL / taoPrice}</FloatToCurrency> WTAO
            </div>
          </div>
        </div>
        <GradientSeparator className="my-4" />

        <div className="grid grid-cols-2 items-center gap-2">
          {showStake && (
            <>
              <div>Your stake</div>
              <div>
                <div>
                  <FloatToCurrency>{balanceInUSD}</FloatToCurrency>
                </div>
                <div className="text-xs text-muted-foreground">
                  <FloatToCurrency>{balanceHuman}</FloatToCurrency> WTAO
                </div>
              </div>
            </>
          )}

          {showPending && (
            <>
              <div>Your pending rewards</div>
              <div className="flex flex-wrap space-x-2">
                <div>
                  <div>
                    <FloatToCurrency>{earnedInUSD}</FloatToCurrency>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <FloatToCurrency>{earnedHuman}</FloatToCurrency> WTAO
                  </div>
                </div>
                <>
                  {earned && (
                    <div>
                      <StyledButton onClick={handleClaim}>
                        <div className="flex items-center justify-center space-x-2">
                          {isPending || hash ? <Spinner /> : null}
                          <div>Claim</div>
                        </div>
                      </StyledButton>
                    </div>
                  )}
                </>
              </div>
            </>
          )}
        </div>
      </div>
    </StatisticsCard>
  )
}
