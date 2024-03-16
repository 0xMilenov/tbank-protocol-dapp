import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";


export type VaultsUnderHealthFactorLimit = {
    address: string;
    url: string;
    healthFactor: number;
    healthFactorLimit: number;
};

export type Statistics = {
    tvl: string;
    circulatingtaoUSD: string;
    tusdInStabilityPool: string;
    TBANKinCashbackPool: string;
    totalProtocolFees: string;
    totalVaultsCreated: number;
    avgCollateralPerVault: string;
    avgDebtPerVault: string;
    collateralBackingPerTusd: string;
    maxDebtPerHour: string;
    tusdLeftToBorrowInCurrentHour: string;
    tusdHardCap: string;
    currentDebtCeilingPercentage: string;
    healthFactor: {
        min: number;
        max: number;
        avg: number;
        redemptionLimit: string;
    };
    vaultsUnderHealthFactorLimit: VaultsUnderHealthFactorLimit[];
    collateralData: {
        tokenName: string;
        address: string;
        mcr: number;
        mlr: number;
        decimals: number;
        oracle: string;
        oracleType: string;
        borrowRate: number;
        cap: number;
        capUsage: number;
        capUsagePercentage: string;
        price: string;
        capInUsd: number;
        capUsageInUsd: number;
    }[];
};

export default function useStatistics() {
    const apiUrl = useApiUrl();

    const [statistics, setStatistics] = useState<Statistics | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        fetch(`${apiUrl}/protocolStats`)
            .then((res) => res.json())
            .then((data) => {
                if (data.data) {
                    setIsLoading(false);
                    setStatistics(data.data[0].data);
                }
            });
    }, [apiUrl]);

    return { statistics, isLoading }
}