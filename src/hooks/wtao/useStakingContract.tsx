import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { erc20Abi, formatUnits } from "viem"
import {
  useAccount,
  useChainId,
  useReadContract,
  useReadContracts,
} from "wagmi"

import {
  AllowedChainIds,
  multiRewardsABI,
  stakingTokenByChainId,
} from "@/config/blockchain"

import { useMultiRewards } from "./useMultiRewards"
import { useStakingToken } from "./useStakingToken"
import { useTaoPrice } from "./useTaoPrice"

interface ResultData {
  result: [string, bigint, bigint, bigint, bigint, bigint]
  status: string
}

interface Response {
  data: ResultData[]
  status: string
}

export const useStakingContract = (address: `0x${string}` | undefined) => {
  const multiRewards = useMultiRewards()
  const stakingToken = useStakingToken()
  const taoPrice = useTaoPrice()

  const result = useReadContracts({
    query: {
      refetchInterval: 10000,
      refetchIntervalInBackground: true,
    },
    contracts: [
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "balanceOf",
        args: [address ?? "0x"],
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "availableToWithdraw",
        args: [address ?? "0x"],
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "earned",
        args: [address ?? "0x", stakingToken ?? "0x"],
      },
      {
        abi: erc20Abi,
        address: stakingToken ?? "0x",
        functionName: "decimals",
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "totalSupply",
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "rewardData",
        args: [stakingToken ?? "0x"],
      },
      {
        abi: erc20Abi,
        address: stakingToken ?? "0x",
        functionName: "allowance",
        args: [address ?? "0x", multiRewards ?? "0x"],
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "getStakerWithdrawRequests",
        args: [address ?? "0x"],
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "requestWithdrawTotal",
        args: [address ?? "0x"],
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "availableToInvestTotal",
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "owner",
      },
      {
        abi: multiRewardsABI,
        address: multiRewards ?? "0x",
        functionName: "strategist",
      },
    ],
  })
  console.log(result.data?.[5], "tvachka")

  // Assuming `result` is the object you provided
  const periodFinish = result.data as any

  const periodFinishNumber1 = periodFinish?.[5].result?.[2] as any

  // Convert the BigInt to a number (if necessary)
  const periodFinishNumber2 = Number(periodFinishNumber1)

  // Create a new Date object
  const periodFinishDate = new Date(periodFinishNumber2 * 1000) // Multiply by 1000 to convert seconds to milliseconds

  // Format the date to a human-readable string
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }
  const formattedDate = periodFinishDate.toLocaleDateString(undefined, options)

  // Log the formatted date
  console.log(formattedDate)

  const decimals = result.data?.[3].result ?? 18
  const totalSupply = result.data?.[4].result ?? 0
  const totalSupplyHuman = parseFloat(
    formatUnits((totalSupply as bigint) ?? 0, (decimals as number) ?? 18)
  )
  const rewardData = result.data?.[5].result

  // @ts-ignore
  const rewardRate = rewardData?.[3] ?? 0
  // @ts-ignore
  const rewardDistributor = rewardData?.[0] ?? "0x"

  const balance = (result.data?.[0].result ?? 0) as bigint
  const requestWithdrawTotal = (result.data?.[8].result ?? 0) as bigint

  const netRequestableAmount = balance - requestWithdrawTotal

  const balanceHuman = formatUnits(balance, (decimals as number) ?? 18)

  const earnedHuman = formatUnits(
    (result.data?.[2].result as bigint) ?? 0,
    (decimals as number) ?? 18
  )

  const balanceInUSD = parseFloat(balanceHuman) * taoPrice

  const APR = useMemo(() => {
    if (!rewardRate || !totalSupply || !taoPrice) return 0

    const rewardPerSecond = parseFloat(formatUnits(rewardRate, decimals))
    const annualizedReward = rewardPerSecond * 60 * 60 * 24 * 365

    return ((annualizedReward * taoPrice) / (totalSupplyHuman * taoPrice)) * 100
  }, [rewardRate, totalSupplyHuman, totalSupply, taoPrice, decimals])

  const allowance = result.data?.[6].result ?? 0
  console.log(totalSupplyHuman, "totalSupplyHuman")
  console.log(taoPrice, "taoPrice")
  const TVL = totalSupplyHuman * taoPrice
  const earnedInUSD = parseFloat(earnedHuman) * taoPrice

  const availableToInvest = (result.data?.[9].result as bigint) ?? 0
  const availableToInvestHuman = formatUnits(availableToInvest, decimals)
  const availableToInvestUSD = parseFloat(availableToInvestHuman) * taoPrice

  return {
    multiRewards,
    balance: balance,
    balanceHuman: balanceHuman,
    balanceInUSD,
    availableToWithdraw: result.data?.[1].result as bigint,
    availableToWithdrawHuman: formatUnits(
      (result.data?.[1].result as bigint) ?? 0,
      decimals as number
    ),
    availableToInvest,
    availableToInvestHuman,
    availableToInvestUSD,
    earned: result.data?.[2].result,
    earnedHuman,
    earnedInUSD,
    allowance,
    APR,
    TVL,
    abi: multiRewardsABI,
    refetch: result.refetch,
    stakerWithdrawRequests: result.data?.[7].result as any[],
    requestWithdrawTotal: result.data?.[8].result,
    netRequestableAmount,
    netRequestableAmountHuman: formatUnits(netRequestableAmount, decimals),
    rewardDistributor,
    rewardRate,
    owner: result.data?.[10].result as `0x${string}`,
    strategist: result.data?.[11].result as `0x${string}`,
    taoPrice,
    formattedDate,
    periodFinishDate,
  }
}
