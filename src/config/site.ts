import { SiteConfig } from "@/types"

import { env } from "@/env.mjs"

export const siteConfig: SiteConfig = {
  name: "TrustedStake",
  description: "Unleashing the power of DeFi for the TAO ecosystem.",
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: "https://trustedstake.ai",
  },
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/apple-touch-icon.png`,
}
