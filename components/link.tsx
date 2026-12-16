'use client';

import NextLink, { type LinkProps } from 'next/link';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';

type Props = LinkProps & Omit<ComponentPropsWithoutRef<'a'>, keyof LinkProps>;

/**
 * Link 封装：默认关闭预取，避免进入视口的链接大量触发 RSC 请求（计入 CDN Requests）。
 * 需要预取的高频导航链接可显式传 prefetch（如 header 主导航）。
 */
const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { prefetch = false, ...props },
  ref,
) {
  return <NextLink {...props} prefetch={prefetch} ref={ref} />;
});

export default Link;
