"use client";

import { useEffect, useState } from "react";
import useApiUrl from "./use-api-url";
import useInternalChainId from "./use-internal-chain-id";
import useAbi from "./use-abi";
import { UseReadContractReturnType, useAccount, useBalance, useReadContract, useReadContracts } from "wagmi";
import { erc20Abi } from "viem";
import { nativeWrappedTokens } from "@/config/blockchain";

export default function useCashBackPoolRealTime(customAddress: `0x${string}` = "0x") {

    const { address } = useAccount();
    const TBankStakingAbi = useAbi("TBANKStaking");
    const chainId = useInternalChainId();

    const results = useReadContracts({
        contracts: [
            {
                abi: TBankStakingAbi?.abi,
                address: TBankStakingAbi?.address,
                functionName: "stakes",
                args: [(customAddress !== "0x") ? customAddress : (address ?? "0x")],
                chainId: chainId,
            },
            {
                abi: TBankStakingAbi?.abi,
                address: TBankStakingAbi?.address,
                functionName: "getUnpaidStableCoinGain",
                args: [(customAddress !== "0x") ? customAddress : (address ?? "0x")],
                chainId: chainId,
            },
        ],
        query: {
            refetchInterval: 5000,
            refetchIntervalInBackground: true,
        }
    });

    const stake = results.data?.[0].result as bigint;
    const rewards = results.data?.[1].result as bigint;

    return {
        stake,
        rewards,
        isLoading: results.isLoading,
    }
}