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
                  <Link
                    href={"/staking/wtao"}
                    className="rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#BAF7E9] opacity-80"
                  >
                    Stake TAO
                  </Link>
                </div>
                <Link
                  href="https://trustedstake.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="overflow-hidden rounded-xl border-[0.5px] border-[#3FEAC1] border-opacity-20 bg-opacity-20 backdrop-blur-sm"
                >
                  <Image
                    src={TrustedStake}
                    alt="TrustedStake Platform"
                    width={1000}
                    height={600}
                    className="transition-opacity hover:opacity-90"
                  />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
