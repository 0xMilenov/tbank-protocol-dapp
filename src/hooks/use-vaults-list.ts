import { useEffect, useState } from "react"
import { useChainId } from "wagmi"

import useApiUrl from "./use-api-url"

export type VaultList = {
  address: string
  url: string
  debt: string
  debtHuman: string
  collaterals: string[]
  vaultOwner: string
  tvl: string
  version: string
  healthFactor: string
  liquidationFactor: string
  name: string
}

export default function useVaultsList() {
  const apiUrl = useApiUrl()
  const chainId = useChainId()
  const [vaults, setVaults] = useState<VaultList[] | undefined>(undefined)
  const [vaultsTvl, setVaultsTvl] = useState<number | undefined>(undefined)
  const [vaultsTvl964, setVaultsTvl964] = useState<number | undefined>(
    undefined
  )

  useEffect(() => {
    fetch(`${apiUrl}/vaults/overview`)
      .then((res) => res.json())
      .then((data) => {
        setVaults(data)
        // Calculate vaults TVL
        const vaultsTvl = data.reduce((sum: number, vault: VaultList) => {
          const vaultTvl = parseFloat(vault.tvl) || 0
          return sum + vaultTvl
        }, 0)
        setVaultsTvl(vaultsTvl)
      })
  }, [apiUrl])

  useEffect(() => {
    if (chainId === 964) {
      fetch(`https://mainnet.zyntek.xyz/vaults/overview`)
        .then((res) => res.json())
        .then((data) => {
          // Calculate vaults TVL
          const vaultsTvl = data.reduce((sum: number, vault: VaultList) => {
            const vaultTvl = parseFloat(vault.tvl) || 0
            return sum + vaultTvl
          }, 0)
          setVaultsTvl964(vaultsTvl)
        })
    }
  }, [apiUrl])

  return {
    vaults: vaults,
    vaultsTvl: vaultsTvl,
    vaultsTvl964: vaultsTvl964,
    isLoading: !vaults,
  }
}
