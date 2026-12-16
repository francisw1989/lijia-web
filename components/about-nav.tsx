'use client';

import Link from '@/components/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ABOUT_NAV } from '@/lib/history';

export function AboutNav() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // 手机端为 2x2 网格，无需横向滚到当前项
    if (window.matchMedia('(max-width: 800px)').matches) return;
    const active = rootRef.current?.querySelector<HTMLElement>('.about-tab.is-active');
    active?.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  }, [pathname]);

  return (
    <aside ref={rootRef} className="about-tabs" aria-label="About sections">
      {ABOUT_NAV.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`about-tab${active ? ' is-active' : ''}`}
          >
            {item.label}
          </Link>
        );
      })}
    </aside>
  );
}
