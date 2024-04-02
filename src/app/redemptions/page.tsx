"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ExternalLink, User, Vault } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"

import { shortAddress } from "@/lib/utils"
import usePrices from "@/hooks/use-prices"
import useRedeemableVaults, {
  RedeemableVault,
} from "@/hooks/use-redeemable-vaults"
import useYields from "@/hooks/use-yields"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import FloatToPrettyNumber from "@/components/ui/floatToPrettyNumber"
import RedeemVault from "@/components/ui/interactions/redeem-vault"
import PageTopNav from "@/components/ui/page-top-nav"
import ProgressBar from "@/components/ui/progress-bar"
import StatisticsCard from "@/components/ui/statistics-card"
import StyledButton from "@/components/ui/styled-button"
import TokenIcon from "@/components/ui/token-icon"

export default function Yields() {
  /*

  given prices?.TUSD, we need to render a price deviation percentage like so:
  if prices.TUSD == 0.98, we should render -2%

  */

  const { prices, isLoading: isLoadingPrices } = usePrices()

  const priceDeviation = prices?.TUSD ? prices.TUSD - 1 : 0
  const priceDeviationPercentage = priceDeviation * 100
  const priceDeviationInteger = parseInt(priceDeviationPercentage.toString())
  const color =
    priceDeviationInteger > -1
      ? "text-taolime"
      : priceDeviationInteger < -2
        ? "text-red"
        : "text-yellow"

  const isDisabled = color === ("text-taolime" || "text-yellow") ? true : false

  const { redeemableVaults, isLoading } = useRedeemableVaults()
  const [vault, setVault] = useState<RedeemableVault | undefined>(undefined)
  if (isLoading) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <ProgressBar />
      </div>
    )
  }

  return (
    <NextIntlClientProvider locale="en">
      <PageTopNav>Redeemable Vaults</PageTopNav>
      <div className="container items-center p-10 text-center text-sm">
        <div className="hidden lg:inline-flex">
          {!isLoading && redeemableVaults && redeemableVaults.length === 0 && (
            <div className="mt-8 text-center">
              No redeemable vaults found
              <br />
              Want to dig more?{" "}
              <div className="mt-4 flex flex-wrap items-center justify-between space-x-4">
                <StyledButton link="/vaults" className="mt-4">
                  Explore Vaults
                </StyledButton>
                <StyledButton link="/statistics" className="mt-4">
                  Go to Statistics
                </StyledButton>
              </div>
            </div>
          )}
        </div>
        <div className="mb-4 block">
          <StatisticsCard title="Redemptions Status">
            <div className="text-sm">
              {isDisabled ? (
                <div>Peg is tight, no redemptions available</div>
              ) : (
                <div>
                  Redeemable vaults found, you can redeem your collateral now
                </div>
              )}
            </div>
          </StatisticsCard>
        </div>
        <div className="grid grid-cols-4 content-center	bg-deepblue">
          {!isLoading && redeemableVaults && redeemableVaults.length > 0 && (
            <>
              <div className="rounded-tl-lg border-b border-l border-t bg-gray-800 p-3 font-semibold">
                Collateral
              </div>
              <div className="border-b border-t bg-gray-800 p-3 font-semibold">
                Vault
              </div>
              <div className="border-b border-t bg-gray-800 p-3 font-semibold">
                Owner
              </div>
              <div className="border-b border-t bg-gray-800 p-3 font-semibold">
                Redeemable Value
              </div>
            </>
          )}

          {!isLoading &&
            redeemableVaults &&
            redeemableVaults.map((redeemableItem, index) => {
              const isLast = index === redeemableVaults.length - 1

              const extraClassesLeft = isLast ? "rounded-bl-lg " : ""
              const extraClassesRight = isLast ? "rounded-br-lg " : ""
              const extraClassesBottom = isLast ? "border-b " : ""
              return (
                <React.Fragment key={index}>
                  <div
                    className={`flex items-center justify-center border-l p-3 ${extraClassesLeft} ${extraClassesBottom}`}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <TokenIcon
                        symbol={redeemableItem.collateralTokenSymbol}
                      />
                      <div>{redeemableItem.collateralTokenSymbol}</div>
                    </div>
                  </div>
                  <div
                    className={`flex items-center justify-center p-3 ${extraClassesBottom}`}
                  >
                    <Link
                      href={`/vault/${redeemableItem.address}`}
                      className="flex items-center justify-center space-x-2 transition-all duration-200 hover:text-lime-500"
                    >
                      <div>
                        <Vault></Vault>
                      </div>
                      <div>
                        <code>{shortAddress(redeemableItem.address)}</code>
                      </div>
                    </Link>
                  </div>
                  <div
                    className={`flex items-center justify-center p-3 ${extraClassesBottom}`}
                  >
                    <Link
                      href={`/vault/${redeemableItem.address}`}
                      className="flex items-center justify-center space-x-2 transition-all duration-200 hover:text-lime-500"
                    >
                      <div>
                        <User></User>
                      </div>
                      <div>
                        <code>{shortAddress(redeemableItem.owner)}</code>
                      </div>
                    </Link>
                  </div>
                  <div
                    className={`flex items-center justify-center p-3 ${extraClassesBottom} ${extraClassesRight} border-r`}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex flex-wrap justify-start space-x-1">
                        <div>
                          <FloatToPrettyNumber>
                            {redeemableItem.maxReedemableHuman}
                          </FloatToPrettyNumber>
                        </div>
                        <div>{redeemableItem.collateralTokenSymbol}</div>
                      </div>
                      <div>
                        <RedeemVault
                          vault={redeemableItem.address as `0x${string}`}
                          collateral={
                            redeemableItem.collateralToken as `0x${string}`
                          }
                          redeemableValue={redeemableItem.maxReedemable}
                        >
                          <StyledButton disabled={isDisabled}>
                            Redeem
                          </StyledButton>
                        </RedeemVault>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              )
            })}
        </div>
      </div>

      <div className="lg:hidden">
        {!isLoading && redeemableVaults && redeemableVaults.length === 0 && (
          <div className="mt-8 text-center">
            No redeemable vaults found
            <br />
            Want to dig more?{" "}
            <div className="mt-4 flex flex-wrap items-center justify-between space-x-4">
              <StyledButton link="/vaults" className="mt-4">
                Explore Vaults
              </StyledButton>
              <StyledButton link="/statistics" className="mt-4">
                Go to Statistics
              </StyledButton>
            </div>
          </div>
        )}
        {!isLoading &&
          redeemableVaults &&
          redeemableVaults.map((redeemableItem, index) => {
            const isLast = index === redeemableVaults.length - 1
            return (
              <div
                key={index}
                className="mb-10 rounded-lg bg-gradient-to-br from-lime-900/40 p-5"
              >
                <div className="mb-5 font-bold">
                  <div className="flex items-center justify-center space-x-1">
                    <div className={`flex items-center justify-center p-3`}>
                      <Link
                        href={`/vault/${redeemableItem.address}`}
                        className="flex items-center justify-center space-x-2 transition-all duration-200 hover:text-lime-500"
                      >
                        <div>
                          <User></User>
                        </div>
                        <div>
                          <code>{shortAddress(redeemableItem.owner)}</code>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div></div>
                <div className="mt-2 grid grid-cols-2">
                  <div className="font-bold">Collateral</div>
                  <div className="font-bold">Redeemable Value</div>
                  <div>
                    <div className="flex items-center justify-center space-x-2">
                      <TokenIcon
                        symbol={redeemableItem.collateralTokenSymbol}
                      />
                      <div>{redeemableItem.collateralTokenSymbol}</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-center space-x-1">
                      <div>
                        <FloatToPrettyNumber>
                          {redeemableItem.maxReedemableHuman}
                        </FloatToPrettyNumber>
                      </div>
                      <div>{redeemableItem.collateralTokenSymbol}</div>
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-start justify-center">
                  <div>
                    <RedeemVault
                      vault={redeemableItem.address as `0x${string}`}
                      redeemableValue={redeemableItem.maxReedemable}
                      collateral={
                        redeemableItem.collateralToken as `0x${string}`
                      }
                    >
                      <StyledButton>Redeem</StyledButton>
                    </RedeemVault>
                  </div>
                </div>
              </div>
            )
          })}
      </div>
    </NextIntlClientProvider>
  )
}
