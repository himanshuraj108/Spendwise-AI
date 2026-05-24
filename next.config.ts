import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // Enable server actions
  },
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
