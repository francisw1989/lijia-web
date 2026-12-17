import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  // Merge all client JS chunks into a single file to cut CDN request count.
  // (Turbopack has no equivalent option, so build uses --webpack.)
  webpack(config, { webpack }) {
    config.plugins.push(
      new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 1 })
    );
    return config;
  },
  images: {
    // 所有图片直连浏览器：CF 会拦截 Next 服务端拉取 images.wangsanshui.com，
    // 且 /_next/image 优化请求会打回 Vercel 计数。关闭优化可降 CDN 且避免裂图。
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.wangsanshui.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/about/news',
        destination: '/events',
        permanent: true,
      },
      {
        source: '/about/news/:id',
        destination: '/events/:id',
        permanent: true,
      },
      // Old mahjong L3 structure → new flat L2 structure
      {
        source: '/manufacturing/mahjong/mahjong-tiles',
        destination: '/manufacturing/mahjong',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/mahjong-tiles/list',
        destination: '/manufacturing/mahjong',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/mahjong-tiles/:id',
        destination: '/manufacturing/mahjong/:id',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/domino-tiles',
        destination: '/manufacturing/domino',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/domino-tiles/list',
        destination: '/manufacturing/domino',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/domino-tiles/:id',
        destination: '/manufacturing/domino/:id',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/letter-symbol-tiles',
        destination: '/manufacturing/letter',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/letter-symbol-tiles/list',
        destination: '/manufacturing/letter',
        permanent: true,
      },
      {
        source: '/manufacturing/mahjong/letter-symbol-tiles/:id',
        destination: '/manufacturing/letter/:id',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
