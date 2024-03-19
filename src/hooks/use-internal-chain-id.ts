import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";

export default function useInternalChainId() {
    const chainId = useChainId();

    let internalChainId = chainId;

    if (!(chainId in apiUrls)) {
        internalChainId = 42161;
    }

    return internalChainId;
}