"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import taobankIcon from "@/assets/icons/taobank-white.svg"
import taousdIcon from "@/assets/icons/taousd-white.svg"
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
import StakeWtao from "@/components/interactions/stake-wtao"

export default function StakingPage() {
  const [tab, setTab] = useState("stability_pool")

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center pb-10 pt-16 text-center text-sm">
        <Tabs value={tab}>
          {/* <TabsList className="space-x-4 bg-transparent">
            <TabsTrigger
              value="stability_pool"
              className="rounded-full font-bold data-[state=active]:bg-taolime data-[state=active]:text-deepblue"
            >
              <div className="flex items-center space-x-2 hover:cursor-pointer">
                <Image src={taousdIcon} alt="" />
                <div className="hidden sm:flex">Stake taoUSD</div>
                <div className="sm:hidden">Stake taoUSD</div>
              </div>
            </TabsTrigger>
            <TabsTrigger
              value="cashbacks"
              className="rounded-full font-bold data-[state=active]:bg-taolime data-[state=active]:text-deepblue"
            >
              <div className="flex items-center space-x-2 hover:cursor-pointer">
                <Image src={taobankIcon} alt="" />
                <div className="hidden sm:flex">Stake TBANK</div>
                <div className="sm:hidden">Stake TBANK</div>
              </div>
            </TabsTrigger>
          </TabsList> */}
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
