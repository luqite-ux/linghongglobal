/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-c7a22068052144a5805830c30d280128.r2.dev',
      },
    ],
  },
}

export default nextConfig
