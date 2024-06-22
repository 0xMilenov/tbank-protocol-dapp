"use client"

import { useEffect, useState } from "react"
import { erc20Abi } from "viem"
import {
  useAccount,
  useBalance,
  useReadContract,
  UseReadContractReturnType,
  useReadContracts,
} from "wagmi"

import { nativeWrappedTokens, stakingTokenByChainId } from "@/config/blockchain"

import useAbi from "./use-abi"
import useApiUrl from "./use-api-url"
import useInternalChainId from "./use-internal-chain-id"

export default function useCashBackPoolRealTime(
  customAddress: `0x${string}` = "0x"
) {
  const { address } = useAccount()
  const TBankStakingAbi = useAbi("TBANKStaking")
  const chainId = useInternalChainId()

  const results = useReadContracts({
    contracts: [
      {
        abi: TBankStakingAbi?.abi,
        address: TBankStakingAbi?.address,
        functionName: "stakes",
        args: [customAddress !== "0x" ? customAddress : address ?? "0x"],
        chainId: chainId,
      },
      {
        abi: TBankStakingAbi?.abi,
        address: TBankStakingAbi?.address,
        functionName: "getUnpaidStableCoinGain",
        args: [customAddress !== "0x" ? customAddress : address ?? "0x"],
        chainId: chainId,
      },
      {
        abi: TBankStakingAbi?.abi,
        address: TBankStakingAbi?.address,
        functionName: "balanceOf",
        args: [customAddress !== "0x" ? customAddress : address ?? "0x"],
        chainId: chainId,
      },
      {
        abi: TBankStakingAbi?.abi,
        address: TBankStakingAbi?.address,
        functionName: "rewardPerToken",
        args: [
          stakingTokenByChainId[
            chainId as number as keyof typeof stakingTokenByChainId
          ],
        ],
        chainId: chainId,
      },
      {
        abi: TBankStakingAbi?.abi,
        address: TBankStakingAbi?.address,
        functionName: "earned",
        args: [
          customAddress !== "0x" ? customAddress : address ?? "0x",
          stakingTokenByChainId[
            chainId as number as keyof typeof stakingTokenByChainId
          ],
        ],
        chainId: chainId,
      },
    ],
    query: {
      refetchInterval: 5000,
      refetchIntervalInBackground: true,
    },
  })

  let stake = results.data?.[0].result as bigint
  let rewards = results.data?.[1].result as bigint
  let totalRewards

  if (chainId === 1) {
    stake = results.data?.[2].result as bigint
    totalRewards = results.data?.[3].result as bigint
    rewards = results.data?.[4].result as bigint
  }

  return {
    stake,
    rewards,
    isLoading: results.isLoading,
    totalRewards,
  }
}
