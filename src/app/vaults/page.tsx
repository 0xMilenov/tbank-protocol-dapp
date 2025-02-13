"use client"

import React, { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import StopWatch from "@/assets/icons/stopwatch-green.svg"
import { motion } from "framer-motion"
import {
  ChevronRight,
  CircleFadingPlusIcon,
  ExternalLink,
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
import GradientSeparator from "@/components/ui/gradient-separator"
import HealthFactor from "@/components/ui/health-factor"
import ProgressBar from "@/components/ui/progress-bar"
import ScrollableCollaterals from "@/components/ui/scrollable-collaterals"
import Spinner from "@/components/ui/spinner"
import StatisticsCard from "@/components/ui/statistics-card"
import StyledButton from "@/components/ui/styled-button"
import TokenIcon from "@/components/ui/token-icon"

const formatTVL = (tvl: string, collateralAddress: string) => {
  // Convert to lowercase for comparison
  const collateralLower = collateralAddress.toLowerCase()

  // wTAO - 9 decimals
  if (collateralLower === "0x214cdf0b79f3cc86b6b784d51ff985b66f9b647f") {
    return (parseFloat(tvl) / 1e9).toString()
  }

  // USDC - 6 decimals
  if (collateralLower === "0x990cc7cc8181e6018e426b75ed1305174a9f5fa3") {
    return (parseFloat(tvl) * 1000).toString()
  }

  // WETH - 18 decimals
  if (collateralLower === "0x26b15cb1a26a324a4f4cbda032e18248cb70609b") {
    return (parseFloat(tvl) / 1e9).toString()
  }

  // Fallback case - return original value
  return tvl
}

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

  const nonUniqueUsers = Array.isArray(vaults)
    ? vaults.map((vault) => {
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
    : []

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

  let sortedVaults = Array.isArray(vaults)
    ? vaults.sort((a, b) => {
        return parseFloat(b.tvl) - parseFloat(a.tvl)
      })
    : []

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
            sortedVaults && sortedVaults.length === 1 ? "!grid-cols-1" : "",
            sortedVaults && sortedVaults.length === 0
              ? "flex !grid-cols-1 justify-center"
              : ""
          )}
        >
          {sortedVaults && sortedVaults.length === 0 && (
            <StatisticsCard className="w-full max-w-[600px]">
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
              </div>
            </StatisticsCard>
          )}
          {sortedVaults &&
            sortedVaults.map((vaultItem, index) => {
              const shortTitle = shortAddress(vaultItem.address)

              const shortOwner = shortAddress(vaultItem.vaultOwner)

              const title = (
                <div className="flex w-full flex-row items-center justify-between py-3">
                  <div className="flex flex-wrap items-center justify-between space-x-4">
                    <div className="rounded-full border-[1px] border-[#3FEAC1] border-opacity-20 p-3">
                      <Vault />
                    </div>
                    <div className="flex flex-col items-start">
                      <div className="opcaity-50 text-base text-[#BAF7E9]">
                        TVL
                      </div>
                      <div className="bg-clip-text text-lg font-semibold text-[#BAF7E9]">
                        <FloatToCurrency>
                          {formatTVL(vaultItem.tvl, vaultItem.collaterals[0])}
                        </FloatToCurrency>
                      </div>
                    </div>
                    {/* <Link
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
                  </Link> */}
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="text-sm text-[#BAF7E9]">Health Factor</div>
                    <div className="flex flex-row items-center gap-1 rounded-md px-2 text-sm">
                      <div className="glow-circle-green absolute z-[100] h-16 w-16 translate-x-[-0.9rem] opacity-30" />
                      <Image
                        src={StopWatch}
                        alt="world-shield"
                        width={34}
                        height={34}
                      />
                      <div className="rounded-lg border-[0.5px] border-[#22C54D] border-opacity-50 bg-[#22C54D] bg-opacity-10 px-2 py-1 text-sm">
                        <HealthFactor
                          threshold={parseFloat(
                            statistics?.healthFactor.redemptionLimit ?? "1"
                          )}
                          value={parseFloat(vaultItem.healthFactor)}
                        />
                      </div>
                    </div>
                  </div>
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
                  <StatisticsCard title={title} description="">
                    <div className="flex flex-col justify-center gap-2 text-sm">
                      <GradientSeparator className="mr-2" />
                      {/* <hr className="from:bg-lime-900 bg-gradient-from-t ml-2 mr-2 h-6 w-[1px] bg-gradient-to-b" /> */}

                      <div className="mr-2 flex w-full items-center justify-between space-x-4 pb-4 text-[#BAF7E9]">
                        <div className="text-base opacity-50">Debt</div>
                        <div className="text-base text-[#BAF7E9]">
                          <FloatToCurrency>
                            {vaultItem.debtHuman}
                          </FloatToCurrency>
                        </div>
                      </div>
                      <GradientSeparator className="" />
                      <div className="mr-2 flex w-full items-center justify-between space-x-4 pb-4 text-[#BAF7E9]">
                        <div className="text-base opacity-50">Vault CA</div>

                        <Link
                          key={vaultItem.address}
                          href={`/vault/${vaultItem.address}`}
                          className="flex items-center space-x-2 text-base transition-all duration-200 hover:text-[#A3F5E1]"
                        >
                          <div>{shortTitle}</div>
                        </Link>
                      </div>
                      <GradientSeparator className="" />
                      <div className="mr-2 flex w-full items-center justify-between space-x-4 pb-4 text-[#BAF7E9]">
                        <div className="flex flex-row gap-2 text-base">
                          <div className="opacity-50"> Owner: </div>
                          <Link
                            key={vaultItem.vaultOwner}
                            href={`https://debank.com/profile/${vaultItem.vaultOwner}`}
                            className="flex items-center space-x-2 transition-all duration-200 hover:text-[#A3F5E1]"
                          >
                            <div className="">{shortOwner}</div>
                          </Link>
                        </div>

                        <div>
                          <div className="flex flex-row-reverse">
                            <div className="flex-1 text-sm">
                              <StyledButton
                                className="w-[7rem]"
                                link={`/vault/${vaultItem.address}`}
                              >
                                <div className="flex items-center space-x-1 font-semibold">
                                  <ExternalLink />
                                  <div>View</div>
                                </div>
                              </StyledButton>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-full sm:hidden"></div>
                    </div>
                    {/* <div className="mt-2 flex items-center justify-center gap-4">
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
                    </div> */}
                  </StatisticsCard>
                </motion.div>
              )
            })}
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
