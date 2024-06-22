"use client"

import React, { useState } from "react"
import { NextIntlClientProvider } from "next-intl"

import useInternalChainId from "@/hooks/use-internal-chain-id"
import StakeWtao from "@/components/interactions/stake-wtao"

export default function StakeTao() {
  const [tab, setTab] = useState("stability_pool")

  const chainId = useInternalChainId()

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center pb-10 pt-16 text-center text-sm ">
        <div className="mt-4 text-left text-sm transition-all duration-200 ease-in-out">
          {chainId === 1 ? (
            <StakeWtao />
          ) : (
            <div className="text-center">
              <h1 className="text-2xl font-bold">Unsupported Network</h1>
              <p className="mt-4 text-lg">
                Please switch to Ethereum Mainnet to stake WTAO
              </p>
            </div>
          )}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
