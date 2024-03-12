"use client"

import React, { ReactNode } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createWeb3Modal } from "@web3modal/wagmi/react"
import { State, WagmiProvider } from "wagmi"

import { config, projectId } from "@/config/blockchain"

// Setup queryClient
const queryClient = new QueryClient()

if (!projectId) throw new Error("Project ID is not defined")

// Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: true, // Optional - defaults to your Cloud configuration,
  tokens: {
    137: {
      address: "0xA0e4c84693266a9d3BBef2f394B33712c76599Ab",
      image: "https://dapp.3adao.org/tusdlogo.webp",
    },
    59140: {
      address: "0x3F817b28Da4940F018C6b5c0A11C555ebB1264f9",
      image: "https://dapp.3adao.org/tusdlogo.webp",
    },
  },
  chainImages: {
    137: "https://dapp.3adao.org/polygon.svg",
    59140: "https://linea.build/apple-touch-icon.png",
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
