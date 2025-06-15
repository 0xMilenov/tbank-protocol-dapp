import { useEffect, useRef, useState } from "react"
import { Forward, PlusSquare, SendHorizonal } from "lucide-react"
import {
  erc20Abi,
  formatEther,
  formatUnits,
  parseEther,
  parseUnits,
} from "viem"
import { useAccount, useWriteContract } from "wagmi"

import { MAX_ALLOWANCE, nativeWrappedTokens } from "@/config/blockchain"
import useAbi from "@/hooks/use-abi"
import useCollateralBalance from "@/hooks/use-collateral-balance"
import useCollaterals from "@/hooks/use-collaterals"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useTokenApproval from "@/hooks/use-token-approval"
import { VaultInfo } from "@/hooks/use-vault"
import useVaultRealTime from "@/hooks/use-vault-real-time"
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

export default function VaultBorrowRepay({ vault }: { vault: VaultInfo }) {
  const vaultFactoryAbi = useAbi("VaultFactory")
  const chainId = useInternalChainId()
  const { address } = useAccount()

  const debtAddRef = useRef<HTMLInputElement>(null)
  const debtRemoveRef = useRef<HTMLInputElement>(null)

  const [amount, setAmount] = useState<string | undefined>(undefined)

  const { data: hash, writeContract, isPending } = useWriteContract()

  const mintableTokenAbi = useAbi("MintableToken")

  const { borrowable, debt } = useVaultRealTime(vault.address as `0x${string}`)

  const [submitLabel, setSubmitLabel] = useState("Confirm")
  const [addDisabled, setAddDisabled] = useState(false)
  const [removeDisabled, setRemoveDisabled] = useState(false)
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)
  const [collateral, setCollateral] = useState<`0x${string}` | undefined>(
    undefined
  )

  const [maxRepay, setMaxRepay] = useState(BigInt(0))

  const { balance, decimals, symbol } = useCollateralBalance(collateral)

  const { isApproved, refetch } = useTokenApproval(
    collateral,
    vaultFactoryAbi.address,
    parseUnits(amount ?? "0", decimals ?? 18)
  )

  useEffect(() => {
    setCollateral(mintableTokenAbi.address)
  }, [mintableTokenAbi])

  useEffect(() => {
    if (hash !== undefined) {
      setTxHash(hash)
    }
  }, [hash])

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
      if (!addDisabled) setSubmitLabel("Repay")
      else if (!removeDisabled) setSubmitLabel("Borrow")
      else setSubmitLabel("Confirm")
    }
  }, [isApproved, addDisabled, collateral, nativeWrappedTokens, chainId])

  let maxWithdrawable = formatEther(
    borrowable && borrowable.length > 0 ? borrowable[1] : BigInt(0)
  )

  useEffect(() => {
    if (balance && debt) {
      if (debt > balance) {
        setMaxRepay(balance)
      } else {
        setMaxRepay(debt)
      }
    }
  }, [balance, debt, txHash])

  return (
    <div>
      <div className="">
        <Label htmlFor="debtAdd" className="text-muted-foreground">
          Repay
        </Label>
        <Input
          type="number"
          name="debtAdd"
          min="0"
          placeholder="Enter the amount"
          className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
          disabled={collateral === undefined || addDisabled}
          ref={debtAddRef}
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
          {maxRepay !== undefined && (
            <div
              className="flex cursor-pointer items-center space-x-2 text-sm text-foreground transition-all duration-200 ease-in hover:opacity-60"
              onClick={() => {
                setCollateralInputValue(
                  debtAddRef,
                  formatUnits(maxRepay, decimals ?? 18)
                )
                setAmount(debtAddRef.current?.value)
                if (debtAddRef.current !== null) {
                  setAddDisabled(false)
                  debtAddRef.current.focus()
                  if (debtRemoveRef.current !== null) {
                    debtRemoveRef.current.value = ""
                    setRemoveDisabled(true)
                  }
                }
              }}
            >
              <PlusSquare className="h-6 w-6" />
              <div>
                Max Repay:{" "}
                <code>
                  {formatUnits(maxRepay, decimals ?? 18)} {symbol}
                </code>
              </div>
            </div>
          )}
        </div>

        <Separator className="to-royalblue mt-4 bg-gradient-to-l from-transparent opacity-30" />
        <div className="mt-4">
          <Label htmlFor="debtRemove" className="text-muted-foreground">
            Borrow
          </Label>
          <Input
            type="number"
            name="debtRemove"
            min="0"
            placeholder="Enter the amount"
            className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
            disabled={collateral === undefined || removeDisabled}
            ref={debtRemoveRef}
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
                  setCollateralInputValue(debtRemoveRef, maxWithdrawable)
                  setAmount(debtRemoveRef.current?.value)
                  if (debtRemoveRef.current !== null) {
                    setRemoveDisabled(false)
                    debtRemoveRef.current.focus()
                    if (debtAddRef.current !== null) {
                      debtAddRef.current.value = ""
                      setAddDisabled(true)
                    }
                  }
                }}
              >
                <PlusSquare className="h-6 w-6" />
                <div className="text-base">
                  Max Borrow:{" "}
                  <code>
                    {Number(maxWithdrawable).toFixed(2)} {symbol}
                  </code>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <StyledButton
            icon={<SendHorizonal />}
            isLoading={isPending === true}
            className="my-4 flex flex-1 text-lg font-semibold"
            disabled={txHash !== undefined}
            onClick={() => {
              if (vaultFactoryAbi.abi && vaultFactoryAbi.address && decimals) {
                if (addDisabled && amount && collateral) {
                  writeContract({
                    abi: vaultFactoryAbi.abi,
                    address: vaultFactoryAbi.address,
                    chainId: chainId,
                    functionName: "borrow",
                    args: [
                      vault.address,
                      parseUnits(amount, decimals),
                      address,
                    ],
                    gas: BigInt(5_000_000),
                  })
                }

                if (removeDisabled && amount && collateral) {
                  if (isApproved) {
                    writeContract({
                      abi: vaultFactoryAbi.abi,
                      address: vaultFactoryAbi.address,
                      chainId: chainId,
                      functionName: "repay",
                      args: [vault.address, parseUnits(amount, decimals)],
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
