"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import redeemableVaults from "@/assets/redeemable.svg"
import { ExternalLink } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"

import { shortAddress } from "@/lib/utils"
import useStatistics from "@/hooks/use-statistics"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import GradientSeparator from "@/components/ui/gradient-separator"
import HealthFactor from "@/components/ui/health-factor"
import ProgressBar from "@/components/ui/progress-bar"
import StatisticsCard from "@/components/ui/statistics-card"
import CollateralStatistics from "@/components/layout/collateral-statistics"

export default function Statistics() {
  const { statistics, isLoading } = useStatistics()

  if (isLoading) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <ProgressBar />
      </div>
    )
  }

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center p-10 text-sm">
        {statistics && (
          <>
            <div className="grid auto-rows-max grid-cols-2 gap-4 lg:grid-cols-4	">
              <StatisticsCard title="taoUSD in Circulation">
                <FloatToCurrency>
                  {statistics.circulatingtaoUSD}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Total Value Locked">
                <FloatToCurrency>{statistics.tvl}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Stability Pool (staked)">
                <FloatToCurrency>
                  {statistics.tusdInStabilityPool}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Total Protocol Fees">
                <FloatToCurrency>
                  {statistics.totalProtocolFees}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Vaults Created">
                {statistics.totalVaultsCreated}
              </StatisticsCard>
              <StatisticsCard title="Avg Collateral Per Vault">
                <FloatToCurrency>
                  {statistics.avgCollateralPerVault}
                </FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Avg Debt Per Vault">
                <FloatToCurrency>{statistics.avgDebtPerVault}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Tot. Collateral Value Per 1 taoUSD">
                <FloatToCurrency>
                  {statistics.collateralBackingPerTusd}
                </FloatToCurrency>
              </StatisticsCard>
            </div>
            <div className="mt-4 grid auto-rows-max gap-4 md:grid-cols-2">
              <div>
                <div className="grid auto-rows-max gap-4 md:grid-cols-2">
                  <StatisticsCard title="Max taoUSD/H Borrow">
                    <FloatToCurrency>
                      {statistics.maxDebtPerHour}
                    </FloatToCurrency>
                  </StatisticsCard>
                  <StatisticsCard title="Total taoUSD/H Left To Borrow">
                    <FloatToCurrency>
                      {statistics.tusdLeftToBorrowInCurrentHour}
                    </FloatToCurrency>
                  </StatisticsCard>
                </div>
                <div className="mt-4">
                  <StatisticsCard title="taoUSD Hardcap">
                    <FloatToCurrency>{statistics.tusdHardCap}</FloatToCurrency>

                    <div className="mt-4">
                      <div className="text-sm">Max Amount</div>
                      <div className="flex items-center space-x-4">
                        <div className="flex-0">
                          {statistics.currentDebtCeilingPercentage}%
                        </div>
                        <div className="flex-1 items-center">
                          <div className="relative h-4 w-full rounded-full bg-lime-900/20">
                            <div
                              className="absolute h-4 rounded-full bg-lime-900/70"
                              style={{
                                width: `${statistics.currentDebtCeilingPercentage}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </StatisticsCard>
                </div>
              </div>
              <div>
                <StatisticsCard>
                  <div className="grid grid-cols-3 text-sm">
                    <div>
                      <div>Min. HF</div>
                      <div>
                        <HealthFactor
                          value={statistics.healthFactor.min}
                          threshold={parseFloat(
                            statistics.healthFactor.redemptionLimit
                          )}
                        />
                      </div>
                    </div>
                    <div>
                      <div>Avg. HF</div>
                      <div>
                        <HealthFactor
                          value={statistics.healthFactor.avg}
                          threshold={parseFloat(
                            statistics.healthFactor.redemptionLimit
                          )}
                        />
                      </div>
                    </div>
                    <div>
                      <div>Max. HF</div>
                      <div>
                        <HealthFactor
                          value={statistics.healthFactor.max}
                          threshold={parseFloat(
                            statistics.healthFactor.redemptionLimit
                          )}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center space-x-4">
                      <Image src={redeemableVaults} alt="Redeemable Vaults" />
                      <span className="text-sm text-lime-500">{`Redeemable Vaults < ${statistics.healthFactor.redemptionLimit} HF`}</span>
                    </div>

                    <div className="mt-2 max-h-[200px] overflow-y-scroll">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="font-semibold">Vault</div>
                        <div className="font-semibold">Health Factor</div>
                        <div className="col-span-2">
                          <GradientSeparator />
                        </div>
                        {statistics.vaultsUnderHealthFactorLimit.map(
                          (vault, index) => (
                            <React.Fragment key={index}>
                              <div>
                                <Link
                                  href={`/vault/${vault.address}`}
                                  className="inline-flex items-center justify-start space-x-4 text-left transition-all duration-200 ease-in-out hover:text-lime-500"
                                >
                                  <span>
                                    <ExternalLink />
                                  </span>
                                  <span>{shortAddress(vault.address)}</span>
                                </Link>
                              </div>
                              <div>
                                <HealthFactor
                                  value={vault.healthFactor}
                                  threshold={vault.healthFactorLimit}
                                />
                              </div>
                            </React.Fragment>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </StatisticsCard>
              </div>
            </div>
            <div className="mt-4">
              <StatisticsCard title="Collaterals Statistics">
                <CollateralStatistics
                  collateralData={statistics.collateralData}
                ></CollateralStatistics>
              </StatisticsCard>
            </div>
          </>
        )}
      </div>
    </NextIntlClientProvider>
  )
}
