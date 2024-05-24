import { useChainId } from "wagmi"

import { apiUrls } from "@/config/blockchain"

export default function useApiUrl() {
  const chainId = useChainId()

  const apiUrl = apiUrls[chainId as keyof typeof apiUrls] ?? apiUrls[421614]

  return apiUrl
}
