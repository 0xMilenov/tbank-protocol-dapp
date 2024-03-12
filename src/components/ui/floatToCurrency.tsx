"use client"

import { useFormatter } from "next-intl"

type FloatToCurrencyProps = {
  children?: number | string
  currency?: string
}

export default function FloatToCurrency({
  currency,
  children,
}: FloatToCurrencyProps) {
  const format = useFormatter()

  if (children) {
    return format.number(parseFloat(children.toString()), {
      style: "currency",
      currency: "USD",
    })
  }

  return null
}
