"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { LiFiWidget, WidgetConfig } from "@lifi/widget"

import useInternalChainId from "@/hooks/use-internal-chain-id"
import PageTopNav from "@/components/ui/page-top-nav"
import ProgressBar from "@/components/ui/progress-bar"

const LiFiWidgetNext = dynamic(() => import("../../components/swap-widget"), {
  ssr: false,
  loading: () => <ProgressBar />,
})
export default function Swap() {
  return (
    <>
      <PageTopNav>Swap</PageTopNav>
      <div className="container items-center px-0 text-center text-sm sm:mt-20 sm:p-10">
        <LiFiWidgetNext />
      </div>
    </>
  )
}
