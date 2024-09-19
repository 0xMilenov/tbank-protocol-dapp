import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"

export const useTaoPrice = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["taoPrice"],
    staleTime: Infinity,
    queryFn: () =>
      // "https://price-api.taobank.ai/price/wrapped-tao"
      fetch(
        "https://api.dexscreener.com/latest/dex/tokens/0xf763bb342eb3d23c02ccb86312422fe0c1c17e94"
      ).then(async (res) => {
        const returnData = await res.json()
        return returnData.price
      }),
  })

  if (isPending) return undefined
  console.log(data, "DATA")
  return data
}
