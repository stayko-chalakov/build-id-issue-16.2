import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  deploymentId: 'deployment-id-123',
  generateBuildId: () => 'build-id-123',
};

export default nextConfig;
