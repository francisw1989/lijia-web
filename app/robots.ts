import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// 拒绝以下 AI 爬虫：
// - AI 训练 / 数据集抓取类：抓取内容训练模型，无引流价值却贡献 CDN Requests；
// - meta-webindexer：Meta AI 搜索索引爬虫，实测占全站 46% 流量（17k/天），
//   流量成本远超其带来的曝光价值，故一并屏蔽（其余 AI 搜索爬虫仍放行）。
// 注意：robots.txt 是君子协定，只对遵守的爬虫有效，恶意爬虫无视；
// 且爬虫抓取前仍会请求一次 /robots.txt 本身（该请求照样计数）。
const blockedAiBots = [
  'GPTBot',             // OpenAI 训练
  'ClaudeBot',          // Anthropic 训练
  'anthropic-ai',       // Anthropic 旧版
  'Google-Extended',    // Gemini 训练；不影响 Google 搜索排名
  'Applebot-Extended',  // Apple 训练
  'Meta-ExternalAgent', // Meta 训练
  'Bytespider',         // 字节跳动
  'CCBot',              // Common Crawl 数据集
  'cohere-ai',
  'YouBot',
  'Diffbot',
  'ImagesiftBot',
  'meta-webindexer',    // Meta AI 搜索索引；实测占全站 46% 流量
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: blockedAiBots,
        disallow: '/',
      },
      // 其余爬虫（含搜索引擎与 OAI-SearchBot / ChatGPT-User / PerplexityBot
      // 等 AI 搜索引用类）保持放行——它们能把站点带入搜索结果，带来客户。
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
