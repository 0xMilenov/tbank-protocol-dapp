"use client"

import { createElement, useEffect, useState } from "react"
import { useChainId } from "wagmi"

import { apiUrls } from "@/config/blockchain"
import TokenIcon from "@/components/ui/token-icon"

import useApiUrl from "./use-api-url"

export type Collateral = {
  tokenName: string
  address: string
  mcr: number
  mlr: number
  decimals: number
  oracle: string
  oracleType: string
  borrowRate: number
  price?: string
  fixedPrice?: string
}

export default function useCollaterals() {
  const apiUrl = useApiUrl()
  const chainId = useChainId()

  const [collaterals, setCollaterals] = useState<Collateral[] | undefined>(
    undefined
  )
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch(`${apiUrl}/collaterals`)
      .then((res) => res.json())
      .then(async (data) => {
        let processedCollaterals
        if (chainId === 945) {
          // For Subtensor chain (945), use the fixed price
          processedCollaterals = data.map((collateral: Collateral) => ({
            ...collateral,
            price: collateral.fixedPrice,
          }))
        } else if (chainId === 1) {
          // For chain ID 1, fetch prices from API
          const pricePromises = data.map(async (collateral: Collateral) => {
            const price = await fetch(
              `${apiUrl}/collaterals/price/${collateral.address}`
            ).then((res) => res.json())
            return {
              ...collateral,
              price: price.priceHuman,
            }
          })
          processedCollaterals = await Promise.all(pricePromises)
        } else {
          // Handle unsupported chain IDs
          throw new Error(`Unsupported chain ID: ${chainId}`)
        }

        setCollaterals(processedCollaterals)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching collaterals:", error)
        setIsLoading(false)
      })
  }, [apiUrl, chainId])

  return { collaterals, isLoading }
}
