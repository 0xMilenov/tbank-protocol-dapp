import useApiUrl from "./use-api-url";
import { useEffect, useState } from "react";
import useInternalChainId from "./use-internal-chain-id";
import useAbi from "./use-abi";
import { UseReadContractsReturnType, useReadContracts } from "wagmi";
import { Abi } from "viem";

export type VaultsByUserList = {
    address: `0x${string}` | undefined;
    name: string | undefined;
    debt: bigint | undefined;
}

export type VaultsByUserApi = {
    address: `0x${string}`;
    url: string;
}

export default function useVaultsByUser(user: `0x${string}`) {
    const apiUrl = useApiUrl();
    const internalChainId = useInternalChainId();
    const vaultAbi = useAbi("Vault");

    const [apiVaults, setApiVaults] = useState<VaultsByUserApi[] | undefined>(undefined);

    let vaults: VaultsByUserList[] | undefined;

    useEffect(() => {
        if (user) {
            fetch(`${apiUrl}/vaultsByUser/${user}`)
                .then((res) => res.json())
                .then((data) => setApiVaults(data));
        }
    }, [apiUrl, user]);


    const results = useReadContracts({
        contracts: apiVaults?.map((vault) => {
            return {
                abi: vaultAbi?.abi as Abi,
                address: vault.address,
                chainId: internalChainId,
                functionName: "name"
            }
        }),
        query: {
            refetchInterval: 5000,
        }
    });

    const resultsDebt = useReadContracts({
        contracts: apiVaults?.map((vault) => {
            return {
                abi: vaultAbi?.abi as Abi,
                address: vault.address,
                chainId: internalChainId,
                functionName: "debt"
            }
        }),
        query: {
            refetchInterval: 5000,
        }
    });

    if (results.data && results.data.length > 0 && resultsDebt.data && resultsDebt.data.length > 0) {
        vaults = results.data?.map((vault, index) => {
            return {
                address: apiVaults?.[index].address,
                name: vault?.result as string,
                debt: resultsDebt.data?.[index].result as bigint
            }

        });
    }


    return { vaults: vaults, isLoading: !vaults };
}