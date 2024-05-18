"use client"

import Image from "next/image"
import ArcsChart from "@/assets/icons/arcs-chart.svg"
import StopWatch from "@/assets/icons/stopwatch.svg"
import WorldShield from "@/assets/icons/world-shield.svg"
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
        <div className="mt-10 flex flex-col items-start justify-center gap-4 md:flex-row">
          <div className="flex w-[50%] flex-col items-center justify-start gap-4 text-base">
            <StatisticsCard title="Quick Stats" className="w-full">
              <GradientSeparator className="" />
              <div className="grid grid-cols-2 justify-between gap-4 ">
                <div className="flex items-center space-x-2">
                  <div>
                    <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-0.75rem] translate-y-[-0.95rem] opacity-30" />
                    <TokenIcon
                      width={40}
                      height={40}
                      symbol="taoUSD"
                    ></TokenIcon>
                  </div>
                  <div className="flex flex-col items-start py-1 pl-2 text-[#BAF7E9]">
                    <p className="text-lg">{"$TAOUSD"}</p>
                    <div className="flex items-center justify-start space-x-2 text-xs">
                      <div className="text-lg font-semibold">
                        <FloatToCurrency>{prices?.TUSD}</FloatToCurrency>
                      </div>
                      <div
                        className={
                          priceDeviationPercentage > 0
                            ? "rounded-md bg-green-900 bg-opacity-50 px-1 py-1 text-green-500"
                            : "rounded-md bg-red-900 bg-opacity-50 px-1 py-1 text-red-500"
                        }
                      >
                        {priceDeviationPercentage.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  {!isLoading ? (
                    <div className="pt-1 text-lg">
                      <div className="font-semibold text-muted-foreground">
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
              <div className="grid grid-cols-2 justify-between gap-4 pt-1">
                <div className="flex items-center space-x-2">
                  <div>
                    <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-0.75rem] translate-y-[-0.95rem] opacity-30" />
                    <TokenIcon
                      width={38}
                      height={38}
                      symbol="TBANK"
                    ></TokenIcon>
                  </div>
                  <div className="flex flex-col items-center py-1 pl-2 text-[#BAF7E9]">
                    <p className="text-lg">{"$TBANK"}</p>
                    <div className="flex w-full items-center justify-start space-x-2 pl-1 text-xs">
                      <div className="text-lg font-semibold">
                        <FloatToCurrency>{prices?.TBANK}</FloatToCurrency>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  {!isLoading ? (
                    <div className="text-lg">
                      <div>
                        <div className="pt-1font-semibold text-muted-foreground">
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
            </StatisticsCard>
            <StatisticsCard title="Redemptions Status" className="w-full">
              <GradientSeparator className="" />
              <div className="justify-between gap-4 md:grid md:grid-cols-2">
                <div className="mb-4 md:mb-0">
                  <div className="flex flex-col items-start gap-3 space-x-2 pt-2">
                    <div className="pl-3">
                      <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-1rem] translate-y-[-0.9rem] opacity-30" />

                      <Image
                        src={WorldShield}
                        alt="world-shield"
                        width={34}
                        height={34}
                      />
                    </div>
                    <div
                      className="
											text-lg text-[#BAF7E9]
										"
                    >
                      Redemptions Risk
                    </div>
                  </div>
                </div>
                <div className="text-md flex flex-col items-end pt-3">
                  <div className="mb-2 w-fit rounded-md border-[0.5px] border-[#BAF7E9] border-opacity-50 px-3 py-1 text-sm text-[#BAF7E9]">
                    {color === "text-red" ? (
                      <div className="text-red">High</div>
                    ) : color === "text-yellow" ? (
                      <div className="text-yellow">Medium</div>
                    ) : (
                      <div className="text-taolime">No risk</div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[#BAF7E9]">
                    <div className="text-sm">Peg Status:</div>
                    <div className="text-sm">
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
              </div>
            </StatisticsCard>
            <StatisticsCard title="Health Factor Stats" className="w-full">
              <GradientSeparator className="mt-2" />
              <div className="flex flex-col items-center gap-4">
                <div className="flex w-full flex-row items-center justify-between gap-2 px-4 pt-1 text-sm">
                  <div className="flex flex-col items-center justify-start gap-1">
                    <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-0.05rem] translate-y-[-0.9rem] opacity-30" />
                    <Image
                      src={WorldShield}
                      alt="world-shield"
                      width={34}
                      height={34}
                    />
                    <div className="font-semibold text-[#BAF7E9]">
                      Protection threshold
                    </div>
                    <div className="flex flex-col items-center rounded-md border-[0.5px] border-[#BAF7E9] border-opacity-50 px-2">
                      <GradientText>
                        {statistics?.healthFactor.redemptionLimit}
                      </GradientText>
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-start gap-1">
                    <div className="glow-circle-yellow absolute z-[100] h-16 w-16 translate-x-[-0.05rem] translate-y-[-0.9rem] opacity-30" />
                    <Image
                      src={StopWatch}
                      alt="world-shield"
                      width={34}
                      height={34}
                    />
                    <div className="font-semibold text-[#C58422]">
                      Average Protocol HF
                    </div>
                    <div className="flex flex-col items-center rounded-md border-[0.5px] border-[#C58422] border-opacity-50 px-2">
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
                  </div>
                  <div className="flex flex-col items-center justify-start gap-1">
                    <div className="glow-circle-red absolute z-[100] h-16 w-16 translate-x-[-0.05rem] translate-y-[-0.9rem] opacity-30" />
                    <Image
                      src={ArcsChart}
                      alt="world-shield"
                      width={34}
                      height={34}
                    />
                    <div className="font-semibold text-[#C52222]">
                      ALowest Vault HF
                    </div>
                    <div className="flex flex-col items-center rounded-md border-[0.5px] border-[#C52222] border-opacity-50 px-2">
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
                  </div>
                </div>
                <GradientSeparator className="mt-2" />
                <StyledButton
                  link="/redemptions"
                  className="px-8 text-sm font-semibold"
                >
                  <div className="flex items-center space-x-2">
                    <div>
                      <ExternalLink />
                    </div>
                    <div>Check Redeemable Vaults</div>
                  </div>
                </StyledButton>
              </div>
            </StatisticsCard>
          </div>
          <div className="flex w-[50%] flex-col items-center justify-start gap-4 text-base">
            <StatisticsCard
              title="Quick Actions"
              className="mt-4 w-full md:mt-0"
            >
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
                    Under invested in{" "}
                    <span className="text-taolime">TBANK</span>?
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
      </div>
    </NextIntlClientProvider>
  )
}
