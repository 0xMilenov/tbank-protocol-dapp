"use client"

import React, { useState } from "react"
import Link from "next/link"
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
            <>
              <div className="absolute left-0 top-[5.75rem] flex w-full flex-col items-center justify-center gap-6 py-1 text-center">
                <div
                  className="flex items-center justify-center
					rounded-xl border-[0.5px] border-[#3FEAC1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
                >
                  <Link
                    href={"/staking/tao"}
                    className="rounded-lg p-2 text-[#BAF7E9] opacity-80"
                  >
                    Stake taoUSD
                  </Link>
                  <Link
                    href={"/staking/tbank"}
                    className="rounded-lg p-2 text-[#BAF7E9] opacity-80"
                  >
                    Stake TBANK
                  </Link>
                </div>
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-bold">Unsupported Network</h1>
                <p className="mt-4 text-lg">
                  Please switch to Ethereum Mainnet to stake WTAO
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
