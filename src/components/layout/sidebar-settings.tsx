"use client"

import { usePathname, useRouter } from "next/navigation"
import {
  Activity,
  ArrowRightLeft,
  BarChartBig,
  Database,
  FileText,
  LineChart,
  Users,
  Vault,
} from "lucide-react"

import SidebarButton from "../ui/sidebar-button"
import SidebarButtonMobile from "../ui/sidebar-button-mobile"

export type SidebarLink = {
  title: string
  href: string | string[]
  icon: React.ReactNode
  selected?: boolean
  isHome?: boolean
}

export const SidebarLinks = [
  {
    title: "Vaults",
    href: ["/vaults", "/vaults/create", "/vault/"],
    icon: <Vault />,
    isHome: true,
  },
  {
    title: "Staking",
    href: "/staking",
    icon: <Database />,
  },
  {
    title: "Statistics",
    href: "/statistics",
    icon: <Activity />,
  },
  {
    title: "Swap",
    href: "/swap",
    icon: <ArrowRightLeft />,
  },
  {
    title: "Docs",
    href: "https://docs.taobank.ai",
    icon: <FileText />,
  },
]

function urlStartsWith(href: string | string[], pathname: string) {
  if (Array.isArray(href)) {
    return href.some((link) => pathname.startsWith(link))
  }
  return pathname.startsWith(href)
}

export default function SidebarSettings({
  isMobile,
  onClick,
}: {
  isMobile: boolean
  onClick?: () => void
}) {
  const router = useRouter()
  const pathname = usePathname()
  if (isMobile) {
    return (
      <>
        {SidebarLinks.map((link, index) => (
          <SidebarButtonMobile
            key={index}
            icon={link.icon}
            onClick={() => {
              if (Array.isArray(link.href)) {
                router.push(link.href[0])
              } else router.push(link.href)
              if (onClick) onClick()
            }}
            selected={
              urlStartsWith(link.href, pathname) ||
              (pathname === "/" && link.isHome)
                ? true
                : false
            }
          >
            {link.title}
          </SidebarButtonMobile>
        ))}
      </>
    )
  } else {
    return (
      <>
        {SidebarLinks.map((link, index) => (
          <SidebarButton
            key={index}
            icon={link.icon}
            onClick={() => {
              if (Array.isArray(link.href)) {
                router.push(link.href[0])
              } else router.push(link.href)
              if (onClick) onClick()
            }}
            selected={
              urlStartsWith(link.href, pathname) ||
              (pathname === "/" && link.isHome)
                ? true
                : false
            }
          >
            {link.title}
          </SidebarButton>
        ))}
      </>
    )
  }
}
