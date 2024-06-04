import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { erc20Abi } from "viem"
import { useAccount, useChainId, useReadContract } from "wagmi"

import {
  AllowedChainIds,
  multiRewardsABI,
  stakingTokenByChainId,
} from "@/config/blockchain"

import { useStakingToken } from "./useStakingToken"
import { useTokenBalance } from "./useTokenBalance"

export const useStakingTokenBalance = () => {
  const { address } = useAccount()

  const stakingToken = useStakingToken()

  const result = useTokenBalance(stakingToken, address)

  return result
}
