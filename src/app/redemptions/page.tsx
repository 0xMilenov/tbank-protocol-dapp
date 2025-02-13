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

  const isDisabled = false // color === ("text-taolime" || "text-yellow") ? true : false

  const { redeemableVaults, isLoading } = useRedeemableVaults()

  const [vault, setVault] = useState<RedeemableVault | undefined>(undefined)
  if (isLoading) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <ProgressBar />
      </div>
    )
  }

  const vaultsArray = Array.isArray(redeemableVaults) ? redeemableVaults : []

  return (
    <NextIntlClientProvider locale="en">
      {/* Statistics Card - shown on both mobile and desktop */}
      <div className="container p-4 lg:p-10">
        <div className="mb-4">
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

        {/* Desktop Version */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-4 content-center bg-deepblue">
            {!isLoading && vaultsArray.length > 0 && (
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
              vaultsArray.map((redeemableItem, index) => {
                const isLast = index === vaultsArray.length - 1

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

          {!isLoading && vaultsArray.length === 0 && (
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

        {/* Mobile Version */}
        <div className="block lg:hidden">
          {!isLoading && vaultsArray.length === 0 && (
            <div className="mt-8 text-center">
              No redeemable vaults found
              <br />
              Want to dig more?{" "}
              <div className="mt-4 flex flex-col items-center space-y-4">
                <StyledButton link="/vaults">Explore Vaults</StyledButton>
                <StyledButton link="/statistics">Go to Statistics</StyledButton>
              </div>
            </div>
          )}
          {!isLoading &&
            vaultsArray.map((redeemableItem, index) => (
              <div
                key={index}
                className="mx-4 mb-4 rounded-lg bg-gray-800/40 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TokenIcon symbol={redeemableItem.collateralTokenSymbol} />
                    <span>{redeemableItem.collateralTokenSymbol}</span>
                  </div>
                  <Link
                    href={`/vault/${redeemableItem.address}`}
                    className="flex items-center space-x-2 rounded-lg bg-gray-700/50 px-3 py-2 text-sm transition-colors hover:text-lime-500"
                  >
                    <Vault className="h-4 w-4" />
                    <code>{shortAddress(redeemableItem.address)}</code>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Owner</span>
                    <Link
                      href={`/vault/${redeemableItem.address}`}
                      className="flex items-center space-x-2 transition-colors hover:text-lime-500"
                    >
                      <User className="h-4 w-4" />
                      <code>{shortAddress(redeemableItem.owner)}</code>
                    </Link>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Redeemable Value</span>
                    <div className="flex items-center space-x-2">
                      <FloatToPrettyNumber>
                        {redeemableItem.maxReedemableHuman}
                      </FloatToPrettyNumber>
                      <span>{redeemableItem.collateralTokenSymbol}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <RedeemVault
                    vault={redeemableItem.address as `0x${string}`}
                    redeemableValue={redeemableItem.maxReedemable}
                    collateral={redeemableItem.collateralToken as `0x${string}`}
                  >
                    <StyledButton disabled={isDisabled} className="w-full">
                      Redeem
                    </StyledButton>
                  </RedeemVault>
                </div>
              </div>
            ))}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
