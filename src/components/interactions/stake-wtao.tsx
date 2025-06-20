import Link from "next/link"

import useInternalChainId from "@/hooks/use-internal-chain-id"

import CalendarComponent from "./calendar"
import StakeInfo from "./wtao-stake-info"
import WtaoStakingSection from "./wtao-staking-section"

export default function StakeWtao() {
  const chainId = useInternalChainId()
  return (
    <div className="flex w-full flex-col items-start justify-between md:flex-row md:items-start md:space-x-2 lg:space-x-4">
      <div className="absolute left-0 top-[5.75rem] flex w-full flex-col items-center justify-center gap-6 py-1 text-center">
        <div
          className="flex items-center justify-center
					rounded-xl border-[0.5px] border-[#4169E1] border-opacity-20 bg-opacity-20 px-2 py-[4px] backdrop-blur-sm"
        >
          {/* <Link
            href={"/staking/tao"}
            className="rounded-lg p-2 text-[#4169E1] opacity-80"
          >
            Stake taoUSD
          </Link> */}
          {/* <Link
            href={"/staking/tbank"}
            className="rounded-lg p-2 text-[#4169E1] opacity-80"
          >
            Stake TBANK
          </Link> */}
          <Link
            href={"/staking/wtao"}
            className="rounded-lg bg-white bg-opacity-[10%] px-2 py-[5px] text-[#4169E1] opacity-80"
          >
            Stake WTAO
          </Link>
          <a
            href="https://app.trustedstake.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-2 text-[#4169E1] opacity-80"
          >
            Stake TAO
          </a>
        </div>
      </div>
      <WtaoStakingSection />
      <div className="flex w-[20rem] flex-col items-center justify-start gap-4 pt-4 text-base md:w-1/2 md:pt-0">
        <StakeInfo />
        <CalendarComponent />
      </div>
    </div>
  )
}
