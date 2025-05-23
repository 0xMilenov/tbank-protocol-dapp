import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import RamsesNew from "@/assets/icons/ramses-new.svg"
import TaoNew from "@/assets/icons/tao-balance.svg"
import TaoNew1 from "@/assets/icons/tao-new.svg"
import WtaoNew from "@/assets/icons/wtao-new.svg"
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
    <div className="flex w-full flex-col items-center gap-4 md:w-[50%]">
      <StatisticsCard title="" className="mt-4 w-full sm:mt-0">
        <div className="flex w-fit flex-row items-center justify-between rounded-full border-[1px] border-[#4169E1] border-opacity-20 px-2 ">
          <Image
            src={WtaoNew}
            alt="ramses-new"
            width={25}
            height={25}
            className="rounded-xl pb-2 pt-2 invert"
          />
        </div>
        <div className="py-2 text-xl text-[#4169E1]">Stake/Unstake</div>
        <div className="mb-4 text-pretty text-xs text-[#4169E1]">
          Stake <span className="text-royalblue">taoUSD</span> to protect the
          protocol via automated liquidations and earn rewards in{" "}
          <span className="text-royalblue"> TBANK </span>
        </div>
        <GradientSeparator />
        <div className="mb-2 text-pretty text-xs text-muted-foreground">
          <StyledButton link="https://app.camelot.exchange/?token2=0x966570A84709D693463CDD69dCadb0121b2C9d26">
            <div className="flex items-center space-x-1 pr-2 font-semibold">
              <div>
                <TokenIcon symbol="taoUSD" invert={true}></TokenIcon>
              </div>
              <div>Buy taoUSD</div>
            </div>
          </StyledButton>
        </div>
        <div className="mb-4 text-pretty text-xs text-[#4169E1] opacity-60">
          *Stake/Unstake will automatically claim any pending{" "}
          <span className="text-royalblue"> TBANK </span>
        </div>
      </StatisticsCard>
      <StatisticsCard className="w-full">
        <div className="py-2 text-xl text-[#4169E1]">Stake</div>

        <div className="mb-4 text-pretty text-xs text-[#4169E1]">
          Stake <span className="text-royalblue">taoUSD</span> to protect the
          protocol via automated liquidations and earn rewards in{" "}
          <span className="text-royalblue"> TBANK </span>
        </div>
        <div className="flex w-full flex-row items-center justify-between pr-4">
          <Input
            type="number"
            name="stakeAdd"
            min="0"
            placeholder="Enter the amount"
            className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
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
          <div className="">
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
                <Image
                  src={TaoNew}
                  alt=""
                  className="pr-2"
                  width={30}
                  height={30}
                />
                <div className="flex flex-row items-center gap-1 text-sm text-[#4169E1]">
                  <div className=""> Balance: </div>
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
        </div>
        <GradientSeparator className="mt-4" />

        <div className="mb-2 text-pretty pt-0 text-xs text-muted-foreground">
          <StyledButton
            isLoading={isPending === true}
            className="flex w-fit items-center px-2"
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
                    gas: BigInt(5_000_000),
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
                      gas: BigInt(5_000_000),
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
            <div className="flex items-center space-x-1 px-4 py-0 text-sm font-semibold">
              <div>Start Stake</div>
            </div>
          </StyledButton>
        </div>
      </StatisticsCard>
      <StatisticsCard className="w-full">
        <div className="py-2 text-xl text-[#4169E1]">Unstake</div>

        <div className="mb-4 text-pretty text-xs text-[#4169E1]">
          Stake <span className="text-royalblue">taoUSD</span> to protect the
          protocol via automated liquidations and earn rewards in{" "}
          <span className="text-royalblue"> TBANK </span>
        </div>
        <div className="flex w-full flex-row items-center justify-between pr-4">
          <Input
            type="number"
            name="stakeRemove"
            min="0"
            placeholder="Enter the amount"
            className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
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
          <div className="pl-4 ">
            {balance !== undefined && (
              <div
                className="flex cursor-pointer items-center space-x-2 text-foreground transition-all duration-200 ease-in hover:opacity-50"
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
                <Image src={TaoNew} alt="" />
                <div className="flex w-[13rem] flex-row items-center gap-1 text-sm text-[#4169E1]">
                  Staked Balance:
                  <code>
                    <FloatToPrettyNumber>{maxWithdrawable}</FloatToPrettyNumber>
                  </code>
                  {symbol}
                </div>
              </div>
            )}
          </div>
        </div>
        <GradientSeparator className="mt-4" />

        <div className="mb-2 text-pretty pt-0 text-xs text-muted-foreground">
          <StyledButton
            isLoading={isPending === true}
            className="flex w-fit items-center px-2"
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
            <div className="flex items-center space-x-1 px-4 py-0 text-sm font-semibold">
              <div>Unstake</div>
            </div>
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
      </StatisticsCard>
    </div>
  )
}
