import { useChainId } from "wagmi"

import { apiUrls } from "@/config/blockchain"

export default function useApiUrl(chainIdParam?: number ) {
  if (chainIdParam) {
    return apiUrls[chainIdParam as keyof typeof apiUrls] ?? apiUrls[1]
  }
  const chainId = useChainId()

  const apiUrl = apiUrls[chainId as keyof typeof apiUrls] ?? apiUrls[1]

  return apiUrl
}
