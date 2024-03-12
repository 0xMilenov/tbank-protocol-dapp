"use client";

import { useEffect, useState } from "react";
import useApiUrl from "./use-api-url";
import { Abi } from "viem";

export type ApiAbi = {
    address: `0x${string}`;
    abi: unknown[] | Abi;
};

export default function useAbi(abiName: string) {
    const apiUrl = useApiUrl();

    const [apiAbi, setApiAbi] = useState<ApiAbi | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        fetch(`${apiUrl}/abi/${abiName}`)
            .then((res) => res.json())
            .then(async (data) => {

                setIsLoading(false);
                setApiAbi(data);

            });
    }, [apiUrl, abiName]);

    return { ...apiAbi, isLoading }
}