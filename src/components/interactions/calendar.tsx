"use client"

import Calendar from "react-calendar"
import { useAccount } from "wagmi"

import { useStakingContract } from "@/hooks/wtao/useStakingContract"

import StatisticsCard from "../ui/statistics-card"

import "../../styles/Calendar.css"

import { useTaoPrice } from "@/hooks/use-tao-price"
import { useMultiRewards } from "@/hooks/wtao/useMultiRewards"
import { useStakingToken } from "@/hooks/wtao/useStakingToken"

function isValidDate(date: unknown): date is Date {
  return date instanceof Date && !isNaN(date.getTime())
}

export default function CalendarComponent() {
  const { address } = useAccount()
  const multiRewards = useMultiRewards()
  const stakingToken = useStakingToken()
  const taoPrice = useTaoPrice()
  const { formattedDate, periodFinishDate } = useStakingContract(
    address,
    multiRewards,
    stakingToken,
    taoPrice
  )
  const millisecondsInADay = 24 * 60 * 60 * 1000
  const nextDateHardcoded = new Date("2025-05-24")

  const getEpoch = (date: Date) => {
    const startingDate = new Date("2024-16-19")
    const daysBetween =
      (date.getTime() - startingDate.getTime()) / millisecondsInADay
    const epoch = Math.ceil(daysBetween / 10)
    return epoch
  }
  let newPeriodFinishDate = new Date(
    periodFinishDate.getTime() + millisecondsInADay * 7
  )

  return (
    <StatisticsCard
      className="w-full text-black"
      title="Calendar"
      description=""
    >
      <p className="flex flex-col items-start gap-1 py-2 text-sm text-muted-foreground">
        <span> - Rewards are distributed every ~20 days</span>
        <span>
          - Withdrawals are subject to a withdraw queue (usually 2-3 days)
        </span>
        <span className="text-royalblue">
          - Next rewards distribution for epoch 36{" "}
          {getEpoch(nextDateHardcoded) + 5 || ""}:{" "}
          {new Date(nextDateHardcoded).toDateString() || ""}
        </span>
      </p>
      {typeof window !== "undefined" &&
        isValidDate(new Date(nextDateHardcoded)) && (
          <Calendar
            value={nextDateHardcoded || new Date()}
            className="text-base md:text-lg"
          />
        )}
    </StatisticsCard>
  )
}
