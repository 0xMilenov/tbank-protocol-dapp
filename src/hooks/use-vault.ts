import { apiUrls } from "@/config/blockchain";
import { useCall, useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useCallback, useEffect, useRef, useState } from "react";

/*
{
"address": "0xcda4B3a813978C2d05276797957395131805412C",
"collaterals": [
"0x36B77a184bE8ee56f5E81C56727B20647A42e28E"
],
"vaultName": "MyVault2",
"owner": "0xE484A833e2b0516F5b3F851fDE3F462B365716Da",
"debt": "47533.230686101160778106",
"healthFactor": "1.060668075369645109",
"liquidationFactor": "1.42782240915144534",
"liquidationThreshold": "61793.20",
"redemptionFactor": "1.3",
"redemptionThreshold": "52206.93",
"borrowable": "2883.749621827112956998",
"tvl": "88229.715538874479036433",
"collateralInfo": [
{
"address": "0x36B77a184bE8ee56f5E81C56727B20647A42e28E",
"amount": "912.986",
"price": "96.638629221997357064",
"valueInUsd": "88229.715538874479036433",
"decimals": 18,
"symbol": "QNT",
"isRedeemable": true,
"maxWithdrawable": 52.22
}
]
}*/

export type VaultInfo = {
    address: string;
    collaterals: string[];
    vaultName: string;
    owner: string;
    debt: string;
    healthFactor: string;
    liquidationFactor: string;
    liquidationThreshold: string;
    redemptionFactor: string;
    redemptionThreshold: string;
    borrowable: string;
    tvl: string;
    collateralInfo: {
        address: string;
        amount: string;
        price: string;
        valueInUsd: string;
        decimals: number;
        symbol: string;
        isRedeemable: boolean;
        maxWithdrawable: string;
    }[];
};

export default function useVault(address: string, refetchInterval: number = 0) {
    const apiUrl = useApiUrl();

    const refetch = useCallback(() => {
        fetch(`${apiUrl}/vaults/${address}`)
            .then((res) => res.json())
            .then((data) => {
                if (data) {
                    setIsLoading(false);
                    setVault(data);
                }
            });
    }, [apiUrl, address]);


    const [vault, setVault] = useState<VaultInfo | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);



    useEffect(() => {
        refetch();
    }, [apiUrl, address]);

    useEffect(() => {
        let interval: any
        if (refetchInterval > 0) {
            interval = setInterval(() => {
                refetch();
            }, refetchInterval);
        }
        return () => clearInterval(interval);
    }, []);

    return { vault, isLoading, refetch }
}