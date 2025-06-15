import { useEffect, useRef, useState } from "react"
import { Forward, PlusSquare, SendHorizonal } from "lucide-react"
import { erc20Abi, formatUnits, parseEther, parseUnits } from "viem"
import { useAccount, useWriteContract } from "wagmi"

import { MAX_ALLOWANCE, nativeWrappedTokens } from "@/config/blockchain"
import useAbi from "@/hooks/use-abi"
import useCollateralBalance from "@/hooks/use-collateral-balance"
import useCollaterals from "@/hooks/use-collaterals"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useTokenApproval from "@/hooks/use-token-approval"
import { VaultInfo } from "@/hooks/use-vault"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { Input } from "../ui/input"
import TransactionDialog from "../ui/interactions/transaction-dialog"
import { Label } from "../ui/label"
import ScrollableCollaterals from "../ui/scrollable-collaterals"
import { Separator } from "../ui/separator"
import SpinnerLoader from "../ui/spinner-loader"
import StyledButton from "../ui/styled-button"

function setCollateralInputValue(
  ref: React.RefObject<HTMLInputElement>,
  value: string
) {
  if (ref.current !== null) {
    ref.current.value = value
  }
}

export default function VaultCollateral({ vault }: { vault: VaultInfo }) {
  const vaultFactoryAbi = useAbi("VaultFactory")
  const chainId = useInternalChainId()
  const { address } = useAccount()

  const collateralAddRef = useRef<HTMLInputElement>(null)
  const collateralRemoveRef = useRef<HTMLInputElement>(null)

  const [amount, setAmount] = useState<string | undefined>(undefined)

  const { collaterals, isLoading: isLoadingCollaterals } = useCollaterals()
  const [collateral, setCollateral] = useState<`0x${string}` | undefined>(
    undefined
  )

  const { data: hash, writeContract, isPending } = useWriteContract()

  const [submitLabel, setSubmitLabel] = useState("Confirm")
  const [addDisabled, setAddDisabled] = useState(false)
  const [removeDisabled, setRemoveDisabled] = useState(false)
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)

  useEffect(() => {
    if (hash !== undefined) {
      setTxHash(hash)
    }
  }, [hash])

  const { balance, decimals, symbol } = useCollateralBalance(collateral)

  const { isApproved, refetch } = useTokenApproval(
    collateral,
    vaultFactoryAbi.address,
    parseUnits(amount ?? "0", decimals ?? 18)
  )

  useEffect(() => {
    if (
      !addDisabled &&
      !isApproved &&
      collateral !== undefined &&
      collateral.toLowerCase() !==
        nativeWrappedTokens[
          chainId as keyof typeof nativeWrappedTokens
        ].toLowerCase()
    ) {
      setSubmitLabel("Approve")
    } else {
      if (!addDisabled) setSubmitLabel("Deposit")
      else if (!removeDisabled) setSubmitLabel("Withdraw")
      else setSubmitLabel("Confirm")
    }
  }, [isApproved, addDisabled, collateral, nativeWrappedTokens, chainId])

  let maxWithdrawable = "0"

  if (Array.isArray(vault.collateralInfo)) {
    for (const collateralData of vault.collateralInfo) {
      if (collateralData.address.toLowerCase() === collateral?.toLowerCase()) {
        maxWithdrawable = collateralData.maxWithdrawable
        break
      }
    }
  }

  return (
    <div className="py-3">
      <ScrollableCollaterals
        collaterals={collaterals}
        placeholder="Select a collateral"
        className="w-full"
        value={collateral}
        onValueChange={(value) => {
          setCollateral(value as `0x${string}`)

          setRemoveDisabled(false)
          setAddDisabled(false)

          if (
            collateralAddRef.current !== null &&
            collateralRemoveRef.current !== null
          ) {
            collateralAddRef.current.value = ""
            collateralRemoveRef.current.value = ""
          }
        }}
      />
      <div className="mt-4">
        <Label htmlFor="collateralAdd" className="text-muted-foreground">
          Deposit
        </Label>
        <Input
          type="number"
          name="collateralAdd"
          min="0"
          placeholder="Enter the amount"
          className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
          disabled={collateral === undefined || addDisabled}
          ref={collateralAddRef}
          onChange={(event) => {
            if (event.target.value === "") {
              setRemoveDisabled(false)
            } else {
              setRemoveDisabled(true)
            }

            setAmount(event.target.value)
          }}
        />
        <div className="mt-4">
          {balance !== undefined && (
            <div
              className="flex cursor-pointer items-center space-x-2 text-sm text-foreground transition-all duration-200 ease-in hover:opacity-60"
              onClick={() => {
                setCollateralInputValue(
                  collateralAddRef,
                  formatUnits(balance, decimals ?? 18)
                )
                setAmount(collateralAddRef.current?.value)
                if (collateralAddRef.current !== null) {
                  setAddDisabled(false)
                  collateralAddRef.current.focus()
                  if (collateralRemoveRef.current !== null) {
                    collateralRemoveRef.current.value = ""
                    setRemoveDisabled(true)
                  }
                }
              }}
            >
              <PlusSquare className="h-6 w-6" />
              <div>
                Max Deposit:{" "}
                <code>
                  {Number(formatUnits(balance, decimals ?? 18)).toFixed(2)}{" "}
                  {symbol}
                </code>
              </div>
            </div>
          )}
        </div>

        <Separator className="to-royalblue mt-4 bg-gradient-to-l from-transparent opacity-30" />
        <div className="mt-4">
          <Label htmlFor="collateralRemove" className="text-muted-foreground">
            Withdraw
          </Label>
          <Input
            type="number"
            name="collateralRemove"
            min="0"
            placeholder="Enter the amount"
            className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
            disabled={collateral === undefined || removeDisabled}
            ref={collateralRemoveRef}
            onChange={(event) => {
              if (event.target.value === "") {
                setAddDisabled(false)
              } else {
                setAddDisabled(true)
              }

              setAmount(event.target.value)
            }}
          />
          <div className="mt-4">
            {balance !== undefined && (
              <div
                className="hover:text-royalblue flex cursor-pointer items-center space-x-2 text-foreground transition-all duration-200 ease-in"
                onClick={() => {
                  setCollateralInputValue(collateralRemoveRef, maxWithdrawable)
                  setAmount(collateralRemoveRef.current?.value)
                  if (collateralRemoveRef.current !== null) {
                    setRemoveDisabled(false)
                    collateralRemoveRef.current.focus()
                    if (collateralAddRef.current !== null) {
                      collateralAddRef.current.value = ""
                      setAddDisabled(true)
                    }
                  }
                }}
              >
                <PlusSquare className="h-6 w-6" />
                <div className="text-base">
                  Max Withdraw:{" "}
                  <code>
                    {maxWithdrawable} {symbol}
                  </code>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center">
          <StyledButton
            icon={<SendHorizonal />}
            isLoading={isPending === true}
            className="my-2 flex flex-1 text-lg font-semibold"
            disabled={txHash !== undefined}
            onClick={() => {
              if (vaultFactoryAbi.abi && vaultFactoryAbi.address && decimals) {
                if (addDisabled && amount && collateral) {
                  if (
                    collateral.toLowerCase() ==
                    nativeWrappedTokens[
                      chainId as keyof typeof nativeWrappedTokens
                    ].toLowerCase()
                  ) {
                    writeContract({
                      abi: vaultFactoryAbi.abi,
                      address: vaultFactoryAbi.address,
                      chainId: chainId,
                      functionName: "removeCollateralNative",
                      args: [
                        vault.address,
                        parseUnits(amount, decimals),
                        address,
                      ],
                      gas: BigInt(5_000_000),
                    })
                  } else {
                    writeContract({
                      abi: vaultFactoryAbi.abi,
                      address: vaultFactoryAbi.address,
                      chainId: chainId,
                      functionName: "removeCollateral",
                      args: [
                        vault.address,
                        collateral,
                        parseUnits(amount, decimals),
                        address,
                      ],
                      gas: BigInt(5_000_000),
                    })
                  }
                }

                if (removeDisabled && amount && collateral) {
                  if (
                    collateral.toLowerCase() ===
                    nativeWrappedTokens[
                      chainId as keyof typeof nativeWrappedTokens
                    ].toLowerCase()
                  ) {
                    writeContract({
                      abi: [
                        {
                          inputs: [
                            {
                              internalType: "address",
                              name: "_vault",
                              type: "address",
                            },
                          ],
                          name: "addCollateralNative",
                          outputs: [],
                          stateMutability: "payable",
                          type: "function",
                        },
                      ],
                      address: vaultFactoryAbi.address,
                      chainId: chainId,
                      functionName: "addCollateralNative",
                      args: [vault.address as `0x${string}`],
                      gas: BigInt(5_000_000),
                      value: parseUnits(amount, decimals),
                    })
                    return
                  }

                  if (collateral !== undefined) {
                    if (isApproved) {
                      console.log("Debug input values:", {
                        amount,
                        decimals,
                      })
                      writeContract({
                        abi: vaultFactoryAbi.abi,
                        address: vaultFactoryAbi.address,
                        chainId: chainId,
                        functionName: "addCollateral",
                        args: [
                          vault.address,
                          collateral,
                          parseUnits(amount, decimals),
                        ],
                        gas: BigInt(5_000_000),
                      })
                    } else {
                      writeContract({
                        abi: erc20Abi,
                        address: collateral,
                        chainId: chainId,
                        functionName: "approve",
                        args: [vaultFactoryAbi.address, MAX_ALLOWANCE],
                      })
                    }
                  }
                }
              }
            }}
          >
            {submitLabel}
          </StyledButton>

          {txHash && (
            <TransactionDialog
              open={true}
              hash={txHash}
              onOpenChange={() => {
                setTxHash(undefined)
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
