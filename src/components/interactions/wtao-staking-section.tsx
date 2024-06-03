import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import RamsesNew from "@/assets/icons/ramses-new.svg"
import { useWeb3Modal } from "@web3modal/wagmi/react"
import { erc20Abi, parseUnits } from "viem"
import {
  useAccount,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi"

import { useStakingContract } from "@/hooks/wtao/useStakingContract"
import { useStakingTokenBalance } from "@/hooks/wtao/useStakingTokenBalance"
import { useTaoPrice } from "@/hooks/wtao/useTaoPrice"

import FloatToCurrency from "../ui/floatToCurrency"
import { Input } from "../ui/input"
import StatisticsCard from "../ui/statistics-card"
import StyledButton from "../ui/styled-button"
import TxInfo from "../ui/txInfo"
import WtaoUnstakePart from "./wtao-unstake-part"

function setCollateralInputValue(
  ref: React.RefObject<HTMLInputElement>,
  value: string
) {
  if (ref.current !== null) {
    ref.current.value = value
  }
}

export default function WtaoStakingSection({
  className,
}: {
  className?: string
}) {
  const { open } = useWeb3Modal()

  const {
    writeContract,
    data: hash,
    isPending,
    reset,
    error,
  } = useWriteContract()

  const result = useWaitForTransactionReceipt({
    hash: hash,
    confirmations: 1,
  })
  const { address } = useAccount()
  const stakingBalanceData = useStakingTokenBalance()
  const [label, setLabel] = useState("Stake")
  const stakingContract = useStakingContract(address)
  const taoPrice = useTaoPrice()

  const balanceInUsd = parseFloat(stakingBalanceData?.human ?? "0") * taoPrice

  const allowance = stakingContract?.allowance ?? 0

  const depositRef = useRef<HTMLInputElement>(null)

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  useEffect(() => {
    if ((result && result.status === "success") || result.status === "error") {
      reset()
      stakingContract?.refetch()
    }
  }, [result, reset, stakingContract])

  useEffect(() => {
    if (depositRef.current) {
      const bnAmount = parseUnits(
        depositRef.current?.value,
        stakingBalanceData?.decimals ?? 18
      )

      setLabel(allowance >= bnAmount ? "Stake" : "Approve WTAO")
    }
  }, [allowance, stakingBalanceData?.decimals])

  useEffect(() => {
    if (error) {
      console.log(error.message)
    }
  }, [error])

  const handleSubmit = async () => {
    if (!address) open()

    if (isPending || hash) return

    const amount = depositRef.current?.value

    if (!amount) return
    const bnAmount = parseUnits(amount, stakingBalanceData?.decimals ?? 18)

    if (stakingContract) {
      if (bnAmount > allowance) {
        writeContract({
          address: stakingBalanceData?.token as `0x${string}`,
          abi: erc20Abi,
          functionName: "approve",
          args: [stakingContract.multiRewards, bnAmount],
        })

        setTitle("Approve WTAO")
        setDescription("Approving WTAO for deposit")
      } else {
        writeContract({
          address: stakingContract.multiRewards,
          abi: stakingContract.abi,
          functionName: "stake",
          args: [bnAmount],
        })

        setTitle("Deposit")
        setDescription("Depositing WTAO")
        depositRef.current.value = ""
      }
    }
  }

  return (
    <div className="flex w-[20rem] flex-col items-center gap-4 md:w-[50%]">
      <StatisticsCard title="" className="mt-4 w-full sm:mt-0">
        <Image
          src={RamsesNew}
          alt="ramses-new"
          width={40}
          height={40}
          className="pb-2 pt-2"
        />
        <div className="py-2 text-xl text-[#BAF7E9]">Stake/Unstake</div>
        <div className="mb-4 text-pretty text-xs text-[#BAF7E9]">
          Put your <span className="text-taolime">wTAO</span> to work with our
          Optimized yield strategy. <br /> WTAO will be staked on
          <span className="text-taolime"> BitTensor Finney </span> maximizing
          the yield for WTAO
        </div>
        {/* <div className="mb-4 text-pretty text-xs text-[#BAF7E9] opacity-60">
          *Stake/Unstake will automatically claim any pending{" "}
          <span className="text-taolime"> TBANK </span>
        </div> */}
      </StatisticsCard>

      {/* <StatisticsCard className="w-full">
        <div className="py-2 text-xl text-[#BAF7E9]">Stake</div>

        <div className="mb-4 text-pretty text-xs text-[#BAF7E9]">
          Stake <span className="text-taolime">taoUSD</span> to protect the
          protocol via automated liquidations and earn rewards in{" "}
          <span className="text-taolime"> TBANK </span>
        </div>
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
                <div className="flex flex-row items-center gap-1 text-sm text-[#BAF7E9]">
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
              <div>Start Stake</div>
            </div>
          </StyledButton>
        </div>
      </StatisticsCard> */}
      <StatisticsCard className="w-full">
        <div>
          {/* <StakeInfo></StakeInfo> */}
          <div className="mt-4 text-sm">
            <div>
              <label className="py-2 text-xl text-[#BAF7E9]">Deposit</label>
              <div className="relative pt-2">
                <Input
                  ref={depositRef}
                  placeholder="0.00"
                  name={`deposit-amount`}
                  className="w-full border-[0.5px] border-[#BAF7E9] border-opacity-20 bg-[#BAF7E9] bg-opacity-10"
                  disabled={false}
                  // icon={
                  //   <Image
                  //     title="TAO"
                  //     src={TAO}
                  //     className="h-4 w-4 invert"
                  //     alt="TAO"
                  //   />
                  // }
                  onChange={(e) => {
                    const bnAmount = parseUnits(
                      e.target.value,
                      stakingBalanceData?.decimals ?? 18
                    )

                    setLabel(allowance >= bnAmount ? "Stake" : "Approve WTAO")
                  }}
                ></Input>
                <div
                  className="absolute right-0 top-1/2 flex translate-y-[-50%] flex-wrap items-center justify-end px-4"
                  onClick={() => {
                    depositRef.current?.focus()
                    if (depositRef.current)
                      depositRef.current.value =
                        stakingBalanceData?.human ?? "0"
                  }}
                >
                  <div className="text-color_3 cursor-pointer font-semibold tracking-tight">
                    MAX
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex w-full flex-wrap items-center justify-end">
                  <div className="flex items-center justify-between space-x-2 text-sm">
                    <div className="text-slate-400">Available</div>
                    <div>
                      <FloatToCurrency currency="">
                        {parseFloat(stakingBalanceData?.human ?? "0")}
                      </FloatToCurrency>{" "}
                      WTAO
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">
                        (
                        <FloatToCurrency currency="usd">
                          {balanceInUsd}
                        </FloatToCurrency>
                        )
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4 mt-2">
                <StyledButton onClick={handleSubmit}>
                  <div className="flex items-center justify-center space-x-2 text-sm font-semibold">
                    {isPending || hash ? "Pending..." : null}
                    <div>{address ? label : "Connect Wallet"}</div>
                  </div>
                </StyledButton>
              </div>
            </div>
          </div>

          {hash && (
            <TxInfo
              title={title}
              description={description}
              txHash={hash}
            ></TxInfo>
          )}
        </div>
      </StatisticsCard>
      <WtaoUnstakePart />
      {/* <StatisticsCard className="w-full">
        <div className="py-2 text-xl text-[#BAF7E9]">Unstake</div>

        <div className="mb-4 text-pretty text-xs text-[#BAF7E9]">
          Stake <span className="text-taolime">taoUSD</span> to protect the
          protocol via automated liquidations and earn rewards in{" "}
          <span className="text-taolime"> TBANK </span>
        </div>
        <div className="flex w-full flex-row items-center justify-between pr-4">
          <Input
            type="number"
            name="stakeRemove"
            min="0"
            placeholder="Enter the amount"
            className="w-full border-[0.5px] border-[#BAF7E9] border-opacity-20 bg-[#BAF7E9] bg-opacity-10"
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
                <div className="flex w-[13rem] flex-row items-center gap-1 text-sm text-[#BAF7E9]">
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
      </StatisticsCard> */}
    </div>
  )
}
