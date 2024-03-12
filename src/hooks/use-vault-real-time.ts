"use client";

import { useEffect, useState } from "react";
import useApiUrl from "./use-api-url";
import useInternalChainId from "./use-internal-chain-id";
import useAbi from "./use-abi";
import { UseReadContractReturnType, useReadContract, useReadContracts } from "wagmi";
import { ADDRESS_ZERO } from "@/config/blockchain";

export default function useVaultRealTime(address: `0x${string}`) {

    const internalChainId = useInternalChainId();

    const vaultAbi = useAbi("Vault");
    const vaultBorrowRateAbi = useAbi("VaultBorrowRate");
    const vaultFactoryAbi = useAbi("VaultFactory");
    const TBANKStakingAbi = useAbi("TBANKStaking");

    const vaultContract = {
        abi: vaultAbi?.abi,
        address: address,
        chainId: internalChainId,
    };

    const vaultBorrowRateContract = {
        abi: vaultBorrowRateAbi?.abi,
        address: vaultBorrowRateAbi?.address,
        chainId: internalChainId,
    };

    const vaultFactoryContract = {
        abi: vaultFactoryAbi?.abi,
        address: vaultFactoryAbi?.address,
        chainId: internalChainId,
    };

    const TBANKStakingContract = {
        abi: TBANKStakingAbi?.abi,
        address: TBANKStakingAbi?.address,
        chainId: internalChainId,
    };


    const results = useReadContracts({
        contracts: [
            {
                ...vaultContract,
                functionName: "debt"
            },
            {
                ...vaultContract,
                functionName: "vaultOwner"
            },
            {
                ...vaultBorrowRateContract,
                functionName: "getBorrowRate",
                args: [address],
            },
            {
                ...vaultContract,
                functionName: "borrowableWithDiff",
                args: [ADDRESS_ZERO, 0, 0, false],
            }
        ],
        query: {
            refetchInterval: 5000,
            refetchIntervalInBackground: true,
        }
    });

    const cashback = useReadContract({
        ...TBANKStakingContract,
        functionName: "getUnpaidStableCoinGain",
        args: [results.data?.[1].result],
        query: {
            refetchInterval: 5000,
            refetchIntervalInBackground: true,
        }
    });

    return {
        debt: results.data?.[0].result as bigint,
        vaultOwner: results.data?.[1].result,
        borrowRate: results.data?.[2].result as bigint,
        borrowable: results.data?.[3].result as bigint[],
        cashback: cashback.data,
        isLoading: results.isLoading || cashback.isLoading,
    }
}