import { useQuery } from "@tanstack/react-query"

const GC_TIME = 1000 * 60 * 5 // 5 minutes
const STALE_TIME = 1000 * 30 // 30 seconds

export const useTaoPrice = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["taoPrice"],
    queryFn: async () => {
      const response = await fetch(
        "https://api.dexscreener.com/latest/dex/pairs/ethereum/0xf763bb342eb3d23c02ccb86312422fe0c1c17e94"
      )
      if (!response.ok) {
        throw new Error("Failed to fetch tao price")
      }
      const data = await response.json()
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
