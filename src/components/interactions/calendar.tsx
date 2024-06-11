import Calendar from "react-calendar"
import { useAccount } from "wagmi"

import { useStakingContract } from "@/hooks/wtao/useStakingContract"

import StatisticsCard from "../ui/statistics-card"

import "../../styles/Calendar.css"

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
      <Calendar value={periodFinishDate} />
    </StatisticsCard>
  )
}
