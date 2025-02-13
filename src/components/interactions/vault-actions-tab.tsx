import { CreditCard, Wallet } from "lucide-react"

import useInternalChainId from "@/hooks/use-internal-chain-id"
import { VaultInfo } from "@/hooks/use-vault"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Separator } from "../ui/separator"
import StatisticsCard from "../ui/statistics-card"
import VaultBorrowRepay from "./vault-borrow-repay"
import VaultCollateral from "./vault-collateral"

export default function VaultActionsTab({ vault }: { vault: VaultInfo }) {
  return (
    <div>
      <div className="mt-4 flex flex-col items-start justify-center gap-4 text-sm sm:flex-row">
        <StatisticsCard
          className="w-full"
          title="Collateral"
          description="Stake $TAOUSD to protect the protocol via automated liquidations"
        >
          <VaultCollateral vault={vault} />
        </StatisticsCard>
        <StatisticsCard
          className="w-full"
          title="Borrow / Repay"
          description="Stake $TAOUSD to protect the protocol via automated liquidations and earn rewards in TBANK"
        >
          <VaultBorrowRepay vault={vault} />
        </StatisticsCard>
      </div>
    </div>
  )
}
