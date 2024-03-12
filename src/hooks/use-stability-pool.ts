import { apiUrls } from "@/config/blockchain";
import { useAccount, useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";
import useAbi from "./use-abi";

/*
{
"totalTusdStaked": "8725680011224911084425",
"totalTusdStakedHuman": "8725.680011224911084425",
"totalTBANKRewards": "115414989424209237998120",
"totalTBANKRewardsHuman": "115414.98942420923799812",
"totalTBANKRewardsInUsdo": "493422054090652773065",
"totalTBANKRewardsInUsdoHuman": "493.422054090652773065",
"APR": "17.77",
"stakers": [
{
"address": "0x0d7D868F80e9Cb25CB6669c7d76Ba5e712cb1D52",
"amount": "3700.0"
},
{
"address": "0x7654f466411382B33f20cE8B6eeA761383230f2A",
"amount": "2267.0"
},
*/


export type StabilityPoolOverview = {
    totalTusdStaked: string;
    totalTusdStakedHuman: string;
    totalTBANKRewards: string;
    totalTBANKRewardsHuman: string;
    totalTBANKRewardsInUsdo: string;
    totalTBANKRewardsInUsdoHuman: string;
    APR: string;
    stakers: {
        address: string;
        amount: string;
    }[];
};


export default function useStabilityPool() {
    const apiUrl = useApiUrl();
    const chainId = useChainId();
    const { address } = useAccount();

    const [stabilityPoolOverview, setStabilityPoolOverview] = useState<StabilityPoolOverview | undefined>(undefined);

    useEffect(() => {
        fetch(`${apiUrl}/stability_pool/overview`)
            .then((res) => res.json())
            .then((data) => setStabilityPoolOverview(data));
    }, [apiUrl, address, chainId]);

    return { stabilityPoolOverview, isLoading: !stabilityPoolOverview }
}