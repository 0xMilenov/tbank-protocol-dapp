import { useEffect, useMemo, useState } from "react"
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

import { useStakingToken } from "./useStakingToken"

export const useTokenBalance = (
  token: `0x${string}` | undefined,
  address: `0x${string}` | undefined
) => {
  const result = useReadContracts({
    contracts: [
      {
        abi: erc20Abi,
        address: token ?? "0x",
        functionName: "balanceOf",
        args: [address ?? "0x"],
      },
      {
        abi: erc20Abi,
        address: token ?? "0x",
        functionName: "decimals",
      },
    ],
  })

  if (result.data && result.data.length === 2) {
    const balance = result.data[0].result
    const decimals = result.data[1].result
    const human = formatUnits(balance ?? BigInt(0), decimals ?? 18)
    return {
      token,
      human,
      balance,
      decimals,
    }
  }

  return undefined
}
