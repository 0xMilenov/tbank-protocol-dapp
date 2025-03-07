import { useChainId } from "wagmi"

import { apiUrls } from "@/config/blockchain"

export default function useInternalChainId() {
  const chainId = useChainId()

  let internalChainId = chainId

  if (!(chainId in apiUrls)) {
    internalChainId = 964
  }

  return internalChainId
}
