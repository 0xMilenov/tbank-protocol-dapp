import { LiFiWidget, WidgetConfig } from "@lifi/widget"

export default function SwapWidget() {
  const widgetConfig: WidgetConfig = {
    integrator: "TaoBank",
    chains: {
      allow: [1],
    },
    bridges: {
      allow: [],
    },
    containerStyle: {
      width: "100%",
      maxWidth: "fit-content",
    },
    tokens: {
      featured: [
        {
          address: "0x58c7B2828e7F2B2CaA0cC7fEef242fA3196d03df",
          symbol: "TBANK",
          decimals: 18,
          chainId: 1,
          name: "TaoBank",
          logoURI: "/tbank-logo.png",
        },
      ],
    },
  }
  return <LiFiWidget config={widgetConfig} integrator="TaoBank" />
}
