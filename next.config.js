// in next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ["@lifi/widget", "@lifi/wallet-management"],
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding")
    return config
  },
  output: "standalone",
  images: {
    unoptimized: true,
  },
  experimental: {
    appDir: true,
  },
  runtime: "nodejs",
  output: "standalone",
}

module.exports = nextConfig
