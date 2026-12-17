import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Cookie 政策页仅用于合规展示，无需被爬虫抓取（真人点链接照常访问）。
      // 只屏蔽这一个路径，其余页面（含所有 AI 爬虫）保持放行。
      {
        userAgent: '*',
        disallow: '/tools/cookies-privacy',
      },
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
