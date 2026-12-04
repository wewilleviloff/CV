import type { NextConfig } from "next"

const isProduction = process.env.NODE_ENV === "production"

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isProduction ? "/CV" : "",
  assetPrefix: isProduction ? "/CV/" : undefined,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
