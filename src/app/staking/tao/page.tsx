"use client"

import React, { useState } from "react"
import { NextIntlClientProvider } from "next-intl"

import StabilityPool from "@/components/interactions/stability-pool"

export default function StakeTao() {
  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center pb-10 pt-16 text-center text-sm">
        <div className="mt-4 text-left text-sm transition-all duration-200 ease-in-out">
          <StabilityPool />
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
