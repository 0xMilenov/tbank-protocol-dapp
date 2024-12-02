"use client"

import React, { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Edit, User } from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { formatEther, parseEther } from "viem"
import { useAccount } from "wagmi"

import useCollaterals from "@/hooks/use-collaterals"
import useVault from "@/hooks/use-vault"
import useVaultRealTime from "@/hooks/use-vault-real-time"
import useVaultsByUser from "@/hooks/use-vaults-by-user"
import { ComboBox } from "@/components/ui/combo-box"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import FloatToPrettyNumber from "@/components/ui/floatToPrettyNumber"
import FormatBorrowRate from "@/components/ui/format-borrow-rate"
import HealthFactor from "@/components/ui/health-factor"
import ChangeVaultName from "@/components/ui/interactions/change-vault-name"
import PageTopNav from "@/components/ui/page-top-nav"
import ProgressBar from "@/components/ui/progress-bar"
import SpinnerLoader from "@/components/ui/spinner-loader"
import StatisticsCard from "@/components/ui/statistics-card"
import TokenIcon from "@/components/ui/token-icon"
import VaultActionsTab from "@/components/interactions/vault-actions-tab"

export default function Vault({ params }: { params: { slug: string } }) {
  const { vault, isLoading } = useVault(params.slug, 5000)
  const { address } = useAccount()
  const router = useRouter()
  const { collaterals } = useCollaterals()
  const { vaults, isLoading: isVaultsLoading } = useVaultsByUser(
    vault?.owner as `0x${string}`
  )

  const isOwner = vault?.owner?.toLowerCase() == address?.toLowerCase()

  const {
    debt,
    cashback,
    borrowRate,
    isLoading: isVaultLoading,
  } = useVaultRealTime(params.slug as `0x${string}`)

  if (isLoading) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <ProgressBar />
      </div>
    )
  }

  const vaultsForComboBox = vaults?.map((vault) => {
    return {
      value: vault.address || "",
      label: vault.name || "",
      icon: (
        <img
          alt=""
          src={`https://effigy.im/a/${vault.address}.png`}
          width={16}
          height={16}
        />
      ),
    }
  })

  return (
    <NextIntlClientProvider locale="en">
      {/* <PageTopNav>
        <div className="flex items-center space-x-2">
          <User size={16} />
          {vaults && (
            <ComboBox
              values={vaultsForComboBox}
              placeholder="User Vaults"
              defaultValue={params.slug}
              onValueChange={(value) => {
                if (value) router.push(`/vault/${value}`)
              }}
            />
          )}
          {isVaultsLoading && <SpinnerLoader />}
          {vault && isOwner && (
            <ChangeVaultName vault={vault.address as `0x${string}`}>
              <Edit className="cursor-pointer" size={16} />
            </ChangeVaultName>
          )}
        </div>
      </PageTopNav> */}
      <div className="container items-center p-10 text-sm text-taolime">
        {vault && (
          <>
            <div className="grid auto-rows-max grid-cols-2 gap-4 lg:grid-cols-4	">
              <StatisticsCard title="Total Collateral">
                <FloatToCurrency>{vault?.tvl}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Vault Composition">
                <div className="flex flex-wrap">
                  {collaterals &&
                    vault.collaterals &&
                    Array.isArray(vault.collaterals) &&
                    vault.collateralInfo &&
                    vault.collaterals.map((collateral: string, index) => {
                      const tokenName = collaterals.find((c) => {
                        return (
                          c.address.toLowerCase() === collateral.toLowerCase()
                        )
                      })?.tokenName

                      const collateralAmount =
                        vault.collateralInfo?.[index]?.amount ?? 0
                      const collateralValue =
                        vault.collateralInfo?.[index]?.valueInUsd ?? 0

                      return (
                        <div
                          key={collateral}
                          className="flex items-center space-x-2"
                        >
                          <div>
                            <TokenIcon
                              symbol={tokenName}
                              width={30}
                              height={30}
                            ></TokenIcon>
                          </div>
                          <div>
                            <FloatToPrettyNumber>
                              {collateralAmount}
                            </FloatToPrettyNumber>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            ~
                            <FloatToCurrency>{collateralValue}</FloatToCurrency>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </StatisticsCard>
              <StatisticsCard title="Total Debt">
                <FloatToCurrency>{vault?.debt}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Fees from Staking">
                {cashback ? (
                  <FloatToCurrency>
                    {formatEther(cashback as bigint)}
                  </FloatToCurrency>
                ) : (
                  <>$0.00</>
                )}
                {isVaultLoading && <ProgressBar />}
              </StatisticsCard>
              <StatisticsCard title="Health Factor">
                <HealthFactor
                  value={parseFloat(
                    parseFloat(vault.liquidationFactor).toFixed(2)
                  )}
                  threshold={parseFloat(vault.redemptionFactor)}
                />
              </StatisticsCard>
              <StatisticsCard title="Liquidation Threshold">
                <FloatToCurrency>{vault.liquidationThreshold}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Debt Redemption Threshold">
                <FloatToCurrency>{vault.redemptionThreshold}</FloatToCurrency>
              </StatisticsCard>
              <StatisticsCard title="Fee">
                {!isVaultLoading && borrowRate ? (
                  <div className="text-lime-700">
                    <FormatBorrowRate>{borrowRate}</FormatBorrowRate>
                  </div>
                ) : (
                  <ProgressBar />
                )}
              </StatisticsCard>
            </div>
            <div className="mt-4">
              <VaultActionsTab vault={vault} />
            </div>
          </>
        )}
      </div>
    </NextIntlClientProvider>
  )
}
