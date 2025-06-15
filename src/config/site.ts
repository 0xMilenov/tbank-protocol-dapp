import { SiteConfig } from "@/types"

import { env } from "@/env.mjs"

export const siteConfig: SiteConfig = {
  name: "TrustedStake Lend",
  description: "Unleashing the power of DeFi for the TAO ecosystem.",
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: "https://taobank.ai",
  },
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og_new.png`,
}
