import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";

export type Prices = {
    TBANK: number;
    TUSD: number;
};

export default function usePrices() {
    const apiUrl = useApiUrl();

    const [prices, setPrices] = useState<Prices | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        fetch(`${apiUrl}/prices`)
            .then((res) => res.json())
            .then((data) => {
                if (data) {
                    setIsLoading(false);
                    setPrices(data);
                }
            });
    }, [apiUrl]);

    return { prices, isLoading }
}