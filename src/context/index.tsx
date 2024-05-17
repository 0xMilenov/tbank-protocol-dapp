"use client"

import React, { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createWeb3Modal } from "@web3modal/wagmi/react"
import { State, WagmiProvider } from "wagmi"
import { arbitrum } from "wagmi/chains"

import { config, projectId } from "@/config/blockchain"

// Setup queryClient
const queryClient = new QueryClient()

if (!projectId) throw new Error("Project ID is not defined")

// Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: false, // Optional - defaults to your Cloud configuration,
  themeVariables: {
    "--w3m-color-mix": "#000000",
    "--w3m-accent": "#3FEAC1",
    "--w3m-border-radius-master": "1px",
    "--w3m-font-family": "Inter, sans-serif",
  },
  themeMode: "dark",
  tokens: {
    42161: {
      address: "0x966570A84709D693463CDD69dCadb0121b2C9d26",
      image: "https://app.taobank.ai/logo.png",
    },
  },
})

export function ContextProvider({
  children,
  initialState,
}: {
  children: ReactNode
  initialState?: State
}) {
  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}
