"use client"

import Image, { StaticImageData } from "next/image"
import DAI from "@/assets/icons/dai.svg"
import WETH from "@/assets/icons/eth.svg"
import LINK from "@/assets/icons/link.svg"
import MATIC from "@/assets/icons/matic.svg"
import PAXG from "@/assets/icons/paxg.svg"
import QNT from "@/assets/icons/qnt.svg"
import SUSHI from "@/assets/icons/sushi.svg"
import TBANK from "@/assets/icons/tbank.webp"
import taoUSD from "@/assets/icons/tusd.svg"
import UNI from "@/assets/icons/uniswap.svg"
import USDC from "@/assets/icons/usdc.svg"
import USDT from "@/assets/icons/usdt.svg"

type TokenIconProps = {
  symbol: string | undefined
  width?: number
  height?: number
}

export default function TokenIcon({
  symbol,
  width = 24,
  height = 24,
}: TokenIconProps) {
  const icons: { [key: string]: string | StaticImageData } = {
    QNT: QNT,
    USDC: USDC,
    USDT: USDT,
    DAI: DAI,
    SUSHI: SUSHI,
    UNI: UNI,
    PAXG: PAXG,
    LINK: LINK,
    WETH: WETH,
    "USDC.e": USDC,
    MATIC: MATIC,
    WMATIC: MATIC,
    "WETH.e": WETH,
    "DAI.e": DAI,
    "USDT.e": USDT,
    taoUSD: taoUSD,
    TBANK: TBANK,
  }

  if (!symbol) {
    return null
  }

  if (icons[symbol]) {
    return (
      <Image src={icons[symbol]} alt={symbol} width={width} height={height} />
    )
  }

  return null
}
