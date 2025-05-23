import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import RamsesNew from "@/assets/icons/ramses-new.svg"
import TaoNew from "@/assets/icons/tao-new.svg"
import WtaoNew from "@/assets/icons/wtao-new.svg"
import { useWeb3Modal } from "@web3modal/wagmi/react"
import { erc20Abi, parseUnits } from "viem"
import {
  useAccount,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi"

import { useMultiRewards } from "@/hooks/wtao/useMultiRewards"
import { useStakingContract } from "@/hooks/wtao/useStakingContract"
import { useStakingToken } from "@/hooks/wtao/useStakingToken"
import { useStakingTokenBalance } from "@/hooks/wtao/useStakingTokenBalance"
import { useTaoPrice } from "@/hooks/wtao/useTaoPrice"

import FloatToCurrency from "../ui/floatToCurrency"
import { Input } from "../ui/input"
import StatisticsCard from "../ui/statistics-card"
import StyledButton from "../ui/styled-button"
import TxInfo from "../ui/txInfo"
import WtaoUnstakePart from "./wtao-unstake-part"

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
  const multiRewards = useMultiRewards()
  const stakingToken = useStakingToken()
  const taoPrice = useTaoPrice()
  const stakingContract = useStakingContract(
    address,
    multiRewards,
    stakingToken,
    taoPrice
  )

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
    <div className="flex w-[20rem] flex-col items-start gap-4 md:w-[50%]">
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
          Put your <span className="text-royalblue">wTAO</span> to work with our
          Optimized yield strategy. <br /> WTAO will be staked on
          <span className="text-royalblue"> BitTensor Finney </span> maximizing
          the yield for WTAO
        </div>
      </StatisticsCard>
      <StatisticsCard className="w-full">
        <div>
          <div className="mt-4 text-sm">
            <div>
              <label className="py-2 text-xl text-[#4169E1]">Deposit</label>
              <div className="relative pt-2">
                <Input
                  ref={depositRef}
                  placeholder="0.00"
                  name={`deposit-amount`}
                  className="w-full border-[0.5px] border-[#4169E1] border-opacity-20 bg-[#4169E1] bg-opacity-10"
                  disabled={false}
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
                      {parseFloat(stakingBalanceData?.human ?? "0")} WTAO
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

              <div className="justify-begin mb-4 mt-2 flex w-full flex-row items-center gap-6">
                <StyledButton onClick={handleSubmit}>
                  <div className="flex items-center justify-center space-x-2 text-sm font-semibold">
                    {isPending || hash ? "Pending..." : null}
                    <div>{address ? label : "Connect Wallet"}</div>
                  </div>
                </StyledButton>
                {true && (
                  <TxInfo
                    title={title}
                    description={description}
                    txHash={hash}
                  ></TxInfo>
                )}
              </div>
            </div>
          </div>
        </div>
      </StatisticsCard>
      <WtaoUnstakePart />
    </div>
  )
}
