import { parseEther } from "viem"
import { useReadContract, useReadContracts } from "wagmi"

import { multiRewardsABI } from "@/config/blockchain"

import { useMultiRewards } from "./useMultiRewards"
import { useWithdrawQueueLength } from "./useWithdrawQueueLength"

const useWithdrawQueueRequests = () => {
  const multiRewards = useMultiRewards()

  const queueLength = useWithdrawQueueLength()

  const requestCalls = Array.from({ length: queueLength }).map((_, index) => {
    const query = {
      abi: multiRewardsABI,
      address: multiRewards ?? "0x",
      functionName: "getWithdrawQueueAt",
      args: [index],
    }
    return query
  })

  const requests = useReadContracts({
    query: {
      refetchInterval: 5000,
      refetchIntervalInBackground: true,
    },
    // @ts-ignore
    contracts: requestCalls,
  })

  return (requests.data as any[]) ?? []
}

type QueueRequest = {
  id: bigint
  amount: bigint
  timestamp: bigint
  processed: boolean
  staker: `0x${string}`
}

export const useWithdrawQueue = () => {
  const requests = useWithdrawQueueRequests()

  // @ts-ignore
  const processedQueue = requests.map((request) => {
    if (request.result) return request.result as QueueRequest
    return {
      id: parseEther("0"),
      amount: parseEther("0"),
      timestamp: parseEther("0"),
      processed: false,
      staker: "0x",
    }
  })

  return processedQueue
}
