import { useReadContract } from "wagmi"

import { multiRewardsABI } from "@/config/wtaoConfig"

import { useMultiRewards } from "./useMultiRewards"

export const useWithdrawQueueLength = () => {
  const multiRewards = useMultiRewards()

  const length = useReadContract({
    abi: multiRewardsABI,
    address: multiRewards ?? "0x",
    functionName: "getWithdrawQueueLength",
  })

  if (!length.data) return 0
  return parseInt((length.data as bigint).toString())
}
