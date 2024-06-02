import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"

export const useTaoPrice = () => {
  const { isPending, error, data } = useQuery({
    queryKey: ["taoPrice"],
    staleTime: Infinity,
    queryFn: () =>
      fetch("https://price-api.taobank.ai/price/wrapped-tao").then(
        async (res) => {
          const returnData = await res.json()
          return returnData.price
        }
      ),
  })

  if (isPending) return undefined
  return data
}
