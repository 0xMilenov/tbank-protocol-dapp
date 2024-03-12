"use client";

import { useEffect, useState } from "react";
import useApiUrl from "./use-api-url";
import useInternalChainId from "./use-internal-chain-id";
import useAbi from "./use-abi";
import { UseReadContractReturnType, useAccount, useBalance, useReadContract, useReadContracts } from "wagmi";
import { erc20Abi } from "viem";
import { nativeWrappedTokens } from "@/config/blockchain";

export default function useStabilityPoolRealTime(customAddress: `0x${string}` = "0x") {

    const { address } = useAccount();
    const stabilityPoolAbi = useAbi("StabilityPool");
    const chainId = useInternalChainId();

    const results = useReadContracts({
        contracts: [
            {
                abi: stabilityPoolAbi?.abi,
                address: stabilityPoolAbi?.address,
                functionName: "deposits",
                args: [(customAddress !== "0x") ? customAddress : (address ?? "0x")],
                chainId: chainId,
            },
            {
                abi: stabilityPoolAbi?.abi,
                address: stabilityPoolAbi?.address,
                functionName: "getDepositorTBANKGain",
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