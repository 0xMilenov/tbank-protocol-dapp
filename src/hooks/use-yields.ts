import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";
import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";

export default function useYields() {
    const apiUrl = useApiUrl();

    const [yields, setYields] = useState<Object | undefined>(undefined);

    useEffect(() => {
        fetch(`${apiUrl}/yields/overview`)
            .then((res) => res.json())
            .then((data) => setYields(data));
    }, [apiUrl]);

    let formattedYields: any[] = [];

    if (yields) {
        const yieldsKeys = Object.keys(yields);

        for (let i = 0; i < yieldsKeys.length; i++) {
            const key = yieldsKeys[i];
            formattedYields = [...formattedYields, ...yields[key as keyof object]];
        }
    }
    return { yields: formattedYields, isLoading: !yields }
}