"use client"

import React from "react"
import { ExternalLink } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { formatEther } from "viem"

import useCashBackPool from "@/hooks/use-cashback-pool"
import useYields from "@/hooks/use-yields"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import PageTopNav from "@/components/ui/page-top-nav"
import ProgressBar from "@/components/ui/progress-bar"
import StyledButton from "@/components/ui/styled-button"

export default function Yields() {
  const { yields, isLoading } = useYields()

  const { cashBackPoolOverview, isLoading: isLoadingCashBackPool } =
    useCashBackPool()

  if (isLoading) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <ProgressBar />
      </div>
    )
  }

  const filteredYields = yields.filter(
    (yieldItem) => yieldItem.name !== "ApeBond"
  )

  return (
    <NextIntlClientProvider locale="en">
      <PageTopNav>Yield opportunities</PageTopNav>
      <div className="container items-center p-10 text-center text-sm">
        <div className="hidden lg:block">
          <div className="grid grid-cols-5">
            <div className="rounded-tl-lg border-b border-l border-t bg-gray-800 p-3 font-semibold">
              Where
            </div>
            <div className="border-b border-t bg-gray-800 p-3 font-semibold">
              Pool
            </div>
            <div className="border-b border-t bg-gray-800 p-3 font-semibold">
              Deposit Token
            </div>
            <div className="border-b border-t bg-gray-800 p-3 font-semibold">
              Rewards
            </div>
            <div className="rounded-tr-lg border-b border-r border-t bg-gray-800 p-3 font-semibold">
              TVL
            </div>

            {!isLoading &&
              filteredYields.map((yieldItem, index) => {
                const isLast = index === filteredYields.length - 1

                const extraClassesLeft = isLast ? "rounded-bl-lg " : ""
                const extraClassesRight = isLast ? "rounded-br-lg " : ""
                const extraClassesBottom = isLast ? "border-b " : ""
                return (
                  <React.Fragment key={index}>
                    <div
                      className={`border-l p-3 ${extraClassesLeft} ${extraClassesBottom}`}
                    >
                      <div className="flex items-center justify-center">
                        <a
                          href={yieldItem.url}
                          title=""
                          className="text-lime-500 transition-all duration-200 hover:text-lime-700"
                        >
                          <ExternalLink />
                        </a>
                        <div className="flex-1">{yieldItem.name}</div>
                      </div>
                    </div>
                    <div className={`p-3 ${extraClassesBottom}`}>
                      {yieldItem.pool}
                    </div>
                    <div className={`p-3 ${extraClassesBottom}`}>
                      {yieldItem.depositToken}
                    </div>
                    <div className={`p-3 ${extraClassesBottom}`}>
                      {yieldItem.pool !== "Cashback Pool" && (
                        <span
                          className={`from-royalblue via-royalblue/80 to-royalblue/60 inline-block bg-gradient-to-r bg-clip-text font-bold text-transparent`}
                        >
                          {yieldItem.apr}%
                        </span>
                      )}
                      {yieldItem.pool === "Cashback Pool" && (
                        <div className="from-royalblue via-royalblue/80 to-royalblue/60 inline-block bg-gradient-to-r bg-clip-text font-bold text-transparent">
                          <FloatToCurrency>
                            {formatEther(
                              BigInt(
                                cashBackPoolOverview?.totalTusdRewardsBN ?? "0"
                              )
                            )}
                          </FloatToCurrency>
                        </div>
                      )}
                    </div>
                    <div
                      className={`border-r p-3 ${extraClassesRight} ${extraClassesBottom}`}
                    >
                      <FloatToCurrency>{yieldItem.tvl}</FloatToCurrency>
                    </div>
                  </React.Fragment>
                )
              })}
          </div>
        </div>

        <div className="lg:hidden">
          {!isLoading &&
            filteredYields.map((yieldItem, index) => {
              const isLast = index === filteredYields.length - 1
              return (
                <div
                  key={index}
                  className="from-royalblue/40 mb-10 rounded-lg bg-gradient-to-br p-5"
                >
                  <div className="mb-5 font-bold">
                    <div className="flex items-center justify-center space-x-1">
                      <a
                        href={yieldItem.url}
                        title=""
                        className="text-lime-500 transition-all duration-200 hover:text-lime-700"
                      >
                        <ExternalLink />
                      </a>
                      <div className="">{yieldItem.name}</div>
                    </div>
                  </div>
                  <div>{yieldItem.depositToken}</div>
                  <div className="mt-2 grid grid-cols-2">
                    <div className="font-bold">Rewards</div>
                    <div className="font-bold">TVL</div>
                    <div>
                      {yieldItem.pool !== "Cashback Pool" && (
                        <span
                          className={`from-royalblue via-royalblue/80 to-royalblue/60 inline-block bg-gradient-to-r bg-clip-text font-bold text-transparent`}
                        >
                          {yieldItem.apr}%
                        </span>
                      )}
                      {yieldItem.pool === "Cashback Pool" && (
                        <div className="from-royalblue via-royalblue/80 to-royalblue/60 inline-block bg-gradient-to-r bg-clip-text font-bold text-transparent">
                          <FloatToCurrency>
                            {formatEther(
                              BigInt(
                                cashBackPoolOverview?.totalTusdRewardsBN ?? "0"
                              )
                            )}
                          </FloatToCurrency>
                        </div>
                      )}
                    </div>
                    <div>
                      <FloatToCurrency>{yieldItem.tvl}</FloatToCurrency>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>

        <div className="mt-10 text-center">
          <StyledButton link="/swap">Buy taoUSD</StyledButton>

          <div className="mt-10 text-left text-xs">
            <div className="font-semibold">DISCLAIMER</div>
            <div className="mt-5">
              Users participating in farming should be aware that our service
              relies on external providers. Any issues related to the
              performance, security, or availability of the third-party solution
              are subject to the terms and conditions of the service provider.
              3A shall not be held liable for any direct or indirect financial
              losses incurred by users in connection with their use of
              third-party solutions for yield generation.
            </div>
          </div>
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
