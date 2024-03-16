"use client"

import { useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { formatEther } from "viem"
import { useAccount, useReadContract, useWriteContract } from "wagmi"

import { txHashLink } from "@/lib/utils"
import useAbi from "@/hooks/use-abi"
import useCashBackPoolRealTime from "@/hooks/use-cashback-pool-realtime"
import useInternalChainId from "@/hooks/use-internal-chain-id"
import useVaultsByUser from "@/hooks/use-vaults-by-user"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { ComboBox } from "../combo-box"
import SpinnerLoader from "../spinner-loader"
import TransactionWrapper from "./transaction-wrapper"

export default function CashbackClaim({
  children,
}: {
  children?: React.ReactNode
}) {
  const chainId = useInternalChainId()

  const { address } = useAccount()

  const { vaults } = useVaultsByUser(address ?? "0x")

  const tbankStakingAbi = useAbi("TBANKStaking")
  const { isLoading, stake, rewards } = useCashBackPoolRealTime()

  const { data: hash, writeContract } = useWriteContract()

  const [vaultAddress, setVaultAddress] = useState<string>("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      vaultAddress &&
      vaultAddress !== "" &&
      tbankStakingAbi?.abi &&
      tbankStakingAbi?.address
    ) {
      writeContract({
        abi: tbankStakingAbi.abi,
        address: tbankStakingAbi.address,
        chainId: chainId,
        functionName: "redeemReward",
        args: [rewards, vaultAddress],
      })
    }
  }

  const availableVaults = vaults?.filter((vault) => {
    return vault.debt && vault.debt > rewards
  })
  const vaultsForComboBox = availableVaults?.map((vault) => {
    const fullName =
      vault.name +
      " - " +
      parseFloat(formatEther(vault.debt ?? BigInt(0))).toFixed(3) +
      " taoUSD"
    return {
      value: vault.address || "",
      label: fullName,
      icon: (
        <img
          alt=""
          src={`https://effigy.im/a/${vault.address}.png`}
          width={16}
          height={16}
        />
      ),
    }
  })
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Claim Cashback</DialogTitle>
            <div className="mt-4 text-sm text-muted-foreground">
              <TransactionWrapper txHash={hash}>
                {availableVaults?.length === 0 && (
                  <DialogDescription>
                    You have no vaults open with at least
                    <br />
                    {formatEther(rewards ?? BigInt(0))} taoUSD in debt.
                  </DialogDescription>
                )}
                {availableVaults && availableVaults.length > 0 && (
                  <div>
                    <p className="mb-4 mt-4 text-pretty">
                      You have accumulated{" "}
                      <span className="font-semibold">
                        {formatEther(rewards)} taoUSD
                      </span>{" "}
                      <br />
                      Please select a vault to claim your cashback.
                    </p>
                    <ComboBox
                      className="mb-4 w-full"
                      selectClassName="w-full"
                      values={vaultsForComboBox}
                      placeholder="Select Vault"
                      defaultValue={""}
                      onValueChange={(value) => {
                        setVaultAddress(value)
                      }}
                    />
                  </div>
                )}
              </TransactionWrapper>
              <TransactionWrapper txHash={hash} status="success">
                <div className="flex flex-col items-center space-y-2">
                  <div>Your transaction has been processed.</div>
                  <div>
                    <Check className="text-green-500" />
                  </div>
                  <div>
                    <Link
                      href={txHashLink(chainId, hash ?? "")}
                      target="_blank"
                      rel="noreferrer"
                      className="text-lime-500 transition-all duration-200 ease-in-out hover:underline"
                    >
                      View on block explorer
                    </Link>
                  </div>
                </div>
              </TransactionWrapper>
              <TransactionWrapper txHash={hash} status="pending">
                <div className="flex flex-col items-center space-y-2">
                  <div>Your transaction is being processed.</div>
                  <div>
                    <SpinnerLoader />
                  </div>
                  <div>
                    <Link
                      href={txHashLink(chainId, hash ?? "")}
                      target="_blank"
                      rel="noreferrer"
                      className="text-lime-500 transition-all duration-200 ease-in-out hover:underline"
                    >
                      View on block explorer
                    </Link>
                  </div>
                </div>
              </TransactionWrapper>
              <TransactionWrapper txHash={hash} status="error">
                <div className="flex flex-col items-center space-y-2">
                  <div>There was an error processing your transaction.</div>
                </div>
              </TransactionWrapper>
            </div>
          </DialogHeader>
          <TransactionWrapper txHash={hash}>
            {availableVaults && availableVaults?.length > 0 && (
              <>
                <DialogFooter>
                  <Button type="submit">Pay Back Debt</Button>
                </DialogFooter>
              </>
            )}
          </TransactionWrapper>
        </form>
      </DialogContent>
    </Dialog>
  )
}
