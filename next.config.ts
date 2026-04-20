import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://learn.smktelkom-mlg.sch.id/toko/api/:path*',
      },
    ]
  },
}

export default nextConfig;
