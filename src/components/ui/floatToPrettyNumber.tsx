"use client"

import { useFormatter } from "next-intl"

type FloatToCurrencyProps = {
  children?: number | string
  style?: "decimal" | "currency" | "unit" | "percent" | undefined
}

export default function FloatToPrettyNumber({
  children,
  style = "decimal",
}: FloatToCurrencyProps) {
  const format = useFormatter()

  if (children) {
    return format.number(parseFloat(children.toString()), {
      style,
    })
  }

  return null
}
