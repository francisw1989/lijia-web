import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * 旧分页兼容：/manufacturing/{slug}?page=N → /manufacturing/{slug}/page/N
 * 放在 proxy 而非页面组件，避免读取 searchParams 导致路由动态化、缓存失效。
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const match = /^\/manufacturing\/([^/]+)\/?$/.exec(pathname);
  if (!match) return NextResponse.next();

  const slug = decodeURIComponent(match[1]);
  // 旧数字 ID 由页面自身的 canonical 重定向处理，proxy 不解析 CMS 数据。
  if (/^\d+$/.test(slug)) return NextResponse.next();

  const rawPage = searchParams.get('page');
  const page = Number(rawPage);
  if (!rawPage || !Number.isInteger(page) || page < 2) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/manufacturing/${slug}/page/${page}`;
  url.searchParams.delete('page');
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ['/manufacturing/:slug'],
};
