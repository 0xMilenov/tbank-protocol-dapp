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

const TBANK_STAKING_ABI = [
  {
    inputs: [{ internalType: "address", name: "account", type: "address" }],
    name: "stakes",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "account", type: "address" }],
    name: "getUnpaidStableCoinGain",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "token", type: "address" }],
    name: "rewardPerToken",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "account", type: "address" },
      { internalType: "address", name: "token", type: "address" },
    ],
    name: "earned",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

export default function useCashBackPoolRealTime(
  customAddress: `0x${string}` = "0x"
) {
  const { address } = useAccount()
  const chainId = useInternalChainId()

  const STAKING_CONTRACT_ADDRESS =
    chainId === 1 || chainId === undefined
      ? "0xAc9a52Dfe26Cf3b8Bca4CcFb328000E19A586B69"
      : chainId === 945
        ? "0x6a023fd7bd14EF797b33bf95e5f9991f3cDe51B9"
        : "0xAc9a52Dfe26Cf3b8Bca4CcFb328000E19A586B69"

  const results = useReadContracts({
    contracts: [
      {
        abi: TBANK_STAKING_ABI,
        address: STAKING_CONTRACT_ADDRESS,
        functionName: "stakes",
        args: [customAddress !== "0x" ? customAddress : (address ?? "0x")],
        chainId: chainId,
      },
      {
        abi: TBANK_STAKING_ABI,
        address: STAKING_CONTRACT_ADDRESS,
        functionName: "getUnpaidStableCoinGain",
        args: [customAddress !== "0x" ? customAddress : (address ?? "0x")],
        chainId: chainId,
      },
      {
        abi: TBANK_STAKING_ABI,
        address: STAKING_CONTRACT_ADDRESS,
        functionName: "balanceOf",
        args: [customAddress !== "0x" ? customAddress : (address ?? "0x")],
        chainId: chainId,
      },
      {
        abi: TBANK_STAKING_ABI,
        address: STAKING_CONTRACT_ADDRESS,
        functionName: "rewardPerToken",
        args: [
          stakingTokenByChainId[
            chainId as number as keyof typeof stakingTokenByChainId
          ] as `0x${string}`,
        ],
        chainId: chainId,
      },
      {
        abi: TBANK_STAKING_ABI,
        address: STAKING_CONTRACT_ADDRESS,
        functionName: "earned",
        args: [
          customAddress !== "0x" ? customAddress : (address ?? "0x"),
          stakingTokenByChainId[
            chainId as number as keyof typeof stakingTokenByChainId
          ] as `0x${string}`,
        ],
        chainId: chainId,
      },
    ],
    query: {
      refetchInterval: 5000,
      refetchIntervalInBackground: true,
    },
  })

  console.log(results.data, "results")

  let stake = results.data?.[0].result as bigint
  let rewards = results.data?.[1].result as bigint
  let totalRewards

  if (chainId === 1) {
    stake = results.data?.[2].result as bigint
    totalRewards = results.data?.[3].result as bigint
    rewards = results.data?.[4].result as bigint
  }

  if (chainId === 945) {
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
