import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ext.same-assets.com",
      },
    ],
    // or, if you prefer the simpler style:
    // domains: ["ext.same-assets.com"],
  },
}

export default nextConfig
