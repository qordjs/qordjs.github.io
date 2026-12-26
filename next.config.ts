import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // GitHub Pages가 /projects/<slug>/를 바로 찾도록 index.html로 내보낸다.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
