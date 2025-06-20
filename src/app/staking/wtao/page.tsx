"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import TrustedStake from "@/assets/trustedstake.png"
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
					rounded-xl border-[0.5px] border-[#4169E1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
                >
                  {/* <Link
                    href={"/staking/tao"}
                    className="rounded-lg p-2 text-[#4169E1] opacity-80"
                  >
                    Stake taoUSD
                  </Link> */}
                  {/* <Link
                    href={"/staking/tbank"}
                    className="rounded-lg p-2 text-[#4169E1] opacity-80"
                  >
                    Stake TBANK
                  </Link> */}
                  <Link
                    href={"/staking/wtao"}
                    className="rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#4169E1] opacity-80"
                  >
                    Stake WTAO
                  </Link>
                  <a
                    href="https://app.trustedstake.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg p-2 text-[#4169E1] opacity-80"
                  >
                    Stake TAO
                  </a>
                </div>
                <div className="rounded-xl border-[0.5px] border-[#4169E1] border-opacity-20 bg-opacity-20 p-8 backdrop-blur-sm">
                  <h2 className="text-xl font-semibold text-[#4169E1]">
                    Coming Soon
                  </h2>
                  <p className="mt-2 text-[#4169E1] opacity-80">
                    TAO staking will be available shortly
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
