import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  trailingSlash: false,
  outputFileTracingIncludes: {
    '/api/media/hero': ['./private-media/**'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

export default nextConfig
