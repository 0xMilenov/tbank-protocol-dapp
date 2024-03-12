"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Coins,
  CreditCard,
  ExternalLink,
  User,
  Vault,
  Wallet,
} from "lucide-react"
import { NextIntlClientProvider } from "next-intl"

import { shortAddress } from "@/lib/utils"
import useRedeemableVaults, {
  RedeemableVault,
} from "@/hooks/use-redeemable-vaults"
import useYields from "@/hooks/use-yields"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import FloatToPrettyNumber from "@/components/ui/floatToPrettyNumber"
import GradientSeparator from "@/components/ui/gradient-separator"
import PageTopNav from "@/components/ui/page-top-nav"
import ProgressBar from "@/components/ui/progress-bar"
import { Separator } from "@/components/ui/separator"
import StatisticsCard from "@/components/ui/statistics-card"
import StyledButton from "@/components/ui/styled-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TokenIcon from "@/components/ui/token-icon"
import CashbackPool from "@/components/interactions/cashback-pool"
import StabilityPool from "@/components/interactions/stability-pool"

export default function StakingPage() {
  return (
    <NextIntlClientProvider locale="en">
      <PageTopNav>Staking</PageTopNav>
      <div className="container items-center p-10 text-center text-sm">
        <Tabs defaultValue="stability_pool">
          <TabsList className="bg-gradient-to-br from-lime-900/40">
            <TabsTrigger
              value="stability_pool"
              className="data-[state=active]:bg-lime-800"
            >
              <div className="flex items-center space-x-2">
                <Coins />
                <div className="hidden sm:flex">
                  Stability Pool (TUSD Staking)
                </div>
                <div className="sm:hidden">TUSD Staking</div>
              </div>
            </TabsTrigger>
            <TabsTrigger
              value="cashbacks"
              className="data-[state=active]:bg-lime-800"
            >
              <div className="flex items-center space-x-2">
                <CreditCard />
                <div className="hidden sm:flex">
                  Cashback Pool (TBANK Staking)
                </div>
                <div className="sm:hidden">TBANK Staking</div>
              </div>
            </TabsTrigger>
          </TabsList>
          <div className="mt-4 text-sm transition-all duration-200 ease-in-out">
            <GradientSeparator />
            <TabsContent value="stability_pool" className="text-left">
              <StabilityPool />
            </TabsContent>
            <TabsContent value="cashbacks" className="text-left">
              <CashbackPool />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </NextIntlClientProvider>
  )
}
