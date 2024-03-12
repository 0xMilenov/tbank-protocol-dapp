"use client";

import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { createElement, useEffect, useState } from "react";
import TokenIcon from "@/components/ui/token-icon";
export type Collateral = {
    tokenName: string;
    address: string;
    mcr: number;
    mlr: number;
    decimals: number;
    oracle: string;
    oracleType: string;
    borrowRate: number;
    price?: string;
};

export default function useCollaterals() {
    const apiUrl = useApiUrl();

    const [collaterals, setCollaterals] = useState<Collateral[] | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        fetch(`${apiUrl}/collaterals`)
            .then((res) => res.json())
            .then(async (data) => {
                const pricePromises = data.map(async (collateral: Collateral) => {
                    const price = await fetch(`${apiUrl}/collaterals/price/${collateral.address}`).then((res) => res.json());
                    return {
                        ...collateral,
                        price: price.priceHuman
                    }
                });

                const collateralsWithPrice = await Promise.all(pricePromises);
                setIsLoading(false);
                setCollaterals(collateralsWithPrice);

            });
    }, [apiUrl]);

    return { collaterals, isLoading }
}