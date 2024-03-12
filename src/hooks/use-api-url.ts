import { apiUrls } from "@/config/blockchain";
import { useChainId } from "wagmi";

export default function useApiUrl() {
    const chainId = useChainId();

    const apiUrl = apiUrls[chainId as keyof typeof apiUrls] ?? apiUrls[421614];

    return apiUrl;
}