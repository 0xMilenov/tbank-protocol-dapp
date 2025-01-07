import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import WtaoNew from "@/assets/icons/wtao-new.svg"
import { formatEther, formatUnits, parseEther, parseUnits } from "viem"
import { useAccount, useReadContract, useWriteContract } from "wagmi"

import useAbi from "@/hooks/use-abi"
import useCashBackPool from "@/hooks/use-cashback-pool"
import useCashBackPoolRealTime from "@/hooks/use-cashback-pool-realtime"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStabilityPool from "@/hooks/use-stability-pool"
import useStabilityPoolRealTime from "@/hooks/use-stability-pool-realtime"
import useStatistics from "@/hooks/use-statistics"
import { useTBankPrice } from "@/hooks/use-tbank-price"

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

const TBANK_STAKING_ADDRESS = "0xAc9a52Dfe26Cf3b8Bca4CcFb328000E19A586B69"
const TBANK_STAKING_ABI = [
  {
    inputs: [],
    name: "totalSupply",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
] as const

export default function CashbackPool() {
  const tbankStakingAbi = useAbi("TBANKStaking")

  const { data: hash, writeContract, isPending } = useWriteContract()

  const data = useCashBackPool()
  const statistics = useStatistics()
  const { isLoading, stake, rewards, totalRewards } = useCashBackPoolRealTime()
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)

  const chainId = useInternalChainId()

  const TBANK_STAKING_ADDRESS =
    chainId === 1 || chainId === undefined
      ? "0xAc9a52Dfe26Cf3b8Bca4CcFb328000E19A586B69"
      : chainId === 42161
        ? "0xfce658b6e7B93F9c8281bbFd93394fBfd04A1402"
        : "0xAc9a52Dfe26Cf3b8Bca4CcFb328000E19A586B69"

  const TBANK_STAKING_ABI = [
    {
      inputs: [],
      name: "totalSupply",
      outputs: [
        {
          internalType: "uint256",
          name: "",
          type: "uint256",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
  ] as const

  const tBankPrice = useTBankPrice()

  const { data: totalStaked } = useReadContract({
    address: TBANK_STAKING_ADDRESS as `0x${string}`,
    abi: TBANK_STAKING_ABI,
    functionName: "totalSupply",
    chainId: chainId,
  })

  // console.log(totalStaked, "totalStaked")
  // console.log(tbankStakingAbi.address, "address")

  // console.log(chainId, "chainId")
  // console.log(data.cashBackPoolOverview, "data")

  return (
    <div className="flex w-full flex-col items-center justify-center md:flex-row md:items-start md:space-x-2 lg:space-x-4">
      <div className="absolute left-0 top-[5.75rem] flex w-full flex-col items-center justify-center gap-6 py-1 text-center">
        <div
          className="flex items-center justify-center
					rounded-xl border-[0.5px] border-[#3FEAC1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
        >
          <Link
            href={"/staking/tao"}
            className="rounded-lg p-2 text-[#BAF7E9] opacity-80"
          >
            Stake taoUSD
          </Link>
          <Link
            href={"/staking/tbank"}
            className="rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#BAF7E9] opacity-80"
          >
            Stake TBANK
          </Link>
          <Link
            href={"/staking/wtao"}
            className="rounded-lg p-2 text-[#BAF7E9] opacity-80"
          >
            Stake WTAO
          </Link>
        </div>
      </div>
      <div className="flex w-full flex-col items-center md:w-1/2">
        <CashbackPoolStake className="mt-0 w-full text-sm" />
      </div>
      <div className="flex w-full flex-col items-center md:w-1/2">
        <StatisticsCard title="" className="mt-4 w-full pb-4 md:mt-0">
          <div className="flex w-full flex-row items-center justify-between py-1">
            <div className="flex flex-col items-start">
              <div className="text-xl text-[#BAF7E9]">Statistics</div>
              <div className="text-pretty text-xs text-[#BAF7E9] opacity-60">
                Track your stats in easiest way
              </div>
            </div>

            <div className="flex flex-col items-start justify-between text-lg text-[#BAF7E9] md:text-xl">
              <div className="text-sm opacity-60">Est. APR</div>
              <div>{chainId ? (chainId === 1 ? "7.62" : "7.13") : "0.00"}%</div>
            </div>
          </div>
        </StatisticsCard>
        <StatisticsCard title="" className="w-full text-[#BAF7E9]">
          <div className="flex flex-wrap items-center justify-between space-x-4 pt-4 text-base">
            <div>Total TBANK Staked</div>
            <div className="flex space-x-4">
              <div>
                $
                {totalStaked && tBankPrice ? (
                  <FloatToPrettyNumber>
                    {(
                      Number(formatEther(BigInt(totalStaked.toString()))) *
                      tBankPrice
                    ).toString()}
                  </FloatToPrettyNumber>
                ) : (
                  <FloatToPrettyNumber>35308</FloatToPrettyNumber>
                )}
              </div>
              <div>
                <TokenIcon symbol="TBANK" />
              </div>
            </div>
          </div>
          {chainId !== 1 && (
            <>
              <GradientSeparator className="mt-4" />

              <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base">
                {chainId === 1 ? (
                  <div>WTAO Rewards Paid</div>
                ) : (
                  <div>taoUSD Rewards Paid</div>
                )}
                <div className="flex space-x-4">
                  {chainId === 1 ? (
                    <div>
                      {
                        <FloatToPrettyNumber>
                          {formatUnits(totalRewards ?? BigInt(0), 9)}
                        </FloatToPrettyNumber>
                      }
                    </div>
                  ) : (
                    <div>
                      {!statistics?.isLoading ? (
                        <FloatToPrettyNumber>
                          {statistics?.statistics?.totalProtocolFees}
                        </FloatToPrettyNumber>
                      ) : (
                        <div className="animate-pulse">Loading...</div>
                      )}
                    </div>
                  )}
                  <div>
                    <TokenIcon symbol="taoUSD" />
                  </div>
                </div>
              </div>
            </>
          )}
          <GradientSeparator className="mt-4" />
          <div className="mt-4 flex flex-wrap items-center justify-between space-x-4 text-base font-semibold">
            Your Position
          </div>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 text-base">
            <div className="flex flex gap-1">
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
            <div className="flex gap-1">
              <div className="text-muted-foreground">
                {chainId === 1 ? "WTAO" : "taoUSD"} Rewards:{" "}
              </div>
              <div>
                {chainId === 1
                  ? formatUnits(rewards ?? BigInt(0), 9)
                  : formatUnits(rewards ?? BigInt(0), 18)}
              </div>
              <div>
                {chainId === 1 ? (
                  <Image
                    src={WtaoNew}
                    alt="vault"
                    width={25}
                    height={25}
                    className="invert"
                  />
                ) : (
                  <TokenIcon symbol="taoUSD" />
                )}
              </div>
            </div>
            <div className="mb-3 flex text-sm">
              <div className="flex pt-2 text-sm">
                <StyledButton
                  isLoading={isPending === true}
                  className="flex flex-1"
                  disabled={txHash !== undefined || rewards === BigInt(0)}
                  onClick={() => {
                    if (tbankStakingAbi.abi && tbankStakingAbi.address) {
                      if (chainId === 1) {
                        writeContract({
                          abi: tbankStakingAbi.abi,
                          address: tbankStakingAbi.address,
                          chainId: chainId,
                          functionName: "getReward",
                          args: [],
                        })
                      } else {
                        writeContract({
                          abi: tbankStakingAbi.abi,
                          address: tbankStakingAbi.address,
                          chainId: chainId,
                          functionName: "redeemReward",
                          args: [rewards],
                        })
                      }
                    }
                  }}
                >
                  <div className="flex items-center space-x-2 font-semibold">
                    <div>
                      {chainId === 1 ? (
                        <Image
                          src={WtaoNew}
                          alt="vault"
                          width={20}
                          height={20}
                        />
                      ) : (
                        <TokenIcon symbol="taoUSD" invert={true} />
                      )}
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
