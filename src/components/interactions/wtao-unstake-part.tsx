import { useEffect, useRef, useState } from "react"
import { useWeb3Modal } from "@web3modal/wagmi/react"
import { formatUnits, parseUnits } from "viem"
import {
  useAccount,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi"

import { useStakingContract } from "@/hooks/wtao/useStakingContract"
import { useStakingTokenBalance } from "@/hooks/wtao/useStakingTokenBalance"
import { useTaoPrice } from "@/hooks/wtao/useTaoPrice"

import FloatToCurrency from "../ui/floatToCurrency"
import GradientSeparator from "../ui/gradient-separator"
import GradientText from "../ui/gradient-text"
import { Input } from "../ui/input"
import Spinner from "../ui/spinner"
import StatisticsCard from "../ui/statistics-card"
import StyledButton from "../ui/styled-button"
import TxInfo from "../ui/txInfo"

export default function WtaoUnstakePart() {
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
  const [label, setLabel] = useState("Request Withdraw")
  const stakingContract = useStakingContract(address)
  const taoPrice = useTaoPrice()

  const withdrawRequest = useRef<HTMLInputElement>(null)

  const [title, setTitle] = useState("Request Withdraw")
  const [description, setDescription] = useState(
    "Adding stake to the withdrawal queue"
  )

  useEffect(() => {
    if ((result && result.status === "success") || result.status === "error") {
      reset()
      stakingContract?.refetch()
    }
  }, [result, stakingContract, reset])

  useEffect(() => {
    if (error) {
      console.log(error.message)
    }
  }, [error])

  const handleSubmit = async () => {
    if (!address) open()

    if (isPending || hash) return

    const amount = withdrawRequest.current?.value

    if (!amount) return
    const bnAmount = parseUnits(amount, stakingBalanceData?.decimals ?? 18)

    if (stakingContract) {
      writeContract({
        address: stakingContract.multiRewards,
        abi: stakingContract.abi,
        functionName: "requestWithdraw",
        args: [bnAmount],
      })
      withdrawRequest.current.value = ""
    }
  }

  return (
    <StatisticsCard className="mt-4 w-full">
      <div>
        {/* <StakeInfo></StakeInfo> */}
        <div className="mt-4 text-sm">
          <div>
            <label className="py-2 text-xl text-[#BAF7E9]">
              Request withdraw
            </label>
            <div className="relative pt-2">
              <Input
                ref={withdrawRequest}
                placeholder="0.00"
                name={`deposit-amount`}
                className="w-full border-[0.5px] border-[#BAF7E9] border-opacity-20 bg-[#BAF7E9] bg-opacity-10"
                disabled={false}
                // icon={
                // 	<Image
                // 		title="TAO"
                // 		src={TAO}
                // 		className="h-4 w-4 invert"
                // 		alt="TAO"
                // 	/>
                // }
              ></Input>
              <div
                className="absolute right-0 top-1/2 flex translate-y-[-50%] flex-wrap items-center justify-end px-4"
                onClick={() => {
                  withdrawRequest.current?.focus()
                  if (withdrawRequest.current)
                    withdrawRequest.current.value =
                      stakingContract?.balanceHuman ?? "0"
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
                  <div className="text-slate-400">Max withdraw request</div>
                  <div>
                    <FloatToCurrency currency="">
                      {stakingContract?.netRequestableAmountHuman ?? "0"}
                    </FloatToCurrency>{" "}
                    WTAO
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">
                      (
                      <FloatToCurrency currency="usd">
                        {stakingContract.balanceInUSD}
                      </FloatToCurrency>
                      )
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-2 mt-4">
              <StyledButton onClick={handleSubmit}>
                <div className="flex items-center justify-center space-x-2 text-sm font-semibold">
                  {isPending || hash ? "Pending..." : null}
                  <div>{address ? label : "Connect Wallet"}</div>
                </div>
              </StyledButton>
            </div>
          </div>
        </div>

        <GradientSeparator className="mb-8 mt-4" />

        {/* <GradientText className="py-4 text-2xl tracking-tight">
			Available to withdraw
		</GradientText> */}

        <div className="mt-4 text-sm">
          <div className="flex items-center justify-between space-x-2">
            <div>
              <FloatToCurrency currency="">
                {stakingContract?.availableToWithdrawHuman ?? "0"}
              </FloatToCurrency>{" "}
              WTAO
            </div>
            <div className="font-semibold">
              <StyledButton
                onClick={() => {
                  if (!address) open()
                  if (isPending || hash) return
                  setTitle("Withdraw")
                  setDescription("Withdrawing from the staking contract")
                  writeContract({
                    address: stakingContract?.multiRewards,
                    abi: stakingContract?.abi,
                    functionName: "withdraw",
                    args: [stakingContract?.availableToWithdraw ?? 0],
                  })
                }}
              >
                <div className="flex items-center justify-center space-x-2">
                  {isPending || hash ? "Pending..." : null}
                  <div>Withdraw</div>
                </div>
              </StyledButton>
            </div>
          </div>
        </div>

        <GradientSeparator className="mb-8 mt-4" />

        <GradientText>Withdraw requests</GradientText>

        {stakingContract?.stakerWithdrawRequests &&
        stakingContract.stakerWithdrawRequests.length > 0 ? (
          <div className="mt-4 pb-4">
            <div className="grid grid-cols-3 items-center gap-2">
              <div className="text-slate-300">Amount</div>
              <div className="text-slate-300">Requested at</div>
              <div className="text-slate-300">Status</div>
            </div>
            <>
              {" "}
              {stakingContract.stakerWithdrawRequests.map((request, index) => {
                return (
                  <div key={index}>
                    <div className="grid grid-cols-3 items-center gap-2">
                      <div>
                        <FloatToCurrency currency="">
                          {formatUnits(
                            request.amount,
                            stakingBalanceData?.decimals ?? 18
                          )}
                        </FloatToCurrency>{" "}
                        WTAO
                      </div>
                      <div>
                        {new Date(
                          parseInt(request.timestamp.toString()) * 1000
                        ).toLocaleString()}
                      </div>
                      <div>
                        {request.processed ? (
                          <div className="font-semibold text-green-500">
                            Processed
                          </div>
                        ) : (
                          <div className="font-semibold text-slate-500">
                            Pending
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </>
          </div>
        ) : (
          <div className="mt-4 pb-4 text-base">
            No pending withdraw requests
          </div>
        )}

        {hash && (
          <TxInfo
            title={title}
            description={description}
            txHash={hash}
          ></TxInfo>
        )}
      </div>
    </StatisticsCard>
  )
}
