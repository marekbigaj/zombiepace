import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: 'cms.zombiepace.com',
      },
      {
        hostname: 'picsum.photos',
      },
    ],
  },
}

export default nextConfig
