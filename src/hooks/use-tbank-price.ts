import { useQuery } from "@tanstack/react-query"

const GC_TIME = 1000 * 60 * 5
const STALE_TIME = 1000 * 30

export const useTBankPrice = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["taoBankPrice"],
    queryFn: async () => {
      const response = await fetch(
        "https://api.dexscreener.com/latest/dex/pairs/ethereum/0x0f88a9D642FA9283338e1eC4496E7dC72714831a"
      )
      if (!response.ok) {
        throw new Error("Failed to fetch tao price")
      }
      const data = await response.json()
      console.log("data", data)
      return data.pairs[0].priceUsd
    },
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
    retry: 3,
  })

  if (isLoading) return undefined
  if (error) console.error("Error fetching tao price:", error)
  return data
}
