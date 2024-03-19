import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import taobankWhite from "@/assets/icons/taobank-white.svg"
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
import { cn } from "@/lib/utils"
import useAbi from "@/hooks/use-abi"
import useCollateralBalance from "@/hooks/use-collateral-balance"
import useCollaterals from "@/hooks/use-collaterals"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStabilityPoolRealTime from "@/hooks/use-stability-pool-realtime"
import useTokenApproval from "@/hooks/use-token-approval"
import { VaultInfo } from "@/hooks/use-vault"
import useVaultRealTime from "@/hooks/use-vault-real-time"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import FloatToCurrency from "../ui/floatToCurrency"
import FloatToPrettyNumber from "../ui/floatToPrettyNumber"
import GradientSeparator from "../ui/gradient-separator"
import { Input } from "../ui/input"
import TransactionDialog from "../ui/interactions/transaction-dialog"
import { Label } from "../ui/label"
import ScrollableCollaterals from "../ui/scrollable-collaterals"
import { Separator } from "../ui/separator"
import SpinnerLoader from "../ui/spinner-loader"
import StyledButton from "../ui/styled-button"
import TokenIcon from "../ui/token-icon"

function setCollateralInputValue(
  ref: React.RefObject<HTMLInputElement>,
  value: string
) {
  if (ref.current !== null) {
    ref.current.value = value
  }
}

export default function StabilityPoolStake({
  className,
}: {
  className?: string
}) {
  const stabilityPoolAbi = useAbi("StabilityPool")
  const chainId = useInternalChainId()

  const stakeAddRef = useRef<HTMLInputElement>(null)
  const stakeRemoveRef = useRef<HTMLInputElement>(null)

  const [amount, setAmount] = useState<string | undefined>(undefined)

  const { data: hash, writeContract, isPending } = useWriteContract()

  const mintableTokenAbi = useAbi("MintableToken")

  const { stake: currentStake } = useStabilityPoolRealTime()

  const [submitLabel, setSubmitLabel] = useState("Confirm")
  const [addDisabled, setAddDisabled] = useState(false)
  const [removeDisabled, setRemoveDisabled] = useState(false)
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)
  const [collateral, setCollateral] = useState<`0x${string}` | undefined>(
    undefined
  )

  const [maxWithdraw, setMaxWithdraw] = useState(BigInt(0))

  const { balance, decimals, symbol } = useCollateralBalance(collateral)

  const { isApproved } = useTokenApproval(
    collateral,
    stabilityPoolAbi.address,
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
      if (amount !== undefined && amount !== "") {
        setSubmitLabel("Approve")
      } else {
        setSubmitLabel("Select action")
      }
    } else {
      if (!addDisabled) setSubmitLabel("Stake")
      else if (!removeDisabled) setSubmitLabel("Withdraw")
      else setSubmitLabel("Confirm")
    }
  }, [isApproved, addDisabled, collateral, nativeWrappedTokens, chainId])

  let maxWithdrawable = formatEther(
    currentStake && currentStake > 0 ? currentStake : BigInt(0)
  )

  useEffect(() => {
    if (currentStake) {
      setMaxWithdraw(currentStake)
    }
  }, [currentStake, txHash])

  return (
    <div>
      <div className={cn("mt-4", className)}>
        <div className="mb-4 text-pretty text-xs text-muted-foreground">
          Stake <span className="text-taolime">taoUSD</span> to protect the
          protocol via automated liquidations and earn rewards in{" "}
          <span className="text-taolime"> TBANK </span>
        </div>
        <div className="mb-4 text-pretty text-xs text-muted-foreground">
          <StyledButton link="https://app.camelot.exchange/?token2=0x966570A84709D693463CDD69dCadb0121b2C9d26">
            <div className="flex items-center space-x-1">
              <div>
                <TokenIcon symbol="taoUSD" invert={true}></TokenIcon>
              </div>
              <div>Buy taoUSD</div>
            </div>
          </StyledButton>
        </div>
        <div className="mb-4 text-pretty text-xs text-muted-foreground">
          *Stake/Unstake will automatically claim any pending{" "}
          <span className="text-taolime"> TBANK </span>
        </div>

        <GradientSeparator />

        <Label htmlFor="stakeAdd" className="mt-4 text-muted-foreground">
          Stake
        </Label>
        <Input
          type="number"
          name="stakeAdd"
          min="0"
          placeholder="Enter the amount"
          className="w-full"
          disabled={collateral === undefined || addDisabled}
          ref={stakeAddRef}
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
          {maxWithdraw !== undefined && (
            <div
              className="flex cursor-pointer items-center space-x-2 text-foreground transition-all duration-200 ease-in hover:text-lime-500"
              onClick={() => {
                setCollateralInputValue(
                  stakeAddRef,
                  formatUnits(balance ?? BigInt(0), decimals ?? 18)
                )
                setAmount(stakeAddRef.current?.value)
                if (stakeAddRef.current !== null) {
                  setAddDisabled(false)
                  stakeAddRef.current.focus()
                  if (stakeRemoveRef.current !== null) {
                    stakeRemoveRef.current.value = ""
                    setRemoveDisabled(true)
                  }
                }
              }}
            >
              <Image src={taobankWhite} alt="" />
              <div>
                Balance:{" "}
                <code>
                  <FloatToPrettyNumber>
                    {formatUnits(balance ?? BigInt(0), decimals ?? 18)}
                  </FloatToPrettyNumber>{" "}
                  {symbol}
                </code>
              </div>
            </div>
          )}
        </div>

        <Separator className="mt-4 bg-gradient-to-l from-transparent to-lime-500 opacity-30" />
        <div className="mt-4">
          <Label htmlFor="stakeRemove" className="text-muted-foreground">
            Unstake
          </Label>
          <Input
            type="number"
            name="stakeRemove"
            min="0"
            placeholder="Enter the amount"
            className="w-full"
            disabled={collateral === undefined || removeDisabled}
            ref={stakeRemoveRef}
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
                className="flex cursor-pointer items-center space-x-2 text-foreground transition-all duration-200 ease-in hover:text-lime-500"
                onClick={() => {
                  setCollateralInputValue(stakeRemoveRef, maxWithdrawable)
                  setAmount(stakeRemoveRef.current?.value)
                  if (stakeRemoveRef.current !== null) {
                    setRemoveDisabled(false)
                    stakeRemoveRef.current.focus()
                    if (stakeAddRef.current !== null) {
                      stakeAddRef.current.value = ""
                      setAddDisabled(true)
                    }
                  }
                }}
              >
                <Image src={taobankWhite} alt="" />
                <div>
                  Staked Balance:{" "}
                  <code>
                    <FloatToPrettyNumber>{maxWithdrawable}</FloatToPrettyNumber>{" "}
                    {symbol}
                  </code>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center">
          <StyledButton
            icon={<TokenIcon symbol="TBANK" invert={true} />}
            isLoading={isPending === true}
            className="flex flex-1"
            disabled={txHash !== undefined}
            onClick={() => {
              if (
                stabilityPoolAbi.abi &&
                stabilityPoolAbi.address &&
                decimals
              ) {
                if (addDisabled && amount && collateral) {
                  writeContract({
                    abi: stabilityPoolAbi.abi,
                    address: stabilityPoolAbi.address,
                    chainId: chainId,
                    functionName: "withdraw",
                    args: [parseUnits(amount, decimals)],
                  })
                }

                if (removeDisabled && amount && collateral) {
                  if (isApproved) {
                    writeContract({
                      abi: stabilityPoolAbi.abi,
                      address: stabilityPoolAbi.address,
                      chainId: chainId,
                      functionName: "deposit",
                      args: [parseUnits(amount, decimals)],
                    })
                  } else {
                    writeContract({
                      abi: erc20Abi,
                      address: collateral,
                      chainId: chainId,
                      functionName: "approve",
                      args: [stabilityPoolAbi.address, MAX_ALLOWANCE],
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
