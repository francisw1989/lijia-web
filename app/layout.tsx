import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { League_Spartan } from 'next/font/google';
import { JsonLd } from '@/components/json-ld';
import { CookieConsent } from '@/components/cookie-consent';
import { BackToTop } from '@/components/back-to-top';
import { ScrollToTop } from '@/components/scroll-to-top';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { getHomepageSettings } from '@/lib/homepage';
import { organizationSchema, websiteSchema } from '@/lib/schema';
import { getSiteUrl } from '@/lib/site';
import { clipMetaDescription } from '@/lib/site-title';
import './globals.scss';

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
});

export async function generateMetadata(): Promise<Metadata> {
  const { seo, banner } = await getHomepageSettings();
  const description = clipMetaDescription(seo.description);
  const image = banner.imageUrl || undefined;
  return {
    metadataBase: new URL(getSiteUrl()),
    icons: {
      icon: 'https://images.wangsanshui.com/img/favicon.ico',
    },
    title: {
      default: seo.title,
      // 兜底：未显式设置 absolute 的页面仍套上首页标题（页面名在前）
      template: `%s · ${seo.title}`,
    },
    description,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: seo.title,
      title: seo.title,
      description,
      ...(image ? { images: [{ url: image, alt: seo.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { seo } = await getHomepageSettings();

  return (
    <html lang="en" className={leagueSpartan.variable}>
      <body>
        <JsonLd
          data={[
            organizationSchema({
              name: seo.title,
              description: seo.description,
            }),
            websiteSchema({
              name: seo.title,
              description: seo.description,
            }),
          ]}
        />
        <ScrollToTop />
        <SiteHeader />
        {children}
        <SiteFooter />
        <BackToTop />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
