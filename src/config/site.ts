import { SiteConfig } from "@/types"

import { env } from "@/env.mjs"

export const siteConfig: SiteConfig = {
  name: "TaoBank",
  description:
    "Zero Interest Rate Lending Protocol for crypto and on-chain RWA safeguarded by enterprise-grade security",
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: "https://3adao.org",
  },
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og.png`,
}