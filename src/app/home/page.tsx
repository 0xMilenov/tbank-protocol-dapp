"use client"

import { stat } from "fs"
import { useEffect, useState } from "react"
import Image from "next/image"
import ArcsChart from "@/assets/icons/arcs-chart.svg"
import RamsesNew from "@/assets/icons/ramses-new.svg"
import StopWatch from "@/assets/icons/stopwatch.svg"
import WorldShield from "@/assets/icons/world-shield.svg"
import WtaoNew from "@/assets/icons/wtao-new.svg"
import {
  Activity,
  BarChart4Icon,
  ExternalLink,
  Umbrella,
  Vault,
} from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { useReadContract } from "wagmi"

import { multiRewardsByChainId } from "@/config/blockchain"
import rewardsAbiArbitrum from "@/lib/rewardsAbiArbitrum.json"
import rewardsAbi from "@/lib/rewardsApi.json"
import useCashBackPool from "@/hooks/use-cashback-pool"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useMultirewardsContract, {
  multiRewardsAbi,
} from "@/hooks/use-multirewards"
import usePrices from "@/hooks/use-prices"
import useStatistics from "@/hooks/use-statistics"
import { useTaoPrice } from "@/hooks/use-tao-price"
import { useTBankPrice } from "@/hooks/use-tbank-price"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import GradientSeparator from "@/components/ui/gradient-separator"
import GradientText from "@/components/ui/gradient-text"
import HealthFactor from "@/components/ui/health-factor"
import PageTopNav from "@/components/ui/page-top-nav"
import StatisticsCard from "@/components/ui/statistics-card"
import StyledButton from "@/components/ui/styled-button"
import TokenIcon from "@/components/ui/token-icon"

import Loading from "../vaults/loading"

export default function Home() {
  const { prices, isLoading } = usePrices()
  const { statistics, isLoading: statisticsLoading } = useStatistics(1)
  const {
    statistics: statisticsArbitrum,
    isLoading: statisticsLoadingArbitrum,
  } = useStatistics(42161)
  const { cashBackPoolOverview, isLoading: cashbackLoading } =
    useCashBackPool(42161)
  const {
    cashBackPoolOverview: cashBackPoolOverviewETH,
    isLoading: cashbackLoadingETH,
  } = useCashBackPool(1)
  const multirewards = useMultirewardsContract()
  const chainId = useInternalChainId()
  const taoPrice = useTaoPrice()
  const tBankPrice = useTBankPrice()

  const { data: totalSupplyEth } = useReadContract({
    abi: rewardsAbi,
    address: `0x${multiRewardsByChainId[1].split("x")[1]}`,
    chainId: 1,
    functionName: "totalSupply",
    query: {
      refetchIntervalInBackground: false,
    },
  })
  const { data: totalSupplyArbi } = useReadContract({
    abi: rewardsAbiArbitrum,
    address: `0x${multiRewardsByChainId[42161].split("x")[1]}`,
    chainId: 42161,
    functionName: "totalSupply",
    query: {
      refetchIntervalInBackground: false,
    },
  })

  const [tvll, setTvl] = useState(0)

  // const TVL = multirewards.getTVL()
  // let TVL: number
  useEffect(() => {
    if (totalSupplyArbi && totalSupplyEth && statistics && statisticsArbitrum) {
      setTvl(
        (parseFloat(totalSupplyArbi.toString()) * taoPrice) / 1e18 +
          (parseFloat(totalSupplyEth.toString()) * taoPrice) / 1e9
      )
    }
  }, [
    taoPrice,
    statistics,
    statisticsArbitrum,
    totalSupplyEth,
    totalSupplyArbi,
  ])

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
      <div className="container items-center overflow-hidden text-sm">
        <div className="mt-10 flex flex-col items-start justify-center gap-4 md:flex-row md:items-start">
          <div className="flex w-full flex-col items-center justify-start gap-4 text-base md:w-[50%]">
            <StatisticsCard title="" className="mt-4 w-full pb-0 md:mt-0">
              <div className="pb-2 pt-2 text-sm">
                <div className="flex w-fit flex-row items-center justify-between rounded-full border-[1px] border-[#BAF7E9] border-opacity-20 px-2 ">
                  <Image
                    src={WtaoNew}
                    alt="ramses-new"
                    width={25}
                    height={25}
                    className="rounded-xl pb-2 pt-2 invert"
                  />
                </div>

                <div className="pb-2 pt-4 text-[#BAF7E9]">
                  <p className="text-lg">Quick Actions</p>
                </div>
              </div>
              <GradientSeparator className="" />
              <div className="flex flex-col items-center gap-2 pb-2 md:flex-row">
                <StyledButton
                  link="/staking/wtao"
                  className="w-[10.5rem] px-4 md:w-auto"
                >
                  <div className="flex items-center space-x-2 text-sm font-semibold">
                    <div>Stake WTAO</div>
                  </div>
                </StyledButton>
                <StyledButton
                  link="/staking/wtao"
                  className="w-[10.5rem] px-4 md:w-auto "
                >
                  <div className="flex items-center space-x-2 text-sm font-semibold">
                    <div>Stake TBANK</div>
                  </div>
                </StyledButton>
                <StyledButton
                  link="/staking/wtao"
                  className="w-[10.5rem] px-4 md:w-auto"
                >
                  <div className="flex items-center space-x-2 text-sm font-semibold">
                    <div>Stake TaoUSD</div>
                  </div>
                </StyledButton>
              </div>
            </StatisticsCard>
            <StatisticsCard title="" className="mt-4 w-full text-sm md:mt-0">
              <div className="pb-2 pt-2 text-sm">
                <div className="flex w-fit flex-row items-center justify-between rounded-full border-[1px] border-[#BAF7E9] border-opacity-20 px-2 ">
                  <Image
                    src={WtaoNew}
                    alt="ramses-new"
                    width={25}
                    height={25}
                    className="rounded-xl pb-2 pt-2 invert"
                  />
                </div>

                <div className="pb-2 pt-4 text-[#BAF7E9]">
                  <p className="text-lg">Stake wherever you want</p>
                  <div className="w-3/4 opacity-70">
                    Bridge your
                    <span className="text-taolime"> TBANK </span>
                    between <span className="text-taolime">
                      Arbitrum
                    </span> and <span className="text-taolime">Ethereum</span>{" "}
                  </div>
                </div>
                <GradientSeparator className="mb-2 mt-2" />
                <div className="flex flex-col items-center gap-2 font-semibold md:flex-row md:items-start md:items-center md:gap-0 md:space-x-2">
                  <StyledButton
                    link="https://www.taobridge.io/tbank"
                    className="w-[10.5rem] px-4 md:w-auto"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <ExternalLink />
                      </div>
                      <div>Bridge TBANK</div>
                    </div>
                  </StyledButton>
                  <StyledButton
                    link="https://taobridge.xyz"
                    className="w-[10.5rem] px-4 md:w-auto"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <ExternalLink />
                      </div>
                      <div>Bridge TAO</div>
                    </div>
                  </StyledButton>
                </div>
              </div>
            </StatisticsCard>

            <StatisticsCard title="" className="mt-4 w-full text-sm md:mt-0">
              <div className="pb-2 pt-2 text-sm">
                <div className="flex w-fit flex-row items-center justify-between rounded-full border-[1px] border-[#BAF7E9] border-opacity-20 px-2 ">
                  <Image
                    src={WtaoNew}
                    alt="ramses-new"
                    width={25}
                    height={25}
                    className="rounded-xl pb-2 pt-2 invert"
                  />
                </div>
                <div className="pb-2 pt-4 text-[#BAF7E9]">
                  <div className="pb-1 text-lg">
                    Under invested in{" "}
                    <span className="text-taolime">TBANK</span>?
                  </div>
                  <div className="opacity-70">
                    Need to repeay your loans with{" "}
                    <span className="text-taolime">taoUSD</span>? - We got you
                    covered
                  </div>
                </div>
                <GradientSeparator className="mb-2 mt-2" />

                <div className="flex items-center space-x-2 font-semibold">
                  <StyledButton
                    target="_blank"
                    link="https://app.uniswap.org/swap?outputcurrency=0x95ccffae3eb8767d4a941ec43280961dde89f4de&chain=ethereum"
                    className="px-4"
                  >
                    <div className="flex items-center space-x-2">
                      <div>
                        <TokenIcon symbol="TBANK" invert={true}></TokenIcon>
                      </div>
                      <div>Buy TBANK</div>
                    </div>
                  </StyledButton>
                  <StyledButton
                    target="_blank"
                    link={
                      chainId === 1
                        ? "https://app.uniswap.org/swap?outputcurrency=0xF6a63bb53f9049e7C6bDCbE1e25A157035EEb657&chain=ethereum"
                        : "https://app.camelot.exchange/?token2=0x966570A84709D693463CDD69dCadb0121b2C9d26"
                    }
                    className="px-4"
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
            </StatisticsCard>
            <StatisticsCard title="Redemptions Status" className="w-full">
              <GradientSeparator className="" />
              <div className="justify-between gap-4 pb-2 md:grid md:grid-cols-2">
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
          </div>
          <div className="flex w-full flex-col items-center justify-start gap-2  text-base md:w-[50%]">
            <StatisticsCard title="Quick Stats" className="w-full">
              <GradientSeparator className="" />
              <div className="grid grid-cols-2 justify-between gap-4 ">
                <div className="flex items-center space-x-2">
                  <div>
                    <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-0.75rem] translate-y-[-0.8rem] opacity-30" />
                    <Image
                      src={WtaoNew}
                      alt="vault"
                      width={40}
                      height={40}
                      className="invert"
                    />
                  </div>
                  <div className="flex flex-col items-start py-1 pl-2 text-[#BAF7E9]">
                    <p className="text-lg">{"Total TVL"}</p>
                    <div className="flex items-center justify-start space-x-2 text-xs">
                      {/* <div
                        className={
                          priceDeviationPercentage > 0
                            ? "rounded-md bg-green-900 bg-opacity-50 px-1 py-1 text-green-500"
                            : "rounded-md bg-red-900 bg-opacity-50 px-1 py-1 text-red-500"
                        }
                      >
                        {priceDeviationPercentage.toFixed(2)}%
                      </div> */}
                    </div>
                  </div>
                </div>
                <div>
                  {!isLoading ? (
                    <div className="pt-1 text-lg">
                      <div>
                        {(!isLoading || !cashbackLoading) &&
                        cashBackPoolOverview &&
                        statistics &&
                        statisticsArbitrum &&
                        cashBackPoolOverviewETH &&
                        prices ? (
                          <>
                            {console.log("TBANK Price:", prices.TBANK)}
                            {console.log("TVAA -", Number(tBankPrice))}
                            {console.log(
                              "Arbitrum TBANK Staked:",
                              parseFloat(
                                cashBackPoolOverview.totalTBANKStakedHuman
                              )
                            )}
                            {console.log(
                              "ETH TBANK Staked:",
                              parseFloat(
                                cashBackPoolOverviewETH.totalTBANKStakedHuman
                              )
                            )}
                            {console.log("WTAO TVL:", tvll)}
                            {console.log(
                              "ETH TVL:",
                              parseFloat(statistics.tvl)
                            )}
                            {console.log(
                              "Arbitrum TVL:",
                              parseFloat(statisticsArbitrum.tvl)
                            )}
                            <GradientText>
                              <FloatToCurrency>
                                {parseFloat(
                                  cashBackPoolOverview.totalTBANKStakedHuman
                                ) *
                                  Number(tBankPrice) +
                                  parseFloat(
                                    cashBackPoolOverviewETH.totalTBANKStakedHuman
                                  ) *
                                    Number(tBankPrice) +
                                  tvll +
                                  parseFloat(statistics.tvl) +
                                  parseFloat(statisticsArbitrum.tvl)}
                              </FloatToCurrency>
                            </GradientText>
                          </>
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
              <GradientSeparator className="mt-4" />
              <div className="grid grid-cols-2 justify-between gap-4 ">
                <div className="flex items-center space-x-2">
                  <div>
                    <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-0.75rem] translate-y-[-0.8rem] opacity-30" />
                    <Image
                      src={WtaoNew}
                      alt="vault"
                      width={40}
                      height={40}
                      className="invert"
                    />
                  </div>
                  <div className="flex flex-col items-start py-1 pl-2 text-[#BAF7E9]">
                    <p className="text-lg">{"$WTAO"}</p>
                    <div className="flex items-center justify-start space-x-2 text-xs">
                      <div className="text-lg font-semibold">
                        <FloatToCurrency>{taoPrice}</FloatToCurrency>
                      </div>
                      {/* <div
                        className={
                          priceDeviationPercentage > 0
                            ? "rounded-md bg-green-900 bg-opacity-50 px-1 py-1 text-green-500"
                            : "rounded-md bg-red-900 bg-opacity-50 px-1 py-1 text-red-500"
                        }
                      >
                        {priceDeviationPercentage.toFixed(2)}%
                      </div> */}
                    </div>
                  </div>
                </div>
                <div>
                  {!isLoading ? (
                    <div className="pt-1 text-lg">
                      <div className="font-semibold text-muted-foreground">
                        Staked WTAO
                      </div>
                      <div>
                        {statistics && !statisticsLoading ? (
                          <div className="flex flex-col items-start justify-start pb-2">
                            <GradientText>
                              <FloatToCurrency currency="usd">
                                {tvll}
                              </FloatToCurrency>
                            </GradientText>
                            {totalSupplyArbi && totalSupplyEth ? (
                              <span className="text-sm opacity-70">
                                {(
                                  parseFloat(totalSupplyArbi.toString()) /
                                    1e18 +
                                  parseFloat(totalSupplyEth.toString()) / 1e9
                                ).toLocaleString("en-US", {
                                  maximumFractionDigits: 18,
                                })}{" "}
                                WTAO
                              </span>
                            ) : (
                              ""
                            )}
                          </div>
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
              <GradientSeparator className="mt-4" />
              <div className="grid grid-cols-2 justify-between gap-4 ">
                <div className="flex items-center space-x-2">
                  <div>
                    <div className="glow-circle absolute z-[100] h-16 w-16 translate-x-[-0.75rem] translate-y-[-0.8rem] opacity-30" />
                    <Image
                      src={WtaoNew}
                      alt="vault"
                      width={40}
                      height={40}
                      className="invert"
                    />
                  </div>
                  <div className="flex flex-col items-start py-1 pl-2 text-[#BAF7E9]">
                    <p className="text-lg">{"$WTAO Rewards"}</p>
                    <div className="flex items-center justify-start space-x-2 text-xs">
                      <div className="text-lg font-semibold">
                        <FloatToCurrency>{taoPrice}</FloatToCurrency>
                      </div>
                      {/* <div
                        className={
                          priceDeviationPercentage > 0
                            ? "rounded-md bg-green-900 bg-opacity-50 px-1 py-1 text-green-500"
                            : "rounded-md bg-red-900 bg-opacity-50 px-1 py-1 text-red-500"
                        }
                      >
                        {priceDeviationPercentage.toFixed(2)}%
                      </div> */}
                    </div>
                  </div>
                </div>
                <div>
                  {!isLoading ? (
                    <div className="pt-1 text-lg">
                      <div className="font-semibold text-muted-foreground">
                        Total WTAO Distributed
                      </div>
                      <div>
                        {statistics && !statisticsLoading ? (
                          <div className="flex flex-col items-start justify-start pb-2">
                            <GradientText>
                              <FloatToCurrency currency="usd">
                                {Number(statistics.totalWTAORewards) * taoPrice}
                              </FloatToCurrency>
                            </GradientText>
                            {totalSupplyArbi && totalSupplyEth ? (
                              <span className="text-sm opacity-70">
                                {statistics.totalWTAORewards} WTAO
                              </span>
                            ) : (
                              ""
                            )}
                          </div>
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
              <GradientSeparator className="mt-4" />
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
                        {statistics &&
                        statisticsArbitrum &&
                        !statisticsLoading ? (
                          <GradientText>
                            <FloatToCurrency>
                              {parseFloat(statistics.circulatingTUSD) +
                                parseFloat(statisticsArbitrum.circulatingTUSD)}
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
              <div className="grid grid-cols-2 justify-between gap-4 pb-2 pt-1">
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
                        <FloatToCurrency>{tBankPrice}</FloatToCurrency>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  {!isLoading ? (
                    <div className="text-lg">
                      <div>
                        <div className="pt-1 font-semibold text-muted-foreground">
                          Total TBANK Staked
                        </div>
                        <div>
                          {(!isLoading || !cashbackLoading) &&
                          cashBackPoolOverview &&
                          cashBackPoolOverviewETH &&
                          prices ? (
                            <div className="flex flex-col items-start justify-start pb-2">
                              <GradientText>
                                <FloatToCurrency>
                                  {parseFloat(
                                    cashBackPoolOverview.totalTBANKStakedHuman
                                  ) *
                                    tBankPrice +
                                    parseFloat(
                                      cashBackPoolOverviewETH.totalTBANKStakedHuman
                                    ) *
                                      tBankPrice}
                                </FloatToCurrency>
                              </GradientText>
                              <span className="text-sm opacity-70">
                                {(
                                  parseFloat(
                                    cashBackPoolOverview.totalTBANKStakedHuman
                                  ) +
                                  parseFloat(
                                    cashBackPoolOverviewETH.totalTBANKStakedHuman
                                  )
                                ).toLocaleString("en-US", {
                                  maximumFractionDigits: 18,
                                })}{" "}
                                TBANK
                              </span>
                            </div>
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
            <StatisticsCard title="Health Factor Stats" className="w-full">
              <GradientSeparator className="" />
              <div className="flex flex-col items-center gap-4 pb-4">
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
                      Lowest Vault HF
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
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
