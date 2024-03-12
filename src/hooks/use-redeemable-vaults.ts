import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";

/*
[
{
"address": "0xecF9173249EC21821a4f843eFD8FC0412d39C7a3",
"debt": "418985463830101024",
"debtHuman": "418985463830.101024",
"owner": "0x109861a2A539ddB151eE591588a14CF86309e4E5",
"collateralAmount": "500000",
"collateralAmountHuman": "0.5",
"collateralValue": "460913380346607669",
"collateralValueHuman": "460913380346.607669",
"collateralToken": "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
"collateralTokenSymbol": "USDC",
"maxReedemable": "454516",
"maxReedemableHuman": "0.454516",
"price": {
"priceInWei": "921826760693215339",
"priceHuman": "0.921826760693215339"
},
"url": "/vaults/0xecF9173249EC21821a4f843eFD8FC0412d39C7a3"
}
]
*/

export type RedeemableVault = {
    address: string;
    debt: string;
    debtHuman: string;
    owner: string;
    collateralAmount: string;
    collateralAmountHuman: string;
    collateralValue: string;
    collateralValueHuman: string;
    collateralToken: string;
    collateralTokenSymbol: string;
    maxReedemable: string;
    maxReedemableHuman: string;
    price: {
        priceInWei: string;
        priceHuman: string;
    };
    url: string;
};

export default function useRedeemableVaults() {
    const apiUrl = useApiUrl();

    const [redeemableVaults, setRedeemableVaults] = useState<RedeemableVault[] | undefined>(undefined);

    useEffect(() => {
        fetch(`${apiUrl}/redeemableVaults`)
            .then((res) => res.json())
            .then((data) => setRedeemableVaults(data));
    }, [apiUrl]);

    return { redeemableVaults, isLoading: !redeemableVaults }
}