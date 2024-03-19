"use client"

import React, { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ChevronRight,
  CircleFadingPlusIcon,
  PlusSquare,
  Search,
  User,
  Vault,
} from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import { useAccount } from "wagmi"

import { cn, shortAddress } from "@/lib/utils"
import useAbi from "@/hooks/use-abi"
import useCollaterals, { Collateral } from "@/hooks/use-collaterals"
import useStatistics from "@/hooks/use-statistics"
import useVaultsList, { VaultList } from "@/hooks/use-vaults-list"
import { Checkbox } from "@/components/ui/checkbox"
import { ComboBox } from "@/components/ui/combo-box"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import HealthFactor from "@/components/ui/health-factor"
import ProgressBar from "@/components/ui/progress-bar"
import ScrollableCollaterals from "@/components/ui/scrollable-collaterals"
import Spinner from "@/components/ui/spinner"
import StatisticsCard from "@/components/ui/statistics-card"
import StyledButton from "@/components/ui/styled-button"
import TokenIcon from "@/components/ui/token-icon"

export default function Vaults() {
  const { vaults, isLoading } = useVaultsList()
  const { statistics, isLoading: isLoadingStatistics } = useStatistics()
  const { collaterals, isLoading: isLoadingCollaterals } = useCollaterals()
  const [filteredCollateral, setFilteredCollateral] = React.useState<string>("")
  const [hideZeroDebt, setHideZeroDebt] = React.useState<boolean>(true)

  const tbankAbi = useAbi("TBANK")
  const tusdAbi = useAbi("MintableToken")

  const { address } = useAccount()

  const [selectedUser, setSelectedUser] = React.useState<string>("")

  useEffect(() => {
    if (address) {
      setSelectedUser(address)
      setHideZeroDebt(false)
    }
  }, [address])

  if (isLoading || isLoadingCollaterals || isLoadingStatistics) {
    return (
      <div className="container mt-20 items-center p-10 text-center text-sm">
        <Spinner />
      </div>
    )
  }

  const nonUniqueUsers = vaults?.map((vault) => {
    return {
      value: vault.vaultOwner,
      label: shortAddress(vault.vaultOwner),
      icon: (
        <img
          alt=""
          src={`https://effigy.im/a/${vault.vaultOwner}.png`}
          width={16}
          height={16}
        />
      ),
    }
  })

  const usersWithoutMe = nonUniqueUsers?.filter(
    (value, index, self) =>
      self.findIndex((t) => t.value === value.value) === index
  )

  let users = []

  if (address) {
    users = [
      {
        value: address.toLowerCase(),
        label: shortAddress(address),
        icon: (
          <img
            alt=""
            src={`https://effigy.im/a/${address}.png`}
            width={16}
            height={16}
          />
        ),
      },
      ...(usersWithoutMe ?? []),
    ]
  } else {
    users = usersWithoutMe ?? []
  }

  let sortedVaults = vaults?.sort((a, b) => {
    return parseFloat(b.tvl) - parseFloat(a.tvl)
  })

  if (hideZeroDebt) {
    sortedVaults = sortedVaults?.filter((vault) => {
      return parseFloat(vault.debt) > 0
    })
  }

  if (selectedUser && selectedUser !== "") {
    sortedVaults = sortedVaults?.filter((vault) => {
      return vault.vaultOwner.toLowerCase() === selectedUser.toLocaleLowerCase()
    })
  }

  if (sortedVaults && filteredCollateral && filteredCollateral !== "") {
    sortedVaults = sortedVaults?.filter((vault: VaultList) => {
      for (let i = 0; i < vault.collaterals.length; i++) {
        if (
          vault.collaterals[i].toLowerCase() ===
          filteredCollateral.toLowerCase()
        ) {
          return true
        }
      }
    })
  }

  return (
    <NextIntlClientProvider locale="en">
      <div className="container items-center p-2 text-sm sm:p-10">
        <div className="flex flex-wrap items-center justify-start">
          <div className="mb-4 mr-4 hidden">
            <ComboBox
              values={users}
              placeholder="Search by owner"
              onValueChange={(value) => {
                setSelectedUser(value)
              }}
              defaultValue={selectedUser}
            />
          </div>
          <div className="mb-4 mr-4 hidden">
            <ScrollableCollaterals
              className="w-[280px]"
              collaterals={collaterals}
              onValueChange={(value) => {
                if (value === "1") {
                  setFilteredCollateral("")
                } else {
                  setFilteredCollateral(value)
                }
              }}
              emptyText="Remove filter"
              placeholder="Filter by collateral"
              defaultValue={filteredCollateral}
              value={filteredCollateral}
            />
          </div>

          <div className="mb-4 mr-4 flex hidden items-center justify-end space-x-2">
            <Checkbox
              defaultChecked={hideZeroDebt}
              onCheckedChange={(checked) => {
                setHideZeroDebt(checked.valueOf() as boolean)
              }}
            />
            <div className="text-muted-foreground">Hide zero Debt</div>
          </div>
          {address && (
            <div className="mb-4 mt-4 grid w-full auto-cols-auto grid-cols-2 items-center justify-between gap-2 gap-y-4 md:flex md:flex-1 md:flex-wrap md:justify-center">
              <StyledButton
                className="shadow-2xl"
                link="https://app.camelot.exchange/?token2=0x966570A84709D693463CDD69dCadb0121b2C9d26"
              >
                <div className="flex items-center space-x-1">
                  <div>
                    <TokenIcon symbol="camelot" invert={false}></TokenIcon>
                  </div>
                  <div className="font-semibold">Buy taoUSD</div>
                </div>
              </StyledButton>
              <StyledButton link="/vaults/create">
                <div className="flex items-center space-x-1">
                  <CircleFadingPlusIcon />
                  <div>Create new Vault</div>
                </div>
              </StyledButton>
              <StyledButton
                onClick={async () => {
                  await window.ethereum?.request({
                    method: "wallet_watchAsset",
                    params: {
                      type: "ERC20",
                      options: {
                        address: tbankAbi.address,
                        decimals: "18",
                      },
                    },
                  })
                }}
              >
                <div className="flex items-center space-x-1">
                  <TokenIcon symbol="metamask" />
                  <div>Add TBANK</div>
                </div>
              </StyledButton>
              <StyledButton
                onClick={async () => {
                  await window.ethereum?.request({
                    method: "wallet_watchAsset",
                    params: {
                      type: "ERC20",
                      options: {
                        address: tusdAbi.address,
                        decimals: "18",
                      },
                    },
                  })
                }}
              >
                <div className="flex items-center space-x-1">
                  <TokenIcon symbol="metamask" />
                  <div>Add taoUSD</div>
                </div>
              </StyledButton>
            </div>
          )}
        </div>
        <div
          className={cn(
            "mt-4 grid auto-cols-max grid-cols-1 gap-4 gap-y-4 md:grid-cols-2",
            sortedVaults && sortedVaults.length === 1 ? "!grid-cols-1" : ""
          )}
        >
          {sortedVaults && sortedVaults.length === 0 && (
            <StatisticsCard>
              <div className="mb-8 mt-8 text-center">
                Seems like you do not have any vaults yet. <br />
              </div>
              <div className="mb-4 mt-4 flex items-center justify-center space-x-4 text-sm">
                <StyledButton link="/vaults/create">
                  <div className="flex items-center space-x-1">
                    <CircleFadingPlusIcon />
                    <div>Create your first Vault</div>
                  </div>
                </StyledButton>
                {/*
                <StyledButton
                  onClick={() => {
                    setSelectedUser("")
                    setFilteredCollateral("")
                    setHideZeroDebt(true)
                  }}
                >

                  <div className="flex items-center space-x-1">
                    <Search />
                    <div>Explore all vaults</div>
                  </div>
                </StyledButton>
                */}
              </div>
            </StatisticsCard>
          )}
          {statistics &&
            sortedVaults &&
            sortedVaults.map((vaultItem, index) => {
              const shortTitle = shortAddress(vaultItem.address)

              const shortOwner = shortAddress(vaultItem.vaultOwner)

              const title = (
                <div className="flex flex-wrap items-center justify-between space-x-4">
                  <Link
                    key={vaultItem.address}
                    href={`/vault/${vaultItem.address}`}
                    className="flex items-center space-x-2 transition-all duration-200 hover:text-lime-500"
                  >
                    <div>
                      <Vault />
                    </div>
                    <div className="text-foreground">{vaultItem.name}</div>
                    <div>{shortTitle}</div>
                  </Link>

                  <Link
                    key={vaultItem.vaultOwner}
                    href={`https://debank.com/profile/${vaultItem.vaultOwner}`}
                    className="flex items-center space-x-2 transition-all duration-200 hover:text-lime-500"
                  >
                    <div className="text-taolime">
                      <User />
                    </div>
                    <div className="text-white">{shortOwner}</div>
                  </Link>
                </div>
              )

              return (
                <motion.div
                  key={vaultItem.address}
                  layout
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <StatisticsCard title={title}>
                    <div className="flex flex-wrap justify-center text-sm">
                      <div className="mr-2 flex space-x-4">
                        <div className="mr-2 text-slate-300">TVL:</div>
                        <div className="bg-gradient-to-r from-taolime to-lime-600 bg-clip-text font-semibold text-transparent">
                          <FloatToCurrency>{vaultItem.tvl}</FloatToCurrency>
                        </div>
                      </div>
                      <hr className="from:bg-lime-900 bg-gradient-from-t ml-2 mr-2 h-6 w-[1px] bg-gradient-to-b" />
                      <div className="mr-2 flex space-x-4">
                        <div className="text-slate-300">Debt:</div>
                        <div>
                          <FloatToCurrency>
                            {vaultItem.debtHuman}
                          </FloatToCurrency>
                        </div>
                      </div>
                      <hr className="from:bg-lime-900 bg-gradient-from-t ml-2 mr-2 h-6 w-[1px] bg-gradient-to-b" />

                      <div className="basis-full sm:hidden"></div>
                      <div className="flex space-x-2">
                        <div className="text-slate-300">Health Factor:</div>
                        <HealthFactor
                          threshold={parseFloat(
                            statistics.healthFactor.redemptionLimit
                          )}
                          value={parseFloat(vaultItem.healthFactor)}
                        />
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-center gap-4">
                      {collaterals &&
                        vaultItem.collaterals &&
                        vaultItem.collaterals.map(
                          (collateral: string, index) => {
                            const tokenName = collaterals.find((c) => {
                              return (
                                c.address.toLowerCase() ===
                                collateral.toLowerCase()
                              )
                            })?.tokenName

                            return (
                              <div key={collateral}>
                                <TokenIcon
                                  symbol={tokenName}
                                  width={24}
                                  height={24}
                                ></TokenIcon>
                              </div>
                            )
                          }
                        )}
                    </div>
                    <div>
                      <div className="flex flex-row-reverse">
                        <div className="flex-1 text-sm">
                          <StyledButton
                            className="mt-4 w-full"
                            link={`/vault/${vaultItem.address}`}
                          >
                            <div className="flex items-center space-x-1">
                              <div>View</div>
                              <ChevronRight width={16} height={16} />
                            </div>
                          </StyledButton>
                        </div>
                      </div>
                    </div>
                  </StatisticsCard>
                </motion.div>
              )
            })}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
