"use client"

import React from "react"
import Calendar from "react-calendar"
import { useAccount } from "wagmi"

import { useStakingContract } from "@/hooks/wtao/useStakingContract"

import StatisticsCard from "../ui/statistics-card"

import "../../styles/Calendar.css"

function isValidDate(date: unknown): date is Date {
  return date instanceof Date && !isNaN(date.getTime())
}

export default function CalendarComponent() {
  const { address } = useAccount()
  const { formattedDate, periodFinishDate } = useStakingContract(address)

  return (
    <StatisticsCard
      className="w-full text-black"
      title="Calendar"
      description=""
    >
      <p className="flex flex-col items-start gap-1 py-2 text-sm text-muted-foreground">
        <span> - Rewards are distributed every ~10 days</span>
        <span>
          - Withdrawals are subject to a withdraw queue (usually 2-3 days)
        </span>
        <span className="text-taolime">
          - Next rewards distribution: {formattedDate}
        </span>
      </p>
      {typeof window !== "undefined" &&
        isValidDate(new Date(periodFinishDate)) && (
          <Calendar
            value={periodFinishDate || new Date()}
            className="text-base md:text-lg"
          />
        )}
    </StatisticsCard>
  )
}
