import { useAccount, useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";

export type CashbackPoolStakingOverview = {
    totalTBANKStakedBN: string;
    totalTBANKStakedHuman: string;
    totalTBANKStakedUsdoValueBN: string;
    totalTBANKStakedUsdoValueHuman: string;
    totalTusdRewardsBN: string;
    totalTusdRewardsHuman: string;
    APR: string;
    stakers: {
        address: string;
        amount: string;
    }[];
};


export default function useCashBackPool() {
    const apiUrl = useApiUrl();
    const chainId = useChainId();
    const { address } = useAccount();

    const [cashBackPoolOverview, setCashBackPoolOverview] = useState<CashbackPoolStakingOverview | undefined>(undefined);

    useEffect(() => {
        fetch(`${apiUrl}/a3a_staking/overview`)
            .then((res) => res.json())
            .then((data) => setCashBackPoolOverview(data));
    }, [apiUrl, address, chainId]);

    return { cashBackPoolOverview, isLoading: !cashBackPoolOverview }
}