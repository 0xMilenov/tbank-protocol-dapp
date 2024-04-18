import { CreditCard, Wallet } from "lucide-react"

import useInternalChainId from "@/hooks/use-internal-chain-id"
import { VaultInfo } from "@/hooks/use-vault"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Separator } from "../ui/separator"
import VaultBorrowRepay from "./vault-borrow-repay"
import VaultCollateral from "./vault-collateral"

export default function VaultActionsTab({ vault }: { vault: VaultInfo }) {
  return (
    <Tabs defaultValue="collateral">
      <TabsList className="bg-gradient-to-br from-lime-900/40">
        <TabsTrigger
          value="collateral"
          className="data-[state=active]:bg-taolime data-[state=active]:text-deepblue"
        >
          <div className="flex items-center space-x-2">
            <Wallet />
            <div>Collateral</div>
          </div>
        </TabsTrigger>
        <TabsTrigger
          value="borrow_repay"
          className="data-[state=active]:bg-taolime data-[state=active]:text-deepblue"
        >
          <div className="flex items-center space-x-2">
            <CreditCard />
            <div>Borrow/Repay</div>
          </div>
        </TabsTrigger>
      </TabsList>
      <div className="mt-4 text-sm">
        <Separator className="mb-4 bg-gradient-to-l from-transparent to-lime-500 opacity-30" />

        <TabsContent value="collateral">
          <VaultCollateral vault={vault} />
        </TabsContent>
        <TabsContent value="borrow_repay">
          <VaultBorrowRepay vault={vault} />
        </TabsContent>
      </div>
    </Tabs>
  )
}
