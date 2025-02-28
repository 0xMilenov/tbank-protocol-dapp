import "@/styles/globals.css"
import "@rainbow-me/rainbowkit/styles.css"

import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { ContextProvider } from "@/context"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import Header from "@/components/layout/header"
import SidebarDesktop from "@/components/layout/sidebar-desktop"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

interface RootLayoutProps {
  children: React.ReactNode
}

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url.base),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url.base,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "black" }],
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "orange-gradient-bg min-h-screen antialiased",
          inter.className
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ContextProvider>
            <div
              className="pointer-events-none absolute inset-0 bg-center bg-repeat opacity-[5%]"
              style={{
                backgroundImage: "url('/assets/bg-tile.png')",
                backgroundSize: "10px 10px",
              }}
            ></div>
            <div className="flex min-h-screen flex-col">
              <div className="w-full bg-blue-600 px-3 py-2 text-center text-sm font-medium text-white">
                ⚠️ There is an issue affecting the TBANK Staking
                contract(&apos;Rewards&apos;), please unstake and wait for V2.
                Please read this announcement inside{" "}
                <a
                  href="https://t.me/taobnk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline hover:text-white/80"
                >
                  our telegram
                </a>
                .
              </div>
              <div className="-mt-4">
                <Header />
              </div>
              <div className="flex flex-1">
                <div className="main-content min-h-full flex-1 bg-background">
                  {children}
                </div>
              </div>
            </div>
          </ContextProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
