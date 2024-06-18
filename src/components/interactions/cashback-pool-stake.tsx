import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import WtaoNew from "@/assets/icons/wtao-new.svg"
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
import useCashBackPoolRealTime from "@/hooks/use-cashback-pool-realtime"
import useCollateralBalance from "@/hooks/use-collateral-balance"
import useCollaterals from "@/hooks/use-collaterals"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useStabilityPoolRealTime from "@/hooks/use-stability-pool-realtime"
import useTokenApproval from "@/hooks/use-token-approval"
import { VaultInfo } from "@/hooks/use-vault"
import useVaultRealTime from "@/hooks/use-vault-real-time"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import FloatToPrettyNumber from "../ui/floatToPrettyNumber"
import GradientSeparator from "../ui/gradient-separator"
import { Input } from "../ui/input"
import TransactionDialog from "../ui/interactions/transaction-dialog"
import { Label } from "../ui/label"
import ScrollableCollaterals from "../ui/scrollable-collaterals"
import { Separator } from "../ui/separator"
import SpinnerLoader from "../ui/spinner-loader"
import StatisticsCard from "../ui/statistics-card"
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

export default function CashbackPoolStake({
  className,
}: {
  className?: string
}) {
  const tbankStakingAbi = useAbi("TBANKStaking")
  const chainId = useInternalChainId()

  const stakeAddRef = useRef<HTMLInputElement>(null)
  const stakeRemoveRef = useRef<HTMLInputElement>(null)

  const [amount, setAmount] = useState<string | undefined>(undefined)

  const { data: hash, writeContract, isPending } = useWriteContract()

  const tbankAbi = useAbi("TBANK")

  const { stake: currentStake } = useCashBackPoolRealTime()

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
    tbankStakingAbi.address,
    parseUnits(amount ?? "0", decimals ?? 18)
  )

  useEffect(() => {
    setCollateral(tbankAbi.address)
  }, [tbankAbi])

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
    <div className="flex w-[20rem] flex-col items-center gap-4 md:w-full">
      <StatisticsCard title="" className="mt-4 w-full sm:mt-0">
        <div className="flex w-fit flex-row items-center justify-between rounded-full border-[1px] border-[#BAF7E9] border-opacity-20 px-2 ">
          <Image
            src={WtaoNew}
            alt="ramses-new"
            width={25}
            height={25}
            className="rounded-xl pb-2 pt-2 invert"
          />
        </div>
        <div className="py-2 text-xl text-[#BAF7E9]">Stake/Unstake</div>
        <div className="mb-4 text-pretty text-xs text-[#BAF7E9]">
          Stake <span className="text-taolime">TBANK</span> and start collecting
          <span className="text-taolime"> taoUSD </span> or{" "}
          <span className="text-taolime"> wTAO </span> rewards, accrued from the
          protocol fees and distributed to the stakers.
        </div>
      </StatisticsCard>
      <StatisticsCard title="Stake" description="" className="w-full">
        <div className={cn("py-0", className)}>
          <div className="flex w-full flex-row items-center justify-between pr-4">
            <Input
              type="number"
              name="stakeAdd"
              min="0"
              placeholder="Enter the amount"
              className="w-full border-[0.5px] border-[#BAF7E9] border-opacity-20 bg-[#BAF7E9] bg-opacity-10"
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
            {balance !== undefined && (
              <div
                className="flex cursor-pointer items-center px-4 text-base transition-all duration-200 ease-in  hover:opacity-50"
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
                <TokenIcon symbol="TBANK" />

                <div className="flex flex-row items-center gap-1 text-sm text-[#BAF7E9]">
                  <div className="pl-1"> Balance: </div>
                  <code>
                    <FloatToPrettyNumber>
                      {formatUnits(balance ?? BigInt(0), decimals ?? 18)}
                    </FloatToPrettyNumber>{" "}
                  </code>
                  {symbol}
                </div>
              </div>
            )}
          </div>
          {/* <Label htmlFor="stakeAdd" className="text-muted-foreground">
            Stake
          </Label>
          <Input
            type="number"
            name="stakeAdd"
            min="0"
            placeholder="Enter the amount"
              className="w-full border-[0.5px] border-[#BAF7E9] border-opacity-20 bg-[#BAF7E9] bg-opacity-10"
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
                <TokenIcon symbol="TBANK" />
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
          </div> */}

          <GradientSeparator className="mt-4" />
          <div className="py-2 text-xl text-[#BAF7E9]">Unstake</div>
          <div className="flex w-full flex-row items-center justify-between pr-4">
            <Input
              type="number"
              name="stakeRemove"
              min="0"
              placeholder="Enter the amount"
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
              className="w-full border-[0.5px] border-[#BAF7E9] border-opacity-20 bg-[#BAF7E9] bg-opacity-10"
            />
            {balance !== undefined && (
              <div
                className="flex w-[12rem] cursor-pointer items-center px-4 text-base transition-all duration-200  ease-in hover:opacity-50"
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
                <TokenIcon symbol="TBANK" />
                <div className="flex flex-row items-center gap-1 text-sm text-[#BAF7E9]">
                  <div className="w-[7rem] pl-1"> Staked Balance: </div>
                  <code>
                    <FloatToPrettyNumber>{maxWithdrawable}</FloatToPrettyNumber>{" "}
                  </code>
                  {symbol}
                </div>
              </div>
            )}
          </div>

          {/* <div className="mt-4">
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
                  <TokenIcon symbol="TBANK" />
                  <div>
                    Staked Balance:{" "}
                    <code>
                      <FloatToPrettyNumber>
                        {maxWithdrawable}
                      </FloatToPrettyNumber>{" "}
                      {symbol}
                    </code>
                  </div>
                </div>
              )}
            </div>
          </div> */}
          <div className="mt-4 flex w-full items-center items-center py-3 font-semibold">
            <StyledButton
              icon={<TokenIcon symbol="TBANK" invert={true} />}
              isLoading={isPending === true}
              className="flex w-[10rem] flex-1"
              disabled={txHash !== undefined}
              onClick={() => {
                if (
                  tbankStakingAbi.abi &&
                  tbankStakingAbi.address &&
                  decimals
                ) {
                  if (addDisabled && amount && collateral) {
                    if (chainId === 1) {
                      writeContract({
                        abi: tbankStakingAbi.abi,
                        address: tbankStakingAbi.address,
                        chainId: chainId,
                        functionName: "withdraw",
                        args: [parseUnits(amount, decimals)],
                      })
                    } else {
                      writeContract({
                        abi: tbankStakingAbi.abi,
                        address: tbankStakingAbi.address,
                        chainId: chainId,
                        functionName: "unstake",
                        args: [parseUnits(amount, decimals)],
                      })
                    }
                  }

                  if (removeDisabled && amount && collateral) {
                    if (isApproved) {
                      writeContract({
                        abi: tbankStakingAbi.abi,
                        address: tbankStakingAbi.address,
                        chainId: chainId,
                        functionName: "stake",
                        args: [parseUnits(amount, decimals)],
                      })
                    } else {
                      writeContract({
                        abi: erc20Abi,
                        address: collateral,
                        chainId: chainId,
                        functionName: "approve",
                        args: [tbankStakingAbi.address, MAX_ALLOWANCE],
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
      </StatisticsCard>
    </div>
  )
}
