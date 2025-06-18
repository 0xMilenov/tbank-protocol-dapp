import Image from "next/image"
import Link from "next/link"
import { FaDiscord, FaXTwitter } from "react-icons/fa6"
import { SiGitbook } from "react-icons/si"

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-transparent py-6">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center space-x-2">
          <Link className="flex items-center space-x-2" href="https://www.trustedstake.ai" target="_blank" rel="noopener noreferrer">
            <Image src="/emblem.png" alt="TrustedStake" width={32} height={32} />
            <Image
              src="/trustedstake-logo.png"
              alt="TrustedStake"
              width={120}
              height={32}
              className="hidden sm:block"
            />
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link
            href="https://app.trustedstake.ai"
            className="text-sm text-foreground hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Staking App
          </Link>
          <Link href="https://x.com/trustedstake" target="_blank" rel="noopener noreferrer">
            <FaXTwitter className="h-5 w-5 text-foreground" />
          </Link>
          <Link href="https://trustedstake.gitbook.io/trustedstake" target="_blank" rel="noopener noreferrer">
            <SiGitbook className="h-5 w-5 text-foreground" />
          </Link>
          <Link href="https://discord.gg/uzNJkvshv7" target="_blank" rel="noopener noreferrer">
            <FaDiscord className="h-5 w-5 text-foreground" />
          </Link>
        </div>
      </div>
    </footer>
  )
} 