import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";

export type VaultList = {
    address: string;
    url: string;
    debt: string;
    debtHuman: string;
    collaterals: string[];
    vaultOwner: string;
    tvl: string;
    version: string;
    healthFactor: string;
    liquidationFactor: string;
    name: string
}

export default function useVaultsList() {
    const apiUrl = useApiUrl();

    const [vaults, setVaults] = useState<VaultList[] | undefined>(undefined);

    useEffect(() => {
        fetch(`${apiUrl}/vaults/overview`)
            .then((res) => res.json())
            .then((data) => setVaults(data));
    }, [apiUrl]);

    return { vaults: vaults, isLoading: !vaults };
}