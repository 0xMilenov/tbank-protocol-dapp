"use client"

import { useFormatter } from "next-intl"
import { formatEther } from "viem"

type FormatBorrowRateProps = {
  children?: any | undefined
}

export default function FormatBorrowRate({ children }: FormatBorrowRateProps) {
  const format = useFormatter()

  if (children) {
    const ratePercent = children as bigint
    const rate = parseFloat(formatEther(ratePercent * BigInt(100))).toFixed(2)
    return <>{rate}%</>
  }

  return null
}
