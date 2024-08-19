"use client"

import Image, { StaticImageData } from "next/image"
import DAI from "@/assets/icons/dai.svg"
import WETH from "@/assets/icons/eth.svg"
import CAMELOT from "@/assets/icons/grail.svg"
import LINK from "@/assets/icons/link.svg"
import MATIC from "@/assets/icons/matic.svg"
import METAMASK from "@/assets/icons/metamask.svg"
import PAXG from "@/assets/icons/paxg.svg"
import QNT from "@/assets/icons/qnt.svg"
import RAM from "@/assets/icons/ram.png"
import stTAO from "@/assets/icons/stTAO.png"
import SUSHI from "@/assets/icons/sushi.svg"
import TBANK from "@/assets/icons/taobank-white.png"
import taoUSD from "@/assets/icons/taousd-white.svg"
import TPAD from "@/assets/icons/tpad.webp"
import UNI from "@/assets/icons/uniswap.svg"
import USDC from "@/assets/icons/usdc.svg"
import USDT from "@/assets/icons/usdt.svg"
import WQUIL from "@/assets/icons/wquil.png"
import WTAO from "@/assets/icons/wtao.svg"

type TokenIconProps = {
  symbol: string | undefined
  width?: number
  height?: number
  invert?: boolean
}

export default function TokenIcon({
  symbol,
  width = 24,
  height = 24,
  invert = false,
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
    metamask: METAMASK,
    wTAO: WTAO,
    WTAO: WTAO,
    camelot: CAMELOT,
    TPAD: TPAD,
    RAM: RAM,
    WQUIL: WQUIL,
    stTAO: stTAO,
    STTAO: stTAO,
  }

  if (!symbol) {
    return null
  }

  if (icons[symbol]) {
    return (
      <Image
        src={icons[symbol]}
        alt={symbol}
        width={width}
        height={height}
        className={`${invert === true ? "invert" : ""}`}
      />
    )
  }

  return null
}
