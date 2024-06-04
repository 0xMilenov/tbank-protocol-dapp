"use client"

import React, { useState } from "react"
import { NextIntlClientProvider } from "next-intl"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CashbackPool from "@/components/interactions/cashback-pool"
import StabilityPool from "@/components/interactions/stability-pool"
import StakeWtao from "@/components/interactions/stake-wtao"

export default function StakingPage() {
  const [tab, setTab] = useState("stability_pool")

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center pb-10 pt-16 text-center text-sm">
        <Tabs value={tab}>
          <div className="mt-4 text-sm transition-all duration-200 ease-in-out">
            <TabsContent value="stability_pool" className="text-left">
              <StabilityPool setTab={setTab} />
            </TabsContent>
            <TabsContent value="cashbacks" className="text-left">
              <CashbackPool setTab={setTab} />
            </TabsContent>
            <TabsContent value="wtao" className="text-left">
              <StakeWtao setTab={setTab} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </NextIntlClientProvider>
  )
}
