"use client"

import React, { ReactNode } from "react"
import WTAO from "@/assets/taologo.png"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createWeb3Modal } from "@web3modal/wagmi/react"
import { State, WagmiProvider } from "wagmi"

import { config, projectId, subtensor } from "@/config/blockchain"

// Setup queryClient
const queryClient = new QueryClient()

if (!projectId) throw new Error("Project ID is not defined")

// Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: false,
  themeVariables: {
    "--w3m-color-mix": "#4169E1",
    "--w3m-accent": "#4169E1",
    "--w3m-border-radius-master": "1px",
    "--w3m-font-family": "Inter, sans-serif",
    "--w3m-font-size-master": "8px",
  },
  chainImages: {
    [subtensor.id]: WTAO.src,
  },
  themeMode: "dark",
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
