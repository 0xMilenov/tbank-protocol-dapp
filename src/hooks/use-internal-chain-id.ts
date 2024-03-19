import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";

export default function useInternalChainId() {
    const chainId = useChainId();

    let internalChainId = chainId;

    // must be one of the keys in apiUrls, otherwise revert to 137

    if (!(chainId in apiUrls)) {
        internalChainId = 42161;
    }

    return internalChainId;
}