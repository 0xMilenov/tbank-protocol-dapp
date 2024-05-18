"use client"

import {
  Activity,
  BarChart4Icon,
  ExternalLink,
  Umbrella,
  Vault,
} from "lucide-react"
import { NextIntlClientProvider } from "next-intl"

import useCashBackPool from "@/hooks/use-cashback-pool"
import usePrices from "@/hooks/use-prices"
import useStatistics from "@/hooks/use-statistics"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import GradientSeparator from "@/components/ui/gradient-separator"
import GradientText from "@/components/ui/gradient-text"
import HealthFactor from "@/components/ui/health-factor"
import PageTopNav from "@/components/ui/page-top-nav"
import StatisticsCard from "@/components/ui/statistics-card"
import StyledButton from "@/components/ui/styled-button"
import TokenIcon from "@/components/ui/token-icon"

export default function Home() {
  const { prices, isLoading } = usePrices()
  const { statistics, isLoading: statisticsLoading } = useStatistics()
  const { cashBackPoolOverview, isLoading: cashbackLoading } = useCashBackPool()

  /*

  given prices?.TUSD, we need to render a price deviation percentage like so:
  if prices.TUSD == 0.98, we should render -2%

  */

  const priceDeviation = prices?.TUSD ? prices.TUSD - 1 : 0
  const priceDeviationPercentage = priceDeviation * 100
  const priceDeviationInteger = parseInt(priceDeviationPercentage.toString())
  const color =
    priceDeviationInteger > -1
      ? "text-taolime"
      : priceDeviationInteger < -2
        ? "text-red"
        : "text-yellow"

  return (
    <NextIntlClientProvider locale="en">
      {/* <PageTopNav>Home</PageTopNav> */}
      <div className="container items-center text-sm">
        <div className="mt-10 flex-wrap gap-4 md:flex">
          <StatisticsCard title="Quick Stats">
            <div className="text-base">
              <div className="font-semibold">
                <div className="flex items-center space-x-2">
                  <div>
                    <BarChart4Icon />
                  </div>
                  <div>Protocol Status</div>
                </div>
              </div>
              <GradientSeparator className="mt-2" />
              <div className="mt-2 grid grid-cols-2 justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <div>
                    <TokenIcon symbol="taoUSD"></TokenIcon>
                  </div>
                  <div>taoUSD</div>
                </div>
                <div>
                  {!isLoading ? (
                    <div>
                      <div className="font-semibold">
                        <FloatToCurrency>{prices?.TUSD}</FloatToCurrency>
                      </div>
                      <div className={color}>
                        {priceDeviationPercentage.toFixed(2)}%
                      </div>
                      <div className="mt-2 font-semibold text-muted-foreground">
                        Market Cap
                      </div>
                      <div>
                        {statistics && !statisticsLoading ? (
                          <GradientText>
                            <FloatToCurrency>
                              {statistics.circulatingTUSD}
                            </FloatToCurrency>
                          </GradientText>
                        ) : (
                          <div className="animate-pulse">Loading...</div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="animate-pulse">Loading...</div>
                  )}
                </div>
              </div>
              <GradientSeparator className="mt-2" />
              <div className="mt-2 grid grid-cols-2 justify-between gap-4">
                <div className="flex items-center space-x-2">
                  <div>
                    <TokenIcon symbol="TBANK"></TokenIcon>
                  </div>
                  <div>TBANK</div>
                </div>
                <div>
                  {!isLoading ? (
                    <div>
                      <div className="font-semibold">
                        <FloatToCurrency>{prices?.TBANK}</FloatToCurrency>
                      </div>
                      <div>
                        <div className="mt-2 font-semibold text-muted-foreground">
                          Total TBANK Staked
                        </div>
                        <div>
                          {(!isLoading || !cashbackLoading) &&
                          cashBackPoolOverview &&
                          prices ? (
                            <GradientText>
                              <FloatToCurrency>
                                {parseFloat(
                                  cashBackPoolOverview.totalTBANKStakedHuman
                                ) * prices.TBANK}
                              </FloatToCurrency>
                            </GradientText>
                          ) : (
                            <div className="animate-pulse">Loading...</div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="animate-pulse">Loading...</div>
                  )}
                </div>
              </div>
              <div className="mt-2">
                <div className="mt-6 font-semibold">
                  <div className="flex items-center space-x-2">
                    <div>
                      <Vault></Vault>
                    </div>
                    <div>Redemptions Status</div>
                  </div>
                </div>
                <GradientSeparator className="mt-2" />
                <div className="justify-between gap-4 md:grid md:grid-cols-2">
                  <div className="mb-4 md:mb-0">
                    <div className="flex items-center space-x-2">
                      <div>
                        <Umbrella />
                      </div>
                      <div>Redemptions Risk</div>
                    </div>
                  </div>
                  <div>
                    <div>
                      {color === "text-red" ? (
                        <div className="text-red">High</div>
                      ) : color === "text-yellow" ? (
                        <div className="text-yellow">Medium</div>
                      ) : (
                        <div className="text-taolime">No risk</div>
                      )}
                    </div>
                    <div className="mt-2 text-sm">Peg Status</div>
                    <div className="font-semibold">
                      {color === "text-red" ? (
                        <div className="text-red">Under peg</div>
                      ) : color === "text-yellow" ? (
                        <div className="text-yellow">Soft peg</div>
                      ) : (
                        <div>
                          <div className="text-taolime">Strong peg</div>
                          <div className="mt-2 text-xs text-muted-foreground">
                            <sup>*</sup> When peg is strong, redemptions are
                            disabled.
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <GradientSeparator className="mt-2" />
                <div className="justify-between gap-4 md:grid md:grid-cols-2">
                  <div className="mb-4 flex items-center space-x-2 md:mb-0">
                    <div>
                      <Activity />
                    </div>
                    <div>Health Factor Stats</div>
                  </div>
                  <div className="text-sm">
                    <div>Protection threshold</div>
                    <div>
                      <GradientText>
                        {statistics?.healthFactor.redemptionLimit}
                      </GradientText>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <sup>*</sup> Vaults above this limit are never at risk of
                      redemptions
                    </div>

                    <div className="mt-2 text-sm">Average Protocol HF</div>
                    <div>
                      {statistics && !statisticsLoading ? (
                        <HealthFactor
                          value={statistics.healthFactor.avg}
                          threshold={parseFloat(
                            statistics.healthFactor.redemptionLimit
                          )}
                        />
                      ) : (
                        <div className="animate-pulse">Loading...</div>
                      )}
                    </div>
                    <div className="mt-2 text-sm">Lowest Vault HF</div>
                    <div>
                      {statistics && !statisticsLoading ? (
                        <HealthFactor
                          value={statistics.healthFactor.min}
                          threshold={parseFloat(
                            statistics.healthFactor.redemptionLimit
                          )}
                        />
                      ) : (
                        <div className="animate-pulse">Loading...</div>
                      )}
                    </div>

                    <StyledButton link="/redemptions" className="mt-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <div>
                          <ExternalLink />
                        </div>
                        <div>Check Redeemable Vaults</div>
                      </div>
                    </StyledButton>
                  </div>
                </div>
              </div>
            </div>
          </StatisticsCard>
          <StatisticsCard title="Quick Actions" className="mt-4 md:mt-0">
            <div className="text-sm">
              <div>
                <div className="font-semibold">
                  <div className="flex items-center space-x-2">
                    <div>
                      <TokenIcon symbol="RAM"></TokenIcon>
                    </div>
                    <div>Provide Liquidity on Ramses</div>
                  </div>
                </div>
                <GradientSeparator className="mt-2" />
                <p>
                  Provide liquidity on{" "}
                  <span className="text-taolime">RAMSES</span> and earn up to{" "}
                  <GradientText>100% APR</GradientText>
                  <br />
                  <span className="text-muted-foreground">
                    No impermanent loss, perfect for stablecoin farmers
                  </span>
                </p>
                <StyledButton
                  link="https://app.ramses.exchange/manage/v1/0xe23e87fe9266779aa3bec589a0c9f365d09926d9"
                  className="mt-4"
                >
                  <div className="flex items-center space-x-2">
                    <div>
                      <ExternalLink />
                    </div>
                    <div>Provide Liquidity</div>
                  </div>
                </StyledButton>
              </div>

              <div className="mt-8">
                <div className="font-semibold">
                  <div className="flex items-center space-x-2">
                    <div>
                      <TokenIcon symbol="TPAD"></TokenIcon>
                    </div>
                    <div>Bridge TBANK using TaoPad</div>
                  </div>
                </div>
                <GradientSeparator className="mt-2" />
                <p className="text-pretty">
                  Got your TBANK on Ethereum?
                  <br />
                  <br />
                  Bridge your TBANK to{" "}
                  <span className="text-taolime">Arbitrum</span>,<br />
                  Stake it and earn up to <GradientText>90% APR</GradientText>
                  <br />
                  <br />
                  <GradientText>Time to put your TBANK to work</GradientText>
                </p>
                <div className="flex items-center space-x-2">
                  <StyledButton
                    link="https://www.taobridge.io/tbank"
                    className="mt-4"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <ExternalLink />
                      </div>
                      <div>Bridge TBANK</div>
                    </div>
                  </StyledButton>
                  <StyledButton link="https://taobridge.xyz" className="mt-4">
                    <div className="flex items-center space-x-2">
                      <div>
                        <ExternalLink />
                      </div>
                      <div>Bridge TAO</div>
                    </div>
                  </StyledButton>
                  <StyledButton
                    link="https://staking.taobank.ai/"
                    className="mt-4"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <ExternalLink />
                      </div>
                      <div>Stake WTAO</div>
                    </div>
                  </StyledButton>
                </div>
              </div>

              <div className="mt-8">
                <div className="font-semibold">
                  <div className="flex items-center space-x-2">
                    <TokenIcon symbol="camelot"></TokenIcon>
                    <div>Buy TBANK or taoUSD</div>
                  </div>
                </div>
                <GradientSeparator className="mt-2" />
                <p>
                  Under invested in <span className="text-taolime">TBANK</span>?
                  <br />
                  Need to repeay your loans with{" "}
                  <span className="text-taolime">taoUSD</span>?
                  <br />
                  <GradientText>We got you covered</GradientText>
                </p>
                <div className="flex items-center space-x-2">
                  <StyledButton
                    link="https://app.uniswap.org/swap?outputCurrency=0x05cBeF357CB14F9861C01F90AC7d5C90CE0ef05e&chain=arbitrum"
                    className="mt-4"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <TokenIcon symbol="TBANK" invert={true}></TokenIcon>
                      </div>
                      <div>Buy TBANK</div>
                    </div>
                  </StyledButton>
                  <StyledButton
                    link="https://app.camelot.exchange/?token2=0x966570A84709D693463CDD69dCadb0121b2C9d26"
                    className="mt-4"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <TokenIcon symbol="taoUSD" invert={true}></TokenIcon>
                      </div>
                      <div>Buy taoUSD</div>
                    </div>
                  </StyledButton>
                </div>
              </div>
            </div>
          </StatisticsCard>
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
