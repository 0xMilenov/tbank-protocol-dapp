"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import {
  CircleDollarSignIcon,
  CircleFadingPlusIcon,
  Currency,
  Maximize2,
  PlusSquare,
  SendHorizonal,
} from "lucide-react"
import { NextIntlClientProvider } from "next-intl"
import {
  erc20Abi,
  formatEther,
  formatUnits,
  parseEther,
  parseUnits,
} from "viem"
import {
  useAccount,
  usePublicClient,
  useTransaction,
  useWriteContract,
} from "wagmi"

import { MAX_ALLOWANCE, nativeWrappedTokens } from "@/config/blockchain"
import useAbi from "@/hooks/use-abi"
import useBorrowInfo from "@/hooks/use-borrow-info"
import useCollateralBalance from "@/hooks/use-collateral-balance"
import useCollaterals from "@/hooks/use-collaterals"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStatistics from "@/hooks/use-statistics"
import useTokenApproval from "@/hooks/use-token-approval"
import FloatToCurrency from "@/components/ui/floatToCurrency"
import FloatToPrettyNumber from "@/components/ui/floatToPrettyNumber"
import GradientSeparator from "@/components/ui/gradient-separator"
import HealthFactor from "@/components/ui/health-factor"
import { Input } from "@/components/ui/input"
import TransactionDialog from "@/components/ui/interactions/transaction-dialog"
import { Label } from "@/components/ui/label"
import PageTopNav from "@/components/ui/page-top-nav"
import ScrollableCollaterals from "@/components/ui/scrollable-collaterals"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import StyledButton from "@/components/ui/styled-button"

export default function VaultCreate() {
  const vaultFactoryZapperAbi = useAbi("VaultFactoryZapper")
  const chainId = useInternalChainId()
  const { address } = useAccount()
  const router = useRouter()
  const publicClient = usePublicClient()

  const {
    data: hash,
    writeContract,
    isPending,
    error,
    isError,
  } = useWriteContract()
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)

  const collateralAmountRef = useRef<HTMLInputElement>(null)
  const borrowAmountRef = useRef<HTMLInputElement>(null)
  const { statistics } = useStatistics()

  const [depositPercentageValue, setDepositPercentageValue] =
    useState<number>(0)
  const [isDepositSliderActive, setIsDepositSliderActive] = useState(false)
  const [borrowPercentageValue, setBorrowPercentageValue] = useState<number>(0)
  const [isBorrowSliderActive, setIsBorrowSliderActive] = useState(false)
  const [submitLabel, setSubmitLabel] = useState("Create Vault")
  const [isCreateTx, setIsCreateTx] = useState(false)

  const [collateralAmount, setCollateralAmount] = useState<string | undefined>(
    undefined
  )
  const [borrowAmount, setBorrowAmount] = useState<string | undefined>(
    undefined
  )

  const { collaterals, isLoading: isLoadingCollaterals } = useCollaterals()
  const [collateral, setCollateral] = useState<`0x${string}` | undefined>(
    undefined
  )

  const { balance, decimals, symbol } = useCollateralBalance(collateral)

  const { isApproved, refetch } = useTokenApproval(
    collateral,
    vaultFactoryZapperAbi.address,
    parseUnits(collateralAmount ?? "0", decimals ?? 18)
  )
  const {
    maxBorrowHuman,
    maxBorrow,
    healthFactorHuman,
    feeHuman,
    netReceivedHuman,
    stableValueHuman,
    feePercentageHuman,
  } = useBorrowInfo(collateral, collaterals, collateralAmount, borrowAmount)

  const { data: transaction } = useTransaction({
    hash: txHash,
  })

  useEffect(() => {
    if (
      collateral &&
      symbol &&
      collateralAmount &&
      parseUnits(collateralAmount, decimals ?? 18) > BigInt(0)
    ) {
      if (
        isApproved ||
        collateral.toLowerCase() ==
          nativeWrappedTokens[
            chainId as keyof typeof nativeWrappedTokens
          ].toLowerCase()
      ) {
        setSubmitLabel("Create new Vault")
      } else {
        setSubmitLabel(`Approve ${symbol}`)
      }
    }
  }, [collateralAmount, collateral, decimals, symbol, isApproved])
  useEffect(() => {
    setDepositPercentageValue(0)
    setBorrowPercentageValue(0)
    setCollateralAmount("")
    setBorrowAmount("")
    setIsDepositSliderActive(false)
    setIsBorrowSliderActive(false)
    setTxHash(undefined)
    setIsCreateTx(false)
  }, [collateral])

  useEffect(() => {
    setTxHash(hash)
    if (hash == undefined) {
      setIsCreateTx(false)
    }
  }, [hash])

  useEffect(() => {
    if (balance && decimals && isDepositSliderActive == true) {
      setIsBorrowSliderActive(false)
      setCollateralAmount(
        formatUnits(
          (balance / BigInt(100)) * BigInt(depositPercentageValue),
          decimals
        )
      )
    }
  }, [depositPercentageValue, isDepositSliderActive])

  useEffect(() => {
    if (borrowAmount && maxBorrow) {
      const borrowAmountBn = parseEther(borrowAmount)
      if (borrowAmountBn > maxBorrow) {
        setIsBorrowSliderActive(false)
        setBorrowAmount(maxBorrowHuman)
      }
    }
  }, [borrowAmount, maxBorrow, maxBorrowHuman])

  useEffect(() => {
    if (maxBorrow && isBorrowSliderActive == true) {
      setBorrowAmount(
        formatUnits(
          (maxBorrow / BigInt(100)) * BigInt(borrowPercentageValue),
          18
        )
      )
    }
  }, [borrowPercentageValue, isBorrowSliderActive, maxBorrow])

  useEffect(() => {
    if (
      balance &&
      decimals &&
      isDepositSliderActive == false &&
      collateralAmount
    ) {
      const collateralAmountBn = parseUnits(collateralAmount, decimals)

      if (collateralAmountBn > balance && collateralAmountRef.current) {
        setCollateralAmount(formatUnits(balance, decimals))
        collateralAmountRef.current.value = formatUnits(balance, decimals)
        return
      }
      const percentage = parseInt(
        ((collateralAmountBn * BigInt(100)) / balance).toString()
      )
      setDepositPercentageValue(percentage)
    }
  }, [collateralAmount])

  useEffect(() => {
    if (maxBorrow && borrowAmount && isBorrowSliderActive == false) {
      const percentage = parseInt(
        ((parseEther(borrowAmount) * BigInt(100)) / maxBorrow).toString()
      )
      setBorrowPercentageValue(percentage)
    }
  }, [borrowAmount, maxBorrow])

  return (
    <NextIntlClientProvider locale="en">
      <PageTopNav>
        <h1>Create Your Vault</h1>
      </PageTopNav>

      <div className="container flex items-center justify-center p-2 text-sm sm:p-10">
        <div className="from-royalblue mt-4 max-w-[640px] flex-1 rounded-lg bg-gradient-to-tr to-transparent p-px shadow-2xl">
          <div className="rounded-lg bg-deepblue p-2 sm:p-10">
            <div className="mb-1">
              <Label className="text-muted-foreground">Select collateral</Label>
            </div>
            <ScrollableCollaterals
              collaterals={collaterals}
              placeholder="Select a collateral"
              className="w-full"
              value={collateral}
              onValueChange={(value) => {
                console.log("Collateral selected:", value)
                setCollateral(value as `0x${string}`)
              }}
            />
            <GradientSeparator className="mt-4" />
            <div className="mt-4">
              <Label htmlFor="collateralAdd" className="text-muted-foreground">
                Deposit
              </Label>
              <div className="mt-2 flex items-center rounded-lg border border-white p-2">
                <Input
                  type="number"
                  name="collateralAdd"
                  min="0"
                  placeholder="Deposit amount"
                  className="w-full bg-deepblue"
                  disabled={collateral === undefined}
                  ref={collateralAmountRef}
                  value={collateralAmount}
                  onChange={(event) => {
                    setIsDepositSliderActive(false)
                    setCollateralAmount(event.target.value)
                  }}
                />
                {balance !== undefined && (
                  <div
                    className="text-royalblue hover:text-royalblue flex cursor-pointer items-center justify-end space-x-2 text-pretty text-muted-foreground transition-all duration-200 ease-in"
                    onClick={() => {
                      setIsDepositSliderActive(true)

                      setDepositPercentageValue(100)
                    }}
                  >
                    MAX
                  </div>
                )}
              </div>
              <div className="mt-4">
                {balance !== undefined && (
                  <>
                    <div className="flex flex-wrap justify-between text-pretty">
                      <div>
                        Available:{" "}
                        <FloatToPrettyNumber>
                          {formatUnits(balance, decimals ?? 18)}
                        </FloatToPrettyNumber>{" "}
                        {symbol}
                      </div>
                      <div className="flex items-center justify-center space-x-2 align-middle text-sm text-muted-foreground">
                        <div>
                          <CircleDollarSignIcon />
                        </div>
                        <div>
                          <FloatToCurrency>{stableValueHuman}</FloatToCurrency>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            <GradientSeparator className="mt-4"></GradientSeparator>
            <div className="mt-4">
              <Label htmlFor="borrowAmount" className="text-muted-foreground">
                Borrow taoUSD
              </Label>

              <div className="mt-2 flex items-center rounded-lg border border-white p-2">
                <Input
                  type="number"
                  name="borrowAmount"
                  min="0"
                  placeholder="Borrow amount"
                  className="flex-1 bg-deepblue"
                  disabled={maxBorrow === BigInt(0)}
                  ref={borrowAmountRef}
                  value={borrowAmount}
                  onChange={(event) => {
                    setIsBorrowSliderActive(false)
                    setBorrowAmount(event.target.value)
                  }}
                />

                <div>
                  {balance !== undefined && (
                    <>
                      <div
                        className="text-royalblue hover:text-royalblue flex cursor-pointer items-center justify-end space-x-2 text-pretty text-muted-foreground transition-all duration-200 ease-in"
                        onClick={() => {
                          setIsBorrowSliderActive(true)
                          setBorrowPercentageValue(100)
                        }}
                      >
                        MAX
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <GradientSeparator className="mb-4 mt-6" />
            <div className="flex flex-wrap justify-between">
              <div className="flex flex-col space-y-2 text-sm">
                <div className="font-semibold text-foreground">Fee</div>
                <div className="text-muted-foreground">
                  <div className="flex space-x-2">
                    <div>
                      <FloatToPrettyNumber>{feeHuman}</FloatToPrettyNumber>{" "}
                      taoUSD
                    </div>
                    <div>
                      <code>({feePercentageHuman}%)</code>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col space-y-2 text-sm">
                <div className="font-semibold text-foreground">You receive</div>
                <div className="text-muted-foreground">
                  <FloatToPrettyNumber>{netReceivedHuman}</FloatToPrettyNumber>{" "}
                  taoUSD
                </div>
              </div>
              <div className="flex flex-col space-y-2 text-sm">
                <div className="font-semibold text-foreground">
                  Health Factor
                </div>
                <div className="text-muted-foreground">
                  <HealthFactor
                    value={parseFloat(healthFactorHuman)}
                    threshold={
                      statistics && statistics.healthFactor
                        ? parseFloat(statistics.healthFactor.redemptionLimit)
                        : 0
                    }
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <StyledButton
                className="w-full"
                icon={<CircleFadingPlusIcon />}
                isLoading={isPending}
                disabled={
                  txHash !== undefined ||
                  (collateralAmount !== undefined &&
                    parseEther(collateralAmount) == BigInt(0))
                }
                onClick={async () => {
                  if (
                    collateral &&
                    collateralAmount &&
                    decimals &&
                    vaultFactoryZapperAbi.abi &&
                    vaultFactoryZapperAbi.address &&
                    publicClient
                  ) {
                    let realBorrowAmount = "0"
                    if (borrowAmount) realBorrowAmount = borrowAmount

                    if (
                      collateral.toLowerCase() ==
                      nativeWrappedTokens[
                        chainId as keyof typeof nativeWrappedTokens
                      ].toLowerCase()
                    ) {
                      console.log(
                        "Attempting native vault creation with params:",
                        {
                          borrowAmount: realBorrowAmount,
                          collateralAmount,
                          chainId,
                          nativeWrappedToken:
                            nativeWrappedTokens[
                              chainId as keyof typeof nativeWrappedTokens
                            ],
                          collateral,
                          vaultFactoryAddress: vaultFactoryZapperAbi.address,
                          userAddress: address,
                        }
                      )

                      // Validate inputs
                      if (
                        !collateralAmount ||
                        parseEther(collateralAmount) === BigInt(0)
                      ) {
                        console.error(
                          "Invalid collateral amount:",
                          collateralAmount
                        )
                        return
                      }

                      if (
                        !realBorrowAmount ||
                        parseEther(realBorrowAmount) === BigInt(0)
                      ) {
                        console.error(
                          "Invalid borrow amount:",
                          realBorrowAmount
                        )
                        return
                      }

                      try {
                        console.log(
                          "Initiating writeContract for native vault..."
                        )

                        // First estimate gas
                        const gasEstimate =
                          await publicClient.estimateContractGas({
                            abi: [
                              {
                                inputs: [
                                  {
                                    internalType: "uint256",
                                    name: "_borrowAmount",
                                    type: "uint256",
                                  },
                                ],
                                name: "createVaultNative",
                                outputs: [
                                  {
                                    internalType: "address",
                                    name: "_vault",
                                    type: "address",
                                  },
                                ],
                                stateMutability: "payable",
                                type: "function",
                              },
                            ],
                            address: vaultFactoryZapperAbi.address,
                            functionName: "createVaultNative",
                            args: [parseEther(realBorrowAmount)],
                            value: parseEther(collateralAmount),
                            account: address,
                          })

                        console.log("Estimated gas:", gasEstimate.toString())

                        // Check if user has enough native tokens for collateral + gas
                        const balance = await publicClient.getBalance({
                          address: address!,
                        })

                        const requiredAmount =
                          parseEther(collateralAmount) + gasEstimate
                        console.log(
                          "Required amount (collateral + gas):",
                          requiredAmount.toString()
                        )
                        console.log("User balance:", balance.toString())

                        if (balance < requiredAmount) {
                          console.error(
                            "Insufficient native token balance for collateral + gas"
                          )
                          return
                        }

                        const tx = writeContract({
                          abi: [
                            {
                              inputs: [
                                {
                                  internalType: "uint256",
                                  name: "_borrowAmount",
                                  type: "uint256",
                                },
                              ],
                              name: "createVaultNative",
                              outputs: [
                                {
                                  internalType: "address",
                                  name: "_vault",
                                  type: "address",
                                },
                              ],
                              stateMutability: "payable",
                              type: "function",
                            },
                          ],
                          address: vaultFactoryZapperAbi.address,
                          chainId: chainId,
                          functionName: "createVaultNative",
                          args: [parseEther(realBorrowAmount)],
                          value: parseEther(collateralAmount),
                          gas: (gasEstimate * BigInt(120)) / BigInt(100), // Add 20% buffer
                        })

                        if (tx === undefined) {
                          console.error(
                            "Transaction was rejected or failed to initiate"
                          )
                          return
                        }

                        console.log(
                          "writeContract call initiated successfully:",
                          tx
                        )
                      } catch (e) {
                        console.error(
                          "Detailed error during native vault creation:",
                          {
                            error: e,
                            errorMessage:
                              e instanceof Error ? e.message : "Unknown error",
                            errorStack:
                              e instanceof Error ? e.stack : undefined,
                            chainId,
                            collateral,
                            nativeWrappedToken:
                              nativeWrappedTokens[
                                chainId as keyof typeof nativeWrappedTokens
                              ],
                            collateralAmount,
                            borrowAmount: realBorrowAmount,
                            userAddress: address,
                            vaultFactoryAddress: vaultFactoryZapperAbi.address,
                          }
                        )
                      }

                      setIsCreateTx(true)
                      return
                    }

                    if (!isApproved) {
                      writeContract({
                        abi: erc20Abi,
                        address: collateral,
                        chainId: chainId,
                        functionName: "approve",
                        args: [vaultFactoryZapperAbi.address, MAX_ALLOWANCE],
                      })
                      setIsCreateTx(false)
                    } else {
                      const parsedCollateralAmount = parseUnits(
                        collateralAmount,
                        decimals
                      )
                      const parsedBorrowAmount = parseEther(realBorrowAmount)

                      const allArgs = [
                        collateral,
                        parsedCollateralAmount,
                        parsedBorrowAmount,
                      ]

                      try {
                        writeContract({
                          abi: vaultFactoryZapperAbi.abi,
                          address: vaultFactoryZapperAbi.address,
                          chainId: chainId,
                          functionName: "createVault",
                          args: [
                            collateral,
                            parsedCollateralAmount,
                            parsedBorrowAmount,
                          ],
                          gas: BigInt(5_000_000),
                        })
                      } catch (e) {
                        console.error("Contract call failed:", e)
                      }
                      setIsCreateTx(true)
                    }
                  }
                }}
              >
                {submitLabel}
              </StyledButton>
            </div>

            {txHash && (
              <TransactionDialog
                open={true}
                hash={txHash}
                onOpenChange={() => {
                  setTxHash(undefined)
                }}
              >
                {isCreateTx && (
                  <div className="text-primary">
                    <StyledButton className="max-w-[200px]" link="/vaults">
                      My Vaults
                    </StyledButton>
                  </div>
                )}
              </TransactionDialog>
            )}
          </div>
        </div>
      </div>
    </NextIntlClientProvider>
  )
}
