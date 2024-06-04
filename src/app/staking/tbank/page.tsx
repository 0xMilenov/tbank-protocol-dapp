"use client"

import React, { useState } from "react"
import { NextIntlClientProvider } from "next-intl"

import CashbackPool from "@/components/interactions/cashback-pool"

export default function StakeTao() {
  const [tab, setTab] = useState("stability_pool")

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center pb-10 pt-16 text-center text-sm">
        <div className="mt-4 text-left text-sm transition-all duration-200 ease-in-out">
          <CashbackPool />
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
